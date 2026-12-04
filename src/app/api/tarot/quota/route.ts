import { NextRequest, NextResponse } from "next/server";
import { TAROT_LIMIT, TAROT_COOKIE, readUsed, minutesUntilReset } from "@/lib/quota";

export async function GET(req: NextRequest) {
  const used = readUsed(req.headers.get("cookie"), TAROT_COOKIE);
  return NextResponse.json({ limit: TAROT_LIMIT, remaining: Math.max(0, TAROT_LIMIT - used), resetInMinutes: minutesUntilReset() }, { headers: { "Cache-Control": "no-store" } });
}
