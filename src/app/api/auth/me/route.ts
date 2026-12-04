import { NextRequest, NextResponse } from "next/server";
import { readSession } from "@/lib/session";

export async function GET(req: NextRequest) {
  const user = readSession(req.headers.get("cookie"));
  const ready = !!(process.env.NEXT_PUBLIC_FIREBASE_API_KEY && process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID);
  return NextResponse.json({ user, googleReady: ready, dev: process.env.NODE_ENV !== "production" }, { headers: { "Cache-Control": "no-store" } });
}
