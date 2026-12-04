import { NextRequest, NextResponse } from "next/server";
import { parseBirth } from "@/lib/birthInput";
import { limited } from "@/lib/rateLimit";
import { localToUTC, signOf } from "@/lib/chart";
import { pos } from "@/lib/astroTools";
import { lunarReturnMoments } from "@/lib/astroTools2";
import { computeBirthChart } from "@/lib/birthChart";
import type { LunarResult, LunarRow } from "@/lib/toolTypes";

const H = { "Cache-Control": "no-store" };
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status, headers: H });

function local(ms: number, tz: string) {
  const f = new Intl.DateTimeFormat("en-CA", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date(ms));
  const g = (t: string) => f.find((p) => p.type === t)!.value;
  return { date: `${g("year")}-${g("month")}-${g("day")}`, time: `${g("hour")}:${g("minute")}` };
}

export async function POST(req: NextRequest) {
  if (limited(req, "lunar", 20)) return bad("Too many requests. Please wait a minute and try again.", 429);
  const body = await req.json().catch(() => ({}));
  const pb = await parseBirth(body.birth);
  if ("error" in pb) return bad(pb.error, pb.status);
  const b = pb.input;
  if (!b.hasTime || !b.time) return bad("A lunar return needs your exact birth time, because the Moon moves about half a degree an hour.");
  let where = b;
  if (body.where && (body.where.geo || body.where.place)) {
    const pw = await parseBirth({ ...body.where, date: b.date }, {});
    if ("error" in pw) return bad(`Return location: ${pw.error}`, pw.status);
    where = pw.input;
  }
  let from = new Date();
  if (typeof body.start === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.start)) {
    from = new Date(`${body.start}T00:00:00Z`);
    if (!Number.isFinite(from.getTime()) || from.getUTCFullYear() < 1901 || from.getUTCFullYear() > 2099) return bad("Please choose a start date between 1901 and 2099.");
  }
  const index = Math.max(0, Math.min(12, Number.isInteger(body.index) ? body.index : 0));
  try {
    const [y, m, d] = b.date.split("-").map(Number), [hh, mm] = b.time.split(":").map(Number);
    const birthUtc = localToUTC(y, m, d, hh, mm, b.timezone);
    const natal = signOf(pos("Moon", birthUtc).lon);
    const moments = lunarReturnMoments(birthUtc, from, 13);
    const rows: LunarRow[] = [];
    let chart: LunarResult["chart"] | null = null;
    moments.forEach((mo, i) => {
      const l = local(mo.getTime(), where.timezone);
      const c = computeBirthChart({ date: l.date, time: l.time, hasTime: true, place: where.place, lat: where.lat, lon: where.lon, timezone: where.timezone });
      const moon = c.points.find((p) => p.key === "Moon"), sun = c.points.find((p) => p.key === "Sun"), asc = c.points.find((p) => p.key === "Ascendant");
      rows.push({ momentUtc: mo.toISOString(), localDate: l.date, localTime: l.time, moonSign: moon?.sign ?? natal.sign, sunSign: sun?.sign ?? "", rising: asc?.sign, moonHouse: c.placidusAvailable ? moon?.housePlacidus : moon?.houseWhole, phase: c.insights.moonPhase.name });
      if (i === index) chart = c;
    });
    if (!rows.length || !chart) return bad("Could not find a lunar return in that period. Please try another start date.", 500);
    const out: LunarResult = { natalMoon: `${natal.deg}°${String(natal.min).padStart(2, "0")}′ ${natal.sign}`, place: where.place, timezone: where.timezone, rows, index, chart };
    return NextResponse.json(out, { headers: H });
  } catch (e) { console.error("lunar return error", e); return bad("Something went wrong while calculating. Please try again.", 500); }
}
