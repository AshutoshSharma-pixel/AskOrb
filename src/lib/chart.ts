import * as Astronomy from "astronomy-engine";
import { swissCalc, swissHouses } from "./swiss";

export const SIGNS = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces",
] as const;
export type SignName = (typeof SIGNS)[number];

export const BODIES = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"] as const;
export type BodyName = (typeof BODIES)[number];

export type Placement = { body: BodyName; lon: number; sign: SignName; deg: number; min: number; house?: number };
export type Chart = { placements: Placement[]; ascendant?: { lon: number; sign: SignName; deg: number; min: number }; hasTime: boolean };

const norm = (d: number) => ((d % 360) + 360) % 360;
const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

export function signOf(lon: number): { sign: SignName; deg: number; min: number } {
  const l = norm(lon);
  const idx = Math.floor(l / 30);
  const within = l - idx * 30;
  return { sign: SIGNS[idx], deg: Math.floor(within), min: Math.floor((within % 1) * 60) };
}

/** Geocentric tropical (true ecliptic of date) longitude of a body, in degrees. */
export function longitudeOf(body: BodyName, date: Date): number {
  const sw = swissCalc(body, date);
  if (sw) return sw.lon;
  const t = Astronomy.MakeTime(date);
  if (body === "Sun") return norm(Astronomy.SunPosition(t).elon);
  if (body === "Moon") return norm(Astronomy.EclipticGeoMoon(t).lon);
  const vec = Astronomy.GeoVector(Astronomy.Body[body], t, true);
  const rot = Astronomy.Rotation_EQJ_ECT(t);
  const ect = Astronomy.RotateVector(rot, vec);
  return norm(Astronomy.SphereFromVector(ect).lon);
}

/** Ascendant (rising degree) for a UTC instant and geographic position. */
export function ascendantLon(date: Date, latDeg: number, lonDeg: number): number {
  const sw = swissHouses(date, latDeg, lonDeg, "W");
  if (sw) return sw.asc;
  const t = Astronomy.MakeTime(date);
  const gast = Astronomy.SiderealTime(t); // hours
  const ramc = rad(norm(gast * 15 + lonDeg)); // local sidereal time in radians
  const T = (t.tt - 0) / 36525; // Julian centuries from J2000 (tt is days since J2000)
  const eps = rad(23.4392911 - (46.8150 * T) / 3600);
  const phi = rad(latDeg);
  const asc = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps)));
  return norm(deg(asc));
}

export function computeChart(utc: Date, lat: number, lon: number, hasTime: boolean): Chart {
  const asc = hasTime ? ascendantLon(utc, lat, lon) : undefined;
  const ascSign = asc !== undefined ? Math.floor(asc / 30) : undefined;
  const placements: Placement[] = BODIES.map((b) => {
    const l = longitudeOf(b, utc);
    const s = signOf(l);
    // Whole-sign houses: house 1 is the rising sign.
    const house = ascSign !== undefined ? ((Math.floor(l / 30) - ascSign + 12) % 12) + 1 : undefined;
    return { body: b, lon: l, ...s, house };
  });
  return {
    placements,
    ascendant: asc !== undefined ? { lon: asc, ...signOf(asc) } : undefined,
    hasTime,
  };
}

/** Convert a wall-clock time in an IANA time zone to a UTC Date. */
export function localToUTC(y: number, m: number, d: number, hh: number, mm: number, tz: string): Date {
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  const offsetAt = (ms: number) => {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: tz, hourCycle: "h23",
      year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric",
    }).formatToParts(new Date(ms));
    const g = (t: string) => Number(parts.find((p) => p.type === t)!.value);
    const asUTC = Date.UTC(g("year"), g("month") - 1, g("day"), g("hour"), g("minute"), g("second"));
    return asUTC - ms;
  };
  let ms = guess - offsetAt(guess);
  ms = guess - offsetAt(ms); // second pass handles DST boundaries
  return new Date(ms);
}

/** Midheaven (MC) ecliptic longitude for a UTC instant and geographic longitude. */
export function mcLon(date: Date, lonDeg: number, latDeg = 0): number {
  const sw = swissHouses(date, latDeg, lonDeg, "W");
  if (sw) return sw.mc;
  const t = Astronomy.MakeTime(date);
  const ramc = rad(norm(Astronomy.SiderealTime(t) * 15 + lonDeg));
  const T = t.tt / 36525;
  const eps = rad(23.4392911 - (46.8150 * T) / 3600);
  return norm(deg(Math.atan2(Math.sin(ramc), Math.cos(ramc) * Math.cos(eps))));
}
