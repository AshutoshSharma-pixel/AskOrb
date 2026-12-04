import { NextRequest, NextResponse } from "next/server";
import { computeChart, localToUTC } from "@/lib/chart";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const date = String(body.date || "");
  const time = body.time ? String(body.time) : "";
  const place = String(body.place || body.geo?.label || "").trim().slice(0, 120);

  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!m || !place) {
    return NextResponse.json({ error: "Please enter your birth date and birth city." }, { status: 400 });
  }
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  if (y < 1900 || y > 2100) return NextResponse.json({ error: "Please use a year between 1900 and 2100." }, { status: 400 });

  let hh = 12, mm = 0;
  const hasTime = /^\d{2}:\d{2}$/.test(time);
  if (hasTime) [hh, mm] = time.split(":").map(Number);

  // A place picked from the suggestions arrives already resolved.
  const g = body.geo;
  let picked: { name: string; latitude: number; longitude: number; timezone: string; label: string } | null = null;
  if (g && typeof g.lat === "number" && typeof g.lon === "number" && Math.abs(g.lat) <= 90 && Math.abs(g.lon) <= 180 && typeof g.timezone === "string") {
    try { new Intl.DateTimeFormat("en", { timeZone: g.timezone }); picked = { name: String(g.label || "").slice(0, 120), latitude: g.lat, longitude: g.lon, timezone: g.timezone, label: String(g.label || "").slice(0, 120) }; } catch {}
  }

  try {
    if (picked) {
      const utc = localToUTC(y, mo, d, hh, mm, picked.timezone);
      const chart = computeChart(utc, picked.latitude, picked.longitude, hasTime);
      return NextResponse.json({
        place: picked.label,
        timezone: picked.timezone,
        chart,
        birth: { utc: utc.toISOString(), lat: picked.latitude, lon: picked.longitude, hasTime, place: picked.label },
      });
    }
    const geo = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(place)}&count=1&language=en&format=json`
    ).then((r) => r.json());
    const hit = geo?.results?.[0];
    if (!hit) return NextResponse.json({ error: "We could not find that city. Try the city name only, e.g. Mumbai." }, { status: 404 });

    const utc = localToUTC(y, mo, d, hh, mm, hit.timezone || "UTC");
    const chart = computeChart(utc, hit.latitude, hit.longitude, hasTime);
    return NextResponse.json({
      place: [hit.name, hit.admin1, hit.country].filter(Boolean).join(", "),
      timezone: hit.timezone,
      chart,
      birth: { utc: utc.toISOString(), lat: hit.latitude, lon: hit.longitude, hasTime, place: [hit.name, hit.country].filter(Boolean).join(", ") },
    });
  } catch (e) {
    console.error("chart error", e);
    return NextResponse.json({ error: "Something went wrong while calculating your chart. Please try again." }, { status: 500 });
  }
}
