import { longitudeOf, signOf, type BodyName } from "./chart";
import { buildNatal, houseIn } from "./relationship";
import { firdariaNow } from "./timing";

const norm = (d: number) => ((d % 360) + 360) % 360;
const sep = (a: number, b: number) => { const d = Math.abs(norm(a - b)); return d > 180 ? 360 - d : d; };
const SIGN_NAMES = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
const RULER = ["Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter"];
const ASP = [{ n: "conjunction", a: 0 }, { n: "sextile", a: 60 }, { n: "square", a: 90 }, { n: "trine", a: 120 }, { n: "opposition", a: 180 }];
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const ord = (n: number) => `${n}${["th", "st", "nd", "rd"][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10 < 4 ? n % 10 : 0]}`;
const pos = (l: number) => { const s = signOf(l); return `${s.deg}°${String(s.min).padStart(2, "0")}' ${s.sign}`; };
const aspectOf = (a: number, b: number, orb: number) => {
  const d = sep(a, b);
  for (const x of ASP) { const o = Math.abs(d - x.a); if (o <= orb) return { name: x.n, orb: o }; }
  return null;
};

/** Every layer of the current moment against the natal chart, as plain text for the AI. */
export function currentLayers(utc: Date, lat: number, lon: number, hasTime: boolean): string[] {
  const N = buildNatal({ name: "x", birth: { utc: utc.toISOString(), lat, lon, hasTime, place: "" } });
  const get = (k: string) => N.pts.find((p) => p.key === k);
  const sun = get("Sun")!;
  const birthMs = utc.getTime();
  const nowMs = Date.now();
  const now = new Date(nowMs);
  const out: string[] = [];
  const age = Math.floor((nowMs - birthMs) / (365.2425 * 86400000));

  out.push("", `CURRENT TIMING LAYERS (the person is ${age} years old; all calculated for ${now.toISOString().slice(0, 10)})`);

  // Annual profection
  if (hasTime && N.ascSign !== undefined) {
    const house = (age % 12) + 1;
    const signIdx = (N.ascSign + house - 1) % 12;
    const lord = RULER[signIdx];
    const lp = get(lord);
    out.push(`Annual profection: this year is ${[8, 11, 18].includes(house) ? "an" : "a"} ${ord(house)}-house year (profected sign ${SIGN_NAMES[signIdx]}). The lord of the year is ${lord}${lp ? `, natally in ${lp.sign}, ${ord(lp.house ?? 0)} house` : ""}. Topics of the ${ord(house)} house are emphasised this year.`);
  }

  // Firdaria
  if (hasTime) {
    const f = firdariaNow(birthMs, sun.house);
    if (f) out.push(`Firdaria (planetary time-lords): ${f}.`);
  }

  // Secondary progressions
  const prog = new Date(birthMs + (nowMs - birthMs) / 365.2422);
  const pl: Record<string, number> = {};
  for (const b of ["Sun", "Moon", "Mercury", "Venus", "Mars"] as BodyName[]) pl[b] = longitudeOf(b, prog);
  const pLines = Object.entries(pl).map(([b, l]) => `${b} ${pos(l)}${hasTime ? `, house ${houseIn(N, l)}` : ""}`);
  out.push(`Secondary progressions (a day for a year): ${pLines.join("; ")}.`);
  const moonPhase = norm(pl.Moon - pl.Sun);
  out.push(`Progressed lunar phase: ${["New", "Crescent", "First Quarter", "Gibbous", "Full", "Disseminating", "Last Quarter", "Balsamic"][Math.floor(moonPhase / 45) % 8]} (a long, roughly 3.5 year chapter).`);
  const pAsp: string[] = [];
  for (const [b, l] of Object.entries(pl)) {
    for (const t of N.pts) {
      if (["South Node", "Lilith", "Chiron", "Juno", "Part of Fortune"].includes(t.key)) continue;
      if (b === t.key) continue;
      if (!hasTime && (b === "Moon" || t.approx)) continue; // without a birth time the Moon can be 6 degrees off
      const a = aspectOf(l, t.lon, b === "Moon" ? 1.5 : 1);
      if (a) pAsp.push(`progressed ${b} ${a.name} natal ${t.key} (orb ${a.orb.toFixed(1)}°)`);
    }
  }
  if (pAsp.length) out.push(`Active progressions: ${pAsp.slice(0, 8).join("; ")}.`);

  // Solar arc
  const arc = norm(pl.Sun - sun.lon);
  const saPts = ["Sun", "Moon", "Venus", "Mars", "Jupiter", "Saturn", "Ascendant", "Midheaven"].map((k) => get(k)).filter(Boolean) as typeof N.pts;
  const saLines: string[] = [];
  for (const sp of saPts) {
    const l = norm(sp.lon + arc);
    for (const t of N.pts) {
      if (["South Node", "Lilith", "Chiron", "Juno", "Part of Fortune"].includes(t.key) || t.key === sp.key) continue;
      if (sp.approx || t.approx) continue;
      const a = aspectOf(l, t.lon, 1);
      if (a && (a.name === "conjunction" || a.name === "opposition" || a.name === "square")) saLines.push(`solar arc ${sp.key} ${a.name} natal ${t.key} (orb ${a.orb.toFixed(1)}°)`);
    }
  }
  out.push(`Solar arc directions: arc is ${arc.toFixed(1)}°.${saLines.length ? " Active: " + saLines.slice(0, 8).join("; ") + "." : " No tight contacts right now."}`);

  // Slow transits to natal, today
  const slow: BodyName[] = ["Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"];
  const tr: string[] = [];
  for (const b of slow) {
    const l = longitudeOf(b, now);
    const h = hasTime ? `, moving through your ${ord(houseIn(N, l) ?? 0)} house` : "";
    for (const t of N.pts) {
      if (["South Node", "Lilith", "Chiron", "Juno", "Part of Fortune"].includes(t.key) || t.approx) continue;
      const a = aspectOf(l, t.lon, 3);
      if (a && a.name !== "sextile") tr.push(`${b} ${a.name} natal ${t.key} (orb ${a.orb.toFixed(1)}°)`);
    }
    tr.push(`${b} now at ${pos(l)}${h}`);
  }
  out.push(`Slow-planet transits now: ${tr.join("; ")}.`);

  // Upcoming exact hits over the next 12 months by the slow planets
  const upcoming: { t: number; text: string }[] = [];
  const keys = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Ascendant", "Midheaven"];
  const week = 7 * 86400000;
  for (const b of slow) {
    for (const k of keys) {
      const target = get(k);
      if (!target || target.approx) continue;
      for (const asp of [0, 90, 180]) {
        let prev = 99, prev2 = 99;
        for (let t = nowMs; t <= nowMs + 365 * 86400000; t += week) {
          const o = Math.abs(sep(longitudeOf(b, new Date(t)), target.lon) - asp);
          if (prev < prev2 && prev <= o && prev <= 1.2) {
            const d = new Date(t - week);
            upcoming.push({ t: t - week, text: `${b} ${asp === 0 ? "conjunct" : asp === 90 ? "square" : "opposite"} natal ${k}: ${MON[d.getUTCMonth()]} ${d.getUTCFullYear()}` });
          }
          prev2 = prev; prev = o;
        }
      }
    }
  }
  upcoming.sort((a, b) => a.t - b.t);
  if (upcoming.length) out.push(`Exact slow-planet hits in the next 12 months: ${upcoming.slice(0, 12).map((u) => u.text).join("; ")}.`);

  // Today's sky extras
  const retro: string[] = [];
  for (const b of ["Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"] as BodyName[]) {
    const d = ((longitudeOf(b, new Date(nowMs + 43200000)) - longitudeOf(b, new Date(nowMs - 43200000)) + 540) % 360) - 180;
    if (d < 0) retro.push(b);
  }
  const phase = norm(longitudeOf("Moon", now) - longitudeOf("Sun", now));
  out.push(`Today: Moon phase ${["New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous", "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent"][Math.floor(((phase + 22.5) % 360) / 45)]}. Retrograde now: ${retro.length ? retro.join(", ") : "none"}.`);
  return out;
}
