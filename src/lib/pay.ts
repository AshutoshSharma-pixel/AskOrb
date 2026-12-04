import { createHmac, timingSafeEqual } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { priceFor, formatPrice } from "@/lib/pricing";
import { paypalId } from "@/lib/entitlement";

export const PRODUCTS = ["dream", "tarot", "life", "marriage", "pastlife", "soulmate", "compat"] as const;
export type Product = (typeof PRODUCTS)[number];
export const isProduct = (x: unknown): x is Product => typeof x === "string" && (PRODUCTS as readonly string[]).includes(x);

const NAMES: Record<Product, string> = {
  dream: "Dream Report", tarot: "Full Tarot Reading", life: "Life Report", marriage: "Marriage Report",
  pastlife: "Past Life Report", soulmate: "Soulmate Report", compat: "Compatibility Report",
};

// ---------- Razorpay (India, INR) ----------
const rzpKey = () => process.env.RAZORPAY_KEY_ID || "";
const rzpSecret = () => process.env.RAZORPAY_KEY_SECRET || "";
export const razorpayReady = () => !!(rzpKey() && rzpSecret());
const rzpAuth = () => "Basic " + Buffer.from(`${rzpKey()}:${rzpSecret()}`).toString("base64");

async function rzpCreate(product: Product, amount: number, currency: string) {
  const r = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: { Authorization: rzpAuth(), "Content-Type": "application/json" },
    body: JSON.stringify({ amount, currency, receipt: `orb_${Date.now()}`, notes: { product } }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.id) throw new Error(j?.error?.description || "Razorpay could not create the order.");
  return j.id as string;
}

async function rzpVerify(product: Product, orderId: string, paymentId: string, signature: string) {
  const expected = createHmac("sha256", rzpSecret()).update(`${orderId}|${paymentId}`).digest("hex");
  if (expected.length !== signature.length || !timingSafeEqual(Buffer.from(expected), Buffer.from(signature))) throw new Error("Payment signature did not match.");
  const r = await fetch(`https://api.razorpay.com/v1/orders/${encodeURIComponent(orderId)}`, { headers: { Authorization: rzpAuth() } });
  const o = await r.json().catch(() => ({}));
  if (!r.ok || o.status !== "paid" || o.amount_paid !== o.amount || o.notes?.product !== product) throw new Error("This payment could not be confirmed.");
}

// ---------- PayPal (rest of world, USD) ----------
const ppSecret = () => process.env.PAYPAL_CLIENT_SECRET || "";
export const paypalReady = () => !!(paypalId() && ppSecret());
const ppBase = () => (process.env.PAYPAL_MODE || "sandbox").toLowerCase() === "live" ? "https://api-m.paypal.com" : "https://api-m.sandbox.paypal.com";

async function ppToken() {
  const r = await fetch(`${ppBase()}/v1/oauth2/token`, {
    method: "POST",
    headers: { Authorization: "Basic " + Buffer.from(`${paypalId()}:${ppSecret()}`).toString("base64"), "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=client_credentials",
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) throw new Error("PayPal sign-in failed. Check the PayPal keys.");
  return j.access_token as string;
}

async function ppCreate(product: Product, currency: string, amount: number) {
  const t = await ppToken();
  const r = await fetch(`${ppBase()}/v2/checkout/orders`, {
    method: "POST",
    headers: { Authorization: `Bearer ${t}`, "Content-Type": "application/json" },
    body: JSON.stringify({ intent: "CAPTURE", purchase_units: [{ custom_id: product, description: `AskOrb ${NAMES[product]}`, amount: { currency_code: currency, value: (amount / 100).toFixed(2) } }] }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.id) throw new Error("PayPal could not create the order.");
  return j.id as string;
}

async function ppCapture(product: Product, orderId: string) {
  const t = await ppToken();
  let r = await fetch(`${ppBase()}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
    method: "POST",
    headers: { Authorization: `Bearer ${t}`, "Content-Type": "application/json", "PayPal-Request-Id": `cap_${orderId}` },
    body: "{}",
  });
  let j = await r.json().catch(() => ({}));
  if (!r.ok) {
    // Already captured (for example the buyer's browser retried): read the order instead.
    r = await fetch(`${ppBase()}/v2/checkout/orders/${encodeURIComponent(orderId)}`, { headers: { Authorization: `Bearer ${t}` } });
    j = await r.json().catch(() => ({}));
  }
  const unit = j?.purchase_units?.[0];
  const cap = unit?.payments?.captures?.[0];
  if (j?.status !== "COMPLETED" || cap?.status !== "COMPLETED" || unit?.custom_id !== product) throw new Error("This payment could not be confirmed.");
}

// ---------- Shared ----------
export async function createOrder(product: Product, country: string) {
  const p = priceFor(country, product);
  const display = formatPrice(p.currency, p.amount);
  if (p.provider === "razorpay") {
    if (!razorpayReady()) throw new Error("Checkout is not available yet. Please try again soon.");
    const orderId = await rzpCreate(product, p.amount, p.currency);
    return { provider: "razorpay" as const, orderId, amount: p.amount, currency: p.currency, display, keyId: rzpKey(), name: NAMES[product] };
  }
  if (!paypalReady()) throw new Error("Checkout is not available yet. Please try again soon.");
  const orderId = await ppCreate(product, p.currency, p.amount);
  return { provider: "paypal" as const, orderId, amount: p.amount, currency: p.currency, display, clientId: paypalId(), name: NAMES[product] };
}

export async function verifyOrder(product: Product, provider: string, orderId: string, paymentId?: string, signature?: string) {
  if (provider === "razorpay") {
    if (!paymentId || !signature) throw new Error("Missing payment details.");
    await rzpVerify(product, orderId, paymentId, signature);
  } else if (provider === "paypal") {
    await ppCapture(product, orderId);
  } else throw new Error("Unknown payment provider.");
}

/** Records the order once. Returns false if it was already redeemed, so one payment can never unlock twice. */
export async function claimOrder(provider: string, orderId: string, product: Product, who: string): Promise<boolean> {
  const dir = path.join(process.env.DATA_DIR || path.join(process.cwd(), "data"), "orders");
  await mkdir(dir, { recursive: true });
  try {
    await writeFile(path.join(dir, `${provider}_${orderId.replace(/[^\w-]/g, "")}.json`), JSON.stringify({ provider, orderId, product, who, at: new Date().toISOString() }), { flag: "wx" });
    return true;
  } catch (e: any) {
    if (e?.code === "EEXIST") return false;
    throw e;
  }
}
