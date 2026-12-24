import { NextRequest, NextResponse } from "next/server";
import { limited } from "@/lib/rateLimit";
import { planetaryHours } from "@/lib/astroTools";
import { localToUTC } from "@/lib/chart";

const H = { "Cache-Control": "no-store" };
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status, headers: H });
const dayBefore = (d: string) => new Date(Date.parse(d + "T00:00:00Z") - 86400000).toISOString().slice(0, 10);

/** date: "today" (in the chosen city) or YYYY-MM-DD. time: optional HH:MM, for example a birth time. */
export async function POST(req: NextRequest) {
  if (limited(req, "ph", 60)) return bad("Too many requests. Please wait a minute and try again.", 429);
  const b = await req.json().catch(() => ({}));
  const g = b.geo;
  if (!g || typeof g.lat !== "number" || typeof g.lon !== "number" || Math.abs(g.lat) > 66 || Math.abs(g.lon) > 180 || typeof g.timezone !== "string") return bad("Please pick your city from the list. Places inside the polar circles have no regular sunrise and sunset, so they are not supported.");
  let today: string;
  try { today = new Date().toLocaleDateString("en-CA", { timeZone: g.timezone }); } catch { return bad("We could not read that place. Please pick it again from the list."); }
  let date = b.date === "today" ? today : String(b.date || "");
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!m || Number.isNaN(Date.parse(date + "T00:00:00Z"))) return bad("Please enter a date.");
  if (Number(m[1]) < 1900 || Number(m[1]) > 2100) return bad("Please use a year between 1900 and 2100.");
  const tm = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(b.time || ""));
  try {
    const focus = tm ? localToUTC(+m[1], +m[2], +m[3], +tm[1], +tm[2], g.timezone).getTime() : date === today ? Date.now() : null;
    let r = planetaryHours(date, g.lat, g.lon);
    // The planetary day runs from sunrise to sunrise, so the hours before dawn belong to the day before.
    const early = !!r && focus !== null && focus < Date.parse(r.sunrise);
    if (early) { date = dayBefore(date); r = planetaryHours(date, g.lat, g.lon); }
    if (!r) return bad("The Sun does not rise and set normally at that place on that date, so there are no planetary hours.");
    return NextResponse.json({ ...r, date, early, mode: tm ? "time" : focus !== null ? "now" : "date", focus: focus === null ? null : new Date(focus).toISOString(), place: String(g.label || "").slice(0, 120), timezone: g.timezone }, { headers: H });
  } catch (e) { console.error("planetary hours error", e); return bad("Something went wrong. Please try again.", 500); }
}
