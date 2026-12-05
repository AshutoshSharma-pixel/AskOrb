"use client";

import { payFetch } from "@/lib/checkout";
import PriceOffer from "@/components/PriceOffer";
import BundleOffer from "@/components/BundleOffer";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import CityInput, { type Geo } from "@/components/CityInput";
import ReportCTA from "@/components/ReportCTA";
import ReadMore from "@/components/ReadMore";
import { getHistory, type HistoryItem } from "@/lib/history";
import { themesFor } from "@/lib/upsell";
import { ZODIAC } from "@/lib/zodiac";
import type { Chart } from "@/lib/chart";

type Birth = { utc: string; lat: number; lon: number; hasTime: boolean; place: string };
type Report = { title: string; sections: { heading: string; body: string }[]; closing: string; demo?: boolean };

const KIND: Record<string, string> = { dream: "Dream", tarot: "Tarot", chart: "Chart", ask: "Question" };

export default function LifeReportPage() {
  const [form, setForm] = useState({ name: "", date: "", time: "", place: "" });
  const [geo, setGeo] = useState<Geo | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [chart, setChart] = useState<Chart | null>(null);
  const [birth, setBirth] = useState<Birth | null>(null);
  const [price, setPrice] = useState<{ display: string } | null>(null);
  const [report, setReport] = useState<Report | null>(null);
  const [writing, setWriting] = useState(false);
  const [teaser, setTeaser] = useState<string | null>(null);

  useEffect(() => {
    setHistory(getHistory());
    fetch("/api/pricing?product=life").then((r) => r.json()).then(setPrice).catch(() => {});
    try {
      const p = JSON.parse(localStorage.getItem("orb_profile") || "null");
      if (p) setForm((f) => ({ ...f, ...p }));
    } catch {}
  }, []);

  const themes = themesFor(history.map((h) => h.text).join(" "));

  async function preview(e: React.FormEvent) {
    e.preventDefault();
    setErr(""); setBusy(true);
    try {
      const r = await fetch("/api/astrology/chart", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ date: form.date, time: form.time, place: form.place, geo }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Something went wrong");
      setChart(j.chart); setBirth(j.birth);
      setTeaser(null);
      fetch("/api/life-report", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: "teaser", name: form.name, birth: j.birth, history }) })
        .then((x) => x.json()).then((t) => setTeaser(t?.teaser || "")).catch(() => setTeaser(""));
      try { localStorage.setItem("orb_birth", JSON.stringify(j.birth)); localStorage.setItem("orb_profile", JSON.stringify(form)); } catch {}
      setTimeout(() => document.getElementById("preview")?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch (e: any) { setErr(e.message); } finally { setBusy(false); }
  }

  async function unlock() {
    if (!birth) return;
    setErr(""); setWriting(true);
    try {
      const r = await payFetch("life", "/api/life-report", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: form.name, birth, history }) });
      const j = await r.json();
      if (r.status === 402) throw new Error("Payment is needed to unlock this report. Your details are saved on this page.");
      if (!r.ok) throw new Error(j.error || "Something went wrong. Please try again.");
      setReport(j);
      setTimeout(() => document.getElementById("report")?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch (e: any) { setErr(e.message); } finally { setWriting(false); }
  }

  const sun = chart?.placements.find((p) => p.body === "Sun");
  const moon = chart?.placements.find((p) => p.body === "Moon");
  const big3 = chart
    ? ([["Sun", sun?.sign, "sun"], ["Moon", moon?.sign, "moon"], ...(chart.ascendant ? [["Rising", chart.ascendant.sign, "rising"]] : [])] as [string, string | undefined, "sun" | "moon" | "rising"][])
    : [];

  return (
    <div className="mx-auto max-w-3xl px-6 pt-36 pb-16">
      <div className="print:hidden">
        <div className="eyebrow">Your Life Report</div>
        <h1 className="font-display mt-4 text-4xl sm:text-6xl">One page, <span className="text-gradient">written for you.</span></h1>
        <p className="mt-5 max-w-xl leading-relaxed text-[var(--muted)]">
          We combine your real birth chart with what you have been asking the orb about, your dreams, your cards and your questions, into a single page that answers it.
        </p>

        {history.length > 0 && (
          <div className="glass mt-8 p-6">
            <div className="eyebrow">What we noticed you exploring</div>
            {themes.length > 0 && (
              <p className="font-display mt-3 text-xl">
                {themes.length === 1 ? `You keep coming back to ${themes[0]}.` : `You keep coming back to ${themes.slice(0, -1).join(", ")} and ${themes[themes.length - 1]}.`}
              </p>
            )}
            <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
              {history.slice(-5).map((h, i) => (
                <li key={i} className="flex gap-3"><span className="eyebrow !text-[10px] w-16 flex-none pt-0.5">{KIND[h.t]}</span><span className="line-clamp-2">{h.text}</span></li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-[#6b6680]">This stays in your browser. It is only used to write your report when you ask for it.</p>
          </div>
        )}

        <form onSubmit={preview} className="glass mt-8 grid gap-4 p-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm text-[var(--muted)]">Your name
              <input className="field" required maxLength={40} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="First name" />
            </label>
            <label className="grid gap-2 text-sm text-[var(--muted)]">Birth date
              <input className="field" type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </label>
            <label className="grid gap-2 text-sm text-[var(--muted)]">Birth time <span className="-mt-1 text-xs text-[#6b6680]">Optional, but needed for your rising sign</span>
              <input className="field" type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
            </label>
            <label className="grid gap-2 text-sm text-[var(--muted)]">Birth city
              <CityInput value={form.place} onChange={(v) => setForm({ ...form, place: v })} onGeo={setGeo} placeholder="Start typing, e.g. Jaipur" />
            </label>
          </div>
          <button className="btn btn-primary mt-2 justify-self-start" disabled={busy}>{busy ? "Reading the sky..." : "Show my chart"}</button>
          {err && !chart && <p className="text-sm text-[#ff9aa8]">{err}</p>}
        </form>
      </div>

      {chart && !report && (
        <motion.div id="preview" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-12 scroll-mt-28 print:hidden">
          <div className="eyebrow">{form.name ? `${form.name}'s` : "Your"} chart, free</div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {big3.map(([label, sign, key]) => {
              const z = ZODIAC.find((s) => s.name === sign);
              return (
                <div key={label} className="glass p-6">
                  <div className="eyebrow">{label}</div>
                  <div className="font-display mt-2 text-3xl">{z?.glyph} {sign}</div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{z?.[key]}</p>
                </div>
              );
            })}
          </div>
          {!chart.hasTime && <p className="mt-3 text-xs text-[#6b6680]">No birth time given, so your rising sign is not shown.</p>}

          {teaser !== "" && (
            <div className="relative mt-8 overflow-hidden rounded-2xl border border-[rgba(233,207,152,0.3)] bg-[rgba(233,207,152,0.05)] p-6">
              <div className="eyebrow">A glimpse of your reading</div>
              {teaser === null ? (
                <div className="mt-4 space-y-2.5" aria-label="Reading your chart">
                  {[100, 92, 64].map((w) => <div key={w} className="h-3 animate-pulse rounded-full bg-white/10" style={{ width: `${w}%` }} />)}
                </div>
              ) : (
                <>
                  <p className="font-display mt-3 text-[18px] leading-[1.75] text-[#ece6fb]">{teaser}</p>
                  <p className="mt-3 select-none text-sm text-[var(--muted)]" style={{ filter: "blur(5px)" }}>The full report connects your chart to your questions, the sky right now and three practical next steps.</p>
                </>
              )}
            </div>
          )}

          <div className="glass relative mt-4 overflow-hidden p-8">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(233,207,152,0.14),transparent)]" />
            <p className="font-display text-2xl">
              {themes.length ? `Your page, focused on ${themes[0]}.` : "Your page, written around your chart."}
            </p>
            <p className="mt-3 max-w-xl leading-relaxed text-[var(--muted)]">
              One printable page that reads your chart against {themes.length ? `what you have been asking about, ${themes.join(", ")}` : "your questions"}, shows what the sky is doing for you right now, and ends with three practical next steps.
            </p>
            <button className="btn btn-primary mt-6" onClick={unlock} disabled={writing}>
              {writing ? "Writing your report..." : `Write my Life Report${price ? ` · ${price.display}` : ""}`}
            </button>
            <div className="mt-3"><PriceOffer product="life" /></div>
            {err && <p className="mt-3 text-sm text-[#ff9aa8]">{err}</p>}
          </div>
          <BundleOffer className="mt-4" lead="Buying one report? Get all 7 for less." />
        </motion.div>
      )}

      {report && (
        <motion.article id="report" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-12 scroll-mt-28 print:mt-0">
          <div className="glass p-8 sm:p-10 print:border-0 print:bg-white print:p-0 print:text-black">
            <div className="eyebrow">Life Report{birth ? ` · ${birth.place}` : ""}</div>
            <h2 className="font-display mt-3 text-3xl sm:text-4xl">{report.title}</h2>
            <div className="mt-8 space-y-7">
              {report.sections.map((sec) => (
                <section key={sec.heading}>
                  <h3 className="font-display text-xl text-[var(--gold)] print:text-black">{sec.heading}</h3>
                  <div className="font-display mt-2 space-y-2 text-[16px] leading-[1.8] text-[#d8d3e6] print:text-black">
                    {sec.body.split("\n").filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
                  </div>
                </section>
              ))}
            </div>
            <p className="font-display mt-8 text-lg text-[var(--violet-soft)] print:text-black">{report.closing}</p>
            <p className="mt-6 text-xs text-[#6b6680]">For reflection and entertainment. askorb</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 print:hidden">
            <button className="btn btn-primary" onClick={() => window.print()}>Save as PDF</button>
            <Link href="/ask" className="btn btn-ghost">Ask the orb</Link>
            <Link href="/tarot" className="btn btn-ghost">Draw cards</Link>
          </div>
          <ReportCTA kinds={["marriage", "soulmate", "compat"]} title="Take it further" />
        </motion.article>
      )}
      <ReadMore slugs={["saturn-return-astrology", "north-node-astrology-soul-purpose", "recurring-dreams-meaning", "when-will-i-get-lucky-astrology"]} title="Read next" />
    </div>
  );
}
