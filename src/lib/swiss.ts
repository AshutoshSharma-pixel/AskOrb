// Swiss Ephemeris (sweph) bridge. Server only. If the native module or its files are missing
// every function returns null and the caller falls back to astronomy-engine.
// Licence: Swiss Ephemeris is AGPL, or a paid Professional licence from Astrodienst for closed source.
import path from "node:path";

type Sweph = any;
let sw: Sweph | null | undefined;
let filesFound = false;

function load(): Sweph | null {
  if (sw !== undefined) return sw;
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const m = require("sweph");
    m.set_ephe_path(process.env.SWISSEPH_PATH || path.join(process.cwd(), "ephe"));
    const c = m.constants;
    const t = m.calc_ut(m.julday(2000, 1, 1, 12, c.SE_GREG_CAL), c.SE_SUN, c.SEFLG_SWIEPH | c.SEFLG_SPEED);
    filesFound = t.flag >= 0 && (t.flag & c.SEFLG_SWIEPH) !== 0;
    sw = t.flag >= 0 && Number.isFinite(t.data[0]) ? m : null;
  } catch (e) {
    console.error("Swiss Ephemeris unavailable, using astronomy-engine", e);
    sw = null;
  }
  return sw;
}

export const swissAvailable = () => load() !== null;
/** "swiss" with ephemeris files (0.001 arcsecond class), "moshier" built-in (about 1 arcsecond), or null. */
export const swissMode = (): "swiss" | "moshier" | null => (load() ? (filesFound ? "swiss" : "moshier") : null);

const jdUT = (d: Date) => d.getTime() / 86400000 + 2440587.5;

export type SwBody = "Sun" | "Moon" | "Mercury" | "Venus" | "Mars" | "Jupiter" | "Saturn" | "Uranus" | "Neptune" | "Pluto" | "TrueNode" | "MeanNode" | "Lilith" | "TrueLilith" | "Chiron" | "Juno" | "Ceres" | "Pallas" | "Vesta";

export function swissCalc(body: SwBody, date: Date): { lon: number; speed: number } | null {
  const m = load();
  if (!m) return null;
  const c = m.constants;
  const ids: Record<SwBody, number> = {
    Sun: c.SE_SUN, Moon: c.SE_MOON, Mercury: c.SE_MERCURY, Venus: c.SE_VENUS, Mars: c.SE_MARS, Jupiter: c.SE_JUPITER, Saturn: c.SE_SATURN,
    Uranus: c.SE_URANUS, Neptune: c.SE_NEPTUNE, Pluto: c.SE_PLUTO, TrueNode: c.SE_TRUE_NODE, MeanNode: c.SE_MEAN_NODE, Lilith: c.SE_MEAN_APOG, TrueLilith: c.SE_OSCU_APOG,
    Chiron: c.SE_CHIRON, Juno: c.SE_JUNO, Ceres: c.SE_CERES, Pallas: c.SE_PALLAS, Vesta: c.SE_VESTA,
  };
  try {
    const r = m.calc_ut(jdUT(date), ids[body], c.SEFLG_SWIEPH | c.SEFLG_SPEED);
    if (r.flag < 0 || !Number.isFinite(r.data[0])) return null;
    return { lon: ((r.data[0] % 360) + 360) % 360, speed: r.data[3] };
  } catch {
    return null;
  }
}

/** Placidus ("P") or whole sign ("W") cusps. Placidus fails near the polar circles, then null. */
export function swissHouses(date: Date, lat: number, lon: number, system: "P" | "W"): { cusps: number[]; asc: number; mc: number; vertex?: number } | null {
  const m = load();
  if (!m) return null;
  try {
    const r = m.houses(jdUT(date), lat, lon, system);
    const h = r?.data?.houses, p = r?.data?.points;
    if (!h || !p || h.length < 12 || !Number.isFinite(h[0]) || !Number.isFinite(p[0])) return null;
    if (typeof r.error === "string" && r.error.length) return null; // e.g. Placidus undefined, Swiss silently used Porphyry
    if (typeof r.flag === "number" && r.flag < 0) return null; // polar latitudes: Placidus fails and Swiss substitutes Porphyry, flagged only by -1
    return { cusps: h.slice(0, 12).map((x: number) => ((x % 360) + 360) % 360), asc: p[0], mc: p[1], vertex: Number.isFinite(p[3]) ? ((p[3] % 360) + 360) % 360 : undefined };
  } catch {
    return null;
  }
}

/** Equatorial position (right ascension and declination of date, degrees). Used for astrocartography lines. */
export function swissEquatorial(body: SwBody, date: Date): { ra: number; dec: number } | null {
  const m = load();
  if (!m) return null;
  const c = m.constants;
  const ids: Record<SwBody, number> = {
    Sun: c.SE_SUN, Moon: c.SE_MOON, Mercury: c.SE_MERCURY, Venus: c.SE_VENUS, Mars: c.SE_MARS, Jupiter: c.SE_JUPITER, Saturn: c.SE_SATURN,
    Uranus: c.SE_URANUS, Neptune: c.SE_NEPTUNE, Pluto: c.SE_PLUTO, TrueNode: c.SE_TRUE_NODE, MeanNode: c.SE_MEAN_NODE, Lilith: c.SE_MEAN_APOG, TrueLilith: c.SE_OSCU_APOG,
    Chiron: c.SE_CHIRON, Juno: c.SE_JUNO, Ceres: c.SE_CERES, Pallas: c.SE_PALLAS, Vesta: c.SE_VESTA,
  };
  try {
    const r = m.calc_ut(jdUT(date), ids[body], c.SEFLG_SWIEPH | c.SEFLG_EQUATORIAL);
    if (r.flag < 0 || !Number.isFinite(r.data[0]) || !Number.isFinite(r.data[1])) return null;
    return { ra: ((r.data[0] % 360) + 360) % 360, dec: r.data[1] };
  } catch {
    return null;
  }
}
