// Shared validation for the birth data posted by the free tools. Returns either an error or a clean BirthInput.
import type { BirthInput } from "./birthChart";

export type ParsedBirth = { error: string; status: number } | { input: BirthInput };

export async function parseBirth(b: any, opts: { needPlace?: boolean } = {}): Promise<ParsedBirth> {
  const needPlace = opts.needPlace !== false;
  const date = String(b?.date || "");
  const rawTime = b?.unknownTime ? "" : String(b?.time || "");
  const place = String(b?.place || b?.geo?.label || "").trim().slice(0, 120);
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!m) return { error: "Please enter a birth date.", status: 400 };
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const real = new Date(Date.UTC(y, mo - 1, d));
  if (real.getUTCFullYear() !== y || real.getUTCMonth() !== mo - 1 || real.getUTCDate() !== d) return { error: "That date does not exist. Please check the day and month.", status: 400 };
  if (y < 1900 || y > 2100) return { error: "Please use a year between 1900 and 2100.", status: 400 };
  const tm = /^(\d{2}):(\d{2})$/.exec(rawTime);
  const hasTime = !!tm && Number(tm[1]) <= 23 && Number(tm[2]) <= 59;
  if (rawTime && !hasTime) return { error: "Please enter the birth time as hours and minutes, or tick I do not know my birth time.", status: 400 };
  if (!place && !needPlace) return { input: { date, time: undefined, hasTime: false, place: "", lat: 0, lon: 0, timezone: "UTC" } };
  if (!place) return { error: "Please enter the birth city.", status: 400 };
  const g = b?.geo;
  if (g && typeof g.lat === "number" && typeof g.lon === "number" && Math.abs(g.lat) <= 90 && Math.abs(g.lon) <= 180 && typeof g.timezone === "string") {
    try { new Intl.DateTimeFormat("en", { timeZone: g.timezone }); } catch { return { error: "We could not read that place. Please pick it again from the list.", status: 400 }; }
    return { input: { date, time: hasTime ? rawTime : undefined, hasTime, place: String(g.label || place).slice(0, 120), lat: g.lat, lon: g.lon, timezone: g.timezone } };
  }
  try {
    const geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(place)}&count=1&language=en&format=json`).then((r) => r.json());
    const hit = geo?.results?.[0];
    if (!hit) return { error: "We could not find that city. Try the city name only, for example Mumbai.", status: 404 };
    return { input: { date, time: hasTime ? rawTime : undefined, hasTime, place: [hit.name, hit.admin1, hit.country].filter(Boolean).join(", "), lat: hit.latitude, lon: hit.longitude, timezone: hit.timezone || "UTC" } };
  } catch {
    return { error: "We could not look up that city right now. Please try again.", status: 502 };
  }
}
