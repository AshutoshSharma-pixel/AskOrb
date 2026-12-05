"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ReportArt from "@/components/ReportArt";
import Reveal from "@/components/Reveal";
import BundleOffer from "@/components/BundleOffer";
import { KINDS, REPORTS } from "@/lib/reports";

export default function ReportHub() {
  const [prices, setPrices] = useState<Record<string, string>>({});
  useEffect(() => {
    Promise.all(KINDS.map((k) => fetch(`/api/pricing?product=${k}`).then((r) => r.json()).then((j) => [k, j.display] as const)))
      .then((e) => setPrices(Object.fromEntries(e))).catch(() => {});
  }, []);
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-36">
      <div className="eyebrow">Reports</div>
      <h1 className="font-display mt-4 max-w-3xl text-4xl leading-[1.05] sm:text-6xl">Love, destiny and past lives, <span className="text-gradient">read from your real chart.</span></h1>
      <p className="mt-5 max-w-xl leading-relaxed text-[var(--muted)]">
        Four reports built on western tropical astrology: synastry, composite charts, the lunar nodes and the 7th house. Every degree is calculated for your birth moment, and every aspect is shown with its orb.
      </p>
      <BundleOffer className="mt-10" lead="Get every report for one price." />
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {KINDS.map((k, i) => {
          const d = REPORTS[k];
          return (
            <Reveal key={k} delay={i * 0.06}>
              <Link href={`/reports/${k}`} className="glass group block overflow-hidden transition-transform duration-500 hover:-translate-y-1">
                <div className="relative h-52 overflow-hidden">
                  <ReportArt kind={k} className="h-full transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(7,6,13,0.85)] to-transparent" />
                  <span className="eyebrow absolute left-6 top-5 rounded-full border border-white/15 bg-black/30 px-3 py-1 backdrop-blur">{d.partner === "required" ? "Two charts" : d.partner === "optional" ? "One or two charts" : "Your chart"}</span>
                </div>
                <div className="p-7">
                  <h2 className="font-display text-2xl">{d.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{d.tagline}</p>
                  <ul className="mt-4 space-y-1.5 text-sm text-[#cfcae0]">
                    {d.inside.slice(0, 3).map((x) => <li key={x} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[var(--gold)]" />{x}</li>)}
                  </ul>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="btn btn-primary !py-3">{d.cta}</span>
                    <span className="font-display text-lg text-[var(--gold)]">{prices[k] ? `from ${prices[k]}` : ""}</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
      <p className="mt-12 max-w-2xl text-xs leading-relaxed text-[#6b6680]">
        Reports are for reflection and entertainment. They describe tendencies in a chart and never predict dates, marriage, health or money. A free preview comes first, so you see your real placements before you decide.
      </p>
    </div>
  );
}
