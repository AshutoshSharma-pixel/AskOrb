"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ReportCTA from "@/components/ReportCTA";
import SaveToJournal from "@/components/SaveToJournal";
import { useUser } from "@/lib/useUser";
import { dailyCard, sunSignFor } from "@/lib/oracle";
import { createTypewriter } from "@/lib/typewriter";
import { addHistory } from "@/lib/history";

const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

export default function OracleClient() {
  const { user } = useUser();
  const [dob, setDob] = useState("");
  const [started, setStarted] = useState(false);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [limit, setLimit] = useState(false);
  const [moon, setMoon] = useState("");
  const [streak, setStreak] = useState(0);

  useEffect(() => { try { setDob(localStorage.getItem("orb_dob") || ""); } catch {} }, []);

  const date = today();
  const sign = dob ? sunSignFor(Number(dob.slice(5, 7)), Number(dob.slice(8, 10))) : "";
  const seed = `${user?.sub || ""}|${sign}`;
  const card = started ? dailyCard(date, seed) : null;

  function bumpStreak() {
    try {
      const raw = JSON.parse(localStorage.getItem("orb_streak") || "{}");
      const last: string = raw.last || ""; let n: number = raw.n || 0;
      if (last === date) { setStreak(n || 1); return; }
      const y = new Date(); y.setDate(y.getDate() - 1);
      const ys = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, "0")}-${String(y.getDate()).padStart(2, "0")}`;
      n = last === ys ? n + 1 : 1;
      localStorage.setItem("orb_streak", JSON.stringify({ last: date, n }));
      setStreak(n);
    } catch {}
  }

  async function reveal() {
    if (dob) { try { localStorage.setItem("orb_dob", dob); } catch {} }
    setStarted(true); setBusy(true); setErr(""); setText(""); setLimit(false);
    bumpStreak();
    try {
      const r = await fetch("/api/oracle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date, sign, seed, name: user?.name?.split(" ")[0] || "" }),
      });
      if (r.status === 429) { setLimit(true); return; }
      if (!r.ok || !r.body) { const j = await r.json().catch(() => ({})); throw new Error(j.error || "The oracle is resting. Try again shortly."); }
      setMoon((r.headers.get("x-moon") || "").replace("|", ", "));
      const reader = r.body.getReader(); const dec = new TextDecoder(); let acc = "";
      const tw = createTypewriter(setText);
      for (;;) { const { done, value } = await reader.read(); if (done) break; acc += dec.decode(value, { stream: true }); tw.push(acc); }
      if (!acc.trim()) { tw.stop(); throw new Error("No reading came back. Please try again."); }
      await tw.finish();
      addHistory({ t: "tarot", text: `daily oracle card: ${dailyCard(date, seed).name}` });
    } catch (e: any) { setErr(e.message); } finally { setBusy(false); }
  }

  return (
    <div className="mx-auto min-h-[80vh] max-w-3xl px-6 pt-36 pb-16">
      <div className="eyebrow">Daily oracle</div>
      <h1 className="font-display mt-3 text-4xl leading-tight sm:text-5xl">Your card for today.</h1>
      <p className="mt-4 max-w-xl leading-relaxed text-[var(--muted)]">One card, read with today&apos;s Moon, and a question to carry into the evening. It is yours for the whole day and changes at midnight.</p>

      {!started && (
        <div className="glass mt-10 p-8">
          <label className="text-sm text-[var(--muted)]">Birth date (optional, adds your Sun sign)</label>
          <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} max={date} className="mt-2 block w-full max-w-xs rounded-xl border border-[var(--line)] bg-[rgba(10,8,20,0.6)] px-4 py-3 text-white outline-none focus:border-[var(--violet-soft)]" />
          <button onClick={reveal} className="btn btn-primary mt-6">Draw my card</button>
        </div>
      )}

      {card && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-10">
          <div className="glass relative overflow-hidden p-8">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(139,108,246,0.18),transparent)]" />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="eyebrow">{new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</div>
              {streak > 1 && <span className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--muted)]">{streak} day streak</span>}
            </div>
            <div className="mt-6 flex items-center gap-6">
              <div className="grid h-36 w-24 shrink-0 place-items-center rounded-xl border border-[rgba(233,207,152,0.5)] bg-[linear-gradient(160deg,#241a4a,#120d24)] text-center shadow-[0_0_40px_-8px_rgba(139,108,246,0.6)]">
                <div><div className="font-display text-xl text-[#e9cf98]">{card.numeral}</div><div className="mt-2 px-1 text-[11px] uppercase tracking-widest text-[var(--muted)]">{card.suit}</div></div>
              </div>
              <div>
                <h2 className="font-display text-3xl">{card.name}</h2>
                <p className="mt-2 text-sm text-[var(--muted)]">{card.keywords.join(" · ")}</p>
                {moon && <p className="mt-2 text-sm text-[var(--muted)]">Moon today: {moon}</p>}
              </div>
            </div>
            {limit ? (
              <p className="mt-6 leading-relaxed text-[var(--muted)]">You have used today&apos;s written readings. Your card is above and its meaning is: {card.upright}</p>
            ) : err ? (
              <p className="mt-6 text-sm text-[#ff9aa8]">{err}</p>
            ) : text ? (
              <div className="font-display mt-6 space-y-4 text-[17px] leading-[1.9] text-[#d8d3e6]">{text.split("\n").filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}</div>
            ) : (
              <div className="mt-6 inline-flex gap-1.5 py-2">{[0, 1, 2].map((d) => <span key={d} className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--violet-soft)]" style={{ animationDelay: `${d * 0.18}s` }} />)}</div>
            )}
          </div>
          {text && !busy && (
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <SaveToJournal type="oracle" title={`${card.name} - ${new Date().toLocaleDateString()}`} text={text} />
              <button onClick={() => { setStarted(false); setText(""); }} className="btn btn-ghost !py-2.5 text-sm">Back</button>
            </div>
          )}
        </motion.div>
      )}

      <ReportCTA kinds={["soulmate", "marriage"]} title="Go deeper than a card" sub="Full western astrology reports, written from your real chart." />
    </div>
  );
}
