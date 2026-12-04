"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import AuthButton from "@/components/AuthButton";

const links = [
  { href: "/dream", label: "Dreams" },
  { href: "/ask", label: "Ask" },
  { href: "/tarot", label: "Tarot" },
  { href: "/astrology", label: "Astrology" },
  { href: "/reports", label: "Reports" },
];

const more = [
  { href: "/oracle", label: "Daily oracle" },
  { href: "/dreams", label: "Dream meanings" },
  { href: "/guides", label: "Guides" },
  { href: "/angel-numbers", label: "Angel numbers" },
];

// Free calculators, grouped. Labels are kept here (not imported) so the header stays small.
const calcGroups: { title: string; items: { href: string; label: string }[] }[] = [
  { title: "Birth chart", items: [
    { href: "/birth-chart", label: "Free birth chart" }, { href: "/big-3", label: "Big 3" }, { href: "/sun-sign-calculator", label: "Sun sign" },
    { href: "/moon-sign", label: "Moon sign" }, { href: "/rising-sign", label: "Rising sign" }, { href: "/midheaven-calculator", label: "Midheaven" },
    { href: "/chart-ruler-calculator", label: "Chart ruler" }, { href: "/element-balance-calculator", label: "Element balance" },
    { href: "/natal-retrograde-calculator", label: "Natal retrogrades" }, { href: "/decan-calculator", label: "Decans" }, { href: "/draconic-chart-calculator", label: "Draconic chart" },
    { href: "/aspect-calculator", label: "Aspects" }, { href: "/house-calculator", label: "Houses" },
  ] },
  { title: "Planets and points", items: [
    { href: "/venus-sign", label: "Venus sign" }, { href: "/mars-sign", label: "Mars sign" }, { href: "/mercury-sign", label: "Mercury sign" },
    { href: "/north-node-calculator", label: "North Node" }, { href: "/lilith-calculator", label: "Black Moon Lilith" }, { href: "/chiron-calculator", label: "Chiron" },
    { href: "/vertex-calculator", label: "Vertex" }, { href: "/part-of-fortune-calculator", label: "Part of Fortune" },
    { href: "/ceres-sign", label: "Ceres" }, { href: "/pallas-sign", label: "Pallas" }, { href: "/juno-sign", label: "Juno" }, { href: "/vesta-sign", label: "Vesta" },
  ] },
  { title: "Relationships and timing", items: [
    { href: "/compatibility-calculator", label: "Compatibility (synastry)" }, { href: "/composite-chart-calculator", label: "Composite chart" },
    { href: "/transit-calculator", label: "Transits to my chart" }, { href: "/solar-return-calculator", label: "Solar return" },
    { href: "/saturn-return-calculator", label: "Saturn return" }, { href: "/jupiter-return-calculator", label: "Jupiter return" },
    { href: "/chiron-return-calculator", label: "Chiron return" }, { href: "/north-node-return-calculator", label: "North Node return" },
    { href: "/lunar-return-calculator", label: "Lunar return" }, { href: "/secondary-progressions-calculator", label: "Secondary progressions" }, { href: "/astrocartography-calculator", label: "Astrocartography" },
  ] },
  { title: "Sky today", items: [
    { href: "/todays-sky", label: "Today's sky" }, { href: "/moon-phase-calendar", label: "Moon phase calendar" }, { href: "/void-of-course-moon", label: "Void-of-course Moon" },
    { href: "/mercury-retrograde", label: "Mercury retrograde" }, { href: "/retrograde-calendar", label: "Retrograde calendar" }, { href: "/eclipse-calendar", label: "Eclipse calendar" },
    { href: "/planetary-hours-calculator", label: "Planetary hours" },
  ] },
];

const isActive = (path: string | null, href: string) => !!path && (path === href || path.startsWith(href + "/"));

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const moreActive = more.some((m) => isActive(path, m.href));
  const calcActive = calcGroups.some((g) => g.items.some((i) => isActive(path, i.href)));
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
          <div className="relative" onMouseEnter={() => setCalcOpen(true)} onMouseLeave={() => setCalcOpen(false)}>
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={calcOpen}
              onClick={() => setCalcOpen((v) => !v)}
              className={`px-3.5 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${calcActive ? "bg-white/10 text-white" : "text-[var(--muted)] hover:text-white"}`}
            >
              Calculators <span aria-hidden className="text-[10px]">▾</span>
            </button>
            {calcOpen && (
              <div role="menu" className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2">
                <div className="grid w-[min(52rem,92vw)] grid-cols-4 gap-x-5 rounded-2xl border border-[var(--line)] bg-[rgba(10,8,20,0.95)] p-5 shadow-xl backdrop-blur-xl">
                  {calcGroups.map((g) => (
                    <div key={g.title}>
                      <div className="eyebrow mb-2">{g.title}</div>
                      {g.items.map((i) => (
                        <Link key={i.href} href={i.href} role="menuitem" onClick={() => setCalcOpen(false)}
                          className={`block rounded-lg px-2 py-1.5 text-sm whitespace-nowrap transition-colors ${isActive(path, i.href) ? "bg-white/10 text-white" : "text-[var(--muted)] hover:bg-white/5 hover:text-white"}`}>{i.label}</Link>
                      ))}
                    </div>
                  ))}
                  <div className="col-span-4 mt-3 border-t border-white/10 pt-3 text-sm"><Link href="/astrology" onClick={() => setCalcOpen(false)} className="text-[var(--gold)] underline-offset-4 hover:underline">See all astrology tools</Link></div>
                </div>
              </div>
            )}
          </div>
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
          <button type="button" aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu((v) => !v)} className="sm:hidden rounded-full border border-[var(--line)] bg-[rgba(10,8,20,0.55)] px-4 py-2 text-sm">{menu ? "Close" : "Menu"}</button>
          <AuthButton />
        </div>
      </div>
      {menu && (
        <div id="mobile-menu" className="sm:hidden mx-4 max-h-[75vh] overflow-y-auto rounded-2xl border border-[var(--line)] bg-[rgba(10,8,20,0.97)] p-4 backdrop-blur-xl">
          <div className="grid grid-cols-2 gap-1">
            {[...links, ...more].map((l) => <Link key={l.href} href={l.href} onClick={() => setMenu(false)} className="rounded-lg px-2 py-2 text-sm text-[var(--muted)] hover:bg-white/5 hover:text-white">{l.label}</Link>)}
          </div>
          {calcGroups.map((g) => (
            <div key={g.title} className="mt-4">
              <div className="eyebrow mb-1">{g.title}</div>
              <div className="grid grid-cols-2 gap-1">{g.items.map((i) => <Link key={i.href} href={i.href} onClick={() => setMenu(false)} className="rounded-lg px-2 py-1.5 text-sm text-[var(--muted)] hover:bg-white/5 hover:text-white">{i.label}</Link>)}</div>
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
