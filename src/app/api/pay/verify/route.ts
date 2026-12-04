import { NextRequest, NextResponse } from "next/server";
import { claimOrder, isProduct, verifyOrder } from "@/lib/pay";
import { grantCookie } from "@/lib/entitlement";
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
    res.headers.append("Set-Cookie", grantCookie(req.headers.get("cookie"), b.product, b.orderId));
    return res;
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Payment could not be confirmed." }, { status: 402 });
  }
}
