"use client";

import { payFetch, recoverPending } from "@/lib/checkout";
import PriceOffer from "@/components/PriceOffer";
import BundleOffer from "@/components/BundleOffer";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import CityInput, { type Geo } from "@/components/CityInput";
import ReportArt from "@/components/ReportArt";
import ReportView, { Ring } from "@/components/ReportView";
import { getHistory } from "@/lib/history";
import { REPORTS, type ReportKind, type ReportData, type ReportText } from "@/lib/reports";

type Form = { name: string; date: string; time: string; place: string };
const empty: Form = { name: "", date: "", time: "", place: "" };

function Fields({ title, f, setF, setGeo }: { title: string; f: Form; setF: (f: Form) => void; setGeo: (g: Geo | null) => void }) {
  return (
    <div>
      <div className="eyebrow mb-3">{title}</div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-[var(--muted)]">Name
          <input className="field" required maxLength={30} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="First name" />
        </label>
        <label className="grid gap-2 text-sm text-[var(--muted)]">Birth date
          <input className="field" type="date" required value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} />
        </label>
        <label className="grid gap-2 text-sm text-[var(--muted)]">Birth time <span className="-mt-1 text-xs text-[#6b6680]">Optional. Needed for rising sign and houses. <a href="/rising-sign" target="_blank" rel="noopener" className="underline">Not sure of your time?</a></span>
          <input className="field" type="time" value={f.time} onChange={(e) => setF({ ...f, time: e.target.value })} />
        </label>
        <label className="grid gap-2 text-sm text-[var(--muted)]">Birth city
          <CityInput value={f.place} onChange={(v) => setF({ ...f, place: v })} onGeo={setGeo} placeholder="Start typing, e.g. Jaipur" />
        </label>
      </div>
    </div>
  );
}

export default function ReportFlow({ kind }: { kind: ReportKind }) {
  const def = REPORTS[kind];
  const [f1, setF1] = useState<Form>(empty);
  const [f2, setF2] = useState<Form>(empty);
  const [g1, setG1] = useState<Geo | null>(null);
  const [g2, setG2] = useState<Geo | null>(null);
  const [withPartner, setWithPartner] = useState(def.partner === "required");
  const [busy, setBusy] = useState(false);
  const [writing, setWriting] = useState(false);
  const [err, setErr] = useState("");
  const [people, setPeople] = useState<{ p1: any; p2?: any } | null>(null);
  const [preview, setPreview] = useState<ReportData | null>(null);
  const [teaser, setTeaser] = useState<string | null>(null);
  const [result, setResult] = useState<{ data: ReportData; text: ReportText } | null>(null);
  const [price, setPrice] = useState("");
  const previewRef = useRef<HTMLDivElement>(null);
  const reportRef = useRef<HTMLDivElement>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    recoverPending(kind).then((ok) => { if (ok) setNotice("We found your payment. Enter your birth details, press the report button and it will be written. You will not be charged again."); });
    fetch(`/api/pricing?product=${kind}`).then((r) => r.json()).then((j) => setPrice(j.display || "")).catch(() => {});
    try { const p = JSON.parse(localStorage.getItem("orb_profile") || "null"); if (p) setF1((f) => ({ ...f, ...p })); } catch {}
  }, [kind]);

  async function resolve(f: Form, g: Geo | null) {
    const r = await fetch("/api/astrology/chart", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ date: f.date, time: f.time, place: f.place, geo: g }) });
    const j = await r.json();
    if (!r.ok) throw new Error(j.error || "Something went wrong");
    return { name: f.name, birth: j.birth };
  }

  async function show(e: React.FormEvent) {
    e.preventDefault();
    setErr(""); setBusy(true); setResult(null); setTeaser(null);
    try {
      const p1 = await resolve(f1, g1);
      const p2 = withPartner ? await resolve(f2, g2).catch((x) => { throw new Error(`Partner: ${x.message}`); }) : undefined;
      try { localStorage.setItem("orb_profile", JSON.stringify({ name: f1.name, date: f1.date, time: f1.time, place: f1.place })); } catch {}
      const r = await fetch("/api/relationship", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, p1, p2, mode: "preview" }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Something went wrong");
      setPeople({ p1, p2 }); setPreview(j.data);
      fetch("/api/relationship", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, p1, p2, mode: "teaser" }) })
        .then((x) => x.json()).then((t) => setTeaser(t?.teaser || "")).catch(() => setTeaser(""));
      setTimeout(() => previewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    } catch (x: any) { setErr(x.message); } finally { setBusy(false); }
  }

  async function unlock() {
    if (!people) return;
    setErr(""); setWriting(true);
    const rid = (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(36).slice(2)).replace(/[^\w-]/g, "");
    const init = { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, ...people, mode: "report", history: getHistory(), rid }) };
    const parse = async (r: Response) => { try { return JSON.parse((await r.text()).trim()); } catch { return null; } };
    try {
      let j: any = null, status = 0;
      try {
        const r = await payFetch(kind, "/api/relationship", init);
        status = r.status;
        j = await parse(r);
      } catch (x: any) {
        if (/payment|cancel|charged|load/i.test(String(x?.message))) throw x; // checkout problems are shown as they are
      }
      if (status === 402) throw new Error("Payment is needed to unlock this report. Your details are saved on this page.");
      // The connection dropped or the report is still being written: the server keeps it, so ask again until it is ready.
      for (let n = 0; n < 60 && !(j && j.text) && !(j && j.error) ; n++) {
        await new Promise((res) => setTimeout(res, 5000));
        try { const r2 = await fetch("/api/relationship", init); status = r2.status; j = await parse(r2); } catch {}
        if (status === 402) throw new Error("Payment is needed to unlock this report. Your details are saved on this page.");
      }
      if (!j || j.error || !j.text) throw new Error(j?.error || "The report is taking longer than usual. Your payment is safe: press the button again in a minute and it will pick up where it left off.");
      setResult(j);
      setTimeout(() => reportRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    } catch (x: any) { setErr(x.message); } finally { setWriting(false); }
  }

  const pv = preview;
  const partnerName = pv?.people[1]?.name;

  return (
    <div className="mx-auto max-w-4xl px-6 pb-20 pt-32">
      {/* Hero */}
      <div className="no-print grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Link href="/reports" className="eyebrow hover:text-white">← All reports</Link>
          <h1 className="font-display mt-4 text-4xl leading-[1.05] sm:text-6xl">{def.hook.replace(/\?$/, "")}<span className="text-gradient">?</span></h1>
          <p className="mt-5 max-w-lg leading-relaxed text-[var(--muted)]">{def.tagline}</p>
          <ul className="mt-6 space-y-2 text-sm text-[#cfcae0]">
            {def.inside.map((x) => <li key={x} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[var(--gold)]" />{x}</li>)}
          </ul>
          <p className="mt-6 text-xs text-[#6b6680]">Western tropical astrology only. Positions are calculated from the real sky for your birth moment.</p>
        </div>
        <div className="overflow-hidden rounded-3xl border border-[var(--line)] shadow-[0_30px_80px_-30px_rgba(139,108,246,0.5)]">
          <ReportArt kind={kind} className="floaty h-[300px] sm:h-[360px]" />
        </div>
      </div>

      {notice && <p className="no-print mt-8 rounded-2xl border border-[var(--line)] bg-[rgba(233,207,152,0.08)] p-4 text-sm text-[#e9cf98]">{notice}</p>}

      {/* Form */}
      <form onSubmit={show} className="no-print glass mt-14 grid gap-8 p-7 sm:p-9">
        <Fields title={def.partner === "required" ? "You" : "Your birth details"} f={f1} setF={setF1} setGeo={setG1} />
        {def.partner === "optional" && (
          <label className="flex cursor-pointer items-center gap-3 text-sm text-[var(--muted)]">
            <input type="checkbox" className="h-4 w-4 accent-[#e9cf98]" checked={withPartner} onChange={(e) => setWithPartner(e.target.checked)} />
            {def.partnerLabel}
          </label>
        )}
        <AnimatePresence initial={false}>
          {withPartner && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-visible">
              <Fields title={def.partner === "required" ? "Your partner" : "Their birth details"} f={f2} setF={setF2} setGeo={setG2} />
            </motion.div>
          )}
        </AnimatePresence>
        <div>
          <button className="btn btn-primary" disabled={busy}>{busy ? "Reading the sky..." : "Show my free preview"}</button>
          {err && !pv && <p className="mt-3 text-sm text-[#ff9aa8]">{err}</p>}
        </div>
      </form>

      {/* Preview */}
      {pv && !result && (
        <motion.div ref={previewRef} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="no-print mt-14 scroll-mt-28">
          <div className="eyebrow">Your free preview</div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {pv.people.map((p) => (
              <div key={p.name} className="glass p-6">
                <div className="font-display text-xl">{p.name}</div>
                <div className="mt-2 text-sm text-[var(--muted)]">Sun in {p.big3.sun}, Moon in {p.big3.moon}{p.big3.rising ? `, ${p.big3.rising} rising` : ""}</div>
              </div>
            ))}
          </div>

          {pv.pair ? (
            <div className="glass mt-4 p-7">
              <div className="flex flex-wrap items-center gap-8">
                <Ring value={pv.pair.overall} label="Overall harmony" size={120} accent={def.accent[0]} />
                <div className="grid flex-1 grid-cols-3 gap-5 sm:grid-cols-5">
                  {pv.pair.cats.map((c, i) => <Ring key={c.key} value={c.score} label={c.label} size={72} accent={i % 2 ? def.accent[1] : def.accent[0]} muted={i > 1} />)}
                </div>
              </div>
              <p className="mt-5 text-sm text-[var(--muted)]">
                We found <b className="text-white">{pv.pair.aspectCount}</b> aspects between {pv.people[0].name} and {partnerName}, <b className="text-white">{pv.pair.exactCount}</b> of them exact. Strongest: <span className="text-[#d8d3e6]">{pv.pair.aspects[0]?.text}</span>.
              </p>
            </div>
          ) : (
            <div className="glass mt-4 p-7">
              <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {pv.highlights.map((h, i) => (
                  <div key={h.label} className="border-b border-[var(--line)] pb-3">
                    <dt className="text-xs uppercase tracking-[0.18em] text-[var(--gold)]">{h.label}</dt>
                    <dd className="font-display mt-1 text-[17px]" style={i > 1 ? { filter: "blur(6px)", userSelect: "none" } : undefined}>{h.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {teaser !== "" && (
            <div className="relative mt-4 overflow-hidden rounded-2xl border border-[rgba(233,207,152,0.3)] bg-[rgba(233,207,152,0.05)] p-6">
              <div className="eyebrow">A glimpse of your reading</div>
              {teaser === null ? (
                <div className="mt-4 space-y-2.5" aria-label="Reading your charts">
                  {[100, 92, 64].map((w) => <div key={w} className="h-3 animate-pulse rounded-full bg-white/10" style={{ width: `${w}%` }} />)}
                </div>
              ) : (
                <>
                  <p className="font-display mt-3 text-[18px] leading-[1.75] text-[#ece6fb]">{teaser}</p>
                  <p className="mt-3 select-none text-sm text-[var(--muted)]" style={{ filter: "blur(5px)" }}>The full report goes through every aspect, the composite chart and what to do with all of it.</p>
                </>
              )}
            </div>
          )}

          <div className="glass relative mt-4 overflow-hidden p-8">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_50%_0%,rgba(233,207,152,0.16),transparent)]" />
            <p className="font-display text-2xl sm:text-3xl">{partnerName ? `Read what ${pv.people[0].name} and ${partnerName}'s charts say.` : `Read what ${pv.people[0].name}'s chart says.`}</p>
            <p className="mt-3 max-w-xl leading-relaxed text-[var(--muted)]">
              A full written report, every degree and orb shown, ready to save as a PDF. Calculated for your exact birth moment, never a generic sign horoscope.
            </p>
            <button className="btn btn-primary mt-6" onClick={unlock} disabled={writing}>
              {writing ? "Writing your report..." : `${def.cta}${price ? ` · ${price}` : ""}`}
            </button>
            <div className="mt-3"><PriceOffer product={kind} /></div>
            {writing && <p className="mt-3 text-xs text-[#6b6680]">A full report takes 1 to 2 minutes to write. You can keep this page open; if your connection drops, your report is saved and will be waiting here.</p>}
            {err && <p className="mt-3 text-sm text-[#ff9aa8]">{err}</p>}
          </div>
          <BundleOffer className="mt-4" lead="Buying one report? Get all 7 for less." />
        </motion.div>
      )}

      {/* Full report */}
      {result && (
        <motion.div ref={reportRef} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="mt-14 scroll-mt-24 print:mt-0">
          <ReportView data={result.data} text={result.text} price={price} />
        </motion.div>
      )}
    </div>
  );
}
