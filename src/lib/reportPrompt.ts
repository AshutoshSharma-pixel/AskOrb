import type { ReportKind } from "./reports";

type Sec = [string, string]; // heading, instruction
const NOW: Sec = ["The chapter you are in now", "400 words using ONLY the CURRENT TIMING LAYERS: the annual profection year and its time-lord, the firdaria period, secondary progressions and lunar phase, solar arc contacts, slow-planet transits with their houses, and any exact hits in the next 12 months. Weave them into one picture of this life chapter and what it asks for. If birth time is unknown, say honestly that profections, firdaria and houses need a birth time and use only what is listed"];
const SEVEN = (focus: string): Sec => ["The next seven years", `420 words on the STRONGEST CONVERGENCES and ALL ACTIVATIONS listed, for ${focus}. Name the top windows by month and year, say which techniques overlap in each, and what each period emphasises. These are periods of emphasis, never promised events: say so once, plainly. If no windows are listed, say honestly that the chart shows a steadier, quieter stretch and what that is good for`];
const SECTIONS: Record<ReportKind, { solo: Sec[]; pair: Sec[]; tail: Sec; intro: string }> = {
  marriage: {
    intro: "a Marriage Report: how this person loves, what they need in a lifelong partner, what lasting commitment asks of them, and when partnership themes are most active",
    solo: [
      ["Your approach to commitment", "320 words on Sun, Moon and Saturn: how they commit, what makes them feel safe, and what they fear"],
      ["The partner your chart describes", "340 words on the Descendant sign, its ruler by sign, house and aspects, and anything in the 7th house. If birth time is unknown, use Venus and Mars signs instead and say the 7th house needs a birth time"],
      ["How you love", "320 words on Venus, Mars and Moon: signs, houses, dignity and their aspects"],
      ["Your emotional needs and how you speak", "260 words on the Moon, Mercury and the 4th house or IC if known: what they need to feel heard, and how they argue and make up"],
      ["Patterns that repeat in love", "260 words on Saturn, Pluto, Neptune, Chiron or Lilith aspects to Venus, Moon or Mars. Honest and constructive"],
      ["What marriage asks of you", "300 words on Saturn, hard aspects to Venus or Moon, and Pluto or Neptune themes if present. Frame challenges as growth"],
      ["Your strengths in partnership", "240 words on Jupiter, the Sun and the easy aspects"],
      NOW,
      SEVEN("partnership and commitment, using the 7th house, Descendant, Venus and Moon"),
    ],
    pair: [
      ["Together: marriage compatibility", "320 words on how the two charts fit for lasting partnership, using the strongest synastry aspects, the composite Sun, Moon and ascendant, and the commitment and emotional scores"],
      ["Where you will need care", "200 words on the tightest hard aspects and how to work with them"],
    ],
    tail: ["Practical guidance", "5 short practical suggestions separated by newlines, each one sentence"],
  },
  pastlife: {
    intro: "a Past Life Report using western karmic astrology (South Node, North Node, Saturn, Pluto, Neptune, Chiron, retrograde planets, 12th house). Past lives are a symbolic and spiritual lens, not a proven fact; say so once, gently",
    solo: [
      ["Your soul's starting point", "380 words on the South Node sign and house, its ruler and any planets on it"],
      ["Gifts you carry", "300 words on the South Node ruler, Moon and Jupiter: skills that feel natural"],
      ["Old wounds and patterns", "380 words on Saturn, Pluto, Neptune, retrograde planets and the 12th house if known"],
      ["Chiron and the tender places", "240 words on Chiron by sign, house and aspects, as the wound that becomes a gift. If Chiron is not listed, skip to the Moon and Lilith"],
      ["What you came to learn", "340 words on the North Node sign and house and its ruler"],
      ["Echoes in this life", "240 words on the Moon and Lilith: recurring themes from childhood and instinct"],
      ["Soul patterns in relationships", "260 words on Venus, the Descendant and the 7th house if known: the kind of bond you keep re-meeting"],
      NOW,
      SEVEN("the karmic story in relationships and life chapters. The listed windows are calculated from Venus, the Moon and the Descendant, so read them as relationship chapters; for Saturn, Pluto, Chiron and the Nodes use ONLY what the CURRENT TIMING LAYERS list, and never invent other dates"),
    ],
    pair: [
      ["Have you met before?", "320 words on the karmic markers between the two charts: nodal ties, Saturn and Pluto contacts, Sun and Moon links. If none were found, say honestly that the charts do not show strong karmic markers"],
    ],
    tail: ["A healing practice", "5 short practical, reflective suggestions separated by newlines, each one sentence"],
  },
  soulmate: {
    intro: "a Soulmate Report: who this person's soul is drawn to, how love tends to find them, the markers of a soul-level bond, and when love themes are most active",
    solo: [
      ["The soul you are drawn to", "380 words on the Descendant sign, its ruler, Venus and Mars. If birth time is unknown, use Venus and Mars and say the Descendant needs a birth time"],
      ["What a true match looks like", "300 words on what the Moon and Sun need from a partner"],
      ["How you attract and are attracted", "300 words on Venus and Mars by sign, house, dignity and aspect"],
      ["How love tends to find you", "280 words on the 5th and 7th houses and Venus house if known, otherwise Venus and Mars signs. Themes only, never name places"],
      ["What you bring as a partner", "260 words on the Sun, Jupiter and the easy aspects"],
      ["Patterns to unlearn", "340 words on Saturn, Pluto, Neptune, Chiron or Lilith aspects to Venus, Moon or Mars. Gentle and constructive"],
      ["Signs of a real match", "260 words on the qualities and ways of behaving that would feel right for this chart, described as qualities, never as a prediction of a specific person"],
      NOW,
      SEVEN("love and partnership, using the 5th and 7th houses, Descendant, Venus and Moon"),
    ],
    pair: [
      ["Soulmate markers between you", "320 words walking through each marker found, with orbs, and what each means. If few or none, say honestly that a bond can be real without them"],
    ],
    tail: ["Your next steps", "5 short practical suggestions separated by newlines, each one sentence"],
  },
  compat: {
    intro: "a Compatibility Report between two people: synastry, composite chart and house overlays",
    solo: [],
    pair: [
      ["The essence of your connection", "340 words on the composite Sun, Moon and ascendant and the Sun and Moon synastry"],
      ["Emotional bond", "300 words on Moon contacts and the emotional score"],
      ["Attraction and chemistry", "320 words on Venus and Mars contacts and the attraction score"],
      ["How you talk", "260 words on Mercury contacts and the communication score"],
      ["Commitment and the long run", "300 words on Saturn and Jupiter contacts and the commitment score"],
      ["House overlays: where you land in each other's lives", "280 words on the HOUSE OVERLAYS listed, which areas of life each person activates in the other. If houses are unavailable, say a birth time is needed"],
      ["The composite chart: the relationship itself", "280 words on the composite placements and composite aspects as the personality of the relationship"],
      ["Where you will be tested", "330 words on the tightest hard aspects, framed as growth, never as doom"],
      ["Strengths to build on", "220 words on the easiest aspects and highest scores"],
      ["The chapter the first person is in now", "300 words using ONLY the CURRENT TIMING LAYERS and ranked windows listed for the first person, and how this chapter touches the relationship. Periods of emphasis, never promised events. If birth time is unknown, say so"],
    ],
    tail: ["Growing together", "5 short practical suggestions separated by newlines, each one sentence"],
  },
};

export function buildPrompt(kind: ReportKind, name: string, partner: string | undefined, facts: string, themes: string[] = []) {
  const def = SECTIONS[kind];
  const secs = [...def.solo, ...(partner ? def.pair : []), def.tail];
  const bump = (t: string) => t.replace(/^(\d+) words/, (_m, n) => `${Math.round((Number(n) * 1.12) / 10) * 10} words`);
  const shape = secs.map(([h, i]) => `    {"heading": "${h}", "body": "${bump(i)}"}`).join(",\n");
  return `You are AskOrb, a warm, perceptive western astrologer. Write ${def.intro}, for ${name}${partner ? ` and ${partner}` : ""}. This is for reflection and entertainment.

Rules:
- Read ALL of the facts below before writing: every planet, all 12 houses, every aspect, clusters, patterns, dignities and receptions. Weigh them together (for example a planet's sign, house, dignity, aspects and its ruler) instead of reading one placement alone, and point out anything notable that the facts show even if it was not asked for.
- Use ONLY the placements, houses, aspects, scores and markers listed below. Never invent positions, degrees, houses or aspects. Western tropical astrology only: never mention Vedic, sidereal, nakshatra, dasha, dosha, kundli or guna.
- Quote orbs and degrees exactly as given when you cite an aspect. Scores are fixed, computed numbers: refer to them, never change them.
- Where birth time is unknown, do not mention rising sign, houses or angles for that person.
- Speak about tendencies and themes. Never predict marriage, divorce, infidelity, children, death, illness, money or legal results, and never promise any event. The ONLY dates you may mention are the timing periods listed in the facts, always as months and years of emphasis (never days), and say once that they mark themes, not guarantees. Never tell anyone to stay in or leave a relationship.
- Challenging aspects are framed as areas for growth and awareness, honestly but kindly. Do not flatter: if a chart shows little, say so.
- LENGTH: this is a premium report. Reach every section's stated word count, and the whole report must run at least 3,000 words. Be specific and concrete instead of padding; do not repeat the same point in two sections.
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
