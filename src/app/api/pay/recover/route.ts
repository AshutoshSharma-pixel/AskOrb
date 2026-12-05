import { NextRequest, NextResponse } from "next/server";
import { getPaid, isProduct } from "@/lib/pay";
import { grantCookie, grantMany, grantOrders } from "@/lib/entitlement";
import { BUNDLE_PRODUCTS } from "@/lib/pricing";
import { dbGet } from "@/lib/db";
import { getReport, reportDocId } from "@/lib/reportStore";

const REPORTS = ["marriage", "pastlife", "soulmate", "compat"];

// Gives a buyer their unlock back when the payment completed (the webhook saw it) but their browser
// never got the confirmation. Safe to repeat until the report has been delivered.
export async function POST(req: NextRequest) {
  const b = await req.json().catch(() => null);
  if (!isProduct(b?.product) || typeof b?.orderId !== "string" || (b.provider !== "razorpay" && b.provider !== "paypal")) {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
  const paid = await getPaid(b.provider, b.orderId);
  if (!paid || paid.product !== b.product) return NextResponse.json({ error: "No completed payment found yet." }, { status: 404 });

  const cookie = req.headers.get("cookie");
  if (b.product === "bundle") {
    if (grantOrders(cookie, "dream").includes(`${b.orderId}-dream`)) return NextResponse.json({ ok: true, already: true });
    if (await dbGet("orders", `${b.provider}_${b.orderId.replace(/[^\w-]/g, "")}`)) {
      return NextResponse.json({ error: "This payment has already been used. Contact support if you did not receive your purchase." }, { status: 409 });
    }
    const out = NextResponse.json({ ok: true });
    out.headers.append("Set-Cookie", grantMany(cookie, BUNDLE_PRODUCTS.map((p) => ({ product: p, orderId: `${b.orderId}-${p}` }))));
    return out;
  }
  if (grantOrders(cookie, b.product).includes(b.orderId)) return NextResponse.json({ ok: true, already: true });

  if (REPORTS.includes(b.product)) {
    const done = await getReport(reportDocId(`o:${b.orderId}`));
    if (done?.status === "done") return NextResponse.json({ error: "This report was already delivered. Find it in My reports." }, { status: 409 });
  } else if (await dbGet("orders", `${b.provider}_${b.orderId.replace(/[^\w-]/g, "")}`)) {
    return NextResponse.json({ error: "This payment has already been used. Contact support if you did not receive your purchase." }, { status: 409 });
  }
  const res = NextResponse.json({ ok: true });
  res.headers.append("Set-Cookie", grantCookie(cookie, b.product, b.orderId));
  return res;
}
