import { NextRequest, NextResponse } from "next/server";
import { markPaid, paypalCapturedProduct, razorpayPaidProduct, verifyPaypalWebhook, verifyRazorpayWebhook } from "@/lib/pay";

// One endpoint for both providers. It records that a payment really completed, even when the buyer's
// browser closed before the confirm step ran. Orders that are not AskOrb's (for example Astroword's) are ignored.
export async function POST(req: NextRequest) {
  const raw = await req.text();
  let evt: any;
  try { evt = JSON.parse(raw); } catch { return NextResponse.json({ error: "Bad body." }, { status: 400 }); }

  try {
    if (req.headers.get("x-razorpay-signature")) {
      if (!verifyRazorpayWebhook(raw, req.headers.get("x-razorpay-signature"))) return NextResponse.json({ error: "Bad signature." }, { status: 401 });
      if (evt.event !== "payment.captured" && evt.event !== "order.paid") return NextResponse.json({ ok: true, ignored: true });
      const orderId: string | undefined = evt.payload?.order?.entity?.id || evt.payload?.payment?.entity?.order_id;
      if (!orderId) return NextResponse.json({ ok: true, ignored: true });
      const product = await razorpayPaidProduct(orderId);
      if (product) await markPaid("razorpay", orderId, product);
      return NextResponse.json({ ok: true });
    }

    if (req.headers.get("paypal-transmission-sig")) {
      if (!(await verifyPaypalWebhook(req.headers, evt))) return NextResponse.json({ error: "Bad signature." }, { status: 401 });
      const type: string = evt.event_type || "";
      let orderId: string | undefined;
      if (type === "CHECKOUT.ORDER.APPROVED") orderId = evt.resource?.id;
      else if (type === "PAYMENT.CAPTURE.COMPLETED") orderId = evt.resource?.supplementary_data?.related_ids?.order_id;
      if (!orderId) return NextResponse.json({ ok: true, ignored: true });
      const product = await paypalCapturedProduct(orderId);
      if (product) await markPaid("paypal", orderId, product);
      return NextResponse.json({ ok: true });
    }
  } catch (e) {
    console.error("payment webhook failed", e);
    return NextResponse.json({ error: "Could not process." }, { status: 500 }); // the provider will retry
  }
  return NextResponse.json({ error: "Unknown sender." }, { status: 400 });
}
