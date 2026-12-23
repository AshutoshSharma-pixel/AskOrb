import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// natal North Node sign, birth windows 1958 to 2026 (true node, UTC), how many signs back your placements move
const FINDER: [string, string, string][] = [
  ["Aries", "20 Aug 1967 to 19 Apr 1969; 7 Apr 1986 to 2 Dec 1987; 27 Dec 2004 to 22 Jun 2006; 18 Jul 2023 to 11 Jan 2025", "0 or 1 (same sign or one earlier)"],
  ["Taurus", "20 Feb 1966 to 19 Aug 1967; 12 Sep 1984 to 6 Apr 1986; 15 Apr 2003 to 26 Dec 2004; 19 Jan 2022 to 17 Jul 2023", "1 or 2"],
  ["Gemini", "26 Aug 1964 to 19 Feb 1966; 17 Mar 1983 to 11 Sep 1984; 14 Oct 2001 to 14 Apr 2003; 6 May 2020 to 18 Jan 2022", "2 or 3"],
  ["Cancer", "24 Dec 1962 to 25 Aug 1964; 25 Sep 1981 to 16 Mar 1983; 10 Apr 2000 to 13 Oct 2001; 7 Nov 2018 to 5 May 2020", "3 or 4"],
  ["Leo", "11 Jun 1961 to 23 Dec 1962; 13 Jan 1980 to 24 Sep 1981; 21 Oct 1998 to 9 Apr 2000; 10 May 2017 to 6 Nov 2018", "4 or 5"],
  ["Virgo", "16 Dec 1959 to 10 Jun 1961; 6 Jul 1978 to 12 Jan 1980; 26 Jan 1997 to 20 Oct 1998; 13 Nov 2015 to 9 May 2017", "5 or 6"],
  ["Libra", "17 Jun 1958 to 15 Dec 1959; 8 Jan 1977 to 5 Jul 1978; 1 Aug 1995 to 25 Jan 1997; 19 Feb 2014 to 12 Nov 2015", "6 or 7 (often the opposite sign)"],
  ["Scorpio", "5 Oct 1956 to 16 Jun 1958; 11 Jul 1975 to 7 Jan 1977; 2 Feb 1994 to 31 Jul 1995; 31 Aug 2012 to 18 Feb 2014", "7 or 8 (5 or 4 forward)"],
  ["Sagittarius", "3 Apr 1955 to 4 Oct 1956; 28 Oct 1973 to 10 Jul 1975; 2 Aug 1992 to 1 Feb 1994; 4 Mar 2011 to 30 Aug 2012", "8 or 9 (4 or 3 forward)"],
  ["Capricorn", "10 Oct 1953 to 2 Apr 1955; 28 Apr 1972 to 27 Oct 1973; 19 Nov 1990 to 1 Aug 1992; 22 Aug 2009 to 3 Mar 2011", "9 or 10 (3 or 2 forward)"],
  ["Aquarius", "29 Mar 1952 to 9 Oct 1953; 3 Nov 1970 to 27 Apr 1972; 23 May 1989 to 18 Nov 1990; 19 Dec 2007 to 21 Aug 2009", "10 or 11 (2 or 1 forward)"],
  ["Pisces", "20 Apr 1969 to 2 Nov 1970; 3 Dec 1987 to 22 May 1989; 23 Jun 2006 to 18 Dec 2007; 12 Jan 2025 to 27 Jul 2026", "11 or 12 (1 forward or same sign)"],
];

// worked example: planet, tropical position, draconic position
const EXAMPLE: [string, string, string][] = [
  ["Sun", "25° Aries", "11° Gemini"],
  ["Moon", "23° Sagittarius", "10° Aquarius"],
  ["Mercury", "14° Taurus", "1° Cancer"],
  ["Venus", "9° Pisces", "26° Aries"],
  ["Mars", "25° Aquarius", "12° Aries"],
  ["Jupiter", "4° Cancer", "21° Leo"],
  ["Saturn", "25° Capricorn", "11° Pisces"],
];

const SIGNS: [string, string][] = [
  ["Aries", "Initiative and courage. A core drive to start things and act on your own authority."],
  ["Taurus", "Steadiness and the senses. A need to build something real, slowly, that lasts."],
  ["Gemini", "Curiosity and exchange. A core self that learns by talking, writing and connecting ideas."],
  ["Cancer", "Belonging and care. A deep need to protect, nourish and create a sense of home."],
  ["Leo", "Expression and warmth. A drive to create, to be seen and to lead from the heart."],
  ["Virgo", "Craft and service. A need to improve, refine and be genuinely useful."],
  ["Libra", "Balance and relationship. A core self that comes alive through partnership and fairness."],
  ["Scorpio", "Depth and transformation. A drive toward intensity, truth and emotional honesty."],
  ["Sagittarius", "Meaning and freedom. A need to explore, believe in something and widen the view."],
  ["Capricorn", "Purpose and structure. A drive to master something and take responsibility."],
  ["Aquarius", "Independence and vision. A core self that thinks differently and works for the group."],
  ["Pisces", "Imagination and compassion. A need to dissolve boundaries, create and connect spiritually."],
];

export default function DraconicContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["calculate", "How it is calculated"], ["example", "Worked example"], ["finder", "Shift by birth date"], ["stays", "What changes and what stays"], ["true-mean", "True vs mean node"],
          ["read", "How to read it"], ["signs", "Draconic signs"], ["synastry", "Draconic synastry"], ["history", "History"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What is a draconic chart? The short answer</h2>
        <p className={P}>
          A draconic chart is your birth chart turned so that your North Node sits at 0° Aries. Every planet and angle moves back by exactly the same number of degrees as the North Node, so the whole chart is measured from the Node instead of from the spring equinox. Enter your birth details above and this calculator shows your draconic Sun, Moon, Rising sign and every planet next to your normal Western tropical placements.
        </p>
        <p className={P}>
          Astrologers who use the technique read the draconic chart as a deeper layer under the birth chart, often called the soul chart: what you are reaching toward, beneath the personality that the tropical chart describes. We calculated draconic charts for 3,000 random births from 1930 to 2009 to see how they actually behave:
        </p>
        <ul className={UL}>
          <li>Only <strong>9.8%</strong> of people have their draconic Sun in the same sign as their normal Sun. The other 90% get a different draconic Sun, spread almost evenly across all twelve signs.</li>
          <li><strong>82.9%</strong> of people have no planet at all in the same sign in both charts.</li>
          <li>Switching between the true and mean node changes the draconic Sun sign for <strong>3.0%</strong> of people, and changes at least one planet&apos;s sign for <strong>27.7%</strong>.</li>
          <li>In <strong>11.9%</strong> of charts the draconic Sun lands within 2° of a natal planet, one of the contacts astrologers look for most.</li>
          <li>Everyone born in the same window of about 18 months shares nearly the same shift, so you can estimate your draconic signs from the birth date table below.</li>
        </ul>
      </section>

      <section id="calculate">
        <h2 className={H2}>How the draconic chart is calculated</h2>
        <p className={P}>
          The maths is one subtraction. Every position in a chart can be written as a longitude from 0° to 360°, starting at 0° Aries: Taurus begins at 30°, Gemini at 60° and so on to Pisces at 330°. To build the draconic chart:
        </p>
        <ol className={OL}>
          <li>Find your North Node&apos;s longitude. A North Node at 13° Aquarius is 300 + 13 = 313°.</li>
          <li>Subtract that number from every planet, the Ascendant and the Midheaven.</li>
          <li>If the result is negative, add 360. Then turn it back into a sign and degree.</li>
        </ol>
        <p className={P}>
          That is all. The North Node itself always lands at exactly 0° Aries and the South Node at 0° Libra. There is a quick way to check any calculator: subtract your North Node from your Sun and the answer should match the draconic Sun it shows. A tool that turns the chart around the Sun or the Ascendant instead of the Node is not making a draconic chart.
        </p>
        <h3 className={H3}>The two-number rule</h3>
        <p className={P}>
          Because every planet moves by the same amount, there is a simple rule. Write your North Node as a sign and a degree. Each planet moves back by the number of signs from Aries to your Node sign. Planets at a lower degree than the Node&apos;s degree move back one sign more. So with the Node at 13° Aquarius, which is ten signs on from Aries, a planet at 25° of any sign moves back ten signs, and a planet at 9° moves back eleven. The degree also changes: subtract the Node&apos;s degree, adding 30 if the answer is negative.
        </p>
      </section>

      <section id="example">
        <h2 className={H2}>A worked example</h2>
        <p className={P}>
          Here is a real chart for a birth on 15 April 1990 at noon UTC. The true North Node was at 13°19&apos; Aquarius, so every planet moves back 313.3°, which is the same as moving forward 46.7°.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Planet</th><th className={TH}>Tropical (normal chart)</th><th className={TH}>Draconic</th></tr></thead>
            <tbody>{EXAMPLE.map(([p, t, d]) => <tr key={p} className="border-t border-white/10"><td className={TD}>{p}</td><td className={TD}>{t}</td><td className={TD}>{d}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          The Aries Sun becomes a Gemini Sun and the Sagittarius Moon becomes an Aquarius Moon. Venus at 9° Pisces sits below the Node&apos;s 13°, so it moves one sign further than the others and lands in Aries. Notice that the planets keep exactly the same distances from each other: Sun and Saturn are 90° apart in both columns.
        </p>
      </section>

      <section id="finder">
        <h2 className={H2}>Your draconic shift by birth date</h2>
        <p className={P}>
          Your North Node spends about 18 months in each sign, moving backwards through the zodiac. So everyone born in the same window shares a Node sign, and with it nearly the same draconic shift. Find your birth date below to see how many signs back your placements move. The exact answer depends on the Node&apos;s degree, which the calculator gives you.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>North Node sign</th><th className={TH}>Born between (1958 to 2026)</th><th className={TH}>Signs your planets move back</th></tr></thead>
            <tbody>{FINDER.map(([s, w, sh]) => <tr key={s} className="border-t border-white/10 align-top"><td className={TD}>{s}</td><td className={TD}>{w}</td><td className={TD}>{sh}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Two windows stand out. People born with the North Node in Aries have a draconic chart very close to their normal one, because the Node already sits near 0° Aries. People born with the Node in Libra get many placements in the opposite sign, so a Leo Sun often becomes a draconic Aquarius Sun. Dates are in UTC; if you were born within a day or two of a change, use the calculator.
        </p>
      </section>

      <section id="stays">
        <h2 className={H2}>What changes and what stays the same</h2>
        <p className={P}>
          The draconic chart only changes which sign each point is in. Everything that depends on the distance between points stays the same:
        </p>
        <ul className={UL}>
          <li><strong>Aspects do not change.</strong> A square in your birth chart is a square in the draconic chart, with the same orb.</li>
          <li><strong>House placements do not change</strong> if the house cusps are moved by the same amount, which is the usual method and the one used here. A planet in your 10th house stays in your 10th house; only the signs on the cusps change.</li>
          <li><strong>Signs, elements and modes do change.</strong> This is where the new information comes from: a fire Sun can become a water Sun, a fixed Moon can become cardinal.</li>
          <li><strong>The Node sits at 0° Aries</strong> and the South Node at 0° Libra, on every draconic chart.</li>
        </ul>
        <p className={P}>
          Some astrologers prefer different house methods, such as equal houses starting from the Node, but rotating the natal cusps is the most common. Because the houses stay put, the new meaning is all in the signs, and in how the draconic chart sits on top of the normal one.
        </p>
      </section>

      <section id="true-mean">
        <h2 className={H2}>True node or mean node?</h2>
        <p className={P}>
          The whole draconic chart hangs on the North Node, so the node setting matters. The <strong>true node</strong> follows the real, slightly wobbly position; the <strong>mean node</strong> is a smoothed average. They are usually about a degree apart and occasionally close to two. This calculator uses the true node, the default in most modern Western software. Some other calculators use the mean node, which is the most common reason two tools disagree.
        </p>
        <p className={P}>In our 3,000 charts, switching from the true to the mean node:</p>
        <ul className={UL}>
          <li>changed the draconic Sun sign for <strong>3.0%</strong> of people and the draconic Moon sign for <strong>3.1%</strong>;</li>
          <li>changed the sign of at least one of the ten planets for <strong>27.7%</strong>, about one person in four;</li>
          <li>changed 0.34 placements per chart on average.</li>
        </ul>
        <p className={P}>
          If a planet sits at the very start or end of a draconic sign, it is worth checking both. You can see your natal node in both versions in the <Link href="/north-node-calculator" className={A}>North Node calculator</Link>.
        </p>
      </section>

      <section id="read">
        <h2 className={H2}>How to read your draconic chart</h2>
        <p className={P}>
          The draconic chart is not usually read on its own. Its meaning comes from comparing it with your normal birth chart. Astrologers who work with it tend to follow these steps:
        </p>
        <ol className={OL}>
          <li><strong>Start with the big three.</strong> Compare your draconic Sun, Moon and Ascendant with your tropical ones. The draconic Sun is read as your core drive, the draconic Moon as your deepest emotional needs, and the draconic Ascendant as your instinctive way of meeting the world.</li>
          <li><strong>Look for repeats.</strong> A sign that appears in both charts, or a planet that stays in the same sign, is read as a theme that runs through every layer of you.</li>
          <li><strong>Overlay the two charts.</strong> Place the draconic planets around your natal chart and look for conjunctions within about 2°. A draconic Sun on your natal Venus, for example, is read as love and beauty being central to your core purpose.</li>
          <li><strong>Notice the elements.</strong> If your birth chart is mostly earth and your draconic chart is mostly fire, astrologers read that as a practical surface over a restless, inspired core. Our <Link href="/element-balance-calculator" className={A}>element balance calculator</Link> counts your tropical elements.</li>
          <li><strong>Keep the houses in mind.</strong> Since the houses stay the same, the house of a planet tells you where in life the draconic sign plays out.</li>
        </ol>
        <p className={P}>
          A useful way to think about it: the tropical chart describes how you show up in this life, and the draconic chart describes the motivation underneath. When the two agree, people often describe feeling in tune with themselves. When they differ, the contrast can explain a pull you feel but don&apos;t always show.
        </p>
      </section>

      <section id="signs">
        <h2 className={H2}>Draconic signs in brief</h2>
        <p className={P}>
          A draconic placement keeps the planet&apos;s usual meaning and colours it with the draconic sign. Here is the core theme of each sign as it is read in a draconic chart, which applies to your draconic Sun, Moon, Rising or any other planet:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Draconic sign</th><th className={TH}>Core theme</th></tr></thead>
            <tbody>{SIGNS.map(([s, t]) => <tr key={s} className="border-t border-white/10"><td className={TD}>{s}</td><td className={TD}>{t}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="synastry">
        <h2 className={H2}>Draconic charts in relationships</h2>
        <p className={P}>
          Draconic synastry compares two people through their draconic charts. There are three ways to lay the charts over each other: your draconic chart against their draconic chart, your draconic chart against their normal chart, and the reverse. Contacts between a draconic planet and the other person&apos;s natal Sun, Moon, Venus, Ascendant or nodes are the ones astrologers watch most closely, and they are often linked to the feeling of having known someone for a long time.
        </p>
        <p className={P}>
          Keep the orbs tight, about 2° or less, because draconic positions are shifted by large amounts and loose contacts are easy to find by chance. In our sample, about one chart in eight already has its own draconic Sun within 2° of one of its own planets, so a single contact between two people is common. Treat draconic contacts as extra colour on top of normal <Link href="/compatibility-calculator" className={A}>synastry</Link> and the <Link href="/composite-chart-calculator" className={A}>composite chart</Link>, not as proof of a soulmate.
        </p>
      </section>

      <section id="history">
        <h2 className={H2}>Where draconic astrology comes from</h2>
        <p className={P}>
          The lunar nodes have been called the Dragon&apos;s Head and the Dragon&apos;s Tail for many centuries, which is where the word draconic comes from: the Latin <em>draco</em> means dragon. The idea of measuring the whole chart from the Node, however, is modern. It was proposed in the twentieth century, popularised in Britain from the late 1970s, and developed into a full system by the astrologer Pamela Crane, whose book on draconic astrology appeared in 1987. More recent writers have built on her work.
        </p>
        <p className={P}>
          Claims that the draconic zodiac is thousands of years old usually mix it up with the ancient tracking of eclipses, which did depend on the nodes. That history is real, but the draconic chart as it is used today is a twentieth-century technique.
        </p>
      </section>

      <section id="myths">
        <h2 className={H2}>Draconic chart myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;Your draconic Sun is usually your normal sign.&quot;</strong> Only 9.8% of people in our sample had the same Sun sign in both charts.</li>
          <li><strong>&quot;The draconic chart changes your aspects.&quot;</strong> It cannot. Every planet moves by the same amount, so all angles between planets are identical.</li>
          <li><strong>&quot;Draconic is a different zodiac based on the stars.&quot;</strong> It is not based on the stars. It is your tropical chart measured from a different starting point, the North Node.</li>
          <li><strong>&quot;All calculators give the same draconic chart.&quot;</strong> Not always: the true and mean node change at least one planet&apos;s sign for about a quarter of people.</li>
          <li><strong>&quot;The North Node moves forward through the zodiac.&quot;</strong> It moves backwards, about 19° a year, which is why the birth windows in the table above run from Pisces back through Aquarius and Capricorn.</li>
          <li><strong>&quot;It predicts the future.&quot;</strong> The draconic chart is a description of the birth moment from another angle. Prediction techniques use transits and progressions; the <Link href="/transit-calculator" className={A}>transit calculator</Link> shows those.</li>
          <li><strong>&quot;It proves a past life.&quot;</strong> Some astrologers read it in those terms, but that is a matter of belief, not something the calculation shows. It is best used as a mirror for reflection.</li>
        </ul>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Planet and North Node positions come from the Swiss Ephemeris in the tropical zodiac, the same engine that powers this calculator and the free <Link href="/birth-chart" className={A}>birth chart</Link>. Each draconic position is the planet&apos;s longitude minus the true North Node&apos;s longitude, wrapped to 0° to 360°. We ran this for 3,000 random birth moments between 1930 and 2009, checking the Sun, Moon and eight other planets. For the true and mean comparison we recomputed each chart with the mean node from its standard formula. The birth date windows are the days the true North Node entered and left each sign, in UTC, with one-day flickers at sign changes merged. The worked example is a noon UTC chart for 15 April 1990. Interpretations are traditional and offered for reflection and entertainment.
        </p>
      </section>
    </div>
  );
}
