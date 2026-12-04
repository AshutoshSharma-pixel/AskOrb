import { NextRequest, NextResponse } from "next/server";
import { parseBirth } from "@/lib/birthInput";
import { limited } from "@/lib/rateLimit";
import { localToUTC, signOf } from "@/lib/chart";
import { solarReturnMoment, pos } from "@/lib/astroTools";
import { computeBirthChart } from "@/lib/birthChart";
import type { SolarResult } from "@/lib/toolTypes";

const H = { "Cache-Control": "no-store" };
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status, headers: H });

function local(ms: number, tz: string) {
  const f = new Intl.DateTimeFormat("en-CA", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date(ms));
  const g = (t: string) => f.find((p) => p.type === t)!.value;
  return { date: `${g("year")}-${g("month")}-${g("day")}`, time: `${g("hour")}:${g("minute")}` };
}

export async function POST(req: NextRequest) {
  if (limited(req, "sol", 30)) return bad("Too many requests. Please wait a minute and try again.", 429);
  const body = await req.json().catch(() => ({}));
  const pb = await parseBirth(body.birth);
  if ("error" in pb) return bad(pb.error, pb.status);
  const year = Number(body.year);
  if (!Number.isInteger(year) || year < 1901 || year > 2100) return bad("Please choose a year between 1901 and 2100.");
  let where = pb.input;
  if (body.where && (body.where.geo || body.where.place)) {
    const pw = await parseBirth({ ...body.where, date: pb.input.date }, {});
    if ("error" in pw) return bad(`Return location: ${pw.error}`, pw.status);
    where = pw.input;
  }
  try {
    const b = pb.input;
    const [y, m, d] = b.date.split("-").map(Number), [hh, mm] = b.hasTime && b.time ? b.time.split(":").map(Number) : [12, 0];
    const birthUtc = localToUTC(y, m, d, hh, mm, b.timezone);
    const moment = solarReturnMoment(birthUtc, year);
    const l = local(moment.getTime(), where.timezone);
    const chart = computeBirthChart({ date: l.date, time: l.time, hasTime: true, place: where.place, lat: where.lat, lon: where.lon, timezone: where.timezone });
    const s = signOf(pos("Sun", birthUtc).lon);
    const out: SolarResult = { year, momentUtc: moment.toISOString(), localDate: l.date, localTime: l.time, place: where.place, timezone: where.timezone, approx: !b.hasTime, natalSun: `${s.deg}°${String(s.min).padStart(2, "0")}′ ${s.sign}`, chart };
    return NextResponse.json(out, { headers: H });
  } catch (e) { console.error("solar return error", e); return bad("Something went wrong while calculating. Please try again.", 500); }
}
