"use client";

import { payFetch } from "@/lib/checkout";
import PriceOffer from "@/components/PriceOffer";
import BundleOffer from "@/components/BundleOffer";

import TypedText from "@/components/TypedText";
import SaveToJournal from "@/components/SaveToJournal";
import { addHistory } from "@/lib/history";
import { upsellFor, reportFor } from "@/lib/upsell";
import { createTypewriter } from "@/lib/typewriter";
import { useEffect, useState } from "react";
import Link from "next/link";
import DreamLinks from "@/components/DreamLinks";
import { AnimatePresence, motion } from "framer-motion";

type Interp = { title: string; reading: string; themes: string[]; questions: string[]; demo?: boolean };
type Report = { title: string; sections: { heading: string; body: string }[]; closing: string };
type Price = { display: string; currency: string; provider: string };

const fade = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

export default function DreamPage() {
  const [step, setStep] = useState<"write" | "reading" | "report">("write");
  const [dream, setDream] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [interp, setInterp] = useState<Interp | null>(null);
  const [answers, setAnswers] = useState<string[]>(["", "", "", ""]);
  const [report, setReport] = useState<Report | null>(null);
  const [price, setPrice] = useState<Price | null>(null);
  const [chat, setChat] = useState<{ role: "user" | "assistant"; content: string }[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [chatBusy, setChatBusy] = useState(false);
  const [chatErr, setChatErr] = useState("");
  const [remaining, setRemaining] = useState(3);
  const [resetIn, setResetIn] = useState(0);

  useEffect(() => {
    fetch("/api/pricing").then((r) => r.json()).then(setPrice).catch(() => {});
    fetch("/api/ask/quota?mode=dream").then((r) => r.json()).then((j) => { setRemaining(j.remaining); setResetIn(j.resetInMinutes); }).catch(() => {});
  }, []);

  async function askFollowUp(text: string) {
    const q = text.trim();
    if (!q || chatBusy || remaining <= 0) return;
    setChatErr(""); setChatInput(""); setChatBusy(true);
    addHistory({ t: "dream", text: `Question about my dream: ${q}` });
    const history = [...chat, { role: "user" as const, content: q }];
    setChat([...history, { role: "assistant", content: "" }]);
    try {
      const r = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "dream", dream, messages: history }),
      });
      if (r.status === 429) {
        const j = await r.json();
        setRemaining(0); setResetIn(j.resetInMinutes || 0);
        setChat(history.slice(0, -1)); setChatInput(q);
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
      const tw = createTypewriter((txt) => setChat([...history, { role: "assistant", content: txt }]));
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
      setChatErr(e.message);
      setChat(history.slice(0, -1)); setChatInput(q);
    } finally { setChatBusy(false); }
  }

  async function interpret() {
    setErr("");
    setLoading(true);
    try {
      const r = await fetch("/api/dream/interpret", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dream }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Something went wrong");
      setInterp(j);
      addHistory({ t: "dream", text: dream });
      setStep("reading");
    } catch (e: any) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function unlock() {
    if (!interp) return;
    setErr("");
    setLoading(true);
    try {
      const r = await payFetch("dream", "/api/dream/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dream, questions: interp.questions, answers }),
      });
      const j = await r.json();
      if (r.status === 402) throw new Error("Payment is needed to unlock this report. Your answers are saved on this page.");
      if (!r.ok) throw new Error(j.error || "Something went wrong");
      setReport(j);
      setStep("report");
    } catch (e: any) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  }

  const answered = answers.filter((a) => a.trim().length > 1).length;

  return (
    <div className="mx-auto max-w-3xl px-6 pt-36 pb-10 min-h-[80vh]">
      <div className={`flex flex-wrap items-center gap-x-2 gap-y-2 sm:gap-3 mb-10 ${step === "write" ? "hidden" : ""}`}>
        {["Describe", "Reflect", "Report"].map((l, i) => {
          const active = (step === "write" && i === 0) || (step === "reading" && i === 1) || (step === "report" && i === 2);
          const done = (step === "reading" && i === 0) || (step === "report" && i < 2);
          return (
            <div key={l} className="flex items-center gap-2 sm:gap-3">
              <div className={`h-1.5 w-1.5 rounded-full ${active ? "bg-[var(--gold)] shadow-[0_0_12px_var(--gold)]" : done ? "bg-[var(--violet-soft)]" : "bg-white/15"}`} />
              <span className={`text-[11px] sm:text-xs tracking-[0.12em] sm:tracking-[0.2em] uppercase ${active ? "text-white" : "text-[var(--muted)]"}`}>{l}</span>
              {i < 2 && <div className="h-px w-4 sm:w-8 bg-white/10" />}
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {step === "write" && (
          <motion.div key="write" {...fade}>
            <div className="eyebrow">Free dream interpreter</div>
            <h1 className="font-display mt-3 text-4xl sm:text-6xl leading-tight">
              Type your dream. <span className="text-gradient">Get its meaning.</span>
            </h1>
            <p className="mt-5 text-[var(--muted)] max-w-xl leading-relaxed">
              Write what you remember in a few sentences. No sign-up. Your free reading takes about 20 seconds.
            </p>
            <ol className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#d8d3e6]">
              <li><span className="text-[var(--gold)]">1.</span> Describe your dream</li>
              <li><span className="text-[var(--gold)]">2.</span> Tap the button</li>
              <li><span className="text-[var(--gold)]">3.</span> Read your meaning</li>
            </ol>
            <textarea data-lenis-prevent
              aria-label="Describe your dream"
              className="field mt-8 min-h-[200px] leading-relaxed"
              placeholder="Example: I was falling from a tall building but woke up before I hit the ground..."
              value={dream}
              maxLength={2000}
              onChange={(e) => setDream(e.target.value)}
            />
            {dream.length === 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-xs text-[var(--muted)]">No dream handy? Try one:</span>
                {[
                  ["Falling", "I was falling from a tall building and woke up just before I hit the ground."],
                  ["Teeth", "My teeth were crumbling and falling out of my mouth and I could not stop it."],
                  ["Being chased", "Someone was chasing me through a dark street and my legs felt too heavy to run."],
                ].map(([l, t]) => (
                  <button key={l} type="button" onClick={() => setDream(t)} className="rounded-full border border-[var(--line)] bg-white/[0.03] px-3.5 py-1.5 text-xs text-[#d8d3e6] transition-colors hover:border-white/25 hover:bg-white/[0.07]">{l}</button>
                ))}
              </div>
            )}
            <div className="mt-3 flex items-center justify-between text-xs text-[#5f5a73]">
              <span>{dream.length}/2000</span>
              <span>Private. Used only to write your reading.</span>
            </div>
            {err && <p className="mt-4 text-sm text-[#ff9aa8]">{err}</p>}
            <button className="btn btn-primary mt-6 w-full sm:w-auto" disabled={dream.trim().length < 15 || loading} onClick={interpret}>
              {loading ? "Reading your dream..." : "Interpret my dream - free"}
            </button>
            {dream.trim().length > 0 && dream.trim().length < 15 && (
              <p className="mt-3 text-xs text-[var(--muted)]">Add a little more detail to continue.</p>
            )}
          </motion.div>
        )}

        {step === "reading" && interp && (
          <motion.div key="reading" {...fade}>
            <div className="eyebrow">Your free reading</div>
            <h1 className="font-display mt-4 text-4xl sm:text-5xl">{interp.title}</h1>
            <div className="mt-5 flex gap-2 flex-wrap">
              {interp.themes.map((t) => (
                <span key={t} className="rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1 text-xs tracking-wide text-[var(--violet-soft)]">{t}</span>
              ))}
            </div>
            <div className="glass mt-8 p-8 sm:p-10">
              <TypedText className="text-[17px] leading-[1.85] text-[#d8d3e6] font-display" text={interp.reading} />
            </div>
            <div className="mt-5"><SaveToJournal type="dream" title={interp.title} text={`${dream.trim()}\n\n${interp.reading}`} /></div>
            {interp.demo && (
              <p className="mt-3 text-xs text-[#6b6680]">Demo mode: add GEMINI_API_KEY to get a reading written for your exact dream.</p>
            )}

            <div className="glass mt-8 p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="eyebrow">Ask about your dream</div>
                  <p className="mt-2 text-sm text-[var(--muted)]">Curious about one image or feeling? Ask the orb directly.</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className={`h-2 w-2 rounded-full ${i < remaining ? "bg-[var(--gold)] shadow-[0_0_10px_var(--gold)]" : "bg-white/15"}`} />
                  ))}
                  <span className="ml-1">{remaining} of 3 left today</span>
                </div>
              </div>

              {chat.length === 0 && remaining > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {["What does the main image mean?", "Why might I have felt that way?", "Is this connected to my waking life?"].map((p) => (
                    <button key={p} onClick={() => askFollowUp(p)} disabled={chatBusy} className="rounded-full border border-[var(--line)] bg-white/[0.03] px-4 py-2 text-xs text-[#d8d3e6] transition-colors hover:border-white/25 hover:bg-white/[0.07]">{p}</button>
                  ))}
                </div>
              )}

              {chat.length > 0 && (
                <div className="mt-6 space-y-5">
                  {chat.map((m, i) => (
                    <div key={i} className={m.role === "user" ? "flex justify-end" : "flex gap-3"}>
                      {m.role === "assistant" && <span className="mt-1 h-6 w-6 flex-none rounded-full bg-[radial-gradient(circle_at_30%_30%,#e9cf98,#6d4df0_65%)] shadow-[0_0_16px_rgba(139,108,246,0.6)]" />}
                      <div className={m.role === "user" ? "max-w-[85%] rounded-3xl rounded-br-md border border-[var(--line)] bg-white/[0.06] px-4 py-2.5 text-[15px]" : "min-w-0 flex-1 space-y-3 font-display text-[16px] leading-[1.8] text-[#d8d3e6]"}>
                        {m.role === "user" ? m.content : m.content ? m.content.split("\n").filter(Boolean).map((p, k) => <p key={k}>{p}</p>) : (
                          <span className="inline-flex gap-1.5 py-2">{[0, 1, 2].map((d) => <span key={d} className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--violet-soft)]" style={{ animationDelay: `${d * 0.18}s` }} />)}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {chat.length >= 4 && remaining > 0 && (() => {
                const u = upsellFor(`${dream} ${chat.map((m) => m.content).join(" ")}`);
                return (
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[rgba(139,108,246,0.3)] bg-[rgba(139,108,246,0.08)] p-5">
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-lg">{u.headline}</p>
                      <p className="mt-1 text-sm text-[var(--muted)]">{u.body}</p>
                    </div>
                    <a href="#report" className="btn btn-primary">{u.cta}</a>
                  </div>
                );
              })()}

              {remaining > 0 ? (
                <form onSubmit={(e) => { e.preventDefault(); askFollowUp(chatInput); }} className="mt-6 flex items-end gap-2 rounded-3xl border border-[var(--line)] bg-black/20 p-2">
                  <textarea data-lenis-prevent
                    rows={1}
                    className="max-h-32 min-h-[44px] flex-1 resize-none bg-transparent px-4 py-2.5 text-[15px] outline-none placeholder:text-[#5f5a73]"
                    placeholder="Ask anything about this dream..."
                    value={chatInput}
                    maxLength={1000}
                    disabled={chatBusy}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); askFollowUp(chatInput); } }}
                  />
                  <button className="btn btn-primary !px-5 !py-2.5" disabled={!chatInput.trim() || chatBusy}>{chatBusy ? "..." : "Ask"}</button>
                </form>
              ) : (
                (() => {
                  const u = upsellFor(`${dream} ${chat.map((m) => m.content).join(" ")}`);
                  return (
                    <div className="mt-6 rounded-2xl border border-[rgba(139,108,246,0.35)] bg-[radial-gradient(80%_120%_at_50%_0%,rgba(139,108,246,0.18),transparent)] p-6 text-center">
                      <p className="font-display text-xl">{u.headline}</p>
                      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--muted)]">{u.body}</p>
                      <div className="mt-4 flex flex-wrap justify-center gap-3">
                        <a href="#report" className="btn btn-primary">{u.cta}</a>
                        <Link href="/life-report" className="btn btn-ghost">Get my Life Report</Link>
                        {(() => { const r = reportFor(`${dream} ${chat.map((m) => m.content).join(" ")}`); return r ? <Link href={r.href} className="btn btn-ghost">{r.label}</Link> : null; })()}
                      </div>
                      <p className="mt-3 text-xs text-[#6b6680]">Free questions refresh in {resetIn >= 60 ? `${Math.floor(resetIn / 60)}h ${resetIn % 60}m` : `${resetIn}m`}.</p>
                    </div>
                  );
                })()
              )}
              {chatErr && <p className="mt-3 text-sm text-[#ff9aa8]">{chatErr}</p>}
              <p className="mt-4 text-xs text-[#6b6680]">Shared with the <Link href="/ask?mode=dream" className="underline hover:text-white">Ask the orb</Link> chat: 3 free dream questions a day in total.</p>
            </div>

            <div id="report" className="mt-14 scroll-mt-28">
              <div className="eyebrow">Go deeper</div>
              <h2 className="font-display mt-3 text-2xl sm:text-3xl">Four questions, so the report is truly yours.</h2>
              <div className="mt-8 space-y-6">
                {interp.questions.map((q, i) => (
                  <div key={i}>
                    <label className="block text-[15px] mb-2.5 text-[#d8d3e6]">
                      <span className="text-[var(--gold)] mr-2">{i + 1}.</span>
                      {q}
                    </label>
                    <textarea data-lenis-prevent
                      className="field min-h-[84px]"
                      value={answers[i]}
                      maxLength={600}
                      onChange={(e) => setAnswers((a) => a.map((v, k) => (k === i ? e.target.value : v)))}
                      placeholder="Take your time..."
                    />
                  </div>
                ))}
              </div>

              <div className="glass mt-10 p-8 relative overflow-hidden">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_100%_0%,rgba(139,108,246,0.18),transparent)]" />
                <div className="eyebrow">Full personal report</div>
                <h3 className="font-display mt-3 text-2xl">Symbols, emotions and what it may be asking of you.</h3>
                <ul className="mt-5 grid gap-2 text-sm text-[var(--muted)] sm:grid-cols-2">
                  <li>· The heart of the dream</li>
                  <li>· Symbol-by-symbol meaning</li>
                  <li>· Your emotional undercurrent</li>
                  <li>· Reflection and journaling prompts</li>
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <button className="btn btn-primary" disabled={answered < 2 || loading} onClick={unlock}>
                    {loading ? "Writing your report..." : `Unlock my report${price ? ` · ${price.display}` : ""}`}
                  </button>
                  <PriceOffer product="dream" />
                  <span className="text-xs text-[#6b6680]">
                    {answered < 2 ? "Answer at least two questions to continue." : "One-time purchase. Delivered instantly."}
                  </span>
                </div>
                {err && <p className="mt-4 text-sm text-[#ff9aa8]">{err}</p>}
              </div>
              <BundleOffer className="mt-6" lead="Buying one report? Get all 7 for less." />
              <button className="mt-6 text-sm text-[var(--muted)] hover:text-white" onClick={() => { setStep("write"); setErr(""); }}>
                ← Edit my dream
              </button>
            </div>
          </motion.div>
        )}

        {step === "report" && report && (
          <motion.div key="report" {...fade}>
            <div className="eyebrow">Your personal report</div>
            <h1 className="font-display mt-4 text-4xl sm:text-5xl">{report.title}</h1>
            <div className="mt-10 space-y-6">
              {report.sections.map((s, i) => (
                <motion.section
                  key={s.heading}
                  className="glass p-8 sm:p-10"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.12, duration: 0.6 }}
                >
                  <h2 className="font-display text-2xl text-[var(--gold)]">{s.heading}</h2>
                  <div className="mt-4 space-y-3 text-[16px] leading-[1.85] text-[#d8d3e6]">
                    {s.body.split("\n").filter(Boolean).map((p, k) => (
                      <p key={k}>{p}</p>
                    ))}
                  </div>
                </motion.section>
              ))}
            </div>
            <p className="mt-10 text-center font-display text-xl text-[var(--violet-soft)] leading-relaxed">{report.closing}</p>
            <div className="mt-10 flex justify-center gap-3">
              <button className="btn btn-ghost" onClick={() => window.print()}>Save as PDF</button>
              <button className="btn btn-ghost" onClick={() => { setStep("write"); setDream(""); setAnswers(["", "", "", ""]); setInterp(null); setReport(null); setChat([]); }}>
                Interpret another dream
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <DreamLinks />
    </div>
  );
}
