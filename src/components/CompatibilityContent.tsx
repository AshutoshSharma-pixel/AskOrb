import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// overall score band, share of 1,500 random couples
const BANDS: [string, string][] = [
  ["Below 60", "Bottom 10% of couples"],
  ["60 to 63", "Lower quarter"],
  ["64 to 71", "The middle half: most couples land here"],
  ["72 to 74", "Upper quarter"],
  ["75 or more", "Top 10% (highest in our sample: 85)"],
];

// Sun sign relationship, couples, average overall score, share in the top quarter
const SUNS: [string, string, string, string][] = [
  ["Same sign", "129", "69.6", "48.1%"],
  ["Next-door signs (1 apart)", "240", "68.4", "37.1%"],
  ["Square (3 apart)", "297", "67.8", "30.6%"],
  ["Sextile (2 apart)", "237", "67.5", "28.3%"],
  ["Trine (4 apart, same element)", "226", "67.5", "30.1%"],
  ["Opposite signs (6 apart)", "122", "66.4", "27.9%"],
  ["Quincunx (5 apart)", "249", "66.0", "20.5%"],
];

// contact, share of couples who have at least one
const CONTACTS: [string, string, string][] = [
  ["Saturn to the other's Sun, Moon or Venus", "90.1%", "Staying power and commitment, sometimes with a sense of duty"],
  ["Ascendant to the other's Sun, Moon, Venus or Mars", "87.4%", "Instant recognition and physical ease"],
  ["North Node to the other's Sun, Moon or Venus", "78.7%", "A feeling that the meeting was meant to happen"],
  ["Sun and Moon (either way round)", "51.1%", "The classic sign of feeling understood"],
  ["Venus and Mars (either way round)", "50.0%", "Romantic and physical attraction"],
  ["Moon and Moon", "30.9%", "Shared emotional rhythm and similar needs"],
];

// area, median score, what feeds it
const AREAS: [string, string, string][] = [
  ["Emotional bond", "62", "Moon to Moon, Moon to Sun, Moon to Venus, plus Jupiter, Saturn and Pluto contacts to the Moon"],
  ["Attraction", "69", "Venus to Mars above all, then Sun to Mars, Sun to Venus, Venus to Venus and Pluto contacts"],
  ["Communication", "59", "Mercury to Mercury, Mercury to the Moon, Sun and Venus"],
  ["Commitment", "76", "Saturn to the Sun, Moon, Venus and Ascendant, Jupiter contacts, Sun to Sun and Juno"],
  ["Destiny", "75", "North Node, Pluto and Chiron contacts to the personal planets"],
];

const ELEMENTS: [string, string][] = [
  ["Fire with fire, earth with earth, air with air, water with water", "Same element: natural understanding and shared pace."],
  ["Fire with air, earth with water", "Complementary: each feeds what the other needs."],
  ["Fire with earth, air with water", "Different speeds and priorities: workable with patience."],
  ["Fire with water, earth with air", "The hardest mix in the traditional view: very different ways of being."],
];

export default function CompatibilityContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["score", "How the score works"], ["good-score", "What is a good score"], ["sun-signs", "Sun signs vs full chart"], ["areas", "The five areas"], ["contacts", "Key contacts"],
          ["elements", "Elements"], ["houses", "House overlays"], ["composite", "Composite chart"], ["birth-time", "Birth times"], ["read", "Reading your result"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>Are we compatible? The short answer</h2>
        <p className={P}>
          This calculator compares two complete birth charts in the Western tropical zodiac, which astrologers call synastry. Instead of matching two Sun signs from a lookup table, it finds every aspect between one person&apos;s planets and the other&apos;s, weighs them, and gives you a score for five areas: emotional bond, attraction, communication, commitment and destiny, plus an overall score and the composite chart of the relationship.
        </p>
        <p className={P}>
          To show what the numbers mean, we ran our own scoring engine on 1,500 random couples born between 1960 and 2005, with birth times. What we found:
        </p>
        <ul className={UL}>
          <li>The typical overall score is <strong>68</strong>. Half of all couples fall between <strong>64 and 71</strong>, and only the top 10% reach <strong>75</strong> or more.</li>
          <li>The average couple has about <strong>55 aspects</strong> between their charts, so every pair has both easy and difficult links.</li>
          <li>Sun signs barely move the result. Couples whose Suns are square, the textbook &quot;bad match&quot;, scored <strong>67.8</strong> on average, the same as couples with trine Suns (<strong>67.5</strong>).</li>
          <li>Half of all couples (<strong>50.0%</strong>) have a Venus and Mars aspect, and half (<strong>51.1%</strong>) a Sun and Moon aspect. These classic &quot;soulmate&quot; links are common, not rare.</li>
          <li>Nine couples in ten (<strong>90.1%</strong>) have a Saturn contact to the Sun, Moon or Venus, the links most associated with staying together.</li>
        </ul>
      </section>

      <section id="score">
        <h2 className={H2}>How the compatibility score is calculated</h2>
        <p className={P}>
          The score is rule based and every part of it is shown in your result, so you can see exactly why you got the number you did. In plain terms:
        </p>
        <ol className={OL}>
          <li><strong>Find the aspects.</strong> We compare each planet in one chart with each planet in the other and keep the conjunctions, sextiles, squares, trines and oppositions within standard orbs: up to 8° for conjunctions and oppositions, 7° for squares and trines and 5° for sextiles, with tighter limits for the angles, the outer planets and minor points.</li>
          <li><strong>Weigh each one.</strong> The closer the aspect, the more it counts. Each pair of planets has its own weight: Venus to Mars matters more than Mars to Mars, and the Sun and Moon matter more than Uranus or Neptune.</li>
          <li><strong>Read the tone.</strong> Harmonious aspects add to a score. Tense aspects can subtract (a Moon square Moon makes emotional life harder) or still add where tension is part of the story: a Venus square Mars is still attraction, just a more restless kind.</li>
          <li><strong>Score five areas.</strong> The aspects are grouped into emotional bond, attraction, communication, commitment and destiny, and each area is put on a 5 to 97 scale, with 50 as neutral.</li>
          <li><strong>Combine them.</strong> The overall score is a weighted average of the five areas, with the emotional bond counting most and destiny least.</li>
        </ol>
        <p className={P}>
          Because the score uses curves rather than a raw total, a single very strong aspect cannot push a result to 100, and a single hard aspect cannot sink it. That is deliberate: no one aspect decides a relationship.
        </p>
      </section>

      <section id="good-score">
        <h2 className={H2}>What is a good compatibility score?</h2>
        <p className={P}>
          Every calculator uses its own scale, so a number only means something next to how other couples score on the same scale. Here is how our 1,500 random couples were spread:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Overall score</th><th className={TH}>Where it puts you</th></tr></thead>
            <tbody>{BANDS.map(([s, t]) => <tr key={s} className="border-t border-white/10"><td className={TD}>{s}</td><td className={TD}>{t}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          So a 70 is a perfectly ordinary, healthy result, and a 62 is not a warning sign. The lowest score in our sample was 48 and the highest 85. Real couples who have been together for decades come out everywhere on this range. The area scores matter more than the headline: a lower communication score simply points to where conscious effort pays off.
        </p>
      </section>

      <section id="sun-signs">
        <h2 className={H2}>Sun sign compatibility vs full chart compatibility</h2>
        <p className={P}>
          Most compatibility charts look only at Sun signs, judging pairs by element and by how far apart the signs sit. We grouped our 1,500 couples by their Sun signs to see how much that actually predicts the full chart score:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Sun signs</th><th className={TH}>Couples</th><th className={TH}>Average score</th><th className={TH}>In the top quarter</th></tr></thead>
            <tbody>{SUNS.map(([s, n, a, t]) => <tr key={s} className="border-t border-white/10"><td className={TD}>{s}</td><td className={TD}>{n}</td><td className={TD}>{a}</td><td className={TD}>{t}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          The whole range from best to worst Sun pairing is only 3.6 points, while the full chart scores spread over 37 points. Square Suns did as well as trine Suns. Same-sign couples came out slightly ahead, mostly because their Suns form a conjunction and their Mercury and Venus, which always travel close to the Sun, often line up too. The quincunx, signs five apart, came out lowest. The lesson is simple: your Sun signs tell you very little on their own, and a &quot;bad&quot; Sun pairing is no reason to rule anyone out.
        </p>
      </section>

      <section id="areas">
        <h2 className={H2}>The five areas of your score</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Area</th><th className={TH}>Typical score</th><th className={TH}>What feeds it</th></tr></thead>
            <tbody>{AREAS.map(([a, m, f]) => <tr key={a} className="border-t border-white/10 align-top"><td className={TD}>{a}</td><td className={TD}>{m}</td><td className={TD}>{f}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          The typical scores differ because some contacts are much more common than others. Saturn and the North Node move slowly and touch someone&apos;s personal planets in almost every pairing, so commitment and destiny run high for most couples. Mercury contacts are rarer, so communication runs lowest. Compare each of your area scores with its typical value, not with 100.
        </p>
      </section>

      <section id="contacts">
        <h2 className={H2}>The synastry contacts astrologers look for first</h2>
        <p className={P}>
          Astrologers agree on a short list of contacts that carry most of the weight in a relationship reading. Here is how often each turned up in our 1,500 couples:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Contact</th><th className={TH}>Couples who have it</th><th className={TH}>Traditional meaning</th></tr></thead>
            <tbody>{CONTACTS.map(([c, s, m]) => <tr key={c} className="border-t border-white/10 align-top"><td className={TD}>{c}</td><td className={TD}>{s}</td><td className={TD}>{m}</td></tr>)}</tbody>
          </table>
        </div>
        <h3 className={H3}>Sun and Moon</h3>
        <p className={P}>
          Often called the single most important link. One person&apos;s identity (Sun) meets the other&apos;s emotional needs (Moon), and both tend to feel seen. A conjunction is the strongest form; trines and sextiles are easy, squares and oppositions bring friction alongside the pull.
        </p>
        <h3 className={H3}>Venus and Mars</h3>
        <p className={P}>
          The classic chemistry link: Venus shows what someone finds beautiful and how they love, Mars how they pursue and desire. Conjunctions and oppositions are magnetic, trines comfortable, squares exciting but out of step. Your <Link href="/venus-sign" className={A}>Venus sign</Link> and <Link href="/mars-sign" className={A}>Mars sign</Link> pages explain each placement.
        </p>
        <h3 className={H3}>Saturn contacts</h3>
        <p className={P}>
          Saturn to the Sun, Moon or Venus is read as the glue of long relationships: loyalty, responsibility and the willingness to work through hard times. Tense Saturn contacts can also feel heavy or critical, which is why they count less in the score than harmonious ones.
        </p>
        <h3 className={H3}>The North Node and the Ascendant</h3>
        <p className={P}>
          A planet on someone&apos;s North Node is read as a fated meeting, and a planet on their Ascendant as instant familiarity. Both are common, so they matter most when the orb is tight, within about 2°.
        </p>
      </section>

      <section id="elements">
        <h2 className={H2}>Element compatibility, the traditional view</h2>
        <p className={P}>
          Sign compatibility traditionally starts with the four elements. It is a useful shorthand for any pair of placements, not only Suns: compare your Moons, your Venus signs or your Rising signs the same way.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Elements</th><th className={TH}>Traditional reading</th></tr></thead>
            <tbody>{ELEMENTS.map(([e, t]) => <tr key={e} className="border-t border-white/10 align-top"><td className={TD}>{e}</td><td className={TD}>{t}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Element balance across the whole chart says more than one placement. Run each person through the <Link href="/element-balance-calculator" className={A}>element balance calculator</Link> to see whether you share a dominant element or fill each other&apos;s gaps.
        </p>
      </section>

      <section id="houses">
        <h2 className={H2}>House overlays: where you land in each other&apos;s life</h2>
        <p className={P}>
          With both birth times, synastry can also show which house of your partner&apos;s chart each of your planets falls in. This is called a house overlay, and it describes which area of their life you light up. The houses read most closely for relationships are:
        </p>
        <ul className={UL}>
          <li><strong>1st house:</strong> they notice you instantly and feel you as part of their identity.</li>
          <li><strong>4th house:</strong> home, family and a sense of belonging.</li>
          <li><strong>5th house:</strong> romance, fun and creativity.</li>
          <li><strong>7th house:</strong> partnership: you fit their picture of a partner.</li>
          <li><strong>8th house:</strong> intimacy, trust and shared resources.</li>
        </ul>
        <p className={P}>
          Overlays always run both ways, and each person&apos;s Sun, Moon, Venus and Mars in the other&apos;s 5th, 7th or 8th house is the classic sign of romance. You can look up each person&apos;s houses with the <Link href="/house-calculator" className={A}>house calculator</Link>.
        </p>
      </section>

      <section id="composite">
        <h2 className={H2}>The composite chart</h2>
        <p className={P}>
          Your result also shows the composite Sun, Moon and Rising sign. The composite chart takes the midpoint of each pair of planets and treats the relationship itself as a third person: the composite Sun is the relationship&apos;s purpose, the composite Moon its emotional climate and the composite Rising how the couple comes across to others. Synastry shows how two people affect each other; the composite shows what they create together. For the full chart, use the <Link href="/composite-chart-calculator" className={A}>composite chart calculator</Link>.
        </p>
      </section>

      <section id="birth-time">
        <h2 className={H2}>Do you need both birth times?</h2>
        <p className={P}>
          No, but they help. Without a birth time the planets are still accurate to within a day, but the Moon can be up to about 7° off, and the Ascendant, Midheaven and houses cannot be calculated. The calculator handles this openly: if either Moon is uncertain, Moon aspects count for half, and Rising sign contacts are left out. If you know only one time, enter it; it will at least add that person&apos;s angles.
        </p>
      </section>

      <section id="read">
        <h2 className={H2}>How to read your result</h2>
        <ol className={OL}>
          <li><strong>Start with the areas, not the headline.</strong> Compare each area with its typical score in the table above. Your strongest area is the relationship&apos;s natural asset.</li>
          <li><strong>Read the top aspects listed under each area.</strong> These are the specific links behind the number, with their orbs. Exact aspects, within 1°, are the ones you are most likely to recognise.</li>
          <li><strong>Notice applying aspects.</strong> An applying aspect is still forming between the two charts and is often read as felt more strongly.</li>
          <li><strong>Look at both directions.</strong> Your Venus on their Mars is a different story from their Venus on your Mars.</li>
          <li><strong>Use the low areas as a to-do list.</strong> A low communication score suggests slowing down and checking you have understood each other, not that you should split up.</li>
        </ol>
      </section>

      <section id="myths">
        <h2 className={H2}>Compatibility myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;Some Sun signs just can&apos;t work together.&quot;</strong> In our sample the gap between the best and worst Sun pairing was 3.6 points, far less than the spread within any one pairing.</li>
          <li><strong>&quot;A Venus and Mars aspect means you are soulmates.&quot;</strong> Half of all random pairs have one. It describes attraction, not destiny.</li>
          <li><strong>&quot;A high score guarantees a lasting relationship.&quot;</strong> No chart can promise that. Astrologers consistently say shared values, effort and care matter more than any aspect.</li>
          <li><strong>&quot;Squares and oppositions are bad.&quot;</strong> Tension creates chemistry and growth. Many astrologers say an all-harmonious chart can feel flat.</li>
          <li><strong>&quot;You need exact birth times for any reading.&quot;</strong> The planets work from dates alone; times add the Moon&apos;s exact degree, the Rising signs and the houses.</li>
          <li><strong>&quot;Compatibility percentages are the same everywhere.&quot;</strong> Every calculator uses its own scale. Compare a score only with others from the same tool.</li>
        </ul>
        <p className={P}>
          Astrology is offered for reflection and entertainment and is not a scientifically validated way to predict relationships. Use the result as a conversation starter about how you each love, talk and commit.
        </p>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Planet positions come from the Swiss Ephemeris in the tropical zodiac, with Placidus houses and the true North Node, the same engine as the free <Link href="/birth-chart" className={A}>birth chart</Link>. For the statistics on this page we generated 1,500 pairs of random birth moments between 1960 and 2005, both with birth times and a London birthplace, and ran them through exactly the scoring rules this calculator uses. Score bands are the 10th, 25th, 75th and 90th percentiles of the overall score. The Sun sign table groups couples by how many signs apart their Suns sit. Contact frequencies count a pair if at least one aspect of that kind, either way round, falls within the calculator&apos;s orbs. Interpretations are traditional.
        </p>
      </section>
    </div>
  );
}
