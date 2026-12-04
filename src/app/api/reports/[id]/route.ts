import { NextRequest, NextResponse } from "next/server";
import { readSession } from "@/lib/session";
import { getReport } from "@/lib/reportStore";

export async function GET(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const u = readSession(req.headers.get("cookie"));
  if (!u) return NextResponse.json({ error: "Sign in to see your reports." }, { status: 401 });
  const { id } = await ctx.params;
  const r = await getReport(id.replace(/[^\w-]/g, "").slice(0, 80));
  if (!r || r.owner !== u.sub || r.status !== "done") return NextResponse.json({ error: "Report not found." }, { status: 404 });
  return NextResponse.json({ id: r.id, kind: r.kind, data: r.data, text: r.text }, { headers: { "Cache-Control": "no-store" } });
}
