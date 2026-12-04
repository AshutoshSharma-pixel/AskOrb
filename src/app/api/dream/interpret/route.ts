import { NextRequest, NextResponse } from "next/server";
import { askJSON } from "@/lib/ai";

type Interpretation = { title: string; reading: string; themes: string[]; questions: string[] };

const FALLBACK: Interpretation = {
  title: "A dream worth listening to",
  reading:
    "Dreams often gather the feelings we have not had time to name and give them a shape. What stands out in yours is the way it holds a mood as much as a story. Notice which moment felt strongest, because that is usually where the meaning lives. Add a little more about how you felt on waking and the picture becomes clearer.",
  themes: ["Emotion", "Transition", "Memory"],
  questions: [
    "How did you feel at the exact moment the dream ended?",
    "Which person, place or object in the dream felt most familiar to you?",
    "What has been taking up most of your thoughts this past week?",
    "Is there something in your waking life you have been avoiding or waiting on?",
  ],
};

export async function POST(req: NextRequest) {
  const { dream } = await req.json().catch(() => ({ dream: "" }));
  const text = String(dream || "").trim().slice(0, 2000);
  if (text.length < 15) {
    return NextResponse.json({ error: "Please describe your dream in a little more detail." }, { status: 400 });
  }

  const prompt = `The dreamer describes their dream:
"""${text}"""

Return JSON with this exact shape:
{
  "title": "a short evocative title for this dream (max 6 words)",
  "reading": "a free first reading of 120 to 160 words that speaks directly to the details of this dream",
  "themes": ["three single-word themes"],
  "questions": ["exactly four short, personal, open questions that would help you interpret this dream more deeply for this particular person"]
}`;

  try {
    const out = await askJSON<Interpretation>(prompt, 900);
    if (out && out.reading && Array.isArray(out.questions) && out.questions.length >= 4) {
      return NextResponse.json({ ...out, questions: out.questions.slice(0, 4), themes: (out.themes || []).slice(0, 3) });
    }
  } catch (e) {
    console.error("interpret failed", e);
  }
  return NextResponse.json({ ...FALLBACK, demo: true });
}
