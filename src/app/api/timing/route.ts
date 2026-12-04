import { NextRequest, NextResponse } from "next/server";
import { relationshipTiming } from "@/lib/timing";

// Free, no AI: calculated partnership timing windows for a birth chart.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const b = body?.birth;
  const utc = new Date(b?.utc);
  if (!b || isNaN(utc.getTime()) || typeof b.lat !== "number" || typeof b.lon !== "number" || Math.abs(b.lat) > 90 || Math.abs(b.lon) > 180) {
    return NextResponse.json({ error: "Birth details are missing." }, { status: 400 });
  }
  try {
    const T = relationshipTiming(utc, b.lat, b.lon, !!b.hasTime);
    return NextResponse.json({ windows: T.windows, firdaria: T.firdaria.slice(0, 2), profections: T.profections, hasTime: !!b.hasTime });
  } catch {
    return NextResponse.json({ error: "Could not calculate timing." }, { status: 500 });
  }
}
