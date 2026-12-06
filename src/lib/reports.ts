// Catalog of the four western-astrology relationship and karmic reports.
export type ReportKind = "marriage" | "pastlife" | "soulmate" | "compat";

export type ReportDef = {
  kind: ReportKind;
  name: string;
  tagline: string;
  hook: string;        // CTA headline
  cta: string;         // button label
  partner: "none" | "optional" | "required";
  partnerLabel: string;
  inside: string[];
  accent: [string, string];
  seo: string;
};

export const REPORTS: Record<ReportKind, ReportDef> = {
  marriage: {
    kind: "marriage",
    name: "Marriage Report",
    tagline: "How you love, what you need in a life partner, and what lasting commitment asks of you.",
    hook: "Is your chart built for lasting love?",
    cta: "Get my Marriage Report",
    partner: "optional",
    partnerLabel: "Add your partner to include marriage compatibility",
    inside: [
      "Your 7th house and Descendant, the partner your chart describes",
      "Venus, Mars and Moon: how you love and what you need",
      "Saturn and Jupiter: your commitment style, your strengths in partnership",
      "Your strongest partnership windows over the next seven years, by month and year",
      "Optional: marriage compatibility with your partner, aspect by aspect",
    ],
    accent: ["#e9cf98", "#f08fb0"],
    seo: "Western astrology marriage report from your real birth chart: 7th house, Venus, Saturn, and optional synastry with your partner.",
  },
  pastlife: {
    kind: "pastlife",
    name: "Past Life Report",
    tagline: "Your South Node, Saturn and Pluto: what your soul brought with it and what it came to learn.",
    hook: "What did your soul bring with it?",
    cta: "Reveal my Past Life Report",
    partner: "optional",
    partnerLabel: "Add someone to see if you have met before",
    inside: [
      "South Node sign and house: your soul's starting point",
      "The gifts you carry and the patterns you repeat",
      "Saturn, Pluto, Neptune and retrograde planets: old wounds and lessons",
      "North Node: where you are growing toward",
      "Optional: karmic ties between you and another person",
    ],
    accent: ["#b9a6ff", "#6d4df0"],
    seo: "Past life astrology report using your South Node, Saturn, Pluto and retrograde planets in a tropical western birth chart.",
  },
  soulmate: {
    kind: "soulmate",
    name: "Soulmate Report",
    tagline: "Who your soul is drawn to, how love tends to find you, and the markers of a soul-level bond.",
    hook: "Who is your soul really looking for?",
    cta: "Find my Soulmate Report",
    partner: "optional",
    partnerLabel: "Add someone to check for soulmate markers",
    inside: [
      "Your Descendant, Venus and Mars: the partner you are drawn to",
      "What a true match looks like for your Moon and Sun",
      "How love tends to find you, from your 5th and 7th houses",
      "Patterns to unlearn before they repeat",
      "Optional: nodal ties, Sun and Moon links and Venus and Mars contacts between two charts",
    ],
    accent: ["#f08fb0", "#b9a6ff"],
    seo: "Soulmate astrology report: Descendant, Venus, Mars, nodes and synastry markers calculated from real birth charts.",
  },
  compat: {
    kind: "compat",
    name: "Compatibility Report",
    tagline: "Two charts side by side: synastry, a composite chart, and house overlays, with scores you can check.",
    hook: "How well do your two charts really fit?",
    cta: "Check our compatibility",
    partner: "required",
    partnerLabel: "Your partner",
    inside: [
      "Five transparent scores: emotional bond, attraction, communication, commitment, destiny",
      "Every aspect between your charts, with exact orbs",
      "The composite chart: the personality of the relationship itself",
      "House overlays: where each of you lands in the other's life",
      "Where you flow, where you will be tested, and how to grow",
    ],
    accent: ["#e9cf98", "#8b6cf6"],
    seo: "Western astrology compatibility report: synastry, composite chart and house overlays between two birth charts, with exact orbs.",
  },
};

export const KINDS = Object.keys(REPORTS) as ReportKind[];

export type Highlight = { label: string; value: string };
export type PlacementRow = { key: string; text: string; retro?: boolean };
export type PersonView = {
  name: string; place: string; hasTime: boolean;
  big3: { sun: string; moon: string; rising?: string; moonApprox: boolean };
  rows: PlacementRow[];
  wheel: { asc?: number; pts: { key: string; lon: number }[] };
};
export type AspectRow = { text: string; tone: "fusion" | "harmonious" | "tense"; exact: boolean; orb: number };
export type ReportData = {
  kind: ReportKind;
  people: PersonView[];
  highlights: Highlight[];
  pair?: {
    overall: number;
    cats: { key: string; label: string; score: number; top: string[] }[];
    aspects: AspectRow[];
    aspectCount: number;
    exactCount: number;
    composite: PlacementRow[];
    compositeAspects: AspectRow[];
    overlays: { text: string }[];
    markers: string[];
  };
  timeline?: { months: number[]; score: number[]; windows: { start: number; end: number; score: number; drivers: string[] }[]; firdaria: string[]; profections: string[]; hasTime: boolean };
  love?: LoveViz;
  duo?: {
    people: { name: string; rows: { key: string; sign: string; element: string }[]; elements: { name: string; count: number }[] }[];
    links: { a: string; b: string; aspect: string; tone: "fusion" | "harmonious" | "tense"; orb: number }[];
  };
  notes: string[];
};
export type LoveViz = {
  kind?: ReportKind;
  twelfth?: { sign: string; ruler: string; rulerAt: string; occupants: string[] };
  retro?: string[];
  cards: { label: string; value: string; sub: string; tone: "gold" | "rose" | "violet" | "green" | "blue" }[];
  planets: { key: string; sign: string; deg: string; house?: number; element: string; lon: number }[];
  links: { a: string; b: string; aspect: string; tone: "fusion" | "harmonious" | "tense"; orb: number }[];
  elements: { name: string; count: number }[];
  seventh?: { sign: string; ruler: string; rulerAt: string; occupants: string[]; qualities: string[] };
  flow: { who: string; sign: string; element: string; flows: string[]; tests: string[] }[];
  keyWindow?: string;
  nodes?: { north: { sign: string; house?: number }; south: { sign: string; house?: number }; near: string[] };
  fifth?: { sign: string; ruler: string; rulerAt: string; occupants: string[]; qualities: string[] };
};
export type ReportText = { title: string; tagline: string; sections: { heading: string; body: string }[]; closing: string; demo?: boolean };
