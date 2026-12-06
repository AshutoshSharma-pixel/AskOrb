import Link from "next/link";
import { LR } from "@/lib/lunarReturnData";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const A = "underline underline-offset-4";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const pct = (v: number) => v.toFixed(1) + "%";
const SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
const dh = (h: number) => { const d = Math.floor(h / 24), r = h - d * 24, hh = Math.floor(r), mm = Math.round((r - hh) * 60); return `${d} days ${hh} h ${String(mm).padStart(2, "0")} min`; };
const tot = (o: Record<string, number>) => Object.values(o).reduce((a, b) => a + b, 0);
const PY = LR.perYear as unknown as Record<string, number>, PS = LR.perSR as unknown as Record<string, number>;

const HOUSE: [string, string][] = [
  ["1st", "You, your body and how you come across. A month to start things and look after yourself."],
  ["2nd", "Money, possessions and self-worth. Spending, earning and what makes you feel secure."],
  ["3rd", "Messages, errands, siblings, neighbours and learning. A busy, talkative month."],
  ["4th", "Home, family and the past. A quieter, more private month centred on where you live."],
  ["5th", "Fun, romance, creativity and children. A month that wants play and self-expression."],
  ["6th", "Work, routines and health. Habits, chores and daily practice take the lead."],
  ["7th", "Partners, close friends and one-to-one dealings. Other people set the emotional tone."],
  ["8th", "Intimacy, shared money and deep feelings. Trust, debts and letting go."],
  ["9th", "Travel, study and big ideas. A month that wants a wider view."],
  ["10th", "Career and public life. Attention on work, status and responsibility."],
  ["11th", "Friends, groups and plans. Community and future goals shape the month."],
  ["12th", "Rest, solitude and the unseen. A month for retreat, reflection and recovery."],
];
const ASC_TONE: Record<string, string> = {
  Aries: "fast and direct", Taurus: "steady and comfort seeking", Gemini: "curious and busy", Cancer: "protective and sensitive",
  Leo: "warm and visible", Virgo: "practical and detail minded", Libra: "social and peace keeping", Scorpio: "intense and private",
  Sagittarius: "restless and hopeful", Capricorn: "serious and goal driven", Aquarius: "independent and experimental", Pisces: "soft and intuitive",
};

const PLANETS: [string, string][] = [
  ["Sun", "Moves about 27 degrees between returns, so it changes house almost every month. Its house shows where your energy and conscious attention go."],
  ["Mercury", "Shows what you think and talk about most. Retrograde Mercury in a return often brings revisions, delays and old conversations back."],
  ["Venus", "Shows where pleasure, affection and spending gather. Venus on an angle often marks a sociable or romantic month."],
  ["Mars", "Shows where effort and friction go. Mars in the 1st or 7th can mean a quick-tempered or competitive month; in the 6th, a hard-working one."],
  ["Jupiter", "Changes house slowly across returns. Its house is where things grow or open up, and Jupiter on an angle is usually a welcome sign."],
  ["Saturn", "Shows where the month asks for patience and responsibility. Saturn conjunct the return Moon tends to feel sober or tired."],
  ["Uranus, Neptune, Pluto", "Barely move from month to month, so their signs repeat for years. Their houses change, and they matter most when they sit on an angle or aspect the return Moon tightly."],
];

export default function LunarReturnContent() {
  const iv = LR.ivHours, step = LR.step;
  const back45 = step[7] + step[8];
  const y13 = (100 * (PY["13"] ?? 0)) / tot(PY), s14 = (100 * (PS["14"] ?? 0)) / tot(PS);
  const aL = LR.ascLondon, aN = LR.ascNY;
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "What it is"], ["key-facts", "Key facts"], ["timing", "How often"], ["read", "How to read it"], ["moon-house", "Moon in the houses"], ["house-step", "How the house moves"],
          ["planets", "Other planets"], ["overlay", "Natal overlay"], ["ascendant", "Ascendant"], ["phase", "Moon phase"], ["oob", "Out of bounds and Supermoon"], ["location", "Which city"], ["routine", "Monthly routine"], ["vs", "vs solar return"], ["birth-time", "Birth time"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What a Western lunar return calculator does</h2>
        <p className={P}>
          A lunar return is the moment each month when the Moon comes back to the exact degree it held when you were born. A chart cast for that moment is read as the emotional weather of the month ahead, until the next return. This calculator finds the exact moment of your next returns, draws the chart for the city you choose, and shows the Rising sign and the house of the Moon.
        </p>
        <p className={P}>
          Everything here is Western and tropical, using the Swiss Ephemeris. To go beyond the usual definitions, we calculated {LR.returns.toLocaleString("en-US")} lunar returns for {LR.births} random birth charts across ten years. The tables show how long the gap between returns really is, how many returns fit in a year, why the Moon jumps around your houses in a pattern, and why some rising signs turn up far more often than others. Read it alongside your <Link href="/birth-chart" className={A}>birth chart</Link> and your <Link href="/moon-sign" className={A}>Moon sign</Link>.
        </p>
      </section>

      <section id="key-facts">
        <h2 className={H2}>Lunar return key facts</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li>The gap between two lunar returns averages {dh(iv.mean)}, and ranges from {dh(iv.min)} to {dh(iv.max)}.</li>
          <li>A calendar year holds 13 lunar returns {pct(y13)} of the time and 14 the rest of the time.</li>
          <li>Between one birthday and the next you get 14 lunar returns in {pct(s14)} of years.</li>
          <li>Each return lands about 3 days earlier in the calendar month than the one before.</li>
          <li>The Moon falls in each house about one month in twelve, but it moves back 4 or 5 houses from one return to the next {pct(back45)} of the time.</li>
          <li>At London&apos;s latitude, Leo to Scorpio rising returns are more than three times as common as Aries or Pisces rising ones.</li>
          <li>About once a year your lunar return falls close to a New Moon, and about once a year close to a Full Moon.</li>
        </ul>
      </section>

      <section id="timing">
        <h2 className={H2}>How often a lunar return happens</h2>
        <p className={P}>
          The Moon goes once around the zodiac in about 27.3 days, measured against the zodiac rather than against the Sun. That is shorter than the 29.5 day cycle of phases from New Moon to New Moon, which is why your lunar return is not tied to any particular phase.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Measure</th><th className={TH}>Result</th></tr></thead>
            <tbody>
              <tr className="border-b border-white/5"><td className={TD}>Shortest gap between returns</td><td className={TD}>{dh(iv.min)}</td></tr>
              <tr className="border-b border-white/5"><td className={TD}>Average gap</td><td className={TD}>{dh(iv.mean)}</td></tr>
              <tr className="border-b border-white/5"><td className={TD}>Longest gap</td><td className={TD}>{dh(iv.max)}</td></tr>
              <tr className="border-b border-white/5"><td className={TD}>Moon speed at the return</td><td className={TD}>{LR.speed.min.toFixed(1)}° to {LR.speed.max.toFixed(1)}° a day</td></tr>
              <tr className="border-b border-white/5"><td className={TD}>Returns in a calendar year</td><td className={TD}>13 ({pct(y13)}) or 14 ({pct(100 - y13)})</td></tr>
              <tr className="border-b border-white/5"><td className={TD}>Returns between birthdays</td><td className={TD}>13 ({pct(100 - s14)}) or 14 ({pct(s14)})</td></tr>
            </tbody>
          </table>
        </div>
        <p className={P}>
          The gap varies by about six hours because the Moon speeds up and slows down along its elliptical orbit. A month is longer than 27.3 days, so each return arrives roughly three days earlier in the calendar month, and once or twice a year two returns land in the same calendar month.
        </p>
      </section>

      <section id="read">
        <h2 className={H2}>How to read a lunar return chart, step by step</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li><strong>The Moon&apos;s house.</strong> The return Moon is always in your natal Moon sign, so its house is what changes and it is the headline of the month.</li>
          <li><strong>The Ascendant.</strong> The rising sign sets the mood and the way you approach the month. Look at where its ruling planet sits too.</li>
          <li><strong>The Moon&apos;s aspects.</strong> The two or three tightest aspects to the Moon describe how easy or tense the month feels. The <Link href="/aspect-calculator" className={A}>aspect calculator</Link> explains each aspect.</li>
          <li><strong>Planets on the angles.</strong> Any planet close to the Ascendant, IC, Descendant or Midheaven is loud this month.</li>
          <li><strong>Overlay your natal chart.</strong> Note which natal house the return Ascendant falls in, and any return planet sitting on a natal planet.</li>
          <li><strong>Read the series.</strong> One return is a snapshot. Comparing three or four in a row shows which themes keep returning.</li>
        </ol>
      </section>

      <section id="moon-house">
        <h2 className={H2}>Lunar return Moon in the houses</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Moon in</th><th className={TH}>What the month emphasises</th><th className={TH}>Share of returns</th></tr></thead>
            <tbody>{HOUSE.map(([h, t], i) => <tr key={h} className="border-b border-white/5 align-top"><td className={TD}>{h} house</td><td className={`${TD} text-[#cfc6ea]`}>{t}</td><td className={TD}>{pct(LR.houseLondon[i])}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Shares are for returns cast in London. New York gives the same result: every house gets about one return in twelve over time, so no house is rare.</p>
        <h3 className="mt-6 font-display text-xl">When the return Moon is intercepted</h3>
        <p className={P}>
          With Placidus houses, a sign can sit wholly inside a house without touching any house cusp. Astrologers call that sign intercepted, and some read an intercepted return Moon as feelings that are harder to act on that month. Because your return Moon is always in your natal Moon sign, this depends on where you cast the chart. In our returns the Moon sign was intercepted {pct(LR.intercepted.London)} of the time in London, {pct(LR.intercepted.NewYork)} in New York and {pct(LR.intercepted.Sydney)} in Sydney, since interceptions grow more common further from the equator. The <Link href="/house-calculator" className={A}>house calculator</Link> explains interception in birth charts.
        </p>
      </section>

      <section id="house-step">
        <h2 className={H2}>Why the Moon jumps back four or five houses each month</h2>
        <p className={P}>
          Between two returns the Earth turns about 27.4 times, which leaves the sky about 143 degrees further round at the return moment than at the last one. Because the Moon itself is back at the same degree, that shift shows up as the Moon landing in a different house, usually four or five houses earlier.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Next month the Moon moves</th><th className={TH}>Share</th></tr></thead>
            <tbody>
              {[[6, "back 6 houses"], [5, "back 7 houses"], [7, "back 5 houses"], [8, "back 4 houses"], [9, "back 3 houses"], [4, "back 8 houses"]].sort((a, b) => step[b[0] as number] - step[a[0] as number]).map(([k, t]) => (
                <tr key={k} className="border-b border-white/5"><td className={TD}>{t}</td><td className={TD}>{pct(step[k as number])}</td></tr>))}
            </tbody>
          </table>
        </div>
        <p className={P}>So if this month&apos;s return Moon is in your 10th house, next month it will most likely be in the 5th or 6th. Over three returns it tends to sweep through very different parts of life, which is one reason astrologers read lunar returns as a series.</p>
      </section>

      <section id="planets">
        <h2 className={H2}>The other planets in a lunar return</h2>
        <p className={P}>
          After the Moon and the Ascendant, the other planets add detail. Read each by house first, then by any tight aspect to the Moon or an angle. Because the Sun and the fast planets move quickly, they shift a lot from one return to the next, while the outer planets stay almost still.
        </p>
        <div className="mt-4 space-y-3">
          {PLANETS.map(([k, t]) => <div key={k} className="glass p-5"><h3 className="font-display text-lg">{k} in the lunar return</h3><p className="mt-1 text-sm leading-relaxed text-[#d8d3e6]">{t}</p></div>)}
        </div>
      </section>

      <section id="overlay">
        <h2 className={H2}>Overlaying the return on your natal chart</h2>
        <p className={P}>
          A return chart has its own houses, but it also sits on top of your birth chart. Two checks are worth doing every month. First, find which natal house the return Ascendant falls in: many astrologers read this as the area of life the month is really about. Second, look for any return planet within two or three degrees of a natal planet or angle, because that natal placement is being lit up. A return Ascendant close to your natal Ascendant, or a return Moon close to a natal angle, tends to mark a more noticeable month. Our <Link href="/house-calculator" className={A}>house calculator</Link> shows your natal houses.
        </p>
      </section>

      <section id="ascendant">
        <h2 className={H2}>Lunar return Ascendant meaning, and why some signs rise more often</h2>
        <p className={P}>
          The Ascendant of a lunar return is read as the tone of the month: the mood you meet things with. Fire rising months tend to feel fast, earth rising months steady, air rising months social and water rising months sensitive. Signs do not rise for equal lengths of time, so in northern latitudes some appear far more often than others.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Rising sign</th><th className={TH}>Tone of the month</th><th className={TH}>London</th><th className={TH}>New York</th></tr></thead>
            <tbody>{SIGNS.map((s, i) => <tr key={s} className="border-b border-white/5"><td className={TD}>{s}</td><td className={`${TD} text-[#cfc6ea]`}>{ASC_TONE[s]}</td><td className={TD}>{pct(aL[i])}</td><td className={TD}>{pct(aN[i])}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          In London, Leo to Scorpio rise in about {pct(aL[5])} of returns each, while Aries and Pisces rise in only about {pct(aL[0])}. The gap is smaller in New York, which is further south. If you check your <Link href="/rising-sign" className={A}>rising sign</Link> page you will see the same effect explained for birth charts.
        </p>
      </section>

      <section id="phase">
        <h2 className={H2}>New Moon and Full Moon lunar returns</h2>
        <p className={P}>
          Your lunar return can fall in any phase. Each of the eight phases turned up in about one return in eight in our data. A return within 15 degrees of a New Moon happened in {pct(LR.newMoonPct)} of returns, and within 15 degrees of a Full Moon in {pct(LR.fullMoonPct)}, so each happens about once a year. Many astrologers treat a New Moon lunar return as a fresh start and a Full Moon one as a month when things come to a head. The <Link href="/moon-phase-calendar" className={A}>moon phase calendar</Link> shows the phases for any month.
        </p>
      </section>

      <section id="oob">
        <h2 className={H2}>Out of bounds and Supermoon lunar returns</h2>
        <p className={P}>
          Two extra conditions change how a lunar return is read. A Moon is out of bounds when its declination goes beyond the Sun&apos;s furthest reach, about 23.44 degrees north or south. Astrologers read an out of bounds Moon as a month when feelings run outside the usual limits. A Supermoon return happens when the Moon is unusually close to Earth, and a Micromoon return when it is unusually far.
        </p>
        <p className={P}>
          We checked {LR.oob.n.toLocaleString("en-US")} returns from 2021 to 2040. Overall {pct(LR.oob.pct)} were out of bounds, but it depends entirely on your natal Moon sign and the year.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Natal Moon sign</th><th className={TH}>Returns out of bounds, 2021 to 2040</th></tr></thead>
            <tbody>{SIGNS.map((sg, i) => <tr key={sg} className="border-b border-white/5"><td className={TD}>{sg}</td><td className={TD}>{pct(LR.oob.bySign[i])}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Only Moons in Gemini, Cancer, Sagittarius and Capricorn get out of bounds returns often, at about four in ten over this period. Moons in Aries, Virgo, Libra and Pisces never do. Out of bounds months also come in waves that follow the Moon&apos;s 18.6 year nodal cycle: they were common from 2022 to 2027 ({pct(LR.oob.byYear["2024"])} of all returns in 2024) and disappear completely from 2031 to 2037. Supermoon returns, with the Moon closer than about 361,900 km, were {pct(LR.oob.super)} of returns, and Micromoon returns, further than about 403,500 km, were {pct(LR.oob.micro)}.
        </p>
      </section>

      <section id="location">
        <h2 className={H2}>Which city to use</h2>
        <p className={P}>
          The Moon&apos;s position at the return moment is the same everywhere, but the Ascendant and houses depend on where you are. Most astrologers cast the chart for the place you are in at the return moment, so enter a different city if you are travelling. Moving only a few hundred kilometres east or west can change the rising sign.
        </p>
        <p className={P}>
          Some astrologers prefer to cast every return for their home city, so the series stays comparable month to month, and treat the chart for a trip as a secondary view. Others always use the actual location. There is no test that settles it. A practical approach is to keep one main location for the series and look at the travel chart only when you are away for the whole month. Whatever you choose, the Moon&apos;s sign and its aspects to the other planets stay the same, so the emotional tone of the month does not change, only the houses where it plays out.
        </p>
      </section>

      <section id="routine">
        <h2 className={H2}>A simple monthly routine</h2>
        <p className={P}>
          Calculate your next few returns at once, so you know the dates in advance. On the day of each return, spend ten minutes with the chart: note the Moon&apos;s house, the rising sign and the one or two tightest aspects, and write down two themes for the month. At the next return, look back at what happened and how you felt. After three or four months you will see which placements match your experience, which is the most reliable way to learn what lunar returns mean for you.
        </p>
        <p className={P}>
          Keep it light. A lunar return describes moods and focus for a few weeks, not fixed events, and a difficult-looking month often simply asks for more rest or care. If the same theme shows up in your solar return and in several lunar returns, give it more weight.
        </p>
      </section>

      <section id="vs">
        <h2 className={H2}>Lunar return vs solar return vs the monthly New Moon</h2>
        <p className={P}>
          A solar return is the yearly chart for the Sun&apos;s return to its birth degree and is read as the main theme of the year; the <Link href="/solar-return-calculator" className={A}>solar return calculator</Link> draws it. A lunar return is the monthly chapter inside that year, and it is more about mood, habits and needs. The New Moon in the sky is a different event again, the same for everyone, while your lunar return is personal to your natal Moon. For timing within a month, combine your return chart with your <Link href="/transit-calculator" className={A}>transits</Link>.
        </p>
      </section>

      <section id="birth-time">
        <h2 className={H2}>Why the exact birth time matters</h2>
        <p className={P}>
          The Moon moves about half a degree an hour, so a one-hour error in your birth time puts your natal Moon half a degree off and shifts the return by about an hour. An hour is enough for the Ascendant to move by roughly 15 degrees and often into another sign. That is why this calculator asks for an exact birth time.
        </p>
      </section>

      <section id="method">
        <h2 className={H2}>Method and sample size</h2>
        <p className={P}>
          We drew {LR.births} random births between 1950 and 2005 and found every lunar return from 2021 to 2030 with the Swiss Ephemeris in the tropical zodiac, {LR.returns.toLocaleString("en-US")} returns in all. Houses are Placidus, cast for London and New York, with Sydney added for the interception check. Returns per calendar year count complete years, and returns between birthdays use each chart&apos;s 2025 solar return. These figures describe the sky and say nothing about whether a placement predicts events.
        </p>
      </section>
    </div>
  );
}
