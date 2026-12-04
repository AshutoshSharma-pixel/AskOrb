"use client";

import { addHistory } from "@/lib/history";
import CityInput, { type Geo } from "@/components/CityInput";
import { upsellFor } from "@/lib/upsell";
import { recommendFor } from "@/lib/recommend";
import { isTimingQuestion } from "@/lib/timingQ";
import TimingCard from "@/components/TimingCard";
import { createTypewriter } from "@/lib/typewriter";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

type Mode = "dream" | "astro";
type Msg = { role: "user" | "assistant"; content: string };
type Birth = { utc: string; lat: number; lon: number; hasTime: boolean; place: string };

const limitFor = (m: string) => (m === "astro" ? 4 : 3);
const PROMPTS: Record<Mode, string[]> = {
  dream: [
    "I keep dreaming about someone from my past. What could it mean?",
    "I dreamt I was falling and woke up suddenly.",
    "What does it mean to dream about water?",
    "Why do I keep having the same dream?",
  ],
  astro: [
    "What are my biggest strengths according to my chart?",
    "What does my chart say about my love life?",
    "What is going on in my sky this month?",
    "What career paths suit my chart?",
  ],
};

function hours(min: number) {
  const h = Math.floor(min / 60);
  return h >= 1 ? `${h}h ${min % 60}m` : `${min}m`;
}

export default function AskPage() {
  const [mode, setMode] = useState<Mode>("dream");
  const [threads, setThreads] = useState<Record<Mode, Msg[]>>({ dream: [], astro: [] });
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [remaining, setRemaining] = useState<number>(3);
  const [resetIn, setResetIn] = useState(0);
  const [birth, setBirth] = useState<Birth | null>(null);
  const [form, setForm] = useState({ date: "", time: "", place: "" });
  const [formBusy, setFormBusy] = useState(false);
  const [geo, setGeo] = useState<Geo | null>(null);
  const [editing, setEditing] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("mode");
    if (q === "astro" || q === "dream") setMode(q);
    try {
      const b = localStorage.getItem("orb_birth");
      if (b) setBirth(JSON.parse(b));
    } catch {}
  }, []);

  const LIMIT = limitFor(mode);
  useEffect(() => {
    fetch(`/api/ask/quota?mode=${mode}`).then((r) => r.json()).then((j) => { setRemaining(j.remaining); setResetIn(j.resetInMinutes); }).catch(() => {});
  }, [mode]);

  const thread = threads[mode];
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [thread, busy]);

  async function saveBirth(e: React.FormEvent) {
    e.preventDefault();
    setErr(""); setFormBusy(true);
    try {
      const r = await fetch("/api/astrology/chart", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, geo }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Something went wrong");
      localStorage.setItem("orb_birth", JSON.stringify(j.birth));
      setBirth(j.birth); setEditing(false);
    } catch (e: any) { setErr(e.message); } finally { setFormBusy(false); }
  }

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy || remaining <= 0) return;
    if (mode === "astro" && !birth) return;
    setErr(""); setInput(""); setBusy(true);
    addHistory({ t: mode === "astro" ? "chart" : "ask", text: q });
    const history: Msg[] = [...threads[mode], { role: "user", content: q }];
    setThreads((t) => ({ ...t, [mode]: [...history, { role: "assistant", content: "" }] }));
    try {
      const r = await fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode, messages: history, birth: mode === "astro" ? birth : undefined }) });
      if (r.status === 429) {
        const j = await r.json();
        setRemaining(0); setResetIn(j.resetInMinutes || 0);
        setThreads((t) => ({ ...t, [mode]: history.slice(0, -1) }));
        setInput(q);
        return;
      }
      if (!r.ok || !r.body) {
        const j = await r.json().catch(() => ({}));
        throw new Error(j.error || "Something went wrong. Please try again.");
      }
      const rem = Number(r.headers.get("x-remaining"));
      const reader = r.body.getReader();
      const dec = new TextDecoder();
      let acc = "";
      const tw = createTypewriter((txt) => setThreads((t) => ({ ...t, [mode]: [...history, { role: "assistant", content: txt }] })));
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        tw.push(acc);
      }
      if (!acc.trim()) { tw.stop(); throw new Error("No answer came back. Please try again."); }
      await tw.finish();
      if (!Number.isNaN(rem)) setRemaining(rem);
    } catch (e: any) {
      setErr(e.message);
      setThreads((t) => ({ ...t, [mode]: history.slice(0, -1) }));
      setInput(q);
    } finally { setBusy(false); }
  }

  const needsBirth = mode === "astro" && (!birth || editing);
  const out = remaining <= 0;

  return (
    <div className="mx-auto flex max-w-3xl flex-col px-6 pt-32 pb-6" style={{ minHeight: "100svh" }}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-full border border-[var(--line)] bg-white/[0.03] p-1">
          {([["dream", "Dreams"], ["astro", "My chart"]] as const).map(([m, label]) => (
            <button key={m} onClick={() => { setMode(m); setErr(""); }} className={`rounded-full px-5 py-2 text-sm transition-colors ${mode === m ? "bg-white/10 text-white" : "text-[var(--muted)] hover:text-white"}`}>{label}</button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
          {Array.from({ length: LIMIT }).map((_, i) => (
            <span key={i} className={`h-2 w-2 rounded-full ${i < remaining ? "bg-[var(--gold)] shadow-[0_0_10px_var(--gold)]" : "bg-white/15"}`} />
          ))}
          <span className="ml-1">{remaining} of {LIMIT} questions left today</span>
        </div>
      </div>

      <div className="mt-10 flex-1">
        {needsBirth ? (
          <motion.form onSubmit={saveBirth} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="glass p-7">
            <h1 className="font-display text-3xl">First, your birth details.</h1>
            <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">We calculate your real chart so every answer is about you. Saved on this device only.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <label className="block"><span className="eyebrow">Date</span><input required type="date" className="field mt-2" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label>
              <label className="block"><span className="eyebrow">Time</span><input type="time" className="field mt-2" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} /></label>
              <label className="block"><span className="eyebrow">City</span><div className="mt-2"><CityInput value={form.place} onChange={(v) => setForm({ ...form, place: v })} onGeo={setGeo} placeholder="Start typing, e.g. Jaipur" /></div></label>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button className="btn btn-primary" disabled={formBusy}>{formBusy ? "Reading the sky..." : "Save and continue"}</button>
              {editing && <button type="button" className="text-sm text-[var(--muted)] hover:text-white" onClick={() => setEditing(false)}>Cancel</button>}
              <span className="text-xs text-[#6b6680]">No birth time? Leave it blank, we skip rising sign and houses.</span>
            </div>
            {err && <p className="mt-4 text-sm text-[#ff9aa8]">{err}</p>}
          </motion.form>
        ) : (
          <>
            {thread.length === 0 && (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="font-display text-4xl sm:text-5xl leading-tight">
                  {mode === "dream" ? <>Ask about <span className="text-gradient">any dream.</span></> : <>Ask your <span className="text-gradient">chart.</span></>}
                </h1>
                <p className="mt-4 max-w-lg text-[var(--muted)] leading-relaxed">
                  {mode === "dream"
                    ? "Describe a dream, or ask what an image or feeling might mean. The more you share, the more personal the answer."
                    : "Ask about love, work, strengths or what the sky is doing right now. Answers use your real birth chart."}
                </p>
                {mode === "astro" && birth && (
                  <p className="mt-3 text-xs text-[#6b6680]">Using your chart for {birth.place}. <button className="underline hover:text-white" onClick={() => setEditing(true)}>Change</button></p>
                )}
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {PROMPTS[mode].map((p) => (
                    <button key={p} onClick={() => send(p)} disabled={out} className="glass p-4 text-left text-sm text-[#d8d3e6] transition-all hover:-translate-y-0.5 hover:border-white/25 disabled:opacity-50">{p}</button>
                  ))}
                </div>
              </motion.div>
            )}

            <div className="space-y-6">
              {thread.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className={m.role === "user" ? "flex justify-end" : "flex gap-4"}>
                  {m.role === "assistant" && <span className="mt-1 h-7 w-7 flex-none rounded-full bg-[radial-gradient(circle_at_30%_30%,#e9cf98,#6d4df0_65%)] shadow-[0_0_20px_rgba(139,108,246,0.6)]" />}
                  <div className={m.role === "user" ? "max-w-[85%] rounded-3xl rounded-br-md border border-[var(--line)] bg-white/[0.06] px-5 py-3 text-[15px] leading-relaxed" : "min-w-0 flex-1 space-y-3 font-display text-[17px] leading-[1.85] text-[#d8d3e6]"}>
                    {m.role === "user" ? m.content : m.content ? m.content.split("\n").filter(Boolean).map((p, k) => <p key={k}>{p}</p>) : (
                      <span className="inline-flex gap-1.5 py-2">{[0, 1, 2].map((d) => <span key={d} className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--violet-soft)]" style={{ animationDelay: `${d * 0.18}s` }} />)}</span>
                    )}
                  </div>
                </motion.div>
              ))}
              <div ref={endRef} />
            </div>

            {mode === "dream" && !out && thread.filter((m) => m.role === "user").length >= 2 && (() => {
              const u = upsellFor(thread.map((m) => m.content).join(" "));
              return (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[rgba(139,108,246,0.3)] bg-[rgba(139,108,246,0.08)] p-5">
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg">{u.headline}</p>
                    <p className="mt-1 text-sm text-[var(--muted)]">{u.body}</p>
                  </div>
                  <Link href="/dream" className="btn btn-primary">{u.cta}</Link>
                </motion.div>
              );
            })()}

            {mode === "astro" && !out && !busy && thread.length > 0 && thread[thread.length - 1].role === "assistant" && thread[thread.length - 1].content && (() => {
              const lastQ = [...thread].reverse().find((m) => m.role === "user")?.content || "";
              const rec = recommendFor(lastQ);
              const timing = birth && isTimingQuestion(lastQ) ? <TimingCard key={"t" + thread.length} birth={birth} /> : null;
              if (!rec) return timing;
              return (
                <>
                {timing}
                <motion.div key={rec.kind + thread.length} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[rgba(233,207,152,0.3)] bg-[rgba(233,207,152,0.06)] p-5">
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg">{rec.name}</p>
                    <p className="mt-1 text-sm text-[var(--muted)]">{rec.why}</p>
                  </div>
                  <Link href={rec.href} className="btn btn-primary">{rec.cta}</Link>
                </motion.div>
                </>
              );
            })()}

            <AnimatePresence>
              {out && (
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="glass relative mt-8 overflow-hidden p-7 text-center">
                  <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(139,108,246,0.2),transparent)]" />
                  {mode === "dream" ? (() => {
                    const u = upsellFor(thread.map((m) => m.content).join(" "));
                    return (
                      <>
                        <p className="font-display text-2xl">{u.headline}</p>
                        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--muted)]">{u.body}</p>
                        <div className="mt-5 flex flex-wrap justify-center gap-3">
                          <Link href="/dream" className="btn btn-primary">{u.cta}</Link>
                          <Link href="/life-report" className="btn btn-ghost">Get my Life Report</Link>
                        </div>
                        <p className="mt-4 text-xs text-[#6b6680]">Your free questions refresh in {hours(resetIn)}.</p>
                      </>
                    );
                  })() : (
                    <>
                      <p className="font-display text-2xl">You have used today's {LIMIT} questions.</p>
                      <p className="mt-2 text-sm text-[var(--muted)]">Your questions refresh in {hours(resetIn)}. Want to go deeper right now?</p>
                      <div className="mt-5 flex flex-wrap justify-center gap-3">
                        <Link href="/tarot" className="btn btn-primary">Free tarot reading</Link>
                        <Link href="/dream" className="btn btn-ghost">Interpret a dream</Link>
                      </div>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>

      {!needsBirth && (
        <div className="sticky bottom-4 mt-8">
          {err && <p className="mb-2 text-center text-sm text-[#ff9aa8]">{err}</p>}
          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex items-end gap-2 rounded-3xl border border-[var(--line)] bg-[rgba(13,11,24,0.85)] p-2 backdrop-blur-xl">
            <textarea data-lenis-prevent
              rows={1}
              className="max-h-40 min-h-[48px] flex-1 resize-none bg-transparent px-4 py-3 text-[16px] outline-none placeholder:text-[#5f5a73]"
              placeholder={out ? "Come back tomorrow for more questions" : mode === "dream" ? "Describe your dream or ask a question..." : "Ask about your chart..."}
              value={input}
              maxLength={1000}
              disabled={out || busy}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
            />
            <button className="btn btn-primary !px-5 !py-3" disabled={!input.trim() || busy || out} aria-label="Send">{busy ? "..." : "Ask"}</button>
          </form>
          <p className="mt-3 text-center text-[11px] text-[#5f5a73]">For reflection and entertainment. Not professional advice.</p>
        </div>
      )}
    </div>
  );
}
