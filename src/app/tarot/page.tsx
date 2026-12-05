"use client";

import { payFetch } from "@/lib/checkout";
import PriceOffer from "@/components/PriceOffer";
import BundleOffer from "@/components/BundleOffer";

import ReportCTA from "@/components/ReportCTA";
import SaveToJournal from "@/components/SaveToJournal";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { type Card } from "@/lib/tarot";
import { DECK, CELTIC_POSITIONS } from "@/lib/deck";
import { addHistory } from "@/lib/history";
import { createTypewriter } from "@/lib/typewriter";

type Drawn = { card: Card; reversed: boolean };
type Stage = "setup" | "shuffle" | "pick" | "reveal";

const TOPICS = [
  { id: "general", label: "General", ph: "What do I most need to know right now?" },
  { id: "love", label: "Love", ph: "What is my love life asking of me?" },
  { id: "career", label: "Career", ph: "What should I focus on in my work?" },
  { id: "money", label: "Money", ph: "How can I think differently about money?" },
  { id: "self", label: "Self", ph: "What am I not seeing about myself?" },
];
const POSITIONS: Record<number, string[]> = {
  1: ["Your card"],
  3: ["Past", "Present", "Path ahead"],
  10: CELTIC_POSITIONS.map((p) => p.short),
};
const SUIT_GLOW: Record<string, string> = {
  "Major Arcana": "#e9cf98,#6d4df0",
  Wands: "#ffb36b,#c2410c",
  Cups: "#9bd6ff,#2563eb",
  Swords: "#e5e7f0,#64748b",
  Pentacles: "#b7e08a,#3f7d3a",
};

function shuffledDeck(): Drawn[] {
  const pool = [...DECK];
  const buf = new Uint32Array(pool.length * 2);
  crypto.getRandomValues(buf);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = buf[i] % (i + 1);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.map((card, i) => ({ card, reversed: buf[pool.length + i] % 4 === 0 }));
}

function Back({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-xl border border-[var(--line)] bg-[radial-gradient(circle_at_50%_30%,rgba(139,108,246,0.4),#0d0b18_70%)] grid place-items-center ${className}`}>
      <div className="h-[34%] aspect-square rounded-full border border-[var(--gold)]/50 grid place-items-center">
        <div className="h-[40%] aspect-square rounded-full bg-[var(--gold)]/80 shadow-[0_0_24px_var(--gold)]" />
      </div>
    </div>
  );
}

function Face({ d, label, flipped, delay, size = "lg", hideLabel = false }: { d: Drawn; label: string; flipped: boolean; delay: number; size?: "lg" | "sm"; hideLabel?: boolean }) {
  const sm = size === "sm";
  const glow = SUIT_GLOW[d.card.suit || "Major Arcana"] || SUIT_GLOW["Major Arcana"];
  return (
    <div className={`w-full ${sm ? "max-w-[112px]" : "max-w-[200px]"}`} style={{ perspective: 1200 }}>
      {!hideLabel && <div className={`eyebrow text-center ${sm ? "mb-2 !text-[10px]" : "mb-4"}`}>{label}</div>}
      <motion.div
        className="relative aspect-[2/3]"
        style={{ transformStyle: "preserve-3d" }}
        initial={{ rotateY: 0 }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="absolute inset-0" style={{ backfaceVisibility: "hidden" }}>
          <Back className="h-full w-full !rounded-2xl" />
        </div>
        <div
          className={`absolute inset-0 flex flex-col items-center justify-between rounded-2xl border border-[var(--gold)]/40 bg-[linear-gradient(180deg,#171230,#0b0916)] text-center shadow-[0_0_50px_rgba(139,108,246,0.25)] ${sm ? "p-2" : "p-5"}`}
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className={`font-display tracking-widest text-[var(--gold)] ${sm ? "text-[10px]" : "text-sm"}`}>{d.card.numeral}</div>
          <div style={{ transform: d.reversed ? "rotate(180deg)" : undefined }} className="flex flex-col items-center gap-2">
            <div className={`rounded-full shadow-[0_0_36px_rgba(139,108,246,0.5)] ${sm ? "h-8 w-8" : "h-14 w-14"}`} style={{ background: `radial-gradient(circle at 35%30%, ${glow.split(",")[0]}, ${glow.split(",")[1]} 70%)` }} />
            <div className={`font-display leading-tight ${sm ? "text-[12px]" : "text-lg"}`}>{d.card.name}</div>
          </div>
          <div className={`uppercase tracking-[0.22em] text-[var(--muted)] ${sm ? "text-[8px]" : "text-[10px]"}`}>{d.reversed ? "Reversed" : "Upright"}</div>
        </div>
      </motion.div>
    </div>
  );
}

export default function TarotPage() {
  const [stage, setStage] = useState<Stage>("setup");
  const [spread, setSpread] = useState<1 | 3 | 10>(3);
  const [topic, setTopic] = useState("general");
  const [question, setQuestion] = useState("");
  const [deck, setDeck] = useState<Drawn[]>([]);
  const [picks, setPicks] = useState<number[]>([]);
  const [flipped, setFlipped] = useState(false);
  const [reading, setReading] = useState("");
  const [readingBusy, setReadingBusy] = useState(false);
  const [readingErr, setReadingErr] = useState("");
  const [limitHit, setLimitHit] = useState(false);
  const [remaining, setRemaining] = useState(3);
  const [resetIn, setResetIn] = useState(0);
  const [price, setPrice] = useState<{ display: string } | null>(null);
  const [full, setFull] = useState<{ title: string; sections: { heading: string; body: string }[]; closing: string; demo?: boolean } | null>(null);
  const [fullBusy, setFullBusy] = useState(false);
  const [fullErr, setFullErr] = useState("");
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/pricing?product=tarot").then((r) => r.json()).then(setPrice).catch(() => {});
    fetch("/api/tarot/quota").then((r) => r.json()).then((j) => { setRemaining(j.remaining); setResetIn(j.resetInMinutes); }).catch(() => {});
  }, []);

  const chosen = picks.map((i) => deck[i]);
  const ph = TOPICS.find((t) => t.id === topic)!.ph;

  function start() {
    setDeck(shuffledDeck());
    setPicks([]); setFlipped(false); setReading(""); setReadingErr(""); setLimitHit(false); setFull(null); setFullErr("");
    setStage("shuffle");
    setTimeout(() => setStage("pick"), 2200);
  }

  function choose(i: number) {
    if (stage !== "pick" || picks.includes(i) || picks.length >= spread) return;
    const next = [...picks, i];
    setPicks(next);
    if (next.length === spread) {
      setTimeout(() => {
        setStage("reveal");
        addHistory({ t: "tarot", text: `${topic} reading${question ? `: ${question}` : ""} (cards: ${next.map((i) => deck[i].card.name).join(", ")})` });
        setTimeout(() => setFlipped(true), 500);
        if (spread !== 10) setTimeout(() => getReading(next), 1800);
      }, 700);
    }
  }

  async function getReading(idx: number[]) {
    setReadingBusy(true); setReadingErr(""); setReading("");
    try {
      const r = await fetch("/api/tarot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, question, cards: idx.map((i) => ({ name: deck[i].card.name, reversed: deck[i].reversed })) }),
      });
      if (r.status === 429) {
        const j = await r.json();
        setLimitHit(true); setRemaining(0); setResetIn(j.resetInMinutes || 0);
        return;
      }
      if (!r.ok || !r.body) {
        const j = await r.json().catch(() => ({}));
        throw new Error(j.error || "The reading could not be written right now.");
      }
      const rem = Number(r.headers.get("x-remaining"));
      const reader = r.body.getReader();
      const dec = new TextDecoder();
      let acc = "";
      const tw = createTypewriter(setReading);
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        tw.push(acc);
      }
      if (!acc.trim()) { tw.stop(); throw new Error("No reading came back. Please try again."); }
      await tw.finish();
      if (!Number.isNaN(rem)) setRemaining(rem);
    } catch (e: any) {
      setReadingErr(e.message);
    } finally { setReadingBusy(false); }
  }

  async function unlockFull() {
    setFullBusy(true); setFullErr("");
    try {
      const r = await payFetch("tarot", "/api/tarot/full", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, question, cards: picks.map((i) => ({ name: deck[i].card.name, reversed: deck[i].reversed })) }),
      });
      const j = await r.json();
      if (r.status === 402) throw new Error("Payment is needed to unlock this reading. Your cards are saved on this page.");
      if (!r.ok) throw new Error(j.error || "Something went wrong. Please try again.");
      setFull(j);
    } catch (e: any) { setFullErr(e.message); } finally { setFullBusy(false); }
  }

  function again() {
    setStage("setup"); setPicks([]); setFlipped(false); setReading(""); setFull(null);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const hm = resetIn >= 60 ? `${Math.floor(resetIn / 60)}h ${resetIn % 60}m` : `${resetIn}m`;

  return (
    <div ref={topRef} className="mx-auto min-h-[80vh] max-w-5xl scroll-mt-24 px-6 pt-36 pb-10">
      <div className="eyebrow">Free reading</div>
      <h1 className="font-display mt-4 text-4xl sm:text-6xl">
        Draw your <span className="text-gradient">cards.</span>
      </h1>

      <AnimatePresence mode="wait">
        {stage === "setup" && (
          <motion.div key="setup" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            <p className="mt-5 max-w-xl leading-relaxed text-[var(--muted)]">
              Choose what is on your mind, hold a question in your heart, then pick your own cards from the deck. Each reading is written for you.
            </p>

            <div className="mt-10 flex flex-wrap gap-2">
              {TOPICS.map((t) => (
                <button key={t.id} onClick={() => setTopic(t.id)} className={`rounded-full border px-5 py-2 text-sm transition-colors ${topic === t.id ? "border-white/30 bg-white/10 text-white" : "border-[var(--line)] text-[var(--muted)] hover:text-white"}`}>
                  {t.label}
                </button>
              ))}
            </div>

            <div className="mt-5 grid items-end gap-4 sm:grid-cols-[1fr_auto]">
              <input className="field" placeholder={ph} value={question} maxLength={300} onChange={(e) => setQuestion(e.target.value)} />
              <div className="inline-flex rounded-full border border-[var(--line)] bg-white/[0.03] p-1">
                {([1, 3, 10] as const).map((n) => (
                  <button key={n} onClick={() => setSpread(n)} className={`rounded-full px-4 py-2 text-sm transition-colors sm:px-5 ${spread === n ? "bg-white/10 text-white" : "text-[var(--muted)] hover:text-white"}`}>
                    {n === 1 ? "1 card" : n === 3 ? "Past, present, ahead" : "Celtic Cross"}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button className="btn btn-primary" onClick={start}>Shuffle the deck</button>
              <span className="text-xs text-[var(--muted)]">
                {spread === 10
                  ? `Draw all 10 cards free. The full written reading is ${price ? price.display : "a small fee"}.`
                  : `${remaining} of 3 written readings left today`}
              </span>
            </div>
          </motion.div>
        )}

        {stage === "shuffle" && (
          <motion.div key="shuffle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-20 flex flex-col items-center">
            <div className="relative h-56 w-40">
              {Array.from({ length: 8 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0"
                  animate={{ x: [0, i % 2 ? 90 : -90, 0, i % 2 ? -50 : 50, 0], rotate: [0, i % 2 ? 8 : -8, 0, i % 2 ? -5 : 5, 0], y: [0, -6 * i, 0] }}
                  transition={{ duration: 2, delay: i * 0.05, ease: "easeInOut" }}
                >
                  <Back className="h-full w-full shadow-[0_8px_30px_rgba(0,0,0,0.5)]" />
                </motion.div>
              ))}
            </div>
            <p className="font-display mt-14 text-xl text-[var(--violet-soft)]">Shuffling. Hold your question in mind.</p>
          </motion.div>
        )}

        {stage === "pick" && (
          <motion.div key="pick" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-12">
            <div className="text-center">
              <p className="font-display text-2xl">
                Choose {spread === 1 ? "one card" : `${spread} cards`} that call to you
              </p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {picks.length} of {spread} chosen
                {spread !== 1 && picks.length < spread ? ` - next is ${spread === 10 ? `card ${picks.length + 1}, ${CELTIC_POSITIONS[picks.length].long.toLowerCase()}` : `your ${POSITIONS[3][picks.length].toLowerCase()} card`}` : ""}
              </p>
            </div>
            <div data-lenis-prevent className="mt-8 overflow-x-auto pb-8 pt-8">
              <div className="mx-auto flex w-max flex-col gap-1 px-10">
                {[0, 1, 2].map((row) => (
                  <div key={row} className="flex" style={{ marginLeft: row === 1 ? 28 : 0 }}>
                    {deck.slice(row * 26, row * 26 + 26).map((_, k) => {
                      const i = row * 26 + k;
                      const sel = picks.indexOf(i);
                      return (
                        <motion.button
                          key={i}
                          onClick={() => choose(i)}
                          initial={{ opacity: 0, y: 40 }}
                          animate={{ opacity: 1, y: sel >= 0 ? -16 : 0 }}
                          whileHover={sel < 0 && picks.length < spread ? { y: -12 } : undefined}
                          transition={{ duration: 0.45, delay: sel >= 0 ? 0 : i * 0.008 }}
                          className="relative -ml-10 h-[104px] w-[66px] flex-none first:ml-0 sm:-ml-8 sm:h-[124px] sm:w-[80px]"
                          aria-label={`Card ${i + 1}`}
                        >
                          <Back className={`h-full w-full shadow-[0_4px_16px_rgba(0,0,0,0.55)] transition-shadow ${sel >= 0 ? "!border-[var(--gold)] shadow-[0_0_28px_rgba(233,207,152,0.55)]" : ""}`} />
                          {sel >= 0 && <span className="absolute -top-2 left-1/2 grid h-5 w-5 -translate-x-1/2 place-items-center rounded-full bg-[var(--gold)] text-[11px] font-medium text-black">{sel + 1}</span>}
                        </motion.button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {stage === "reveal" && (
          <motion.div key="reveal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-14">
            {question && <p className="font-display mb-10 text-center text-xl text-[var(--violet-soft)]">“{question}”</p>}

            {chosen.length === 10 ? (
              <>
                <div className="mx-auto hidden w-max gap-x-5 gap-y-4 md:grid" style={{ gridTemplateColumns: "repeat(4, 112px)" }}>
                  {[
                    { n: 4, c: 1, r: 2 }, { n: 5, c: 2, r: 1 }, { n: 1, c: 2, r: 2 }, { n: 6, c: 3, r: 2 }, { n: 3, c: 2, r: 3 },
                    { n: 10, c: 4, r: 1 }, { n: 9, c: 4, r: 2 }, { n: 8, c: 4, r: 3 }, { n: 7, c: 4, r: 4 },
                  ].map(({ n, c, r }) => (
                    <div key={n} className="relative" style={{ gridColumn: c, gridRow: r }}>
                      <Face d={chosen[n - 1]} label={`${n} ${CELTIC_POSITIONS[n - 1].short}`} flipped={flipped} delay={(n - 1) * 0.25} size="sm" />
                      {n === 1 && (
                        <div className="pointer-events-none absolute left-0 right-0 top-[24px] z-10 grid place-items-center" style={{ bottom: 0 }}>
                          <div style={{ transform: "rotate(90deg)", width: 112 }}>
                            <Face d={chosen[1]} label="" flipped={flipped} delay={0.4} size="sm" hideLabel />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 justify-items-center gap-5 md:hidden">
                  {chosen.map((d, i) => (
                    <Face key={d.card.name} d={d} label={`${i + 1} ${CELTIC_POSITIONS[i].short}`} flipped={flipped} delay={i * 0.2} size="sm" />
                  ))}
                </div>
              </>
            ) : (
              <div className={`grid justify-items-center gap-8 ${chosen.length === 3 ? "sm:grid-cols-3" : ""}`}>
                {chosen.map((d, i) => (
                  <Face key={d.card.name} d={d} label={POSITIONS[chosen.length][i]} flipped={flipped} delay={i * 0.4} />
                ))}
              </div>
            )}

            {chosen.length !== 10 && (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={flipped ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.4 }} className="glass relative mt-14 overflow-hidden p-8">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(139,108,246,0.16),transparent)]" />
                <div className="eyebrow">Your reading</div>
                {limitHit ? (
                  <p className="mt-4 leading-relaxed text-[var(--muted)]">
                    You have used today&apos;s 3 written readings. They refresh in {hm}. The meaning of each card is below, and you can still ask the orb about your cards.
                  </p>
                ) : readingErr ? (
                  <p className="mt-4 text-sm text-[#ff9aa8]">{readingErr}</p>
                ) : reading ? (
                  <div className="font-display mt-5 space-y-4 text-[17px] leading-[1.9] text-[#d8d3e6]">
                    {reading.split("\n").filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
                    {!readingBusy && <div className="pt-2"><SaveToJournal type="tarot" title={`${topic[0].toUpperCase() + topic.slice(1)} reading: ${chosen.map((d) => d.card.name).join(", ")}`} text={reading} /></div>}
                  </div>
                ) : (
                  <div className="mt-5 inline-flex gap-1.5 py-2">
                    {[0, 1, 2].map((d) => <span key={d} className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--violet-soft)]" style={{ animationDelay: `${d * 0.18}s` }} />)}
                  </div>
                )}
              </motion.div>
            )}

            {chosen.length === 10 && (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={flipped ? { opacity: 1, y: 0 } : {}} transition={{ delay: 2.8 }} className="glass relative mt-14 overflow-hidden p-8">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(233,207,152,0.14),transparent)]" />
                <div className="eyebrow">Your full Celtic Cross reading</div>
                {full ? (
                  <div className="mt-5">
                    <h2 className="font-display text-3xl">{full.title}</h2>
                    <div className="mt-6 space-y-7">
                      {full.sections.map((sec) => (
                        <section key={sec.heading}>
                          <h3 className="font-display text-xl text-[var(--gold)]">{sec.heading}</h3>
                          <div className="font-display mt-2 space-y-3 text-[17px] leading-[1.9] text-[#d8d3e6]">
                            {sec.body.split("\n").filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
                          </div>
                        </section>
                      ))}
                    </div>
                    <p className="font-display mt-8 text-lg text-[var(--violet-soft)]">{full.closing}</p>
                  </div>
                ) : (
                  <>
                    <p className="font-display mt-4 text-2xl">Ten cards, one story. Read together, they say far more than each alone.</p>
                    <p className="mt-3 max-w-xl leading-relaxed text-[var(--muted)]">
                      Your spread is drawn and the meaning of each card is below. The full reading weaves all ten into one written story: your challenge, your roots, what you are reaching for, and where this path leads.
                    </p>
                    <button className="btn btn-primary mt-6" onClick={unlockFull} disabled={fullBusy}>
                      {fullBusy ? "Writing your reading..." : `Unlock my full reading${price ? ` · ${price.display}` : ""}`}
                    </button>
                    <div className="mt-3"><PriceOffer product="tarot" /></div>
                    {fullErr && <p className="mt-3 text-sm text-[#ff9aa8]">{fullErr}</p>}
                    <BundleOffer className="mt-8" lead="Buying one report? Get all 7 for less." />
                  </>
                )}
              </motion.div>
            )}

            <div className="mt-6 grid gap-5">
              {chosen.map((d, i) => (
                <motion.div key={d.card.name} className="glass p-7" initial={{ opacity: 0, y: 16 }} animate={flipped ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.6 + Math.min(i, 4) * 0.2 }}>
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl">{d.card.name}<span className="ml-3 text-sm text-[var(--muted)]">{d.reversed ? "reversed" : "upright"}</span></h3>
                    <span className="eyebrow">{chosen.length === 10 ? `${i + 1}. ${CELTIC_POSITIONS[i].long}` : POSITIONS[chosen.length][i]}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {d.card.keywords.map((k) => <span key={k} className="text-xs text-[var(--violet-soft)]">#{k}</span>)}
                  </div>
                  <p className="mt-4 leading-[1.8] text-[#d8d3e6]">{d.reversed ? d.card.reversed : d.card.upright}</p>
                </motion.div>
              ))}
            </div>

            <div className="glass mt-10 p-8 text-center">
              <p className="font-display text-2xl">
                {chosen.length !== 10 ? "Want the full picture?" : topic === "love" ? "Cards show the pattern. Your dreams show the feeling." : "Want to go deeper into this?"}
              </p>
              <p className="mx-auto mt-2 max-w-md text-[var(--muted)]">
                {chosen.length !== 10
                  ? "A Celtic Cross draws ten cards and reads them together as one story about your question."
                  : "Ask the orb a follow-up about your cards, or bring it a dream for a personal reading."}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {chosen.length !== 10 && (
                  <button onClick={() => { setSpread(10); again(); }} className="btn btn-primary">Try the Celtic Cross{price ? ` · ${price.display}` : ""}</button>
                )}
                <Link href="/dream" className={`btn ${chosen.length !== 10 ? "btn-ghost" : "btn-primary"}`}>Interpret a dream</Link>
                <Link href="/ask" className="btn btn-ghost">Ask the orb</Link>
                <Link href="/life-report" className="btn btn-ghost">Life Report</Link>
                <button onClick={again} className="btn btn-ghost">New reading</button>
              </div>
              <div className="text-left">
                <ReportCTA kinds={topic === "love" ? ["soulmate", "compat"] : ["pastlife", "marriage"]} title={topic === "love" ? "The cards show the pattern. Your charts show the fit." : "Cards read the moment. Your chart reads the path."} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
