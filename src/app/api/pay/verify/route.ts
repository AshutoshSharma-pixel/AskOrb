import { NextRequest, NextResponse } from "next/server";
import { claimOrder, isProduct, verifyOrder } from "@/lib/pay";
import { grantCookie, grantMany } from "@/lib/entitlement";
import { BUNDLE_PRODUCTS } from "@/lib/pricing";
import { readSession } from "@/lib/session";

export async function POST(req: NextRequest) {
  const b = await req.json().catch(() => null);
  if (!isProduct(b?.product) || typeof b?.orderId !== "string" || typeof b?.provider !== "string") {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
  try {
    await verifyOrder(b.product, b.provider, b.orderId, b.paymentId, b.signature);
    const who = readSession(req.headers.get("cookie"))?.email || "guest";
    if (!(await claimOrder(b.provider, b.orderId, b.product, who))) {
      return NextResponse.json({ error: "This payment has already been used. If you did not receive your report, contact support." }, { status: 409 });
    }
    const res = NextResponse.json({ ok: true });
    const cookie = req.headers.get("cookie");
    // The bundle unlocks one of every report. Each unlock gets its own id so the reports never collide.
    res.headers.append("Set-Cookie", b.product === "bundle"
      ? grantMany(cookie, BUNDLE_PRODUCTS.map((p) => ({ product: p, orderId: `${b.orderId}-${p}` })))
      : grantCookie(cookie, b.product, b.orderId));
    return res;
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Payment could not be confirmed." }, { status: 402 });
  }
}
