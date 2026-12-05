import Link from "next/link";
import { MOON_STATS as MS } from "@/lib/moonData";
import { SUN_STATS as SS, SUN_INGRESS, B3_SIM as B, B3_EXAMPLE } from "@/lib/big3Data";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const A = "underline underline-offset-4";

const ELEMENT: [string, string, string][] = [
  ["Fire", "Aries, Leo, Sagittarius", "A Big 3 weighted to fire runs on enthusiasm, courage and the need to express. People tend to start things, recover quickly and read as warm and direct. The risk is burnout and impatience with slower people. Fire needs a goal, an audience and room to move, and it settles when it has something to do."],
  ["Earth", "Taurus, Virgo, Capricorn", "A Big 3 weighted to earth is practical, steady and drawn to what can be built, repaired or relied on. These charts often look calm from outside and prize competence over display. The risk is rigidity and working too hard to feel secure. Earth settles through routine, craft and results it can see."],
  ["Air", "Gemini, Libra, Aquarius", "A Big 3 weighted to air thinks, talks and connects. Ideas, conversation, fairness and variety matter more than intensity of feeling, and these people often process emotion by naming it. The risk is staying in the head and avoiding the body. Air settles through company, learning and perspective."],
  ["Water", "Cancer, Scorpio, Pisces", "A Big 3 weighted to water feels deeply, reads atmosphere and remembers. Intuition and loyalty are strengths, and private emotional life is large. The risk is absorbing too much from others and withdrawing to cope. Water settles through trust, quiet and creative or caring outlets."],
];

const COMBO: [string, string][] = [
  ["Sun and Moon in the same sign", "Your inner and outer drives agree, which tends to read as a clear, consistent character. A birth close to the New Moon usually gives this pattern, because the Moon sits beside the Sun. The cost is less internal contrast, so you may feel the sign’s weaknesses more strongly."],
  ["Sun and Moon in opposite signs", "A birth close to the Full Moon usually gives this pattern. What you want and what you need pull in different directions, which can feel like a constant negotiation but also gives range and self-awareness."],
  ["Same element, different sign", "Fire with fire, or water with water. The two share a temperament, so they work easily together, while the different signs add detail. Many people find this the most comfortable pairing."],
  ["Contrasting elements", "Fire with water, or air with earth. Others may expect one thing and meet another, and you may feel pulled between a public manner and a private one. It often produces the most complicated and interesting character."],
];

export default function BigThreeContent() {
  return (
    <>
      <nav aria-label="On this page" className="no-print mt-12 flex flex-wrap gap-2 text-sm">
        {[["#quick-answer", "At a glance"], ["#what-are", "What they are"], ["#how-to-find", "How to find them"], ["#what-you-need", "What each needs"], ["#sun-cusp", "Sun sign cusps"], ["#no-time", "No birth time"], ["#example", "Worked example"], ["#together", "Reading them together"], ["#stats", "How often they match"], ["#elements", "Element balance"], ["#important", "Which matters most"], ["#big6", "Big 6, houses, aspects"], ["#differ", "Why results differ"], ["#compat", "Compatibility"], ["#method", "How we calculate"]].map(([h, l]) => (
          <a key={h} href={h} className="rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1 hover:border-white/30">{l}</a>
        ))}
      </nav>

      <section id="quick-answer" className="mt-12" aria-label="Quick answer">
        <h2 className={H2}>Big 3 at a glance</h2>
        <p className={P}><strong className="text-white">Your Big 3 are your Sun sign, your Moon sign and your Rising sign (Ascendant).</strong> In Western astrology they are the three most personal placements in a birth chart: the Sun is your core identity, the Moon is your emotional nature, and the Rising sign is how you meet the world. This page uses the tropical zodiac, the standard in Western astrology, with positions from the Swiss Ephemeris.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Placement</th><th className="pr-3 font-normal">Describes</th><th className="pr-3 font-normal">Changes sign</th><th className="font-normal">Needs</th></tr></thead>
            <tbody>
              {[["Sun", "Identity, purpose, vitality", "About every 30 days", "Birth date"], ["Moon", "Emotions, habits, security", `About every ${MS.meanH} hours`, "Birth date, plus time on change days"], ["Rising", "First impression, approach to life", "About every 2 hours", "Date, exact time and place"]].map((r) => (
                <tr key={r[0]} className="border-t border-white/10"><td className="py-2 pr-3 text-white">{r[0]}</td><td className="pr-3">{r[1]}</td><td className="pr-3">{r[2]}</td><td>{r[3]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>Because three placements with twelve signs each can combine in 1,728 ways, your Big 3 is a far more specific starting point than a Sun sign alone. The calculator above returns all three with exact degrees, plus Mercury, Venus and Mars for a Big 6, and tells you plainly when your birth details leave a placement uncertain.</p>
      </section>

      <section id="what-are" className="mt-12">
        <h2 className={H2}>What are the Big 3 in astrology?</h2>
        <p className={P}><strong className="text-white">Sun sign.</strong> The sign the Sun was in at your birth. It is the one printed in newspaper horoscopes and describes conscious identity, direction and what makes you feel alive. Think of it as who you are growing into. Find it on its own with the <Link href="/sun-sign-calculator" className={A}>Sun sign calculator</Link>.</p>
        <p className={P}><strong className="text-white">Moon sign.</strong> The sign the Moon was in. It describes your emotional responses, habits, what comforts you and what you need to feel secure, so it tends to show up in private and under stress. The <Link href="/moon-sign" className={A}>Moon sign calculator</Link> explains how it works and how reliable it is.</p>
        <p className={P}><strong className="text-white">Rising sign.</strong> The sign on the eastern horizon at the moment and place of your birth, also called the Ascendant. It describes your outward manner, first impressions and the way you begin things, and it sets the position of every house in the chart. The <Link href="/rising-sign" className={A}>rising sign calculator</Link> covers it in detail, including every time range for your date.</p>
        <p className={P}>Astrologers often describe the three as layers: the Sun is the purpose, the Moon is the feeling, and the Rising sign is the doorway. None of them is a complete portrait alone, and none is weaker than the others. They are called the Big 3 because together they cover identity, inner life and outward manner with only three pieces of data.</p>
      </section>

      <section id="how-to-find" className="mt-12">
        <h2 className={H2}>How to find your Big 3</h2>
        <ol className="mt-3 list-decimal space-y-3 pl-6 leading-[1.8] text-[#d8d3e6]">
          <li><strong className="text-white">Enter your birth date.</strong> This is enough for the Sun, and for the Moon on most days.</li>
          <li><strong className="text-white">Add your birth time.</strong> Use the local clock time on your birth record, with the correct AM or PM. Do not convert it to UTC. The calculator applies the time zone and daylight saving rules that applied at your birthplace on that date.</li>
          <li><strong className="text-white">Enter the city you were born in.</strong> The place sets your time zone and, for the Rising sign, the angle of the horizon. A different city can give a different Rising sign.</li>
          <li><strong className="text-white">Read the signs and the degrees.</strong> A degree below 1 or above 29 means the placement was close to a neighbouring sign, so doubts about the birth record matter more.</li>
        </ol>
      </section>

      <section id="what-you-need" className="mt-12">
        <h2 className={H2}>What each of the Big 3 needs</h2>
        <p className={P}>Many pages say the Sun needs a date, the Moon needs a time and the Rising sign needs a time and place. The reality is more precise, and we measured it. Using the Swiss Ephemeris across every day from 1950 to 2025, the Sun changed sign on {SS.changeDayPct}% of calendar days, and the Moon changed sign on {MS.changeDayPct}% of them. On {SS.neitherChangesPct}% of days neither changed, so for slightly more than half of all birthdays the date alone fixes both the Sun and the Moon with certainty.</p>
        <p className={P}>For the rest, one of the two depends on the time. And the Rising sign always depends on the time, because the whole zodiac passes over the horizon once a day and the sign changes roughly every two hours. The sections below cover each case, and the worked example shows all three changing on one date.</p>
      </section>

      <section id="sun-cusp" className="mt-12">
        <h2 className={H2}>Sun sign cusps: why the dates move</h2>
        <p className={P}>A Sun sign date table says Leo starts on 23 July. In reality the Sun enters each sign at a precise moment that drifts by about a day from year to year, because the calendar year and the Sun&apos;s cycle do not line up exactly. If you were born within a day of a boundary, the table can be wrong, and your birth time and time zone decide the answer.</p>
        <p className={P}>The table shows the earliest and latest moment the Sun entered each sign in our sample of 76 entries per sign, 1950 to 2025, in UTC. Convert to your birthplace&apos;s local time to see the actual day.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Sun enters</th><th className="pr-3 font-normal">Earliest</th><th className="font-normal">Latest</th></tr></thead>
            <tbody>{SUN_INGRESS.map(([s, a, b]) => <tr key={s} className="border-t border-white/10"><td className="py-1.5 pr-3 text-white">{s}</td><td className="pr-3">{a}</td><td>{b}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>So the Sun enters Virgo anywhere from 14:55 UTC on 22 August to 23:16 UTC on 23 August depending on the year. Someone born on 23 August can be a Leo or a Virgo, and the tool tells you which, with the time of the change. If you were born on a cusp date, the <Link href="/sun-sign-calculator" className={A}>Sun sign calculator</Link> gives the same check.</p>
      </section>

      <section id="no-time" className="mt-12">
        <h2 className={H2}>Finding your Big 3 without a birth time</h2>
        <p className={P}>You can usually find two of the three, and sometimes all of the uncertainty can be narrowed. Here is what is possible with only a date and a place.</p>
        <ul className="mt-3 space-y-3 leading-[1.8] text-[#d8d3e6]">
          <li><strong className="text-white">Sun:</strong> certain on all but about {SS.changeDayPct}% of dates. On the rest, you get both signs and the local time of the change.</li>
          <li><strong className="text-white">Moon:</strong> certain on about {(100 - MS.changeDayPct).toFixed(0)}% of dates. On the rest, you get both signs and the change time, and a noon guess would be wrong for about {MS.noonWrongPct}% of all births.</li>
          <li><strong className="text-white">Rising:</strong> never certain without a time. Instead of guessing, the tool lists every Rising sign possible on your date and place with the time ranges, so you can match them against anything you know, such as &quot;born around lunchtime&quot; or &quot;in the small hours&quot;.</li>
        </ul>
        <p className={P}>That is the honest answer. A calculator that quietly assumes noon will give you three confident signs, one of which may be wrong. Read the full method on the <Link href="/rising-sign" className={A}>rising sign page</Link>, and check hospital records, a birth certificate or a family baby book for a time. The tool also shows when two birth times a few hours apart would give you a different Big 3.</p>
      </section>

      <section id="example" className="mt-12">
        <h2 className={H2}>Worked example: one birthday, seven different Big 3s</h2>
        <p className={P}>23 August 1995 was an unusual day: the Moon entered Leo at 10:12 am New York time (EDT) and the Sun entered Virgo at 10:34 am, 22 minutes later. All the while the Rising sign kept moving. The table shows how much a few hours of birth time change the Big 3 for a baby born in New York that day.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Born at</th><th className="pr-3 font-normal">Sun</th><th className="pr-3 font-normal">Moon</th><th className="font-normal">Rising</th></tr></thead>
            <tbody>{B3_EXAMPLE.map(([t, s, m, r]) => <tr key={t} className="border-t border-white/10"><td className="py-1.5 pr-3">{t}</td><td className="pr-3">{s}</td><td className="pr-3">{m}</td><td>{r}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Someone born at 6:00 am has Leo, Cancer and Leo, a baby born at 10:45 am has Virgo, Leo and Libra, and a baby born at 9:00 pm has Virgo, Leo and Aries. The same birthday produces completely different profiles. The Sun and Moon positions at 10:00 and 10:20 are only a fraction of a degree from their boundaries, which is exactly where a minute of rounding or a missed daylight saving hour can change a sign.</p>
      </section>

      <section id="together" className="mt-12">
        <h2 className={H2}>How to read your Big 3 together</h2>
        <p className={P}>Reading the three signs one at a time is a start. The useful part is how they relate. Look at the elements, then the pairs, then the degrees.</p>
        {COMBO.map(([h, t]) => (
          <div key={h} className="mt-5">
            <h3 className="font-display text-xl">{h}</h3>
            <p className={P}>{t}</p>
          </div>
        ))}
        <p className={P}>A simple method: write the Sun, Moon and Rising sign in one line, note the element and modality of each, then ask which two agree and which one stands apart. The one that stands apart is usually the part of you that surprises people. Then check the ruler of your Rising sign with the <Link href="/chart-ruler-calculator" className={A}>chart ruler calculator</Link>, since that planet carries extra weight in the chart.</p>
      </section>

      <section id="stats" className="mt-12">
        <h2 className={H2}>How often do the Big 3 match?</h2>
        <p className={P}>We simulated {B.n.toLocaleString("en-US")} random births between 1950 and 2025 in New York to see how the three signs actually combine. These are our own results, not estimates.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Pattern</th><th className="font-normal">Share of births</th></tr></thead>
            <tbody>
              {[["Sun and Moon in the same sign", B.sunMoonSame], ["Sun and Rising in the same sign", B.sunRisSame], ["Moon and Rising in the same sign", B.moonRisSame], ["Sun and Moon in opposite signs", B.sunMoonOpp], ["Sun and Moon in the same element", B.sunMoonSameEl], ["At least two of the three in the same sign", B.atLeastTwoSameSign], ["All three in the same sign", B.allSameSign], ["All three in the same element", B.allSameElement], ["At least two of the three in the same element", B.atLeastTwoSameElement], ["Three different elements", B.threeElements]].map(([a, v]) => (
                <tr key={a as string} className="border-t border-white/10"><td className="py-1.5 pr-3">{a}</td><td>{v}%</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>About one person in twelve has the same sign for Sun and Moon, and fewer than one in a hundred has all three in one sign. About six in ten share an element across at least two of the three, which is why most Big 3s feel partly consistent and partly contradictory. The figures for London came out within half a percentage point, so the pattern is the same for UK readers.</p>
      </section>

      <section id="elements" className="mt-12">
        <h2 className={H2}>Your dominant element across the Big 3</h2>
        <p className={P}>If two or three of your Big 3 share an element, that element sets the tone of the whole profile. Count the signs in each element and read the one that appears most.</p>
        {ELEMENT.map(([e, s, t]) => (
          <div key={e} className="mt-5">
            <h3 className="font-display text-xl">{e}: {s}</h3>
            <p className={P}>{t}</p>
          </div>
        ))}
        <p className={P}>Use the <Link href="/element-balance-calculator" className={A}>element balance calculator</Link> to count elements across all of your planets, not only the Big 3.</p>
      </section>

      <section id="important" className="mt-12">
        <h2 className={H2}>Which of the Big 3 is most important?</h2>
        <p className={P}>There is no agreed ranking, and anyone who gives one is stating a preference. Popular astrology puts the Sun first because it is the easiest to know. Many modern astrologers lean on the Moon and Rising sign because they say more about daily experience. Traditional astrology gives the Ascendant and its ruling planet more weight than the Sun sign, because the Ascendant sets the whole chart structure. A useful working view is that the Sun is the direction, the Moon is the fuel and the Rising sign is the vehicle.</p>
        <p className={P}>It is also worth saying that the Big 3 is a convention, not a law. A full reading looks at every planet, the houses and the aspects between them, and a placement in the Big 3 can matter less in a given chart than a tight aspect or a heavily occupied house. The Big 3 is the best place to start, not the place to stop.</p>
      </section>

      <section id="big6" className="mt-12">
        <h2 className={H2}>Beyond the Big 3: Big 6, houses and aspects</h2>
        <p className={P}>The Big 6 adds Mercury (how you think and speak), Venus (how you love and what you value) and Mars (how you act and what you pursue). Our calculator shows all six with degrees. Look up any of them in more detail with the <Link href="/mercury-sign" className={A}>Mercury</Link>, <Link href="/venus-sign" className={A}>Venus</Link> and <Link href="/mars-sign" className={A}>Mars</Link> sign calculators.</p>
        <p className={P}>Houses show where in life each placement works, and aspects show how the placements talk to each other. Both need a birth time. The <Link href="/house-calculator" className={A}>house calculator</Link> and <Link href="/aspect-calculator" className={A}>aspect calculator</Link> cover them, and the <Link href="/birth-chart" className={A}>full birth chart calculator</Link> puts everything on one wheel with the Big 3 highlighted. For another useful point, the <Link href="/midheaven-calculator" className={A}>Midheaven calculator</Link> adds the career angle.</p>
      </section>

      <section id="differ" className="mt-12">
        <h2 className={H2}>Why your Big 3 can be different on another site</h2>
        <ul className="mt-3 space-y-3 leading-[1.8] text-[#d8d3e6]">
          <li><strong className="text-white">A date table instead of a calculation.</strong> A cusp birthday can be wrong, because the table ignores the year and the time (see the Sun table above).</li>
          <li><strong className="text-white">A noon default for the Moon.</strong> About {MS.noonWrongPct}% of births have a different Moon sign from the noon one.</li>
          <li><strong className="text-white">A forgotten daylight saving hour.</strong> One missed hour can shift the Rising sign by half a sign and sometimes change the Moon.</li>
          <li><strong className="text-white">The wrong birthplace or time zone.</strong> The place sets the horizon for the Rising sign.</li>
          <li><strong className="text-white">A different zodiac.</strong> AskOrb uses the tropical zodiac, in which the signs are 30 degree sectors measured from the March equinox. They are not the same as the 88 <a href="https://www.iau.org/Iau/Science/What-we-do/The-Constellations.aspx" className={A} target="_blank" rel="noopener noreferrer">astronomical constellations</a>, which have unequal sizes. A site using a different zodiac or an astronomical constellation will show different signs.</li>
          <li><strong className="text-white">A rounded birth time.</strong> Many records round to 5 or 15 minutes, which matters for the Rising sign and for a Moon near a boundary.</li>
        </ul>
        <p className={P}>If you want to dig into any single placement, each has its own explanation: the <Link href="/rising-sign" className={A}>rising sign</Link> and <Link href="/moon-sign" className={A}>Moon sign</Link> pages show exact tables for how time errors change the result.</p>
      </section>

      <section id="compat" className="mt-12">
        <h2 className={H2}>Big 3 and compatibility</h2>
        <p className={P}>People often compare Big 3 profiles to judge compatibility. Two practical points. First, the Sun and Moon of two people matter most when they fall in the same element or in signs that share a quality, because they tend to feel understood. Second, astrologers generally treat one person&apos;s Moon or Rising sign matching the other&apos;s Sun as a stronger link than the two Sun signs alone, so Sun-sign-only compatibility is only a starting point. For a real comparison, use the <Link href="/compatibility-calculator" className={A}>compatibility calculator</Link>, which compares the full charts, or the <Link href="/composite-chart-calculator" className={A}>composite chart calculator</Link>, which builds a chart of the relationship itself.</p>
      </section>

      <section id="method" className="mt-12">
        <h2 className={H2}>How AskOrb calculates your Big 3</h2>
        <p className={P}>We use the <a href="https://www.astro.com/swisseph/" className={A} target="_blank" rel="noopener noreferrer">Swiss Ephemeris</a>, the astronomical library used by professional astrology software. Your local birth time is converted to Universal Time with the historical offset for your birthplace. The Sun and Moon are the apparent geocentric ecliptic longitudes in the tropical zodiac, and the Rising sign is the Ascendant for your latitude and longitude using the Placidus house system. The Ascendant sign is the same under the whole sign system.</p>
        <p className={P}>We check the engine against published values. Our Sun reaches 0 degrees of Aries, Cancer, Libra and Capricorn at 09:01 UTC on 20 March, 02:42 on 21 June, 18:19 on 22 September and 15:03 on 21 December 2025, which matches the dates and times in the <a href="https://aa.usno.navy.mil/data/Earth_Seasons" className={A} target="_blank" rel="noopener noreferrer">US Naval Observatory seasons table</a> to the minute. The Moon matches the control value from Jean Meeus&apos;s Astronomical Algorithms to about 0.0006 degrees, as described on the <Link href="/moon-sign" className={A}>Moon sign page</Link>.</p>
        <p className={P}>The statistics here come from our own runs: all {SS.ingressesPerSign} Sun entries into each sign from 1950 to 2025, {SS.days.toLocaleString("en-US")} calendar days of Sun and Moon positions, and a simulation of {B.n.toLocaleString("en-US")} random births. The limit that remains is the birth record, so when your details leave a placement open, we say so instead of guessing.</p>
      </section>
    </>
  );
}
