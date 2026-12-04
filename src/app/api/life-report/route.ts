import { NextRequest, NextResponse } from "next/server";
import { askJSON } from "@/lib/ai";
import { chartContext } from "@/lib/transits";
import { themesFor } from "@/lib/upsell";

type Report = { title: string; sections: { heading: string; body: string }[]; closing: string };

// TODO(payments): verify a Razorpay / PayPal payment id here. Until then the
// Life Report is available only in development.
function isPaid(_req: NextRequest) {
  return process.env.NODE_ENV !== "production" || process.env.UNLOCK_REPORTS === "true";
}

const KIND: Record<string, string> = { dream: "Dream", tarot: "Tarot", chart: "Chart question", ask: "Question" };

export async function POST(req: NextRequest) {
  if (!isPaid(req)) return NextResponse.json({ error: "Payment required" }, { status: 402 });

  const body = await req.json().catch(() => null);
  const b = body?.birth;
  const utc = new Date(b?.utc);
  if (!b || isNaN(utc.getTime()) || typeof b.lat !== "number" || typeof b.lon !== "number" || Math.abs(b.lat) > 90 || Math.abs(b.lon) > 180) {
    return NextResponse.json({ error: "Birth details are missing." }, { status: 400 });
  }
  const name = String(body.name || "").replace(/[^\p{L}\p{M} .'-]/gu, "").trim().slice(0, 40) || "friend";
  const hist = (Array.isArray(body.history) ? body.history : [])
    .filter((h: any) => h && typeof h.text === "string" && KIND[h.t])
    .slice(-12)
    .map((h: any) => ({ t: h.t as string, text: String(h.text).slice(0, 300) }));

  const themes = themesFor(hist.map((h: any) => h.text).join(" "));
  const ctx = chartContext(utc, b.lat, b.lon, !!b.hasTime);
  const explored = hist.length
    ? hist.map((h: any) => `- ${KIND[h.t]}: ${h.text}`).join("\n")
    : "- They have not asked anything yet.";

  const prompt = `You are AskOrb, a warm, perceptive guide. Write a one-page personal Life Report for ${name}, combining their real western birth chart with what they have been asking about on our site. This is for reflection and entertainment.

Rules:
- Use ONLY the placements, houses, aspects and transits listed below. Never invent positions or degrees. If birth time is unknown, do not mention rising sign or houses.
- Tie their own questions, dreams and card readings to specific placements ("your Venus in Scorpio..."). Speak about themes and tendencies, never fixed events.
- Never predict death, illness, accidents, pregnancy, money outcomes or legal results. Never give dates for events.
- Plain text, short paragraphs. No markdown, no emojis, no em dashes. Address ${name} directly as "you".
- Total length about 550 to 700 words.

What they have been exploring${themes.length ? ` (main themes: ${themes.join(", ")})` : ""}:
${explored}

Their chart and the current sky:
${ctx}

Return JSON with this exact shape:
{
  "title": "short evocative title that includes ${name}'s name",
  "sections": [
    {"heading": "Your core", "body": "120-150 words on Sun, Moon and (only if known) rising"},
    {"heading": "What has been on your mind", "body": "150-200 words answering what they have been asking, using chart placements"},
    {"heading": "What your dreams and cards are echoing", "body": "90-130 words connecting any dream or tarot items to the chart. If there are none, write about the symbolic themes of their Moon and Neptune placements instead"},
    {"heading": "The sky around you now", "body": "100-140 words using the active transits listed, and saying honestly if little is active"},
    {"heading": "Your next steps", "body": "3 short practical suggestions separated by newlines, each one sentence"}
  ],
  "closing": "one warm closing sentence"
}`;

  try {
    const out = await askJSON<Report>(prompt, 3200, "claude");
    if (out && Array.isArray(out.sections) && out.sections.length) return NextResponse.json({ ...out, themes });
  } catch (e) {
    console.error("life report failed", e);
  }
  return NextResponse.json({
    title: `${name}'s Life Report`,
    sections: [{ heading: "Reading unavailable", body: "The AI is not configured yet. Add GEMINI_API_KEY (and ANTHROPIC_API_KEY for the best quality) to write your report." }],
    closing: "Your chart is shown above.",
    themes,
    demo: true,
  });
}
