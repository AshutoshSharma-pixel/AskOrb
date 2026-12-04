import { NextRequest, NextResponse } from "next/server";
import { limitFor, readUsed, minutesUntilReset } from "@/lib/quota";

export async function GET(req: NextRequest) {
  const limit = limitFor(req.nextUrl.searchParams.get("mode") || "dream");
  const used = readUsed(req.headers.get("cookie"));
  return NextResponse.json({ limit, remaining: Math.max(0, limit - used), resetInMinutes: minutesUntilReset() }, { headers: { "Cache-Control": "no-store" } });
}
