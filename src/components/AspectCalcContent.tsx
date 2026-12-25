import Link from "next/link";
import { AS_DATA as D } from "@/lib/aspectData";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const A = "underline underline-offset-4";
const TH = "py-2 pr-3 font-normal";
const N = D.N.toLocaleString("en-US");

const MAJOR: [string, string, string, string, string, string][] = [
  ["Conjunction", "0", "8", "Fusion", "Two planets act as one. Intensity and focus, for better or worse depending on the planets.", "conjunction"],
  ["Sextile", "60", "5", "Harmonious", "An opening that rewards effort. Easy to ignore, easy to use.", "sextile"],
  ["Square", "90", "7", "Tense", "Friction that pushes you to act. Often the engine of change.", "square"],
  ["Trine", "120", "7", "Harmonious", "Natural flow and talent that can feel too easy to notice.", "trine"],
  ["Opposition", "180", "8", "Tense", "Two sides facing each other. A call for balance, often played out through other people.", "opposition"],
];

const MINOR: [string, string, string][] = [
  ["Semi-sextile", "30", "Mild adjustment between neighbouring signs"],
  ["Semi-square", "45", "Low-grade irritation"],
  ["Quintile", "72", "Creative skill, a fifth of the circle"],
  ["Sesquiquadrate", "135", "Pressure that builds, like a square and a half"],
  ["Biquintile", "144", "Creative skill, two fifths of the circle"],
  ["Quincunx", "150", "Awkward fit between signs with nothing in common"],
];

const PLANETS = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"] as const;
const pct = (v: number) => v.toFixed(1) + "%";

export default function AspectCalcContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[
          ["quick-answer", "Quick answer"],
          ["major", "The 5 major aspects"],
          ["orbs", "Orbs"],
          ["applying", "Applying and separating"],
          ["grid", "Reading the grid"],
          ["count", "How many aspects"],
          ["pairs", "Common pairs"],
          ["unaspected", "Unaspected planets"],
          ["patterns", "Patterns"],
          ["hard-soft", "Hard vs soft"],
          ["minor", "Minor aspects"],
          ["examples", "Examples"],
          ["angles", "Angles"],
          ["birth-time", "Birth time"],
          ["method", "Method"],
        ].map(([id, t]) => (
          <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>
        ))}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What a natal aspect calculator does</h2>
        <p className={P}>
          An aspect is the angle between two planets, measured along the zodiac. A natal aspect calculator takes your birth date, time and place, finds where each planet stood, and lists every pair whose angle is close to one of the classic angles: 0, 60, 90, 120 or 180 degrees. How close is close enough is called the orb.
        </p>
        <p className={P}>
          Most aspect pages stop at definitions. We ran the same calculator on {N} random birth moments to show what a normal chart looks like. The typical chart has <strong>{D.median} major aspects between the ten planets</strong>, with 8 to 15 covering the middle 80%. About {D.exact}% of charts have at least one aspect within 1 degree of exact. That gives you something to compare your own chart against.
        </p>
        <p className={P}>
          Everything here is Western and tropical. Aspects are the layer that connects the planets in signs and <Link href="/house-calculator" className={A}>houses</Link> into one picture, so read them together with your <Link href="/big-3" className={A}>Big 3</Link> and the full <Link href="/birth-chart" className={A}>birth chart</Link>.
        </p>
      </section>

      <section id="major">
        <h2 className={H2}>The five major aspects</h2>
        <p className={P}>
          The five major aspects are the ones Ptolemy described, and they divide the 360-degree circle evenly. In a real chart they are not equally common. The last column shows how often each one appears among all the aspects we counted.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Aspect</th><th className={TH}>Angle</th><th className={TH}>Orb here</th><th className={TH}>Tone</th><th className={TH}>Meaning</th><th className={TH}>Share of aspects</th></tr></thead>
            <tbody>
              {MAJOR.map(([n, a, o, t, m, k]) => (
                <tr key={n} className="border-b border-white/5 align-top"><td className="py-2 pr-3">{n}</td><td className="py-2 pr-3">{a} deg</td><td className="py-2 pr-3">{o} deg</td><td className="py-2 pr-3">{t}</td><td className="py-2 pr-3 text-[#cfc6ea]">{m}</td><td className="py-2 pr-3">{pct((D.byType as Record<string, number>)[k])}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Squares are the most common aspect and oppositions the least, which follows from the orbs and from the geometry of the planets. The sextile has the narrowest orb, so it is rarer than its angle suggests, but it still shows up often because it is easy to reach. Squares and trines each take about a quarter of all aspects.
        </p>
      </section>

      <section id="orbs">
        <h2 className={H2}>Orbs: how close is close enough</h2>
        <p className={P}>
          No two planets sit at exactly 90.000 degrees. An orb is the allowed gap on either side. This calculator allows 8 degrees for conjunctions and oppositions, 7 for squares and trines and 5 for sextiles. It trims the orb to 6 for Uranus, Neptune and Pluto, 5 for the angles and lunar nodes and 4 for Chiron. Aspects between two outer planets are left out, because Uranus, Neptune and Pluto move so slowly that whole generations share them.
        </p>
        <p className={P}>
          Astrologers disagree about orbs, and the choice changes the count a lot. If you use one flat orb for every aspect, the average chart has about {D.flat["2"]} aspects at 2 degrees, {D.flat["4"]} at 4 degrees, {D.flat["6"]} at 6 degrees and {D.flat["8"]} at 8 degrees. A tight-orb astrologer and a wide-orb astrologer are reading very different charts from the same data.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Distance from exact</th><th className={TH}>Share of aspects</th><th className={TH}>How to read it</th></tr></thead>
            <tbody>
              {[["0 to 1 degrees", D.orbB[0], "Exact. Usually the loudest aspect in the chart."],
                ["1 to 2 degrees", D.orbB[1], "Very tight. Strong and easy to spot in daily life."],
                ["2 to 3 degrees", D.orbB[2], "Tight. Clearly active."],
                ["3 to 5 degrees", D.orbB[3] + D.orbB[4], "Moderate. Counts, with less force."],
                ["5 to 8 degrees", D.orbB[5] + D.orbB[6] + D.orbB[7], "Wide. Background colour rather than a main theme."]].map(([r, v, t]) => (
                <tr key={String(r)} className="border-b border-white/5"><td className="py-2 pr-3">{r}</td><td className="py-2 pr-3">{pct(Number(v))}</td><td className="py-2 pr-3 text-[#cfc6ea]">{t}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>
          About {pct(D.orbB[0] + D.orbB[1] + D.orbB[2])} of all aspects fall inside 3 degrees, so a rule of thumb is to read those first. The tightest aspect in a typical chart is only about {D.tightest} degrees from exact.
        </p>
      </section>

      <section id="applying">
        <h2 className={H2}>Applying and separating aspects</h2>
        <p className={P}>
          An aspect is applying when the planets are moving toward the exact angle, and separating when they are moving away from it. Applying aspects are traditionally read as more active, because the connection is still building. The Moon is the fastest body, so a Moon aspect can go from applying to separating within hours, and its direction depends on the exact birth time.
        </p>
        <p className={P}>
          In our sample, {pct(D.applying)} of aspects were applying, which is close to an even split, as it should be. An applying aspect is not better or worse than a separating one. The label tells you where the story is in its arc.
        </p>
      </section>

      <section id="grid">
        <h2 className={H2}>How to read an aspect grid</h2>
        <p className={P}>
          The aspect grid, or aspectarian, is the triangle of squares at the bottom of many chart printouts. Planets run down one side and along the other, and each cell shows the aspect between that pair, often with the orb and an A or S for applying or separating. Our calculator shows the grid and a sorted list.
        </p>
        <p className={P}>
          Here is a simple three-step way to read it. First, sort by orb and read the three or four tightest aspects, because they do most of the talking. Second, for each one, name the two planets and the tone of the aspect, such as Venus square Saturn: affection (Venus) meeting caution and delay (Saturn) with friction. Third, add the signs and houses, which tell you how and where it plays out. Aspects involving the Sun, Moon, Ascendant and personal planets (Mercury, Venus, Mars) usually matter most for day-to-day experience.
        </p>
      </section>

      <section id="count">
        <h2 className={H2}>How many aspects should a chart have</h2>
        <p className={P}>
          There is no right number. Across {N} random charts, the count of major aspects among the ten planets ranged from {D.min} to {D.max}. The median was {D.median} and the average {D.mean}. Ten percent of charts had {D.p10} or fewer, and ten percent had {D.p90} or more. No chart in the sample had zero aspects.
        </p>
        <p className={P}>
          A chart with many aspects is tightly wired, and each planet is connected to several others. A chart with few has more separate parts, which many astrologers read as a more compartmentalised temperament. Neither is better. Treat it as a feature of the chart, not a score.
        </p>
        <h3 className={H3}>Aspects per planet</h3>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Planet</th><th className={TH}>Average aspects</th></tr></thead>
            <tbody>
              {PLANETS.map((p) => (<tr key={p} className="border-b border-white/5"><td className="py-2 pr-3">{p}</td><td className="py-2 pr-3">{(D.perPlanet as Record<string, number>)[p].toFixed(2)}</td></tr>))}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Uranus, Neptune and Pluto average fewer aspects because the calculator skips outer-to-outer pairs and uses a tighter orb for them. The Moon, Mars, Jupiter and Saturn come out near the top.
        </p>
      </section>

      <section id="pairs">
        <h2 className={H2}>Which planet pairs aspect most often</h2>
        <p className={P}>
          Some pairs are limited by geometry. Mercury can never be more than about 28 degrees from the Sun, and Venus never more than about 48 degrees, so they can only meet the Sun in a conjunction. That makes <strong>Sun and Venus the rarest pairing, in aspect in only {pct(D.bottom[0][1])} of charts</strong>, and Sun and Mercury in {pct(D.bottom[1][1])}.
        </p>
        <p className={P}>
          At the other end, the pairs most often in aspect are {D.top[0][0].replace("-", " and ")} ({pct(D.top[0][1])} of charts), {D.top[1][0].replace("-", " and ")} ({pct(D.top[1][1])}) and {D.top[2][0].replace("-", " and ")} ({pct(D.top[2][1])}). So if you have Venus aspecting Mars, you have company: roughly a third of people do.
        </p>
      </section>

      <section id="unaspected">
        <h2 className={H2}>Unaspected planets</h2>
        <p className={P}>
          A planet with no major aspects at all is called unaspected. Astrologers often describe it as acting alone, in an all or nothing way, since it has no partner to filter it. It is more common than people expect: <strong>{pct(D.anyUn)} of charts have at least one unaspected planet</strong>.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Planet</th><th className={TH}>Charts where it is unaspected</th></tr></thead>
            <tbody>
              {PLANETS.map((p) => (<tr key={p} className="border-b border-white/5"><td className="py-2 pr-3">{p}</td><td className="py-2 pr-3">{pct((D.unasp as Record<string, number>)[p])}</td></tr>))}
            </tbody>
          </table>
        </div>
        <p className={P}>
          The outer planets lead this list, again because of the tighter orb and the skipped outer pairs. For the personal planets, about 1 chart in 20 has an unaspected Moon or Mars.
        </p>
      </section>

      <section id="patterns">
        <h2 className={H2}>Aspect patterns: grand trines, T-squares and more</h2>
        <p className={P}>
          When aspects link up, they can form a pattern. A grand trine joins three planets with three trines. A T-square is an opposition with a third planet squaring both ends. A grand cross is two oppositions linked by four squares. A <Link className={A} href="/guides/stellium-astrology">stellium</Link> is three or more planets in one sign.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Pattern</th><th className={TH}>Charts that have it</th></tr></thead>
            <tbody>
              <tr className="border-b border-white/5"><td className="py-2 pr-3">T-square</td><td className="py-2 pr-3">{pct(D.ts)}</td></tr>
              <tr className="border-b border-white/5"><td className="py-2 pr-3">Grand trine</td><td className="py-2 pr-3">{pct(D.gt)}</td></tr>
              <tr className="border-b border-white/5"><td className="py-2 pr-3">Grand cross</td><td className="py-2 pr-3">{pct(D.gc)}</td></tr>
              <tr className="border-b border-white/5"><td className="py-2 pr-3">3 or more planets in one sign</td><td className="py-2 pr-3">{pct(D.stel3)}</td></tr>
              <tr className="border-b border-white/5"><td className="py-2 pr-3">4 or more planets in one sign</td><td className="py-2 pr-3">{pct(D.stel4)}</td></tr>
            </tbody>
          </table>
        </div>
        <p className={P}>
          A T-square shows up in more than one chart in four, so it is common, not rare. A grand cross appears in about 1 chart in 300, so it is a real standout. Many people who find a pattern in their chart treat it as unique, and the numbers say that depends on which pattern. These counts use the same orbs as the calculator and count planets only, with no angles or points.
        </p>
      </section>

      <section id="hard-soft">
        <h2 className={H2}>Hard and soft aspects</h2>
        <p className={P}>
          Astrologers group squares and oppositions as hard or tense, sextiles and trines as soft or harmonious, and conjunctions as neutral. In our sample the split is {pct(D.soft)} soft, {pct(D.hard)} hard and {pct(D.conj)} conjunctions. Nearly every chart has both kinds, so the question is never whether you have hard aspects but where they sit.
        </p>
        <p className={P}>
          Do not read hard as bad and soft as good. Hard aspects create the friction that many people credit for their drive and skill. Soft aspects give ease, which can also mean you never feel pushed to develop a talent. The planets involved matter more than the label.
        </p>
      </section>

      <section id="minor">
        <h2 className={H2}>Minor aspects</h2>
        <p className={P}>
          Minor aspects come from other divisions of the circle. They use small orbs, usually 1 to 3 degrees, and most astrologers give them less weight than the five major ones. This calculator reports the five major aspects only, so the list below is for reference.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Aspect</th><th className={TH}>Angle</th><th className={TH}>Flavour</th></tr></thead>
            <tbody>
              {MINOR.map(([n, a, t]) => (<tr key={n} className="border-b border-white/5"><td className="py-2 pr-3">{n}</td><td className="py-2 pr-3">{a} deg</td><td className="py-2 pr-3 text-[#cfc6ea]">{t}</td></tr>))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="examples">
        <h2 className={H2}>Reading three aspects: examples</h2>
        <p className={P}>
          <strong>Moon trine Venus.</strong> Feelings (Moon) flow easily into affection and taste (Venus). People with this aspect often come across as warm and easy to be around. The risk is comfort: with nothing pushing back, it can be hard to leave a pleasant situation.
        </p>
        <p className={P}>
          <strong>Mercury square Saturn.</strong> Thinking and speech (Mercury) meet caution and self-doubt (Saturn). It often shows up as careful, slow, thorough thinking, and sometimes as a fear of saying the wrong thing. Many writers and analysts have it, because the friction forces them to be precise.
        </p>
        <p className={P}>
          <strong>Sun opposition Moon.</strong> Identity (Sun) and emotional needs (Moon) sit on opposite sides of the chart. You are born close to a Full Moon. It is read as a pull between what you want and what you need, and it often settles through other people who mirror one side back to you.
        </p>
        <p className={P}>
          In each case the signs and houses add the detail. Mercury square Saturn in Gemini and the 3rd house is about learning and speech. The same aspect in Capricorn and the 10th house is about public work and reputation.
        </p>
      </section>

      <section id="angles">
        <h2 className={H2}>Aspects to the Ascendant and Midheaven</h2>
        <p className={P}>
          With an exact birth time, the Ascendant and Midheaven count as chart points that can take aspects too. A planet conjunct the Ascendant is strongly marked in how you come across. A planet conjunct the Midheaven is marked in your public role. Because the angles move through the whole zodiac each day, a few minutes of error can change which planets touch them, so check your birth time before leaning on these. Your Ascendant sign is on the <Link href="/rising-sign" className={A}>rising sign calculator</Link>, and the ruler of that sign is on the <Link href="/chart-ruler-calculator" className={A}>chart ruler calculator</Link>.
        </p>
      </section>

      <section id="birth-time">
        <h2 className={H2}>Do you need your birth time for aspects</h2>
        <p className={P}>
          For aspects between planets, almost never. The planets move slowly enough that a few hours changes little. The Moon is the exception. It travels about 13 degrees a day, so without a birth time the Moon can be off by up to about 6.5 degrees, which is enough to change which aspects it makes. Aspects to the Ascendant and Midheaven need an exact time, since the angles turn a full circle every day. If you only know the date, treat Moon and angle aspects as provisional. Your angles are on the <Link href="/rising-sign" className={A}>rising sign calculator</Link>, and the planets that run retrograde in your chart are on the <Link href="/natal-retrograde-calculator" className={A}>natal retrograde calculator</Link>.
        </p>
      </section>

      <section id="method">
        <h2 className={H2}>Method and sample size</h2>
        <p className={P}>
          We drew {N} random birth moments between 1950 and 2025 and calculated the ten planets from the Sun to Pluto with the Swiss Ephemeris in the tropical zodiac. We then found aspects with the same orbs this calculator uses, skipping pairs of outer planets, and counted the results. Applying and separating were tested with a very small time step, so that the Moon is handled correctly. Percentages are accurate to about one percentage point. The numbers describe chart geometry across a large group of births. They do not say that any aspect predicts an event or a trait.
        </p>
      </section>
    </div>
  );
}
