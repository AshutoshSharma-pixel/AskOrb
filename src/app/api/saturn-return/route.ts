import { NextRequest, NextResponse } from "next/server";
import { limited } from "@/lib/rateLimit";
import { saturnReturns, planetReturns } from "@/lib/astroTools";
import type { SaturnResult } from "@/lib/toolTypes";

const H = { "Cache-Control": "no-store" };
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status, headers: H });

export async function POST(req: NextRequest) {
  if (limited(req, "sat", 30)) return bad("Too many requests. Please wait a minute and try again.", 429);
  const body = await req.json().catch(() => ({}));
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(body.date || ""));
  if (!m) return bad("Please enter your birth date.");
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const real = new Date(Date.UTC(y, mo - 1, d, 12));
  if (real.getUTCFullYear() !== y || real.getUTCMonth() !== mo - 1 || real.getUTCDate() !== d) return bad("That date does not exist. Please check the day and month.");
  if (y < 1900 || y > 2100) return bad("Please use a year between 1900 and 2100.");
  if (real.getTime() > Date.now()) return bad("Please enter a birth date in the past.");
  try {
    const pl = String(body.planet || "Saturn");
    let out: SaturnResult;
    if (pl === "Saturn") { const r = saturnReturns(real); out = { natal: { sign: r.natalSaturn.sign, deg: r.natalSaturn.deg, min: r.natalSaturn.min, retro: r.natalSaturn.retro }, returns: r.returns }; }
    else if (pl === "Jupiter") out = planetReturns(real, "Jupiter", 10, 100);
    else if (pl === "Chiron") out = planetReturns(real, "Chiron", 40, 95);
    else if (pl === "North Node") out = planetReturns(real, "North Node", 17, 100);
    else return bad("Unknown planet.");
    return NextResponse.json(out, { headers: H });
  } catch (e) { console.error("saturn error", e); return bad("Something went wrong while calculating. Please try again.", 500); }
}
