import { NextRequest, NextResponse } from "next/server";
import { streamGemini } from "@/lib/ai";
import { dailyCard, validDate, SUN_SIGNS } from "@/lib/oracle";
import { longitudeOf, signOf } from "@/lib/chart";
import { readUsed, cookieFor, minutesUntilReset } from "@/lib/quota";

const LIMIT = 3;
const COOKIE = "orb_o";

const SYSTEM = `You are AskOrb, writing a person's daily oracle: one card, a short reflection, a gentle intention for the day.
Rules:
- Plain text, 110 to 160 words, short paragraphs. No markdown, no bullet lists, no emojis, no em dashes.
- Use only the card and the sky facts given. Never invent cards, aspects or positions. Treat the card as a mirror for reflection, never as fate.
- Never predict events, dates, money, health, pregnancy or legal outcomes. Speak about mood, attention, choices and habits.
- Weave in the Moon sign and phase in one natural sentence. If a Sun sign is given, address that energy lightly without stereotyping.
- Finish with a final line that starts with "Tonight, ask yourself:" followed by one journaling question.
- If the person seems distressed, stay kind and suggest someone they trust.`;

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || !validDate(body.date)) return NextResponse.json({ error: "Bad request" }, { status: 400 });

  const day = new Date(body.date + "T12:00:00Z");
  if (Math.abs(day.getTime() - Date.now()) > 36 * 3600 * 1000) return NextResponse.json({ error: "Date out of range." }, { status: 400 });

  const sign = (SUN_SIGNS as readonly string[]).includes(body.sign) ? String(body.sign) : "";
  const seed = typeof body.seed === "string" ? body.seed.slice(0, 80) : "";
  const card = dailyCard(body.date, seed);

  const used = readUsed(req.headers.get("cookie"), COOKIE);
  if (used >= LIMIT) return NextResponse.json({ limit: true, resetInMinutes: minutesUntilReset() }, { status: 429 });

  const moon = signOf(longitudeOf("Moon", day));
  const sun = signOf(longitudeOf("Sun", day));
  const elong = (((longitudeOf("Moon", day) - longitudeOf("Sun", day)) % 360) + 360) % 360;
  const phases = ["New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous", "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent"];
  const phase = phases[Math.round(elong / 45) % 8];

  const name = typeof body.name === "string" ? body.name.trim().slice(0, 30) : "";
  const prompt = [
    name ? `Name: ${name}` : "",
    sign ? `Sun sign: ${sign}` : "Sun sign: not given",
    `Date: ${body.date}`,
    `Sky today: Moon in ${moon.sign} at ${moon.deg} degrees, ${phase}. Sun in ${sun.sign}.`,
    `Card of the day: ${card.name} (upright). Keywords: ${card.keywords.join(", ")}. Core meaning: ${card.upright}`,
  ].filter(Boolean).join("\n");

  const out = await streamGemini(SYSTEM, [{ role: "user", content: prompt }], 600);
  if (!(out instanceof ReadableStream)) return NextResponse.json({ error: out.error }, { status: out.status });

  const next = used + 1;
  return new Response(out, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
      "X-Moon": `${moon.sign}|${phase}`,
      "X-Remaining": String(Math.max(0, LIMIT - next)),
      "Set-Cookie": cookieFor(next, COOKIE),
    },
  });
}
