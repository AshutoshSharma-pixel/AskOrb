import { NextRequest, NextResponse } from "next/server";
import { limited } from "@/lib/rateLimit";
import { sunSignOnDate } from "@/lib/astroTools";

const H = { "Cache-Control": "no-store" };
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status, headers: H });

export async function POST(req: NextRequest) {
  if (limited(req, "sun", 60)) return bad("Too many requests. Please wait a minute and try again.", 429);
  const body = await req.json().catch(() => ({}));
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(body.date || ""));
  if (!m) return bad("Please enter a date.");
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const real = new Date(Date.UTC(y, mo - 1, d, 12));
  if (real.getUTCFullYear() !== y || real.getUTCMonth() !== mo - 1 || real.getUTCDate() !== d) return bad("That date does not exist. Please check the day and month.");
  if (y < 1900 || y > 2100) return bad("Please use a year between 1900 and 2100.");
  try { return NextResponse.json(sunSignOnDate(y, mo, d), { headers: H }); }
  catch (e) { console.error("sun sign error", e); return bad("Something went wrong. Please try again.", 500); }
}
