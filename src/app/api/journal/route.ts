import { NextRequest, NextResponse } from "next/server";
import { readSession } from "@/lib/session";
import { addEntry, listEntries, removeEntry } from "@/lib/store";

const NO_STORE = { "Cache-Control": "no-store" };

export async function GET(req: NextRequest) {
  const u = readSession(req.headers.get("cookie"));
  if (!u) return NextResponse.json({ error: "Sign in to open your journal." }, { status: 401 });
  return NextResponse.json({ entries: await listEntries(u.sub) }, { headers: NO_STORE });
}

export async function POST(req: NextRequest) {
  const u = readSession(req.headers.get("cookie"));
  if (!u) return NextResponse.json({ error: "Sign in to save to your journal." }, { status: 401 });
  const body = await req.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (!text) return NextResponse.json({ error: "Nothing to save." }, { status: 400 });
  const entry = await addEntry(u.sub, { type: String(body.type || "note"), title: String(body.title || ""), text });
  return NextResponse.json({ entry }, { headers: NO_STORE });
}

export async function DELETE(req: NextRequest) {
  const u = readSession(req.headers.get("cookie"));
  if (!u) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  const id = req.nextUrl.searchParams.get("id") || "";
  const ok = id ? await removeEntry(u.sub, id) : false;
  return NextResponse.json({ ok }, { headers: NO_STORE });
}
