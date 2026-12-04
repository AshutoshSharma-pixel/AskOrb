"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ANGEL_NUMBERS, byNumber } from "@/lib/angel";

export default function AngelNumbersPage() {
  const [q, setQ] = useState("");
  const [miss, setMiss] = useState(false);
  const router = useRouter();

  function lookup(e: React.FormEvent) {
    e.preventDefault();
    const clean = q.replace(/\D/g, "");
    if (byNumber(clean)) router.push(`/angel-numbers/${clean}`);
    else setMiss(true);
  }

  return (
    <div className="mx-auto max-w-5xl px-6 pt-36 pb-10 min-h-[80vh]">
      <div className="eyebrow">Free guide</div>
      <h1 className="font-display mt-4 text-4xl sm:text-6xl">
        What is <span className="text-gradient">that number</span> telling you?
      </h1>
      <p className="mt-5 max-w-xl text-[var(--muted)] leading-relaxed">
        Repeating numbers catch our eye when we are ready to notice something. Look yours up, then read it as a prompt for reflection.
      </p>

      <form onSubmit={lookup} className="mt-10 flex gap-3 max-w-lg">
        <input className="field" inputMode="numeric" placeholder="e.g. 1111" value={q} onChange={(e) => { setQ(e.target.value); setMiss(false); }} />
        <button className="btn btn-primary">Look up</button>
      </form>
      {miss && <p className="mt-3 text-sm text-[var(--muted)]">We do not have that one yet. Try one from the list below.</p>}

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ANGEL_NUMBERS.map((a) => (
          <Link key={a.n} href={`/angel-numbers/${a.n}`} className="glass group p-7 transition-all duration-500 hover:-translate-y-1 hover:border-white/20">
            <div className="font-display text-5xl text-gradient">{a.n}</div>
            <div className="mt-5 font-display text-xl">{a.title}</div>
            <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">{a.short}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
