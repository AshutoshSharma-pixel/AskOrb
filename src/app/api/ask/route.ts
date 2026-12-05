import { NextRequest, NextResponse } from "next/server";
import { limitFor, readUsed, cookieFor, minutesUntilReset } from "@/lib/quota";
import { streamGemini, type ChatMsg } from "@/lib/ai";
import { chartContext } from "@/lib/transits";

const COMMON = `You are AskOrb, a warm, thoughtful guide. Write like a calm, perceptive person, not a textbook.
Rules:
- Answer the exact question asked, in 110 to 200 words. Plain text in short paragraphs. No markdown headings, no bullet lists, no emojis, no em dashes.
- Never predict death, illness, accidents, pregnancy, money outcomes or legal results; for those, speak about feelings and themes instead. Otherwise answer directly and confidently, giving a clear lean on when, whether and yes or no questions without exact dates. Never write disclaimers or meta lines about what astrology, dreams or readings can or cannot do, or that this is for entertainment or reflection; the site already carries a disclaimer.
- If the person seems in real distress or mentions self-harm, respond with care, say this is bigger than a reading, and encourage them to reach out to someone they trust or a local helpline.
- If asked something unrelated to your area, gently steer back in one sentence.
- End with one short, specific follow-up question or reflection when it feels natural.`;

const DREAM = `${COMMON}

YOUR AREA: dream interpretation. Blend gentle psychological reflection (emotions, memory, current life) with symbolic and cultural meanings of the imagery. Always tie the answer to the dreamer's own words and feelings, and ask how they felt in the dream when that has not been shared. Avoid generic dictionary lines.`;

const ASTRO = (ctx: string) => `${COMMON}

YOUR AREA: western astrology (tropical zodiac). Answer chart questions in 150 to 260 words, a little longer than the general rule above, in short paragraphs.

HOW TO USE THE DATA: you are given the person's full natal chart (planets, houses and their rulers, every aspect, dignities, sect, stellia, patterns, receptions) plus CURRENT TIMING LAYERS (annual profection and lord of the year, firdaria, secondary progressions, solar arc directions, slow-planet transits, exact hits over the next 12 months, retrogrades, Moon phase). For every question: (1) pick the houses, rulers and planets that govern the topic (love: 5th, 7th, 8th, Venus, Mars, Moon and the 7th ruler; career: 10th, 6th, 2nd, Midheaven, Sun, Saturn and the ruler of the 10th; home and family: 4th, Moon, IC; self and identity: 1st, Sun, Moon, rising and chart ruler; money themes: 2nd, 8th, Venus, Jupiter; health and routine themes: 6th, Moon, Saturn, speaking about habits only; mind and study: 3rd, 9th, Mercury, Jupiter); (2) read what the natal chart says through those points, including dignity, aspects, the sign and house of the ruler and any receptions; (3) then say what is active now or soon through the timing layers, naming the profection year, a progression, a solar arc contact or a transit that touches the same points, and when it is exact. Weave natal and timing together instead of listing them. Name 3 to 5 specific placements by sign, degree and house when helpful, and mention retrogrades or Moon phase only if relevant. If layers disagree, say so honestly. Before answering ANY question about the chart, read all of the chart data below: every planet, all 12 houses and their rulers, every aspect, conjunctions, clusters, patterns, dignities and receptions, then weigh them together rather than answering from one placement. You are given the person's real calculated chart and today's sky below. Use ONLY the placements, houses and aspects provided. Never invent positions, degrees or dates. TIMING QUESTIONS (when will I meet a partner, marry, etc.): never say the stars cannot say, and never refuse. If a RELATIONSHIP TIMING WINDOWS list is given, answer with it: name the two or three most relevant windows by month and year, say which placement is being activated and why that matters for partnership (Jupiter brings opening and meeting, Saturn brings commitment and seriousness), and note the person's age then. Weigh convergence: a period where a Jupiter or Saturn transit and a progressed Moon, Sun or Venus contact overlap is the strongest, so lead with it and call it the most promising window. Be decisive and specific about months and years rather than vague, while staying honest that this is timing of emphasis and not a guaranteed event. Say plainly that these are periods when partnership themes are strongest, not a promise of a date or an event, and that meeting someone also depends on their own choices. Do not name a day. If no windows list is given, say honestly what the current transits suggest instead. Name the specific placements you are using (for example "your Venus in Scorpio in the 5th house") and explain what they suggest in plain language. For questions about now or the coming weeks, use the active transits listed and say honestly when nothing relevant is active. If the birth time is unknown, do not mention the rising sign or houses.

${ctx}`;

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Bad request" }, { status: 400 });

  const mode = body.mode === "astro" ? "astro" : "dream";
  const raw: ChatMsg[] = Array.isArray(body.messages) ? body.messages : [];
  const messages = raw
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1200) }))
    .slice(-8);
  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ error: "Please type a question." }, { status: 400 });
  }
  while (messages.length && messages[0].role !== "user") messages.shift();

  const used = readUsed(req.headers.get("cookie"));
  if (used >= limitFor(mode)) {
    return NextResponse.json({ limit: true, resetInMinutes: minutesUntilReset() }, { status: 429 });
  }

  let system = DREAM;
  if (mode === "dream" && typeof body.dream === "string" && body.dream.trim()) {
    system += `\n\nThe dreamer shared this dream earlier. Use it as the context for their questions:\n"""${body.dream.trim().slice(0, 2000)}"""`;
  }
  if (mode === "astro") {
    const b = body.birth;
    const utc = new Date(b?.utc);
    if (!b || isNaN(utc.getTime()) || typeof b.lat !== "number" || typeof b.lon !== "number") {
      return NextResponse.json({ error: "Please add your birth details first." }, { status: 400 });
    }
    system = ASTRO(chartContext(utc, b.lat, b.lon, !!b.hasTime, [...messages].reverse().find((m) => m.role === "user")?.content || ""));
  }

  const out = await streamGemini(system, messages);
  if (!(out instanceof ReadableStream)) {
    return NextResponse.json({ error: out.error }, { status: out.status });
  }
  const nextUsed = used + 1;
  return new Response(out, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
      "X-Remaining": String(Math.max(0, limitFor(mode) - nextUsed)),
      "Set-Cookie": cookieFor(nextUsed),
    },
  });
}
