"use client";

import { useState } from "react";
import Link from "next/link";
import { useUser, openSignIn } from "@/lib/useUser";

export default function SaveToJournal({ type, title, text, className = "" }: { type: "dream" | "tarot" | "oracle" | "chart" | "note"; title: string; text: string; className?: string }) {
  const { user } = useUser();
  const [state, setState] = useState<"idle" | "busy" | "done" | "err">("idle");

  async function save() {
    if (!user) { openSignIn(); return; }
    setState("busy");
    try {
      const r = await fetch("/api/journal", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type, title, text }) });
      if (r.status === 401) { setState("idle"); openSignIn(); return; }
      setState(r.ok ? "done" : "err");
    } catch { setState("err"); }
  }

  if (state === "done") return <span className={`text-sm text-[var(--gold,#e9cf98)] ${className}`}>Saved. <Link href="/journal" className="underline">Open journal</Link></span>;
  return (
    <button onClick={save} disabled={state === "busy" || !text.trim()} className={`btn btn-ghost !py-2.5 text-sm ${className}`}>
      {state === "busy" ? "Saving..." : state === "err" ? "Try saving again" : user ? "Save to my journal" : "Sign in to save"}
    </button>
  );
}
