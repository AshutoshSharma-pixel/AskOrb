import { REPORTS, type ReportKind } from "@/lib/reports";

// Picks the report that best fits what the person just asked. Plain keyword
// scoring, so it costs nothing and never touches the AI answer.
const RULES: { kind: ReportKind; why: string; re: RegExp }[] = [
  { kind: "marriage", why: "You asked about marriage and commitment. This report reads your 7th house, Venus and Saturn for the full picture.",
    re: /\b(marry|married|marriage|wedding|husband|wife|spouse|settle down|engaged|engagement|commitment|long.?term partner)\b/i },
  { kind: "compat", why: "You asked about a specific person. Add both birth details and see how your two charts really fit.",
    re: /\b(compatib\w*|compatible|my (ex|boyfriend|girlfriend|partner|crush|boss|friend|mother|father|mom|dad)|(ex|him|her|they) (come|coming) back|get back together|synastry|match|work out|are we|do we)\b/i },
  { kind: "soulmate", why: "You are asking about love and who is meant for you. The Soulmate Report looks for the markers in your chart.",
    re: /\b(soulmate|soul mate|twin flame|true love|the one|meet (him|her|someone|my)|find love|when will i (meet|find|fall)|relationship|love life|single|dating|romance|heartbreak|lonely)\b/i },
  { kind: "pastlife", why: "Questions about patterns, purpose and the past are what the Past Life Report explores, through your Nodes, Saturn and Chiron.",
    re: /\b(past life|past lives|karma|karmic|reincarnat\w*|deja vu|soul purpose|life purpose|purpose|destiny|north node|south node|why do i keep|same pattern|repeat\w*)\b/i },
];

export type Rec = { kind: ReportKind; why: string; name: string; cta: string; href: string };

export function recommendFor(text: string): Rec | null {
  let best: { r: (typeof RULES)[number]; hits: number } | null = null;
  for (const r of RULES) {
    const m = text.match(new RegExp(r.re.source, "gi"));
    if (m && (!best || m.length > best.hits)) best = { r, hits: m.length };
  }
  if (!best) return null;
  const d = REPORTS[best.r.kind];
  return { kind: best.r.kind, why: best.r.why, name: d.name, cta: d.cta, href: `/reports/${best.r.kind}` };
}
