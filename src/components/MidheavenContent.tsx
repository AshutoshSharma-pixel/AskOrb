import Link from "next/link";
import { MC } from "@/lib/midheavenData";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const A = "underline underline-offset-4";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const pct = (v: number) => v.toFixed(1) + "%";
const hm = (m: number) => `${Math.floor(m / 60)} h ${String(Math.round(m % 60)).padStart(2, "0")} min`;
const SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
type CityStat = { ws: Record<string, number>; eq: Record<string, number>; arcMin: number; arcMax: number; arcMean: number; plFail: number };
const CITIES = MC.cities as unknown as Record<string, CityStat>;
const FREQ = MC.mcSign as unknown as Record<string, number>;
const MINS = MC.mins as unknown as Record<string, number>;
const SPEED = MC.degPer4min as unknown as Record<string, number>;
const TERR = MC.timeErr as unknown as Record<string, { pctChange: number; avgDeg: number }>;
const RISE = MC.riseMc as unknown as Record<string, Record<string, Record<string, number>>>;
const opts = (o: Record<string, number>) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([s, v]) => `${s} ${v.toFixed(0)}%`).join(", ");
const ws = (c: string, h: number) => CITIES[c].ws[String(h)] ?? 0;

const MEANING: [string, string, string][] = [
  ["Aries", "Known for initiative and nerve. Wants to lead, start things and move first.", "Founding, sport, emergency work, sales, anything with a clear target"],
  ["Taurus", "Known for reliability and taste. Builds slowly toward something solid and valuable.", "Finance, food, property, design, craft, beauty"],
  ["Gemini", "Known for ideas and range. Often has more than one line of work at once.", "Writing, media, teaching, marketing, trade, tech support"],
  ["Cancer", "Known for care and loyalty. Often works close to home, family or the public's needs.", "Care work, hospitality, property, history, family firms"],
  ["Leo", "Known for warmth and presence. Wants recognition for work that carries a personal stamp.", "Performance, leadership, events, children's work, brand building"],
  ["Virgo", "Known for precision and usefulness. Improves systems other people rely on.", "Health, editing, analysis, research, operations, craft"],
  ["Libra", "Known for fairness and diplomacy. Does well in roles built on partnership.", "Law, mediation, design, client work, the arts"],
  ["Scorpio", "Known for depth and nerve under pressure. Drawn to what is hidden or high-stakes.", "Research, psychology, investigation, finance, crisis work"],
  ["Sagittarius", "Known for vision and candour. Needs room to grow, travel or teach.", "Education, publishing, travel, law, coaching"],
  ["Capricorn", "Known for discipline and long-range ambition. Climbs steadily toward authority.", "Management, government, engineering, finance, building institutions"],
  ["Aquarius", "Known for originality and independence. Often works for a cause or a community.", "Technology, science, networks, reform, activism"],
  ["Pisces", "Known for imagination and empathy. Works best where the role serves something larger.", "Art, music, film, healing, charity, spiritual work"],
];
const RULER: [string, string, string][] = [
  ["Aries", "Mars", ""], ["Taurus", "Venus", ""], ["Gemini", "Mercury", ""], ["Cancer", "Moon", ""], ["Leo", "Sun", ""], ["Virgo", "Mercury", ""],
  ["Libra", "Venus", ""], ["Scorpio", "Mars", "Pluto"], ["Sagittarius", "Jupiter", ""], ["Capricorn", "Saturn", ""], ["Aquarius", "Saturn", "Uranus"], ["Pisces", "Jupiter", "Neptune"],
];
const WS_CITIES = ["Singapore", "Los Angeles", "New York", "London", "Stockholm", "Reykjavik"];

export default function MidheavenContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "What it is"], ["key-facts", "Key facts"], ["what", "What the MC is"], ["signs", "MC in each sign"], ["frequency", "How common each MC is"], ["rising", "Rising sign and MC"],
          ["tenth", "MC vs 10th house"], ["angle", "Not always 90°"], ["birth-time", "Birth time"], ["planets", "Planets on the MC"], ["ruler", "MC ruler"], ["ic", "The IC"], ["read", "How to read it"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What a Western midheaven calculator shows</h2>
        <p className={P}>
          Your Midheaven, or MC from the Latin Medium Coeli, is the degree of the zodiac that was culminating, crossing the meridian high in the southern sky, at the moment and place you were born. Astrologers read its sign as your public direction: career style, reputation and what you want to be known for. This calculator gives your MC sign and exact degree, its house in Placidus or Whole Sign, the IC opposite it, the planet that rules it and any planet sitting close to it.
        </p>
        <p className={P}>
          It uses the Swiss Ephemeris and the Western tropical zodiac. Most Midheaven pages repeat a few rules of thumb, such as &quot;the MC changes sign every two hours&quot; and &quot;the MC is your 10th house&quot;. We tested them on {MC.N.toLocaleString("en-US")} random birth moments in each of eight cities. Both rules turn out to be only roughly true, and how rough depends on your sign and birthplace.
        </p>
      </section>

      <section id="key-facts">
        <h2 className={H2}>Key facts from our data</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li>The MC stays in a sign for {hm(MINS.Aries)} (Aries, Virgo, Libra, Pisces) to {hm(MINS.Cancer)} (Gemini, Cancer, Sagittarius, Capricorn), the same at every latitude.</li>
          <li>So Cancer and Capricorn Midheavens are the most common ({pct(FREQ.Cancer)} and {pct(FREQ.Capricorn)} of births) and Virgo and Aries the rarest ({pct(FREQ.Virgo)} and {pct(FREQ.Aries)}).</li>
          <li>In Whole Sign houses the MC falls in the 10th house for {pct(ws("Singapore", 10))} of people born in Singapore but only {pct(ws("London", 10))} of people born in London.</li>
          <li>At London&apos;s latitude, everyone with Aries or Taurus rising has a Capricorn MC, and everyone with Aquarius or Pisces rising has a Sagittarius MC.</li>
          <li>A 15-minute birth-time error moves the MC about {TERR["15"].avgDeg.toFixed(1)}° and changes its sign {pct(TERR["15"].pctChange)} of the time. A one-hour error changes it half the time.</li>
          <li>About one chart in four ({pct(MC.conj5)}) has a planet within 5° of the MC.</li>
        </ul>
      </section>

      <section id="what">
        <h2 className={H2}>What the Midheaven actually is</h2>
        <p className={P}>
          Picture the local meridian, the imaginary line running from due north over your head to due south. As the Earth turns, every degree of the zodiac crosses it once a day. The degree crossing the southern half at your birth is your MC; the degree crossing the northern half, below the horizon, is the IC. Together with the Ascendant and Descendant they form the four angles of the chart.
        </p>
        <p className={P}>
          The MC is not the point directly overhead (the zenith), and it is not where the Sun is at noon. It is where the meridian cuts the ecliptic, the Sun&apos;s path. That is why the MC is often called the highest point of the chart rather than the highest point in the sky. The Sun sits on your MC only if you were born close to local noon: in our sample, the Sun was within 8° of the MC for {pct(MC.sunConj8)} of births.
        </p>
      </section>

      <section id="signs">
        <h2 className={H2}>The Midheaven in each sign</h2>
        <p className={P}>The sign describes how you go about public life and the kind of work that tends to feel like yours. Career lists are examples, not prescriptions.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>MC sign</th><th className={TH}>Public style</th><th className={TH}>Fields often linked to it</th></tr></thead>
            <tbody>{MEANING.map(([s, m, f]) => <tr key={s} className="border-t border-white/10"><td className={TD}><Link href={`/astrology/${s.toLowerCase()}`} className={A}>{s}</Link></td><td className={TD}>{m}</td><td className={TD}>{f}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          The sign is only the first layer. The house your MC ruler sits in, planets close to the MC and planets in the <Link className={A} href="/guides/10th-house-astrology">10th house</Link> all change how the sign plays out, so two people with a Leo MC can do very different work.
        </p>
      </section>

      <section id="frequency">
        <h2 className={H2}>How common is each Midheaven sign?</h2>
        <p className={P}>
          The zodiac is tilted against the equator, so signs near the solstices take longer to cross the meridian than signs near the equinoxes. The time per sign is the same everywhere on Earth, because it depends only on that tilt:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>MC sign</th><th className={TH}>Time on the MC</th><th className={TH}>Share of births</th><th className={TH}>Degrees per 4 minutes</th></tr></thead>
            <tbody>{SIGNS.map((s) => <tr key={s} className="border-t border-white/10"><td className={TD}>{s}</td><td className={TD}>{hm(MINS[s])}</td><td className={TD}>{pct(FREQ[s])}</td><td className={TD}>{SPEED[s].toFixed(2)}°</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          The pattern is the reverse of the Ascendant. Rising signs vary a lot with latitude, from a few minutes to over three hours, while the MC always takes between about 1 hour 51 minutes and 2 hours 8 minutes. See the <Link href="/rising-sign" className={A}>rising sign calculator</Link> for that side.
        </p>
      </section>

      <section id="rising">
        <h2 className={H2}>Your rising sign limits your Midheaven</h2>
        <p className={P}>
          The Ascendant and MC are linked, so your rising sign narrows your possible MC to one, two or three signs. The split depends on where you were born. Here are the MC signs we found for each rising sign:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Rising sign</th><th className={TH}>London (51°N)</th><th className={TH}>New York (41°N)</th><th className={TH}>Sydney (34°S)</th></tr></thead>
            <tbody>{SIGNS.map((s) => <tr key={s} className="border-t border-white/10"><td className={TD}>{s}</td><td className={TD}>{opts(RISE.London[s])}</td><td className={TD}>{opts(RISE["New York"][s])}</td><td className={TD}>{opts(RISE.Sydney[s])}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Some pairs are fixed. In London an Aries or Taurus rising always comes with a Capricorn MC. In New York every Aries rising has a Capricorn MC and every Pisces rising a Sagittarius MC. In Sydney the pattern flips: Virgo rising always has a Gemini MC and Libra rising a Cancer MC. If you know your rising sign but not your exact time, this table gives the likely options.
        </p>
      </section>

      <section id="tenth">
        <h2 className={H2}>Is the Midheaven always the 10th house?</h2>
        <p className={P}>
          It depends on the house system. In Placidus, Koch, Porphyry and other quadrant systems, the MC is the cusp of the 10th house by definition. In Whole Sign houses, the 10th house is simply the tenth sign counted from your rising sign, and the MC can sit in a different house. In Equal houses, each house is 30° from the Ascendant, so the MC floats too.
        </p>
        <p className={P}>Here is where the MC fell in Whole Sign houses:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Birthplace</th><th className={TH}>9th house</th><th className={TH}>10th house</th><th className={TH}>11th house</th><th className={TH}>8th or 12th</th><th className={TH}>Other</th></tr></thead>
            <tbody>{WS_CITIES.map((c) => <tr key={c} className="border-t border-white/10"><td className={TD}>{c}</td><td className={TD}>{pct(ws(c, 9))}</td><td className={TD}>{pct(ws(c, 10))}</td><td className={TD}>{pct(ws(c, 11))}</td><td className={TD}>{pct(ws(c, 8) + ws(c, 12))}</td><td className={TD}>{pct(ws(c, 1) + ws(c, 7))}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Near the equator the MC is almost always in the 10th. At London&apos;s latitude it is in the 10th for well under half of births, and in Reykjavik a few people even have it in the 1st or 7th house. Astrologers who use Whole Sign houses usually read the MC as adding career and reputation themes to whichever house it lands in. The calculator shows both systems so you can compare.
        </p>
      </section>

      <section id="angle">
        <h2 className={H2}>Your MC is not always 90° from your Ascendant</h2>
        <p className={P}>
          Chart drawings put the MC at the top and the Ascendant on the left, a right angle apart. In the real sky the distance between them along the zodiac changes through the day:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[440px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Birthplace</th><th className={TH}>Smallest gap</th><th className={TH}>Largest gap</th></tr></thead>
            <tbody>{WS_CITIES.map((c) => <tr key={c} className="border-t border-white/10"><td className={TD}>{c}</td><td className={TD}>{CITIES[c].arcMin.toFixed(0)}°</td><td className={TD}>{CITIES[c].arcMax.toFixed(0)}°</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          A wide gap stretches your 10th, 11th and 12th houses in Placidus and squeezes the 4th to 6th, or the reverse, which is why house sizes look so uneven in charts from northern Europe. Above the polar circles the gap can close completely and Placidus cannot be calculated: the Swiss Ephemeris refused it for every one of our Tromsø births, at 69.6°N. The calculator falls back to Whole Sign houses there.
        </p>
      </section>

      <section id="birth-time">
        <h2 className={H2}>How accurate does your birth time need to be?</h2>
        <p className={P}>The MC moves about one degree every four minutes. Here is what a time error does on average:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[440px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Time error</th><th className={TH}>MC moves</th><th className={TH}>Chance the MC sign changes</th></tr></thead>
            <tbody>{Object.entries(TERR).map(([k, v]) => <tr key={k} className="border-t border-white/10"><td className={TD}>{k} minutes</td><td className={TD}>{v.avgDeg.toFixed(1)}°</td><td className={TD}>{pct(v.pctChange)}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          If your MC is within a few degrees of a sign border, check your birth record before relying on the sign. Without any birth time the MC cannot be found, since every sign passes overhead each day. If you know your rising sign but not the minute, the rising sign table above narrows your MC to one, two or three signs.
        </p>
      </section>

      <section id="planets">
        <h2 className={H2}>Planets on your Midheaven</h2>
        <p className={P}>
          A planet close to the MC is one of the most visible features of a chart. In our sample, {pct(MC.conj5)} of births had at least one of the ten planets within 5° of the MC and {pct(MC.conj8)} within 8°. Astrologers read it as a theme the public sees in you first.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li><strong>Sun on the MC:</strong> visibility and a career tied to identity. Means you were born near local noon.</li>
          <li><strong>Moon on the MC:</strong> work with the public, care or anything that follows changing needs; reputation can fluctuate.</li>
          <li><strong>Venus or Jupiter on the MC:</strong> read as goodwill, charm and open doors in public life.</li>
          <li><strong>Mars on the MC:</strong> competitive drive and a reputation for action.</li>
          <li><strong>Saturn on the MC:</strong> slow, earned authority and high standards; often a late but durable rise.</li>
          <li><strong>Uranus, Neptune or Pluto on the MC:</strong> unusual paths, creative or spiritual work, or roles involving power and change.</li>
        </ul>
        <p className={P}>
          Planets in aspect to the MC from elsewhere add colour too. The <Link href="/aspect-calculator" className={A}>aspect calculator</Link> lists them with exact orbs.
        </p>
      </section>

      <section id="ruler">
        <h2 className={H2}>Your Midheaven ruler</h2>
        <p className={P}>
          The planet that rules your MC sign is your career ruler. Its sign and house show where your public direction gets its energy. A Gemini MC with Mercury in the 6th house, for example, points toward communication in daily, practical work.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[440px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>MC sign</th><th className={TH}>Traditional ruler</th><th className={TH}>Modern co-ruler</th></tr></thead>
            <tbody>{RULER.map(([s, t, mo]) => <tr key={s} className="border-t border-white/10"><td className={TD}>{s}</td><td className={TD}>{t}</td><td className={TD}>{mo || "None"}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          The same idea applied to your rising sign gives your <Link href="/chart-ruler-calculator" className={A}>chart ruler</Link>. When one planet rules both, it tends to dominate the whole chart.
        </p>
      </section>

      <section id="ic">
        <h2 className={H2}>The IC: the other end of the axis</h2>
        <p className={P}>
          The Imum Coeli, &quot;bottom of the sky&quot;, is always the exact opposite degree of the MC: an MC at 12° Leo means an IC at 12° Aquarius. In quadrant house systems it is the <Link className={A} href="/guides/4th-house-astrology">4th house</Link> cusp. Astrologers read it as roots, home, family background and private life, the base the public MC grows from. A Capricorn MC with a Cancer IC, for instance, is read as ambition built on a strong need for security at home.
        </p>
        <p className={P}>
          Because the two are a single axis, a planet on the IC also opposes the MC, and transits to one touch the other. Your <Link href="/house-calculator" className={A}>4th and 10th houses</Link> fill in the detail.
        </p>
      </section>

      <section id="read">
        <h2 className={H2}>How to read your Midheaven in five steps</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li><strong>Sign:</strong> your public style and the work that feels like yours.</li>
          <li><strong>Degree:</strong> close to a sign border, check your birth time; a planet within about 5° matters most.</li>
          <li><strong>Ruler:</strong> find the ruling planet&apos;s sign and house for where your career energy comes from.</li>
          <li><strong>House:</strong> in Whole Sign, the house holding the MC adds its own themes; in Placidus, read the 10th house planets.</li>
          <li><strong>Timing:</strong> transits and progressions to the MC mark career turning points. Check them with the <Link href="/transit-calculator" className={A}>transit calculator</Link> and <Link href="/secondary-progressions-calculator" className={A}>progressions calculator</Link>.</li>
        </ol>
        <p className={P}>
          Treat the MC as a direction, not a job title. It describes the kind of standing you are drawn to; your skills, the market and the people around you decide the rest.
        </p>
      </section>

      <section id="method">
        <h2 className={H2}>Method and sample size</h2>
        <p className={P}>
          For each of eight birthplaces we drew {MC.N.toLocaleString("en-US")} random birth moments between {MC.years} and computed the Ascendant, MC and Placidus houses with the Swiss Ephemeris in the tropical zodiac. Planet-to-MC distances and the MC sign shares pool the seven cities below the polar circle. Time on the MC uses an obliquity of 23.44° and the rate of the Earth&apos;s rotation; birth-time effects average over every MC position. Whole Sign houses count from the rising sign. These figures describe the sky and the method; they make no claim that the Midheaven predicts a career.
        </p>
      </section>
    </div>
  );
}
