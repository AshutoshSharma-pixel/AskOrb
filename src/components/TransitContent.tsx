import Link from "next/link";
import { TR } from "@/lib/transitData";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const A = "underline underline-offset-4";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const pct = (v: number) => v.toFixed(1) + "%";
const EP = TR.ep as unknown as Record<string, { N: number; one: number; three: number; five: number; d1: number; d3: number; span: number; d3max: number }>;
const AGES = TR.ages as unknown as Record<string, { saturnReturn: number; uranusOpp: number; neptuneSq: number; plutoSq: number; plutoSqRange: number[]; chironReturn: number }>;
const D = TR.day;
const SG = TR.signs;
const months = (d: number) => (d < 60 ? `${d} days` : `${(d / 30.44).toFixed(1)} months`);
const wk = (d: number) => (d < 14 ? `${d} days` : `${Math.round(d / 7)} weeks`);

const MEANING: [string, string, string][] = [
  ["Jupiter", "Growth, confidence, opportunity, travel and learning.", "Often a time when doors open or a situation expands. It can also mean overdoing it."],
  ["Saturn", "Structure, responsibility, limits, maturity and hard work.", "Tests what is solid. Things that are built during a Saturn transit tend to last."],
  ["Uranus", "Change, freedom, surprise and breaking patterns.", "Sudden shifts, restlessness and a strong urge to do things differently."],
  ["Neptune", "Dreams, sensitivity, spirituality and uncertainty.", "Boundaries blur. Good for creativity and compassion, weaker for clear decisions."],
  ["Pluto", "Power, depth, endings and transformation.", "Slow, deep change. Something old has to go so something truer can take its place."],
  ["Chiron", "Old wounds and the skills that grow from them.", "Tender spots come up so they can be understood and healed."],
  ["North Node", "Direction and growth over roughly eighteen months per sign.", "Points to an area of life that asks for new effort."],
];

const POINTS: [string, string][] = [
  ["Sun", "Identity, vitality and direction. Transits here are felt as changes in how you see yourself and what you want to do with your life. A Saturn transit to the Sun often coincides with taking on more responsibility; a Jupiter transit with more confidence and visibility."],
  ["Moon", "Feelings, home, family and the body. Transits to the Moon tend to show up in mood, living situation and close relationships. Neptune here can make emotions hazy; Uranus can bring sudden changes at home."],
  ["Mercury", "Thinking, learning, writing and conversation. Transits here affect study, contracts, travel plans and how you communicate. Saturn on Mercury favours serious study; Uranus brings new ideas quickly."],
  ["Venus", "Love, friendship, pleasure, taste and money. Transits to Venus are among the most quoted for relationships. Jupiter here is usually welcome; Saturn asks what a relationship or budget is really worth; Pluto deepens attachments."],
  ["Mars", "Energy, drive, anger and courage. Transits to Mars raise or lower your energy and change how you deal with conflict. Uranus on Mars can feel restless or impulsive, so it helps to slow down around physical risk."],
  ["Ascendant", "Your body, appearance and approach to life. A slow planet crossing the Ascendant often marks a fresh start or a change in how others see you. This needs an accurate birth time."],
  ["Midheaven", "Career, reputation and public direction. Transits to the Midheaven tend to coincide with job changes, promotions or a new sense of vocation. This also needs an accurate birth time."],
];

export default function TransitContent() {
  const sat = EP.Saturn, jup = EP.Jupiter, ura = EP.Uranus, nep = EP.Neptune, plu = EP.Pluto;
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[
          ["quick-answer", "What it is"], ["key-facts", "Key facts"], ["read", "How to read transits"], ["matter", "Which matter most"],
          ["duration", "How long they last"], ["retrograde", "Three passes"], ["speed", "Planet speeds"], ["planets", "Planet meanings"],
          ["natal", "Transits to each point"], ["life", "Big life transits"], ["houses", "Transits through houses"], ["dates", "Past and future dates"], ["vs", "Transits vs progressions"], ["orbs", "Orbs"], ["method", "Method"],
        ].map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What a Western transit calculator shows</h2>
        <p className={P}>
          A transit is the position of a planet in the sky today compared with your birth chart. When a moving planet forms an aspect to one of your natal planets or angles, astrologers say that part of your chart is being activated. This calculator places today&apos;s sky, or the sky on any date you choose, over your birth chart and lists every aspect within 3 degrees, tightest first, plus the house each slow planet is moving through.
        </p>
        <p className={P}>
          Everything here is Western and tropical, calculated with the Swiss Ephemeris. Most transit pages explain the idea in general terms. To give real numbers, we tracked every slow planet across every degree of the zodiac from {TR.epYears} and measured thousands of random birth charts on random days. The tables below show how long transits actually last, how often a planet hits the same point three times, and at what age the big life transits arrive for each generation. Pair it with your <Link href="/birth-chart" className={A}>birth chart</Link> to see the natal side.
        </p>
      </section>

      <section id="key-facts">
        <h2 className={H2}>Transit key facts</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li>On an average day, a birth chart has about {D.avg3} slow-planet aspects within 3 degrees and {D.avg1} within 1 degree.</li>
          <li>{pct(100 - D.zero1Pct)} of days have at least one slow-planet aspect within 1 degree. Quiet days with none are rare.</li>
          <li>On {pct(D.outerHardPct)} of days, Uranus, Neptune or Pluto makes a conjunction, square or opposition within 1 degree to a personal planet or angle.</li>
          <li>Saturn returns to its own birth position at about age {AGES["1980"].saturnReturn}, whatever decade you were born in.</li>
          <li>Saturn touches a natal point three times in {pct(sat.three)} of contacts, because of its retrograde loop.</li>
          <li>Neptune and Pluto always cross a natal degree at least three times, and five times in about a quarter of cases.</li>
          <li>The age of the Pluto square ranges from the mid thirties to about sixty depending on birth year.</li>
        </ul>
      </section>

      <section id="read">
        <h2 className={H2}>How to read your transits, step by step</h2>
        <p className={P}>Every transit has four parts. Read them together rather than one at a time.</p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li><strong>The transiting planet</strong> sets the theme, such as growth for Jupiter or pressure for Saturn.</li>
          <li><strong>The natal point</strong> it touches shows which part of you is involved: the Sun for identity, the Moon for feelings, Venus for love and money, the Midheaven for career.</li>
          <li><strong>The aspect</strong> describes the tone. A conjunction merges, a square and an opposition press for change, a trine and a sextile make things easier.</li>
          <li><strong>The house</strong> the transiting planet moves through shows the area of daily life where it plays out. You can see the houses in your chart with the <Link href="/house-calculator" className={A}>house calculator</Link>.</li>
        </ol>
        <p className={P}>
          Then check timing. A transit builds as it approaches the exact degree (applying) and fades as it moves away (separating). Most people feel a slow-planet transit most strongly within about one degree of exact, which is why the duration table below uses both 1 and 3 degree windows.
        </p>
      </section>

      <section id="matter">
        <h2 className={H2}>Which transits matter most</h2>
        <p className={P}>
          Because every chart has several aspects active at any time, the skill is choosing which to watch. Our sample of {D.n.toLocaleString("en-US")} charts on random days found a median of {D.med3} slow-planet aspects within 3 degrees, and as many as {D.max3} on a busy day. Three filters help.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li><strong>Slow planets first.</strong> Jupiter, Saturn, Uranus, Neptune and Pluto set the themes of months and years. The Sun, Mercury, Venus and Mars pass in days and act as triggers.</li>
          <li><strong>Angles and lights.</strong> Contacts to the Ascendant, Midheaven, Sun and Moon tend to be the most noticeable.</li>
          <li><strong>Hard aspects and tight orbs.</strong> Conjunctions, squares and oppositions within one degree are the ones most people notice. On {pct(D.satHardPct)} of days Saturn is making one of these to a personal planet or angle.</li>
        </ul>
      </section>

      <section id="duration">
        <h2 className={H2}>How long does a transit last</h2>
        <p className={P}>
          It depends on the planet and on retrograde motion. We tracked each slow planet over every half degree of the zodiac from {TR.epYears} and measured each contact with a fixed natal degree.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Transiting planet</th><th className={TH}>One pass</th><th className={TH}>Three passes</th><th className={TH}>Five passes</th><th className={TH}>Typical days within 1°</th><th className={TH}>Typical days within 3°</th><th className={TH}>Longest within 3°</th></tr></thead>
            <tbody>
              {(["Jupiter", "Saturn", "Uranus", "Neptune", "Pluto", "Chiron"] as const).map((b) => {
                const e = EP[b];
                return <tr key={b} className="border-b border-white/5"><td className={TD}>{b}</td><td className={TD}>{pct(e.one)}</td><td className={TD}>{pct(e.three)}</td><td className={TD}>{pct(e.five)}</td><td className={TD}>{months(e.d1)}</td><td className={TD}>{months(e.d3)}</td><td className={TD}>{months(e.d3max)}</td></tr>;
              })}
            </tbody>
          </table>
        </div>
        <p className={P}>
          A Jupiter transit within one degree usually lasts about {jup.d1} days. Saturn varies most: a single pass is brief, but a triple pass keeps it near your natal point for months, so the typical figure is about {months(sat.d1)}. Uranus stays within one degree for about {months(ura.d1)}, while Neptune and Pluto sit within one degree for close to a year ({months(nep.d1)} and {months(plu.d1)}) and within three degrees for nearly three years.
        </p>
      </section>

      <section id="retrograde">
        <h2 className={H2}>Why a transit often happens three times</h2>
        <p className={P}>
          Seen from Earth, every planet except the Sun and Moon appears to move backwards for part of each year. A slow planet can reach your natal degree, turn retrograde and cross it again, then turn direct and cross it a third time. Astrologers often describe the first pass as raising an issue, the second as reworking it, and the third as resolving it.
        </p>
        <p className={P}>
          In our data that happens in {pct(jup.three)} of Jupiter contacts, {pct(sat.three)} of Saturn contacts and {pct(ura.three)} of Uranus contacts. Neptune and Pluto move so slowly that a single pass never happened in a hundred years of data: they always make at least three, and about one in four times they make five. Retrograde periods are tracked on the <Link href="/retrograde-calendar" className={A}>retrograde calendar</Link>, and the current <Link href="/mercury-retrograde" className={A}>Mercury retrograde</Link> has its own page.
        </p>
      </section>

      <section id="speed">
        <h2 className={H2}>How long each planet stays in a sign</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Planet</th><th className={TH}>Typical time in one sign</th><th className={TH}>Longest stay, with retrograde</th></tr></thead>
            <tbody>
              <tr className="border-b border-white/5"><td className={TD}>Moon</td><td className={TD}>about 2.5 days</td><td className={TD}>about 2.5 days</td></tr>
              <tr className="border-b border-white/5"><td className={TD}>Sun</td><td className={TD}>about 30 days</td><td className={TD}>about 31 days</td></tr>
              <tr className="border-b border-white/5"><td className={TD}>Mercury</td><td className={TD}>{wk(SG.Mercury.med)}</td><td className={TD}>{wk(SG.Mercury.max)}</td></tr>
              <tr className="border-b border-white/5"><td className={TD}>Venus</td><td className={TD}>{wk(SG.Venus.med)}</td><td className={TD}>{months(SG.Venus.max)}</td></tr>
              <tr className="border-b border-white/5"><td className={TD}>Mars</td><td className={TD}>{wk(SG.Mars.med)}</td><td className={TD}>{months(SG.Mars.max)}</td></tr>
              <tr className="border-b border-white/5"><td className={TD}>Jupiter</td><td className={TD}>about 12 to 13 months</td><td className={TD}>about 13 months</td></tr>
              <tr className="border-b border-white/5"><td className={TD}>Saturn</td><td className={TD}>{(SG.Saturn.med / 365.25).toFixed(1)} years</td><td className={TD}>{(SG.Saturn.max / 365.25).toFixed(1)} years</td></tr>
              <tr className="border-b border-white/5"><td className={TD}>Uranus</td><td className={TD}>about 7 years</td><td className={TD}>about 8 years</td></tr>
              <tr className="border-b border-white/5"><td className={TD}>Neptune</td><td className={TD}>about 14 years</td><td className={TD}>about 14 years</td></tr>
              <tr className="border-b border-white/5"><td className={TD}>Pluto</td><td className={TD}>12 to 31 years, because its orbit is very elongated</td><td className={TD}>about 31 years</td></tr>
            </tbody>
          </table>
        </div>
        <p className={P}>The Mercury, Venus, Mars and Saturn figures are measured from 1950 to 2050 and count a retrograde dip back into the previous sign as part of the same stay.</p>
      </section>

      <section id="planets">
        <h2 className={H2}>What each transiting planet brings</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Transiting planet</th><th className={TH}>Theme</th><th className={TH}>How it often feels</th></tr></thead>
            <tbody>{MEANING.map(([p, t, f]) => <tr key={p} className="border-b border-white/5 align-top"><td className={TD}>{p}</td><td className={`${TD} text-[#cfc6ea]`}>{t}</td><td className={`${TD} text-[#cfc6ea]`}>{f}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          The fast planets work as triggers. A transiting Mars can set off a longer Saturn theme for a few days, and the Sun, Mercury and Venus bring short windows of focus, conversation and pleasure. The Moon changes sign every two to three days and is followed on <Link href="/todays-sky" className={A}>today&apos;s sky</Link> rather than listed here.
        </p>
      </section>

      <section id="natal">
        <h2 className={H2}>What a transit means for each natal point</h2>
        <p className={P}>
          The same transiting planet feels different depending on what it touches. Use the natal point to work out which part of your life a transit is about, then the planet and aspect to work out the tone.
        </p>
        <div className="mt-4 space-y-3">
          {POINTS.map(([k, t]) => (
            <div key={k} className="glass p-5"><h3 className="font-display text-lg">Transits to your {k}</h3><p className="mt-1 text-sm leading-relaxed text-[#d8d3e6]">{t}</p></div>
          ))}
        </div>
        <p className={P}>
          Transits to your own natal Jupiter, Saturn and the outer planets work a little differently. They are mostly the planet returning to, squaring or opposing its own birth position, which is why they arrive at similar ages for everyone, as the next table shows.
        </p>
      </section>

      <section id="life">
        <h2 className={H2}>The big life transits, by birth decade</h2>
        <p className={P}>
          Some transits happen to everyone at roughly the same age because they involve a slow planet returning to, or squaring, its own birth position. Others depend heavily on your generation. We calculated the first exact hit for random births in each decade.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Born in the</th><th className={TH}>Saturn return</th><th className={TH}>Uranus opposition</th><th className={TH}>Neptune square</th><th className={TH}>Pluto square</th><th className={TH}>Chiron return</th></tr></thead>
            <tbody>
              {Object.entries(AGES).map(([dec, a]) => (
                <tr key={dec} className="border-b border-white/5"><td className={TD}>{dec}s</td><td className={TD}>{a.saturnReturn}</td><td className={TD}>{a.uranusOpp}</td><td className={TD}>{a.neptuneSq}</td><td className={TD}>{a.plutoSq} <span className="text-[#9c93bb]">({a.plutoSqRange[0]} to {a.plutoSqRange[1]})</span></td><td className={TD}>{a.chironReturn}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Ages are medians in years. The Saturn return stays near 29, Neptune squares its birth position at about 40, and the Chiron return arrives near 50 for everyone. The Uranus opposition moves from about 39 for people born in the 1940s to about 44 for the 1980s. The Pluto square varies most: people born in the 1960s meet it in their mid thirties, while people born in the 2000s will not meet it until their fifties. See the <Link href="/saturn-return-calculator" className={A}>Saturn return calculator</Link>, the <Link href="/chiron-return-calculator" className={A}>Chiron return calculator</Link> and the <Link href="/jupiter-return-calculator" className={A}>Jupiter return calculator</Link> for exact personal dates.
        </p>
      </section>

      <section id="houses">
        <h2 className={H2}>Transits through your houses</h2>
        <p className={P}>
          Apart from aspects, each slow planet is always moving through one of your twelve houses. That is the background theme: Saturn through your 10th house puts career under review, Jupiter through your 7th brings attention to partners, and Pluto through your 4th slowly reshapes home and family. Because Placidus houses vary in size, Saturn can spend anywhere from about a year to more than four years in one house. House transits need an exact birth time.
        </p>
      </section>

      <section id="dates">
        <h2 className={H2}>Looking back and looking ahead with the date picker</h2>
        <p className={P}>
          Transits are easier to understand when you test them against your own life. Pick the date of a past event you remember well, such as a move, a new job or the start of a relationship, and look at which slow planets were touching your chart. Many people find the same planets keep turning up around the same kind of event, which is a useful way to learn how transits work for you.
        </p>
        <p className={P}>
          Looking ahead works the same way. Check a few dates across the coming year to see when a slow planet reaches the exact degree, and remember that with a retrograde planet the contact may come back two more times. Plan around the theme rather than a single day: a Saturn transit is a season for steady work and decisions that last, while a Jupiter transit is a good window to apply, travel, launch or ask for more.
        </p>
        <p className={P}>
          If a period feels intense and the calculator shows nothing tight from the slow planets, check the fast ones. A Mars or Sun transit can set off a longer theme for a few days, and eclipses and retrograde stations near your natal points can add weight. The <Link href="/eclipse-calendar" className={A}>eclipse calendar</Link> lists upcoming eclipses by degree.
        </p>
      </section>

      <section id="vs">
        <h2 className={H2}>Transits vs progressions vs returns</h2>
        <p className={P}>
          Transits use the real sky. Secondary progressions move your chart forward one day for every year of life, so they describe slow inner development, and the <Link href="/secondary-progressions-calculator" className={A}>progressions calculator</Link> shows yours. A solar return is a chart cast for the moment the Sun returns to its birth position each year, and the <Link href="/solar-return-calculator" className={A}>solar return calculator</Link> draws it. Many astrologers use the solar return for the theme of the year, progressions for the inner chapter, and transits for the timing within both. A <Link href="/lunar-return-calculator" className={A}>lunar return</Link> does the same each month.
        </p>
      </section>

      <section id="orbs">
        <h2 className={H2}>Orbs, applying and separating</h2>
        <p className={P}>
          This calculator lists aspects within 3 degrees and marks how close each one is. Some astrologers use only 1 degree for transits, while others allow up to 5 degrees for the Sun and Moon. A tighter orb gives fewer, stronger contacts. The <Link href="/aspect-calculator" className={A}>aspect calculator</Link> explains the orbs used in natal charts, which are wider.
        </p>
      </section>

      <section id="birth-time">
        <h2 className={H2}>Do you need a birth time for transits</h2>
        <p className={P}>
          Not for planet-to-planet transits, which work from the date alone. A birth time adds the Ascendant, Midheaven and houses. Without it the natal Moon can be several degrees off, so this calculator leaves the natal Moon out rather than guess.
        </p>
      </section>

      <section id="method">
        <h2 className={H2}>Method and sample size</h2>
        <p className={P}>
          Positions come from the Swiss Ephemeris in the tropical zodiac. The duration table tracks Jupiter, Saturn, Uranus, Neptune, Pluto and Chiron daily from {TR.epYears} against every half degree of the zodiac, grouping crossings into one contact when they fall within about three years, and counts only complete contacts ({EP.Jupiter.N.toLocaleString("en-US")} for Jupiter down to {EP.Pluto.N} for Pluto). The daily activity figures use {D.n.toLocaleString("en-US")} random charts born between 1950 and 2005 at random places, compared with random dates between 2000 and 2040, counting major aspects from the five slow planets to the ten planets, Ascendant and Midheaven. Life-transit ages are medians of 60 random births per decade. These numbers describe the sky and do not claim that any transit causes an event.
        </p>
      </section>
    </div>
  );
}
