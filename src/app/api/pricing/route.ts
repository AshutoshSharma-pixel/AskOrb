import { NextRequest, NextResponse } from "next/server";
import { priceFor, formatPrice } from "@/lib/pricing";

export async function GET(req: NextRequest) {
  const country =
    req.headers.get("x-vercel-ip-country") ||
    req.headers.get("cf-ipcountry") ||
    req.nextUrl.searchParams.get("country") ||
    "US";
  const q = req.nextUrl.searchParams.get("product");
  const product = q === "tarot" || q === "life" || q === "marriage" || q === "pastlife" || q === "soulmate" || q === "compat" ? q : "dream";
  const p = priceFor(country, product);
  return NextResponse.json({ country, ...p, display: formatPrice(p.currency, p.amount) });
}
