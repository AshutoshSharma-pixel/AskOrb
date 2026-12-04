"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import AuthButton from "@/components/AuthButton";

const links = [
  { href: "/dream", label: "Dreams" },
  { href: "/ask", label: "Ask" },
  { href: "/tarot", label: "Tarot" },
  { href: "/birth-chart", label: "Birth chart" },
  { href: "/astrology", label: "Astrology" },
  { href: "/reports", label: "Reports" },
];

const more = [
  { href: "/oracle", label: "Daily oracle" },
  { href: "/big-3", label: "Big 3 calculator" },
  { href: "/rising-sign", label: "Rising sign calculator" },
  { href: "/moon-sign", label: "Moon sign calculator" },
  { href: "/dreams", label: "Dream meanings" },
  { href: "/guides", label: "Guides" },
  { href: "/angel-numbers", label: "Angel numbers" },
];

const isActive = (path: string | null, href: string) => !!path && (path === href || path.startsWith(href + "/"));

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const moreActive = more.some((m) => isActive(path, m.href));
  return (
    <header className="fixed top-0 inset-x-0 z-40">
      <div className="mx-auto max-w-6xl px-6 py-5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="h-6 w-6 rounded-full bg-[radial-gradient(circle_at_30%_30%,#e9cf98,#6d4df0_65%)] shadow-[0_0_24px_rgba(139,108,246,0.7)]" />
          <span className="font-display text-xl tracking-wide">AskOrb</span>
        </Link>
        <nav className="hidden sm:flex items-center gap-1 rounded-full border border-[var(--line)] bg-[rgba(10,8,20,0.55)] backdrop-blur-xl px-2 py-1.5">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`px-3.5 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${
                isActive(path, l.href) ? "bg-white/10 text-white" : "text-[var(--muted)] hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className={`px-3.5 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${
                moreActive ? "bg-white/10 text-white" : "text-[var(--muted)] hover:text-white"
              }`}
            >
              Explore <span aria-hidden className="text-[10px]">▾</span>
            </button>
            {open && (
              <div role="menu" className="absolute right-0 top-full pt-2 z-50">
                <div className="min-w-[11rem] rounded-2xl border border-[var(--line)] bg-[rgba(10,8,20,0.92)] backdrop-blur-xl p-1.5 shadow-xl">
                  {more.map((m) => (
                    <Link
                      key={m.href}
                      href={m.href}
                      role="menuitem"
                      onClick={() => setOpen(false)}
                      className={`block px-3.5 py-2 rounded-xl text-sm whitespace-nowrap transition-colors ${
                        isActive(path, m.href) ? "bg-white/10 text-white" : "text-[var(--muted)] hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {m.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/ask" className="btn btn-ghost !py-2.5 !px-5 text-sm hidden sm:inline-flex">Ask the orb</Link>
          <AuthButton />
        </div>
      </div>
    </header>
  );
}
