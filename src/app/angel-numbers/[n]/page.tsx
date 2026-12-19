import type React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { ANGEL_NUMBERS, byNumber } from "@/lib/angel";
import { ANGEL_EXTRA } from "@/lib/angelExtra";
import { SITE } from "@/lib/site";
import Angel1111Content, { FAQ_1111 } from "@/components/Angel1111Content";
import Angel111Content, { FAQ_111 } from "@/components/Angel111Content";
import Angel222Content, { FAQ_222 } from "@/components/Angel222Content";
import Angel333Content, { FAQ_333 } from "@/components/Angel333Content";
import Angel444Content, { FAQ_444 } from "@/components/Angel444Content";
import Angel555Content, { FAQ_555 } from "@/components/Angel555Content";
import Angel666Content, { FAQ_666 } from "@/components/Angel666Content";
import Angel777Content, { FAQ_777 } from "@/components/Angel777Content";
import Angel888Content, { FAQ_888 } from "@/components/Angel888Content";
import Angel999Content, { FAQ_999 } from "@/components/Angel999Content";
import Angel000Content, { FAQ_000 } from "@/components/Angel000Content";
import Angel1010Content, { FAQ_1010 } from "@/components/Angel1010Content";
import Angel1212Content, { FAQ_1212 } from "@/components/Angel1212Content";
import Angel1234Content, { FAQ_1234 } from "@/components/Angel1234Content";

// Numbers with a full long-form page of their own.
const LONG: Record<string, { C: () => React.ReactNode; faqs: { q: string; a: string }[]; title: string; description: string; h1: string }> = {
  "111": {
    C: Angel111Content, faqs: FAQ_111,
    title: "111 Angel Number Meaning: Love, Twin Flame, Manifestation and Seeing 1:11",
    description: "What does 111 mean? The 111 meaning in love, twin flames, manifestation, career and the Bible, how it differs from 1111, and how often 1:11 really shows up.",
    h1: "111 angel number meaning: love, twin flames, manifestation and seeing 1:11",
  },
  "222": {
    C: Angel222Content, faqs: FAQ_222,
    title: "222 Angel Number Meaning: Love, Twin Flame, Manifestation and Seeing 2:22",
    description: "What does 222 mean? The 222 meaning in love, twin flames, manifestation, career, pregnancy and the Bible, how it differs from 2222, and how often 2:22 really shows up.",
    h1: "222 angel number meaning: love, twin flames, manifestation and seeing 2:22",
  },
  "333": {
    C: Angel333Content, faqs: FAQ_333,
    title: "333 Angel Number Meaning: Love, Twin Flame, Manifestation and Seeing 3:33",
    description: "What does 333 mean? The 333 meaning in love, twin flames, the 33x3 manifestation method, career and the Bible, waking at 3:33 a.m., and how rare 3:33 really is.",
    h1: "333 angel number meaning: love, twin flames, manifestation and seeing 3:33",
  },
  "444": {
    C: Angel444Content, faqs: FAQ_444,
    title: "444 Angel Number Meaning: Love, Twin Flame, Protection and Seeing 4:44",
    description: "What does 444 mean? The 444 meaning in love, twin flames, manifestation, career and the Bible, why 4 means death in East Asia, seeing 444 after a loss, and how rare 4:44 is.",
    h1: "444 angel number meaning: love, twin flames, protection and seeing 4:44",
  },
  "555": {
    C: Angel555Content, faqs: FAQ_555,
    title: "555 Angel Number Meaning: Love, Twin Flame, Change and Seeing 5:55",
    description: "What does 555 mean? The 555 meaning in love, twin flames, the 55x5 method, career and the Bible, why 555 means hahaha in Thai and shows up in fake phone numbers, and how rare 5:55 is.",
    h1: "555 angel number meaning: love, twin flames, change and seeing 5:55",
  },
  "666": {
    C: Angel666Content, faqs: FAQ_666,
    title: "666 Meaning: Angel Number, Bible (Revelation 13:18) and Is 666 Bad?",
    description: "What does 666 mean? The angel number meaning in love, twin flames and money, what Revelation 13:18 says, the Nero and 616 theories, why 666 means awesome in Chinese, and why it is never on a clock.",
    h1: "666 meaning: angel number, Bible and is 666 really bad?",
  },
  "777": {
    C: Angel777Content, faqs: FAQ_777,
    title: "777 Angel Number Meaning: Love, Twin Flame, Bible, Money and Luck",
    description: "What does 777 mean? Love, twin flame separation and reunion, Lamech in Genesis 5:31, the slot machine jackpot myth, the 777 manifestation method, and why 777 never appears on a clock.",
    h1: "777 angel number meaning: love, twin flame, Bible and luck",
  },
  "888": {
    C: Angel888Content, faqs: FAQ_888,
    title: "888 Angel Number Meaning: Money, Love, Twin Flame, Bible and Chinese Luck",
    description: "What does 888 mean? Money and karmic reward, love and twin flames, why Jesus adds up to 888 in Greek, why 888 is triple prosperity in Chinese, and why 888 never appears on a clock.",
    h1: "888 angel number meaning: money, love, Bible and Chinese luck",
  },
  "999": {
    C: Angel999Content, faqs: FAQ_999,
    title: "999 Angel Number Meaning: Endings, Love, Twin Flame, Bible and Is It Bad?",
    description: "What does 999 mean? Completion and new chapters in love, twin flames and career, what the Bible says about 9, why 999 is not a death omen, the UK emergency number, 999 gold and why you see it on prices.",
    h1: "999 angel number meaning: endings, love, Bible and is 999 bad?",
  },
  "000": {
    C: Angel000Content, faqs: FAQ_000,
    title: "000 Angel Number Meaning: Fresh Start, Love, Twin Flame and Seeing 00:00",
    description: "What does 000 mean? A blank slate in love, twin flames and money, the spiritual meaning, how zero reached the West, Australia's Triple Zero, and when 000 shows on a clock.",
    h1: "000 angel number meaning: a fresh start, love and seeing 00:00",
  },
  "1010": {
    C: Angel1010Content, faqs: FAQ_1010,
    title: "1010 Angel Number Meaning: Love, Twin Flame and Seeing 10:10",
    description: "What does 1010 mean? New beginnings in love, twin flames and career, the tetractys, 1010 in binary, and the real reason every watch advert shows 10:10.",
    h1: "1010 angel number meaning: love, twin flame and seeing 10:10",
  },
  "1212": {
    C: Angel1212Content, faqs: FAQ_1212,
    title: "1212 Angel Number Meaning: Love, Twin Flame, Bible and Seeing 12:12",
    description: "What does 1212 mean? Steady, supported progress in love, twin flames and career, Romans 12:12, why twelve rules the zodiac and birth chart, and when you see 12:12.",
    h1: "1212 angel number meaning: love, twin flame, Bible and seeing 12:12",
  },
  "1234": {
    C: Angel1234Content, faqs: FAQ_1234,
    title: "1234 Angel Number Meaning: Love, Twin Flame and Seeing 12:34",
    description: "What does 1234 mean? Step-by-step progress in love, twin flames and career, the Pythagorean tetractys, why 1234 is the world's most common PIN, and when you see 12:34.",
    h1: "1234 angel number meaning: love, twin flame and seeing 12:34",
  },
  "1111": {
    C: Angel1111Content, faqs: FAQ_1111,
    title: "1111 Angel Number Meaning: Love, Twin Flame, 11:11 Wishes and Why You Keep Seeing It",
    description: "What does 1111 mean? The 11:11 meaning in love, twin flames, career and numerology, where the wish tradition comes from, and the real odds of seeing it on a clock.",
    h1: "1111 angel number meaning: 11:11 in love, twin flames and why you keep seeing it",
  },
};

export function generateStaticParams() {
  return ANGEL_NUMBERS.map((a) => ({ n: a.n }));
}

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const { n } = await params;
  const a = byNumber(n);
  if (!a) return {};
  const L = LONG[a.n];
  if (L) return { title: L.title, description: L.description, alternates: { canonical: `/angel-numbers/${a.n}` } };
  return {
    title: `${a.n} Angel Number Meaning: Love, Twin Flame, Career and Money`,
    description: `What does ${a.n} mean? ${a.short} Its meaning in love, twin flames, career, money and numerology, plus how often it really appears on a clock.`,
    alternates: { canonical: `/angel-numbers/${a.n}` },
  };
}

// Digit sum down to one digit (keeping 11, 22, 33), shown as the steps.
function reduce(n: string): number[] {
  let v = [...n].reduce((s, d) => s + Number(d), 0);
  const steps = [v];
  while (v > 9 && ![11, 22, 33].includes(v)) { v = [...String(v)].reduce((s, d) => s + Number(d), 0); steps.push(v); }
  return steps;
}
// The 12-hour clock times that display this number, ignoring the colon.
function clockTimes(n: string): string[] {
  const out: string[] = [];
  for (let h = 1; h <= 12; h++) for (let m = 0; m < 60; m++) { const mm = String(m).padStart(2, "0"); if (`${h}${mm}` === n) out.push(`${h}:${mm}`); }
  return out;
}
const DIGIT: Record<number, string> = { 0: "potential", 1: "new beginnings", 2: "balance and partnership", 3: "expression and growth", 4: "stability", 5: "change", 6: "home and care", 7: "insight", 8: "abundance", 9: "completion", 11: "intuition", 22: "building big things", 33: "compassion" };

export default async function AngelNumberPage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const a = byNumber(n);
  if (!a) notFound();
  const x = ANGEL_EXTRA[a.n];
  const steps = reduce(a.n), root = steps[steps.length - 1];
  const times = clockTimes(a.n);
  const pDay = (1 - Math.pow(1 - (2 * times.length) / 1440, 30)) * 100;
  const pMonth = (1 - Math.pow(1 - (2 * times.length) / 1440, 900)) * 100;
  const others = ANGEL_NUMBERS.filter((o) => o.n !== a.n);
  const L = LONG[a.n];
  const faqs = L ? L.faqs : [
    { q: `What does ${a.n} mean?`, a: `${a.title}. ${a.short} ${a.message}` },
    { q: `What does ${a.n} mean in love?`, a: a.love },
    ...(x?.faqs ?? []),
  ];
  const ld = [
    { "@context": "https://schema.org", "@type": "Article", headline: L ? L.h1 : `${a.n} angel number meaning`, datePublished: "2026-12-04", dateModified: "2026-12-19", description: L ? L.description : a.short, url: `${SITE.url}/angel-numbers/${a.n}`, author: { "@type": "Organization", name: SITE.name }, publisher: { "@type": "Organization", name: SITE.name } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
  const H2 = "font-display text-2xl sm:text-3xl";

  return (
    <div className="mx-auto max-w-3xl px-6 pt-36 pb-10">
      <JsonLd data={ld} />
      <Link href="/angel-numbers" className="text-sm text-[var(--muted)] hover:text-white">← All angel numbers</Link>
      <div className="mt-8 font-display text-8xl sm:text-9xl text-gradient">{a.n}</div>
      <h1 className="font-display mt-4 text-3xl sm:text-5xl">{L ? L.h1 : <>{a.n} angel number meaning: {a.title.toLowerCase()}</>}</h1>
      <p className="mt-5 text-lg text-[var(--muted)] leading-relaxed">{a.short}</p>

      {L ? <L.C /> : <>

      {x && <section className="mt-10">{x.meaning.map((t, i) => <p key={i} className={P}>{t}</p>)}</section>}

      <div className="mt-12 grid gap-5">
        <section className="glass p-8"><h2 className="eyebrow">In love</h2><p className="mt-3 leading-[1.8] text-[#d8d3e6]">{a.love}</p>
          {x && <><p className="mt-4 text-sm leading-[1.8] text-[#d8d3e6]"><strong>If you are single:</strong> {x.single}</p><p className="mt-2 text-sm leading-[1.8] text-[#d8d3e6]"><strong>If you are in a relationship:</strong> {x.together}</p></>}
        </section>
        {x && <section className="glass p-8"><h2 className="eyebrow">Twin flames</h2><p className="mt-3 leading-[1.8] text-[#d8d3e6]">{x.twin}</p></section>}
        <section className="glass p-8"><h2 className="eyebrow">Career and goals</h2><p className="mt-3 leading-[1.8] text-[#d8d3e6]">{a.work}</p>{x && <p className="mt-3 leading-[1.8] text-[#d8d3e6]">{x.career}</p>}</section>
        {x && <section className="glass p-8"><h2 className="eyebrow">Money</h2><p className="mt-3 leading-[1.8] text-[#d8d3e6]">{x.money}</p></section>}
        {x && <section className="glass p-8"><h2 className="eyebrow">Spiritual meaning</h2><p className="mt-3 leading-[1.8] text-[#d8d3e6]">{x.spiritual}</p></section>}
        <section className="glass p-8"><h2 className="eyebrow">The message</h2><p className="mt-3 font-display text-2xl leading-snug">{a.message}</p></section>
      </div>

      <section className="mt-12">
        <h2 className={H2}>{a.n} in numerology</h2>
        <p className={P}>
          Add the digits of {a.n} and keep going until one digit is left (or a master number, 11, 22 or 33): {[...a.n].join(" + ")} = {steps.join(", then ")}.
          {" "}So {a.n} reduces to {root}, the number of {DIGIT[root] ?? "new beginnings"}. Numerologists read the repeated digit as the main theme and the reduced number as where it is heading.
        </p>
      </section>

      <section className="mt-12">
        <h2 className={H2}>How often does {a.n} really show up?</h2>
        {times.length ? (
          <p className={P}>
            On a 12-hour clock, {a.n} appears as {times.join(" and ")}, twice a day: one minute in the morning and one in the evening, or 2 of the day&apos;s 1,440 minutes.
            {" "}If you glance at a clock at 30 random moments a day, the chance of catching it on a given day is about {pDay.toFixed(1)}%, and the chance of catching it at least once in a month is about {pMonth.toFixed(0)}%.
            {" "}So seeing it now and then is expected. Once a number feels meaningful, you also start to notice it more, which is why it can seem to follow you.
          </p>
        ) : (
          <p className={P}>
            {a.n} never appears on a standard 12-hour clock{a.n === "000" ? " (a 24-hour clock shows 00:00 once a day, at midnight)" : ", because minutes only run to 59"}. People usually notice it on receipts, prices, order numbers, phone screens and number plates.
            {" "}Repeating numbers stand out to the eye, and once one feels meaningful you start to notice it more, which is why it can seem to follow you.
          </p>
        )}
        <p className={P}>Whether you read it as a sign or a coincidence, it can still be a useful prompt to pause and check in with yourself.</p>
      </section>

      {x && (
        <section className="mt-12">
          <h2 className={H2}>What to do when you see {a.n}</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">{x.actions.map((t) => <li key={t}>{t}</li>)}</ol>
        </section>
      )}

      <section className="mt-12">
        <h2 className={H2}>{a.n} angel number FAQ</h2>
        <div className="mt-4 space-y-3">
          {faqs.map((f) => <details key={f.q} className="glass p-5"><summary className="cursor-pointer font-display text-lg">{f.q}</summary><p className="mt-2 leading-[1.8] text-[#d8d3e6]">{f.a}</p></details>)}
        </div>
      </section>

      </>}

      <section className="mt-12">
        <h2 className={H2}>Other angel numbers</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {others.map((o) => <li key={o.n}><Link href={`/angel-numbers/${o.n}`} className="inline-block rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1 text-sm hover:border-white/30">{o.n} · {o.title}</Link></li>)}
        </ul>
      </section>

      <p className="mt-8 text-xs text-[#6b6680]">Angel number meanings are traditional interpretations offered for reflection and entertainment.</p>

      <div className="glass mt-12 p-8 text-center">
        <p className="font-display text-2xl">Seeing {a.n} after a strange dream?</p>
        <Link href="/dream" className="btn btn-primary mt-6">Interpret my dream</Link>
      </div>
    </div>
  );
}
