import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--line)] mt-32">
      <div className="mx-auto max-w-6xl px-6 py-14 grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="font-display text-xl">AskOrb</div>
          <p className="mt-3 text-sm text-[var(--muted)] max-w-sm leading-relaxed">
            A calm place to reflect on your dreams, cards and signs. Readings are for entertainment and
            self-reflection, not professional advice or predictions.
          </p>
        </div>
        <div className="text-sm space-y-2">
          <div className="eyebrow mb-3">Explore</div>
          <Link className="block text-[var(--muted)] hover:text-white" href="/dream">Dream interpretation</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/ask">Ask the orb</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/tarot">Tarot</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/oracle">Daily oracle</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/journal">My journal</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/astrology">Western astrology</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/birth-chart">Free birth chart</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/big-3">Big 3 calculator</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/rising-sign">Rising sign calculator</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/moon-sign">Moon sign calculator</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/compatibility-calculator">Compatibility calculator</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/mercury-retrograde">Mercury retrograde</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/todays-sky">Today&apos;s sky</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/transit-calculator">Transit calculator</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/saturn-return-calculator">Saturn return calculator</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/solar-return-calculator">Solar return calculator</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/moon-phase-calendar">Moon phase calendar</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/sun-sign-calculator">Sun sign calculator</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/astrocartography-calculator">Astrocartography calculator</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/lunar-return-calculator">Lunar return calculator</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/astrology">All astrology tools</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/angel-numbers">Angel numbers</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/dreams">Dream meanings</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/guides">Guides</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/blog">Blog</Link>
        </div>
        <div className="text-sm space-y-2">
          <div className="eyebrow mb-3">Reports</div>
          <Link className="block text-[var(--muted)] hover:text-white" href="/reports/marriage">Marriage Report</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/reports/pastlife">Past Life Report</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/reports/soulmate">Soulmate Report</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/reports/compat">Compatibility Report</Link>
          <Link className="block text-[var(--muted)] hover:text-white" href="/life-report">Life Report</Link>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-6 gap-y-2 px-6 pb-4 text-xs text-[var(--muted)]">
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
