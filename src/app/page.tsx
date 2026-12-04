import DreamLinks from "@/components/DreamLinks";
import Link from "next/link";
import Orb from "@/components/Orb";
import Reveal from "@/components/Reveal";
import ReportArt from "@/components/ReportArt";
import { KINDS, REPORTS } from "@/lib/reports";

const experiences = [
  {
    href: "/dream",
    tag: "Most loved",
    title: "Dream interpretation",
    body: "Tell us what you saw. Answer four gentle questions. Receive a reading shaped around you.",
    cta: "Interpret a dream",
  },
  {
    href: "/ask",
    tag: "Free every day",
    title: "Ask the orb",
    body: "Chat about a dream, or ask your own birth chart anything. Free questions every day.",
    cta: "Start asking",
  },
  {
    href: "/tarot",
    tag: "Free",
    title: "Tarot reading",
    body: "Shuffle a full 78-card deck, pick your own cards, and read a one, three or ten-card Celtic Cross.",
    cta: "Draw your cards",
  },
  {
    href: "/birth-chart",
    tag: "Free",
    title: "Birth chart",
    body: "Your Sun, Moon and rising sign, calculated from the real sky at the moment you were born.",
    cta: "Calculate my chart",
  },
  {
    href: "/angel-numbers",
    tag: "Free",
    title: "Angel numbers",
    body: "Seeing 1111 or 444 everywhere? Look up what repeating numbers may be pointing to.",
    cta: "Look up a number",
  },
  {
    href: "/life-report",
    tag: "Personal",
    title: "Your Life Report",
    body: "Your birth chart and everything you have asked the orb, woven into one page written for you.",
    cta: "Get my report",
  },
];

const steps = [
  { n: "01", t: "Describe", d: "Write your dream in your own words. No detail is too small." },
  { n: "02", t: "Reflect", d: "Answer four short questions so the reading speaks to your life, not a dictionary." },
  { n: "03", t: "Receive", d: "Get a free reading instantly, and unlock the full personal report when you want to go deeper." },
];

export default function Home() {
  return (
    <>
      <section className="relative min-h-[100svh] flex items-center overflow-hidden">
        <Orb className="absolute inset-0 sm:left-[18%] opacity-95" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_30%_50%,rgba(7,6,13,0.85),transparent_70%)]" />
        <div className="relative z-10 mx-auto max-w-6xl w-full px-6 pt-28 pb-20">
          <Reveal>
            <div className="eyebrow">Dreams · Tarot · Signs</div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display mt-6 text-5xl sm:text-7xl leading-[1.04] max-w-3xl">
              Your dreams are <span className="text-gradient">trying to tell you something.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-7 max-w-xl text-lg text-[var(--muted)] leading-relaxed">
              AskOrb turns the strange, beautiful things your mind shows you at night into a personal reading,
              made for you and nobody else.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/dream" className="btn btn-primary">Interpret my dream</Link>
              <Link href="/ask" className="btn btn-ghost">Ask the orb</Link>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <p className="mt-6 text-xs text-[#6b6680]">Free to start. No sign-up needed for your first reading.</p>
          </Reveal>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <div className="eyebrow">Begin anywhere</div>
          <h2 className="font-display mt-4 text-3xl sm:text-5xl max-w-xl">Five ways to ask the orb.</h2>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {experiences.map((e, i) => (
            <Reveal key={e.href} delay={i * 0.1}>
              <Link href={e.href} className="glass group block h-full p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/20">
                <div className="flex items-center justify-between">
                  <span className="eyebrow">{e.tag}</span>
                  <span className="h-2 w-2 rounded-full bg-[var(--gold)] shadow-[0_0_14px_var(--gold)]" />
                </div>
                <h3 className="font-display mt-10 text-2xl">{e.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">{e.body}</p>
                <div className="mt-10 text-sm text-[var(--violet-soft)] group-hover:text-white transition-colors">
                  {e.cta} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <div className="eyebrow">Reports</div>
          <h2 className="font-display mt-4 text-3xl sm:text-5xl max-w-2xl">Love, destiny and past lives, <span className="text-gradient">from your real chart.</span></h2>
          <p className="mt-5 max-w-xl text-[var(--muted)] leading-relaxed">Four western astrology reports with every degree calculated for your birth moment. See a free preview first.</p>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {KINDS.map((k, i) => (
            <Reveal key={k} delay={i * 0.08}>
              <Link href={`/reports/${k}`} className="glass group block overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-white/20">
                <ReportArt kind={k} className="h-40 transition-transform duration-700 group-hover:scale-105" />
                <div className="p-6">
                  <h3 className="font-display text-xl">{REPORTS[k].name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{REPORTS[k].hook}</p>
                  <div className="mt-5 text-sm text-[var(--violet-soft)] group-hover:text-white transition-colors">{REPORTS[k].cta} <span className="inline-block transition-transform group-hover:translate-x-1">→</span></div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <div className="eyebrow">How it works</div>
          <h2 className="font-display mt-4 text-3xl sm:text-5xl max-w-2xl">
            Not a dictionary. A reading that listens to you first.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--line)] md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1} className="bg-[var(--bg)] p-10">
              <div className="font-display text-4xl text-[var(--gold)] opacity-80">{s.n}</div>
              <h3 className="font-display mt-8 text-2xl">{s.t}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="pb-10"><DreamLinks title="What your dreams mean" /></div>

      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <Reveal>
          <h2 className="font-display text-4xl sm:text-6xl">
            What did you <span className="text-gradient">see last night?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-[var(--muted)]">
            Dreams fade fast. Write it down while it is still close.
          </p>
          <Link href="/dream" className="btn btn-primary mt-10">Start your reading</Link>
        </Reveal>
      </section>
    </>
  );
}
