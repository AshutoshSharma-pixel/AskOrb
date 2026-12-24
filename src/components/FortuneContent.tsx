import Link from "next/link";
import { PF } from "@/lib/fortuneData";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const A = "underline underline-offset-4";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const pct = (v: number) => v.toFixed(1) + "%";
const ord = (n: number) => n + (n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th");
const CITIES = PF.cities as unknown as Record<string, { dayPct: number; change15: number }>;
const PH = PF.phaseHouse as unknown as Record<"day" | "night", Record<string, [number, number][]>>;
const houses = (x: [number, number][]) => x.map(([h, v]) => `${ord(h)} (${v.toFixed(0)}%)`).join(" or ");

const SIGNS: [string, string, string][] = [
  ["Aries", "Mars", "Gains through initiative, competition and starting things yourself."],
  ["Taurus", "Venus", "Ease through patience, comfort, good materials and steady income."],
  ["Gemini", "Mercury", "Gains through talking, writing, trading and learning fast."],
  ["Cancer", "Moon", "Well-being rooted in home, family, food and looking after people."],
  ["Leo", "Sun", "Gains through visibility, generosity and work with your name on it."],
  ["Virgo", "Mercury", "Ease through useful skills, good routines and attention to detail."],
  ["Libra", "Venus", "Gains through partners, agreements, taste and fair dealing."],
  ["Scorpio", "Mars", "Resources through depth, research, shared money and nerve under pressure."],
  ["Sagittarius", "Jupiter", "Gains through travel, teaching, publishing and big-picture plans."],
  ["Capricorn", "Saturn", "Slow, durable gains through structure, responsibility and time."],
  ["Aquarius", "Saturn", "Gains through networks, ideas, technology and groups."],
  ["Pisces", "Jupiter", "Ease through imagination, compassion, art and quiet service."],
];
const HOUSES: [number, string][] = [
  [1, "The body and self. Fortune follows your own efforts and presence."],
  [2, "Money and possessions. Income and practical resources."],
  [3, "Siblings, neighbours, short trips, writing and everyday talk."],
  [4, "Home, family, land and property; things that come through roots."],
  [5, "Children, creativity, pleasure and play."],
  [6, "Daily work, service, routines and health habits; gains through effort."],
  [7, "Partners and open dealings; gains through other people."],
  [8, "Shared money, debts, inheritance and crisis."],
  [9, "Travel, study, belief and foreign places."],
  [10, "Career, status and public achievement."],
  [11, "Friends, allies, groups and hoped-for gains. Traditionally a strong place."],
  [12, "Retreat, behind-the-scenes work and hidden matters. Gains may come privately."],
];
const LOTS: [string, string, string][] = [
  ["Fortune", "Asc + Moon − Sun", "Asc + Sun − Moon"],
  ["Spirit", "Asc + Sun − Moon", "Asc + Moon − Sun"],
  ["Eros", "Asc + Venus − Spirit", "Asc + Spirit − Venus"],
  ["Necessity", "Asc + Fortune − Mercury", "Asc + Mercury − Fortune"],
  ["Courage", "Asc + Fortune − Mars", "Asc + Mars − Fortune"],
  ["Victory", "Asc + Jupiter − Spirit", "Asc + Spirit − Jupiter"],
  ["Nemesis", "Asc + Fortune − Saturn", "Asc + Saturn − Fortune"],
];

const PLANETS: [string, string][] = [
  ["Sun", "Gains through being yourself, visibility and leadership."],
  ["Moon", "Well-being tied to home, family and how settled you feel."],
  ["Mercury", "Resources through words, trade, skills and contacts."],
  ["Venus", "Ease through relationships, taste and pleasure. Traditionally a helpful contact."],
  ["Mars", "Gains through effort and courage, with some friction or haste."],
  ["Jupiter", "Generosity, growth and good timing. The most welcome contact of all."],
  ["Saturn", "Slow gains that last, often after a delay."],
  ["Uranus", "Income or circumstances that change suddenly."],
  ["Neptune", "Gains through art, care or imagination; keep an eye on the details."],
  ["Pluto", "Deep changes in resources, and a strong will to rebuild."],
];

export default function FortuneContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "What it is"], ["key-facts", "Key facts"], ["formula", "Formula"], ["sect", "Day vs night"], ["phase", "Lunar phase and house"], ["signs", "Signs"], ["houses", "Houses"],
          ["ruler", "Ruler"], ["planets", "Planets on Fortune"], ["timing", "Transits"], ["spirit", "Lot of Spirit"], ["systems", "House systems"], ["birth-time", "Birth time"], ["read", "How to read it"], ["history", "History"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What a Western Part of Fortune calculator shows</h2>
        <p className={P}>
          The Part of Fortune, also called the Lot of Fortune or Pars Fortunae, is a calculated point built from three parts of your chart: the Ascendant, the Sun and the Moon. It is not a planet. Traditional astrologers read it as the body, health and material circumstances, the things that happen to you; modern astrologers often add a sense of ease and natural flow. This calculator gives its sign, degree and house, says whether you have a day or a night chart, applies the matching formula, and shows the Lot of Spirit, the ruler of Fortune and your lunar phase.
        </p>
        <p className={P}>
          Positions come from the Swiss Ephemeris in the Western tropical zodiac. We also ran {(PF.N * 6).toLocaleString("en-US")} random birth moments across six cities to answer questions most guides only describe: how often the day and night formulas disagree, how your birth Moon phase decides the house, and how sensitive the point is to birth time.
        </p>
      </section>

      <section id="key-facts">
        <h2 className={H2}>Key facts from our data</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li>About half of all births are night births (Sun below the horizon), at every latitude we tested.</li>
          <li>For night births, the day-only formula that some programs use puts Fortune in a different sign {pct(PF.nightWrongSign)} of the time.</li>
          <li>Your lunar phase at birth sets the house: a New Moon birth puts Fortune in or near the 1st house and a Full Moon birth in or near the 7th.</li>
          <li>A 15-minute error in birth time moves Fortune into a different sign about {pct(CITIES.London.change15)} of the time.</li>
          <li>In London, Fortune&apos;s Placidus house differs from its Whole Sign house for {pct(PF.placidusVsWholeLondon)} of charts.</li>
          <li>Each of the 12 signs and 12 Whole Sign houses holds Fortune for about 8% of births, so no placement is rare.</li>
        </ul>
      </section>

      <section id="formula">
        <h2 className={H2}>The Part of Fortune formula</h2>
        <p className={P}>
          Fortune takes the distance between the two lights, the Sun and the Moon, and measures it from the Ascendant. Which way you measure depends on sect, whether the Sun was above or below the horizon at birth:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li><strong>Day chart</strong> (Sun above the horizon, Placidus houses 7 to 12): Fortune = Ascendant + Moon − Sun.</li>
          <li><strong>Night chart</strong> (Sun below the horizon, houses 1 to 6): Fortune = Ascendant + Sun − Moon.</li>
        </ul>
        <p className={P}>
          Work in absolute degrees, 0 for 0° Aries up to 359 for 29° Pisces, then add or subtract 360 to land between 0 and 360. Example: Ascendant 15° Libra (195), Sun 10° Capricorn (280), Moon 25° Gemini (85), Sun below the horizon so it is a night chart. Fortune = 195 + 280 − 85 = 390, minus 360 = 30, which is 0° Taurus. The day formula would give 195 + 85 − 280 = 0, which is 0° Aries, a different sign.
        </p>
      </section>

      <section id="sect">
        <h2 className={H2}>Day chart or night chart?</h2>
        <p className={P}>
          A chart is a day chart if the Sun sits anywhere from the Descendant up through the Midheaven to the Ascendant. Clock time is only a rough guide: in summer at high latitudes a 9 pm birth can still be a day chart, and in winter a 5 pm birth can be a night chart. The calculator checks the Sun against your actual horizon.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Birthplace</th><th className={TH}>Day births</th><th className={TH}>Sign changes with 15 min error</th></tr></thead>
            <tbody>{Object.entries(CITIES).map(([c, v]) => <tr key={c} className="border-t border-white/10"><td className={TD}>{c}</td><td className={TD}>{pct(v.dayPct)}</td><td className={TD}>{pct(v.change15)}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Using the wrong formula is the most common reason two websites disagree. For night births the two formulas reflect each other across the Ascendant, so they almost never land in the same sign: in our data they disagreed {pct(PF.nightWrongSign)} of the time. About {pct(PF.sunNearHorizon1)} of births have the Sun within 1° of the horizon; for them the birth time decides the sect, and the calculator warns you.
        </p>
      </section>

      <section id="phase">
        <h2 className={H2}>Your birth Moon phase decides Fortune&apos;s house</h2>
        <p className={P}>
          Because Fortune sits the same distance from the Ascendant as the Moon is from the Sun, your lunar phase at birth fixes its Whole Sign house almost exactly. By day the distance is counted forward from the Ascendant, by night backward. Here are the most likely houses for each phase:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Birth Moon phase</th><th className={TH}>Day chart</th><th className={TH}>Night chart</th></tr></thead>
            <tbody>{Object.keys(PH.day).map((p) => <tr key={p} className="border-t border-white/10"><td className={TD}>{p}</td><td className={TD}>{houses(PH.day[p])}</td><td className={TD}>{houses(PH.night[p])}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          So New Moon babies have Fortune near the Ascendant, joining body and circumstance, and Full Moon babies have it near the Descendant, where gains come through other people. Find your phase with the <Link href="/moon-sign" className={A}>Moon sign calculator</Link> or the <Link href="/moon-phase-calendar" className={A}>moon phase calendar</Link>.
        </p>
      </section>

      <section id="signs">
        <h2 className={H2}>Part of Fortune in each sign</h2>
        <p className={P}>The sign describes the style in which resources and well-being tend to arrive. Read it together with its ruling planet.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Sign</th><th className={TH}>Ruler</th><th className={TH}>Theme</th></tr></thead>
            <tbody>{SIGNS.map(([s, r, t]) => <tr key={s} className="border-t border-white/10"><td className={TD}>{s}</td><td className={TD}>{r}</td><td className={TD}>{t}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="houses">
        <h2 className={H2}>Part of Fortune in each house</h2>
        <p className={P}>The house shows the area of life where circumstances, gains and physical well-being tend to concentrate.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>House</th><th className={TH}>Where Fortune shows up</th></tr></thead>
            <tbody>{HOUSES.map(([h, t]) => <tr key={h} className="border-t border-white/10"><td className={TD}>{ord(h)}</td><td className={TD}>{t}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Traditional astrologers saw the 6th, 8th and 12th as harder places for Fortune, and the angles (1st, 4th, 7th, 10th) and the 11th as stronger. Modern readers treat every house as workable. There is no bad placement, only a different route.
        </p>
      </section>

      <section id="ruler">
        <h2 className={H2}>The ruler of Fortune</h2>
        <p className={P}>
          The planet ruling Fortune&apos;s sign, the Lord of Fortune, is read as the agent that delivers it. Check its sign, house and aspects: a well-placed ruler suggests resources flow with less friction, a strained one that they take more work. The calculator uses the traditional rulers, so Scorpio Fortune is ruled by Mars, Aquarius by Saturn and Pisces by Jupiter.
        </p>
        <p className={P}>
          Some traditional astrologers also treat Fortune as a second Ascendant and count houses from it. In that scheme the 10th sign from Fortune is a place of action and the 11th the place of acquisition, and planets there are read as especially productive.
        </p>
      </section>

      <section id="planets">
        <h2 className={H2}>Planets conjunct the Part of Fortune</h2>
        <p className={P}>
          A planet beside Fortune colours how resources and well-being reach you. In 6,000 random charts, 15.3% had a planet within 3° of Fortune and 24.0% within 5°. Older astrologers counted any planet in the same sign, which applies to 53.4% of people: 15.9% had Venus or Jupiter there, read as support, and 15.7% had Mars or Saturn, read as a test.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Planet with Fortune</th><th className={TH}>Traditional reading</th></tr></thead>
            <tbody>{PLANETS.map(([p, t]) => <tr key={p} className="border-t border-white/10"><td className={TD}>{p}</td><td className={TD}>{t}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Nearly half of all charts have no planet in Fortune&apos;s sign. That is not a lack of luck. It simply puts more weight on the ruler.
        </p>
      </section>

      <section id="timing">
        <h2 className={H2}>Transits to the Part of Fortune</h2>
        <p className={P}>
          Because Fortune is a point and not a body, most astrologers only count transits that land right on it. Jupiter does so about every 12 years and spends around 24 days within 1°, retrograde passes included. It is read as an opening: help, growth or a welcome offer. Saturn arrives two or three times in 80 years and stays about two months, read as a period of building slowly and living within your means. Uranus usually comes once in a lifetime, for five to six months in total, and is linked with a change of circumstances.
        </p>
        <p className={P}>
          Treat these as times to review money, health habits and living conditions, not as forecasts of a windfall or a loss. The <Link href="/transit-calculator" className={A}>transit calculator</Link> shows where the planets are on any date.
        </p>
      </section>

      <section id="spirit">
        <h2 className={H2}>Lot of Fortune vs Lot of Spirit</h2>
        <p className={P}>
          The Lot of Spirit uses the same three points with the formula reversed: by day Ascendant + Sun − Moon, by night Ascendant + Moon − Sun. Fortune is the Moon&apos;s lot, about the body and what happens to you; Spirit is the Sun&apos;s lot, about intention, action and what you make happen. They always mirror each other across the Ascendant, so Fortune plus Spirit equals twice your Ascendant degree. They share a sign in only {pct(PF.spiritSame)} of charts, mostly births near a New or Full Moon.
        </p>
        <p className={P}>Fortune and Spirit head the seven Hermetic lots:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Lot</th><th className={TH}>Day formula</th><th className={TH}>Night formula</th></tr></thead>
            <tbody>{LOTS.map(([l, d, n]) => <tr key={l} className="border-t border-white/10"><td className={TD}>{l}</td><td className={TD}>{d}</td><td className={TD}>{n}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="systems">
        <h2 className={H2}>Whole Sign or Placidus houses?</h2>
        <p className={P}>
          The lots come from Hellenistic astrology, which counted houses by whole signs, so the calculator shows Fortune&apos;s Whole Sign house first and the Placidus house alongside. The choice matters: in our London sample the two systems put Fortune in different houses {pct(PF.placidusVsWholeLondon)} of the time, because Placidus houses are uneven at that latitude. Compare both on the <Link href="/house-calculator" className={A}>house calculator</Link>.
        </p>
      </section>

      <section id="birth-time">
        <h2 className={H2}>How accurate does your birth time need to be?</h2>
        <p className={P}>
          Fortune moves with the Ascendant, roughly a degree every four minutes, plus a little for the Moon&apos;s motion. In every city we tested, a 15-minute error changed its sign about 14% of the time, and a birth near sunrise or sunset can also flip the formula. Use the time on your birth record. Without a birth time the Part of Fortune cannot be found; your <Link href="/rising-sign" className={A}>rising sign</Link> needs the same accuracy.
        </p>
      </section>

      <section id="read">
        <h2 className={H2}>How to read your Part of Fortune in five steps</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li><strong>Check the formula.</strong> Day or night chart, and whether the Sun was near the horizon.</li>
          <li><strong>House first.</strong> The area of life where circumstances and gains gather.</li>
          <li><strong>Then the sign.</strong> The style in which they arrive.</li>
          <li><strong>Find the ruler.</strong> Its sign, house and aspects show how easily Fortune is delivered.</li>
          <li><strong>Look for contacts.</strong> Planets in the same sign or close to Fortune, especially Venus or Jupiter, are read as supportive; Mars or Saturn as testing. The <Link href="/aspect-calculator" className={A}>aspect calculator</Link> lists them.</li>
        </ol>
      </section>

      <section id="history">
        <h2 className={H2}>Where the Part of Fortune comes from</h2>
        <p className={P}>
          Lots were already established in Hellenistic astrology by the 1st century CE, in the work of Dorotheus of Sidon, and Vettius Valens used Fortune and Spirit for timing in the 2nd century. Medieval Arabic astrologers multiplied them; Abu Ma&apos;shar described dozens, which is why they are often called Arabic parts. The night reversal has been argued over since antiquity: Ptolemy described a single formula and William Lilly followed him, while Valens and most modern traditional astrologers reverse it at night. This calculator follows the reversal and shows which formula it used.
        </p>
      </section>

      <section id="myths">
        <h2 className={H2}>Part of Fortune myths, checked</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li><strong>&quot;It shows how rich you will be.&quot;</strong> No. The older meaning is the body and circumstances. Nothing in a chart predicts wealth or a lottery win.</li>
          <li><strong>&quot;Everyone uses the same formula.&quot;</strong> Many programs ignore the night reversal, which changes the sign for most night births.</li>
          <li><strong>&quot;A planet opposite Fortune is on the Lot of Spirit.&quot;</strong> Rarely. The two lots mirror each other across the Ascendant, not across the chart. Spirit fell within 5° of the point opposite Fortune in only 2.9% of charts.</li>
          <li><strong>&quot;Someone&apos;s planet on your Fortune makes them lucky for you.&quot;</strong> It is a pleasant contact, and an ordinary one: 20.4% of random pairs have a Sun, Moon, Venus or Jupiter within 5° of the other&apos;s Fortune.</li>
        </ul>
      </section>

      <section id="method">
        <h2 className={H2}>Method and sample size</h2>
        <p className={P}>
          For each of six birthplaces we drew {PF.N.toLocaleString("en-US")} random birth moments between {PF.years} and computed the Sun, Moon, Ascendant and Placidus houses with the Swiss Ephemeris in the tropical zodiac. Sect follows the Sun&apos;s position relative to the Ascendant and Descendant. Lunar phases are eight 45° sectors of the Sun-Moon distance centred on the New Moon. Birth-time sensitivity compares each chart with the same chart 15 minutes later. Planet contacts use a further 6,000 random births in London, New York and Los Angeles, and pair figures use 2,000 random couples. These figures describe the method; they make no claim that the Part of Fortune predicts wealth or health.
        </p>
      </section>
    </div>
  );
}
