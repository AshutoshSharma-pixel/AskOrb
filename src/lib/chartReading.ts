// Plain-language reading text for the free birth chart tool. Western tropical astrology only.
// Sun to Mars in a sign use the authored text in zodiac.ts; slower planets and points are composed
// from the meaning of the planet, the style of the sign and the theme of the house.
import { bySign } from "./zodiac";
import type { SignName } from "./chart";

const FE0E = "︎"; // force text (not emoji) presentation
export const GLYPH: Record<string, string> = {
  Sun: "☉" + FE0E, Moon: "☽" + FE0E, Mercury: "☿" + FE0E, Venus: "♀" + FE0E, Mars: "♂" + FE0E, Jupiter: "♃" + FE0E, Saturn: "♄" + FE0E,
  Uranus: "♅" + FE0E, Neptune: "♆" + FE0E, Pluto: "♇" + FE0E, "North Node": "☊" + FE0E, "South Node": "☋" + FE0E,
  Chiron: "Ch", Lilith: "Li", "True Lilith": "Li", "Mean North Node": "NN", Vertex: "Vx", Ceres: "⚳" + FE0E, Pallas: "⚴" + FE0E, Juno: "⚵" + FE0E, Vesta: "⚶" + FE0E, "Part of Fortune": "⊗", Ascendant: "AC", Descendant: "DC", Midheaven: "MC",
};
export const nameOf = (key: string) => (key === "Lilith" ? "Black Moon Lilith" : key === "True Lilith" ? "True Black Moon Lilith" : key === "Mean North Node" ? "Mean North Node" : key);
export const ord = (n: number) => (n === 1 ? "1st" : n === 2 ? "2nd" : n === 3 ? "3rd" : `${n}th`);

export const HOUSES: { theme: string; topics: string }[] = [
  { theme: "Self and first impressions", topics: "identity, appearance and how you start things" },
  { theme: "Money and values", topics: "income, possessions and your sense of self-worth" },
  { theme: "Communication and learning", topics: "everyday thinking, siblings, neighbours and short trips" },
  { theme: "Home and roots", topics: "family, ancestry, your private life and emotional foundations" },
  { theme: "Creativity and romance", topics: "play, dating, creative work, children and self-expression" },
  { theme: "Work and health", topics: "daily routine, service, habits and wellbeing" },
  { theme: "Partnerships", topics: "marriage, committed one-to-one relationships and contracts" },
  { theme: "Shared resources and depth", topics: "intimacy, joint money, inheritance, crisis and transformation" },
  { theme: "Beliefs and horizons", topics: "higher learning, long-distance travel, philosophy and publishing" },
  { theme: "Career and reputation", topics: "vocation, public standing and ambition" },
  { theme: "Friends and community", topics: "groups, networks and your hopes for the future" },
  { theme: "The unconscious and retreat", topics: "solitude, hidden patterns, endings and spirituality" },
];

export const PLANET: Record<string, { core: string; short: string }> = {
  Sun: { core: "identity, vitality and direction", short: "sense of self" },
  Moon: { core: "emotions, instincts and what makes you feel safe", short: "emotional needs" },
  Mercury: { core: "how you think, learn and communicate", short: "thinking and communication" },
  Venus: { core: "how you love, what you value and what you find beautiful", short: "love and values" },
  Mars: { core: "drive, desire and how you go after what you want", short: "drive" },
  Jupiter: { core: "growth, luck, optimism and where you look for meaning", short: "optimism and growth" },
  Saturn: { core: "discipline, limits, responsibility and lessons that take time", short: "discipline and limits" },
  Uranus: { core: "change, originality and the urge to break the pattern", short: "need for change" },
  Neptune: { core: "imagination, ideals and intuition, and also illusion", short: "imagination and ideals" },
  Pluto: { core: "transformation, power and what must be let go and rebuilt", short: "intensity and power" },
  "North Node": { core: "the direction your chart points toward for growth, usually the less familiar path", short: "growth direction" },
  "South Node": { core: "familiar habits and strengths you already carry", short: "familiar habits" },
  Chiron: { core: "an old sensitivity that can become a source of insight and care for others", short: "sensitive spot" },
  Lilith: { core: "raw instinct, independence and the parts of you that resist being tamed", short: "raw instinct" },
  Vertex: { core: "fated-feeling encounters and turning points, often through other people", short: "fated encounters" },
  "Part of Fortune": { core: "where ease, luck and natural well-being tend to show up", short: "natural flow" },
  Ceres: { core: "nurturing, care and how you give and need nourishment", short: "nurturing" },
  Pallas: { core: "strategy, pattern recognition and creative intelligence", short: "strategy" },
  Juno: { core: "commitment, partnership and what you need in a long-term bond", short: "commitment" },
  Vesta: { core: "devotion, focus and what you dedicate yourself to", short: "devotion" },
  Ascendant: { core: "your outward manner and first impression", short: "outward manner" },
  Midheaven: { core: "your public direction and career", short: "public direction" },
  Descendant: { core: "what you seek in partners", short: "partnership style" },
};

const SLOW_YEARS: Record<string, string> = {
  Jupiter: "about a year", Saturn: "about two and a half years", Uranus: "about seven years", Neptune: "about fourteen years", Pluto: "anywhere from about 12 to 32 years",
};

export function placementReading(key: string, sign: SignName, house?: number): string {
  const z = bySign(sign);
  const f = key.toLowerCase() as "sun" | "moon" | "mercury" | "venus" | "mars";
  let base: string;
  if (["Sun", "Moon", "Mercury", "Venus", "Mars"].includes(key)) base = z[f];
  else {
    const p = PLANET[key];
    base = `${nameOf(key)} stands for ${p.core}. In ${sign} (${z.modality.toLowerCase()} ${z.element.toLowerCase()}, ruled by ${z.ruler}) this tends to be expressed in a ${z.keywords.join(", ")} way.`;
    if (SLOW_YEARS[key]) base += ` ${key} stays in one sign for ${SLOW_YEARS[key]}, so its sign describes your generation as much as you. The house is where it touches your own life.`;
  }
  if (house) {
    const h = HOUSES[house - 1];
    base += ` In the ${ord(house)} house (${h.theme.toLowerCase()}), it plays out around ${h.topics}.`;
  }
  return base;
}

export const ASPECT_VERB: Record<string, string> = {
  conjunction: "blend into one force and tend to act together",
  sextile: "cooperate easily when you choose to use the link",
  square: "pull against each other, which creates friction and drives growth",
  trine: "support each other naturally, often so easily that you take it for granted",
  opposition: "pull in opposite directions, and the work is balancing both sides",
};
export function aspectReading(a: string, b: string, aspect: string, orb: number): string {
  const sa = PLANET[a]?.short ?? a.toLowerCase(), sb = PLANET[b]?.short ?? b.toLowerCase();
  const tight = orb <= 1 ? "This is a very tight aspect, so it is felt strongly." : orb <= 3 ? "The orb is tight, so it is easy to notice." : "The orb is wider, so the effect is gentler.";
  return `Your ${sa} (${nameOf(a)}) and your ${sb} (${nameOf(b)}) ${ASPECT_VERB[aspect]}. ${tight}`;
}

export const ELEMENT_TEXT: Record<string, string> = {
  Fire: "initiative, enthusiasm and action", Earth: "practicality, steadiness and the physical world",
  Air: "ideas, conversation and perspective", Water: "feeling, intuition and emotional depth",
};
export const MODALITY_TEXT: Record<string, string> = {
  Cardinal: "starting things and taking the lead", Fixed: "staying power and follow-through", Mutable: "adapting and changing course",
};

// Classical dignities for the seven visible planets only.
const DOMICILE: Record<string, SignName[]> = {
  Sun: ["Leo"], Moon: ["Cancer"], Mercury: ["Gemini", "Virgo"], Venus: ["Taurus", "Libra"], Mars: ["Aries", "Scorpio"],
  Jupiter: ["Sagittarius", "Pisces"], Saturn: ["Capricorn", "Aquarius"],
};
const EXALT: Record<string, SignName> = { Sun: "Aries", Moon: "Taurus", Mercury: "Virgo", Venus: "Pisces", Mars: "Capricorn", Jupiter: "Cancer", Saturn: "Libra" };
const SIGNS12: SignName[] = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
const opposite = (s: SignName) => SIGNS12[(SIGNS12.indexOf(s) + 6) % 12];
export function dignityOf(key: string, sign: SignName): string | undefined {
  if (!DOMICILE[key]) return undefined;
  if (DOMICILE[key].includes(sign)) return "Own sign";
  if (EXALT[key] === sign) return "Exalted";
  if (DOMICILE[key].some((d) => opposite(d) === sign)) return "Detriment";
  if (opposite(EXALT[key]) === sign) return "Fall";
  return undefined;
}
export const DIGNITY_NOTE =
  "Own sign and exalted mean a planet works with ease. Detriment and fall mean it has to work harder. These are classical labels for the seven visible planets, and they describe style, not good or bad luck.";

const PHASES = ["New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous", "Full Moon", "Disseminating", "Last Quarter", "Balsamic"];
export const PHASE_TEXT: Record<string, string> = {
  "New Moon": "born near a New Moon: a private, instinctive, fresh-start energy",
  "Waxing Crescent": "a growing Moon: you tend to build toward something and push through early resistance",
  "First Quarter": "a Moon at its first quarter: action-oriented, with a talent for pushing through obstacles",
  "Waxing Gibbous": "a nearly full Moon: you refine, adjust and want to perfect what you are building",
  "Full Moon": "born near a Full Moon: awareness, contrast and a pull between two sides of life",
  Disseminating: "a waning Moon after the full: you tend to share what you know and teach",
  "Last Quarter": "a Moon at its last quarter: reflective, willing to question and rebuild old structures",
  Balsamic: "a final-crescent Moon: introspective, closing one cycle and sensing the next",
};
export function moonPhase(sunLon: number, moonLon: number) {
  const a = (((moonLon - sunLon) % 360) + 360) % 360;
  const name = PHASES[Math.floor(((a + 22.5) % 360) / 45)];
  const illumination = Math.round(((1 - Math.cos((a * Math.PI) / 180)) / 2) * 100);
  return { name, illumination, angle: Math.round(a) };
}

/** Reading for an aspect between two people's charts (a belongs to the first person, b to the second). */
export function synastryReading(a: string, b: string, aspect: string, orb: number, who = ["Person 1", "Person 2"]): string {
  const sa = PLANET[a]?.short ?? a.toLowerCase(), sb = PLANET[b]?.short ?? b.toLowerCase();
  const tight = orb <= 1 ? "This is a very tight link, so it is felt strongly." : orb <= 3 ? "The orb is tight, so it is easy to notice." : "The orb is wider, so the effect is subtler.";
  return `${who[0]}'s ${nameOf(a)} (${sa}) and ${who[1]}'s ${nameOf(b)} (${sb}) ${ASPECT_VERB[aspect]}. ${tight}`;
}
