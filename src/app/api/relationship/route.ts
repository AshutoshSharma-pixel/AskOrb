import { NextRequest, NextResponse } from "next/server";
import { gate, freePass, grantOrders } from "@/lib/entitlement";
import { randomUUID } from "crypto";
import { hashKey } from "@/lib/db";
import { readSession } from "@/lib/session";
import { sendReportReady } from "@/lib/email";
import { bundleOffer } from "@/lib/pricing";
import { getReport, putReport, addToIndex, reportDocId, WRITING_STALE_MS } from "@/lib/reportStore";
import { readUsed, cookieFor } from "@/lib/quota";
import { askJSON } from "@/lib/ai";
import { buildReport } from "@/lib/reportFacts";
import { buildPrompt } from "@/lib/reportPrompt";
import { KINDS, REPORTS, type ReportKind, type ReportText } from "@/lib/reports";
import { themesFor } from "@/lib/upsell";
import type { Person } from "@/lib/relationship";

function person(raw: any): Person | null {
  const b = raw?.birth;
  if (!b) return null;
  const utc = new Date(b.utc);
  if (isNaN(utc.getTime()) || typeof b.lat !== "number" || typeof b.lon !== "number" || Math.abs(b.lat) > 90 || Math.abs(b.lon) > 180) return null;
  const name = String(raw.name || "").replace(/[^\p{L}\p{M} .'-]/gu, "").trim().slice(0, 30);
  return { name: name || "Friend", birth: { utc: utc.toISOString(), lat: b.lat, lon: b.lon, hasTime: !!b.hasTime, place: String(b.place || "").slice(0, 80) } };
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const kind = body?.kind as ReportKind;
  if (!KINDS.includes(kind)) return NextResponse.json({ error: "Unknown report." }, { status: 400 });
  const p1 = person(body.p1);
  const p2 = body.p2 ? person(body.p2) : undefined;
  if (!p1) return NextResponse.json({ error: "Your birth details are missing." }, { status: 400 });
  if (body.p2 && !p2) return NextResponse.json({ error: "Your partner's birth details are missing." }, { status: 400 });
  if (REPORTS[kind].partner === "required" && !p2) return NextResponse.json({ error: "Please add your partner's birth details." }, { status: 400 });
  if (p2 && p1.name === p2.name) p2.name = `${p2.name} (2)`;

  let built;
  try {
    built = buildReport(kind, p1, p2 ?? undefined);
  } catch (e) {
    console.error("report facts failed", e);
    return NextResponse.json({ error: "We could not calculate these charts. Please check the details." }, { status: 500 });
  }

  // Short AI teaser shown under the free preview. Cheap model, a few per person per day.
  if (body.mode === "teaser") {
    const used = readUsed(req.headers.get("cookie"), "orb_k");
    if (used >= 6) return NextResponse.json({ teaser: "" });
    const who = p2 ? `${p1.name} and ${p2.name}` : p1.name;
    const prompt = `You write a short, intriguing preview for a western astrology ${REPORTS[kind].name}. Facts calculated from real charts are below. Use ONLY these facts, never invent placements.

Write 2 to 3 sentences, 55 to 75 words, in a warm, perceptive voice addressed to ${who} by name. Name one specific strength and one specific tension, citing the actual placement or aspect behind each in plain words. Then end on a line that opens a question the full report answers, without answering it. No predictions of breakups, death, illness or money. No em dashes, no emojis, no markdown, no greeting.

Return JSON: {"teaser": "..."}

FACTS:
${String(built.factText).slice(0, 3500)}`;
    let teaser = "";
    try {
      const out = await askJSON<{ teaser: string }>(prompt, 400, "gemini");
      teaser = typeof out?.teaser === "string" ? out.teaser.replace(/\u2014|\u2013/g, ",").slice(0, 600) : "";
    } catch {}
    const res = NextResponse.json({ teaser });
    if (teaser) res.headers.append("Set-Cookie", cookieFor(used + 1, "orb_k"));
    return res;
  }

  // Free preview: all numbers, no AI call.
  if (body.mode !== "report") return NextResponse.json({ data: { ...built.data, timeline: undefined, love: built.data.love ? { ...built.data.love, keyWindow: undefined } : undefined } });

  const g = gate(req, kind);
  if (!g.ok) return NextResponse.json({ error: "Payment required" }, { status: 402 });

  // One purchase = one stored report. The id comes from the paid order (or a client id when payments are off).
  const cookie = req.headers.get("cookie");
  const inputHash = hashKey(JSON.stringify([kind, p1.name, p1.birth.utc, p1.birth.lat, p1.birth.lon, p2?.name, p2?.birth.utc, p2?.birth.lat, p2?.birth.lon]));
  const rid = typeof body.rid === "string" ? body.rid.replace(/[^\w-]/g, "").slice(0, 64) : "";
  const sources = freePass() || !grantOrders(cookie, kind).length ? [`r:${rid || randomUUID()}`] : grantOrders(cookie, kind).map((o) => `o:${o}`);
  let docId = reportDocId(sources[0]);
  for (const src of sources) {
    const id = reportDocId(src);
    const ex = await getReport(id);
    // Use the first order that is unused, still ours, or already holds this exact report.
    if (!ex || ex.status !== "done" || ex.inputHash === inputHash) { docId = id; break; }
    docId = "";
  }
  if (!docId) return NextResponse.json({ error: "Payment required" }, { status: 402 });

  const existing = await getReport(docId);
  if (existing?.status === "done" && existing.inputHash === inputHash && existing.text) {
    return NextResponse.json({ id: docId, data: existing.data, text: existing.text });
  }
  if (existing?.status === "writing" && existing.inputHash === inputHash && Date.now() - existing.updated < WRITING_STALE_MS) {
    return NextResponse.json({ status: "writing", id: docId }, { status: 202 });
  }

  const owner = readSession(cookie)?.sub;
  const now = Date.now();
  await putReport({ id: docId, kind, status: "writing", inputHash, owner, created: existing?.created ?? now, updated: now });

  const hist = (Array.isArray(body.history) ? body.history : []).slice(-8).map((h: any) => String(h?.text || "").slice(0, 200)).join(" ");
  const themes = themesFor(hist);
  const prompt = buildPrompt(kind, p1.name, p2?.name, built.factText, themes);

  // Stream: send a space every 8 seconds so proxies (Cloudflare closes idle responses after 100 seconds) keep
  // the connection open, then the JSON. The report is saved before it is sent, so a dropped connection loses nothing.
  const enc = new TextEncoder();
  const stream = new ReadableStream({
    async start(ctrl) {
      const send = (s: string) => { try { ctrl.enqueue(enc.encode(s)); } catch {} };
      send(" ");
      const beat = setInterval(() => send(" "), 8000);
      let out: unknown;
      try {
        const text = await askJSON<ReportText>(prompt, 9000, "claude");
        if (text && Array.isArray(text.sections) && text.sections.length) {
          await putReport({ id: docId, kind, status: "done", inputHash, owner, created: existing?.created ?? now, updated: Date.now(), data: built.data, text });
          if (owner) await addToIndex(owner, { id: docId, kind, title: String(text.title || REPORTS[kind].name).slice(0, 120), created: now }).catch(() => {});
          const buyer = readSession(cookie)?.email;
          if (buyer) {
            const country = req.headers.get("cf-ipcountry") || req.headers.get("x-vercel-ip-country") || "US";
            await sendReportReady(buyer, String(text.title || REPORTS[kind].name).slice(0, 120), bundleOffer(country));
          }
          out = { id: docId, data: built.data, text };
        }
      } catch (e) {
        console.error("report writing failed", e);
      }
      if (!out) {
        await putReport({ id: docId, kind, status: "failed", inputHash, owner, created: now, updated: Date.now() }).catch(() => {});
        const demo: ReportText = {
          title: `${REPORTS[kind].name} for ${p1.name}${p2 ? ` and ${p2.name}` : ""}`,
          tagline: "Your chart facts are below.",
          sections: [{ heading: "Reading unavailable", body: "The report could not be written right now. Nothing was used up: please try again in a minute. All the calculated chart facts are shown on this page." }],
          closing: "",
          demo: true,
        };
        out = { data: built.data, text: demo };
      }
      clearInterval(beat);
      send(JSON.stringify(out));
      try { ctrl.close(); } catch {}
    },
  });
  return new Response(stream, { headers: { "Content-Type": "application/json", "Cache-Control": "no-store, no-transform", "X-Accel-Buffering": "no" } });
}
