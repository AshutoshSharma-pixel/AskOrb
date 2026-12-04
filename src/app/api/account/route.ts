import { NextRequest, NextResponse } from "next/server";
import { readSession, clearSessionCookie } from "@/lib/session";
import { deleteAllFor } from "@/lib/store";

// Deletes the signed-in person's journal and account record, then signs them out.
export async function DELETE(req: NextRequest) {
  const u = readSession(req.headers.get("cookie"));
  if (!u) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  await deleteAllFor(u.sub);
  return NextResponse.json({ ok: true }, { headers: { "Set-Cookie": clearSessionCookie(), "Cache-Control": "no-store" } });
}
