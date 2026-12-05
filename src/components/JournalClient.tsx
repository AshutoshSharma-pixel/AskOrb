"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SignInCard } from "@/components/AuthButton";
import { useUser, signOut } from "@/lib/useUser";
import ConfirmDialog from "@/components/ConfirmDialog";

type Entry = { id: string; type: string; title: string; text: string; at: string };
const LABEL: Record<string, string> = { dream: "Dream", tarot: "Tarot", oracle: "Oracle", chart: "Chart", note: "Note" };
const FILTERS = ["all", "dream", "tarot", "oracle", "note"];

export default function JournalClient() {
  const { user, ready } = useUser();
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [wipeOpen, setWipeOpen] = useState(false);
  const [wiping, setWiping] = useState(false);
  const [wipeErr, setWipeErr] = useState("");

  useEffect(() => {
    if (!user) { setEntries(null); return; }
    fetch("/api/journal", { cache: "no-store" }).then((r) => r.json()).then((j) => setEntries(j.entries || [])).catch(() => setEntries([]));
  }, [user]);

  async function add() {
    if (!text.trim()) return;
    setBusy(true);
    try {
      const r = await fetch("/api/journal", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "note", title: title || "Note", text }) });
      const j = await r.json();
      if (j.entry) { setEntries((e) => [j.entry, ...(e || [])]); setTitle(""); setText(""); }
    } finally { setBusy(false); }
  }

  async function del(id: string) {
    setEntries((e) => (e || []).filter((x) => x.id !== id));
    await fetch(`/api/journal?id=${encodeURIComponent(id)}`, { method: "DELETE" }).catch(() => {});
  }

  async function wipe() {
    setWiping(true);
    setWipeErr("");
    try {
      const r = await fetch("/api/account", { method: "DELETE" });
      if (!r.ok) throw new Error("failed");
      await signOut();
      setWipeOpen(false);
    } catch {
      setWipeErr("Something went wrong. Please try again.");
    } finally {
      setWiping(false);
    }
  }

  const shown = (entries || []).filter((e) => filter === "all" || e.type === filter);

  return (
    <div className="mx-auto min-h-[80vh] max-w-3xl px-6 pt-36 pb-16">
      <div className="eyebrow">Private journal</div>
      <h1 className="font-display mt-3 text-4xl leading-tight sm:text-5xl">Your mystery journal.</h1>
      <p className="mt-4 max-w-xl leading-relaxed text-[var(--muted)]">Dreams, readings and your daily oracle, kept in one quiet place that only you can open.</p>

      {ready && !user && (
        <div className="mx-auto mt-10 max-w-[26rem] rounded-3xl border border-white/10 bg-[linear-gradient(180deg,#171132,#0d0a1c)] p-9"><SignInCard note="Sign in to open your journal and save anything you find here." /></div>
      )}

      {user && (
        <>
          <div className="glass mt-10 p-6">
            <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} placeholder="Title (optional)" className="w-full rounded-xl border border-[var(--line)] bg-[rgba(10,8,20,0.6)] px-4 py-3 text-white outline-none focus:border-[var(--violet-soft)]" />
            <textarea value={text} onChange={(e) => setText(e.target.value)} maxLength={6000} rows={4} placeholder="Write a dream, a feeling, anything from today..." className="mt-3 w-full resize-y rounded-xl border border-[var(--line)] bg-[rgba(10,8,20,0.6)] px-4 py-3 text-white outline-none focus:border-[var(--violet-soft)]" />
            <button onClick={add} disabled={busy || !text.trim()} className="btn btn-primary mt-3">{busy ? "Saving..." : "Add to journal"}</button>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-4 py-1.5 text-sm ${filter === f ? "bg-white/10 text-white" : "text-[var(--muted)] hover:text-white"}`}>{f === "all" ? "All" : LABEL[f]}</button>
            ))}
          </div>

          <div className="mt-5 space-y-3">
            {entries === null && <p className="text-[var(--muted)]">Opening your journal...</p>}
            {entries && shown.length === 0 && (
              <p className="leading-relaxed text-[var(--muted)]">Nothing here yet. Try your <Link href="/oracle" className="underline">daily oracle</Link>, a <Link href="/dream" className="underline">dream reading</Link> or a <Link href="/tarot" className="underline">tarot spread</Link>, then save it.</p>
            )}
            {shown.map((e) => (
              <div key={e.id} className="glass p-5">
                <button onClick={() => setOpen(open === e.id ? null : e.id)} className="flex w-full items-center justify-between gap-3 text-left">
                  <div><div className="text-xs uppercase tracking-widest text-[var(--muted)]">{LABEL[e.type] || "Note"} · {new Date(e.at).toLocaleDateString()}</div><div className="font-display mt-1 text-lg">{e.title}</div></div>
                  <span className="text-[var(--muted)]">{open === e.id ? "−" : "+"}</span>
                </button>
                {open === e.id && (
                  <div className="mt-4">
                    <div className="font-display space-y-3 text-[16px] leading-[1.8] text-[#d8d3e6]">{e.text.split("\n").filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}</div>
                    <button onClick={() => del(e.id)} className="mt-4 text-sm text-[#ff9aa8] hover:underline">Delete</button>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-16 border-t border-[var(--line)] pt-6 text-sm text-[var(--muted)]">
            <button onClick={() => { setWipeErr(""); setWipeOpen(true); }} className="text-[#ff9aa8] hover:underline">Delete my account data</button>
            <span className="ml-3">Removes your journal and account record for good.</span>
          </div>
        </>
      )}
      <ConfirmDialog
        open={wipeOpen}
        title="Delete your account data?"
        body="This permanently erases your whole journal and your account record. It cannot be undone."
        confirmLabel="Delete everything"
        confirmWord="DELETE"
        busy={wiping}
        error={wipeErr}
        onConfirm={wipe}
        onCancel={() => setWipeOpen(false)}
      />
    </div>
  );
}
