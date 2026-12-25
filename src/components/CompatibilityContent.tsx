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

const SIGN_CHART: string[][] = [
  ["Aries", "Leo and Sagittarius", "Gemini and Aquarius", "Libra", "Cancer and Capricorn", "A partner who says it straight and keeps their own life"],
  ["Taurus", "Virgo and Capricorn", "Cancer and Pisces", "Scorpio", "Leo and Aquarius", "Loyalty, touch and no surprises about money"],
  ["Gemini", "Libra and Aquarius", "Aries and Leo", "Sagittarius", "Virgo and Pisces", "Talk, humour and room to change plans"],
  ["Cancer", "Scorpio and Pisces", "Taurus and Virgo", "Capricorn", "Aries and Libra", "Tenderness, home and steady reassurance"],
  ["Leo", "Aries and Sagittarius", "Gemini and Libra", "Aquarius", "Taurus and Scorpio", "Warmth, praise and shared fun"],
  ["Virgo", "Taurus and Capricorn", "Cancer and Scorpio", "Pisces", "Gemini and Sagittarius", "Reliability, manners and practical help"],
  ["Libra", "Gemini and Aquarius", "Leo and Sagittarius", "Aries", "Cancer and Capricorn", "Fairness, charm and decisions made together"],
  ["Scorpio", "Cancer and Pisces", "Virgo and Capricorn", "Taurus", "Leo and Aquarius", "Trust, privacy and all or nothing honesty"],
  ["Sagittarius", "Aries and Leo", "Libra and Aquarius", "Gemini", "Virgo and Pisces", "Freedom, laughter and a shared adventure"],
  ["Capricorn", "Taurus and Virgo", "Scorpio and Pisces", "Cancer", "Aries and Libra", "Respect, ambition and a long view"],
  ["Aquarius", "Gemini and Libra", "Aries and Sagittarius", "Leo", "Taurus and Scorpio", "Friendship first and space to be odd"],
  ["Pisces", "Cancer and Scorpio", "Taurus and Capricorn", "Virgo", "Gemini and Sagittarius", "Kindness, imagination and gentle honesty"],
];
const MARRIAGE: string[][] = [
  ["Sun and Moon", "Feeling known: one person's direction meets the other's needs", "51.1%", "17.1%"],
  ["Moon and Moon", "The same daily rhythm, comfort and way of calming down", "30.9%", "10.9%"],
  ["Moon and Venus", "Everyday tenderness, small acts of care", "51.1%", "17.0%"],
  ["Venus and Jupiter", "Generosity, humour, easy forgiveness", "49.8%", "17.1%"],
  ["Mercury and Mercury", "Being able to talk through anything", "29.8%", "9.1%"],
  ["Venus and Saturn", "Love that grows slowly and is taken seriously", "51.7%", "16.1%"],
  ["Sun and Saturn", "Respect, shared goals, planning ahead", "52.0%", "17.1%"],
  ["Moon and Saturn", "Dependability, sometimes at the cost of warmth", "53.6%", "15.8%"],
  ["Sun and Ascendant", "Recognition at first sight, letting each other shine", "39.5%", "17.1%"],
];
const HARD: string[][] = [
  ["Saturn square or opposite the Sun", "One feels judged, the other feels responsible for everything", "23.3%", "Praise out loud, share the boring jobs"],
  ["Saturn square or opposite the Moon", "Feelings get met with advice or silence", "25.1%", "Ask: do you want comfort or a solution?"],
  ["Saturn square or opposite Venus", "Affection feels earned or rationed", "22.3%", "Say what counts as love for each of you"],
  ["Mars in hard contact with Saturn", "One pushes, the other brakes", "31.7%", "Agree on pace before you start"],
  ["Mars square or opposite Mars", "Two fighting styles, one argument", "13.0%", "Take turns to lead, burn energy side by side"],
  ["Mars square or opposite the Moon", "Quick anger meets hurt feelings", "22.7%", "Pause first, talk when both are calm"],
  ["Pluto in hard contact with Venus", "Strong pull, jealousy, all or nothing", "25.3%", "Keep friends, money and time of your own"],
  ["Pluto in hard contact with Mars", "Great intensity, contests of will", "23.4%", "Name the power struggle when it starts"],
  ["Uranus in hard contact with the Moon", "Closeness that switches on and off", "24.7%", "Fixed small rituals, honest notice of plans"],
  ["Uranus in hard contact with Venus", "Exciting start, uneasy commitment", "24.3%", "Space that is agreed, not taken"],
  ["Neptune in hard contact with the Sun", "You see an ideal, not a person", "25.8%", "Judge by actions over months"],
  ["Neptune in hard contact with Mercury", "Mixed messages and guesses", "25.9%", "Repeat back what you heard, write plans down"],
];
const OVERLAYS: string[][] = [
  ["1st", "How they see themselves", "They notice you at once and act more boldly around you"],
  ["2nd", "Money, comfort and self-worth", "You make them feel valued, or make spending a topic"],
  ["3rd", "Talk, messages, everyday errands", "Endless conversation, a sibling-like ease"],
  ["4th", "Home, family and roots", "You feel like home, and family stories come up fast"],
  ["5th", "Romance, play and children", "Flirting, fun and wanting to impress you"],
  ["6th", "Work, health and routines", "Practical care, shared chores, also nagging"],
  ["7th", "Partnership and commitment", "They see you as partner material, sometimes too soon"],
  ["8th", "Intimacy, trust and shared money", "Deep, private and hard to keep casual"],
  ["9th", "Travel, beliefs and study", "You widen their world and debate big questions"],
  ["10th", "Career and reputation", "You support or shape their public life"],
  ["11th", "Friends, groups and hopes", "Friendship first, plans for the future"],
  ["12th", "Private life, rest and secrets", "An unspoken bond that is hard to explain or define"],
];
const CHARTS: string[][] = [
  ["Synastry", "Two charts laid over each other", "How do we affect each other?", "Two dates, better with times"],
  ["Composite", "The midpoints between your two sets of planets", "What are we like as a couple?", "Two dates, both times for its Rising sign"],
  ["Davison", "A real chart for the halfway point in time and place", "What moment and place stand for us?", "Two dates, both times and places"],
];
const TYPES: string[][] = [
  ["Partner", "Emotional bond, attraction, commitment", "Moon, Venus, Mars, Saturn, 5th, 7th and 8th house"],
  ["Friend", "Emotional bond and communication", "Sun, Mercury, Jupiter, 3rd and 11th house"],
  ["Parent and child", "Emotional bond, then commitment", "Moon, Saturn, 4th house, and the parent's own Moon"],
  ["Colleague or business partner", "Communication and commitment", "Mercury, Mars, Saturn, 6th and 10th house"],
];
const AGE: string[][] = [
  ["0 to 2 years", "Same Saturn sign and the same slow planets", "You hit big life lessons together, for better and worse"],
  ["About 7 years", "Saturn signs square each other", "Different ideas of what is responsible"],
  ["About 12 years", "Same Jupiter sign again", "A shared sense of fun and growth"],
  ["About 14 or 15 years", "Saturn signs opposite", "One starts building when the other is reviewing"],
  ["About 29 years", "Same Saturn sign, one cycle later", "The older one has already sat the exam"],
];

export default function CompatibilityContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["score", "How the score works"], ["good-score", "What is a good score"], ["sun-signs", "Sun signs vs full chart"], ["areas", "The five areas"], ["contacts", "Key contacts"],
          ["marriage", "Marriage aspects"], ["hard", "Red flag aspects"], ["elements", "Elements"], ["signs", "All 12 signs"], ["first", "Start with one chart"], ["houses", "House overlays"], ["composite", "Composite chart"], ["age", "Age gaps"], ["types", "Friends, family, work"], ["birth-time", "Birth times"], ["read", "Reading your result"], ["example", "A real example"], ["studies", "What studies found"], ["myths", "Myths checked"], ["method", "Method"]]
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


      <section id="marriage">
        <h2 className={H2}>Which synastry aspects point to marriage?</h2>
        <p className={P}>No aspect promises a wedding. Astrologers look for a mix: something that makes two people feel known, something that keeps them attracted, and something that holds when life is hard. The contacts below are the ones most often named for long marriages. We counted how many of our 1,500 random pairs have each one, so you can see what is special and what is simply common.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Contact</th><th className="py-2 pr-3 font-normal">Why it is linked with marriage</th><th className="py-2 pr-3 font-normal">Pairs who have it</th><th className="py-2 pr-3 font-normal">Within 2 degrees</th></tr></thead>
            <tbody>{MARRIAGE.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={i === 0 ? "py-2 pr-3 text-white" : "py-2 pr-3"}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Read the last column first. Half of all strangers share a Venus and Saturn aspect, but only about one pair in six has a tight one. <strong className="text-white">Orb is what separates a signature from background noise.</strong> Under 2 degrees is loud, 2 to 5 degrees is clear, and anything wider is a whisper.</p>
        <h3 className="mt-8 font-display text-xl">The double whammy</h3>
        <p className={P}>If your Venus aspects their Mars and their Venus also aspects your Mars, the link runs both ways. Astrologers call this a double whammy and rate it above almost any single aspect, because both people feel the same thing. Only 9.5% of our pairs had one for Venus and Mars, and 9.5% for Sun and Moon. One-way contacts are real but lopsided, which can explain why one person feels it more.</p>
        <h3 className="mt-8 font-display text-xl">The marriage asteroid</h3>
        <p className={P}>Juno, named after the Roman goddess of marriage, is read as the kind of person you would commit to, as opposed to the kind you are drawn to. In our sample 16.9% of pairs had one person&apos;s Juno conjunct the other&apos;s Sun, Moon, Venus or Ascendant. Treat it as a fine detail, not a foundation. The <Link href="/juno-sign" className={A}>Juno sign page</Link> covers it in full.</p>
      </section>

      <section id="hard">
        <h2 className={H2}>Red flag aspects in synastry, and what they really mean</h2>
        <p className={P}>Hard aspects are the squares and oppositions, plus conjunctions when Mars, Saturn or an outer planet is involved. They describe where two people are likely to rub, not whether they should be together.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Aspect</th><th className="py-2 pr-3 font-normal">What it can feel like</th><th className="py-2 pr-3 font-normal">Pairs who have it</th><th className="py-2 pr-3 font-normal">What helps</th></tr></thead>
            <tbody>{HARD.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={i === 0 ? "py-2 pr-3 text-white" : "py-2 pr-3"}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Before you worry, look at how common they are. <strong className="text-white">96.1% of our random pairs had at least one of these twelve, and the typical pair had three.</strong> Pairs with five or six of them averaged the same overall score, 67.5, as pairs with two or fewer. A list of difficult aspects with no numbers beside it will frighten almost everyone who reads it.</p>
        <p className={P}><strong className="text-white">A chart cannot tell you whether someone is safe.</strong> Some articles link certain aspects with control or violence. There is no evidence for that, and the reverse is just as risky: no good aspect excuses bad behaviour. If a partner frightens you, controls your money or cuts you off from people, take that as the red flag and talk to someone you trust or a local support service.</p>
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


      <section id="signs">
        <h2 className={H2}>Zodiac compatibility chart for all 12 signs</h2>
        <p className={P}>This is the traditional chart, worked out from the angle between the signs. Use it for any pair of the same planet: Sun with Sun, Moon with Moon, Venus with Venus.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Sign</th><th className="py-2 pr-3 font-normal">Flows easily with</th><th className="py-2 pr-3 font-normal">Also gets on with</th><th className="py-2 pr-3 font-normal">Opposite, strong pull</th><th className="py-2 pr-3 font-normal">More work with</th><th className="py-2 pr-3 font-normal">Wants from love</th></tr></thead>
            <tbody>{SIGN_CHART.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={i === 0 ? "py-2 pr-3 text-white" : "py-2 pr-3"}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Three rules make the whole table. Signs four apart share an element and form a <strong className="text-white">trine</strong>, the easiest angle. Signs two apart have friendly elements and form a <strong className="text-white">sextile</strong>. Signs three apart share a pace (starting, holding or adapting) but want different things, which is a <strong className="text-white">square</strong>. Opposites sit six apart and each has what the other lacks. Signs next door or five apart have little in common on paper, and the same sign understands you quickly but shares your blind spots.</p>
        <p className={P}>Remember the result from our sample, though: square Suns scored as well as trine Suns once the rest of the chart was counted. This table is a way to talk about differences, not a way to choose a person. If your two signs look difficult here, compare your <Link href="/moon-sign" className={A}>Moon signs</Link> next, since those describe daily life.</p>
      </section>

      <section id="first">
        <h2 className={H2}>Start with each chart on its own</h2>
        <p className={P}>Good synastry begins before the comparison. A partner&apos;s Venus on your Saturn means something different if your own Saturn already squares your Venus and you grew up feeling you had to earn affection. The other person does not create that feeling. They touch it.</p>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-[1.8] text-[#d8d3e6]">
          <li><strong className="text-white">Your Moon:</strong> what you need in order to feel safe, and what you do when you do not.</li>
          <li><strong className="text-white">Your Venus and Mars:</strong> how you show love and how you go after it.</li>
          <li><strong className="text-white">Your <Link className={A} href="/guides/7th-house-astrology">7th house</Link>:</strong> the sign on it, its ruling planet and any planets inside describe what you expect from a partner, and what you tend to see in them instead of in yourself.</li>
          <li><strong className="text-white">Your Saturn:</strong> where you hold back, criticise or commit.</li>
        </ul>
        <p className={P}>You can see all of these on your free <Link href="/birth-chart" className={A}>birth chart</Link>. If the same problem has followed you through several relationships, the answer is usually here and not in any one partner&apos;s chart.</p>
      </section>

      <section id="houses">
        <h2 className={H2}>House overlays: where you land in each other&apos;s life</h2>
        <p className={P}>
          With both birth times, synastry can also show which house of your partner&apos;s chart each of your planets falls in. This is called a house overlay, and it describes which area of their life you light up. All twelve are below. The 1st, 4th, 5th, 7th and 8th are read most closely for love.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Your planet in their</th><th className="py-2 pr-3 font-normal">Area of life</th><th className="py-2 pr-3 font-normal">How it tends to feel to them</th></tr></thead>
            <tbody>{OVERLAYS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={i === 0 ? "py-2 pr-3 text-white" : "py-2 pr-3"}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Overlays always run both ways, and each person&apos;s Sun, Moon, Venus and Mars in the other&apos;s 5th, 7th or 8th house is the classic sign of romance. You can look up each person&apos;s houses with the <Link href="/house-calculator" className={A}>house calculator</Link>.
        </p>
        <p className={P}><strong className="text-white">Who feels it more?</strong> Usually the person whose house it is. The planet belongs to the visitor, but the room belongs to the host. If your Mars falls in their <Link className={A} href="/guides/4th-house-astrology">4th house</Link>, you may barely notice, while they find home life busier and louder since you arrived. A simple way to picture it is a transit that never leaves.</p>
        <p className={P}>The planet sets the tone. The Sun highlights an area, the Moon makes it tender, Mercury gets it talked about, Venus makes it pleasant, Mars heats it up, Jupiter enlarges it and Saturn makes it serious. Several planets in one house matter more than one planet in the famous one.</p>
        <p className={P}>On rarity: 48.7% of our pairs had the Sun, Moon, Venus or Mars of one person in the other&apos;s 7th house, but only 7.4% had it both ways. 85.1% had at least one of those planets in a 5th, 7th or 8th house. We use Placidus houses, so a planet near a cusp can fall next door in a whole sign chart, and a birth time that is off by 20 minutes can do the same.</p>
      </section>

      <section id="composite">
        <h2 className={H2}>The composite chart</h2>
        <p className={P}>
          Your result also shows the composite Sun, Moon and Rising sign. The composite chart takes the midpoint of each pair of planets and treats the relationship itself as a third person: the composite Sun is the relationship&apos;s purpose, the composite Moon its emotional climate and the composite Rising how the couple comes across to others. Synastry shows how two people affect each other; the composite shows what they create together. For the full chart, use the <Link href="/composite-chart-calculator" className={A}>composite chart calculator</Link>.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Chart</th><th className="py-2 pr-3 font-normal">How it is made</th><th className="py-2 pr-3 font-normal">Question it answers</th><th className="py-2 pr-3 font-normal">What you need</th></tr></thead>
            <tbody>{CHARTS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={i === 0 ? "py-2 pr-3 text-white" : "py-2 pr-3"}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Start with synastry. Move to the composite once there is a relationship to describe, since a chart of two people who have had one coffee has nothing to show yet.</p>
      </section>


      <section id="age">
        <h2 className={H2}>Age gaps and the slow planets</h2>
        <p className={P}>Saturn, Uranus, Neptune and Pluto stay in a sign for years. If you are close in age you share most of them, so a contact between your Pluto and theirs says something about your generation and nothing about you two. Our score ignores contacts between two outer planets for that reason. It does count an outer planet touching the other person&apos;s Sun, Moon, Venus or Mars, which is personal.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Age gap</th><th className="py-2 pr-3 font-normal">What lines up</th><th className="py-2 pr-3 font-normal">How it can show</th></tr></thead>
            <tbody>{AGE.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={i === 0 ? "py-2 pr-3 text-white" : "py-2 pr-3"}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>The gaps are approximate because the planets speed up, slow down and turn retrograde. Couples of the same age also go through their <Link href="/saturn-return-calculator" className={A}>Saturn return</Link> together, around 29, which is one reason that age tests so many relationships.</p>
      </section>

      <section id="types">
        <h2 className={H2}>Friends, family and colleagues</h2>
        <p className={P}>Synastry works for any two people. Only the emphasis changes, so read different parts of your result.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Relationship</th><th className="py-2 pr-3 font-normal">Scores to read</th><th className="py-2 pr-3 font-normal">Planets and houses to look at</th></tr></thead>
            <tbody>{TYPES.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={i === 0 ? "py-2 pr-3 text-white" : "py-2 pr-3"}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Ask before you enter someone else&apos;s birth details. A birth date, time and place are personal information, and a partner may not want their chart read. If they say no, read your own chart for how you relate, which is often more useful anyway.</p>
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
        <p className={P}><strong className="text-white">When to look again.</strong> The comparison never changes, because both birth charts are fixed. What changes is which part of it is active. When a slow planet crosses a point where your two charts touch, you both feel it at once. The <Link href="/transit-calculator" className={A}>transit calculator</Link> shows those periods for each of you.</p>
      </section>


      <section id="example">
        <h2 className={H2}>A real example: a marriage of 73 years</h2>
        <p className={P}>Queen Elizabeth II (born 21 April 1926, 2:40 am, London) and Prince Philip (born 10 June 1921, recorded as 9:46 pm, Corfu) were married from 1947 until his death in 2021. We ran them through this calculator.</p>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-[1.8] text-[#d8d3e6]">
          <li><strong className="text-white">Overall score: 67.</strong> That is almost exactly the typical score for two strangers, 68.</li>
          <li><strong className="text-white">Attraction, 78,</strong> stood out against a typical 69. Commitment came to 74, just under the typical 76. <strong className="text-white">Emotional bond, 54,</strong> was the lowest, below the typical 62.</li>
          <li><strong className="text-white">Both Moons are in Leo,</strong> in each other&apos;s 7th house, the area of partnership. Only 7.4% of our pairs have a personal planet in the 7th both ways.</li>
          <li><strong className="text-white">Both have Capricorn Rising:</strong> duty and composure as a shared public manner.</li>
          <li><strong className="text-white">The hard part is real too.</strong> Her Saturn squares his Moon within about 2 degrees, the classic picture of feelings kept in check, and her Mars opposes his Moon.</li>
        </ul>
        <p className={P}>One couple proves nothing, but it is a useful antidote to score anxiety. A completely average number and two difficult aspects sat inside one of the longest marriages in public life.</p>
      </section>

      <section id="studies">
        <h2 className={H2}>Does astrological compatibility work? What studies found</h2>
        <p className={P}>Researchers have checked real marriage records several times. All four studies below tested Sun signs. Three found no reliable effect, and the fourth found a tiny one that its authors put down to belief.</p>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-[1.8] text-[#d8d3e6]">
          <li><strong className="text-white">Michigan, 1971.</strong> The psychologist Bernard Silverman compared marriage and divorce records with astrologers&apos; ideas about which signs suit each other. The predictions did not fit the records.</li>
          <li><strong className="text-white">England and Wales, 2007.</strong> David Voas used the 2001 census, with about ten million married couples. No combination of signs was more common than chance would give. <a href="https://www.manchester.ac.uk/discover/news/love-not-in-the-stars/" className={A} target="_blank" rel="noopener noreferrer">University of Manchester summary</a>.</li>
          <li><strong className="text-white">Sweden, 2020.</strong> Jonas Helgertz and Kirk Scott followed roughly 66,000 marriages between 1968 and 2001. Couples with supposedly good signs were not more likely to marry, and there was no consistent difference in divorce. <a href="https://doi.org/10.1186/s41118-020-00103-5" className={A} target="_blank" rel="noopener noreferrer">Read the paper in Genus</a>.</li>
          <li><strong className="text-white">Spain, 2019.</strong> A working paper by Cornaglia, Oppedisano and Prummer found that couples with matching signs married about one percent more often. The authors explain it by people believing in astrology, not by the stars.</li>
        </ul>
        <p className={P}>This fits what we see from the inside: in our own scoring, Sun signs move the result by less than four points. The full chart comparison on this page has not been tested in the same way, as far as we know, so we make no claim that it predicts anything. What it can do is give two people a list of specific things to talk about.</p>
      </section>

      <section id="myths">
        <h2 className={H2}>Compatibility myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;Some Sun signs just can&apos;t work together.&quot;</strong> In our sample the gap between the best and worst Sun pairing was 3.6 points, far less than the spread within any one pairing.</li>
          <li><strong>&quot;A Venus and Mars aspect means you are soulmates.&quot;</strong> Half of all random pairs have one. It describes attraction, not destiny.</li>
          <li><strong>&quot;A high score guarantees a lasting relationship.&quot;</strong> No chart can promise that. Astrologers consistently say shared values, effort and care matter more than any aspect.</li>
          <li><strong>&quot;Squares and oppositions are bad.&quot;</strong> Tension creates chemistry and growth. Many astrologers say an all-harmonious chart can feel flat.</li>
          <li><strong>&quot;You need exact birth times for any reading.&quot;</strong> The planets work from dates alone; times add the Moon&apos;s exact degree, the Rising signs and the houses.</li>
          <li><strong>&quot;Red flag aspects mean you should leave.&quot;</strong> 96.1% of random pairs have at least one. Behaviour is a red flag. An angle between two planets is not.</li>
          <li><strong>&quot;Planets in the 7th house mean you will marry.&quot;</strong> Nearly half of all pairs have one. It describes how easily you picture each other as partners.</li>
          <li><strong>&quot;Compatibility percentages are the same everywhere.&quot;</strong> Every calculator uses its own scale. Compare a score only with others from the same tool.</li>
        </ul>
        <p className={P}>
          Astrology is offered for reflection and entertainment and is not a scientifically validated way to predict relationships. Use the result as a conversation starter about how you each love, talk and commit.
        </p>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Planet positions come from the Swiss Ephemeris in the tropical zodiac, with Placidus houses and the true North Node, the same engine as the free <Link href="/birth-chart" className={A}>birth chart</Link>. For the statistics on this page we generated 1,500 pairs of random birth moments between 1960 and 2005, both with birth times and a London birthplace, and ran them through exactly the scoring rules this calculator uses. Score bands are the 10th, 25th, 75th and 90th percentiles of the overall score. The Sun sign table groups couples by how many signs apart their Suns sit. Contact frequencies count a pair if at least one aspect of that kind, either way round, falls within the calculator&apos;s orbs. House overlay figures use the Sun, Moon, Venus and Mars of each person in the other&apos;s Placidus houses. Interpretations are traditional.
        </p>
      </section>
    </div>
  );
}
