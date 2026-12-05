import { NextRequest, NextResponse } from "next/server";
import { gate, consume } from "@/lib/entitlement";
import { askJSON } from "@/lib/ai";
import { DECK, CELTIC_POSITIONS } from "@/lib/deck";

type Report = { title: string; sections: { heading: string; body: string }[]; closing: string };

const TOPICS = ["general", "love", "career", "money", "self"];

export async function POST(req: NextRequest) {
  const g = gate(req, "tarot");
  if (!g.ok) return NextResponse.json({ error: "Payment required" }, { status: 402 });

  const body = await req.json().catch(() => null);
  const raw = Array.isArray(body?.cards) ? body.cards : [];
  if (raw.length !== 10) return NextResponse.json({ error: "A Celtic Cross needs 10 cards." }, { status: 400 });
  const cards = raw.map((c: any) => {
    const card = DECK.find((d) => d.name === c?.name);
    return card ? { card, reversed: !!c.reversed } : null;
  });
  if (cards.some((c: any) => !c) || new Set(cards.map((c: any) => c.card.name)).size !== 10) {
    return NextResponse.json({ error: "Invalid cards." }, { status: 400 });
  }
  const topic = TOPICS.includes(body.topic) ? body.topic : "general";
  const question = typeof body.question === "string" ? body.question.trim().slice(0, 300) : "";

  const spread = cards
    .map((c: any, i: number) => {
      const p = CELTIC_POSITIONS[i];
      return `${i + 1}. ${p.long} (${p.hint}): ${c.card.name}, ${c.reversed ? "reversed" : "upright"}. Meaning: ${c.reversed ? c.card.reversed : c.card.upright} Keywords: ${c.card.keywords.join(", ")}.`;
    })
    .join("\n");

  const prompt = `You are AskOrb, a warm and perceptive tarot reader. Write a full Celtic Cross reading using the traditional Rider-Waite-Smith meanings supplied. Read it as a mirror for reflection, never as fate.

Rules:
- Use only the cards provided. Never invent cards, symbols or meanings.
- Plain text, no markdown, no emojis, no em dashes.
- Never predict death, illness, pregnancy, money outcomes or legal results.
- Answer the question directly and confidently from the cards. For when, whether or yes or no questions, read what the cards point toward (energy, momentum, readiness, patterns, choices) and give a clear lean without exact dates. Never write disclaimers or meta lines about what tarot can or cannot do, such as "tarot cannot predict"; the site already carries a disclaimer.
- Name each card as you use it and say if it is reversed. Show how cards in different positions talk to each other.

Topic: ${topic}
Question: ${question || "No specific question, a general reading about where I am right now."}

Spread:
${spread}

Return JSON with this exact shape:
{
  "title": "short evocative title",
  "sections": [
    {"heading": "The heart of the matter", "body": "150-200 words on cards 1 and 2"},
    {"heading": "Roots and recent past", "body": "130-170 words on cards 3 and 4"},
    {"heading": "What you are reaching for", "body": "130-170 words on cards 5 and 6"},
    {"heading": "You and the world around you", "body": "130-170 words on cards 7 and 8"},
    {"heading": "Hopes, fears and where this leads", "body": "150-200 words on cards 9 and 10"},
    {"heading": "What to do with this", "body": "100-140 words of gentle, practical advice for the coming weeks"}
  ],
  "closing": "one or two warm closing sentences"
}`;

  try {
    const out = await askJSON<Report>(prompt, 3600, "claude");
    if (out && Array.isArray(out.sections) && out.sections.length) return consume(NextResponse.json(out), g);
  } catch (e) {
    console.error("celtic report failed", e);
  }
  return NextResponse.json({
    title: "Your Celtic Cross reading",
    sections: [{ heading: "Reading unavailable", body: "The AI is not configured yet. Add GEMINI_API_KEY (and ANTHROPIC_API_KEY for the best quality) to write your full reading." }],
    closing: "Your cards and their meanings are shown above.",
    demo: true,
  });
}
