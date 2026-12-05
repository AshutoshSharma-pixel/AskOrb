import { createHmac, timingSafeEqual } from "crypto";
import { dbCreate, dbGet } from "@/lib/db";
import { priceFor, formatPrice } from "@/lib/pricing";
import { paypalId } from "@/lib/entitlement";

export const PRODUCTS = ["dream", "tarot", "life", "marriage", "pastlife", "soulmate", "compat", "bundle"] as const;
export type Product = (typeof PRODUCTS)[number];
export const isProduct = (x: unknown): x is Product => typeof x === "string" && (PRODUCTS as readonly string[]).includes(x);

const NAMES: Record<Product, string> = {
  dream: "Dream Report", tarot: "Full Tarot Reading", life: "Life Report", marriage: "Marriage Report",
  pastlife: "Past Life Report", soulmate: "Soulmate Report", compat: "Compatibility Report", bundle: "All Reports Bundle",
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
    body: JSON.stringify({ amount, currency, receipt: `orb_${Date.now()}`, notes: { product, app: "askorb" } }),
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
  if (!r.ok || o.status !== "paid" || o.amount_paid !== o.amount || o.notes?.product !== product || o.notes?.app !== "askorb") throw new Error("This payment could not be confirmed.");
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
  return dbCreate("orders", `${provider}_${orderId.replace(/[^\w-]/g, "")}`, { provider, orderId, product, who, at: new Date().toISOString() });
}

// ---------- Webhooks: the server's own record that a payment really completed ----------
const PAID = "paid_orders";
const paidId = (provider: string, orderId: string) => `${provider}_${orderId.replace(/[^\w-]/g, "")}`;
export const markPaid = (provider: string, orderId: string, product: Product) =>
  dbCreate(PAID, paidId(provider, orderId), { provider, orderId, product, at: new Date().toISOString() });
export const getPaid = (provider: string, orderId: string) => dbGet<{ product: Product }>(PAID, paidId(provider, orderId));

export function verifyRazorpayWebhook(raw: string, signature: string | null): boolean {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET || "";
  if (!secret || !signature) return false;
  const expected = createHmac("sha256", secret).update(raw).digest("hex");
  return expected.length === signature.length && timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}

/** Reads one of our Razorpay orders. Returns the product only for a fully paid AskOrb order. */
export async function razorpayPaidProduct(orderId: string): Promise<Product | null> {
  if (!razorpayReady()) return null;
  const r = await fetch(`https://api.razorpay.com/v1/orders/${encodeURIComponent(orderId)}`, { headers: { Authorization: rzpAuth() } });
  const o = await r.json().catch(() => ({}));
  if (!r.ok || o.status !== "paid" || o.amount_paid !== o.amount || o.notes?.app !== "askorb" || !isProduct(o.notes?.product)) return null;
  return o.notes.product;
}

export async function verifyPaypalWebhook(h: Headers, event: unknown): Promise<boolean> {
  const webhookId = process.env.PAYPAL_WEBHOOK_ID || "";
  if (!webhookId || !paypalReady()) return false;
  const t = await ppToken();
  const r = await fetch(`${ppBase()}/v1/notifications/verify-webhook-signature`, {
    method: "POST",
    headers: { Authorization: `Bearer ${t}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      auth_algo: h.get("paypal-auth-algo"), cert_url: h.get("paypal-cert-url"), transmission_id: h.get("paypal-transmission-id"),
      transmission_sig: h.get("paypal-transmission-sig"), transmission_time: h.get("paypal-transmission-time"),
      webhook_id: webhookId, webhook_event: event,
    }),
  });
  const j = await r.json().catch(() => ({}));
  return r.ok && j.verification_status === "SUCCESS";
}

/** Makes sure an approved AskOrb PayPal order is captured (even if the buyer's browser closed) and returns its product. */
export async function paypalCapturedProduct(orderId: string): Promise<Product | null> {
  const t = await ppToken();
  const get = async () => (await fetch(`${ppBase()}/v2/checkout/orders/${encodeURIComponent(orderId)}`, { headers: { Authorization: `Bearer ${t}` } })).json().catch(() => ({}));
  let o: any = await get();
  const unit = o?.purchase_units?.[0];
  if (!isProduct(unit?.custom_id) || !String(unit?.description || "").startsWith("AskOrb ")) return null; // not an AskOrb order
  if (o.status === "APPROVED") {
    await fetch(`${ppBase()}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
      method: "POST", headers: { Authorization: `Bearer ${t}`, "Content-Type": "application/json", "PayPal-Request-Id": `cap_${orderId}` }, body: "{}",
    }).catch(() => {});
    o = await get();
  }
  const cap = o?.purchase_units?.[0]?.payments?.captures?.[0];
  return o?.status === "COMPLETED" && cap?.status === "COMPLETED" ? (unit.custom_id as Product) : null;
}
