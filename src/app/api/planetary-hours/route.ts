import { NextRequest, NextResponse } from "next/server";
import { limited } from "@/lib/rateLimit";
import { planetaryHours } from "@/lib/astroTools";

const H = { "Cache-Control": "no-store" };
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status, headers: H });

export async function POST(req: NextRequest) {
  if (limited(req, "ph", 60)) return bad("Too many requests. Please wait a minute and try again.", 429);
  const b = await req.json().catch(() => ({}));
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(b.date || ""));
  const g = b.geo;
  if (!m) return bad("Please enter a date.");
  if (!g || typeof g.lat !== "number" || typeof g.lon !== "number" || Math.abs(g.lat) > 66 || Math.abs(g.lon) > 180 || typeof g.timezone !== "string") return bad("Please pick your city from the list. Cities inside the polar circles have no regular sunrise and sunset, so they are not supported.");
  try { new Intl.DateTimeFormat("en", { timeZone: g.timezone }); } catch { return bad("We could not read that place. Please pick it again from the list."); }
  const y = Number(m[1]);
  if (y < 1900 || y > 2100) return bad("Please use a year between 1900 and 2100.");
  try {
    const r = planetaryHours(String(b.date), g.lat, g.lon);
    if (!r) return bad("No sunrise or sunset found for that place and date.");
    return NextResponse.json({ ...r, place: String(g.label || "").slice(0, 120), timezone: g.timezone }, { headers: H });
  } catch (e) { console.error("planetary hours error", e); return bad("Something went wrong. Please try again.", 500); }
}
