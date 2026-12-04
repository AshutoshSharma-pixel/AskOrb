import { NextRequest, NextResponse } from "next/server";
import { readSession } from "@/lib/session";
import { listIndex } from "@/lib/reportStore";

// The signed-in person's saved reports (title and date only).
export async function GET(req: NextRequest) {
  const u = readSession(req.headers.get("cookie"));
  if (!u) return NextResponse.json({ error: "Sign in to see your reports." }, { status: 401 });
  return NextResponse.json({ items: await listIndex(u.sub) }, { headers: { "Cache-Control": "no-store" } });
}
