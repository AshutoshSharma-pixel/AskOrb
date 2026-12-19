import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ZODIAC, bySlug } from "@/lib/zodiac";
import JsonLd from "@/components/JsonLd";
import { SIGN_DATA } from "@/lib/signData";
import { RISE_MINUTES } from "@/lib/chartTools";
import { SITE } from "@/lib/site";

type SD = { entryDates: [string, number][]; durMin: number; durMax: number; durMean: number; merc: Record<string, number>; ven: Record<string, number>; mercRx: number };
const ELEMENT: Record<string, string> = {
  Fire: "Fire signs (Aries, Leo, Sagittarius) are read as energetic, warm and driven by enthusiasm. They act first and inspire others.",
  Earth: "Earth signs (Taurus, Virgo, Capricorn) are read as practical, patient and grounded. They trust what is real and build things that last.",
  Air: "Air signs (Gemini, Libra, Aquarius) are read as curious, social and idea-led. They connect people and think things through.",
  Water: "Water signs (Cancer, Scorpio, Pisces) are read as emotional, intuitive and deep. They feel first and read the mood of a room.",
};
const MODE: Record<string, string> = {
  Cardinal: "Cardinal signs start each season, so they are read as initiators: they get things moving.",
  Fixed: "Fixed signs sit in the middle of each season, so they are read as steady and determined: they keep things going.",
  Mutable: "Mutable signs end each season, so they are read as adaptable: they adjust, connect and prepare for change.",
};
const FRIEND: Record<string, string> = { Fire: "Air", Air: "Fire", Earth: "Water", Water: "Earth" };
const SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
const pct = (o: Record<string, number>) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v.toFixed(0)}%`).join(", ");
const hm = (m: number) => `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")} min`;

export function generateStaticParams() {
  return ZODIAC.map((z) => ({ sign: z.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ sign: string }> }): Promise<Metadata> {
  const { sign } = await params;
  const z = bySlug(sign);
  if (!z) return {};
  return {
    title: `${z.name} Zodiac Sign (${z.dates}): Traits, Love, Career and Compatibility | AskOrb`,
    description: `${z.name} (${z.dates}): personality, love, career, compatibility and growth edges of the ${z.element.toLowerCase()} sign ruled by ${z.ruler}, plus exact cusp dates and how common ${z.name} is.`,
    alternates: { canonical: `/astrology/${z.slug}` },
  };
}

export default async function SignPage({ params }: { params: Promise<{ sign: string }> }) {
  const { sign } = await params;
  const z = bySlug(sign);
  if (!z) notFound();
  const facts = [["Dates", z.dates], ["Element", z.element], ["Modality", z.modality], ["Ruler", z.ruler]];
  const d = (SIGN_DATA as unknown as Record<string, SD>)[z.name];
  const i = SIGNS.indexOf(z.name);
  const opposite = SIGNS[(i + 6) % 12];
  const sameEl = ZODIAC.filter((o) => o.element === z.element && o.name !== z.name).map((o) => o.name);
  const friendEl = ZODIAC.filter((o) => o.element === FRIEND[z.element]).map((o) => o.name);
  const squares = [SIGNS[(i + 3) % 12], SIGNS[(i + 9) % 12]];
  const share = (100 * d.durMean) / 365.2422;
  const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
  const H2 = "font-display text-2xl sm:text-3xl";
  const faqs = [
    { q: `What are the ${z.name} dates?`, a: `Roughly ${z.dates}. The Sun entered ${z.name} on ${d.entryDates.map(([dt, p]) => `${dt} (${p}% of years)`).join(" or ")} between 1950 and 2030, in UTC. If you were born on a cusp date, your birth time decides your sign.` },
    { q: `What is ${z.name} compatible with?`, a: `Traditionally the other ${z.element.toLowerCase()} signs (${sameEl.join(" and ")}) and the ${FRIEND[z.element].toLowerCase()} signs (${friendEl.join(", ")}). Its opposite sign, ${opposite}, is a classic attraction of opposites. Real compatibility depends on the whole chart.` },
    { q: `What planet rules ${z.name}?`, a: `${z.ruler}. The ruling planet's sign and house in your chart add detail to how ${z.name} plays out for you.` },
    { q: `How common is ${z.name}?`, a: `The Sun spends about ${d.durMean.toFixed(1)} days in ${z.name}, so about ${share.toFixed(1)}% of the year, before seasonal differences in birth rates.` },
  ];
  const ld = [
    { "@context": "https://schema.org", "@type": "Article", headline: `${z.name} zodiac sign`, url: `${SITE.url}/astrology/${z.slug}`, author: { "@type": "Organization", name: SITE.name }, publisher: { "@type": "Organization", name: SITE.name } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];

  return (
    <div className="mx-auto max-w-3xl px-6 pt-36 pb-10">
      <JsonLd data={ld} />
      <Link href="/astrology" className="text-sm text-[var(--muted)] hover:text-white">← Western astrology</Link>
      <div className="mt-8 text-7xl text-[var(--gold)]">{z.glyph}</div>
      <h1 className="font-display mt-4 text-5xl sm:text-7xl text-gradient">{z.name}</h1>
      <div className="mt-5 flex gap-2 flex-wrap">
        {z.keywords.map((k) => <span key={k} className="rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1 text-xs tracking-wide text-[var(--violet-soft)]">{k}</span>)}
      </div>
      <p className="mt-8 text-lg leading-[1.8] text-[#d8d3e6]">{z.overview}</p>
      <div className="glass mt-10 grid grid-cols-2 gap-px overflow-hidden bg-[var(--line)] sm:grid-cols-4">
        {facts.map(([k, v]) => (
          <div key={k} className="bg-[var(--bg)] p-5"><div className="eyebrow">{k}</div><div className="mt-2 text-[15px]">{v}</div></div>
        ))}
      </div>
      <p className="mt-3 text-xs text-[#6b6680]">Tropical zodiac. Sign dates can shift by a day from year to year, so if you were born on the edge, your birth chart gives your exact Sun sign.</p>
      <div className="mt-8 grid gap-5">
        {[["In love", z.love], ["At work", z.career], ["Growth edge", z.shadow]].map(([h, t]) => (
          <section key={h} className="glass p-8"><div className="eyebrow">{h}</div><p className="mt-3 leading-[1.8] text-[#d8d3e6]">{t}</p></section>
        ))}
      </div>
      <section className="mt-12">
        <h2 className={H2}>{z.name} dates and cusp birthdays</h2>
        <p className={P}>
          Sign dates are not fixed, because the calendar and the Sun&apos;s yearly path do not line up exactly. Between 1950 and 2030 the Sun entered {z.name} on {d.entryDates.map(([dt, p]) => `${dt} (${p}% of years)`).join(", ")}, in UTC. In the Americas the local date can be a day earlier.
          {" "}It then stays in {z.name} for {d.durMean.toFixed(1)} days, so about {share.toFixed(1)}% of all birthdays fall under {z.name}. If you were born on a cusp date, enter your birth time in the <Link className="underline underline-offset-4" href="/sun-sign-calculator">Sun sign calculator</Link> to be sure.
        </p>
      </section>

      <section className="mt-12">
        <h2 className={H2}>{z.element} and {z.modality.toLowerCase()}: what makes {z.name} tick</h2>
        <p className={P}>{ELEMENT[z.element]} {MODE[z.modality]} {z.name} combines the two, and its ruler {z.ruler} adds its own colour.</p>
      </section>

      <section className="mt-12">
        <h2 className={H2}>{z.name} compatibility</h2>
        <p className={P}>
          Astrologers usually pair {z.name} most easily with the other {z.element.toLowerCase()} signs, {sameEl.join(" and ")}, and with the {FRIEND[z.element].toLowerCase()} signs, {friendEl.join(", ")}, because those elements support each other.
          {" "}Its opposite, {opposite}, is the classic attraction of opposites: different, but balancing. {squares.join(" and ")} sit at a square, which is read as friction that can push both people to grow.
          {" "}Sun signs are only a first layer; Moon, Venus and Mars matter more for love. Compare two full charts with the <Link className="underline underline-offset-4" href="/compatibility-calculator">compatibility calculator</Link>.
        </p>
      </section>

      <section className="mt-12">
        <h2 className={H2}>{z.name} in other parts of your chart</h2>
        <div className="mt-4 grid gap-3">
          {[["Sun in " + z.name, z.sun, "/sun-sign-calculator"], ["Moon in " + z.name, z.moon, "/moon-sign"], [z.name + " rising", z.rising, "/rising-sign"], ["Mercury in " + z.name, z.mercury, "/mercury-sign"], ["Venus in " + z.name, z.venus, "/venus-sign"], ["Mars in " + z.name, z.mars, "/mars-sign"]].map(([h, t, href]) => (
            <div key={h} className="glass p-5"><h3 className="font-display text-lg"><Link href={href} className="hover:underline underline-offset-4">{h}</Link></h3><p className="mt-1 text-sm leading-[1.8] text-[#d8d3e6]">{t}</p></div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className={H2}>If your Sun is in {z.name}, where are Mercury and Venus?</h2>
        <p className={P}>
          Mercury never strays far from the Sun, and Venus stays within about 47°. For people born with the Sun in {z.name} between 1950 and 2010, Mercury was in {pct(d.merc)} of the time, and retrograde on {d.mercRx.toFixed(0)}% of those days. Venus was in {pct(d.ven)}.
        </p>
      </section>

      <section className="mt-12">
        <h2 className={H2}>How long {z.name} rising lasts</h2>
        <p className={P}>
          Your rising sign changes through the day, and some signs rise faster than others. {z.name} takes about {Object.entries(RISE_MINUTES).map(([c, v]) => `${hm(v[i])} in ${c}`).join(", ")} to cross the eastern horizon, which is why {z.name} rising is {RISE_MINUTES.London[i] > 120 ? "common" : "less common"} at northern latitudes. Find yours with the <Link className="underline underline-offset-4" href="/rising-sign">rising sign calculator</Link>.
        </p>
      </section>

      <section className="mt-12">
        <h2 className={H2}>{z.name} FAQ</h2>
        <div className="mt-4 space-y-3">
          {faqs.map((f) => <details key={f.q} className="glass p-5"><summary className="cursor-pointer font-display text-lg">{f.q}</summary><p className="mt-2 leading-[1.8] text-[#d8d3e6]">{f.a}</p></details>)}
        </div>
      </section>

      <section className="mt-12">
        <h2 className={H2}>Other zodiac signs</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {ZODIAC.filter((o) => o.slug !== z.slug).map((o) => <li key={o.slug}><Link href={`/astrology/${o.slug}`} className="inline-block rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1 text-sm hover:border-white/30"><span aria-hidden>{o.glyph}</span> {o.name}</Link></li>)}
        </ul>
      </section>

      <div className="glass mt-12 p-8 text-center">
        <p className="font-display text-2xl">Your Sun is only one part of the story.</p>
        <p className="mt-2 text-[var(--muted)]">Find your Moon, rising sign and planets with a free birth chart.</p>
        <Link href="/birth-chart" className="btn btn-primary mt-6">Calculate my chart</Link>
        <p className="mt-4 text-sm text-[var(--muted)]">Or find just one: <Link className="underline underline-offset-4" href="/big-3">Big 3</Link> · <Link className="underline underline-offset-4" href="/moon-sign">Moon sign</Link> · <Link className="underline underline-offset-4" href="/rising-sign">Rising sign</Link></p>
      </div>
    </div>
  );
}
