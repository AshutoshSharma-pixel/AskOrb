import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// worked midpoint examples: person A, person B, composite
const EXAMPLES: [string, string, string, string][] = [
  ["10° Aries", "10° Gemini", "10° Taurus", "60° apart: the midpoint sits 30° from each"],
  ["20° Leo", "4° Libra", "12° Virgo", "44° apart, straddling a sign"],
  ["28° Pisces", "6° Aries", "2° Aries", "Across the 0° Aries point: the short way round"],
  ["5° Capricorn", "1° Cancer", "3° Aries or 3° Libra", "Almost opposite: the two midpoints are equally far"],
];

const SUN_SIGNS: [string, string][] = [
  ["Aries", "A bold, active partnership that thrives on new starts, shared adventures and honesty."],
  ["Taurus", "A steady, sensual bond built on loyalty, comfort and building something lasting."],
  ["Gemini", "A talkative, curious pairing that runs on ideas, humour and variety."],
  ["Cancer", "A protective, family-minded bond centred on home, care and emotional safety."],
  ["Leo", "A warm, expressive relationship that loves to celebrate, create and be seen together."],
  ["Virgo", "A practical, devoted partnership that shows love through help, routines and improvement."],
  ["Libra", "A relationship about partnership itself: fairness, beauty and finding balance together."],
  ["Scorpio", "An intense, private bond of deep trust, loyalty and transformation."],
  ["Sagittarius", "A freedom-loving partnership of travel, learning, shared beliefs and optimism."],
  ["Capricorn", "A serious, goal-driven bond that builds a shared future step by step."],
  ["Aquarius", "An unconventional, friendship-based relationship with room for independence."],
  ["Pisces", "A compassionate, romantic bond with strong intuition and a spiritual or creative side."],
];

const HOUSES: [string, string][] = [
  ["1st", "The relationship is highly visible and central to both people's identity."],
  ["2nd", "Shared values, money and building security together."],
  ["3rd", "Talking, learning, siblings, neighbours and everyday contact."],
  ["4th", "Home, family and roots: a relationship that wants to put down roots."],
  ["5th", "Romance, fun, creativity and children."],
  ["6th", "Daily life, work together, health and mutual support."],
  ["7th", "Partnership and commitment: the relationship is about being a pair."],
  ["8th", "Intimacy, shared resources, trust and deep change."],
  ["9th", "Travel, study, beliefs and growing each other's horizons."],
  ["10th", "Public role, shared ambitions and the couple's reputation."],
  ["11th", "Friendship, community, shared hopes and causes."],
  ["12th", "A private, quiet or spiritual bond, sometimes kept out of view."],
];

export default function CompositeContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["calculate", "How it is calculated"], ["mercury-venus", "The Mercury and Venus fix"], ["vs", "Composite vs synastry vs Davison"], ["sun", "Composite Sun"], ["moon-rising", "Moon and Rising"],
          ["houses", "Houses"], ["aspects", "Aspects to watch"], ["birth-time", "Birth times"], ["read", "How to read it"], ["history", "History"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What is a composite chart? The short answer</h2>
        <p className={P}>
          A composite chart is one chart made from two. For every planet, it takes the point exactly halfway between where that planet sat in each person&apos;s birth chart, so the two Suns give a composite Sun, the two Moons a composite Moon, and so on. The result belongs to neither person: astrologers read it as the chart of the relationship itself. Enter both sets of birth details above to see your composite Sun, Moon and Rising sign in the Western tropical zodiac, alongside the synastry links between you.
        </p>
        <p className={P}>
          We ran the calculator on 2,000 random couples born between 1960 and 2005 to show how composite charts behave in practice:
        </p>
        <ul className={UL}>
          <li>For <strong>75.7%</strong> of couples the composite Sun is in a sign <strong>neither partner</strong> has as their Sun sign. The relationship really does get its own sign. The same goes for the composite Moon in <strong>75.3%</strong> of couples.</li>
          <li>For <strong>13.3%</strong> of couples, a plain midpoint puts composite Mercury or Venus on the far side of the chart from the composite Sun, which can never happen in a real sky. This calculator corrects that automatically.</li>
          <li>In <strong>16.4%</strong> of couples the two Suns are more than 150° apart, close to opposite, which makes the composite Sun very sensitive to small changes.</li>
          <li>An hour&apos;s error in just one birth time moves the composite Rising sign by about <strong>5.5°</strong> in a typical case and changes its sign for <strong>28.9%</strong> of couples.</li>
        </ul>
      </section>

      <section id="calculate">
        <h2 className={H2}>How a composite chart is calculated</h2>
        <p className={P}>
          Every point in a chart can be written as a number from 0° to 360°, starting at 0° Aries. For each planet, the composite takes the midpoint of the two positions along the <strong>shorter</strong> arc between them. Here are some examples:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Person A</th><th className={TH}>Person B</th><th className={TH}>Composite</th><th className={TH}>Note</th></tr></thead>
            <tbody>{EXAMPLES.map(([a, b, c, n]) => <tr key={a + b} className="border-t border-white/10 align-top"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td><td className={TD}>{n}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Two points on a circle always have two midpoints: the <strong>near</strong> one on the shorter arc and the <strong>far</strong> one exactly opposite. The near midpoint is the standard choice. The last row shows the weak spot: when two planets are almost opposite, the two arcs are nearly equal, and a tiny change can flip the composite point to the other side of the zodiac. That is why couples whose Suns are about six signs apart should treat the composite Sun sign with care.
        </p>
        <p className={P}>
          The composite Ascendant and Midheaven are built the same way, from the midpoints of the two Ascendants and the two Midheavens, so they need both birth times. Houses are then counted from the composite Rising sign, one sign per house.
        </p>
      </section>

      <section id="mercury-venus">
        <h2 className={H2}>The Mercury and Venus fix</h2>
        <p className={P}>
          In a real birth chart, Mercury is never more than about 28° from the Sun and Venus never more than about 47°. In a composite chart built only from near midpoints, that rule can break. If one person has Mercury just before their Sun and the other just after, but their Suns are far apart, the near midpoint of the two Mercurys can land on the opposite side of the chart from the composite Sun.
        </p>
        <p className={P}>
          In our 2,000 couples this happened to <strong>5.5%</strong> for Mercury, <strong>9.6%</strong> for Venus and <strong>13.3%</strong> for at least one of the two. Different programs handle it differently, which is a common reason two composite calculators disagree. This calculator uses the far midpoint for Mercury or Venus whenever the near one would put it more than 90° from the composite Sun, so both always stay beside the Sun as they do in nature. With the correction, none of our 2,000 couples had an impossible Mercury or Venus.
        </p>
      </section>

      <section id="vs">
        <h2 className={H2}>Composite vs synastry vs Davison</h2>
        <p className={P}>Astrologers use three main tools for relationships, and they answer different questions:</p>
        <ul className={UL}>
          <li><strong>Synastry</strong> compares the two birth charts side by side. It shows how each person affects the other: who feels supported, attracted or challenged by whom. Our <Link href="/compatibility-calculator" className={A}>compatibility calculator</Link> scores it.</li>
          <li><strong>The composite chart</strong> blends the two charts into one midpoint chart. It shows what the two of you create together, as if the relationship were a third person with its own personality.</li>
          <li><strong>The Davison chart</strong> is a real chart cast for the midpoint in time and space between the two births. It is also read as the chart of the relationship, but because it is a real moment, its Mercury and Venus are always in natural positions. Its slower planets often land near the composite ones, but the Sun, Moon and angles can differ by a sign or more.</li>
        </ul>
        <p className={P}>
          Many astrologers read synastry first, then the composite, and look for themes that repeat in both. A theme that appears in both charts is usually the strongest story in the relationship.
        </p>
      </section>

      <section id="sun">
        <h2 className={H2}>Your composite Sun sign</h2>
        <p className={P}>
          The composite Sun is the heart of the chart: the relationship&apos;s purpose, identity and what keeps it alive. Because three couples in four get a composite Sun in a sign neither of them has, the relationship often asks both people to grow into something new. A fire Sun and an air Sun, for example, can produce a water or earth composite Sun.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Composite Sun</th><th className={TH}>The relationship&apos;s core</th></tr></thead>
            <tbody>{SUN_SIGNS.map(([s, t]) => <tr key={s} className="border-t border-white/10"><td className={TD}>{s}</td><td className={TD}>{t}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="moon-rising">
        <h2 className={H2}>Composite Moon and composite Rising sign</h2>
        <h3 className={H3}>Composite Moon</h3>
        <p className={P}>
          The composite Moon is the emotional climate of the relationship: what makes it feel safe, how it handles moods, and what the two of you need to feel at home together. Read its sign the same way you would read a Moon sign. A composite Moon in a water sign wants closeness and care; in an air sign, conversation and space; in an earth sign, routine and reliability; in a fire sign, warmth and shared excitement. Without birth times the composite Moon can be a few degrees off, so check it if it sits near the start or end of a sign.
        </p>
        <h3 className={H3}>Composite Rising sign</h3>
        <p className={P}>
          The composite Ascendant shows how the couple comes across to other people and how the relationship approaches new situations. A composite Leo Rising couple tends to be noticed; a composite Capricorn Rising couple looks serious and dependable. It is the most time-sensitive point in the chart, as the birth time section below shows.
        </p>
      </section>

      <section id="houses">
        <h2 className={H2}>The composite houses</h2>
        <p className={P}>
          With both birth times, every composite planet also falls in a house, which shows the area of life where that energy plays out. The house of the composite Sun is the main focus of the relationship. Planets in the 1st, 4th, 7th and 10th houses act most openly.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>House</th><th className={TH}>Focus when the composite Sun is here</th></tr></thead>
            <tbody>{HOUSES.map(([h, t]) => <tr key={h} className="border-t border-white/10"><td className={TD}>{h}</td><td className={TD}>{t}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          In our sample the composite Sun was spread fairly evenly across all twelve houses, between 7% and 9.5% in each, so no house is &quot;normal&quot; or rare. There are no good or bad houses either: a 6th house composite Sun suits a working partnership, and a 7th house one is no guarantee of an easy marriage.
        </p>
      </section>

      <section id="aspects">
        <h2 className={H2}>Composite aspects to watch</h2>
        <p className={P}>
          The aspects between planets inside the composite chart describe how the relationship&apos;s parts work together. These are the ones astrologers look at first:
        </p>
        <ul className={UL}>
          <li><strong>Sun and Moon:</strong> a conjunction, trine or sextile suggests the relationship&apos;s purpose and its emotional needs pull the same way.</li>
          <li><strong>Venus and Mars:</strong> affection and desire working together, the composite version of the classic chemistry link.</li>
          <li><strong>Saturn to the Sun, Moon or Venus:</strong> commitment, responsibility and staying power, sometimes with a sense of hard work.</li>
          <li><strong>Jupiter to the Sun, Moon or Venus:</strong> generosity, optimism and growth together.</li>
          <li><strong>The North Node:</strong> planets on the composite North Node are read as the direction the relationship is meant to grow in.</li>
          <li><strong>An unaspected Sun:</strong> a composite Sun with no major aspects can feel like a relationship still searching for its direction.</li>
        </ul>
        <p className={P}>
          Remember that the composite Sun, Mercury and Venus always sit close together, so aspects among those three are common and say less than aspects to the Moon, Mars or Saturn.
        </p>
      </section>

      <section id="birth-time">
        <h2 className={H2}>Do you need both birth times?</h2>
        <p className={P}>
          The composite planets work well from dates alone. The Moon is the exception: it moves about 13° a day, so without a time each person&apos;s Moon is approximate, and the composite Moon can be off by a few degrees. The composite Rising sign, Midheaven and houses need both birth times.
        </p>
        <p className={P}>
          To show how sensitive the angles are, we shifted one person&apos;s birth time by just one hour in each of our 2,000 couples. The composite Ascendant moved by <strong>5.5°</strong> in a typical case, its sign changed for <strong>28.9%</strong> of couples, and in <strong>3.7%</strong> it jumped to the opposite side of the chart because the two Ascendants were nearly opposite. If either birth time is a guess, treat the composite Rising sign and houses as provisional and focus on the planets.
        </p>
      </section>

      <section id="read">
        <h2 className={H2}>How to read your composite chart</h2>
        <ol className={OL}>
          <li><strong>Start with the composite Sun</strong> sign and house: the relationship&apos;s purpose.</li>
          <li><strong>Add the composite Moon</strong>: what the relationship needs to feel secure.</li>
          <li><strong>Look at the composite Rising sign</strong> if you have both times: how you come across as a couple.</li>
          <li><strong>Read Venus and Mars</strong> for affection and desire, then <strong>Saturn</strong> for commitment.</li>
          <li><strong>Note the busiest house</strong>: a cluster of planets in one house shows where the relationship spends most of its energy.</li>
          <li><strong>Compare with synastry.</strong> Themes that appear in both the composite and the <Link href="/compatibility-calculator" className={A}>synastry</Link> are the ones to trust most.</li>
        </ol>
        <p className={P}>
          A composite chart works for any relationship: business partners, friends, parents and children. Read the same placements through the lens of what that relationship is for.
        </p>
      </section>

      <section id="history">
        <h2 className={H2}>Where the composite chart comes from</h2>
        <p className={P}>
          Midpoints have long been used in astrology, and the German midpoint astrologers of the early twentieth century made them a central technique. The composite chart as a chart of the relationship was introduced to English-speaking astrology by John Townley in 1973 and popularised by Robert Hand in his book <em>Planets in Composite</em> in 1975. Ronald Davison proposed his time-and-place midpoint chart in the same era. Both remain the standard relationship charts today.
        </p>
      </section>

      <section id="myths">
        <h2 className={H2}>Composite chart myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;The composite Sun is usually one of our Sun signs.&quot;</strong> Only for about a quarter of couples. For 75.7% it is a sign neither partner has.</li>
          <li><strong>&quot;Every composite calculator gives the same chart.&quot;</strong> The planets usually match, but Mercury and Venus, the house method and the near-opposite cases can all differ between programs.</li>
          <li><strong>&quot;A composite Venus opposite the Sun is a bad sign.&quot;</strong> It is usually a calculation artefact. Venus can never be opposite the Sun in a real sky; this calculator corrects it.</li>
          <li><strong>&quot;A difficult composite means the relationship will fail.&quot;</strong> Composites describe the relationship&apos;s character and challenges, not its outcome. Many long relationships have tense composite charts.</li>
          <li><strong>&quot;A great composite means you should stay.&quot;</strong> No chart replaces how a relationship actually feels and how you treat each other.</li>
          <li><strong>&quot;You need exact times for any composite.&quot;</strong> The planets work from dates. Times add the Rising sign and houses.</li>
        </ul>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Planet positions come from the Swiss Ephemeris in the tropical zodiac, the same engine as the free <Link href="/birth-chart" className={A}>birth chart</Link>. Each composite point is the near midpoint of the two natal positions, with Mercury and Venus moved to the far midpoint when the near one falls more than 90° from the composite Sun. The composite Ascendant and Midheaven are midpoints of the two natal angles, and houses are counted from the composite Rising sign. For the statistics we generated 2,000 pairs of random birth moments between 1960 and 2005, with times and a London birthplace. The birth time test moved one person&apos;s time by one hour and measured the change in the composite Ascendant. Interpretations are traditional and offered for reflection and entertainment.
        </p>
      </section>
    </div>
  );
}
