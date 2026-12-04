// Geo-tiered pricing. Amounts are in the smallest currency unit (paise / cents).
// Mirrors the structure used on Astroword so the same payment plumbing can be reused.

export type Tier = "IN" | "tier1" | "tier2" | "tier3";

const TIER1 = ["US","GB","CA","AU","DE","FR","NL","SE","NO","DK","CH","IE","SG","AE","JP","NZ","BE","AT","FI","IL"];
const TIER2 = ["BR","MX","ZA","MY","PL","RO","CZ","HU","SA","QA","KW","TH","TR","AR","CL","CO","PT","GR","KR","TW"];

export function tierFor(country?: string | null): Tier {
  const c = (country || "").toUpperCase();
  if (c === "IN") return "IN";
  if (TIER1.includes(c)) return "tier1";
  if (TIER2.includes(c)) return "tier2";
  return "tier3";
}

export const DREAM_REPORT_PRICE: Record<Tier, { currency: "INR" | "USD"; amount: number; provider: "razorpay" | "paypal" }> = {
  IN: { currency: "INR", amount: 19900, provider: "razorpay" },
  tier1: { currency: "USD", amount: 499, provider: "paypal" },
  tier2: { currency: "USD", amount: 349, provider: "paypal" },
  tier3: { currency: "USD", amount: 249, provider: "paypal" },
};

export const TAROT_FULL_PRICE: typeof DREAM_REPORT_PRICE = {
  IN: { currency: "INR", amount: 14900, provider: "razorpay" },
  tier1: { currency: "USD", amount: 399, provider: "paypal" },
  tier2: { currency: "USD", amount: 299, provider: "paypal" },
  tier3: { currency: "USD", amount: 199, provider: "paypal" },
};

export const LIFE_REPORT_PRICE: typeof DREAM_REPORT_PRICE = {
  IN: { currency: "INR", amount: 29900, provider: "razorpay" },
  tier1: { currency: "USD", amount: 699, provider: "paypal" },
  tier2: { currency: "USD", amount: 499, provider: "paypal" },
  tier3: { currency: "USD", amount: 349, provider: "paypal" },
};

const mk = (inr: number, t1: number, t2: number, t3: number): typeof DREAM_REPORT_PRICE => ({
  IN: { currency: "INR", amount: inr, provider: "razorpay" },
  tier1: { currency: "USD", amount: t1, provider: "paypal" },
  tier2: { currency: "USD", amount: t2, provider: "paypal" },
  tier3: { currency: "USD", amount: t3, provider: "paypal" },
});

// Relationship and karmic reports (western astrology only).
export const REPORT_PRICES = {
  marriage: mk(99900, 1499, 1099, 749),
  pastlife: mk(69900, 999, 749, 499),
  soulmate: mk(89900, 1299, 949, 599),
  compat: mk(119900, 1799, 1299, 899),
};
export type ReportProduct = keyof typeof REPORT_PRICES;

export function priceFor(country?: string | null, product: "dream" | "tarot" | "life" | ReportProduct = "dream") {
  const tier = tierFor(country);
  const table =
    product in REPORT_PRICES ? REPORT_PRICES[product as ReportProduct]
    : product === "tarot" ? TAROT_FULL_PRICE : product === "life" ? LIFE_REPORT_PRICE : DREAM_REPORT_PRICE;
  return { tier, ...table[tier] };
}

export function formatPrice(currency: "INR" | "USD", amount: number) {
  const v = amount / 100;
  return currency === "INR" ? `₹${v.toFixed(0)}` : `$${v.toFixed(2)}`;
}
