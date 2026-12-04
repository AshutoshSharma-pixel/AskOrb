import type { ReportKind } from "./reports";

type Sec = [string, string]; // heading, instruction
const SECTIONS: Record<ReportKind, { solo: Sec[]; pair: Sec[]; tail: Sec; intro: string }> = {
  marriage: {
    intro: "a Marriage Report: how this person loves, what they need in a lifelong partner, and what lasting commitment asks of them",
    solo: [
      ["Your approach to commitment", "130 words on Sun, Moon and Saturn: how they commit and what makes them feel safe"],
      ["The partner your chart describes", "150 words on the Descendant sign, its ruler and anything in the 7th house. If birth time is unknown, use Venus and Mars signs instead and say the 7th house needs a birth time"],
      ["How you love", "150 words on Venus, Mars and Moon: signs, houses and their aspects"],
      ["What marriage asks of you", "130 words on Saturn, hard aspects to Venus or Moon, and Pluto or Neptune themes if present. Frame challenges as growth"],
      ["Your strengths in partnership", "100 words on Jupiter and the easy aspects"],
      ["The sky around commitment now", "100 words using the transits listed, themes only, never dates or predictions"],
    ],
    pair: [
      ["Together: marriage compatibility", "200 words on how the two charts fit for lasting partnership, using the strongest synastry aspects, the composite Sun, Moon and ascendant, and the commitment and emotional scores"],
      ["Where you will need care", "120 words on the tightest hard aspects and how to work with them"],
    ],
    tail: ["Practical guidance", "3 short practical suggestions separated by newlines, each one sentence"],
  },
  pastlife: {
    intro: "a Past Life Report using western karmic astrology (South Node, North Node, Saturn, Pluto, Neptune, retrograde planets, 12th house). Past lives are a symbolic and spiritual lens, not a proven fact; say so once, gently",
    solo: [
      ["Your soul's starting point", "170 words on the South Node sign and house and any planets on it"],
      ["Gifts you carry", "130 words on the South Node ruler, Moon and Jupiter: skills that feel natural"],
      ["Old wounds and patterns", "160 words on Saturn, Pluto, Neptune, retrograde planets and the 12th house if known"],
      ["What you came to learn", "150 words on the North Node sign and house and its ruler"],
      ["Echoes in this life", "100 words on the Moon and Lilith: recurring themes from childhood and instinct"],
    ],
    pair: [
      ["Have you met before?", "200 words on the karmic markers between the two charts: nodal ties, Saturn and Pluto contacts, Sun and Moon links. If none were found, say honestly that the charts do not show strong karmic markers"],
    ],
    tail: ["A healing practice", "3 short practical, reflective suggestions separated by newlines, each one sentence"],
  },
  soulmate: {
    intro: "a Soulmate Report: who this person's soul is drawn to, how love tends to find them, and the markers of a soul-level bond",
    solo: [
      ["The soul you are drawn to", "170 words on the Descendant sign, Venus and Mars. If birth time is unknown, use Venus and Mars and say the Descendant needs a birth time"],
      ["What a true match looks like", "150 words on what the Moon and Sun need from a partner"],
      ["How love tends to find you", "130 words on the 5th and 7th houses and Venus house if known, otherwise Venus and Mars signs. Themes only, never name places or dates"],
      ["Patterns to unlearn", "130 words on Saturn, Pluto, Neptune or Lilith aspects to Venus, Moon or Mars. Gentle and constructive"],
    ],
    pair: [
      ["Soulmate markers between you", "220 words walking through each marker found, with orbs, and what each means. If few or none, say honestly that a bond can be real without them"],
    ],
    tail: ["Your next steps", "3 short practical suggestions separated by newlines, each one sentence"],
  },
  compat: {
    intro: "a Compatibility Report between two people: synastry, composite chart and house overlays",
    solo: [],
    pair: [
      ["The essence of your connection", "160 words on the composite Sun, Moon and ascendant and the Sun and Moon synastry"],
      ["Emotional bond", "150 words on Moon contacts and the emotional score"],
      ["Attraction and chemistry", "150 words on Venus and Mars contacts and the attraction score"],
      ["How you talk", "120 words on Mercury contacts and the communication score"],
      ["Commitment and the long run", "150 words on Saturn and Jupiter contacts and the commitment score"],
      ["Where you will be tested", "140 words on the tightest hard aspects, framed as growth, never as doom"],
    ],
    tail: ["Growing together", "3 short practical suggestions separated by newlines, each one sentence"],
  },
};

export function buildPrompt(kind: ReportKind, name: string, partner: string | undefined, facts: string, themes: string[] = []) {
  const def = SECTIONS[kind];
  const secs = [...def.solo, ...(partner ? def.pair : []), def.tail];
  const shape = secs.map(([h, i]) => `    {"heading": "${h}", "body": "${i}"}`).join(",\n");
  return `You are AskOrb, a warm, perceptive western astrologer. Write ${def.intro}, for ${name}${partner ? ` and ${partner}` : ""}. This is for reflection and entertainment.

Rules:
- Read ALL of the facts below before writing: every planet, all 12 houses, every aspect, clusters, patterns, dignities and receptions. Weigh them together (for example a planet's sign, house, dignity, aspects and its ruler) instead of reading one placement alone, and point out anything notable that the facts show even if it was not asked for.
- Use ONLY the placements, houses, aspects, scores and markers listed below. Never invent positions, degrees, houses or aspects. Western tropical astrology only: never mention Vedic, sidereal, nakshatra, dasha, dosha, kundli or guna.
- Quote orbs and degrees exactly as given when you cite an aspect. Scores are fixed, computed numbers: refer to them, never change them.
- Where birth time is unknown, do not mention rising sign, houses or angles for that person.
- Speak about tendencies and themes. Never predict marriage, divorce, infidelity, children, death, illness, money, legal results or any dated event. Never tell anyone to stay in or leave a relationship.
- Challenging aspects are framed as areas for growth and awareness, honestly but kindly. Do not flatter: if a chart shows little, say so.
- Plain text. No markdown, no emojis, no em dashes, short paragraphs. Address ${name} as "you"${partner ? `; refer to ${partner} by name` : ""}.
${themes.length ? `- ${name} has been exploring: ${themes.join(", ")}. Weave this in lightly where the chart supports it.\n` : ""}
Facts:
${facts}

Return JSON with this exact shape:
{
  "title": "short evocative title including the name${partner ? "s" : ""}",
  "tagline": "one honest sentence summing up the report",
  "sections": [
${shape}
  ],
  "closing": "one warm closing sentence"
}`;
}
