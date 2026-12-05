import { NextRequest, NextResponse } from "next/server";
import { TAROT_LIMIT, TAROT_COOKIE, readUsed, cookieFor, minutesUntilReset } from "@/lib/quota";
import { streamGemini } from "@/lib/ai";
import { DECK } from "@/lib/deck";

const SYSTEM = `You are AskOrb, a warm, perceptive tarot reader who reads cards as a mirror for reflection, never as fate.
Rules:
- Write 150 to 230 words of plain text in short paragraphs. No markdown, no bullet lists, no emojis, no em dashes.
- Read the cards together as one story, in their positions, and answer the person's actual question or topic. Name each card as you use it and say whether it is reversed.
- Use only the cards provided, with their traditional Rider-Waite-Smith meanings as given. Never invent cards, symbols or meanings.
- Answer the question directly and confidently from the cards. For when, whether or yes or no questions, read what the cards point toward (energy, momentum, readiness, patterns, choices) and give a clear lean without exact dates. Never write disclaimers or meta lines about what tarot can or cannot do, such as "tarot cannot predict"; the site already carries a disclaimer.
- Never predict death, illness, pregnancy, money outcomes or legal results. Speak about feelings, patterns and choices.
- If the person seems in real distress or mentions self-harm, respond with care and encourage reaching out to someone they trust or a local helpline.
- Finish with one gentle, practical thing they can do or reflect on this week.`;

const POS: Record<number, string[]> = { 1: ["Your card"], 3: ["Past", "Present", "Path ahead"] };
const TOPICS = ["general", "love", "career", "money", "self"];

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Bad request" }, { status: 400 });

  const rawCards = Array.isArray(body.cards) ? body.cards.slice(0, 3) : [];
  if (rawCards.length !== 1 && rawCards.length !== 3) return NextResponse.json({ error: "Pick 1 or 3 cards." }, { status: 400 });
  const cards = rawCards.map((c: any) => {
    const card = DECK.find((m) => m.name === c?.name);
    return card ? { card, reversed: !!c.reversed } : null;
  });
  if (cards.some((c: any) => !c)) return NextResponse.json({ error: "Unknown card." }, { status: 400 });

  const topic = TOPICS.includes(body.topic) ? body.topic : "general";
  const question = typeof body.question === "string" ? body.question.trim().slice(0, 300) : "";

  const used = readUsed(req.headers.get("cookie"), TAROT_COOKIE);
  if (used >= TAROT_LIMIT) {
    return NextResponse.json({ limit: true, resetInMinutes: minutesUntilReset() }, { status: 429 });
  }

  const labels = POS[cards.length];
  const spread = cards
    .map((c: any, i: number) => `${labels[i]}: ${c.card.name} (${c.reversed ? "reversed" : "upright"}). Core meaning: ${c.reversed ? c.card.reversed : c.card.upright} Keywords: ${c.card.keywords.join(", ")}.`)
    .join("\n");
  const prompt = `Topic: ${topic}\nQuestion: ${question || "No specific question, a general reading about where I am right now."}\n\nCards drawn:\n${spread}`;

  const out = await streamGemini(SYSTEM, [{ role: "user", content: prompt }], 800);
  if (!(out instanceof ReadableStream)) return NextResponse.json({ error: out.error }, { status: out.status });

  const next = used + 1;
  return new Response(out, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
      "X-Remaining": String(Math.max(0, TAROT_LIMIT - next)),
      "Set-Cookie": cookieFor(next, TAROT_COOKIE),
    },
  });
}
