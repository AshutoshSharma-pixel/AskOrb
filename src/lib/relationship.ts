// Western (tropical) relationship astrology: synastry, composite, house overlays,
// and single-chart marriage / past-life / soulmate facts. No sidereal or Vedic methods.
// Every number here is computed; the AI only writes prose around these facts.
import { BODIES, SIGNS, longitudeOf, ascendantLon, mcLon, signOf, type BodyName, type SignName } from "./chart";
import { swissCalc, swissHouses, swissMode } from "./swiss";

export type Birth = { utc: string; lat: number; lon: number; hasTime: boolean; place: string };
export type Person = { name: string; birth: Birth };
export type Pt = { key: string; lon: number; sign: SignName; deg: number; min: number; house?: number; retro?: boolean; approx?: boolean; speed?: number };
export type Natal = {
  name: string; place: string; hasTime: boolean; pts: Pt[]; ascSign?: number;
  cusps?: number[]; houseSystem?: "Placidus" | "Whole Sign"; engine?: "swiss" | "moshier" | "astronomy-engine";
};

const norm = (d: number) => ((d % 360) + 360) % 360;
const sepOf = (a: number, b: number) => { const d = Math.abs(norm(a - b)); return d > 180 ? 360 - d : d; };
export const midpoint = (a: number, b: number) => { const d = ((b - a + 540) % 360) - 180; return norm(a + d / 2); };
const pad = (n: number) => String(n).padStart(2, "0");
export const fmtPt = (p: Pt) => `${p.deg}°${pad(p.min)}' ${p.sign}`;

const J2000_DAYS = (d: Date) => d.getTime() / 86400000 + 2440587.5 - 2451545.0;
export function meanNode(d: Date) {
  const T = J2000_DAYS(d) / 36525;
  return norm(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + (T * T * T) / 467441 - (T * T * T * T) / 60616000);
}
export function meanLilith(d: Date) {
  const T = J2000_DAYS(d) / 36525;
  const perigee = 83.3532465 + 4069.0137287 * T - 0.01032 * T * T - (T * T * T) / 80053 + (T * T * T * T) / 18999000;
  return norm(perigee + 180);
}
const houseOf = (lon: number, ascSign: number) => ((Math.floor(norm(lon) / 30) - ascSign + 12) % 12) + 1;
/** House of a longitude in a chart: Placidus cusps when available, otherwise whole sign. */
export function houseIn(N: { cusps?: number[]; ascSign?: number }, lon: number): number | undefined {
  if (N.cusps) {
    for (let i = 0; i < 12; i++) {
      const a = N.cusps[i], b = N.cusps[(i + 1) % 12];
      const span = (((b - a) % 360) + 360) % 360 || 360;
      if ((((lon - a) % 360) + 360) % 360 < span) return i + 1;
    }
  }
  return N.ascSign !== undefined ? houseOf(lon, N.ascSign) : undefined;
}
function isRetro(b: BodyName, d: Date) {
  const h = 3 * 3600 * 1000;
  const diff = ((longitudeOf(b, new Date(d.getTime() + h)) - longitudeOf(b, new Date(d.getTime() - h)) + 540) % 360) - 180;
  return diff < 0;
}

export function buildNatal(p: Person): Natal {
  const utc = new Date(p.birth.utc);
  const { lat, lon, hasTime } = p.birth;
  const hs = hasTime ? swissHouses(utc, lat, lon, "P") : null; // Placidus, Swiss Ephemeris
  const asc = hasTime ? (hs?.asc ?? ascendantLon(utc, lat, lon)) : undefined;
  const mc = hasTime ? (hs?.mc ?? mcLon(utc, lon, lat)) : undefined;
  const ascSign = asc !== undefined ? Math.floor(asc / 30) : undefined;
  const N: Natal = {
    name: p.name, place: p.birth.place, hasTime, pts: [], ascSign, cusps: hs?.cusps,
    houseSystem: hasTime ? (hs ? "Placidus" : "Whole Sign") : undefined,
    engine: swissMode() ?? "astronomy-engine",
  };
  const mk = (key: string, l: number, extra: Partial<Pt> = {}): Pt => ({ key, lon: norm(l), ...signOf(l), house: houseIn(N, l), ...extra });
  const pts: Pt[] = BODIES.map((b) => {
    const sw = swissCalc(b, utc);
    const speed = sw ? sw.speed : ((longitudeOf(b, new Date(utc.getTime() + 43200000)) - longitudeOf(b, new Date(utc.getTime() - 43200000)) + 540) % 360) - 180;
    return mk(b, longitudeOf(b, utc), { retro: b === "Sun" || b === "Moon" ? undefined : speed < 0, approx: b === "Moon" && !hasTime, speed });
  });
  const tn = swissCalc("TrueNode", utc), ml = swissCalc("Lilith", utc);
  const nn = tn ? tn.lon : meanNode(utc);
  pts.push(mk("North Node", nn), mk("South Node", nn + 180), mk("Lilith", ml ? ml.lon : meanLilith(utc)));
  for (const k of ["Chiron", "Juno"] as const) {
    const r = swissCalc(k, utc);
    if (r) pts.push(mk(k, r.lon, { retro: r.speed < 0, speed: r.speed }));
  }
  if (asc !== undefined && mc !== undefined) {
    pts.push(mk("Ascendant", asc, { house: 1 }), mk("Descendant", asc + 180, { house: 7 }), mk("Midheaven", mc, { house: 10 }));
    const sun = pts.find((q) => q.key === "Sun")!, moon = pts.find((q) => q.key === "Moon")!;
    // Sect: the Sun is above the horizon when it lies on the ecliptic half running from the Descendant through the Midheaven to the Ascendant.
    const day = (((sun.lon - asc) % 360) + 360) % 360 > 180;
    pts.push(mk("Part of Fortune", day ? asc + moon.lon - sun.lon : asc + sun.lon - moon.lon));
  }
  N.pts = pts;
  return N;
}

export const get = (n: { pts: Pt[] }, key: string) => n.pts.find((p) => p.key === key);

// ---------- aspects ----------
const ASPECTS = [
  { name: "conjunction", angle: 0, orb: 8, cls: "c" as const },
  { name: "sextile", angle: 60, orb: 5, cls: "h" as const },
  { name: "square", angle: 90, orb: 7, cls: "t" as const },
  { name: "trine", angle: 120, orb: 7, cls: "h" as const },
  { name: "opposition", angle: 180, orb: 8, cls: "t" as const },
];
const OUTER = new Set(["Uranus", "Neptune", "Pluto", "Chiron"]);
const MINOR = new Set(["Chiron", "Juno"]);
const ANGLES = new Set(["Ascendant", "Descendant", "Midheaven"]);
const POINTS = new Set(["North Node", "South Node", "Lilith"]);
const SKIP_CROSS = new Set(["South Node", "Descendant", "Part of Fortune"]); // mirrors of North Node / Ascendant

export type Asp = { a: string; b: string; aspect: string; cls: "c" | "h" | "t"; orb: number; limit: number; strength: number; exact: boolean; approx?: boolean; applying?: boolean; tone: "fusion" | "harmonious" | "tense"; imp: number };

function orbLimit(x: string, y: string, base: number) {
  let o = base;
  if (MINOR.has(x) || MINOR.has(y)) o = Math.min(o, 4);
  else if (ANGLES.has(x) || ANGLES.has(y) || POINTS.has(x) || POINTS.has(y)) o = Math.min(o, 5);
  else if (OUTER.has(x) || OUTER.has(y)) o = Math.min(o, 6);
  return o;
}
const PW: Record<string, number> = { Sun: 1, Moon: 1, Venus: 1, Mars: 0.9, Ascendant: 0.9, Mercury: 0.7, Saturn: 0.8, Jupiter: 0.6, "North Node": 0.7, Pluto: 0.6, Neptune: 0.4, Uranus: 0.4, Lilith: 0.3, Chiron: 0.5, Juno: 0.6, Midheaven: 0.4, Descendant: 0.6, "South Node": 0.5 };

function aspectOf(x: Pt, y: Pt, sameChart = false): Asp | null {
  if (ANGLES.has(x.key) && ANGLES.has(y.key)) return null;
  if (OUTER.has(x.key) && OUTER.has(y.key)) return null; // generational, not personal
  const s = sepOf(x.lon, y.lon);
  for (const asp of ASPECTS) {
    const orb = Math.abs(s - asp.angle);
    const limit = orbLimit(x.key, y.key, asp.orb);
    if (orb <= limit) {
      const approx = !!(x.approx || y.approx); // Moon calculated for noon: up to about 6.5 degrees off
      let applying: boolean | undefined;
      if (sameChart && x.speed !== undefined && y.speed !== undefined) {
        applying = Math.abs(sepOf(x.lon + x.speed * 0.01, y.lon + y.speed * 0.01) - asp.angle) < orb; // tiny time step: a full day overshoots for the Moon (13 degrees per day)
      }
      return {
        applying, a: x.key, b: y.key, aspect: asp.name, cls: asp.cls, orb, limit, strength: 1 - orb / limit, exact: orb <= 1 && !approx, approx,
        tone: asp.cls === "c" ? "fusion" : asp.cls === "h" ? "harmonious" : "tense",
        imp: (PW[x.key] ?? 0.3) * (PW[y.key] ?? 0.3) * (approx ? 0.5 : 1),
      };
    }
  }
  return null;
}

export function cross(A: Natal, B: Natal): Asp[] {
  const out: Asp[] = [];
  for (const x of A.pts) for (const y of B.pts) {
    if (SKIP_CROSS.has(x.key) || SKIP_CROSS.has(y.key)) continue;
    const a = aspectOf(x, y);
    if (a) out.push(a);
  }
  return out.sort((p, q) => q.strength * q.imp - p.strength * p.imp);
}

export function within(N: { pts: Pt[] }): Asp[] {
  const out: Asp[] = [];
  const pts = N.pts.filter((p) => !SKIP_CROSS.has(p.key));
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
    const a = aspectOf(pts[i], pts[j], true);
    if (a) out.push(a);
  }
  return out.sort((p, q) => q.strength * q.imp - p.strength * p.imp);
}

export const aspText = (a: Asp, A?: string, B?: string) => {
  const nn = (k: string, who?: string) => `${who ? who + "'s " : ""}${k}`;
  const base = `${nn(a.a, A)} ${a.aspect} ${nn(a.b, B)} (orb ${a.orb.toFixed(1)}°${a.exact ? ", exact" : ""}${a.approx ? ", approximate: Moon position uncertain without a birth time" : ""}${a.applying === undefined ? "" : a.applying ? ", applying" : ", separating"})`;
  const onSN = (a.a === "North Node" || a.b === "North Node") && a.aspect === "opposition";
  return onSN ? `${base}, which places the other planet on the South Node` : base;
};

// ---------- compatibility scoring (transparent, rule based) ----------
type Pol = { c: number; h: number; t: number };
const SOFT: Pol = { c: 1, h: 1, t: -0.55 };
const CHEM: Pol = { c: 1, h: 0.8, t: 0.75 };
const SAT: Pol = { c: 0.75, h: 1, t: 0.15 };
const JUP: Pol = { c: 1, h: 1, t: 0.5 };
const DEEP: Pol = { c: 0.7, h: 0.8, t: 0.35 };
const NODE: Pol = { c: 1, h: 0.7, t: 0.55 };
type Rule = [string, string, number, Pol];
export const CATS: { key: string; label: string; rules: Rule[] }[] = [
  { key: "emotional", label: "Emotional bond", rules: [
    ["Moon", "Moon", 1.2, SOFT], ["Moon", "Sun", 1.2, SOFT], ["Moon", "Venus", 1, SOFT], ["Moon", "Jupiter", 0.7, JUP],
    ["Moon", "Saturn", 0.8, { c: 0.2, h: 0.6, t: -0.6 }], ["Moon", "Neptune", 0.4, { c: 0.3, h: 0.5, t: -0.4 }],
    ["Moon", "Pluto", 0.5, DEEP], ["Moon", "Ascendant", 0.6, SOFT] ] },
  { key: "chemistry", label: "Attraction", rules: [
    ["Venus", "Mars", 1.5, CHEM], ["Sun", "Mars", 0.8, CHEM], ["Sun", "Venus", 0.9, SOFT], ["Venus", "Venus", 0.6, SOFT],
    ["Mars", "Mars", 0.5, { c: 0.8, h: 0.8, t: 0.2 }], ["Venus", "Pluto", 0.7, CHEM], ["Mars", "Pluto", 0.5, CHEM], ["Venus", "Ascendant", 0.7, SOFT] ] },
  { key: "mind", label: "Communication", rules: [
    ["Mercury", "Mercury", 1.2, SOFT], ["Mercury", "Sun", 0.8, SOFT], ["Mercury", "Moon", 1, SOFT], ["Mercury", "Venus", 0.7, SOFT],
    ["Mercury", "Mars", 0.6, { c: 0.5, h: 0.8, t: -0.3 }], ["Mercury", "Jupiter", 0.6, JUP],
    ["Mercury", "Saturn", 0.5, { c: 0.1, h: 0.5, t: -0.6 }], ["Mercury", "Neptune", 0.4, { c: -0.2, h: 0.3, t: -0.7 }] ] },
  { key: "commitment", label: "Commitment", rules: [
    ["Saturn", "Sun", 1.2, SAT], ["Saturn", "Moon", 1, SAT], ["Saturn", "Venus", 1.2, SAT], ["Saturn", "Ascendant", 0.8, SAT],
    ["Jupiter", "Sun", 0.8, JUP], ["Jupiter", "Venus", 0.8, JUP], ["Sun", "Sun", 0.8, { c: 1, h: 0.9, t: -0.3 }],
    ["Saturn", "Mars", 0.5, { c: -0.2, h: 0.5, t: -0.4 }],
    ["Juno", "Sun", 0.6, { c: 1, h: 0.9, t: 0.2 }], ["Juno", "Moon", 0.6, { c: 1, h: 0.9, t: 0.2 }], ["Juno", "Venus", 0.7, { c: 1, h: 0.9, t: 0.2 }],
    ["Juno", "Ascendant", 0.5, { c: 1, h: 0.9, t: 0.2 }], ["Juno", "Juno", 0.5, { c: 1, h: 0.9, t: 0.2 }] ] },
  { key: "destiny", label: "Destiny", rules: [
    ["North Node", "Sun", 1.2, NODE], ["North Node", "Moon", 1.2, NODE], ["North Node", "Venus", 1, NODE], ["North Node", "Mars", 0.6, NODE],
    ["North Node", "Saturn", 0.6, NODE], ["North Node", "Ascendant", 0.8, NODE], ["North Node", "North Node", 0.8, NODE],
    ["Pluto", "Sun", 0.6, DEEP], ["Pluto", "Moon", 0.6, DEEP], ["Pluto", "Venus", 0.8, DEEP],
    ["Chiron", "Sun", 0.5, DEEP], ["Chiron", "Moon", 0.5, DEEP], ["Chiron", "Venus", 0.5, DEEP] ] },
];
const CAT_W: Record<string, number> = { emotional: 1.2, chemistry: 1, mind: 0.8, commitment: 1, destiny: 0.6 };

export type CatScore = { key: string; label: string; score: number; top: string[] };
export function scoreSynastry(A: Natal, B: Natal, asps = cross(A, B)): { overall: number; cats: CatScore[] } {
  const moonApprox = !!(get(A, "Moon")?.approx || get(B, "Moon")?.approx);
  const cats = CATS.map((c) => {
    let net = 0;
    const contrib: { text: string; v: number }[] = [];
    for (const a of asps) {
      for (const [x, y, w, pol] of c.rules) {
        // a.a belongs to A, a.b belongs to B
        if (!((a.a === x && a.b === y) || (a.a === y && a.b === x))) continue;
        let wt = w;
        if (moonApprox && (a.a === "Moon" || a.b === "Moon")) wt *= 0.5;
        const v = wt * pol[a.cls] * a.strength;
        net += v;
        contrib.push({ text: aspText(a, A.name, B.name), v: Math.abs(v) });
        break;
      }
    }
    const score = Math.max(5, Math.min(97, Math.round(50 + 47 * Math.tanh(net / 2.2))));
    return { key: c.key, label: c.label, score, top: contrib.sort((p, q) => q.v - p.v).slice(0, 3).map((x) => x.text) };
  });
  const tw = Object.values(CAT_W).reduce((s, v) => s + v, 0);
  const overall = Math.round(cats.reduce((s, c) => s + c.score * CAT_W[c.key], 0) / tw);
  return { overall, cats };
}

// ---------- composite (midpoint) ----------
export function composite(A: Natal, B: Natal): Natal {
  const keys = [...BODIES, "North Node", "South Node", "Lilith"] as string[];
  const both = A.hasTime && B.hasTime;
  const ascA = get(A, "Ascendant"), ascB = get(B, "Ascendant");
  const asc = both && ascA && ascB ? midpoint(ascA.lon, ascB.lon) : undefined;
  const ascSign = asc !== undefined ? Math.floor(asc / 30) : undefined;
  const mk = (key: string, l: number, extra: Partial<Pt> = {}): Pt => ({ key, lon: norm(l), ...signOf(l), house: ascSign !== undefined ? houseOf(l, ascSign) : undefined, ...extra });
  const pts = keys.map((k) => mk(k, midpoint(get(A, k)!.lon, get(B, k)!.lon), k === "Moon" && (get(A, "Moon")!.approx || get(B, "Moon")!.approx) ? { approx: true } : {}));
  // Mercury and Venus always stay close to the Sun in a real sky. When the near midpoint puts either one more than 90 degrees from the composite Sun, use the far midpoint (add 180), as most composite software does.
  const cSun = pts.find((q) => q.key === "Sun")!;
  for (let i = 0; i < pts.length; i++) {
    const q = pts[i];
    if ((q.key === "Mercury" || q.key === "Venus") && sepOf(q.lon, cSun.lon) > 90) pts[i] = mk(q.key, q.lon + 180);
  }
  if (asc !== undefined) {
    pts.push(mk("Ascendant", asc, { house: 1 }), mk("Descendant", asc + 180, { house: 7 }));
    const mA = get(A, "Midheaven"), mB = get(B, "Midheaven");
    if (mA && mB) pts.push(mk("Midheaven", midpoint(mA.lon, mB.lon), { house: 10 }));
  }
  return { name: `${A.name} + ${B.name}`, place: "", hasTime: both, pts, ascSign };
}

// ---------- house overlays ----------
export function overlays(A: Natal, B: Natal) {
  if (B.ascSign === undefined) return [];
  const keys = ["Sun", "Moon", "Venus", "Mars", "Jupiter", "Saturn", "North Node", "Juno", "Chiron"];
  return keys.filter((k) => get(A, k)).map((k) => {
    const p = get(A, k)!;
    return { who: A.name, key: k, house: houseIn(B, p.lon)!, inChartOf: B.name };
  });
}

// ---------- single chart facts ----------
export const RULER: Record<SignName, { trad: BodyName; modern?: BodyName }> = {
  Aries: { trad: "Mars" }, Taurus: { trad: "Venus" }, Gemini: { trad: "Mercury" }, Cancer: { trad: "Moon" }, Leo: { trad: "Sun" },
  Virgo: { trad: "Mercury" }, Libra: { trad: "Venus" }, Scorpio: { trad: "Mars", modern: "Pluto" }, Sagittarius: { trad: "Jupiter" },
  Capricorn: { trad: "Saturn" }, Aquarius: { trad: "Saturn", modern: "Uranus" }, Pisces: { trad: "Jupiter", modern: "Neptune" },
};
const ord = (n: number) => (n === 1 ? "1st" : n === 2 ? "2nd" : n === 3 ? "3rd" : `${n}th`);
export const describePt = (p: Pt) =>
  `${p.key} ${fmtPt(p)}${p.house && p.key !== "Ascendant" && p.key !== "Descendant" && p.key !== "Midheaven" ? `, ${ord(p.house)} house` : ""}${p.retro ? ", retrograde" : ""}${p.approx ? " (approximate, birth time unknown)" : ""}`;

export function natalLines(N: Natal): string[] {
  const l: string[] = [];
  l.push(N.hasTime ? `Houses: ${N.houseSystem ?? "whole sign"}.` : "Birth time unknown: rising sign, houses and angles are NOT available. Moon position is approximate (calculated for noon). Do not guess them.");
  for (const k of ["Ascendant", "Descendant", "Midheaven"]) { const p = get(N, k); if (p) l.push(describePt(p)); }
  for (const p of N.pts) if (!ANGLES.has(p.key)) l.push(describePt(p));
  const a = within(N).slice(0, 14);
  if (a.length) { l.push("Key natal aspects:"); a.forEach((x) => l.push("- " + aspText(x))); }
  return l;
}

export function occupants(N: Natal, house: number) {
  return N.pts.filter((p) => p.house === house && !ANGLES.has(p.key) && p.key !== "South Node").map((p) => p.key);
}

export function ruledBy(N: Natal, sign: SignName) {
  const r = RULER[sign];
  const t = get(N, r.trad)!;
  const m = r.modern ? get(N, r.modern) : undefined;
  return { trad: t, modern: m };
}

/** Where today's slow planets sit relative to a natal chart. Themes only, never dates. */
export function transitLines(N: Natal, now: Date): string[] {
  const out: string[] = [];
  const slow: BodyName[] = ["Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"];
  for (const b of slow) {
    const l = longitudeOf(b, now);
    const s = signOf(l);
    const house = houseIn(N, l);
    out.push(`Transiting ${b} is in ${s.sign} ${s.deg}°${pad(s.min)}'${house ? `, passing through the ${ord(house)} house of this chart` : ""}${isRetro(b, now) ? " (retrograde)" : ""}`);
    for (const k of ["Sun", "Moon", "Venus", "Mars", "Ascendant", "Descendant"]) {
      const p = get(N, k);
      if (!p || p.approx) continue;
      const sp = sepOf(l, p.lon);
      for (const asp of ASPECTS) {
        const orb = Math.abs(sp - asp.angle);
        if (orb <= 2.5 && asp.cls !== "h") out.push(`- Transiting ${b} ${asp.name} natal ${k} (orb ${orb.toFixed(1)}°)`);
      }
    }
  }
  return out;
}

// ---------- pair indicators ("soul-level pull" markers astrologers cite) ----------
export function soulMarkers(A: Natal, B: Natal, asps = cross(A, B)): string[] {
  const out: string[] = [];
  const has = (a: Asp, x: string, y: string) => (a.a === x && a.b === y) || (a.a === y && a.b === x);
  const lim = (a: Asp, max: number) => a.orb <= max;
  for (const a of asps) {
    if (a.approx) continue;
    const t = aspText(a, A.name, B.name);
    if ((a.a === "North Node" || a.b === "North Node") && ["Sun", "Moon", "Venus", "Mars", "Ascendant", "Saturn"].some((k) => a.a === k || a.b === k) && (a.cls === "c" || a.aspect === "opposition") && lim(a, 4)) out.push(`Nodal tie: ${t}`);
    else if (has(a, "Sun", "Moon") && (a.cls === "c" || a.aspect === "trine" || a.aspect === "opposition") && lim(a, 4)) out.push(`Sun and Moon link: ${t}`);
    else if (has(a, "Venus", "Mars") && a.cls !== "h" && lim(a, 4)) out.push(`Venus and Mars link: ${t}`);
    else if (has(a, "Moon", "Moon") && (a.cls === "c" || a.aspect === "trine") && lim(a, 5)) out.push(`Moon to Moon: ${t}`);
    else if ((a.a === "Saturn" || a.b === "Saturn") && ["Sun", "Moon", "Venus", "Ascendant"].some((k) => a.a === k || a.b === k) && (a.cls === "c" || a.aspect === "opposition") && lim(a, 3)) out.push(`Saturn bond (long-term, serious): ${t}`);
    else if ((a.a === "Pluto" || a.b === "Pluto") && ["Sun", "Moon", "Venus", "Mars", "Ascendant"].some((k) => a.a === k || a.b === k) && (a.cls === "c" || a.aspect === "opposition") && lim(a, 3)) out.push(`Pluto intensity (transformative): ${t}`);
  }
  return out.slice(0, 10);
}

export const bigThree = (N: Natal) => ({
  sun: get(N, "Sun")!.sign, moon: get(N, "Moon")!.sign, rising: get(N, "Ascendant")?.sign, moonApprox: !!get(N, "Moon")?.approx,
});
export const signIndex = (s: SignName) => SIGNS.indexOf(s);
