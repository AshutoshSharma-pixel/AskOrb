import { NextRequest, NextResponse } from "next/server";
import { createOrder, isProduct } from "@/lib/pay";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!isProduct(body?.product)) return NextResponse.json({ error: "Unknown product." }, { status: 400 });
  const country =
    req.headers.get("x-vercel-ip-country") || req.headers.get("cf-ipcountry") ||
    (process.env.NODE_ENV !== "production" ? req.nextUrl.searchParams.get("country") : null) || "US";
  try {
    return NextResponse.json(await createOrder(body.product, country));
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Checkout failed." }, { status: 502 });
  }
}
