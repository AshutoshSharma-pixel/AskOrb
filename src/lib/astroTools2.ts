// Calculations for lunar returns, secondary progressions and astrocartography. Server only (uses the Swiss Ephemeris wrapper).
import * as Astro from "astronomy-engine";
import { pos, type PlanetKey } from "./astroTools";
import { swissEquatorial, type SwBody } from "./swiss";
import { signOf, SIGNS, type SignName } from "./chart";
import { moonPhase } from "./chartReading";
import { CITIES } from "./cities";
import { ACG_BODIES, type AcgAngle, type AcgBody, type AcgCity, type AcgInfluence, type AcgLine, type AcgTheme } from "./acgText";

const DAY = 86400000;
const norm = (d: number) => ((d % 360) + 360) % 360;
const diff = (a: number, b: number) => { const d = norm(a - b); return d > 180 ? d - 360 : d; };
const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

function root(lo: number, hi: number, f: (ms: number) => number): number {
  const flo = f(lo) > 0;
  for (let i = 0; i < 40 && hi - lo > 30000; i++) {
    const mid = Math.floor((lo + hi) / 2);
    if ((f(mid) > 0) === flo) lo = mid; else hi = mid;
  }
  return Math.round((lo + hi) / 2);
}

/** The next `count` moments (UTC) at or after `from` when the Moon returns to its natal longitude. */
export function lunarReturnMoments(birth: Date, from: Date, count: number): Date[] {
  const natal = pos("Moon", birth).lon;
  const f = (ms: number) => diff(pos("Moon", new Date(ms)).lon, natal);
  const out: Date[] = [];
  const step = 6 * 3600000;
  let t = from.getTime(), prev = f(t);
  const limit = t + (count + 1) * 28 * DAY;
  while (out.length < count && t < limit) {
    t += step;
    const cur = f(t);
    if (prev < 0 && cur >= 0 && cur - prev < 90) out.push(new Date(root(t - step, t, f)));
    prev = cur;
  }
  return out;
}

/** The instant whose planetary positions are the secondary progressions for `target` (one day after birth for each year of life). */
export function progressedInstant(birth: Date, target: Date): Date {
  const years = (target.getTime() - birth.getTime()) / (365.2422 * DAY);
  return new Date(birth.getTime() + years * DAY);
}
const realFromProgressed = (birth: Date, p: number) => new Date(birth.getTime() + ((p - birth.getTime()) / DAY) * 365.2422 * DAY);

export const PROG_BODIES = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"] as const;
export type ProgPoint = { key: string; lon: number; sign: SignName; deg: number; min: number; retro?: boolean; natalHouse?: number };
export type ProgAspect = { p: string; n: string; aspect: string; orb: number; applying?: boolean };
export type ProgChange = { body: string; from: SignName; to: SignName; date: string; age: number };

export function houseFromCusps(cusps: number[] | undefined, lon: number): number | undefined {
  if (!cusps) return undefined;
  for (let i = 0; i < 12; i++) {
    const a = cusps[i], b = cusps[(i + 1) % 12];
    const span = norm(b - a) || 360;
    if (norm(lon - a) < span) return i + 1;
  }
  return undefined;
}

const eclipticObliquity = (date: Date) => 23.4392911 - (46.815 * (Astro.MakeTime(date).tt / 36525)) / 3600;
const raOfLon = (lon: number, eps: number) => norm(deg(Math.atan2(Math.sin(rad(lon)) * Math.cos(rad(eps)), Math.cos(rad(lon)))));
function anglesFromRamc(ramcDeg: number, lat: number, epsDeg: number): { asc: number; mc: number } {
  const ramc = rad(ramcDeg), eps = rad(epsDeg), phi = rad(lat);
  return {
    mc: norm(deg(Math.atan2(Math.sin(ramc), Math.cos(ramc) * Math.cos(eps)))),
    asc: norm(deg(Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps))))),
  };
}
/** Secondary progressed Ascendant and Midheaven: the natal RAMC advanced by the progressed Sun's movement in right ascension ("solar arc in RA"), at the birth latitude. */
export function progressedAngles(birth: Date, progressed: Date, lat: number, lon: number): { asc: number; mc: number } {
  const natalRamc = norm(Astro.SiderealTime(Astro.MakeTime(birth)) * 15 + lon);
  const eb = eclipticObliquity(birth), ep = eclipticObliquity(progressed);
  const arc = norm(raOfLon(pos("Sun", progressed).lon, ep) - raOfLon(pos("Sun", birth).lon, eb));
  return anglesFromRamc(natalRamc + arc, lat, ep);
}

export function progressedPoints(birth: Date, target: Date, lat: number, lon: number, hasTime: boolean, natalCusps?: number[]): { instant: Date; points: ProgPoint[] } {
  const instant = progressedInstant(birth, target);
  const mk = (key: string, l: number, retro?: boolean): ProgPoint => ({ key, lon: l, ...signOf(l), retro, natalHouse: houseFromCusps(natalCusps, l) });
  const points: ProgPoint[] = PROG_BODIES.map((k) => { const p = pos(k as PlanetKey, instant); return mk(k, p.lon, k === "Sun" || k === "Moon" ? undefined : p.speed < 0); });
  if (hasTime) { const a = progressedAngles(birth, instant, lat, lon); points.push(mk("Ascendant", a.asc), mk("Midheaven", a.mc)); }
  return { instant, points };
}

const ASP: [string, number][] = [["conjunction", 0], ["sextile", 60], ["square", 90], ["trine", 120], ["opposition", 180]];
/** Progressed planets and angles that sit within 1 degree of a natal planet or angle. */
export function progressedAspects(prog: ProgPoint[], natal: { key: string; lon: number }[]): ProgAspect[] {
  const out: ProgAspect[] = [];
  const movers = new Set(["Sun", "Moon", "Mercury", "Venus", "Mars", "Ascendant", "Midheaven"]);
  for (const p of prog) {
    if (!movers.has(p.key)) continue;
    for (const n of natal) {
      if (n.key === p.key) continue;
      for (const [name, ang] of ASP) {
        const orb = Math.abs(Math.abs(diff(p.lon, n.lon)) - ang);
        if (orb <= 1) out.push({ p: p.key, n: n.key, aspect: name, orb: Math.round(orb * 100) / 100 });
      }
    }
  }
  return out.sort((a, b) => a.orb - b.orb);
}

/** The progressed Sun, Moon, Mercury, Venus, Mars and Ascendant sign changes in the `years` after `target`. */
export function progressedSignChanges(birth: Date, target: Date, years: number, lat: number, lon: number, hasTime: boolean): ProgChange[] {
  const y0 = (target.getTime() - birth.getTime()) / (365.2422 * DAY);
  const bodies: [string, (ms: number) => number][] = ["Sun", "Moon", "Mercury", "Venus", "Mars"].map((k) => [k, (ms: number) => pos(k as PlanetKey, new Date(ms)).lon] as [string, (ms: number) => number]);
  if (hasTime) bodies.push(["Ascendant", (ms: number) => progressedAngles(birth, new Date(ms), lat, lon).asc]);
  const out: ProgChange[] = [];
  for (const [name, lonAt] of bodies) {
    const step = name === "Moon" ? 0.1 : name === "Ascendant" ? 0.5 : name === "Sun" ? 1 : 0.5; // in progressed days
    const start = birth.getTime() + y0 * DAY, end = birth.getTime() + (y0 + years) * DAY;
    let prev = Math.floor(lonAt(start) / 30), t = start;
    while (t < end) {
      const next = Math.min(t + step * DAY, end), cur = Math.floor(lonAt(next) / 30);
      if (cur !== prev) {
        const at = root(t, next, (ms) => { const i = Math.floor(lonAt(ms) / 30); return i === prev ? -1 : 1; });
        const real = realFromProgressed(birth, at);
        out.push({ body: name, from: SIGNS[prev], to: SIGNS[Math.floor(norm(lonAt(at + 60000)) / 30)], date: real.toISOString(), age: (real.getTime() - birth.getTime()) / (365.2422 * DAY) });
        prev = cur;
      }
      t = next;
    }
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
}
export { moonPhase };

// ---------------------------------------------------------------- astrocartography

const SW_ACG: Record<AcgBody, SwBody> = {
  Sun: "Sun", Moon: "Moon", Mercury: "Mercury", Venus: "Venus", Mars: "Mars", Jupiter: "Jupiter", Saturn: "Saturn", Uranus: "Uranus", Neptune: "Neptune", Pluto: "Pluto", "North Node": "TrueNode", Chiron: "Chiron",
};
function equatorial(b: AcgBody, date: Date): { ra: number; dec: number } | null {
  const s = swissEquatorial(SW_ACG[b], date);
  if (s) return s;
  if (b === "North Node" || b === "Chiron") return null;
  try {
    const e = Astro.Equator(Astro.Body[b as keyof typeof Astro.Body], date, new Astro.Observer(0, 0, 0), true, true);
    return { ra: e.ra * 15, dec: e.dec };
  } catch { return null; }
}
const wrap180 = (l: number) => { const x = norm(l + 180) - 180; return x; };

/** Longitude (degrees east) of the rising or setting line of a body at a latitude, or null when the body never rises or sets there. */
function horizonLon(ra: number, dec: number, gst: number, lat: number, rising: boolean): number | null {
  const x = -Math.tan(rad(lat)) * Math.tan(rad(dec));
  if (x < -1 || x > 1) return null;
  const h0 = deg(Math.acos(x));
  return wrap180(ra + (rising ? -h0 : h0) - gst);
}

export function astroLines(birth: Date): { lines: AcgLine[]; gst: number; eq: Record<string, { ra: number; dec: number }> } {
  const gst = Astro.SiderealTime(Astro.MakeTime(birth)) * 15;
  const lines: AcgLine[] = [];
  const eq: Record<string, { ra: number; dec: number }> = {};
  for (const b of ACG_BODIES) {
    const e = equatorial(b, birth);
    if (!e) continue;
    eq[b] = e;
    const mc = wrap180(e.ra - gst), ic = wrap180(mc + 180);
    const asc: [number, number][][] = [], dsc: [number, number][][] = [];
    for (const [rising, target] of [[true, asc], [false, dsc]] as const) {
      let seg: [number, number][] = [];
      let prevLon: number | null = null;
      for (let lat = -80; lat <= 80; lat += 2) {
        const l = horizonLon(e.ra, e.dec, gst, lat, rising);
        if (l === null) { if (seg.length > 1) target.push(seg); seg = []; prevLon = null; continue; }
        if (prevLon !== null && Math.abs(l - prevLon) > 180) { if (seg.length > 1) target.push(seg); seg = []; }
        seg.push([Math.round(l * 10) / 10, lat]); prevLon = l;
      }
      if (seg.length > 1) target.push(seg);
    }
    lines.push({ body: b, mc: Math.round(mc * 10) / 10, ic: Math.round(ic * 10) / 10, asc, dsc });
  }
  return { lines, gst, eq };
}

const ORB_KM = 700;
/** Lines passing within about 700 km of a place. Distance is measured east-west along the parallel. */
export function influencesAt(lat: number, lon: number, lines: AcgLine[], gst: number, eq: Record<string, { ra: number; dec: number }>): AcgInfluence[] {
  const out: AcgInfluence[] = [];
  const km = (dLon: number) => Math.abs(wrap180(dLon)) * Math.cos(rad(lat)) * 111.32;
  for (const l of lines) {
    const e = eq[l.body];
    for (const [angle, lineLon] of [["MC", l.mc], ["IC", l.ic]] as [AcgAngle, number][]) {
      const d = km(lon - lineLon);
      if (d <= ORB_KM) out.push({ body: l.body, angle, km: Math.round(d) });
    }
    if (e && Math.abs(lat) < 80) {
      for (const [angle, rising] of [["ASC", true], ["DSC", false]] as [AcgAngle, boolean][]) {
        const hl = horizonLon(e.ra, e.dec, gst, lat, rising);
        if (hl === null) continue;
        const d = km(lon - hl);
        if (d <= ORB_KM) out.push({ body: l.body, angle, km: Math.round(d) });
      }
    }
  }
  return out.sort((a, b) => a.km - b.km);
}

type Weight = Partial<Record<AcgBody, Partial<Record<AcgAngle, number>>>>;
const ALL = (w: number) => ({ MC: w, IC: w, ASC: w, DSC: w });
const THEMES: { key: string; label: string; blurb: string; w: Weight }[] = [
  { key: "love", label: "Love and relationships", blurb: "Venus, Jupiter, the Moon and the Sun near your Descendant or Ascendant lines.", w: { Venus: { DSC: 1, ASC: 0.8, MC: 0.5, IC: 0.5 }, Jupiter: { DSC: 0.8, ASC: 0.6 }, Moon: { DSC: 0.5 }, Sun: { DSC: 0.4 } } },
  { key: "career", label: "Career and recognition", blurb: "Sun, Jupiter, Venus, Mercury and the North Node near your Midheaven line.", w: { Sun: { MC: 1 }, Jupiter: { MC: 1 }, Venus: { MC: 0.6 }, Mercury: { MC: 0.6 }, "North Node": { MC: 0.6 } } },
  { key: "home", label: "Home and belonging", blurb: "The Moon, Venus and Jupiter near your Imum Coeli (IC) line.", w: { Moon: { IC: 1 }, Venus: { IC: 0.8 }, Jupiter: { IC: 0.8 }, Sun: { IC: 0.5 } } },
  { key: "growth", label: "Growth and luck", blurb: "Jupiter and the North Node on any angle, with the Sun on your Ascendant or Midheaven.", w: { Jupiter: ALL(1), "North Node": ALL(0.8), Sun: { ASC: 0.7, MC: 0.7 }, Venus: ALL(0.3) } },
  { key: "challenge", label: "Places that may feel hard", blurb: "Saturn, Mars, Pluto, Uranus, Neptune and Chiron on any angle. Hard does not mean bad: these lines often bring growth through pressure.", w: { Saturn: ALL(1), Mars: ALL(0.8), Pluto: ALL(1), Uranus: ALL(0.6), Neptune: ALL(0.6), Chiron: ALL(0.5) } },
];

export function acgThemes(cities: AcgCity[]): AcgTheme[] {
  return THEMES.map((t) => {
    const scored = cities.map((c) => {
      let s = 0; const why: string[] = [];
      for (const i of c.influences) {
        const w = t.w[i.body]?.[i.angle];
        if (!w) continue;
        const near = 1 - i.km / ORB_KM;
        s += w * near; why.push(`${i.body} ${i.angle} (${i.km} km)`);
      }
      return { name: c.name, cc: c.cc, score: Math.round(s * 100) / 100, why };
    }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 8);
    return { key: t.key, label: t.label, blurb: t.blurb, top: scored };
  });
}

export function citiesWithInfluences(lines: AcgLine[], gst: number, eq: Record<string, { ra: number; dec: number }>): AcgCity[] {
  return CITIES.map((c) => ({ ...c, influences: influencesAt(c.lat, c.lon, lines, gst, eq) })).filter((c) => c.influences.length);
}
