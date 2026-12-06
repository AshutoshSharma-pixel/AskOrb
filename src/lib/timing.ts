import { longitudeOf } from "./chart";
import { buildNatal, houseIn } from "./relationship";

const norm = (d: number) => ((d % 360) + 360) % 360;
const sep = (a: number, b: number) => { const d = Math.abs(norm(a - b)); return d > 180 ? 360 - d : d; };
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmt = (ms: number) => { const d = new Date(ms); return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
const YEAR_MS = 365.2425 * 86400000;

export type TimingEvent = { label: string; weight: number; months: number[] };
export type TimingWindow = { start: number; end: number; score: number; drivers: string[] };
export type Timing = { events: TimingEvent[]; windows: TimingWindow[]; firdaria: string[]; profections: string[]; months: number[]; score: number[] };

// Firdaria: medieval planetary periods (75 years). Day births start with the Sun, night births with the Moon.
const DAY: [string, number][] = [["Sun", 10], ["Venus", 8], ["Mercury", 13], ["Moon", 9], ["Saturn", 11], ["Jupiter", 12], ["Mars", 7], ["North Node", 3], ["South Node", 2]];
const NIGHT: [string, number][] = [["Moon", 9], ["Saturn", 11], ["Jupiter", 12], ["Mars", 7], ["Sun", 10], ["Venus", 8], ["Mercury", 13], ["North Node", 3], ["South Node", 2]];

export function firdariaNow(birthMs: number, sunHouse: number | undefined, at = Date.now()): string | null {
  const seq = (sunHouse ?? 1) >= 7 ? DAY : NIGHT;
  const f = firdariaAt((at - birthMs) / YEAR_MS, seq);
  if (!f) return null;
  return `${f.major} major period${f.sub ? `, ${f.sub} sub-period` : ""}, running ${fmt(birthMs + f.subStart * YEAR_MS)} to ${fmt(birthMs + f.subEnd * YEAR_MS)}`;
}

function firdariaAt(ageYears: number, seq: [string, number][]) {
  let a = ageYears % 75, acc = 0;
  for (let i = 0; i < seq.length; i++) {
    const [lord, yrs] = seq[i];
    if (a < acc + yrs) {
      const startAge = Math.floor(ageYears / 75) * 75 + acc;
      if (lord.includes("Node")) return { major: lord, sub: "", startAge, endAge: startAge + yrs, subStart: startAge, subEnd: startAge + yrs };
      const planets = seq.filter(([l]) => !l.includes("Node"));
      const first = planets.findIndex(([l]) => l === lord);
      const len = yrs / 7;
      const k = Math.min(6, Math.floor((a - acc) / len));
      const sub = planets[(first + k) % 7][0];
      return { major: lord, sub, startAge, endAge: startAge + yrs, subStart: startAge + k * len, subEnd: startAge + (k + 1) * len };
    }
    acc += yrs;
  }
  return null;
}

/**
 * Calculated timing windows for partnership over the next years, from real planetary positions:
 * Jupiter and Saturn transits, secondary progressions, solar arc directions, firdaria and annual profections.
 * Windows are periods of emphasis, never promises of events.
 */
export function relationshipTiming(utc: Date, lat: number, lon: number, hasTime: boolean, years = 7): Timing {
  const N = buildNatal({ name: "x", birth: { utc: utc.toISOString(), lat, lon, hasTime, place: "" } });
  const pt = (k: string) => N.pts.find((p) => p.key === k);
  const venus = pt("Venus")!, moon = pt("Moon")!, sun = pt("Sun")!, jup = pt("Jupiter")!;
  const desc = pt("Descendant");
  const birthMs = utc.getTime();

  const ev = new Map<string, TimingEvent>();
  const add = (label: string, weight: number, t: number) => {
    const e = ev.get(label) || { label, weight, months: [] };
    e.months.push(t);
    ev.set(label, e);
  };

  const now = new Date();
  const first = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 15);
  const months: number[] = [];
  for (let i = 0; i < years * 12; i++) months.push(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + i, 15));
  void first;

  const natalTargets: { name: string; lon: number }[] = [];
  if (desc) natalTargets.push({ name: "Descendant", lon: desc.lon });
  natalTargets.push({ name: "Venus", lon: venus.lon });
  if (hasTime) natalTargets.push({ name: "Moon", lon: moon.lon }); // without a birth time the natal Moon can be 6 degrees off

  for (const t of months) {
    const d = new Date(t);
    // Transits of the slow planets
    for (const planet of ["Jupiter", "Saturn"] as const) {
      const l = longitudeOf(planet, d);
      const big = planet === "Jupiter";
      for (const tg of natalTargets) {
        if (sep(l, tg.lon) <= 3) add(`${planet} conjunct your natal ${tg.name}`, tg.name === "Descendant" ? (big ? 3 : 2) : big ? 2 : 1, t);
      }
      if (desc && sep(l, desc.lon + 180) <= 3) add(`${planet} crossing your Ascendant (opposite your natal Descendant)`, 1, t);
      if (hasTime && houseIn(N, l) === 7) add(`${planet} moving through your 7th house of partnership`, big ? 2 : 1, t);
    }
    // Secondary progressions (a day for a year)
    const prog = new Date(birthMs + (t - birthMs) / 365.2422);
    const pSun = longitudeOf("Sun", prog), pMoon = longitudeOf("Moon", prog), pVenus = longitudeOf("Venus", prog);
    const prs: [string, number, number][] = [...(hasTime ? [["Moon", pMoon, 3] as [string, number, number]] : []), ["Sun", pSun, 1.5], ["Venus", pVenus, 1.5]];
    for (const [body, l, orb] of prs) {
      for (const tg of natalTargets) {
        if (body === "Moon" && tg.name === "Moon") continue;
        if (body === "Venus" && tg.name === "Venus") continue;
        if (body === "Sun" && tg.name === "Sun") continue;
        if (sep(l, tg.lon) <= orb) add(`Progressed ${body} conjunct your natal ${tg.name}`, tg.name === "Descendant" ? (body === "Moon" ? 2 : 3) : body === "Moon" ? 1 : 2, t);
      }
    }
    if (hasTime && houseIn(N, pMoon) === 7) add("Progressed Moon moving through your 7th house of partnership", 1, t);
    // Solar arc directions: every natal point moves by the progressed Sun's arc
    const arc = norm(pSun - sun.lon);
    const sa = (name: string, base: number, target: number, tname: string, w: number) => {
      if (sep(norm(base + arc), target) <= 1) add(`Solar arc ${name} conjunct your natal ${tname}`, w, t);
    };
    if (desc) {
      sa("Venus", venus.lon, desc.lon, "Descendant", 3);
      sa("Jupiter", jup.lon, desc.lon, "Descendant", 2);
      sa("Sun", sun.lon, desc.lon, "Descendant", 2);
      sa("Descendant", desc.lon, venus.lon, "Venus", 3);
      sa("Descendant", desc.lon, jup.lon, "Jupiter", 2);
    }
    if (hasTime) { sa("Moon", moon.lon, venus.lon, "Venus", 1); sa("Venus", venus.lon, moon.lon, "Moon", 1); }
  }

  // Firdaria (needs a birth time to know a day or night birth)
  const firdaria: string[] = [];
  if (hasTime) {
    const day = (sun.house ?? 1) >= 7;
    const seq = day ? DAY : NIGHT;
    let lastKey = "";
    for (const t of months) {
      const age = (t - birthMs) / YEAR_MS;
      const f = firdariaAt(age, seq);
      if (!f) continue;
      const key = `${f.major}|${f.sub}`;
      if (key !== lastKey) {
        lastKey = key;
        const from = Math.max(t, birthMs + f.subStart * YEAR_MS);
        const to = birthMs + f.subEnd * YEAR_MS;
        firdaria.push(`${f.major} period${f.sub ? ` / ${f.sub} sub-period` : ""}: ${t === months[0] ? "now" : fmt(from)} to ${fmt(to)}`);
        if (f.sub === "Venus" || f.sub === "Jupiter") add(`Firdaria ${f.sub} sub-period (a ${f.sub === "Venus" ? "love and attraction" : "growth and opportunity"} time-lord)`, 1, t);
      } else if (firdaria.length) {
        const f2 = f;
        if (f2.sub === "Venus" || f2.sub === "Jupiter") add(`Firdaria ${f2.sub} sub-period (a ${f2.sub === "Venus" ? "love and attraction" : "growth and opportunity"} time-lord)`, 1, t);
      }
    }
  }

  // Annual profections
  const profections: string[] = [];
  if (hasTime && N.ascSign !== undefined) {
    const ageNow = Math.floor((now.getTime() - birthMs) / YEAR_MS);
    for (let a = ageNow; a <= ageNow + years; a++) {
      const house = (a % 12) + 1;
      if (house === 7) profections.push(`age ${a} (7th house year, partnership)`);
      if (house === 5) profections.push(`age ${a} (5th house year, romance)`);
    }
  }

  // Per-month score, then the strongest contiguous windows
  const score = months.map(() => 0);
  const drivers = months.map(() => new Map<string, number>());
  for (const e of ev.values()) for (const t of e.months) {
    const i = months.indexOf(t);
    if (i >= 0) { score[i] += e.weight; drivers[i].set(e.label, e.weight); }
  }
  const max = Math.max(0, ...score);
  const threshold = Math.max(hasTime ? 3 : 2, max * 0.6);
  const windows: TimingWindow[] = [];
  let i = 0;
  while (i < months.length) {
    if (score[i] >= threshold) {
      let j = i, peak = 0;
      const dr = new Map<string, number>();
      while (j + 1 < months.length && (score[j + 1] >= threshold || (j + 2 < months.length && score[j + 2] >= threshold))) j++;
      for (let k = i; k <= j; k++) { peak = Math.max(peak, score[k]); drivers[k].forEach((w, l) => dr.set(l, w)); }
      windows.push({ start: months[i], end: months[j], score: peak, drivers: [...dr.entries()].sort((a, b) => b[1] - a[1]).map(([l]) => l).slice(0, 5) });
      i = j + 1;
    } else i++;
  }
  windows.sort((a, b) => b.score - a.score);
  return { events: [...ev.values()], windows: windows.slice(0, 3), firdaria, profections, months, score };
}

/** Plain-text lines for the AI prompt. */
export function relationshipWindows(utc: Date, lat: number, lon: number, hasTime: boolean, years = 7): string[] {
  const T = relationshipTiming(utc, lat, lon, hasTime, years);
  const out: string[] = [];
  if (T.windows.length) {
    out.push("STRONGEST CONVERGENCES (several techniques active at once, ranked):");
    T.windows.forEach((w, n) => out.push(`${n + 1}. ${fmt(w.start)}${fmt(w.start) === fmt(w.end) ? "" : " to " + fmt(w.end)} (strength ${w.score}): ${w.drivers.join("; ")}`));
    out.push("");
  }
  out.push("ALL ACTIVATIONS (grouped):");
  const gap = 4 * 30.44 * 86400000;
  const lines: { start: number; text: string }[] = [];
  for (const e of T.events) {
    const ts = e.months;
    let s = ts[0], en = ts[0];
    const push = () => lines.push({ start: s, text: `- ${e.label}: ${fmt(s)}${fmt(s) === fmt(en) ? "" : " to " + fmt(en)}` });
    for (let k = 1; k < ts.length; k++) { if (ts[k] - en <= gap) en = ts[k]; else { push(); s = ts[k]; en = ts[k]; } }
    push();
  }
  lines.sort((a, b) => a.start - b.start);
  out.push(...lines.map((l) => l.text));
  if (T.firdaria.length) { out.push("", "FIRDARIA (planetary time-lords):"); out.push(...T.firdaria.slice(0, 6).map((l) => `- ${l}`)); }
  if (T.profections.length) out.push(`- Annual profection years in this span: ${T.profections.join(", ")}`);
  return out;
}
