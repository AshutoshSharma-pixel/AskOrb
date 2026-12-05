import Link from "next/link";
import { CR_N, CR_RULER, CR_HOUSE, CR_DIG, CR_RETRO, CR_MODERN_DIFF, CR_ANG, CR_CHAIN, CR_ASC, CR_FLIP, CR_HOURS } from "@/lib/chartRulerData";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const A = "underline underline-offset-4";
const TH = "py-2 pr-3 font-normal";

const SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
const TRAD = ["Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter"];
const MOD: Record<string, string> = { Scorpio: "Pluto", Aquarius: "Uranus", Pisces: "Neptune" };

const BY_SIGN: Record<string, string> = {
  Aries: "Aries rising puts Mars in charge. The chart is built for action: you are quick to start, direct in speech and restless when nothing is moving. Where Mars sits shows where you push hardest, and how it is placed shows whether that drive runs smoothly or in bursts.",
  Taurus: "Taurus rising puts Venus in charge. The chart leans toward comfort, loyalty, taste and steady building. Venus by sign and house shows what you value and where you look for pleasure and security.",
  Gemini: "Gemini rising puts Mercury in charge. Curiosity, speech and quick adaptation set the tone. Mercury by sign and house shows how you think, where you gather information and what you like to talk about.",
  Cancer: "Cancer rising puts the Moon in charge. The chart is tuned to mood, memory and belonging. The Moon is the fastest body in the sky, so it changes sign every two to three days, and your Moon sign and house matter a great deal here.",
  Leo: "Leo rising puts the Sun in charge. Identity, warmth and visibility sit at the centre of the chart, and the Sun by sign and house shows where you are most willing to be seen and to lead.",
  Virgo: "Virgo rising puts Mercury in charge, as with Gemini, but the tone is analytical rather than social. Mercury by sign and house shows what you refine, where you feel useful and what you tend to worry about.",
  Libra: "Libra rising puts Venus in charge, as with Taurus, but the tone is relational rather than sensual. Venus by sign and house shows how you seek balance, where you meet other people and what you find beautiful.",
  Scorpio: "Scorpio rising has two possible rulers. Traditional astrology names Mars, which gives a guarded, determined, strategic chart. Modern astrology names Pluto, which adds themes of depth, power and transformation. Many astrologers read both and give more weight to whichever one is better placed.",
  Sagittarius: "Sagittarius rising puts Jupiter in charge. Optimism, a search for meaning and a pull toward travel or study set the tone. Jupiter by sign and house shows where life tends to expand for you.",
  Capricorn: "Capricorn rising puts Saturn in charge. The chart is serious, ambitious and built for the long term. Saturn by sign and house shows where you take on responsibility and where discipline pays off for you over time.",
  Aquarius: "Aquarius rising has two possible rulers. Traditional astrology names Saturn, which gives structure and detachment. Modern astrology names Uranus, which adds originality and a need for independence. Read both, and see which one is more active in your chart.",
  Pisces: "Pisces rising has two possible rulers. Traditional astrology names Jupiter, which gives faith, generosity and breadth. Modern astrology names Neptune, which adds imagination and porous sensitivity. Read both, and see which one is more active in your chart.",
};

const HOUSE: string[] = [
  "Your chart ruler in the 1st house sits on top of the Rising sign it rules. Identity and the planet are the same story, so the ruler is easy to see in how you look and behave. Astrologers treat this as a strong placement.",
  "Your chart ruler in the 2nd house points your energy at money, possessions, skills and self-worth. Building something of your own, and learning what you are worth, is a recurring theme.",
  "Your chart ruler in the 3rd house points your energy at thinking, speaking, writing and local life. Siblings, neighbours, short trips and learning are where you find yourself.",
  "Your chart ruler in the 4th house points your energy at home, family and roots. Your sense of purpose is private, and the past and the place you live in shape your direction.",
  "Your chart ruler in the 5th house points your energy at creativity, romance, play and children. You tend to find your direction through what you enjoy and what you make.",
  "Your chart ruler in the 6th house points your energy at work, routine and health. Usefulness and daily craft give your life shape, and looking after the body is part of the story.",
  "Your chart ruler in the 7th house points your energy at partnership. Close relationships and contracts mirror you back to yourself, and your direction is often set in the company of another person.",
  "Your chart ruler in the 8th house points your energy at intensity, shared resources, trust and change. Depth matters more than comfort, and major resets tend to shape the path.",
  "Your chart ruler in the 9th house points your energy at travel, study, belief and meaning. Freedom to explore, teach or publish is central to who you are becoming.",
  "Your chart ruler in the 10th house points your energy at career and reputation. You tend to be defined by what you build in public, and ambition is a strong thread.",
  "Your chart ruler in the 11th house points your energy at friends, groups and shared ideals. Community and long-range hopes are where you find your direction.",
  "Your chart ruler in the 12th house points your energy inward. Solitude, imagination, rest and quiet or behind-the-scenes work matter, and the ruler often works more through influence than display.",
];

const PLANET: [string, string][] = [
  ["Sun", "The Sun as chart ruler (Leo rising) makes identity and the chart ruler the same theme. The Sun sign itself becomes unusually important."],
  ["Moon", "The Moon as chart ruler (Cancer rising) ties the whole chart to mood, memory and care. It is the fastest-moving ruler, so two Cancer risings born a few days apart can have a different ruler sign."],
  ["Mercury", "Mercury as chart ruler (Gemini or Virgo rising) ties the chart to thought, speech and learning. It is the most common ruler of all, because it rules two signs."],
  ["Venus", "Venus as chart ruler (Taurus or Libra rising) ties the chart to values, attraction and relationship. It is the second most common ruler."],
  ["Mars", "Mars as chart ruler (Aries rising, and Scorpio rising in the traditional scheme) ties the chart to drive, courage and conflict."],
  ["Jupiter", "Jupiter as chart ruler (Sagittarius rising, and Pisces rising in the traditional scheme) ties the chart to growth, belief and generosity."],
  ["Saturn", "Saturn as chart ruler (Capricorn rising, and Aquarius rising in the traditional scheme) ties the chart to structure, duty and long effort."],
];

const DIGN: [string, string, string, string, string][] = [
  ["Sun", "Leo", "Aries", "Aquarius", "Libra"],
  ["Moon", "Cancer", "Taurus", "Capricorn", "Scorpio"],
  ["Mercury", "Gemini, Virgo", "Virgo", "Sagittarius, Pisces", "Pisces"],
  ["Venus", "Taurus, Libra", "Pisces", "Aries, Scorpio", "Virgo"],
  ["Mars", "Aries, Scorpio", "Capricorn", "Taurus, Libra", "Cancer"],
  ["Jupiter", "Sagittarius, Pisces", "Cancer", "Gemini, Virgo", "Capricorn"],
  ["Saturn", "Capricorn, Aquarius", "Libra", "Cancer, Leo", "Aries"],
];

const ORD = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th"];
const f1 = (n: number) => n.toFixed(1);

export default function ChartRulerContent() {
  const lats = ["25", "34", "40.7", "51.5", "60"];
  const latName: Record<string, string> = { "25": "25 N (Miami)", "34": "34 N (Los Angeles)", "40.7": "40.7 N (New York)", "51.5": "51.5 N (London)", "60": "60 N (Oslo, Helsinki)" };
  const minutes = ["1", "4", "10", "30", "60"];
  return (
    <>
      <nav aria-label="On this page" className="no-print mt-12 flex flex-wrap gap-2 text-sm">
        {[["#quick-answer", "At a glance"], ["#how-to-find", "How to find it"], ["#traditional-modern", "Traditional or modern"], ["#by-sign", "By Rising sign"], ["#by-planet", "By planet"], ["#houses", "Ruler in the houses"], ["#dignity", "Sign and dignity"], ["#dispositors", "Dispositor chain"], ["#birth-time", "Birth time"], ["#compare", "Compare"], ["#method", "Method"]].map(([h, l]) => (
          <a key={h} href={h} className="rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1 hover:border-white/30">{l}</a>
        ))}
      </nav>

      <section id="quick-answer" className="mt-12" aria-label="Quick answer">
        <h2 className={H2}>Chart ruler at a glance</h2>
        <p className={P}><strong className="text-white">Your chart ruler is the planet that rules the sign on your Ascendant, your Rising sign.</strong> Because every sign has a ruling planet, the answer comes from a short table, and the interesting part is where that planet sits in your chart: its sign, its house, its dignity and its aspects. Western astrologers have read the chart this way for two thousand years, treating the ruler of the Ascendant as the planet that steers the whole chart.</p>
        <div className="mt-6 overflow-x-auto"><table className="w-full min-w-[420px] text-left text-sm"><thead><tr className="border-b border-[var(--line)] text-[var(--muted)]"><th className={TH}>Rising sign</th><th className={TH}>Traditional ruler</th><th className={TH}>Modern ruler</th></tr></thead><tbody>
          {SIGNS.map((s, i) => (<tr key={s} className="border-b border-white/5"><td className="py-2 pr-3">{s}</td><td className="py-2 pr-3">{TRAD[i]}</td><td className="py-2 pr-3">{MOD[s] ?? TRAD[i]}</td></tr>))}
        </tbody></table></div>
        <p className={P}>Nine of the twelve Rising signs have a single ruler that everyone agrees on. Scorpio, Aquarius and Pisces have two, a traditional ruler and a modern one, covered below. If you do not know your Rising sign yet, the <Link href="/rising-sign" className={A}>rising sign calculator</Link> finds it, and the calculator at the top of this page finds the ruler and its placement in one step.</p>
      </section>

      <section id="how-to-find" className="mt-12">
        <h2 className={H2}>How to find your chart ruler in three steps</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-6 leading-[1.8] text-[#d8d3e6]">
          <li><strong className="text-white">Find your Rising sign.</strong> This is the zodiac sign on the eastern horizon at the moment and place you were born. It needs your birth date, an exact birth time and your birth city.</li>
          <li><strong className="text-white">Match it to its ruler.</strong> Use the table above. A Libra Rising has Venus, a Capricorn Rising has Saturn, and a Leo Rising has the Sun.</li>
          <li><strong className="text-white">Find that planet in your chart.</strong> Note its sign, its house, its degree and whether it is retrograde. That is where the reading begins.</li>
        </ol>
        <p className={P}>A worked example: someone with a Virgo Rising has Mercury as chart ruler. If Mercury sits in Taurus in the 9th house, the reading is a chart steered by a practical, sensory, steady mind (Mercury in Taurus) whose attention goes to study, travel or belief (the 9th house). The Rising sign gives the starting style, and the ruler shows where it goes.</p>
        <p className={P}>Your chart ruler never changes over a lifetime, because your Rising sign is fixed at birth. What changes is the transiting planet moving over it, which you can follow with the <Link href="/transit-calculator" className={A}>transit calculator</Link>.</p>
      </section>

      <section id="traditional-modern" className="mt-12">
        <h2 className={H2}>Traditional or modern ruler?</h2>
        <p className={P}>Before the telescope, astrology used seven planets: the Sun, the Moon, Mercury, Venus, Mars, Jupiter and Saturn. Each of the five planets had two signs, and the Sun and Moon had one each. After Uranus (1781), Neptune (1846) and Pluto (1930) were found, many modern astrologers gave them rulership of Aquarius, Pisces and Scorpio, in place of Saturn, Jupiter and Mars.</p>
        <p className={P}>The practical effect is limited. In our sample of {CR_N.toLocaleString("en-US")} births, only <strong className="text-white">{f1(CR_MODERN_DIFF)} percent</strong> had a Rising sign (Scorpio, Aquarius or Pisces) where the two schemes disagree. For everyone else the chart ruler is the same under both.</p>
        <p className={P}>For those three Rising signs, the most useful approach is to read both. Traditional astrologers use the visible planet, and that planet is also easier to judge, since the Sun to Saturn have clear dignities and speeds. Modern astrologers add the outer planet as a second voice with a generational flavour, since Pluto, Neptune and Uranus move slowly and are shared by everyone born in the same years. A good test is to see which of the two forms the stronger links to the rest of the chart, for example by angle, by aspect to the Sun or Moon, or by sitting in an angular house, and give that one more weight.</p>
        <p className={P}>The calculator shows both whenever they differ, and our reading follows the traditional ruler first because it is the older and more widely agreed standard.</p>
      </section>

      <section id="by-sign" className="mt-12">
        <h2 className={H2}>Chart ruler by Rising sign</h2>
        <p className={P}>The Rising sign gives the style and the ruler gives the engine. Here is what each pairing tells you. These are the traditional readings of the Western tradition, and they describe tendencies, not fixed outcomes.</p>
        <div className="mt-6 space-y-5">
          {SIGNS.map((s, i) => (
            <div key={s} className="border-t border-white/10 pt-4">
              <h3 className="font-display text-xl">{s} Rising: ruled by {TRAD[i]}{MOD[s] ? ` (modern: ${MOD[s]})` : ""}</h3>
              <p className={P}>{BY_SIGN[s]}</p>
            </div>
          ))}
        </div>
        <p className={P}>Rising signs are not equally common. At 40.7 N, the latitude of New York, our births show {SIGNS.map((s, i) => `${s} ${f1(CR_ASC[i])}%`).join(", ")}. Leo, Virgo, Libra and Scorpio rise most often, so their rulers (the Sun, Mercury, Venus and Mars) are common, while Aries and Pisces rise least often.</p>
      </section>

      <section id="by-planet" className="mt-12">
        <h2 className={H2}>How common is each chart ruler?</h2>
        <p className={P}>Under the traditional scheme, the seven rulers are not equally common, because Mercury, Venus, Mars, Jupiter and Saturn each rule two signs while the Sun and Moon rule one. Here is the share of births with each, measured across {CR_N.toLocaleString("en-US")} births from 1950 to 2025 at the latitude of New York.</p>
        <div className="mt-6 overflow-x-auto"><table className="w-full min-w-[320px] text-left text-sm"><thead><tr className="border-b border-[var(--line)] text-[var(--muted)]"><th className={TH}>Chart ruler</th><th className={TH}>Share of births</th><th className={TH}>Rising signs</th></tr></thead><tbody>
          {Object.entries(CR_RULER).sort((a, b) => b[1] - a[1]).map(([p, v]) => (
            <tr key={p} className="border-b border-white/5"><td className="py-2 pr-3">{p}</td><td className="py-2 pr-3">{f1(v)}%</td><td className="py-2 pr-3">{SIGNS.filter((_, i) => TRAD[i] === p).join(", ")}</td></tr>
          ))}
        </tbody></table></div>
        <div className="mt-6 space-y-4">
          {PLANET.map(([p, t]) => (<p key={p} className={P}><strong className="text-white">{p}.</strong> {t}</p>))}
        </div>
      </section>

      <section id="houses" className="mt-12">
        <h2 className={H2}>Your chart ruler in the 12 houses</h2>
        <p className={P}>The house of your chart ruler is the most useful single fact about it. It names the area of life your chart steers toward. The twelve readings below use whole sign houses, where your Rising sign is the 1st house. Astrologers differ on house systems, so see the <Link href="/house-calculator" className={A}>house calculator</Link> to compare your own.</p>
        <div className="mt-6 space-y-4">
          {HOUSE.map((t, i) => (
            <div key={i} className="border-t border-white/10 pt-4">
              <h3 className="font-display text-xl">Chart ruler in the {ORD[i]} house</h3>
              <p className={P}>{t}</p>
            </div>
          ))}
        </div>
        <p className={P}>Across our sample, the ruler lands in each of the twelve houses at close to an even rate, from {Math.min(...CR_HOUSE).toFixed(1)} percent to {Math.max(...CR_HOUSE).toFixed(1)} percent, so no house placement is rare. Measured by type, the ruler fell in an angular house (1st, 4th, 7th or 10th) {CR_ANG[0].toFixed(1)} percent of the time, a succedent house {CR_ANG[1].toFixed(1)} percent and a cadent house {CR_ANG[2].toFixed(1)} percent. Angular is read as the most visible and active, and cadent as the most inward or indirect.</p>
      </section>

      <section id="dignity" className="mt-12">
        <h2 className={H2}>Chart ruler by sign: dignity and strength</h2>
        <p className={P}>The sign your chart ruler occupies changes how easily it works. Traditional astrology names four conditions. A planet in its own sign is in <strong className="text-white">domicile</strong> and works at home. In its <strong className="text-white">exaltation</strong> sign it is honoured. In its <strong className="text-white">detriment</strong> sign (opposite its own) it is awkward, and in its <strong className="text-white">fall</strong> sign (opposite its exaltation) it is weakened. Everywhere else it is <strong className="text-white">peregrine</strong>, which is simply neutral.</p>
        <div className="mt-6 overflow-x-auto"><table className="w-full min-w-[520px] text-left text-sm"><thead><tr className="border-b border-[var(--line)] text-[var(--muted)]"><th className={TH}>Planet</th><th className={TH}>Domicile</th><th className={TH}>Exaltation</th><th className={TH}>Detriment</th><th className={TH}>Fall</th></tr></thead><tbody>
          {DIGN.map((r) => (<tr key={r[0]} className="border-b border-white/5">{r.map((c, j) => (<td key={j} className="py-2 pr-3">{c}</td>))}</tr>))}
        </tbody></table></div>
        <p className={P}>In our sample, the traditional chart ruler was in domicile in {f1(CR_DIG.dom)} percent of births, exalted in {f1(CR_DIG.exalt)} percent, in detriment in {f1(CR_DIG.detr)} percent and in fall in {f1(CR_DIG.fall)} percent. The other {f1(CR_DIG.peregrine)} percent were peregrine. So most chart rulers are in a neutral sign, and a ruler in dignity or in difficulty is a feature worth noting, not an everyday condition.</p>
        <p className={P}>A ruler in domicile or exaltation is usually read as a chart that runs smoothly and plays to its strengths. A ruler in detriment or fall is read as a chart that has to work harder for the same result, which often builds skill. Neither condition is a verdict on a life. The sign shows the style, the house shows the area and the aspects show who else is involved.</p>
        <h3 className={H3}>Retrograde chart rulers</h3>
        <p className={P}>A retrograde ruler is read as a chart whose main planet turns its energy inward before it expresses outwardly. How often it happens depends on the planet. Among charts where the ruler is Mercury, {f1(CR_RETRO.Mercury)} percent had it retrograde. For Venus it was {f1(CR_RETRO.Venus)} percent, Mars {f1(CR_RETRO.Mars)} percent, Jupiter {f1(CR_RETRO.Jupiter)} percent and Saturn {f1(CR_RETRO.Saturn)} percent. The Sun and Moon never retrograde. Check your own with the <Link href="/natal-retrograde-calculator" className={A}>natal retrograde calculator</Link>.</p>
      </section>

      <section id="dispositors" className="mt-12">
        <h2 className={H2}>Following the chain: dispositors and mutual reception</h2>
        <p className={P}>Your chart ruler sits in a sign, and that sign has its own ruler. That planet is called the dispositor. You can keep following the chain: the chart ruler is in Taurus, so it is disposed by Venus, and Venus sits in a sign ruled by another planet, and so on. The chain ends in one of three ways.</p>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-[1.8] text-[#d8d3e6]">
          <li><strong className="text-white">A final dispositor</strong> is a planet in its own sign. It ends the chain, and it is read as the most self-sufficient planet in the chart. This happened in {f1(CR_CHAIN.final)} percent of births in our sample.</li>
          <li><strong className="text-white">A mutual reception loop</strong> is two planets each in the sign the other rules, for example Venus in Aries and Mars in Taurus. They support each other. This happened in {f1(CR_CHAIN.mutual)} percent of births.</li>
          <li><strong className="text-white">A longer loop</strong> of three planets that point to each other in a circle. This happened in {f1(CR_CHAIN.cycle3)} percent of births.</li>
        </ul>
        <p className={P}>The chain shows who your chart ruler answers to. A chart ruler that ends in a strong final dispositor has a clear line of command, and one caught in a loop shares its authority across several planets. This is an advanced layer, and the traditional table above is enough to start. Our chain counts use the seven traditional planets only.</p>
      </section>

      <section id="birth-time" className="mt-12">
        <h2 className={H2}>How much does birth time matter for your chart ruler?</h2>
        <p className={P}>A great deal, and more than for any other placement in this series. The Rising sign changes about every two hours, and since the chart ruler comes straight from it, a wrong ruler means a wrong reading. Neighbouring signs almost always have different rulers (the one traditional exception is Capricorn and Aquarius, both ruled by Saturn), so nearly every sign boundary changes the planet.</p>
        <p className={P}>The signs also do not take equal time. In the northern hemisphere Pisces, Aries, Taurus and Aquarius rise quickly and Leo to Scorpio rise slowly, and the gap widens the further north you are. The table shows how many hours each sign stays on the Ascendant at five latitudes.</p>
        <div className="mt-6 overflow-x-auto"><table className="w-full min-w-[560px] text-left text-sm"><thead><tr className="border-b border-[var(--line)] text-[var(--muted)]"><th className={TH}>Rising sign</th>{lats.map((l) => (<th key={l} className={TH}>{latName[l]}</th>))}</tr></thead><tbody>
          {SIGNS.map((s, i) => (<tr key={s} className="border-b border-white/5"><td className="py-2 pr-3">{s}</td>{lats.map((l) => (<td key={l} className="py-2 pr-3">{CR_HOURS[l][i].toFixed(2)} h</td>))}</tr>))}
        </tbody></table></div>
        <p className={P}>At Oslo, Aries is on the Ascendant for only {CR_HOURS["60"][0].toFixed(2)} hours, while Virgo lasts {CR_HOURS["60"][5].toFixed(2)} hours. That means a birth time off by 10 minutes is much riskier for an Aries or Pisces Rising than for a Virgo or Libra Rising.</p>
        <p className={P}>The next table gives the chance that a birth time error changes the Rising sign, and so in nearly every case the chart ruler, measured on random births at each latitude.</p>
        <div className="mt-6 overflow-x-auto"><table className="w-full min-w-[480px] text-left text-sm"><thead><tr className="border-b border-[var(--line)] text-[var(--muted)]"><th className={TH}>Time error</th>{lats.map((l) => (<th key={l} className={TH}>{latName[l]}</th>))}</tr></thead><tbody>
          {minutes.map((mn) => (<tr key={mn} className="border-b border-white/5"><td className="py-2 pr-3">{mn} min</td>{lats.map((l) => (<td key={l} className="py-2 pr-3">{CR_FLIP[l][mn].toFixed(1)}%</td>))}</tr>))}
        </tbody></table></div>
        <p className={P}>At New York, a 4 minute error changes the ruler in about {CR_FLIP["40.7"]["4"].toFixed(0)} percent of births, 10 minutes in about {CR_FLIP["40.7"]["10"].toFixed(0)} percent, and 30 minutes in about {CR_FLIP["40.7"]["30"].toFixed(0)} percent. If your certificate says a round time such as 3:00 or the time was rounded by a hospital, treat the ruler as likely but not certain. A birth certificate time is best, and the <Link href="/birth-chart" className={A}>birth chart calculator</Link> shows how the rest of the chart holds up if you test a few times either side.</p>
      </section>

      <section id="compare" className="mt-12">
        <h2 className={H2}>Chart ruler vs Sun sign ruler vs dominant planet</h2>
        <p className={P}>Three terms get mixed up, and the results pages for this topic often mix them too.</p>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-[1.8] text-[#d8d3e6]">
          <li><strong className="text-white">Chart ruler:</strong> the ruler of your Rising sign. It needs a birth time and is fixed by definition.</li>
          <li><strong className="text-white">Sun sign ruler:</strong> the ruler of your Sun sign, for example Mercury for Gemini. It needs only a birth date. Some websites call this your ruling planet, but it is a different thing. Find your Sun sign with the <Link href="/sun-sign-calculator" className={A}>Sun sign calculator</Link>.</li>
          <li><strong className="text-white">Dominant planet:</strong> the planet that scores highest by a method of weighting, for example by angularity, dignity, aspects and house. Different astrologers use different methods, so the result varies. It may be the same as the chart ruler, but it often is not.</li>
        </ul>
        <p className={P}>If you only know your birth date, you cannot find your chart ruler. You can still check the Sun and Moon rulers, and the <Link href="/big-3" className={A}>Big 3 calculator</Link> shows all three together.</p>
        <h3 className={H3}>Does the chart ruler change if you move?</h3>
        <p className={P}>Not in the natal chart. Your birth chart is calculated for where you were born, so the ruler stays fixed. In relocation astrology, the Rising sign changes with the city you stand in, and so does the planet that rules it. If you are curious how that looks on a map, try the <Link href="/astrocartography-calculator" className={A}>astrocartography calculator</Link>.</p>
      </section>

      <section id="method" className="mt-12">
        <h2 className={H2}>How we calculate it</h2>
        <p className={P}>The Rising sign comes from the Swiss Ephemeris, a professional astronomical library, using your date, local time and place. The planets are tropical longitudes, the same zodiac used in standard Western astrology. Houses in the readings above are whole sign houses. The statistics on this page come from our own runs on random birth moments between 1950 and 2025, with {CR_N.toLocaleString("en-US")} charts for the placement tables at New York and 6,000 for each latitude in the birth time tables. Samples this size are accurate to roughly a fraction of a percentage point, so read the figures as close approximations.</p>
        <p className={P}>Astrology is a tradition of interpretation. The positions are measurable and the meanings are symbolic, and we offer the meanings for reflection and entertainment, not as predictions. See <Link href="/astrology" className={A}>all of our astrology tools</Link> to keep going.</p>
      </section>
    </>
  );
}
