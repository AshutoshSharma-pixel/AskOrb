import { NextResponse } from "next/server";
import { sessionCookie } from "@/lib/session";

// Local testing only: signs in a demo user. Disabled in production.
export async function POST() {
  if (process.env.NODE_ENV === "production") return NextResponse.json({ error: "Not found" }, { status: 404 });
  const user = { sub: "dev:demo", name: "Demo Seeker", email: "demo@askorb.local" };
  return NextResponse.json({ user }, { headers: { "Set-Cookie": sessionCookie(user), "Cache-Control": "no-store" } });
}
