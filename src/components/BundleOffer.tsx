"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { pay } from "@/lib/checkout";

type Offer = { display: string; fullDisplay: string; savePct: number; count: number };

const ITEMS: { name: string; href: string }[] = [
  { name: "Dream report", href: "/dream" },
  { name: "Full tarot reading", href: "/tarot" },
  { name: "Life report", href: "/life-report" },
  { name: "Marriage report", href: "/reports/marriage" },
  { name: "Past life report", href: "/reports/pastlife" },
  { name: "Soulmate report", href: "/reports/soulmate" },
  { name: "Compatibility report", href: "/reports/compat" },
];

// The "all reports together" offer: a crossed-out total next to the bundle price.
export default function BundleOffer({ className = "", lead }: { className?: string; lead?: string }) {
  const [offer, setOffer] = useState<Offer | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    fetch("/api/pricing?product=bundle").then((r) => r.json()).then((j) => { if (j?.display) setOffer(j); }).catch(() => {});
  }, []);

  async function buy() {
    setErr(""); setBusy(true);
    try { await pay("bundle"); setDone(true); }
    catch (e: any) { setErr(e?.message || "Checkout did not complete. You have not been charged."); }
    finally { setBusy(false); }
  }

  if (!offer) return null;

  if (done) {
    return (
      <div className={`glass relative overflow-hidden p-7 sm:p-8 ${className}`}>
        <div className="eyebrow">Bundle unlocked</div>
        <p className="font-display mt-3 text-2xl sm:text-3xl">All {offer.count} reports are yours.</p>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--muted)]">Open any report below and write it. Each one unlocks once, and you have 60 days to use them all.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {ITEMS.map((i) => <Link key={i.href} href={i.href} className="rounded-full border border-[var(--line)] bg-white/5 px-4 py-2 text-sm hover:bg-white/10">{i.name}</Link>)}
        </div>
      </div>
    );
  }

  return (
    <div className={`glass relative overflow-hidden p-7 sm:p-8 ${className}`}>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_100%_at_85%_0%,rgba(233,207,152,0.16),transparent),radial-gradient(60%_80%_at_0%_100%,rgba(139,108,246,0.16),transparent)]" />
      <div className="flex flex-wrap items-center gap-3">
        <span className="eyebrow rounded-full border border-[rgba(233,207,152,0.4)] bg-[rgba(233,207,152,0.08)] px-3 py-1 text-[var(--gold)]">Best value</span>
        <span className="text-xs tracking-wide text-[var(--violet-soft)]">Save {offer.savePct}%</span>
      </div>
      <p className="font-display mt-4 text-2xl leading-snug sm:text-3xl">{lead || `Get all ${offer.count} reports together.`}</p>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--muted)]">Dreams, tarot, your life chart, marriage, past lives, soulmate and compatibility, one payment, no subscription. Read them whenever you are ready.</p>
      <ul className="mt-5 grid gap-x-6 gap-y-1.5 text-sm text-[#cfcae0] sm:grid-cols-2">
        {ITEMS.map((i) => <li key={i.href} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[var(--gold)]" />{i.name}</li>)}
      </ul>
      <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-4">
        <div>
          <div className="text-sm text-[#6b6680] line-through decoration-[rgba(255,154,168,0.7)]">{offer.fullDisplay}</div>
          <div className="font-display text-4xl text-[var(--gold)]">{offer.display}</div>
        </div>
        <button className="btn btn-primary" onClick={buy} disabled={busy}>{busy ? "Opening checkout..." : `Unlock all ${offer.count} reports`}</button>
      </div>
      <p className="mt-3 text-xs text-[#6b6680]">One-time payment. Each report unlocks once, and you have 60 days to use them.</p>
      {err && <p className="mt-3 text-sm text-[#ff9aa8]">{err}</p>}
    </div>
  );
}
