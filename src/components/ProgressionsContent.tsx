import Link from "next/link";
import { PG } from "@/lib/progressionsData";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const A = "underline underline-offset-4";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const pct = (v: number) => v.toFixed(1) + "%";
const yr = (v: number) => `${v.toFixed(2)} years`;
const SUN = PG.sunByMonth as unknown as Record<string, number>;
const ING = PG.sunIngresses90 as unknown as Record<string, number>;
const ingPct = (k: string) => (100 * (ING[k] ?? 0)) / PG.N;

const HOUSE: [string, string][] = [
  ["1st", "A new chapter of self. You reinvent how you come across and what you want for yourself."],
  ["2nd", "Security, money and self-worth. Building something stable and knowing what you value."],
  ["3rd", "Learning, talking and getting around. More contact, curiosity and short trips."],
  ["4th", "Home, family and roots. Nesting, moving or looking back at where you come from."],
  ["5th", "Creativity, romance, play and children. A time to express yourself and enjoy it."],
  ["6th", "Work, routines and health. Hard work, new habits and practical skills."],
  ["7th", "Close relationships. Partnerships form, change or need renegotiating."],
  ["8th", "Depth, intimacy and shared resources. Letting go and emotional renewal."],
  ["9th", "Travel, study and belief. A need to widen the horizon."],
  ["10th", "Career and public standing. Responsibility and recognition."],
  ["11th", "Friends, groups and future plans. Community and long-range goals."],
  ["12th", "Rest, retreat and endings. Clearing space before the next cycle begins."],
];
const PHASES: [string, string, string][] = [
  ["New", "0° to 45°", "Fresh start. Ideas and directions that will define the next three decades begin."],
  ["Crescent", "45° to 90°", "Effort and momentum. Pushing against old habits to get the new thing going."],
  ["First Quarter", "90° to 135°", "Crisis in action. Decisions and building."],
  ["Gibbous", "135° to 180°", "Refining and preparing. Adjusting what you built."],
  ["Full", "180° to 225°", "Culmination and visibility. Results, relationships and awareness peak."],
  ["Disseminating", "225° to 270°", "Sharing what you learned. Teaching and spreading the harvest."],
  ["Last Quarter", "270° to 315°", "Crisis in consciousness. Questioning and turning away from what no longer fits."],
  ["Balsamic", "315° to 360°", "Release and rest. Closing the cycle before the next New Moon."],
];

export default function ProgressionsContent() {
  const ms = PG.moonSignYears, mr = PG.moonReturnAge, lc = PG.lunationYears, mh = PG.moonHouseYearsLondon, re = PG.ruleErrMonths;
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "What it is"], ["key-facts", "Key facts"], ["how", "How it works"], ["moon", "Progressed Moon"], ["moon-houses", "Moon through the houses"], ["sun", "Progressed Sun"],
          ["phase", "Progressed lunar phase"], ["personal", "Mercury, Venus and Mars"], ["stations", "Retrograde stations"], ["angles", "Progressed angles"], ["read", "How to read it"], ["orbs", "Orbs"], ["vs", "vs transits and solar arc"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What a Western secondary progressions calculator shows</h2>
        <p className={P}>
          Secondary progressions move your birth chart forward symbolically, one day of real planetary motion for each year of life. The sky 30 days after your birth is read as your chart at age 30. This calculator shows your progressed Sun, Moon, planets and angles for any date, the aspects they make to your natal chart within 1 degree, and the dates when progressed planets change sign.
        </p>
        <p className={P}>
          Everything here is Western and tropical, calculated with the Swiss Ephemeris. Most pages repeat the same rules of thumb, such as the progressed Moon changing sign every two and a half years. We checked them against the real sky for {PG.N.toLocaleString("en-US")} random birth charts, following each one for ninety progressed years, and several rules turn out to be rougher than they sound. Pair it with your <Link href="/birth-chart" className={A}>birth chart</Link> for the natal side.
        </p>
      </section>

      <section id="key-facts">
        <h2 className={H2}>Secondary progressions key facts</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li>The progressed Moon spends {yr(ms.min)} to {yr(ms.max)} in a sign, a median of {yr(ms.med)}, a little less than the 2.5 years often quoted.</li>
          <li>It returns to its natal degree between ages {mr.min.toFixed(1)} and {mr.max.toFixed(1)}, just before most Saturn returns.</li>
          <li>A full progressed lunation cycle, New Moon to New Moon, lasts {lc.min.toFixed(1)} to {lc.max.toFixed(1)} years.</li>
          <li>The progressed Sun moves faster for people born in late autumn and winter ({SUN.Nov.toFixed(3)}° a year for November births) than in late spring ({SUN.May.toFixed(3)}° for May births).</li>
          <li>The rule of subtracting your Sun degree from 30 to find your first progressed Sun sign change is off by {re.meanAbs} months on average, and up to {Math.round(re.max)} months.</li>
          <li>By age 90, {pct(ingPct("3"))} of people see their progressed Sun change sign three times.</li>
          <li>Progressed Mercury changes direction before age 90 for {pct(PG.stationPct.Mercury)} of people; Venus for {pct(PG.stationPct.Venus)} and Mars for {pct(PG.stationPct.Mars)}.</li>
        </ul>
      </section>

      <section id="how">
        <h2 className={H2}>How secondary progressions work</h2>
        <p className={P}>
          The method rests on a symbolic equation between a day and a year: the Earth turns once a day and goes round the Sun once a year. To progress a chart to a given date, we count the years since birth, add that many days to the birth moment, and take the planets for that moment. Someone born on 1 June 1990 at noon has a progressed chart at age 40 that matches the sky about 40 days later, on 11 July 1990. The progressed chart is therefore a real sky, just not today&apos;s.
        </p>
        <p className={P}>
          Because the planets move at very different speeds, only a few of them shift noticeably. In ninety progressed years the Moon goes round the zodiac more than three times, the Sun moves about 90 degrees, Mercury, Venus and Mars move a sign or a few, and Jupiter to Pluto barely move at all. That is why astrologers watch the progressed Moon and Sun first.
        </p>
      </section>

      <section id="moon">
        <h2 className={H2}>The progressed Moon</h2>
        <p className={P}>
          The progressed Moon is the fastest-moving point in the progressed chart. It moves about one degree a month, so it changes sign every couple of years and touches each natal planet with a conjunction, square or opposition several times in a lifetime. Astrologers read its sign as the emotional climate of a chapter and its natal house as the area of life where attention gathers.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Measure</th><th className={TH}>Shortest</th><th className={TH}>Typical</th><th className={TH}>Longest</th></tr></thead>
            <tbody>
              <tr className="border-b border-white/5"><td className={TD}>Time in one sign</td><td className={TD}>{yr(ms.min)}</td><td className={TD}>{yr(ms.med)}</td><td className={TD}>{yr(ms.max)}</td></tr>
              <tr className="border-b border-white/5"><td className={TD}>Time in one natal house (Placidus, London)</td><td className={TD}>{yr(mh.min)}</td><td className={TD}>{yr(mh.med)}</td><td className={TD}>{yr(mh.max)}</td></tr>
              <tr className="border-b border-white/5"><td className={TD}>Age at the first progressed lunar return</td><td className={TD}>{mr.min.toFixed(1)}</td><td className={TD}>{mr.med.toFixed(1)}</td><td className={TD}>{mr.max.toFixed(1)}</td></tr>
            </tbody>
          </table>
        </div>
        <p className={P}>
          The sign range comes from the Moon&apos;s varying speed: when the Moon was fast after your birth, your progressed Moon changes sign sooner. The house range is much wider because Placidus houses vary in size, so the progressed Moon can spend about a year in a small house and five years in a large one. The progressed lunar return, when it comes back to its natal degree, happens around age 27, which is why it is often felt as the start of the Saturn return years. You can see your own with the <Link href="/saturn-return-calculator" className={A}>Saturn return calculator</Link>.
        </p>
      </section>

      <section id="moon-houses">
        <h2 className={H2}>The progressed Moon through the houses</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Progressed Moon in your</th><th className={TH}>What the chapter emphasises</th></tr></thead>
            <tbody>{HOUSE.map(([h, t]) => <tr key={h} className="border-b border-white/5 align-top"><td className={TD}>{h} house</td><td className={`${TD} text-[#cfc6ea]`}>{t}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Astrologers usually read the progressed Moon against your natal houses, which is what this calculator shows. Aspects matter as much as the house: a progressed Moon crossing your natal Venus or Saturn colours the whole chapter. The <Link href="/house-calculator" className={A}>house calculator</Link> shows your natal houses.
        </p>
      </section>

      <section id="sun">
        <h2 className={H2}>The progressed Sun and when it changes sign</h2>
        <p className={P}>
          The progressed Sun moves about one degree a year, so it changes sign roughly every 30 years and once at some point in your first 30. A change is read as a shift in emphasis, not a new Sun sign: your natal Sun stays the same for life. The common shortcut is to subtract your natal Sun degree from 30 to get the age of the first change. It works roughly, but the Sun does not move at the same speed all year.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Born in</th><th className={TH}>Progressed Sun, degrees per year</th></tr></thead>
            <tbody>{Object.entries(SUN).map(([mo, v]) => <tr key={mo} className="border-b border-white/5"><td className={TD}>{mo}</td><td className={TD}>{v.toFixed(3)}°</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Figures are averages over the first 90 progressed years. Because the Earth is closest to the Sun in early January, the Sun appears to move fastest in the northern winter. Someone born in May progresses about 4% slower than someone born in November, which adds up to more than a year by the first sign change. In our sample the subtraction rule was off by {re.meanAbs} months on average and by up to {Math.round(re.max)} months, so use the exact dates the calculator gives. By age 90, {pct(ingPct("3"))} of people have three progressed Sun sign changes, {pct(ingPct("2"))} have two and {pct(ingPct("4"))} have four.
        </p>
      </section>

      <section id="phase">
        <h2 className={H2}>The progressed lunar phase</h2>
        <p className={P}>
          The progressed lunar phase is the angle between the progressed Moon and the progressed Sun. It follows the same cycle as the monthly Moon, but stretched over about thirty years. In our sample a full cycle lasted {lc.min.toFixed(1)} to {lc.max.toFixed(1)} years, so each of the eight phases lasts about three and a half to almost four years. Your first progressed New Moon can come at any age from birth to about {Math.round(PG.firstNewAge.max)}, depending on the Moon phase you were born under.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Phase</th><th className={TH}>Moon ahead of the Sun</th><th className={TH}>Theme of the chapter</th></tr></thead>
            <tbody>{PHASES.map(([n, a, t]) => <tr key={n} className="border-b border-white/5 align-top"><td className={TD}>{n}</td><td className={TD}>{a}</td><td className={`${TD} text-[#cfc6ea]`}>{t}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>The phase names follow Dane Rudhyar&apos;s eight-phase cycle, in which each phase begins at its angle. Many astrologers treat the progressed New and Full Moons as the major turning points of adult life.</p>
      </section>

      <section id="personal">
        <h2 className={H2}>Progressed Mercury, Venus and Mars</h2>
        <p className={P}>
          The personal planets move slowly enough in progression that each sign change marks a long chapter. Progressed Mercury usually changes sign two to four times in a lifetime, and its ingresses are read as a change in how you think, learn and talk. Progressed Venus changes how you love, what you find beautiful and what you value; a progressed Venus entering a new sign or making an exact aspect to a natal planet is one of the most quoted signals for relationships. Progressed Mars describes how your drive and anger develop, and it moves so slowly, about half a degree a year, that it may stay in one sign for most of adult life.
        </p>
        <p className={P}>
          Because these planets move about a degree a year or less, an exact aspect from one of them to a natal planet stays within orb for about two years. That makes them less useful for timing than the progressed Moon, but more important as background themes. Read them alongside the sign changes listed in the calculator results.
        </p>
      </section>

      <section id="stations">
        <h2 className={H2}>Progressed planets turning retrograde or direct</h2>
        <p className={P}>
          Because the progressed chart follows the real sky after your birth, a progressed planet can station and change direction. Astrologers read a progressed planet turning retrograde as its themes turning inward, and turning direct as a release after a long internal phase. It happens far more often than many people expect.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Planet</th><th className={TH}>Born retrograde</th><th className={TH}>Changes direction by age 90</th></tr></thead>
            <tbody>{(["Mercury", "Venus", "Mars"] as const).map((k) => <tr key={k} className="border-b border-white/5"><td className={TD}>{k}</td><td className={TD}>{pct(PG.bornRetroPct[k])}</td><td className={TD}>{pct(PG.stationPct[k])}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Mercury goes retrograde about three times a year, so almost everyone meets a progressed Mercury station. Venus and Mars stations are rarer and, when they come, last a long time: a progressed planet near its station barely moves for years. The calculator marks progressed planets that are retrograde, and the <Link href="/natal-retrograde-calculator" className={A}>natal retrograde calculator</Link> shows which planets were retrograde at your birth.
        </p>
      </section>

      <section id="angles">
        <h2 className={H2}>The progressed Ascendant and Midheaven</h2>
        <p className={P}>
          The progressed angles depend on the method. This calculator moves the natal Midheaven forward by the progressed Sun&apos;s movement in right ascension, the most common approach, and derives the Ascendant from it for your birthplace. Other methods, such as the Naibod rate or progressing with the actual sidereal time of the progressed day, give slightly different results, which is one reason calculators disagree. The progressed Ascendant usually changes sign every few decades, but at high latitudes signs that rise quickly can pass in a few years. The angles need an accurate birth time.
        </p>
      </section>

      <section id="read">
        <h2 className={H2}>How to read a progressed chart, step by step</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li><strong>Progressed Moon sign and house.</strong> The emotional chapter you are in now.</li>
          <li><strong>Progressed lunar phase.</strong> Where you are in the thirty-year cycle.</li>
          <li><strong>Progressed Sun sign and house.</strong> The longer theme of identity and purpose.</li>
          <li><strong>Exact progressed aspects to natal planets.</strong> Within about 1 degree, these mark the most active periods.</li>
          <li><strong>Sign changes and stations.</strong> Ingresses and direction changes of Mercury, Venus and Mars mark slower turning points.</li>
          <li><strong>Transits on top.</strong> A transit that hits a natal point already touched by a progression tends to be the one people notice. Check them with the <Link href="/transit-calculator" className={A}>transit calculator</Link>.</li>
        </ol>
      </section>

      <section id="orbs">
        <h2 className={H2}>Orbs for progressed aspects</h2>
        <p className={P}>
          Progressed aspects are read with tight orbs. This calculator lists contacts within 1 degree, which is the usual teaching standard; some astrologers allow up to about two and a half degrees for progressed-to-natal aspects. Because the progressed Moon moves about a degree a month, a 1 degree orb keeps one of its aspects active for roughly two months either side of exact. For the progressed Sun, the same orb lasts about a year either side.
        </p>
      </section>

      <section id="vs">
        <h2 className={H2}>Progressions vs transits vs solar arc vs solar return</h2>
        <p className={P}>
          Transits use today&apos;s real sky and are often read as outer events and timing. Progressions use the sky of the days after your birth and are read as inner development. Solar arc directions move every point by the same amount, the progressed Sun&apos;s arc, so slow planets move too. A <Link href="/solar-return-calculator" className={A}>solar return</Link> is a single chart each year for the Sun&apos;s exact return. Many astrologers combine them: the progressed Moon for the chapter, the solar return for the year, and transits for the month.
        </p>
      </section>

      <section id="birth-time">
        <h2 className={H2}>Birth time and accuracy</h2>
        <p className={P}>
          The progressed planets do not need a birth time, but the Moon is more accurate with one: an hour of error moves the progressed Moon about half a degree, shifting its sign changes by roughly two weeks. The progressed Ascendant, Midheaven and houses need an exact time.
        </p>
      </section>

      <section id="method">
        <h2 className={H2}>Method and sample size</h2>
        <p className={P}>
          We drew {PG.N.toLocaleString("en-US")} random births between 1950 and 2005 and followed each chart for ninety progressed days, one day per year, using the Swiss Ephemeris in the tropical zodiac and a year of 365.2422 days. The Moon was tracked in steps of about 3.7 progressed days of life. Houses for the Moon-through-houses figure are Placidus, cast for London. These figures describe the symbolic method and the sky; they make no claim that progressions predict events.
        </p>
      </section>
    </div>
  );
}
