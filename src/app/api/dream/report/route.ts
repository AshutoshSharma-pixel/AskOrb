import { NextRequest, NextResponse } from "next/server";
import { askJSON } from "@/lib/ai";

type Report = {
  title: string;
  sections: { heading: string; body: string }[];
  closing: string;
};

// TODO(payments): replace with real verification of a Razorpay / PayPal payment id.
// Until then the full report is only available in development.
function isPaid(_req: NextRequest) {
  return process.env.NODE_ENV !== "production" || process.env.UNLOCK_REPORTS === "true";
}

const FALLBACK: Report = {
  title: "Your dream report",
  sections: [
    { heading: "The heart of the dream", body: "Add your GEMINI_API_KEY to generate your full personal report. This placeholder only shows the layout." },
    { heading: "Symbols and what they carry", body: "Each image in your dream is read in the context of your answers." },
    { heading: "What it may be asking of you", body: "Gentle, practical reflections drawn from your own words." },
    { heading: "Questions to carry with you", body: "A few prompts to journal on over the coming days." },
  ],
  closing: "Dreams are invitations, not instructions. Take what resonates and leave the rest.",
};

export async function POST(req: NextRequest) {
  if (!isPaid(req)) {
    return NextResponse.json({ error: "Payment required" }, { status: 402 });
  }
  const { dream, questions, answers } = await req.json().catch(() => ({}));
  const text = String(dream || "").slice(0, 2000);
  const qa = (Array.isArray(questions) ? questions : [])
    .slice(0, 4)
    .map((q: string, i: number) => `Q: ${String(q).slice(0, 300)}\nA: ${String((answers || [])[i] || "").slice(0, 600)}`)
    .join("\n\n");

  const prompt = `Write a full personal dream report.

Dream:
"""${text}"""

The dreamer's answers:
${qa}

Return JSON with this exact shape:
{
  "title": "short evocative title",
  "sections": [
    {"heading": "The heart of the dream", "body": "150-200 words"},
    {"heading": "Symbols and what they carry", "body": "200-260 words, cover the 3 to 5 most important images and tie each to the dreamer's answers"},
    {"heading": "Emotional undercurrent", "body": "140-180 words"},
    {"heading": "What it may be asking of you", "body": "150-200 words, gentle practical reflection, no predictions"},
    {"heading": "Questions to carry with you", "body": "4 reflective journaling prompts separated by newlines"}
  ],
  "closing": "one or two warm closing sentences"
}`;

  try {
    const out = await askJSON<Report>(prompt, 3200, "claude");
    if (out && Array.isArray(out.sections) && out.sections.length) return NextResponse.json(out);
  } catch (e) {
    console.error("report failed", e);
  }
  return NextResponse.json({ ...FALLBACK, demo: true });
}
