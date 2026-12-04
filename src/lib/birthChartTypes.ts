// Types shared by the birth chart API (server) and the tool UI (client). No server imports here.
import type { SignName } from "./chart";

export type PointOut = {
  key: string; lon: number; sign: SignName; deg: number; min: number;
  /** House in Placidus, when the birth time is known and Placidus is defined at this latitude. */
  housePlacidus?: number;
  /** Whole sign house, when the birth time is known. */
  houseWhole?: number;
  retro?: boolean; approx?: boolean; dignity?: string;
};
export type HouseOut = { n: number; sign: SignName; deg: number; min: number; lon: number; occupants: string[]; ruler: string };
export type AspectOut = { a: string; b: string; aspect: "conjunction" | "sextile" | "square" | "trine" | "opposition"; orb: number; tone: "fusion" | "harmonious" | "tense"; applying?: boolean; exact: boolean; approx?: boolean };
export type RisingRange = { sign: SignName; from: string; to: string };
export type Insights = {
  sect?: "day" | "night";
  moonPhase: { name: string; illumination: number; angle: number };
  elements: Record<"Fire" | "Earth" | "Air" | "Water", string[]>;
  modalities: Record<"Cardinal" | "Fixed" | "Mutable", string[]>;
  chartRuler?: { planet: string; modern?: string; sign: SignName; house?: number };
  retrogrades: string[];
  stelliums: string[];
  patterns: string[];
};
export type Uncertainty = {
  /** Only without a birth time: the Sun changed sign during the birth date. */
  sun?: { signs: [SignName, SignName]; at: string };
  /** Only without a birth time: the Moon changed sign during the birth date. */
  moon?: { signs: [SignName, SignName]; at: string };
  /** Only without a birth time: Mercury, Venus or Mars changed sign during the birth date. */
  planets?: Record<string, { signs: [SignName, SignName]; at: string }>;
  /** Without a birth time: which sign was rising at each part of the day. */
  risingTable?: RisingRange[];
  /** With a birth time: how far the birth time can move before the Rising sign changes (minutes, capped). */
  risingWindow?: { sign: SignName; before: number; after: number; capped: boolean };
  /** With a birth time: the Moon changes sign within an hour of it. */
  moonNearEdge?: boolean;
};
export type ChartResult = {
  place: string; timezone: string; date: string; time?: string; hasTime: boolean;
  lat: number; lon: number; utc: string; utcOffset: string; engine: string;
  placidusAvailable: boolean;
  points: PointOut[];
  /** Extra points: Vertex (needs a birth time) and the asteroids Ceres, Pallas, Juno and Vesta. */
  extras?: PointOut[];
  houses?: { placidus?: HouseOut[]; whole: HouseOut[] };
  cusps?: { placidus?: number[]; whole: number[] };
  aspects: AspectOut[];
  insights: Insights;
  uncertainty: Uncertainty;
};
