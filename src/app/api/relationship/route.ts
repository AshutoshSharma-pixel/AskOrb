import { NextRequest, NextResponse } from "next/server";
import { askJSON } from "@/lib/ai";
import { buildReport } from "@/lib/reportFacts";
import { buildPrompt } from "@/lib/reportPrompt";
import { KINDS, REPORTS, type ReportKind, type ReportText } from "@/lib/reports";
import { themesFor } from "@/lib/upsell";
import type { Person } from "@/lib/relationship";

// TODO(payments): verify a Razorpay / PayPal payment id before writing the report.
// Until then the written report is available only in development.
function isPaid() {
  return process.env.NODE_ENV !== "production" || process.env.UNLOCK_REPORTS === "true";
}

function person(raw: any): Person | null {
  const b = raw?.birth;
  if (!b) return null;
  const utc = new Date(b.utc);
  if (isNaN(utc.getTime()) || typeof b.lat !== "number" || typeof b.lon !== "number" || Math.abs(b.lat) > 90 || Math.abs(b.lon) > 180) return null;
  const name = String(raw.name || "").replace(/[^\p{L}\p{M} .'-]/gu, "").trim().slice(0, 30);
  return { name: name || "Friend", birth: { utc: utc.toISOString(), lat: b.lat, lon: b.lon, hasTime: !!b.hasTime, place: String(b.place || "").slice(0, 80) } };
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const kind = body?.kind as ReportKind;
  if (!KINDS.includes(kind)) return NextResponse.json({ error: "Unknown report." }, { status: 400 });
  const p1 = person(body.p1);
  const p2 = body.p2 ? person(body.p2) : undefined;
  if (!p1) return NextResponse.json({ error: "Your birth details are missing." }, { status: 400 });
  if (body.p2 && !p2) return NextResponse.json({ error: "Your partner's birth details are missing." }, { status: 400 });
  if (REPORTS[kind].partner === "required" && !p2) return NextResponse.json({ error: "Please add your partner's birth details." }, { status: 400 });
  if (p2 && p1.name === p2.name) p2.name = `${p2.name} (2)`;

  let built;
  try {
    built = buildReport(kind, p1, p2 ?? undefined);
  } catch (e) {
    console.error("report facts failed", e);
    return NextResponse.json({ error: "We could not calculate these charts. Please check the details." }, { status: 500 });
  }

  // Free preview: all numbers, no AI call.
  if (body.mode !== "report") return NextResponse.json({ data: built.data });

  if (!isPaid()) return NextResponse.json({ error: "Payment required" }, { status: 402 });

  const hist = (Array.isArray(body.history) ? body.history : []).slice(-8).map((h: any) => String(h?.text || "").slice(0, 200)).join(" ");
  const themes = themesFor(hist);
  const prompt = buildPrompt(kind, p1.name, p2?.name, built.factText, themes);
  try {
    const text = await askJSON<ReportText>(prompt, 5200, "claude");
    if (text && Array.isArray(text.sections) && text.sections.length) return NextResponse.json({ data: built.data, text });
  } catch (e) {
    console.error("report writing failed", e);
  }
  const demo: ReportText = {
    title: `${REPORTS[kind].name} for ${p1.name}${p2 ? ` and ${p2.name}` : ""}`,
    tagline: "Your chart facts are below.",
    sections: [{ heading: "Reading unavailable", body: "The AI is not configured yet. Add GEMINI_API_KEY (and ANTHROPIC_API_KEY for the best quality) to write your report. All the calculated chart facts are shown on this page." }],
    closing: "",
    demo: true,
  };
  return NextResponse.json({ data: built.data, text: demo });
}
