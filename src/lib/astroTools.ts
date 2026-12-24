// Calculations behind the free astrology tools: retrograde periods, Saturn return, solar return and the sky right now.
// Western tropical astrology. Uses the same Swiss Ephemeris wrapper as the chart engine.
import { swissCalc, swissHouses, type SwBody } from "./swiss";
import * as Astro from "astronomy-engine";
import { longitudeOf, signOf, SIGNS, type BodyName, type SignName } from "./chart";
import { moonPhase } from "./chartReading";

const norm = (d: number) => ((d % 360) + 360) % 360;
/** Signed difference a - b in (-180, 180]. */
const diff = (a: number, b: number) => { const d = norm(a - b); return d > 180 ? d - 360 : d; };
const DAY = 86400000;

export type PlanetKey = "Ceres" | "Pallas" | "Juno" | "Vesta" | "Sun" | "Moon" | "Mercury" | "Venus" | "Mars" | "Jupiter" | "Saturn" | "Uranus" | "Neptune" | "Pluto" | "North Node" | "Chiron" | "Lilith";
const SW: Record<string, SwBody> = { "North Node": "TrueNode", Lilith: "Lilith", Chiron: "Chiron" };

export function pos(key: PlanetKey, d: Date): { lon: number; speed: number } {
  const sw = swissCalc((SW[key] ?? key) as SwBody, d);
  if (sw) return sw;
  if (key === "North Node" || key === "Lilith" || key === "Chiron") throw new Error("Ephemeris unavailable");
  const lon = longitudeOf(key as BodyName, d);
  const speed = diff(longitudeOf(key as BodyName, new Date(d.getTime() + 43200000)), longitudeOf(key as BodyName, new Date(d.getTime() - 43200000)));
  return { lon, speed };
}

/** Bisect for the instant in [lo, hi] where f(t) changes sign (f(lo) and f(hi) have different signs). Result within about 1 minute. */
function root(lo: number, hi: number, f: (ms: number) => number): number {
  const flo = f(lo) > 0;
  for (let i = 0; i < 40 && hi - lo > 30000; i++) {
    const mid = Math.floor((lo + hi) / 2);
    if ((f(mid) > 0) === flo) lo = mid; else hi = mid;
  }
  return Math.round((lo + hi) / 2);
}

export type RetroPeriod = {
  planet: string; start: string; end: string; startSign: SignName; startDeg: number; endSign: SignName; endDeg: number;
  preShadow?: string; postShadow?: string;
};

/** Retrograde periods that overlap [fromYear, toYear] (UTC dates). Mercury also gets its shadow period. */
export function retrogradePeriods(planet: PlanetKey, fromYear: number, toYear: number, shadow = false): RetroPeriod[] {
  const start = Date.UTC(fromYear - 1, 0, 1), end = Date.UTC(toYear + 1, 11, 31);
  const speed = (ms: number) => pos(planet, new Date(ms)).speed;
  const out: RetroPeriod[] = [];
  let t = start, prev = speed(t) < 0, rs = prev ? start : 0;
  const step = planet === "Mercury" || planet === "Venus" ? DAY : 3 * DAY;
  for (t = start + step; t <= end; t += step) {
    const cur = speed(t) < 0;
    if (cur !== prev) {
      const st = root(t - step, t, speed);
      if (cur) rs = st;
      else if (rs) {
        const a = pos(planet, new Date(rs)).lon, b = pos(planet, new Date(st)).lon;
        const sa = signOf(a), sb = signOf(b);
        const per: RetroPeriod = { planet, start: new Date(rs).toISOString(), end: new Date(st).toISOString(), startSign: sa.sign, startDeg: sa.deg, endSign: sb.sign, endDeg: sb.deg };
        if (shadow) {
          // Pre-shadow: from when the planet first reached the degree where it will station direct.
          let x = rs;
          while (diff(pos(planet, new Date(x)).lon, b) > 0 && rs - x < 120 * DAY) x -= DAY;
          const pre = root(x, x + DAY, (ms) => diff(pos(planet, new Date(ms)).lon, b));
          // Post-shadow: until the planet is back at the degree where it stationed retrograde.
          let y = st;
          while (diff(pos(planet, new Date(y)).lon, a) < 0 && y - st < 120 * DAY) y += DAY;
          const post = root(y - DAY, y, (ms) => diff(pos(planet, new Date(ms)).lon, a));
          per.preShadow = new Date(pre).toISOString(); per.postShadow = new Date(post).toISOString();
        }
        out.push(per);
        rs = 0;
      }
      prev = cur;
    }
  }
  const y0 = Date.UTC(fromYear, 0, 1), y1 = Date.UTC(toYear + 1, 0, 1);
  return out.filter((p) => Date.parse(p.end) >= y0 && Date.parse(p.start) < y1);
}

export type SaturnPass = { date: string; retro: boolean; ageYears: number };
export type SaturnReturn = { n: number; passes: SaturnPass[]; approxAge: number };
export function saturnReturns(birth: Date) {
  const natal = pos("Saturn", birth).lon;
  const f = (ms: number) => diff(pos("Saturn", new Date(ms)).lon, natal);
  const passes: SaturnPass[] = [];
  const step = 3 * DAY, t0 = birth.getTime() + 24 * 365.25 * DAY, t1 = birth.getTime() + 92 * 365.25 * DAY;
  let prev = f(t0);
  for (let t = t0 + step; t <= t1; t += step) {
    const cur = f(t);
    if (Math.abs(cur) < 30 && Math.abs(prev) < 30 && (cur > 0) !== (prev > 0)) {
      const r = root(t - step, t, f);
      passes.push({ date: new Date(r).toISOString(), retro: pos("Saturn", new Date(r)).speed < 0, ageYears: (r - birth.getTime()) / (365.2425 * DAY) });
    }
    prev = cur;
  }
  const returns: SaturnReturn[] = [];
  for (const p of passes) {
    const last = returns[returns.length - 1];
    if (last && p.ageYears - last.passes[last.passes.length - 1].ageYears < 3) last.passes.push(p);
    else returns.push({ n: returns.length + 1, passes: [p], approxAge: 0 });
  }
  for (const r of returns) r.approxAge = Math.round(r.passes[0].ageYears * 10) / 10;
  return { natalSaturn: { lon: natal, ...signOf(natal), retro: pos("Saturn", birth).speed < 0 }, returns };
}

/** The moment the Sun returns to its birth longitude in the given calendar year (UTC instant). */
export function solarReturnMoment(birth: Date, year: number): Date {
  const natal = pos("Sun", birth).lon;
  const approx = Date.UTC(year, birth.getUTCMonth(), birth.getUTCDate(), birth.getUTCHours(), birth.getUTCMinutes());
  const f = (ms: number) => diff(pos("Sun", new Date(ms)).lon, natal);
  return new Date(root(approx - 3 * DAY, approx + 3 * DAY, f));
}

export type SkyBody = { key: string; sign: SignName; deg: number; min: number; retro?: boolean };
export function skyNow(now: Date) {
  const keys: PlanetKey[] = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto", "North Node", "Chiron"];
  const bodies: SkyBody[] = keys.map((k) => {
    const p = pos(k, now);
    return { key: k, ...signOf(p.lon), retro: k === "Sun" || k === "Moon" || k === "North Node" ? undefined : p.speed < 0 };
  });
  const sun = bodies[0], moon = bodies[1];
  const sunLon = pos("Sun", now).lon, moonLon = pos("Moon", now).lon;
  const phase = moonPhase(sunLon, moonLon);
  // next time the Moon changes sign
  const ms = (t: number) => Math.floor(norm(pos("Moon", new Date(t)).lon) / 30);
  let t = now.getTime();
  const s0 = ms(t);
  while (ms(t) === s0 && t - now.getTime() < 4 * DAY) t += 3600000;
  const nextMoonSign = new Date(root(t - 3600000, t, (x) => (ms(x) === s0 ? -1 : 1))).toISOString();
  // next four principal phases (elongation crossing 0, 90, 180, 270)
  const elong = (x: number) => norm(pos("Moon", new Date(x)).lon - pos("Sun", new Date(x)).lon);
  const phases: { name: string; at: string }[] = [];
  const names = ["New Moon", "First Quarter", "Full Moon", "Last Quarter"];
  let cur = now.getTime();
  const target = Math.floor(elong(cur) / 90) + 1; // next quarter index
  for (let i = 0; i < 4; i++) {
    const k = (target + i) % 4;
    const goal = k * 90;
    const g = (x: number) => diff(elong(x), goal);
    let a = cur;
    while (g(a + 6 * 3600000) < 0 === g(a) < 0 && a - cur < 40 * DAY) a += 6 * 3600000;
    const r = root(a, a + 6 * 3600000, g);
    phases.push({ name: names[k], at: new Date(r).toISOString() });
    cur = r + DAY;
  }
  return { at: now.toISOString(), bodies, sun, moon, phase, nextMoonSign, phases };
}

export const SIGN_LIST = SIGNS;


// ---------- Moon phases over a range ----------
export type PhaseEvent = { name: "New Moon" | "First Quarter" | "Full Moon" | "Last Quarter"; at: string; sign: SignName; deg: number };
const PH = ["New Moon", "First Quarter", "Full Moon", "Last Quarter"] as const;
export function phasesBetween(from: Date, months: number): PhaseEvent[] {
  const out: PhaseEvent[] = [];
  const end = from.getTime() + months * 30.44 * DAY;
  let q = Astro.SearchMoonQuarter(from);
  while (q && q.time.date.getTime() <= end) {
    const at = q.time.date, name = PH[q.quarter];
    const lon = pos("Moon", at).lon, sg = signOf(lon);
    out.push({ name, at: at.toISOString(), sign: sg.sign, deg: sg.deg });
    q = Astro.NextMoonQuarter(q);
  }
  return out;
}

// ---------- Void-of-course Moon ----------
export type VocPeriod = { start: string; end: string; lastAspect: string; fromSign: SignName; toSign: SignName };
const VOC_PLANETS = ["Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"] as const;
const ANGLES = [0, 60, 90, 120, 180, 240, 270, 300] as const;
const ASP_NAME: Record<number, string> = { 0: "conjunct", 60: "sextile", 90: "square", 120: "trine", 180: "opposite", 240: "trine", 270: "square", 300: "sextile" };
/** VOC periods whose end (the Moon's sign change) falls after `from`, within `days`. Last Ptolemaic aspect to Sun through Pluto before the Moon leaves its sign. */
export function voidOfCourse(from: Date, days: number): VocPeriod[] {
  const H = 3600000, t0 = from.getTime() - 3 * DAY, t1 = from.getTime() + days * DAY;
  const moon = (ms: number) => pos("Moon", new Date(ms)).lon;
  const sIdx = (ms: number) => Math.floor(moon(ms) / 30);
  const ing: number[] = [];
  for (let t = t0; t < t1; t += 2 * H) {
    const i0 = sIdx(t);
    if (i0 !== sIdx(t + 2 * H)) ing.push(root(t, t + 2 * H, (ms) => (sIdx(ms) === i0 ? -1 : 1)));
  }
  const events: { t: number; label: string }[] = [];
  for (const k of VOC_PLANETS) {
    let prev: number[] | null = null;
    for (let t = t0; t <= t1; t += H) {
      const pm = moon(t), pp = pos(k as PlanetKey, new Date(t)).lon;
      const cur = ANGLES.map((a) => diff(norm(pm - pp), a));
      if (prev) for (let i = 0; i < ANGLES.length; i++) {
        if (Math.abs(cur[i]) < 12 && (cur[i] > 0) !== (prev[i] > 0)) {
          const a = ANGLES[i];
          const r = root(t - H, t, (ms) => diff(norm(moon(ms) - pos(k as PlanetKey, new Date(ms)).lon), a));
          events.push({ t: r, label: `${ASP_NAME[a]} ${k}` });
        }
      }
      prev = cur;
    }
  }
  events.sort((a, b) => a.t - b.t);
  const out: VocPeriod[] = [];
  for (let i = 0; i < ing.length; i++) {
    const end = ing[i], startWin = i === 0 ? t0 : ing[i - 1];
    const last = events.filter((e) => e.t > startWin && e.t < end).pop();
    if ((!last && i === 0) || end < from.getTime()) continue; // no aspect at all in a sign: void for the whole sign
    out.push({ start: new Date(last ? last.t : startWin).toISOString(), end: new Date(end).toISOString(), lastAspect: last ? last.label : "none in this sign", fromSign: signOf(moon(end - 60000)).sign, toSign: signOf(moon(end + 60000)).sign });
  }
  return out;
}

// ---------- Eclipses ----------
export type EclipseRow = { kind: "Solar" | "Lunar"; type: string; at: string; sign: SignName; deg: number };
export function eclipsesBetween(fromYear: number, toYear: number): EclipseRow[] {
  const out: EclipseRow[] = [];
  const end = Date.UTC(toYear + 1, 0, 1);
  // zodiac position at the exact New or Full Moon (the degree astrologers use), not at the eclipse peak
  const exact = (peak: Date, angle: 0 | 180) => Astro.SearchMoonPhase(angle, new Date(peak.getTime() - DAY), 2)?.date ?? peak;
  let s = Astro.SearchGlobalSolarEclipse(new Date(Date.UTC(fromYear, 0, 1)));
  while (s.peak.date.getTime() < end) {
    const sg = signOf(pos("Sun", exact(s.peak.date, 0)).lon);
    out.push({ kind: "Solar", type: ({ partial: "Partial", annular: "Annular", total: "Total", hybrid: "Hybrid" } as Record<string, string>)[s.kind] ?? s.kind, at: s.peak.date.toISOString(), sign: sg.sign, deg: sg.deg });
    s = Astro.NextGlobalSolarEclipse(s.peak);
  }
  let l = Astro.SearchLunarEclipse(new Date(Date.UTC(fromYear, 0, 1)));
  while (l.peak.date.getTime() < end) {
    const sg = signOf(pos("Moon", exact(l.peak.date, 180)).lon);
    out.push({ kind: "Lunar", type: ({ penumbral: "Penumbral", partial: "Partial", total: "Total" } as Record<string, string>)[l.kind] ?? l.kind, at: l.peak.date.toISOString(), sign: sg.sign, deg: sg.deg });
    l = Astro.NextLunarEclipse(l.peak);
  }
  return out.sort((a, b) => a.at.localeCompare(b.at));
}

// ---------- Sun sign by date ----------
export function sunSignOnDate(y: number, m: number, d: number) {
  const a = Date.UTC(y, m - 1, d), b = a + DAY;
  const sa = signOf(pos("Sun", new Date(a)).lon).sign, sb = signOf(pos("Sun", new Date(b - 1000)).lon).sign;
  const noon = signOf(pos("Sun", new Date(a + DAY / 2)).lon);
  let cusp: { from: SignName; to: SignName; at: string } | undefined;
  if (sa !== sb) {
    const i = (ms: number) => Math.floor(pos("Sun", new Date(ms)).lon / 30);
    const r = root(a, b, (ms) => (i(ms) === i(a) ? -1 : 1));
    cusp = { from: sa, to: sb, at: new Date(r).toISOString() };
  }
  return { sign: noon.sign, deg: noon.deg, min: noon.min, cusp };
}

// ---------- Planetary hours ----------
const CHALDEAN = ["Saturn", "Jupiter", "Mars", "Sun", "Venus", "Mercury", "Moon"] as const;
const DAY_RULER = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"] as const; // Sunday first
export type HourRow = { ruler: string; start: string; end: string; night: boolean };
export function planetaryHours(date: string, lat: number, lon: number): { sunrise: string; sunset: string; nextSunrise: string; dayRuler: string; hours: HourRow[] } | null {
  const obs = new Astro.Observer(lat, lon, 0);
  const [y, m, d] = date.split("-").map(Number);
  // Search from local-ish midnight: start 14h before UTC noon at the longitude so the sunrise found belongs to that civil date.
  const start = new Date(Date.UTC(y, m - 1, d, 12) - (lon / 15) * 3600000 - 12 * 3600000);
  const rise = Astro.SearchRiseSet(Astro.Body.Sun, obs, +1, start, 2);
  if (!rise) return null;
  const set = Astro.SearchRiseSet(Astro.Body.Sun, obs, -1, rise.date, 2);
  const next = Astro.SearchRiseSet(Astro.Body.Sun, obs, +1, new Date(rise.date.getTime() + 3600000), 2);
  if (!set || !next || set.date.getTime() - rise.date.getTime() > DAY || next.date.getTime() <= set.date.getTime()) return null; // no normal sunrise and sunset
  const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  const dayRuler = DAY_RULER[weekday];
  let ci = CHALDEAN.indexOf(dayRuler);
  const hours: HourRow[] = [];
  const mk = (a: number, b: number, night: boolean) => { for (let i = 0; i < 12; i++) { hours.push({ ruler: CHALDEAN[ci % 7], start: new Date(a + ((b - a) * i) / 12).toISOString(), end: new Date(a + ((b - a) * (i + 1)) / 12).toISOString(), night }); ci++; } };
  mk(rise.date.getTime(), set.date.getTime(), false);
  mk(set.date.getTime(), next.date.getTime(), true);
  return { sunrise: rise.date.toISOString(), sunset: set.date.toISOString(), nextSunrise: next.date.toISOString(), dayRuler, hours };
}

// ---------- Returns of Jupiter, Chiron and the North Node ----------
export function planetReturns(birth: Date, planet: PlanetKey, minAge: number, maxAge: number, groupYears = 3) {
  const natal = pos(planet, birth).lon;
  const f = (ms: number) => diff(pos(planet, new Date(ms)).lon, natal);
  const passes: SaturnPass[] = [];
  const step = 3 * DAY, t0 = birth.getTime() + minAge * 365.25 * DAY, t1 = birth.getTime() + maxAge * 365.25 * DAY;
  let prev = f(t0);
  for (let t = t0 + step; t <= t1; t += step) {
    const cur = f(t);
    if (Math.abs(cur) < 30 && Math.abs(prev) < 30 && (cur > 0) !== (prev > 0)) {
      const r = root(t - step, t, f);
      passes.push({ date: new Date(r).toISOString(), retro: pos(planet, new Date(r)).speed < 0, ageYears: (r - birth.getTime()) / (365.2425 * DAY) });
    }
    prev = cur;
  }
  const returns: SaturnReturn[] = [];
  for (const p of passes) {
    const last = returns[returns.length - 1];
    if (last && p.ageYears - last.passes[last.passes.length - 1].ageYears < groupYears) last.passes.push(p);
    else returns.push({ n: returns.length + 1, passes: [p], approxAge: 0 });
  }
  for (const r of returns) r.approxAge = Math.round(r.passes[0].ageYears * 10) / 10;
  const sg = signOf(natal);
  return { natal: { sign: sg.sign, deg: sg.deg, min: sg.min, retro: pos(planet, birth).speed < 0 }, returns };
}
void swissHouses;

// ---------- Live sky feed ----------
/** Six-hourly positions for the next two weeks plus upcoming sign changes and phases, so the browser can show the exact current sky from a cached page. */
export function skyFeed(now: Date) {
  const H = 3600000, step = 6 * H, start = Math.floor((now.getTime() - DAY) / step) * step, count = 65;
  const keys: PlanetKey[] = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto", "Chiron", "North Node"];
  const SLOW: Partial<Record<PlanetKey, number>> = { Jupiter: 1, Saturn: 1, Uranus: 2, Neptune: 2, Pluto: 2, Chiron: 1, "North Node": 1 };
  const bodies = keys.map((key) => {
    const lon = Array.from({ length: count }, (_, i) => Math.round(pos(key, new Date(start + i * step)).lon * 10000) / 10000);
    const signAt = (t: number) => Math.floor(norm(pos(key, new Date(t)).lon) / 30);
    const jump = SLOW[key] ? SLOW[key]! * DAY : step, want = key === "Moon" ? 7 : SLOW[key] ? 1 : 3;
    const changes: { at: string; sign: SignName; retro: boolean }[] = [];
    let t = now.getTime(), s = signAt(t);
    for (const limit = t + 25 * 365 * DAY; changes.length < want && t < limit; t += jump) {
      const n = signAt(t + jump);
      if (n === s) continue;
      const from = s, at = new Date(root(t, t + jump, (x) => (signAt(x) === from ? -1 : 1)));
      changes.push({ at: at.toISOString(), sign: SIGNS[n], retro: key !== "North Node" && pos(key, at).speed < 0 });
      s = n;
    }
    return { key: key as string, lon, changes };
  });
  const phases = phasesBetween(now, 2).map((p) => ({ name: p.name as string, at: p.at, sign: p.sign as string }));
  return { start, step, bodies, phases };
}
