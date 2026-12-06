// Free birth chart: everything computed server side from the same Swiss Ephemeris engine the reports use.
// Tropical zodiac, Placidus houses (Whole Sign alongside). Nothing here is stored.
import { buildNatal, within, get, RULER, type Pt } from "./relationship";
import { SIGNS, longitudeOf, ascendantLon, localToUTC, type SignName } from "./chart";
import { dignityOf, moonPhase } from "./chartReading";
import { pos } from "./astroTools";
import { swissHouses, swissCalc } from "./swiss";
import { houseIn } from "./relationship";
import { signOf } from "./chart";
import type { AspectOut, ChartResult, HouseOut, Insights, PointOut, RisingRange, Uncertainty } from "./birthChartTypes";

export type BirthInput = { date: string; time?: string; hasTime: boolean; place: string; lat: number; lon: number; timezone: string };

const norm = (d: number) => ((d % 360) + 360) % 360;
const signIdx = (lon: number) => Math.floor(norm(lon) / 30);
const ELEM = ["Fire", "Earth", "Air", "Water"] as const;
const MODE = ["Cardinal", "Fixed", "Mutable"] as const;
const PLANETS = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"];
const OUT_KEYS = new Set([...PLANETS, "North Node", "South Node", "Chiron", "Lilith", "Ascendant", "Descendant", "Midheaven", "Part of Fortune"]);

function offsetMinutes(ms: number, tz: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric",
  }).formatToParts(new Date(ms));
  const g = (t: string) => Number(parts.find((p) => p.type === t)!.value);
  return Math.round((Date.UTC(g("year"), g("month") - 1, g("day"), g("hour"), g("minute"), g("second")) - ms) / 60000);
}
const offsetLabel = (min: number) => `${min < 0 ? "-" : "+"}${String(Math.floor(Math.abs(min) / 60)).padStart(2, "0")}:${String(Math.abs(min) % 60).padStart(2, "0")}`;
function clock(ms: number, tz: string): string {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hourCycle: "h23", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date(ms));
  return `${parts.find((p) => p.type === "hour")!.value}:${parts.find((p) => p.type === "minute")!.value}`;
}

/** First instant in (t0, t1] where f changes from f(t0), found by bisection to about 30 seconds. */
function firstChange(t0: number, t1: number, f: (ms: number) => number): number {
  const v0 = f(t0);
  let lo = t0, hi = t1;
  for (let i = 0; i < 20 && hi - lo > 30000; i++) {
    const mid = Math.floor((lo + hi) / 2);
    if (f(mid) === v0) lo = mid; else hi = mid;
  }
  return hi;
}

export function computeBirthChart(inp: BirthInput): ChartResult {
  const [y, mo, d] = inp.date.split("-").map(Number);
  const [hh, mm] = inp.hasTime && inp.time ? inp.time.split(":").map(Number) : [12, 0];
  const utc = localToUTC(y, mo, d, hh, mm, inp.timezone);
  const N = buildNatal({ name: "Chart", birth: { utc: utc.toISOString(), lat: inp.lat, lon: inp.lon, hasTime: inp.hasTime, place: inp.place } });
  const asc = get(N, "Ascendant");
  const ascSign = N.ascSign;

  // ---- points ----
  const points: PointOut[] = N.pts.filter((p) => OUT_KEYS.has(p.key)).map((p: Pt) => ({
    key: p.key, lon: p.lon, sign: p.sign, deg: p.deg, min: p.min,
    housePlacidus: N.cusps && asc && p.key !== "Part of Fortune" ? p.house : N.cusps && asc ? p.house : undefined,
    houseWhole: ascSign !== undefined ? ((Math.floor(p.lon / 30) - ascSign + 12) % 12) + 1 : undefined,
    retro: p.retro, approx: p.approx, dignity: dignityOf(p.key, p.sign),
  }));
  for (const p of points) {
    if (p.key === "Ascendant") { p.housePlacidus = N.cusps ? 1 : undefined; p.houseWhole = 1; }
    if (p.key === "Descendant") { p.housePlacidus = N.cusps ? 7 : undefined; p.houseWhole = 7; }
  }

  // ---- houses ----
  let houses: ChartResult["houses"], cusps: ChartResult["cusps"];
  if (asc && ascSign !== undefined) {
    const mk = (cs: number[], occ: (p: PointOut) => number | undefined): HouseOut[] => cs.map((c, i) => {
      const s = SIGNS[signIdx(c)] as SignName;
      const within30 = norm(c) - signIdx(c) * 30;
      return {
        n: i + 1, sign: s, deg: Math.floor(within30), min: Math.floor((within30 % 1) * 60), lon: norm(c),
        ruler: RULER[s].trad + (RULER[s].modern ? ` / ${RULER[s].modern}` : ""),
        occupants: points.filter((p) => occ(p) === i + 1 && PLANETS.includes(p.key) || (occ(p) === i + 1 && ["North Node", "Chiron", "Lilith"].includes(p.key))).map((p) => p.key),
      };
    });
    const whole = Array.from({ length: 12 }, (_, i) => ascSign * 30 + i * 30);
    cusps = { whole, placidus: N.cusps };
    houses = { whole: mk(whole, (p) => p.houseWhole), placidus: N.cusps ? mk(N.cusps, (p) => p.housePlacidus) : undefined };
  }

  // ---- aspects (planets, Chiron, North Node and angles; Lilith and Juno left out) ----
  const aspects: AspectOut[] = within(N)
    .filter((a) => OUT_KEYS.has(a.a) && OUT_KEYS.has(a.b) && a.a !== "Lilith" && a.b !== "Lilith")
    .map((a) => ({ a: a.a, b: a.b, aspect: a.aspect as AspectOut["aspect"], orb: Math.round(a.orb * 100) / 100, tone: a.tone, applying: a.applying, exact: a.exact, approx: a.approx }))
    .sort((p, q) => p.orb - q.orb);

  // ---- insights ----
  const planets = PLANETS.map((k) => get(N, k)!);
  const elements = { Fire: [], Earth: [], Air: [], Water: [] } as Insights["elements"];
  const modalities = { Cardinal: [], Fixed: [], Mutable: [] } as Insights["modalities"];
  for (const p of planets) { const i = SIGNS.indexOf(p.sign); elements[ELEM[i % 4]].push(p.key); modalities[MODE[i % 3]].push(p.key); }
  const sun = get(N, "Sun")!, moon = get(N, "Moon")!;
  const stelliums: string[] = [];
  const bySign = new Map<string, string[]>(), byHouse = new Map<number, string[]>();
  for (const p of planets) {
    (bySign.get(p.sign) ?? bySign.set(p.sign, []).get(p.sign)!).push(p.key);
    const h = N.cusps ? p.house : ascSign !== undefined ? ((Math.floor(p.lon / 30) - ascSign + 12) % 12) + 1 : undefined;
    if (h) (byHouse.get(h) ?? byHouse.set(h, []).get(h)!).push(p.key);
  }
  for (const [s, v] of bySign) if (v.length >= 3) stelliums.push(`${v.join(", ")} in ${s}`);
  for (const [h, v] of byHouse) if (v.length >= 3) stelliums.push(`${v.join(", ")} in the ${h}${h === 1 ? "st" : h === 2 ? "nd" : h === 3 ? "rd" : "th"} house`);

  const pa = aspects.filter((a) => PLANETS.includes(a.a) && PLANETS.includes(a.b) && !a.approx);
  const has = (x: string, y: string, name: string) => pa.some((a) => a.aspect === name && ((a.a === x && a.b === y) || (a.a === y && a.b === x)));
  const patterns = new Set<string>();
  for (let i = 0; i < PLANETS.length; i++) for (let j = i + 1; j < PLANETS.length; j++) for (let k = j + 1; k < PLANETS.length; k++) {
    const [x, yy, z] = [PLANETS[i], PLANETS[j], PLANETS[k]];
    if (has(x, yy, "trine") && has(yy, z, "trine") && has(x, z, "trine")) {
      const el = ELEM[SIGNS.indexOf(get(N, x)!.sign) % 4];
      patterns.add(`Grand Trine in ${el}: ${x}, ${yy}, ${z}`);
    }
    for (const [apex, b, c] of [[x, yy, z], [yy, x, z], [z, x, yy]])
      if (has(b, c, "opposition") && has(apex, b, "square") && has(apex, c, "square")) patterns.add(`T-Square: ${b} opposite ${c}, both square ${apex} (apex ${apex})`);
  }
  let chartRuler: Insights["chartRuler"];
  if (asc) {
    const r = RULER[asc.sign];
    const rp = get(N, r.trad)!;
    chartRuler = { planet: r.trad, modern: r.modern, sign: rp.sign, house: N.cusps ? rp.house : ascSign !== undefined ? ((Math.floor(rp.lon / 30) - ascSign + 12) % 12) + 1 : undefined };
  }
  const sunHouse = N.cusps ? sun.house : ascSign !== undefined ? ((Math.floor(sun.lon / 30) - ascSign + 12) % 12) + 1 : undefined;
  const insights: Insights = {
    sect: sunHouse ? (sunHouse >= 7 ? "day" : "night") : undefined,
    moonPhase: moonPhase(sun.lon, moon.lon),
    elements, modalities, chartRuler,
    retrogrades: planets.filter((p) => p.retro).map((p) => p.key),
    stelliums, patterns: [...patterns],
  };

  // ---- what the birth time does and does not settle ----
  const uncertainty: Uncertainty = {};
  const tz = inp.timezone;
  const ascAt = (ms: number) => signIdx(ascendantLon(new Date(ms), inp.lat, inp.lon));
  if (!inp.hasTime) {
    const t0 = localToUTC(y, mo, d, 0, 0, tz).getTime();
    const t1 = localToUTC(y, mo, d + 1, 0, 0, tz).getTime();
    for (const [key, body] of [["sun", "Sun"], ["moon", "Moon"]] as const) {
      const f = (ms: number) => signIdx(longitudeOf(body, new Date(ms)));
      const a = f(t0), b = f(t1 - 60000);
      if (a !== b) uncertainty[key] = { signs: [SIGNS[a], SIGNS[b]], at: clock(firstChange(t0, t1, f), tz) };
    }
    for (const body of ["Mercury", "Venus", "Mars", "North Node", "Chiron", "Lilith"] as const) {
      try {
        const f = (ms: number) => signIdx(pos(body, new Date(ms)).lon);
        const a = f(t0), b = f(t1 - 60000);
        if (a !== b) (uncertainty.planets ??= {})[body] = { signs: [SIGNS[a], SIGNS[b]], at: clock(firstChange(t0, t1, f), tz) };
      } catch { /* ephemeris unavailable for this body */ }
    }
    const step = 10 * 60000;
    const ranges: RisingRange[] = [];
    let start = t0, cur = ascAt(t0);
    for (let t = t0 + step; t <= t1; t += step) {
      const s = ascAt(Math.min(t, t1 - 1000));
      if (s !== cur) {
        const edge = firstChange(t - step, t, ascAt);
        ranges.push({ sign: SIGNS[cur], from: clock(start, tz), to: clock(edge, tz) });
        start = edge; cur = s;
      }
    }
    ranges.push({ sign: SIGNS[cur], from: clock(start, tz), to: "24:00" });
    if (ranges.length > 1 && ranges[0].sign === ranges[ranges.length - 1].sign) { // same sign across midnight: join the ends
      ranges[0].from = ranges[ranges.length - 1].from;
      ranges.pop();
    }
    uncertainty.risingTable = ranges;
  } else if (asc) {
    const t = utc.getTime(), cur = ascAt(t), CAP = 360;
    let before = 0, after = 0;
    while (before < CAP && ascAt(t - (before + 1) * 60000) === cur) before++;
    while (after < CAP && ascAt(t + (after + 1) * 60000) === cur) after++;
    uncertainty.risingWindow = { sign: SIGNS[cur], before, after, capped: before >= CAP || after >= CAP };
    const mf = (ms: number) => signIdx(longitudeOf("Moon", new Date(ms)));
    uncertainty.moonNearEdge = mf(t - 3600000) !== mf(t + 3600000);
  }

  // ---- extras: Vertex and the four main asteroids ----
  const extras: PointOut[] = [];
  const mkExtra = (key: string, lon: number, retro?: boolean): PointOut => {
    const sg = signOf(lon);
    const house = inp.hasTime && N.cusps ? houseIn(N, lon) : undefined; // no Placidus cusps (polar latitude): leave Placidus empty, whole sign below
    return { key, lon, sign: sg.sign, deg: sg.deg, min: sg.min, housePlacidus: house, houseWhole: ascSign !== undefined ? ((Math.floor(lon / 30) - ascSign + 12) % 12) + 1 : undefined, retro };
  };
  if (inp.hasTime) {
    const hs = swissHouses(utc, inp.lat, inp.lon, "P") ?? swissHouses(utc, inp.lat, inp.lon, "W");
    if (hs?.vertex !== undefined) extras.push(mkExtra("Vertex", hs.vertex));
  }
  { const mn = swissCalc("MeanNode", utc); if (mn) extras.push(mkExtra("Mean North Node", mn.lon)); }
  { const tl = swissCalc("TrueLilith", utc); if (tl) extras.push(mkExtra("True Lilith", tl.lon)); }
  for (const body of ["Ceres", "Pallas", "Juno", "Vesta"] as const) {
    try { const r = pos(body, utc); extras.push(mkExtra(body, r.lon, r.speed < 0)); } catch { /* asteroid ephemeris unavailable */ }
  }
  if (!inp.hasTime) {
    const t0 = localToUTC(y, mo, d, 0, 0, tz).getTime(), t1 = localToUTC(y, mo, d + 1, 0, 0, tz).getTime();
    for (const body of ["Ceres", "Pallas", "Juno", "Vesta"] as const) {
      try {
        const f = (ms: number) => signIdx(pos(body, new Date(ms)).lon);
        const a = f(t0), b = f(t1 - 60000);
        if (a !== b) (uncertainty.planets ??= {})[body] = { signs: [SIGNS[a], SIGNS[b]], at: clock(firstChange(t0, t1, f), tz) };
      } catch { /* skip */ }
    }
  }

  return {
    place: inp.place, timezone: tz, date: inp.date, time: inp.hasTime ? inp.time : undefined, hasTime: inp.hasTime,
    lat: inp.lat, lon: inp.lon, utc: utc.toISOString(), utcOffset: offsetLabel(offsetMinutes(utc.getTime(), tz)), engine: N.engine ?? "astronomy-engine",
    placidusAvailable: !!N.cusps, points, extras, houses, cusps, aspects, insights, uncertainty,
  };
}
