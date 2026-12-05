"use client";

import { useEffect, useState } from "react";

type P = { display: string; listDisplay: string; offPct: number };
const cache: Record<string, Promise<P | null>> = {};
const load = (product: string) =>
  (cache[product] ||= fetch(`/api/pricing?product=${product}`).then((r) => r.json()).then((j) => (j?.display && j?.listDisplay ? (j as P) : null)).catch(() => null));

// Crossed-out launch price next to the real price.
export default function PriceOffer({ product, compact = false, className = "" }: { product: string; compact?: boolean; className?: string }) {
  const [p, setP] = useState<P | null>(null);
  useEffect(() => { load(product).then(setP); }, [product]);
  if (!p) return null;
  return (
    <span className={`inline-flex flex-wrap items-baseline gap-x-2 ${className}`}>
      {!compact && <span className="text-xs uppercase tracking-[0.18em] text-[var(--violet-soft)]">Launch offer</span>}
      <span className="text-sm text-[#6b6680] line-through decoration-[rgba(255,154,168,0.7)]">{p.listDisplay}</span>
      <span className="font-display text-lg text-[var(--gold)]">{p.display}</span>
      <span className="text-xs text-[var(--violet-soft)]">{p.offPct}% off</span>
    </span>
  );
}
