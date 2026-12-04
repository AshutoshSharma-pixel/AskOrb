"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import ReportView from "@/components/ReportView";
import { REPORTS, type ReportData, type ReportText, type ReportKind } from "@/lib/reports";
import { useUser } from "@/lib/useUser";

type Item = { id: string; kind: ReportKind; title: string; created: number };

export default function MyReports() {
  const { user, ready } = useUser();
  const [items, setItems] = useState<Item[] | null>(null);
  const [open, setOpen] = useState<{ data: ReportData; text: ReportText } | null>(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!user) return;
    fetch("/api/reports", { cache: "no-store" }).then((r) => r.json()).then((j) => setItems(j.items || [])).catch(() => setItems([]));
  }, [user]);

  async function view(id: string) {
    setErr("");
    const r = await fetch(`/api/reports/${id}`, { cache: "no-store" });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return setErr(j.error || "Could not open this report.");
    setOpen({ data: j.data, text: j.text });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="mx-auto max-w-4xl px-6 pb-20 pt-32">
      <div className="no-print">
        <div className="eyebrow">Your library</div>
        <h1 className="font-display mt-3 text-4xl sm:text-5xl">My reports</h1>
        <p className="mt-4 max-w-xl text-[var(--muted)]">Every report you buy while signed in is saved here, so you can open it again or save it as a PDF.</p>
      </div>
      {open ? (
        <div className="mt-10">
          <button className="no-print btn btn-ghost mb-6" onClick={() => setOpen(null)}>← Back to my reports</button>
          <ReportView data={open.data} text={open.text} />
        </div>
      ) : !ready ? null : !user ? (
        <p className="mt-10 text-[var(--muted)]">Sign in with the button at the top of the page to see your saved reports. <Link href="/reports" className="underline">Browse reports</Link></p>
      ) : items === null ? (
        <p className="mt-10 text-[var(--muted)]">Loading...</p>
      ) : items.length === 0 ? (
        <p className="mt-10 text-[var(--muted)]">No saved reports yet. <Link href="/reports" className="underline">Choose a report</Link></p>
      ) : (
        <ul className="mt-10 grid gap-3">
          {items.map((it) => (
            <li key={it.id}>
              <button onClick={() => view(it.id)} className="glass w-full p-5 text-left transition-colors hover:border-white/25">
                <div className="eyebrow">{REPORTS[it.kind]?.name || "Report"} · {new Date(it.created).toLocaleDateString("en", { year: "numeric", month: "long", day: "numeric" })}</div>
                <div className="font-display mt-1 text-xl">{it.title}</div>
              </button>
            </li>
          ))}
        </ul>
      )}
      {err && <p className="mt-4 text-sm text-[#ff9aa8]">{err}</p>}
    </div>
  );
}
