// Client-safe result types for the extra calculators.
import type { ChartResult } from "./birthChartTypes";
import type { SignName } from "./chart";
export type SynAspect = { a: string; b: string; aspect: string; orb: number; tone: string; approx?: boolean; text: string };
export type SynastryResult = {
  people: { label: string; place: string; date: string; time?: string; sun: string; moon: string; rising?: string; moonApprox: boolean }[];
  overall: number; cats: { key: string; label: string; score: number; top: string[] }[];
  aspects: SynAspect[]; markers: string[];
  composite: { sun: string; moon: string; rising?: string };
  timeNote: boolean;
};
export type SaturnResult = {
  natal: { sign: string; deg: number; min: number; retro: boolean };
  returns: { n: number; approxAge: number; passes: { date: string; retro: boolean; ageYears: number }[] }[];
};
export type SolarResult = { year: number; momentUtc: string; localDate: string; localTime: string; place: string; timezone: string; approx: boolean; natalSun: string; chart: ChartResult };
export type TransitHit = { transit: string; natal: string; aspect: string; orb: number; tone: string };
export type TransitResult = { date: string; natalPlace: string; hasTime: boolean; houses: { planet: string; sign: string; deg: number; house: number; retro?: boolean }[]; hits: TransitHit[]; sky: { key: string; sign: string; deg: number; retro?: boolean }[] };

export type LunarRow = { momentUtc: string; localDate: string; localTime: string; moonSign: string; sunSign: string; rising?: string; moonHouse?: number; phase: string };
export type LunarResult = { natalMoon: string; place: string; timezone: string; rows: LunarRow[]; index: number; chart: ChartResult };
export type ProgResult = {
  target: string; age: number; progressedDate: string; hasTime: boolean; place: string;
  points: { key: string; sign: SignName; deg: number; min: number; retro?: boolean; natalHouse?: number }[];
  natal: { key: string; sign: SignName; deg: number; min: number }[];
  aspects: { p: string; n: string; aspect: string; orb: number }[];
  changes: { body: string; from: string; to: string; date: string; age: number }[];
  phase: { name: string; illumination: number };
  natalPhase: { name: string; illumination: number };
};
