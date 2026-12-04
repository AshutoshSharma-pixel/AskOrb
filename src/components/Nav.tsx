"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import AuthButton from "@/components/AuthButton";

const links = [
  { href: "/dream", label: "Dreams" },
  { href: "/dreams", label: "Dream meanings" },
  { href: "/ask", label: "Ask" },
  { href: "/tarot", label: "Tarot" },
  { href: "/oracle", label: "Oracle" },
  { href: "/astrology", label: "Astrology" },
  { href: "/reports", label: "Reports" },
  { href: "/angel-numbers", label: "Numbers" },
  { href: "/guides", label: "Guides" },
];

export default function Nav() {
  const path = usePathname();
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
              className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
                path?.startsWith(l.href) ? "bg-white/10 text-white" : "text-[var(--muted)] hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/ask" className="btn btn-ghost !py-2.5 !px-5 text-sm hidden sm:inline-flex">Ask the orb</Link>
          <AuthButton />
        </div>
      </div>
    </header>
  );
}
