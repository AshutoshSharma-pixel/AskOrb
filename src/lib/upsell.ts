// Intent-based copy for the dream report offer. Picks wording from what the
// person has been asking about, with no extra AI cost.
export type Upsell = { theme: string; headline: string; body: string; cta: string };

const THEMES: { theme: string; re: RegExp; headline: string; body: string; cta: string }[] = [
  { theme: "love", re: /\b(love|loved|romantic|romance|crush|kiss|kissed|kissing|boyfriend|girlfriend|husband|wife|partner|lover|wedding|marry|married|date|dating|affair|cheat|cheating|cheated|sex|intimate)\b/i,
    headline: "Your dream is talking about your love life",
    body: "Dreams about love rarely mean what they seem. The full report reads what this one says about how you give love, what you are longing for, and what it may be asking you to face.",
    cta: "Read what it says about my love life" },
  { theme: "ex", re: /\b(ex|exes|old friend|childhood|past|dead (father|mother|grandma|grandmother|grandfather|friend)|passed away|late (father|mother)|someone i (knew|used to))\b/i,
    headline: "Someone from your past showed up for a reason",
    body: "People from our past usually stand for an old version of us. The full report explains who this figure really represents and what unfinished feeling is still asking for attention.",
    cta: "Find out why they appeared" },
  { theme: "falling", re: /\b(fall|falling|fell|drop|dropping|cliff|edge|plunge|plunging)\b/i,
    headline: "Falling dreams point to something you are holding onto",
    body: "The full report looks at where in your life you feel unsupported or out of control, and what would help you feel steady again.",
    cta: "Decode my falling dream" },
  { theme: "chase", re: /\b(chase|chased|chasing|running from|run away|escape|escaping|hiding|hunted|follow(ed|ing) me)\b/i,
    headline: "Something is chasing you, and it may not be what you think",
    body: "Being chased is one of the most personal dream themes. The full report names what you may be avoiding and how to stop running from it.",
    cta: "See what I am running from" },
  { theme: "death", re: /\b(death|died|dying|dead|funeral|grave|corpse|killed)\b/i,
    headline: "Dreams of death are rarely about death",
    body: "They usually mark an ending and a change. The full report explains what is closing in your life and what is trying to begin.",
    cta: "Understand this ending" },
  { theme: "teeth", re: /\b(teeth|tooth|dentist)\b/i,
    headline: "Teeth dreams are about control and confidence",
    body: "The full report connects this dream to the situation where you feel exposed or powerless, with steps to take.",
    cta: "Decode my teeth dream" },
  { theme: "water", re: /\b(water|ocean|sea|flood|flooding|drown|drowning|swim|swimming|wave|waves|river|lake|rain)\b/i,
    headline: "Water in a dream mirrors what you are feeling",
    body: "Calm, rising or dark water each say something different. The full report reads your water and the emotion beneath it.",
    cta: "Read my water dream" },
  { theme: "work", re: /\b(exam|test|school|class|boss|office|work|job|interview|late for|deadline|presentation|fired)\b/i,
    headline: "This dream is about pressure in your waking life",
    body: "The full report links it to where you feel judged or unprepared, and what would ease that pressure.",
    cta: "See what is behind the pressure" },
  { theme: "family", re: /\b(mother|mom|father|dad|sister|brother|family|parents|child|baby|pregnant|pregnancy|son|daughter)\b/i,
    headline: "Family dreams carry your deepest patterns",
    body: "The full report explores what this dream says about your closest bonds and the role you play in them.",
    cta: "Explore my family dream" },
  { theme: "animal", re: /\b(snake|snakes|spider|dog|cat|wolf|bird|horse|lion|tiger|bear|animal|insect)\b/i,
    headline: "The animal in your dream has a message",
    body: "Animals stand for instincts and feelings you may not have named yet. The full report reads what yours is pointing at.",
    cta: "Decode my animal dream" },
  { theme: "flying", re: /\b(fly|flying|flew|float|floating|soar|soaring)\b/i,
    headline: "Flying dreams show how free you feel right now",
    body: "The full report reads what lifted you, what held you back, and what this says about the direction you want to go.",
    cta: "Read my flying dream" },
];

const DEFAULT: Upsell = {
  theme: "default",
  headline: "Your dream has more to say",
  body: "Free questions only touch the surface. The full report ties every symbol in your dream to your own answers and tells you what it may be asking of you.",
  cta: "Get my full dream report",
};

export function upsellFor(text: string): Upsell {
  let best: { u: Upsell; hits: number } | null = null;
  for (const t of THEMES) {
    const m = text.match(new RegExp(t.re.source, "gi"));
    if (m && (!best || m.length > best.hits)) best = { u: { theme: t.theme, headline: t.headline, body: t.body, cta: t.cta }, hits: m.length };
  }
  return best ? best.u : DEFAULT;
}

const LABELS: Record<string, string> = {
  love: "love and relationships", ex: "people from your past", falling: "feeling unsupported or out of control",
  chase: "something you may be avoiding", death: "endings and change", teeth: "confidence and control",
  water: "your emotional life", work: "work and pressure", family: "family and close bonds",
  animal: "your instincts", flying: "freedom and direction",
};

/** Top themes found in what a person has been asking, as readable labels. */
export function themesFor(text: string, max = 3): string[] {
  const scored: { label: string; hits: number }[] = [];
  for (const t of THEMES) {
    const m = text.match(new RegExp(t.re.source, "gi"));
    if (m) scored.push({ label: LABELS[t.theme] || t.theme, hits: m.length });
  }
  return scored.sort((a, b) => b.hits - a.hits).slice(0, max).map((x) => x.label);
}

/** A relationship or karmic report that matches what the person has been asking about, or null. */
export function reportFor(text: string): { href: string; label: string } | null {
  const love = THEMES.find((t) => t.theme === "love")!.re;
  const past = THEMES.find((t) => t.theme === "ex")!.re;
  if (love.test(text)) return { href: "/reports/soulmate", label: "Soulmate Report" };
  if (past.test(text)) return { href: "/reports/pastlife", label: "Past Life Report" };
  return null;
}
