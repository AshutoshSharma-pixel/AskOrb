// Client-safe result types for the extra calculators.
import type { ChartResult } from "./birthChartTypes";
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
