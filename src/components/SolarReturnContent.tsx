import Link from "next/link";
import { SR } from "@/lib/solarReturnData";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const A = "underline underline-offset-4";
const TH = "py-2 pr-3 font-normal";
const N = SR.N.toLocaleString("en-US");
const pct = (v: number) => v.toFixed(1) + "%";
const LOC = SR.loc as unknown as Record<string, readonly (readonly number[])[]>;
const NY = LOC["40.7"];
const LN = LOC["51.5"];
const at = (rows: readonly (readonly number[])[], d: number) => rows.find((r) => r[0] === d) as readonly number[];

const SUN_HOUSE: [string, string][] = [
  ["1st", "A year about you. New starts, a change of look or direction, and more attention on your own plans."],
  ["2nd", "Money, earning and what you value. Building a base, or finding out what you are worth."],
  ["3rd", "Learning, writing, short trips and day-to-day contact with siblings and neighbours."],
  ["4th", "Home, family and roots. Moving, renovating or putting down roots, and a quieter inner life."],
  ["5th", "Creativity, romance, children and play. A year to make things and enjoy them."],
  ["6th", "Work, routine and health. Habits and daily craft take the lead."],
  ["7th", "Partnership. Close relationships, contracts and other people set the tone."],
  ["8th", "Shared resources, intimacy and change. Letting go of something so something else can start."],
  ["9th", "Travel, study and belief. A wider view, and often a trip or a course."],
  ["10th", "Career and public life. Visibility, responsibility and recognition."],
  ["11th", "Friends, groups and long-range hopes. A year shaped by community."],
  ["12th", "Rest, solitude and the unseen. A quieter year of closing a chapter and recovering."],
];

const ASC_SIGN: [string, string][] = [
  ["Aries", "A direct, restless year. You act first and explain later, and starting things comes easily."],
  ["Taurus", "A steady year about security, comfort and money. Progress is slow but lasting."],
  ["Gemini", "A talkative, curious year with many short trips, messages and new contacts."],
  ["Cancer", "A year centred on home, family and feelings. You are more protective and more sensitive."],
  ["Leo", "A visible year. You want to create, lead and be noticed, and confidence runs high."],
  ["Virgo", "A practical year of fixing, organising and improving routines and health."],
  ["Libra", "A year of relationships and balance. Partners, deals and fairness take centre stage."],
  ["Scorpio", "An intense year of depth, privacy and change. Hidden matters come to the surface."],
  ["Sagittarius", "An expansive year of travel, study and big ideas. You aim for the horizon."],
  ["Capricorn", "A serious, goal-driven year. Work, status and long-term structure come first."],
  ["Aquarius", "An independent year of friends, causes and new ways of doing things."],
  ["Pisces", "A dreamy, intuitive year. Rest, imagination and compassion matter more than pace."],
];

export default function SolarReturnContent() {
  const d = SR.date;
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[
          ["quick-answer", "What it is"],
          ["key-facts", "Key facts"],
          ["timing", "When it happens"],
          ["location", "Which location"],
          ["ascendant", "Ascendant meaning"],
          ["sun-house", "Sun in the houses"],
          ["moon", "Moon and planets"],
          ["read", "How to read it"],
          ["relocation", "Relocation"],
          ["example", "Worked example"],
          ["birthday", "Birthday plan"],
          ["thirty-three", "The 33-year echo"],
          ["vs-transit", "vs birthday transit"],
          ["birth-time", "Birth time"],
          ["method", "Method"],
        ].map(([id, t]) => (
          <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>
        ))}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What is a solar return in astrology, and what this calculator does</h2>
        <p className={P}>
          A solar return is a chart cast for the exact moment each year when the Sun comes back to the degree, minute and second it held at your birth. It is read as a map of the year from one birthday to the next. This calculator finds that moment from your birth data and draws the chart for the place you choose, with the Ascendant, the Sun house and the Moon.
        </p>
        <p className={P}>
          Everything here is Western and tropical. Two things decide what your return looks like. The first is the exact time of the return, which sets the Ascendant and the houses. The second is where you are standing when it happens. The planets are in the same signs for everyone on Earth at that moment, but the houses are local.
        </p>
        <p className={P}>
          Most pages explain the idea and stop. To show what actually happens, we calculated {N} real births with the Swiss Ephemeris and found their solar returns for every age from 1 to {SR.ages}. The tables below come from that run. They answer questions that are usually left to opinion: how often the return lands on your birthday, how far you must travel to change the chart, and why the Ascendant echoes your natal one around age 33. Read it together with your <Link href="/birth-chart" className={A}>birth chart</Link> and your <Link href="/rising-sign" className={A}>rising sign</Link>.
        </p>
      </section>


      <section id="key-facts">
        <h2 className={H2}>Solar return key facts</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li>A solar return happens once a year, when the Sun returns to its exact natal degree, minute and second.</li>
          <li>The return falls on the birthday in {pct(d.same)} of cases, the day before in {pct(d.before)} and the day after in {pct(d.after)}.</li>
          <li>The return moment arrives about 5 hours 49 minutes later each year, and the leap day pulls it back every fourth year.</li>
          <li>The Sun sign never changes in a return chart. The Ascendant, Midheaven and houses depend on the place you choose.</li>
          <li>The Sun lands in a different house from your natal Sun in about {pct(100 - SR.sameHousePl)} of returns.</li>
          <li>Moving 15 degrees of longitude, about one hour of clock time, changes the Sun house in roughly half of cases.</li>
          <li>Around age 33 the return Ascendant comes back within 10 degrees of the natal one in {pct(SR.asc[2][2])} of charts.</li>
          <li>The return is read for the year from one birthday to the next. A lunar return covers about a month.</li>
        </ul>
      </section>

      <section id="timing">
        <h2 className={H2}>When your solar return happens</h2>
        <p className={P}>
          A calendar year is 365 days, but the Sun takes about 365.2422 days to return to the same degree. So the return arrives about <strong>5 hours and 49 minutes later in the day each year</strong>. Every fourth year the extra leap day pulls it back by 18 hours, which is the same time of day. That is why the return moves around your birthday instead of sitting on it.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Return falls on</th><th className={TH}>Share of returns</th></tr></thead>
            <tbody>
              <tr className="border-b border-white/5"><td className="py-2 pr-3">The day before your birthday</td><td className="py-2 pr-3">{pct(d.before)}</td></tr>
              <tr className="border-b border-white/5"><td className="py-2 pr-3">Your birthday</td><td className="py-2 pr-3">{pct(d.same)}</td></tr>
              <tr className="border-b border-white/5"><td className="py-2 pr-3">The day after your birthday</td><td className="py-2 pr-3">{pct(d.after)}</td></tr>
            </tbody>
          </table>
        </div>
        <p className={P}>
          These figures are for local time at the birthplace, across ages 1 to {SR.ages}. The calendar adds a leap day every four years, a little more than the sun needs, so over a lifetime the return drifts earlier against your date. That is why the day before is common and the day after is rare. If you are at a different longitude on the day, the date can shift again, since a trip of 12 time zones can move the return by half a day.
        </p>
      </section>

      <section id="location">
        <h2 className={H2}>Which location to use: birthplace or where you are</h2>
        <p className={P}>
          Astrologers disagree on this, and it matters because the Ascendant and houses depend on location. There are three common choices. The first is the birthplace, which keeps the chart tied to the natal chart. The second is the place where you live now, on the view that your residence is your real location for the year. The third is wherever you are at the moment of the return, which is the choice most writers on solar returns give for a travelling birthday.
        </p>
        <p className={P}>
          There is no test that settles it. A practical approach is to cast all three, note what stays the same (every planet sign and every aspect between the planets) and what changes (the Ascendant, Midheaven and house of each planet), and read the themes that repeat across charts. This calculator lets you enter any city for the return.
        </p>
      </section>

      <section id="ascendant">
        <h2 className={H2}>Solar return Ascendant meaning</h2>
        <p className={P}>
          The Ascendant is the sign rising at the return moment, and most astrologers treat it as the tone of the year: how you come across, what you reach for first and what the world seems to ask of you. Look at the ruler of that sign too. Its sign, house and aspects show where the year&apos;s main energy goes. If you want the ruler of your natal Ascendant, use the <Link href="/chart-ruler-calculator" className={A}>chart ruler calculator</Link>.
        </p>
        <p className={P}>
          Because the return moves later in the day each year, the Ascendant advances too. It sweeps through the zodiac in a steady pattern, which leads to a curious echo with your natal chart that we measured in the section on the 33-year cycle below.
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Rising sign in the return</th><th className={TH}>Tone of the year</th></tr></thead>
            <tbody>
              {ASC_SIGN.map(([sg, t]) => (
                <tr key={sg} className="border-b border-white/5 align-top"><td className="py-2 pr-3">{sg}</td><td className="py-2 pr-3 text-[#cfc6ea]">{t}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>
          These are broad themes, so treat them as a starting point and not a verdict. The same sign rising in two different years will feel different because the planets in the return chart, and the houses they fall in, change.
        </p>
      </section>

      <section id="sun-house">
        <h2 className={H2}>Solar return Sun in the houses</h2>
        <p className={P}>
          The Sun in a solar return is in the same sign and degree as your natal Sun, so the sign never changes. What changes is the house, and that is the single most quoted placement in a return chart. It shows where the year&apos;s attention and energy collect.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Sun in</th><th className={TH}>What the year emphasises</th><th className={TH}>Share of returns</th></tr></thead>
            <tbody>
              {SUN_HOUSE.map(([h, t], i) => (
                <tr key={h} className="border-b border-white/5 align-top"><td className="py-2 pr-3">{h} house</td><td className="py-2 pr-3 text-[#cfc6ea]">{t}</td><td className="py-2 pr-3">{pct(SR.sunHouse[i])}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Across {N} births and every age to {SR.ages}, each house gets about one return in twelve, so no house is rare. The Sun is in an angular house (1st, 4th, 7th or 10th) {pct(SR.angular)} of the time, exactly the one third you would expect. It is in the same house as your natal Sun in only about {pct(SR.sameHousePl)} of returns, so a different house from your birth chart is the norm.
        </p>
        <h3 className={H3}>Why the Sun house changes by about three each year</h3>
        <p className={P}>
          The Sun&apos;s house is set by the time of day at the place of the return, because the Sun is on the Midheaven near local noon and on the Ascendant near sunrise. The return arrives about 5 hours 49 minutes later each year. In houses that is a move of roughly three houses back per year, since houses are numbered against the way the Sun travels across the sky. After four years the time of day nearly repeats, so the Sun house comes close to where it started.
        </p>
      </section>

      <section id="moon">
        <h2 className={H2}>The Moon and the other planets in the return</h2>
        <p className={P}>
          The solar return Moon is read for the emotional weather of the year. It moves about 13 degrees a day, so its sign in the return is not tied to your natal Moon and can land anywhere. Read its sign and house, and its aspects to the Sun, the Ascendant and its ruler. Planets that sit within a few degrees of the four angles (Ascendant, IC, Descendant, Midheaven) are considered the loudest in the chart.
        </p>
        <p className={P}>
          For the planets in general, the useful questions are the same as in a natal chart: what sign, what house, which aspects. A cluster of planets in angular houses points to an eventful year. A cluster in cadent houses (3rd, 6th, 9th, 12th) points to learning, adjusting and work behind the scenes. You can check how each pair of planets lines up with the <Link href="/aspect-calculator" className={A}>aspect calculator</Link> and see where each falls with the <Link href="/house-calculator" className={A}>house calculator</Link>.
        </p>
      </section>

      <section id="read">
        <h2 className={H2}>How to read a solar return chart, step by step</h2>
        <p className={P}>
          A simple order works well. First, read the return chart on its own: the Ascendant sign, the ruler of the Ascendant and its house, then the Sun house, the Moon and any planet near an angle. Second, look for repeating themes, because an idea that shows up in three places counts for more than a single placement. Third, overlay the return on your natal chart. Note which natal houses the return planets fall in, and where the return angles fall in the natal chart, since a return planet on a natal angle or planet tends to stand out.
        </p>
        <p className={P}>
          Treat the return as a yearly frame rather than a calendar. To find when a theme is most active, follow the transiting planets through the return houses during the year, and use the <Link href="/transit-calculator" className={A}>transit calculator</Link> for the dates. Many astrologers pair the return with annual profections, which is a separate timing method.
        </p>
      </section>

      <section id="relocation">
        <h2 className={H2}>Solar return relocation: how far do you have to travel to change the chart</h2>
        <p className={P}>
          Relocation is the idea of being somewhere else on your birthday to move the angles and houses. Planet signs and aspects never change. The question is how far you need to go to move a planet into a different house, so we measured it. For every return in our sample we moved the location east or west and checked whether the Sun landed in a different house.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Move east or west by</th><th className={TH}>Sun house changes (New York latitude)</th><th className={TH}>Sun house changes (London latitude)</th><th className={TH}>Sun moves in or out of an angular house (New York)</th></tr></thead>
            <tbody>
              {NY.map((r) => (
                <tr key={r[0]} className="border-b border-white/5"><td className="py-2 pr-3">{r[0]} degrees of longitude</td><td className="py-2 pr-3">{pct(r[2])}</td><td className="py-2 pr-3">{pct(at(LN, r[0])[2])}</td><td className="py-2 pr-3">{pct(r[3])}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>
          The rule of thumb is that each degree of longitude changes the Sun house in about {pct(at(NY, 1)[2])} of cases, so a move of 15 degrees changes it in about half. Fifteen degrees of longitude is one hour of clock time. At the latitude of New York that is roughly 1,250 km, about the distance from London to Rome. A move of 45 degrees or more changes the Sun house every time. A short trip within the same region rarely changes much, and a trip across several time zones always does.
        </p>
        <p className={P}>
          Whether relocation changes your actual year is a matter of belief, and astrologers are split. Some report strong results and others say only the place where you live most of the year counts. We can only say what the chart does. It will not make a hard aspect disappear, since aspects stay the same everywhere. It changes which house they fall in.
        </p>
      </section>

      <section id="thirty-three">
        <h2 className={H2}>The 33-year echo: when your return Ascendant matches your natal one</h2>
        <p className={P}>
          The way EarthThe sidereal day adds upapos;s rotation adds up against the calendar so that after 33 years the return happens at almost the same position of the sky over the horizon as at your birth. The mismatch left over is only about 3 degrees. That means in the year you turn 33 the return Ascendant and Midheaven land very close to your natal ones. The same thing happens, more loosely, at 29, 62, 66 and 70.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead><tr className="border-b border-white/10 text-[#9c93bb]"><th className={TH}>Age</th><th className={TH}>Return Ascendant within 5 degrees of natal</th><th className={TH}>Within 10 degrees</th></tr></thead>
            <tbody>
              {SR.asc.map((r) => (
                <tr key={r[0]} className="border-b border-white/5"><td className="py-2 pr-3">{r[0]}</td><td className="py-2 pr-3">{pct(r[1])}</td><td className="py-2 pr-3">{pct(r[2])}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Age 33 stands out: {pct(SR.asc[2][2])} of charts have the return Ascendant within 10 degrees of the natal one. Ages outside this list show no such pattern. This is a calculation of geometry at the birthplace, and astrologers read such years as a time when your natal themes return. The numbers use the birthplace. If you are somewhere else on your birthday, the echo shifts with the longitude.
        </p>
      </section>


      <section id="example">
        <h2 className={H2}>A worked example of reading a solar return</h2>
        <p className={P}>
          Suppose a return chart has Libra rising, the Sun in the 10th house and the Moon in the 4th. Libra rising sets a tone of partnership and balance. The ruler, Venus, then shows where that theme plays out. The Sun in the 10th puts career and public life in the spotlight, and the Moon in the 4th pulls feeling toward home and family. The tension between the 10th and the 4th, work against home, is the central question of that year.
        </p>
        <p className={P}>
          Then check the overlay. If the return Sun falls in your natal 6th house, the career focus runs through daily work and routine. If a return planet sits on a natal angle, give it extra weight. The point is to look for the theme that repeats, and not to read each placement alone. Open your <Link href="/birth-chart" className={A}>birth chart</Link> next to the return and compare the houses.
        </p>
      </section>

      <section id="birthday">
        <h2 className={H2}>Planning your birthday around your solar return</h2>
        <p className={P}>
          Some people travel on their birthday to move the return angles, and others stay home and use the return as a planning prompt. If you want to try relocation, work out your return moment first, check the time zone of your destination, and compare the charts for a few cities. The relocation table above shows how far you need to go: a short trip within the same time zone seldom moves the Sun house, and a long trip across several does.
        </p>
        <p className={P}>
          A simple routine is to read the chart a week before your birthday, write down the three themes that repeat, and revisit them each season. Pair this with your yearly <Link href="/transit-calculator" className={A}>transits</Link> for dates, and check slower cycles such as the <Link href="/secondary-progressions-calculator" className={A}>secondary progressions</Link> and the <Link href="/astrocartography-calculator" className={A}>astrocartography map</Link> if you are choosing a place.
        </p>
      </section>

      <section id="vs-transit">
        <h2 className={H2}>Solar return vs birthday transit vs lunar return</h2>
        <p className={P}>
          A transit chart shows where the planets are today against your natal chart, and a birthday transit is simply that for your birthday date. The solar return is a different chart: it is cast for the Sun&apos;s exact return moment and place, and it has its own houses and angles. The return gives a yearly frame, and transits give the dates within it.
        </p>
        <p className={P}>
          The Moon has its own version of this. It comes back to its natal degree about every 27 days, and the <Link href="/lunar-return-calculator" className={A}>lunar return calculator</Link> shows that monthly chart. The Saturn cycle runs on a larger scale, as the <Link href="/saturn-return-calculator" className={A}>Saturn return calculator</Link> explains.
        </p>
      </section>

      <section id="birth-time">
        <h2 className={H2}>Why your exact birth time matters</h2>
        <p className={P}>
          The return moment is found from your natal Sun to the second, and the Sun moves about 1 degree a day, so an error of a few hours in your birth time moves the return by a few hours too. That changes the Ascendant, which turns a full circle every day. Without a birth time we use noon, so the return moment can be off by up to about 12 hours and the Ascendant and houses should be treated as provisional. The planet signs and aspects stay reliable.
        </p>
      </section>

      <section id="method">
        <h2 className={H2}>Method and sample size</h2>
        <p className={P}>
          We drew {N} random birth moments between 1950 and 2000 at random longitudes, with the latitude of New York for the house calculations, and found the Sun&apos;s return for every age from 1 to {SR.ages} with the Swiss Ephemeris in the tropical zodiac. Houses are Placidus. The relocation table uses {SR.locN.toLocaleString("en-US")} random chart moments at each latitude, and each is moved east or west by the amounts shown. Dates are local mean time at the birthplace. The numbers describe chart geometry, accurate to about one percentage point, and say nothing about whether a placement predicts what happens in a life.
        </p>
      </section>
    </div>
  );
}
