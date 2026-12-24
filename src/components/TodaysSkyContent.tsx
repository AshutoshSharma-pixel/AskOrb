import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// body, fastest daily motion, average time per sign, range
const SPEED: [string, string, string, string][] = [
  ["Moon", "15.4°", "2.3 days", "47 to 62 hours"],
  ["Sun", "1.0°", "30 days", "29 to 32 days"],
  ["Mercury", "2.2°", "30 days", "12 to 70 days"],
  ["Venus", "1.3°", "30 days", "22 to 126 days"],
  ["Mars", "0.8°", "57 days", "38 to 236 days"],
  ["Jupiter", "0.2°", "12 months", "7 to 13 months"],
  ["Saturn", "0.1°", "2.5 years", "2.1 to 3.0 years"],
  ["Uranus", "Under 0.1°", "7 years", "6.3 to 7.8 years"],
  ["Neptune", "Under 0.1°", "13.6 years", "13.3 to 14.0 years"],
  ["Pluto", "Under 0.1°", "21 years", "11.5 to 31.5 years"],
];

const CHANGES: [string, string][] = [
  ["Sun", "Aquarius 20 Jan, Pisces 18 Feb, Aries 20 Mar, Taurus 20 Apr, Gemini 21 May, Cancer 21 Jun, Leo 23 Jul, Virgo 23 Aug, Libra 23 Sep, Scorpio 23 Oct, Sagittarius 22 Nov, Capricorn 22 Dec"],
  ["Mercury", "Aquarius 13 Jan, Pisces 1 Feb, back to Aquarius 18 Feb, Pisces 18 Mar, Aries 8 Apr, Taurus 24 Apr, Gemini 9 May, Cancer 28 May, back to Gemini 26 Jun, Cancer 12 Jul, Leo 2 Aug, Virgo 17 Aug, Libra 3 Sep, Scorpio 27 Sep, back to Libra 16 Oct, Scorpio 10 Nov, Sagittarius 29 Nov, Capricorn 18 Dec"],
  ["Venus", "Sagittarius 7 Jan, Capricorn 3 Feb, Aquarius 1 Mar, Pisces 26 Mar, Aries 20 Apr, Taurus 14 May, Gemini 8 Jun, Cancer 3 Jul, Leo 27 Jul, Virgo 20 Aug, Libra 14 Sep, Scorpio 8 Oct, Sagittarius 1 Nov, Capricorn 25 Nov, Aquarius 19 Dec"],
  ["Mars", "Back to Leo 21 Feb, Virgo 14 May, Libra 15 Jul, Scorpio 2 Sep, Sagittarius 15 Oct, Capricorn 25 Nov"],
  ["Jupiter", "Virgo 26 Jul"],
  ["Chiron", "Taurus 14 Apr"],
  ["Saturn, Uranus, Neptune, Pluto", "No sign change in 2027"],
];

const SLOW: [string, string, string, string][] = [
  ["Jupiter", "Leo", "30 June 2026", "26 July 2027, into Virgo"],
  ["Saturn", "Aries", "14 February 2026", "13 April 2028, into Taurus"],
  ["Uranus", "Gemini", "26 April 2026", "3 August 2032, into Cancer (for good in May 2033)"],
  ["Neptune", "Aries", "26 January 2026", "22 May 2038, into Taurus (for good in March 2039)"],
  ["Pluto", "Aquarius", "19 November 2024", "9 March 2043, into Pisces (for good in January 2044)"],
];

const BIG: [string, string, string][] = [
  ["Uranus sextile Neptune", "15 Jan and 6 Jun", "New ideas meet ideals. Useful for creative and technical projects"],
  ["Jupiter trine Saturn", "3 Apr and 11 Jul", "Growth with structure. The steadiest support of the year for long plans"],
  ["Uranus trine Pluto", "15 Jun", "Deep change that finds a workable route"],
  ["Neptune sextile Pluto", "28 Jun and 16 Oct", "A slow background theme shared by a whole generation"],
  ["Jupiter square Uranus", "10 Sep", "Restlessness and sudden opportunities. Check the small print"],
];

const SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
const house = (sign: string, rising: number) => ((SIGNS.indexOf(sign) - rising + 12) % 12) + 1;

const LOOKUP: [string, string, string, string][] = [
  ["Sun", "Capricorn", "Sagittarius", "No"], ["Moon", "Cancer", "Gemini", "No"], ["Mercury", "Sagittarius", "Sagittarius", "Yes"], ["Venus", "Scorpio", "Libra", "No"], ["Mars", "Virgo", "Leo", "No"],
  ["Jupiter", "Leo", "Leo", "Yes"], ["Saturn", "Aries", "Cetus, the sea monster", "No"], ["Uranus", "Gemini", "Taurus", "No"], ["Neptune", "Aries", "Pisces", "No"], ["Pluto", "Aquarius", "Capricornus", "No"],
];

export default function TodaysSkyContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["read-it", "How to read the sky"], ["speed", "How fast planets move"], ["backdrop", "The slow planets"], ["changes-2027", "Sign changes in 2027"], ["aspects", "Aspects today"], ["big-2027", "Biggest aspects of 2027"], ["moon", "The Moon today"],
          ["your-chart", "What it means for you"], ["houses", "Houses by rising sign"], ["night-sky", "Signs and real stars"], ["routine", "A two-minute routine"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="read-it">
        <h2 className={H2}>How to read today&apos;s sky in Western astrology</h2>
        <p className={P}>
          The tables above show where the Sun, Moon and planets are at this moment in the tropical zodiac, the one used in Western astrology. Everyone on Earth shares these positions. Read them in this order and you will have the shape of the day in under a minute:
        </p>
        <ol className={OL}>
          <li><strong>Moon sign and phase.</strong> The mood of the day, and whether things are building or winding down.</li>
          <li><strong>Closest aspect.</strong> The first line of the aspects table is the strongest conversation in the sky.</li>
          <li><strong>Building or fading.</strong> A building aspect has yet to peak. A fading one has already done its work.</li>
          <li><strong>Retrogrades.</strong> These planets are in review. The <Link href="/retrograde-calendar" className={A}>retrograde calendar</Link> has the dates.</li>
          <li><strong>Next sign change.</strong> A planet in the last degrees of a sign is about to change its tone.</li>
        </ol>
        <p className={P}>
          Positions are written in degrees and minutes. Each sign has 30 degrees, and each degree has 60 minutes, so 14°30′ Leo is almost exactly the middle of Leo.
        </p>
      </section>

      <section id="speed">
        <h2 className={H2}>How long does each planet stay in a sign?</h2>
        <p className={P}>
          Speed tells you what deserves attention. A fast planet describes a day or a week, while a slow one describes a chapter of life. Most guides give one round number per planet. We measured every pass through every sign, and the range matters more than the average:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Body</th><th className={TH}>Fastest daily motion</th><th className={TH}>Average time in a sign</th><th className={TH}>Shortest to longest</th></tr></thead>
            <tbody>{SPEED.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Mercury, Venus and Mars vary so much because of retrogrades. When one turns back inside a sign, its visit can last several times longer than usual. Pluto varies for a different reason: its orbit is stretched, so it crosses Scorpio in under 12 years but needs more than 31 for Taurus.
        </p>
      </section>

      <section id="backdrop">
        <h2 className={H2}>Where the slow planets are, and until when</h2>
        <p className={P}>The five outer planets set the background for everything else on this page. They will stay put for some time:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Planet</th><th className={TH}>Sign</th><th className={TH}>Since</th><th className={TH}>Leaves on</th></tr></thead>
            <tbody>{SLOW.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          This line-up is a one-off. We searched every year from 1805 to 2389, and these five signs appear together only once: between 30 June 2026 and 26 July 2027. It is also a very fiery and airy mix, with three of the five in fire signs, two in air signs and none in earth or water. Astrologers read that as a time that favours ideas, speed and new starts, and needs a deliberate effort to stay practical and rested.
        </p>
      </section>

      <section id="changes-2027">
        <h2 className={H2}>Every planet sign change in 2027</h2>
        <p className={P}>
          When a planet enters a new sign, astrologers call it an ingress. There are 52 in 2027, not counting the Moon, which adds 160 more. Dates are in UTC and can fall a day earlier in the Americas.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Planet</th><th className={TH}>Enters</th></tr></thead>
            <tbody>{CHANGES.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top"><td className={TD}>{r[0]}</td><td className={TD}>{r[1]}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          The change to watch is <strong>Jupiter entering Virgo on 26 July 2027</strong>, at 04:49 UTC. That is still the evening of 25 July in Los Angeles. If your natal Jupiter is in Virgo, it opens the year of your <Link href="/jupiter-return-calculator" className={A}>Jupiter return</Link>.
        </p>
      </section>

      <section id="aspects">
        <h2 className={H2}>Aspects today: how planets talk to each other</h2>
        <p className={P}>
          An aspect is a meaningful angle between two planets. The live table lists the five major ones: conjunction (0°), sextile (60°), square (90°), trine (120°) and opposition (180°). The orb is how far the angle is from exact, and smaller is stronger.
        </p>
        <h3 className={H3}>How busy is a normal day?</h3>
        <p className={P}>We counted the exact aspects between the Sun and planets for a hundred years, from 1950 to 2049, to give you something to compare today with:</p>
        <ul className={UL}>
          <li>There are about <strong>187 a year</strong>, or one every two days. The year 2027 has 188.</li>
          <li><strong>Six days in ten have none at all.</strong> A quiet sky is the normal state.</li>
          <li>The Moon adds <strong>two or three a day</strong>, each lasting about 11 hours within a 3° orb.</li>
          <li>On average, about <strong>five</strong> planet aspects are within 3° at any moment, so one line in the table is not an omen.</li>
          <li>The busiest day of 2027 is <strong>1 August</strong>, with four exact aspects. The quietest stretch runs from <strong>20 February to 2 March</strong>, ten days without one.</li>
        </ul>
      </section>

      <section id="big-2027">
        <h2 className={H2}>The biggest aspects of 2027</h2>
        <p className={P}>Aspects between two slow planets are rare and last for weeks. They describe the tone of a season instead of a day. These are all the exact ones in 2027 among Jupiter, Saturn, Uranus, Neptune and Pluto:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Aspect</th><th className={TH}>Exact (UTC)</th><th className={TH}>How it is read</th></tr></thead>
            <tbody>{BIG.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Seven of the eight dates are flowing aspects, and only one is a square. Eclipses are listed separately in the <Link href="/eclipse-calendar" className={A}>eclipse calendar</Link>.</p>
      </section>

      <section id="moon">
        <h2 className={H2}>What sign is the Moon in today?</h2>
        <p className={P}>
          The answer is at the top of this page, with the moment it changes in your own time zone. That moment matters, because the Moon changes sign on <strong>44% of calendar days</strong>. On those days, a list that gives a single Moon sign is wrong for part of the day. The element gives you the quickest reading:
        </p>
        <ul className={UL}>
          <li><strong>Fire (Aries, Leo, Sagittarius):</strong> energy and impatience. Move, start, perform.</li>
          <li><strong>Earth (Taurus, Virgo, Capricorn):</strong> practical and steady. Cook, fix, budget, finish.</li>
          <li><strong>Air (Gemini, Libra, Aquarius):</strong> social and curious. Call, write, meet, plan.</li>
          <li><strong>Water (Cancer, Scorpio, Pisces):</strong> sensitive and private. Rest, listen, be with family.</li>
        </ul>
        <p className={P}>
          For the hours before the change, see the <Link href="/void-of-course-moon" className={A}>void-of-course Moon</Link>. For dates ahead, use the <Link href="/moon-phase-calendar" className={A}>Moon phase calendar</Link>. The Moon sign you were born with is something else: find it with the <Link href="/moon-sign" className={A}>Moon sign calculator</Link>.
        </p>
      </section>

      <section id="your-chart">
        <h2 className={H2}>What does today&apos;s sky mean for you?</h2>
        <p className={P}>
          The shared sky becomes personal when you compare it with your birth chart. A planet in today&apos;s sky that touches a point in your chart is called a transit. To judge whether one matters, ask four questions:
        </p>
        <ol className={OL}>
          <li><strong>Which planet is moving?</strong> Saturn, Uranus, Neptune and Pluto count most. Moon transits pass within hours.</li>
          <li><strong>What does it touch?</strong> Your Sun, Moon, Ascendant and Midheaven are the sensitive points.</li>
          <li><strong>How close is it?</strong> Within 1° is strong, and beyond 3° is background.</li>
          <li><strong>Which house is it in?</strong> That is the area of life involved.</li>
        </ol>
        <p className={P}>The <Link href="/transit-calculator" className={A}>transit calculator</Link> does all four steps with your birth details.</p>
      </section>

      <section id="houses">
        <h2 className={H2}>Slow planets by rising sign: which house are they in?</h2>
        <p className={P}>
          You can do a useful version without any tool. Take your <Link href="/rising-sign" className={A}>rising sign</Link> as house one and count forward sign by sign. This is the whole-sign method, and the table has done the counting. The Jupiter column is valid until 26 July 2027; after that, add one house.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Rising sign</th><th className={TH}>Jupiter in Leo</th><th className={TH}>Saturn and Neptune in Aries</th><th className={TH}>Uranus in Gemini</th><th className={TH}>Pluto in Aquarius</th></tr></thead>
            <tbody>{SIGNS.map((s, i) => <tr key={s} className="border-t border-white/10"><td className={TD}>{s}</td>{["Leo", "Aries", "Gemini", "Aquarius"].map((x) => <td key={x} className={TD}>{house(x, i)}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          House meanings in brief: 1 self, 2 money, 3 communication, 4 home, 5 creativity and children, 6 work and health, 7 partnership, 8 shared resources, 9 travel and study, 10 career, 11 friends, 12 rest and retreat. So with Libra rising, Saturn and Neptune are in house 7. Relationships are where you are being asked to get serious and to see clearly.
        </p>
      </section>

      <section id="night-sky">
        <h2 className={H2}>Why the planets look different in the real night sky</h2>
        <p className={P}>
          If you go outside with a star app, it will often disagree with this page. Neither is wrong. An app shows <em>constellations</em>, which are star patterns of unequal size. Western astrology uses <em>signs</em>, twelve equal parts counted from the March equinox, so they follow the seasons. This was the sky on 24 December 2026:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Body</th><th className={TH}>Sign in astrology</th><th className={TH}>Constellation behind it</th><th className={TH}>Same?</th></tr></thead>
            <tbody>{LOOKUP.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Two out of ten was a good day. Checked over 24 years, the Sun, Mercury, Venus and Mars are in the constellation with the same name as their sign only <strong>11 to 12%</strong> of the time. The Earth&apos;s axis wobbles slowly, and the two systems have drifted almost a whole sign apart over about 2,000 years. Your sign has not changed, because it was tied to the seasons all along.
        </p>
      </section>

      <section id="routine">
        <h2 className={H2}>A two-minute daily sky routine</h2>
        <ol className={OL}>
          <li>Note the Moon sign and phase, and write one word for how you feel.</li>
          <li>Read the closest building aspect. Is it easy (trine, sextile) or tense (square, opposition)?</li>
          <li>Pick one thing that suits it. Use easy days for asking and tense days for effort.</li>
          <li>In the evening, write one line about what happened.</li>
        </ol>
        <p className={P}>After a month you will know which parts of the sky seem to matter to you, which is worth more than any general forecast. If you like finer timing, add the <Link href="/planetary-hours-calculator" className={A}>planetary hours</Link>.</p>
      </section>

      <section id="myths">
        <h2 className={H2}>Common claims about planet positions, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;Jupiter goes around the Sun in twelve to thirteen months.&quot;</strong> That is roughly its time in one sign. A full orbit takes almost 12 years.</li>
          <li><strong>&quot;Mercury spends two weeks in each sign.&quot;</strong> That is close to its fastest pass. The average is 30 days, and a retrograde can stretch it to 70.</li>
          <li><strong>&quot;Jupiter enters Virgo in late 2027.&quot;</strong> It enters on 26 July.</li>
          <li><strong>&quot;The planets are aligned today, so something will happen.&quot;</strong> Four or more of the Sun and planets share a sign on 15% of days.</li>
          <li><strong>&quot;The sky is different in every country.&quot;</strong> The signs and degrees are the same worldwide. Only the clock time and the houses change with location.</li>
        </ul>
        <p className={P}>There is no scientific evidence that planet positions influence events. Many people still find them a good prompt for reflection, and that is how we suggest using them.</p>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Positions come from the Swiss Ephemeris in the tropical zodiac, seen from the centre of the Earth. Your browser works out the current moment from positions stored every six hours, so the table stays live even if the page was saved earlier. Time per sign adds up all visits in one pass, including retrograde returns, for 1900 to 2049 for Mercury, Venus and Mars and 1805 to 2149 for Jupiter to Pluto. Aspect counts cover 1950 to 2049. The constellation check uses the official astronomical boundaries, every third day from 2015 to 2038.
        </p>
      </section>
    </div>
  );
}
