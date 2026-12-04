// Client-safe text and types for the astrocartography tool.
export const ACG_BODIES = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto", "North Node", "Chiron"] as const;
export type AcgBody = (typeof ACG_BODIES)[number];
export type AcgAngle = "MC" | "IC" | "ASC" | "DSC";
export const ANGLE_NAME: Record<AcgAngle, string> = { MC: "Midheaven (MC)", IC: "Imum Coeli (IC)", ASC: "Ascendant (ASC)", DSC: "Descendant (DSC)" };
export const ANGLE_AREA: Record<AcgAngle, string> = {
  MC: "career, reputation and how the world sees you",
  IC: "home, family, roots and your inner life",
  ASC: "your identity, body, and how you come across",
  DSC: "partnerships, relationships and the people you attract",
};
export const BODY_THEME: Record<AcgBody, string> = {
  Sun: "vitality, confidence and recognition",
  Moon: "emotional comfort, intuition and belonging",
  Mercury: "communication, learning and ideas",
  Venus: "love, beauty, pleasure and money",
  Mars: "drive, courage, competition and conflict",
  Jupiter: "luck, growth, generosity and opportunity",
  Saturn: "discipline, responsibility, hard work and pressure",
  Uranus: "change, freedom, originality and disruption",
  Neptune: "dreams, spirituality and also confusion",
  Pluto: "intensity, power and deep transformation",
  "North Node": "destiny, growth and a sense of purpose",
  Chiron: "healing, old wounds and helping others",
};
export const BODY_TONE: Record<AcgBody, "supportive" | "mixed" | "challenging"> = {
  Sun: "supportive", Moon: "supportive", Mercury: "supportive", Venus: "supportive", Jupiter: "supportive", "North Node": "supportive",
  Mars: "challenging", Saturn: "challenging", Pluto: "challenging", Uranus: "mixed", Neptune: "mixed", Chiron: "mixed",
};
export const BODY_COLOR: Record<AcgBody, string> = {
  Sun: "#f5c542", Moon: "#d7e3ff", Mercury: "#9be3c4", Venus: "#ff8fc7", Mars: "#ff5a5a", Jupiter: "#ffa94d", Saturn: "#b8a58c",
  Uranus: "#4fd8ff", Neptune: "#6d8bff", Pluto: "#b36bff", "North Node": "#8cf0a0", Chiron: "#e6a8ff",
};
export type AcgInfluence = { body: AcgBody; angle: AcgAngle; km: number };
export type AcgCity = { name: string; cc: string; lat: number; lon: number; influences: AcgInfluence[] };
export type AcgLine = { body: AcgBody; mc: number; ic: number; asc: [number, number][][]; dsc: [number, number][][] };
export type AcgTheme = { key: string; label: string; blurb: string; top: { name: string; cc: string; score: number; why: string[] }[] };
export type AcgResult = {
  place: string; date: string; time: string; utc: string; lines: AcgLine[]; cities: AcgCity[]; themes: AcgTheme[];
  checked?: AcgCity;
};
