import { NextRequest, NextResponse } from "next/server";
import { gate, consume } from "@/lib/entitlement";
import { readUsed, cookieFor } from "@/lib/quota";
import { askJSON } from "@/lib/ai";
import { buildReport } from "@/lib/reportFacts";
import { buildPrompt } from "@/lib/reportPrompt";
import { KINDS, REPORTS, type ReportKind, type ReportText } from "@/lib/reports";
import { themesFor } from "@/lib/upsell";
import type { Person } from "@/lib/relationship";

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

  // Short AI teaser shown under the free preview. Cheap model, a few per person per day.
  if (body.mode === "teaser") {
    const used = readUsed(req.headers.get("cookie"), "orb_k");
    if (used >= 6) return NextResponse.json({ teaser: "" });
    const who = p2 ? `${p1.name} and ${p2.name}` : p1.name;
    const prompt = `You write a short, intriguing preview for a western astrology ${REPORTS[kind].name}. Facts calculated from real charts are below. Use ONLY these facts, never invent placements.

Write 2 to 3 sentences, 55 to 75 words, in a warm, perceptive voice addressed to ${who} by name. Name one specific strength and one specific tension, citing the actual placement or aspect behind each in plain words. Then end on a line that opens a question the full report answers, without answering it. No predictions of breakups, death, illness or money. No em dashes, no emojis, no markdown, no greeting.

Return JSON: {"teaser": "..."}

FACTS:
${String(built.factText).slice(0, 3500)}`;
    let teaser = "";
    try {
      const out = await askJSON<{ teaser: string }>(prompt, 400, "gemini");
      teaser = typeof out?.teaser === "string" ? out.teaser.replace(/\u2014|\u2013/g, ",").slice(0, 600) : "";
    } catch {}
    const res = NextResponse.json({ teaser });
    if (teaser) res.headers.append("Set-Cookie", cookieFor(used + 1, "orb_k"));
    return res;
  }

  // Free preview: all numbers, no AI call.
  if (body.mode !== "report") return NextResponse.json({ data: { ...built.data, timeline: undefined } });

  const g = gate(req, kind);
  if (!g.ok) return NextResponse.json({ error: "Payment required" }, { status: 402 });

  const hist = (Array.isArray(body.history) ? body.history : []).slice(-8).map((h: any) => String(h?.text || "").slice(0, 200)).join(" ");
  const themes = themesFor(hist);
  const prompt = buildPrompt(kind, p1.name, p2?.name, built.factText, themes);
  try {
    const text = await askJSON<ReportText>(prompt, 9000, "claude");
    if (text && Array.isArray(text.sections) && text.sections.length) return consume(NextResponse.json({ data: built.data, text }), g);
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
