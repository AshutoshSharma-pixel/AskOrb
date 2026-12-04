import { NextRequest, NextResponse } from "next/server";
import { computeBirthChart } from "@/lib/birthChart";

// Light in-memory limiter per client address. Cloudflare sits in front for real abuse protection.
const hits = new Map<string, { n: number; t: number }>();
function limited(ip: string): boolean {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 60000) { hits.set(ip, { n: 1, t: now }); if (hits.size > 5000) hits.clear(); return false; }
  h.n++;
  return h.n > 40;
}

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: NextRequest) {
  const ip = req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return bad("Too many requests. Please wait a minute and try again.", 429);

  const body = await req.json().catch(() => ({}));
  const date = String(body.date || "");
  const rawTime = body.unknownTime ? "" : String(body.time || "");
  const place = String(body.place || body.geo?.label || "").trim().slice(0, 120);

  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!m) return bad("Please enter your birth date.");
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const real = new Date(Date.UTC(y, mo - 1, d));
  if (real.getUTCFullYear() !== y || real.getUTCMonth() !== mo - 1 || real.getUTCDate() !== d) return bad("That date does not exist. Please check the day and month.");
  if (y < 1900 || y > 2100) return bad("Please use a year between 1900 and 2100.");
  if (!place) return bad("Please enter your birth city.");

  const tm = /^(\d{2}):(\d{2})$/.exec(rawTime);
  const hasTime = !!tm && Number(tm[1]) <= 23 && Number(tm[2]) <= 59;
  if (rawTime && !hasTime) return bad("Please enter the birth time as hours and minutes, or tick I do not know my birth time.");

  let lat: number, lon: number, timezone: string, label: string;
  const g = body.geo;
  if (g && typeof g.lat === "number" && typeof g.lon === "number" && Math.abs(g.lat) <= 90 && Math.abs(g.lon) <= 180 && typeof g.timezone === "string") {
    try { new Intl.DateTimeFormat("en", { timeZone: g.timezone }); } catch { return bad("We could not read that place. Please pick it again from the list."); }
    lat = g.lat; lon = g.lon; timezone = g.timezone; label = String(g.label || place).slice(0, 120);
  } else {
    try {
      const geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(place)}&count=1&language=en&format=json`).then((r) => r.json());
      const hit = geo?.results?.[0];
      if (!hit) return bad("We could not find that city. Try the city name only, for example Mumbai.", 404);
      lat = hit.latitude; lon = hit.longitude; timezone = hit.timezone || "UTC";
      label = [hit.name, hit.admin1, hit.country].filter(Boolean).join(", ");
    } catch {
      return bad("We could not look up that city right now. Please try again.", 502);
    }
  }

  try {
    const result = computeBirthChart({ date, time: hasTime ? rawTime : undefined, hasTime, place: label, lat, lon, timezone });
    return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("birth chart error", e);
    return bad("Something went wrong while calculating your chart. Please try again.", 500);
  }
}
