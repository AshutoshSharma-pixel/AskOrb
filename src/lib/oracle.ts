import { DECK } from "@/lib/deck";
import type { Card } from "@/lib/tarot";

export const SUN_SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"] as const;

// Tropical Sun sign from month (1-12) and day.
export function sunSignFor(month: number, day: number): (typeof SUN_SIGNS)[number] {
  const cut = [20, 19, 21, 20, 21, 21, 23, 23, 23, 23, 22, 22]; // day the sign after Capricorn..Sagittarius starts
  const order = ["Capricorn", "Aquarius", "Pisces", "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius"] as const;
  const i = month - 1;
  return (day < cut[i] ? order[i] : order[(i + 1) % 12]) as (typeof SUN_SIGNS)[number];
}

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

// The same person gets the same card all day, and a new one tomorrow.
export function dailyCard(date: string, seed: string): Card {
  return DECK[hash(`${date}|${seed}`) % DECK.length];
}

export const validDate = (s: unknown): s is string => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);
