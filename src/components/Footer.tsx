import Link from "next/link";

const L = "block text-[var(--muted)] transition-colors hover:text-white";

const COLS: { title: string; links: [string, string][] }[] = [
  {
    title: "Readings",
    links: [
      ["/dream", "Dream interpretation"],
      ["/ask", "Ask the orb"],
      ["/tarot", "Tarot"],
      ["/oracle", "Daily oracle"],
      ["/angel-numbers", "Angel numbers"],
      ["/dreams", "Dream meanings"],
      ["/journal", "My journal"],
    ],
  },
  {
    title: "Charts and signs",
    links: [
      ["/birth-chart", "Free birth chart"],
      ["/big-3", "Big 3 calculator"],
      ["/sun-sign-calculator", "Sun sign calculator"],
      ["/moon-sign", "Moon sign calculator"],
      ["/rising-sign", "Rising sign calculator"],
      ["/compatibility-calculator", "Compatibility calculator"],
      ["/astrocartography-calculator", "Astrocartography"],
    ],
  },
  {
    title: "Sky and timing",
    links: [
      ["/todays-sky", "Today's sky"],
      ["/mercury-retrograde", "Mercury retrograde"],
      ["/moon-phase-calendar", "Moon phase calendar"],
      ["/transit-calculator", "Transit calculator"],
      ["/saturn-return-calculator", "Saturn return"],
      ["/solar-return-calculator", "Solar return"],
      ["/lunar-return-calculator", "Lunar return"],
    ],
  },
  {
    title: "Reports and more",
    links: [
      ["/reports/marriage", "Marriage Report"],
      ["/reports/pastlife", "Past Life Report"],
      ["/reports/soulmate", "Soulmate Report"],
      ["/reports/compat", "Compatibility Report"],
      ["/life-report", "Life Report"],
      ["/astrology", "All astrology tools"],
      ["/guides", "Guides"],
      ["/blog", "Blog"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative z-10 mt-32 border-t border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="max-w-md">
          <div className="font-display text-2xl">AskOrb</div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
            A calm place to reflect on your dreams, cards and signs. Readings are for entertainment and
            self-reflection, not professional advice or predictions.
          </p>
        </div>
        <nav aria-label="Footer" className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 text-sm lg:grid-cols-4">
          {COLS.map((c) => (
            <div key={c.title} className="space-y-2.5">
              <div className="eyebrow mb-4">{c.title}</div>
              {c.links.map(([href, label]) => (
                <Link key={href} className={L} href={href}>{label}</Link>
              ))}
            </div>
          ))}
        </nav>
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-6 gap-y-2 border-t border-[var(--line)] px-6 py-5 text-xs text-[var(--muted)]">
        <Link className="hover:text-white" href="/about">About</Link>
        <Link className="hover:text-white" href="/support">Support</Link>
        <Link className="hover:text-white" href="/privacy">Privacy Policy</Link>
        <Link className="hover:text-white" href="/terms">Terms of Service</Link>
        <Link className="hover:text-white" href="/refund">Refund Policy</Link>
      </div>
      <div className="border-t border-[var(--line)] py-6 text-center text-xs text-[#5f5a73]">
        © {new Date().getFullYear()} AskOrb. For entertainment and reflection only.
      </div>
    </footer>
  );
}
