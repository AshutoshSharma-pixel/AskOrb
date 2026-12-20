import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// planet, % of time retrograde 1950 to 2029, retrograde periods in 80 years, average length (days), shortest, longest, how often
const FREQ: [string, string, number, number, number, number, string][] = [
  ["Mercury", "19.2%", 252, 22, 19, 25, "3 to 4 times a year"],
  ["Venus", "7.3%", 50, 42, 41, 44, "about every 19 months"],
  ["Mars", "9.6%", 38, 74, 60, 81, "about every 26 months"],
  ["Jupiter", "30.1%", 73, 120, 117, 124, "about every 13 months"],
  ["Saturn", "36.8%", 76, 138, 133, 142, "about every 12.5 months"],
  ["Uranus", "41.1%", 78, 152, 149, 155, "once a year"],
  ["Neptune", "43.7%", 80, 160, 158, 161, "once a year"],
  ["Pluto", "43.3%", 79, 159, 156, 163, "once a year"],
];

// planet, core reading when retrograde at birth, what helps
const MEAN: [string, string, string][] = [
  ["Mercury", "A mind that processes before it speaks. You may think in loops, revisit ideas, notice what others miss and prefer writing to quick talk. Often read as a late bloomer in communication who becomes unusually articulate.", "Drafts, notes and time to reflect before answering."],
  ["Venus", "A private, selective relationship with love, money and taste. You may question what you were taught to value, take longer to trust and develop a style of your own rather than following trends.", "Defining your own values instead of borrowing them."],
  ["Mars", "Drive that builds slowly and runs deep. Anger and desire may be held in before they come out, and action works best after a plan. Often read as strategic rather than impulsive.", "Physical outlets and clear goals for stored energy."],
  ["Jupiter", "A personal, questioning approach to belief, luck and growth. You may find meaning outside the usual institutions and grow through inner understanding more than outer expansion.", "Testing beliefs through your own experience."],
  ["Saturn", "Self-made rules and an inner critic you learn to manage. Outside authority may have felt absent or unreliable, so you build your own structure and standards over time.", "Kind discipline; the first Saturn return is often a turning point."],
  ["Uranus", "Originality that develops inwardly first. You may feel different without showing it, then express independence later in life.", "Small, safe experiments in doing things your way."],
  ["Neptune", "A private inner world of imagination and spiritual feeling, often shared only with a few people.", "Creative practice and good boundaries."],
  ["Pluto", "Inner transformation and quiet resilience. Power is worked out internally before it is used outwardly.", "Reflection, honest self-examination and patience."],
];

export default function NatalRetroContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["how-to-check", "How to check"], ["how-common", "How common?"], ["how-many", "How many is normal?"], ["myths", "Myths checked"],
          ["meanings", "Meanings by planet"], ["personal", "Personal vs outer"], ["stationary", "Stationary planets"], ["later", "Later in life"], ["astronomy", "What retrograde is"], ["differ", "Why sites disagree"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>Which planets were retrograde when I was born? The short answer</h2>
        <p className={P}>
          A planet is retrograde in your birth chart if it appeared to move backward through the zodiac, as seen from Earth, at the moment you were born. Birth charts mark it with ℞ or Rx. The Sun and Moon are never retrograde; Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune and Pluto all can be. This calculator checks the motion of each planet at your birth in the Western tropical zodiac, lists the ones that were retrograde, and shows the sign and house of each with a reading.
        </p>
        <p className={P}>
          Astrologers read a natal retrograde as a planet that works inward first: its themes develop privately, slowly or in an unusual way, then come out with depth later. It is not a curse, a weakness or a sign of bad luck. We checked every day from 1950 to 2029 to see how common each result really is:
        </p>
        <ul className={UL}>
          <li><strong>The average chart has 2.3 retrograde planets.</strong> Two or three is the most common result.</li>
          <li><strong>11% of people are born with no retrograde planets</strong>, and 32.6% have zero or one.</li>
          <li><strong>Mercury is retrograde at 19.2% of births</strong>, Venus at 7.3% and Mars at 9.6%.</li>
          <li><strong>About 1 person in 3 (32.5%) has at least one personal planet retrograde</strong>: Mercury, Venus or Mars.</li>
          <li><strong>Five or more retrogrades happen in 6.7% of charts</strong>; seven or eight almost never do.</li>
        </ul>
      </section>

      <section id="how-to-check">
        <h2 className={H2}>How to check for retrograde planets in your chart</h2>
        <ol className={OL}>
          <li>Enter your birth date above. The time and place are optional; retrograde status depends almost entirely on the date.</li>
          <li>The result lists each planet that was moving backward at your birth, with its sign and, if you gave a time, its house.</li>
          <li>On any printed chart, look for ℞ or Rx next to a planet&apos;s position. Planets without it were direct.</li>
          <li>Start with Mercury, Venus and Mars. These personal planets carry the most individual weight; outer planets are retrograde for months at a time and are shared by everyone born near you.</li>
          <li>Check whether any planet was close to turning (see <a className={A} href="#stationary">stationary planets</a>). A planet about to change direction is read as especially strong.</li>
        </ol>
        <p className={P}>
          A birth time only matters if a planet changed direction on your birthday. About 8.6% of days fall within two days of a Mercury turn, so if your Mercury result surprises you, add your birth time to confirm it.
        </p>
      </section>

      <section id="how-common">
        <h2 className={H2}>How common is each natal retrograde?</h2>
        <p className={P}>
          Your chance of being born with a planet retrograde equals the share of time that planet spends retrograde. We measured it directly for every day from 1950 to 2029:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead><tr className="border-b border-white/15 text-[#cfc6ea]"><th className={TH}>Planet</th><th className={TH}>Births with it retrograde</th><th className={TH}>How often it turns</th><th className={TH}>Average length</th><th className={TH}>Shortest to longest</th><th className={TH}>Retrogrades 1950 to 2029</th></tr></thead>
            <tbody>{FREQ.map(([p, pc, n, avg, mn, mx, how]) => <tr key={p} className="border-b border-white/10"><td className={TD}>{p}</td><td className={TD}>{pc}</td><td className={TD}>{how}</td><td className={TD}>{avg} days</td><td className={TD}>{mn} to {mx} days</td><td className={TD}>{n}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Venus is the rarest natal retrograde: only about 1 person in 14 has it. Mars is next at about 1 in 10, then Mercury at about 1 in 5. The outer planets are retrograde for five months of every year, so Uranus, Neptune and Pluto retrogrades are each shared by more than 40% of people and say more about a birth season than about an individual.
        </p>
      </section>

      <section id="how-many">
        <h2 className={H2}>How many retrograde planets is normal?</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead><tr className="border-b border-white/15 text-[#cfc6ea]"><th className={TH}>Retrograde planets at birth</th><th className={TH}>Share of births</th></tr></thead>
            <tbody>
              {[["0", "11.0%"], ["1", "21.6%"], ["2", "22.8%"], ["3", "22.5%"], ["4", "15.3%"], ["5", "5.4%"], ["6", "1.3%"], ["7 or 8", "under 0.05%"]]
                .map(([a, b]) => <tr key={a} className="border-b border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          So one to three retrograde planets covers two thirds of people. Four is common enough (15%) to be ordinary. Five or six is genuinely unusual, and astrologers often read such a chart as reflective, independent and slow to show its hand. Seven or eight would need almost every planet to turn at once, which essentially never happens.
        </p>
        <h3 className={H3}>Born with no retrograde planets</h3>
        <p className={P}>
          About 1 birth in 9 has every planet moving direct. These windows open for a few weeks to three months, usually around the turn of the year, when the outer planets have finished their retrogrades and before Mercury turns again. The longest windows in our period lasted 88 days, in late 1982, late 1983, late 1993 and early 2023. Recent ones include 4 February to 29 April 2022 and 23 January to 20 April 2023. A chart with no retrogrades is read as direct and forward-moving, sometimes impatient.
        </p>
        <p className={P}>
          The share varies by decade: only 4.1% of days in the 1960s and 2000s had no retrogrades, against 22.9% in the 1980s. If you were born in the 1980s, a chart with no retrogrades is much less unusual than for someone born in the 1960s.
        </p>
      </section>

      <section id="myths">
        <h2 className={H2}>Common claims about natal retrogrades, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;A chart with one or no retrogrades is extremely rare.&quot;</strong> Not true: 32.6% of births have zero or one.</li>
          <li><strong>&quot;Four or more retrogrades is rare.&quot;</strong> Only partly: 22% of births have four or more. Five or more (6.7%) is the genuinely uncommon group.</li>
          <li><strong>&quot;About 25% of people have Mercury retrograde.&quot;</strong> Too high. The figure is 19.2%, close to the 18% to 20% most astrologers quote.</li>
          <li><strong>&quot;Pluto is retrograde about half the time.&quot;</strong> Slightly high: 43.3% from 1950 to 2029.</li>
          <li><strong>&quot;Retrograde means the planet moves backward.&quot;</strong> No planet reverses its orbit. It is a line-of-sight effect, explained <a className={A} href="#astronomy">below</a>.</li>
        </ul>
      </section>

      <section id="meanings">
        <h2 className={H2}>What each retrograde planet means in a birth chart</h2>
        <p className={P}>
          Read each retrograde planet by its sign and house as usual, then add the retrograde note: this part of life develops in its own way and in its own time. These are traditional interpretations for reflection, not predictions.
        </p>
        {MEAN.map(([p, m, h]) => (
          <div key={p}>
            <h3 className={H3}>{p} retrograde in the birth chart</h3>
            <p className={P}>{m} <em>What helps:</em> {h}</p>
          </div>
        ))}
        <p className={P}>
          For the current sky rather than your birth, see the <Link className={A} href="/mercury-retrograde">Mercury retrograde tracker</Link> and the <Link className={A} href="/retrograde-calendar">retrograde calendar</Link>.
        </p>
      </section>

      <section id="personal">
        <h2 className={H2}>Personal planets vs outer planets</h2>
        <p className={P}>
          Not all retrogrades carry the same weight. Mercury, Venus and Mars retrograde in short, infrequent periods, so having one marks you out from most people born that year: 67.5% of people have none of the three retrograde. Jupiter and Saturn are retrograde for four to five months a year, about a third of people share each. Uranus, Neptune and Pluto are retrograde for about five months every year, so everyone born in the same half-year shares them.
        </p>
        <p className={P}>
          A practical rule: give a personal-planet retrograde real attention, especially if that planet rules your Rising sign (check with the <Link className={A} href="/chart-ruler-calculator">chart ruler calculator</Link>) or sits on an angle. Treat outer-planet retrogrades as background unless the planet is prominent in your chart.
        </p>
      </section>

      <section id="stationary">
        <h2 className={H2}>Stationary planets: born as a planet turned</h2>
        <p className={P}>
          Before a planet turns retrograde or direct it slows almost to a stop, staying on nearly the same degree for days. A planet born in that pause is called stationary, and astrologers read it as one of the strongest placements in a chart, whether it is about to turn retrograde or direct. Only 8.6% of births fall within two days of a Mercury turn, 1.7% near a Venus turn and 1.3% near a Mars turn.
        </p>
        <p className={P}>
          Stationary planets are also why calculators sometimes disagree. A planet that turns within a day of your birth may be listed as retrograde on one site and direct on another, depending on the ephemeris and the birth time used. We found one widely quoted celebrity chart where Jupiter was retrograde by less than a thousandth of a degree per day, turning direct the next day, and many articles leave it off the list. If your result shows a planet moving at almost zero speed, read it as stationary rather than simply retrograde or direct.
        </p>
      </section>

      <section id="later">
        <h2 className={H2}>Do natal retrogrades change later in life?</h2>
        <p className={P}>
          Your birth chart never changes, but two techniques show retrogrades developing over time:
        </p>
        <ul className={UL}>
          <li><strong>Secondary progressions</strong> move the chart forward one day for each year of life. Because Mercury retrogrades last about three weeks, a natal Mercury retrograde usually turns direct by progression within about 22 years, often less, and many astrologers link that year to a shift in confidence or expression. A direct planet can also turn retrograde by progression. See the <Link className={A} href="/secondary-progressions-calculator">secondary progressions calculator</Link>.</li>
          <li><strong>Retrogrades in the sky</strong> repeat your natal pattern. Many people born with Mercury retrograde say current Mercury retrogrades feel familiar or even productive, and astrologers suggest using them for revision and reflection.</li>
          <li><strong>Returns</strong> of a planet that was retrograde at birth can happen several times, because the planet passes your natal degree forward, backward and forward again.</li>
        </ul>
      </section>

      <section id="astronomy">
        <h2 className={H2}>What retrograde actually is</h2>
        <p className={P}>
          Every planet always orbits the Sun in the same direction. Retrograde motion is an effect of viewpoint. Earth moves faster than the outer planets, so when Earth overtakes Mars, Jupiter or Saturn on the inside track, those planets appear to slide backward against the stars for a while, the way a slower car seems to drift backward as you pass it. Mercury and Venus orbit inside Earth&apos;s path and move faster than we do; they appear retrograde when they swing between Earth and the Sun. Outer planets are retrograde when they sit roughly opposite the Sun in the sky, so retrograde Mars, Jupiter or Saturn are at their brightest and closest.
        </p>
        <p className={P}>
          Ancient astronomers explained the loops with epicycles until Copernicus showed in the sixteenth century that they come from Earth&apos;s own motion. Astrologers kept the symbolism: a planet that appears to reverse is read as turning its energy back on itself.
        </p>
      </section>

      <section id="differ">
        <h2 className={H2}>Why different sites list different retrogrades</h2>
        <ul className={UL}>
          <li><strong>Stationary planets:</strong> a planet near a turn can come out either way depending on the ephemeris and birth time.</li>
          <li><strong>Extra bodies:</strong> some sites add Chiron, asteroids or the lunar nodes. The mean lunar node always moves backward, so counting it adds a retrograde to every chart. This calculator lists the eight planets only.</li>
          <li><strong>Missing birth time:</strong> a noon default can flip Mercury if it turned that day.</li>
          <li><strong>Zodiac:</strong> retrograde status is the same in any zodiac, but signs and houses are not. This calculator uses the Western tropical zodiac; sites built on a different zodiac place every planet about 24 degrees away and give different signs.</li>
        </ul>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Planet positions come from the astronomy-engine library through the same code that powers this calculator. A planet counts as retrograde when its ecliptic longitude is decreasing, measured across two hours. We checked all eight planets at 12:00 Universal Time on each of the 29,220 days from 1 January 1950 to 31 December 2029, so every share above is a share of days in that period. Retrograde lengths come from the days on which each planet changed direction; the &quot;within two days of a turn&quot; figures count days within two days either side of a station. Interpretations are traditional and offered for reflection and entertainment.
        </p>
      </section>
    </div>
  );
}
