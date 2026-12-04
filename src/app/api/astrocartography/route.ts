import { NextRequest, NextResponse } from "next/server";
import { parseBirth } from "@/lib/birthInput";
import { limited } from "@/lib/rateLimit";
import { localToUTC } from "@/lib/chart";
import { astroLines, citiesWithInfluences, acgThemes, influencesAt } from "@/lib/astroTools2";
import type { AcgResult } from "@/lib/acgText";

const H = { "Cache-Control": "no-store" };
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status, headers: H });

export async function POST(req: NextRequest) {
  if (limited(req, "acg", 20)) return bad("Too many requests. Please wait a minute and try again.", 429);
  const body = await req.json().catch(() => ({}));
  const pb = await parseBirth(body.birth);
  if ("error" in pb) return bad(pb.error, pb.status);
  const b = pb.input;
  if (!b.hasTime || !b.time) return bad("Astrocartography needs your exact birth time. A few minutes of error moves the lines by about a degree of longitude per four minutes.");
  try {
    const [y, m, d] = b.date.split("-").map(Number), [hh, mm] = b.time.split(":").map(Number);
    const birthUtc = localToUTC(y, m, d, hh, mm, b.timezone);
    const { lines, gst, eq } = astroLines(birthUtc);
    if (!lines.length) return bad("The ephemeris is unavailable right now. Please try again later.", 503);
    const cities = citiesWithInfluences(lines, gst, eq);
    const out: AcgResult = { place: b.place, date: b.date, time: b.time, utc: birthUtc.toISOString(), lines, cities, themes: acgThemes(cities) };
    const c = body.check;
    if (c && typeof c.lat === "number" && typeof c.lon === "number" && Math.abs(c.lat) <= 85 && Math.abs(c.lon) <= 180) {
      out.checked = { name: String(c.label || "Your place").slice(0, 80), cc: "", lat: c.lat, lon: c.lon, influences: influencesAt(c.lat, c.lon, lines, gst, eq) };
    }
    return NextResponse.json(out, { headers: H });
  } catch (e) { console.error("astrocartography error", e); return bad("Something went wrong while calculating. Please try again.", 500); }
}
