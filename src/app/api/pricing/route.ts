import { NextRequest, NextResponse } from "next/server";
import { priceFor, formatPrice, bundleOffer } from "@/lib/pricing";

export async function GET(req: NextRequest) {
  const country =
    req.headers.get("x-vercel-ip-country") ||
    req.headers.get("cf-ipcountry") ||
    (process.env.NODE_ENV !== "production" ? req.nextUrl.searchParams.get("country") : null) ||
    "US";
  const q = req.nextUrl.searchParams.get("product");
  if (q === "bundle") return NextResponse.json({ country, ...bundleOffer(country) });
  const product = q === "tarot" || q === "life" || q === "marriage" || q === "pastlife" || q === "soulmate" || q === "compat" ? q : "dream";
  const p = priceFor(country, product);
  return NextResponse.json({ country, ...p, display: formatPrice(p.currency, p.amount) });
}
