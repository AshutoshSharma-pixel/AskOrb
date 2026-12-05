import { NextRequest, NextResponse } from "next/server";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { sessionCookie } from "@/lib/session";
import { getTerms, setTerms } from "@/lib/store";
import { SITE } from "@/lib/site";
import { sendWelcome } from "@/lib/email";

// Google's public keys for Firebase ID tokens. No service account needed to verify them.
const JWKS = createRemoteJWKSet(new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com"));

// Verifies a Firebase ID token, checks the person has accepted the Terms, and starts a session.
export async function POST(req: NextRequest) {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (!projectId) return NextResponse.json({ error: "Sign-in is not configured yet." }, { status: 503 });
  const body = await req.json().catch(() => null);
  const idToken = typeof body?.idToken === "string" ? body.idToken : "";
  if (!idToken || idToken.length > 4000) return NextResponse.json({ error: "Bad request" }, { status: 400 });

  let p: Record<string, unknown>;
  try {
    ({ payload: p } = await jwtVerify(idToken, JWKS, { issuer: `https://securetoken.google.com/${projectId}`, audience: projectId }));
  } catch {
    return NextResponse.json({ error: "Sign-in could not be verified." }, { status: 401 });
  }
  if (typeof p.sub !== "string" || !p.sub) return NextResponse.json({ error: "Sign-in could not be verified." }, { status: 401 });

  const sub = `f:${p.sub}`;
  const accepted = await getTerms(sub);
  if (!accepted || accepted.version !== SITE.termsVersion) {
    if (body?.acceptedTerms !== true) return NextResponse.json({ needsTerms: true }, { status: 428 });
    await setTerms(sub, SITE.termsVersion);
    // First time here (not a Terms re-acceptance): send the welcome email.
    if (!accepted && typeof p.email === "string" && p.email) await sendWelcome(p.email, String(p.name || ""));
  }

  const user = {
    sub,
    name: String(p.name || String(p.email || "").split("@")[0] || "").slice(0, 80),
    email: String(p.email || "").slice(0, 120),
    picture: typeof p.picture === "string" ? p.picture : undefined,
  };
  return NextResponse.json({ user }, { headers: { "Set-Cookie": sessionCookie(user), "Cache-Control": "no-store" } });
}
