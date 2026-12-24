import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

const ORDER = ["Saturn", "Jupiter", "Mars", "Sun", "Venus", "Mercury", "Moon"];
const DAYS: [string, string][] = [["Sunday", "Sun"], ["Monday", "Moon"], ["Tuesday", "Mars"], ["Wednesday", "Mercury"], ["Thursday", "Jupiter"], ["Friday", "Venus"], ["Saturday", "Saturn"]];
const ruler = (day: string, hour: number) => ORDER[(ORDER.indexOf(day) + hour - 1) % 7];

// ruler, good for, better left for another hour
const USES: [string, string, string][] = [
  ["Sun", "Asking for a promotion, presenting, meeting people in charge, health check-ups", "Anything that has to stay quiet"],
  ["Moon", "Home, cooking, family calls, sleep, journaling, dream work", "Decisions that need a cool head"],
  ["Mars", "Training, competing, repairs, clearing out, the task you keep avoiding", "Delicate talks and first dates"],
  ["Mercury", "Emails, exams, contracts, interviews, buying and selling, short trips", "Switching off"],
  ["Jupiter", "Applications, asking for money, legal matters, teaching, long journeys", "Diets and tight budgets"],
  ["Venus", "Dates, making up, haircuts, decorating, parties, buying gifts", "Hard training and hard bargaining"],
  ["Saturn", "Deep focus, accounts, deadlines, cleaning, saying no, planning years ahead", "Parties and launches"],
];

const GOALS: [string, string, string][] = [
  ["Job interview", "Sun, Mercury or Jupiter", "Sun if you must impress, Mercury if you must explain, Jupiter if you hope for luck"],
  ["Asking for a raise or a loan", "Jupiter", "Sun is the second choice, because you are asking someone with authority"],
  ["First date or an apology", "Venus", "Moon suits an evening at home"],
  ["Sending an important message", "Mercury", "Check the facts first; the hour will not fix a typo"],
  ["Exam or study session", "Mercury", "Saturn for long revision"],
  ["Gym, race or match", "Mars", "Sun for stamina and confidence"],
  ["Launching something", "Jupiter or the Sun", "Venus if it is a creative or beauty product"],
  ["Moving house", "Moon", "Jupiter if it is far away"],
];

// city, shortest and longest day hour, dates it passes 60 minutes in 2027, longest wait
const CITIES: [string, string, string, string, string][] = [
  ["Miami", "53 min", "69 min", "16 Mar and 28 Sep", "6.9 hours"],
  ["Los Angeles", "49 min", "72 min", "17 Mar and 27 Sep", "7.2 hours"],
  ["New York", "46 min", "75 min", "17 Mar and 26 Sep", "7.5 hours"],
  ["London", "39 min", "83 min", "18 Mar and 26 Sep", "8.3 hours"],
  ["Berlin", "38 min", "84 min", "18 Mar and 26 Sep", "8.4 hours"],
  ["Edinburgh", "35 min", "88 min", "18 Mar and 26 Sep", "8.8 hours"],
  ["Stockholm", "30 min", "93 min", "18 Mar and 26 Sep", "9.3 hours"],
];

const BIRTH: [string, string][] = [
  ["Sun", "Wants to be seen, natural at leading, needs a purpose"],
  ["Moon", "Feels first and thinks later, long memory, protective"],
  ["Mars", "Direct and quick, happiest with a challenge"],
  ["Mercury", "Curious, talkative, learns by doing several things at once"],
  ["Jupiter", "Hopeful and generous, bored by small print"],
  ["Venus", "Charming, notices beauty, avoids conflict"],
  ["Saturn", "Serious when young, patient, improves with age"],
];

export default function PlanetaryHoursContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["calculate", "Calculate by hand"], ["rulers", "Rulers by weekday"], ["table", "Full 24-hour table"], ["length", "How long an hour lasts"], ["meanings", "Meaning of each hour"], ["best-hour", "Best hour for your plan"],
          ["office", "Hours in a working day"], ["birth-hour", "Planetary hour of birth"], ["weight", "How much it matters"], ["differ", "Why sites differ"], ["weekdays", "Origin of the weekdays"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>Planetary hours: the short answer</h2>
        <p className={P}>
          Planetary hours split the time from sunrise to sunset into twelve equal parts, and the time from sunset to the next sunrise into twelve more. Each part belongs to one of the seven planets known in antiquity. In Western astrology they are used to choose a fitting moment for something: Venus for a date, Mercury for an email, Saturn for the accounts.
        </p>
        <ul className={UL}>
          <li>The first hour after sunrise always belongs to the <strong>ruler of the weekday</strong>.</li>
          <li>After that, the order never changes: <strong>Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon</strong>, and round again.</li>
          <li>An &quot;hour&quot; is rarely 60 minutes. In London it runs from <strong>39 to 83 minutes</strong> by day, depending on the season.</li>
          <li>The planetary day starts at <strong>sunrise, not midnight</strong>. At 3 am on Saturday you are still in Friday, the day of Venus.</li>
        </ul>
      </section>

      <section id="calculate">
        <h2 className={H2}>How to calculate planetary hours by hand</h2>
        <ol className={OL}>
          <li>Find local sunrise, sunset and the next day&apos;s sunrise.</li>
          <li>Divide the minutes of daylight by 12. That is one day hour.</li>
          <li>Divide the minutes of darkness by 12. That is one night hour.</li>
          <li>Give the first hour to the ruler of the weekday.</li>
          <li>Follow the fixed order through all 24 hours without restarting at sunset.</li>
        </ol>
        <h3 className={H3}>A worked example: London, Friday 12 February 2027</h3>
        <p className={P}>
          The Sun rises at 07:20 and sets at 17:09, which gives 589 minutes of daylight. Divided by 12, a day hour lasts 49 minutes. Friday belongs to Venus, so the first Venus hour runs from 07:20 to 08:09. Mercury follows from 08:09, the Moon from 08:58, Saturn from 09:47 and Jupiter from 10:36. Venus returns at 13:04, which is a good slot for a Valentine lunch. After sunset the night hours last 71 minutes each, and the next Venus hour begins at 19:31, just in time for dinner.
        </p>
        <p className={P}>One handy check: the seventh day hour always begins at the exact middle of the daylight, when the Sun is highest.</p>
      </section>

      <section id="rulers">
        <h2 className={H2}>Which planet rules each day, and which gets the most hours?</h2>
        <p className={P}>
          Twenty-four hours do not divide evenly by seven planets. Every day, three planets get four hours and the other four get three. The day&apos;s own ruler is always one of the lucky three. Its hours are the 1st and 8th of the day and the 3rd and 10th of the night.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Day</th><th className={TH}>Ruler (1st hour)</th><th className={TH}>Planets with four hours</th><th className={TH}>First hour after sunset</th></tr></thead>
            <tbody>{DAYS.map(([d, r]) => <tr key={d} className="border-t border-white/10"><td className={TD}>{d}</td><td className={TD}>{r}</td><td className={TD}>{[1, 2, 3].map((h) => ruler(r, h)).join(", ")}</td><td className={TD}>{ruler(r, 13)}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Over a full week it balances perfectly: there are 168 hours, and each planet rules exactly 24. When the day and the hour share a ruler, such as a Jupiter hour on Thursday, tradition considers the effect doubled.
        </p>
      </section>

      <section id="table">
        <h2 className={H2}>Planetary hours table for every day of the week</h2>
        <p className={P}>Hours 1 to 12 run from sunrise to sunset, and 13 to 24 from sunset to the next sunrise. The rulers are the same everywhere in the world. Only the clock times change, and the calculator above works those out for your city.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Hour</th>{DAYS.map(([d]) => <th key={d} className={TH}>{d.slice(0, 3)}</th>)}</tr></thead>
            <tbody>{Array.from({ length: 24 }, (_, i) => i + 1).map((h) => <tr key={h} className={`border-t ${h === 13 ? "border-white/40" : "border-white/10"}`}><td className={TD}>{h}</td>{DAYS.map(([d, r]) => <td key={d} className={TD}>{ruler(r, h)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="length">
        <h2 className={H2}>How long is a planetary hour?</h2>
        <p className={P}>It depends on the season and on how far you live from the equator. We calculated every day of 2027 for seven cities:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>City</th><th className={TH}>Shortest day hour (December)</th><th className={TH}>Longest day hour (June)</th><th className={TH}>Passes 60 minutes</th><th className={TH}>Longest wait for the same planet</th></tr></thead>
            <tbody>{CITIES.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Day and night hours always add up to about 120 minutes, so a short day hour means a long night hour. If you miss one, the same planet comes round again after six other hours, which is about <strong>six clock hours</strong> on average. South of the equator the seasons swap: in Sydney the longest day hours, 72 minutes, come in December.
        </p>
        <p className={P}>
          Near the Arctic Circle it becomes extreme. In Reykjavik a day hour lasts 106 minutes in late June and a night hour only 14. Further north the Sun does not set at all for part of the summer, so there are no planetary hours to calculate.
        </p>
      </section>

      <section id="meanings">
        <h2 className={H2}>What each planetary hour is good for</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Hour of</th><th className={TH}>Good for</th><th className={TH}>Better left for another hour</th></tr></thead>
            <tbody>{USES.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Traditional astrologers called Jupiter and Venus the benefics, the kinder planets, and Mars and Saturn the malefics. That does not make a Saturn hour bad. It is a poor time for a party and an excellent one for a tax return.
        </p>
      </section>

      <section id="best-hour">
        <h2 className={H2}>The best planetary hour for money, love, interviews and more</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Your plan</th><th className={TH}>Choose the hour of</th><th className={TH}>Tip</th></tr></thead>
            <tbody>{GOALS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>What counts is the moment you <strong>begin</strong>: when you press send, walk in or say hello. An interview that starts in a Sun hour and ends in a Venus hour is a Sun-hour interview.</p>
        <h3 className={H3}>A planned day: New York, Thursday 1 July 2027</h3>
        <p className={P}>
          Thursday is Jupiter&apos;s day and each day hour lasts 75 minutes. You could train in the Mars hour (06:43), present to your boss in the Sun hour (07:59), write and make calls in the Mercury hour (10:29), have an unhurried lunch in the Moon hour (11:44), do the accounts in the Saturn hour (12:59), ask for that budget in the Jupiter hour (14:15) and meet someone you like in the Venus hour (18:00). Nobody follows this to the minute. Matching one or two things is plenty.
        </p>
      </section>

      <section id="office">
        <h2 className={H2}>Can you get the hour you want in a normal working day?</h2>
        <p className={P}>
          Nearly always. We checked all 261 weekdays of 2027 between 9 am and 5 pm. In <strong>New York, Los Angeles and Miami, all seven planets</strong> had an hour in office time on every single one. In London it was 88% of days, and in Stockholm 78%, because long summer hours leave less room.
        </p>
        <p className={P}>
          Even in London, any planet you choose has at least half an hour between 9 and 5 on <strong>95% of weekdays or more</strong>. So there is no need to rearrange your life. Look at the day you already have and shift the important email by an hour or two.
        </p>
      </section>

      <section id="birth-hour">
        <h2 className={H2}>What planetary hour were you born in?</h2>
        <p className={P}>
          Add your birth date, time and city to the calculator and it marks the hour. Traditional astrologers read its ruler as a background colour in the birth chart, well behind the Ascendant and its <Link href="/chart-ruler-calculator" className={A}>chart ruler</Link>. If you were born before sunrise, your planetary day is the one before the date on your birth certificate.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Born in the hour of</th><th className={TH}>Traditional keynote</th></tr></thead>
            <tbody>{BIRTH.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>It says more if that planet is also strong in your chart. You can check its sign and house in the free <Link href="/birth-chart" className={A}>birth chart</Link>.</p>
      </section>

      <section id="weight">
        <h2 className={H2}>How much weight should you give a planetary hour?</h2>
        <p className={P}>A little. Even the old textbooks treat it as a finishing touch. When you choose a date in Western astrology, this is a sensible order:</p>
        <ol className={OL}>
          <li>Practical reality: when people are free, awake and in a good mood.</li>
          <li>The condition of the Moon, including whether it is <Link href="/void-of-course-moon" className={A}>void of course</Link>.</li>
          <li>Any retrograde that matters, such as <Link href="/mercury-retrograde" className={A}>Mercury</Link> for contracts.</li>
          <li>The aspects of the day, shown on <Link href="/todays-sky" className={A}>today&apos;s sky</Link>.</li>
          <li>Then the planetary hour, to pick the slot within the day.</li>
        </ol>
      </section>

      <section id="differ">
        <h2 className={H2}>Why planetary hour calculators show different times</h2>
        <ul className={UL}>
          <li><strong>What counts as sunrise.</strong> We use the moment the Sun&apos;s upper edge appears, as newspapers and weather services do. Some astrology programs wait for its centre to reach the horizon and ignore the bending of light by the air. That is about five minutes later in New York and six in London.</li>
          <li><strong>Location.</strong> Sunrise shifts by four minutes for each degree of longitude, so a city at the far end of your time zone can be half an hour off.</li>
          <li><strong>Before dawn.</strong> Some tools switch to the new day at midnight and show the wrong planet until sunrise.</li>
          <li><strong>Fixed 60-minute hours.</strong> Simple charts that start at 6 am are only a rough guide, and in midsummer or midwinter they are often a whole planet out.</li>
        </ul>
        <p className={P}>Daylight saving time changes the clock and nothing else. The calculator allows for it, so you can plan across the change without adjusting anything.</p>
      </section>

      <section id="weekdays">
        <h2 className={H2}>How planetary hours gave us the days of the week</h2>
        <p className={P}>
          Have you ever wondered why Sunday, Monday and Tuesday come in that order? The planets in order of speed are Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon, and the week does not match. The hours explain it. Twenty-four is three rounds of seven with three left over, so each new day starts three steps further along. From the Sun, three steps lead to the Moon, then to Mars, Mercury, Jupiter, Venus and Saturn.
        </p>
        <p className={P}>
          The astrologer Vettius Valens and the historian Cassius Dio described the system in the second and third centuries, and a graffito in Pompeii shows named weekdays in use by the year 60. English still says Sunday, Monday and Saturday. The other four took the names of Germanic gods: Tiw for Mars, Woden for Mercury, Thor for Jupiter and Frigg for Venus.
        </p>
      </section>

      <section id="myths">
        <h2 className={H2}>Planetary hour myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;Hours are exactly 60 minutes at the equinoxes.&quot;</strong> Close, but no. In London and New York it happens around 17 March and 26 September, because the edge of the Sun appears before its centre and air bends its light.</li>
          <li><strong>&quot;Every planet gets the same number of hours a day.&quot;</strong> Three get four and four get three. It evens out only over the week.</li>
          <li><strong>&quot;The system is medieval.&quot;</strong> Medieval and Renaissance authors made it famous, but it is more than a thousand years older.</li>
          <li><strong>&quot;The order restarts at sunset.&quot;</strong> It simply carries on. On a Friday the first night hour belongs to Mars.</li>
          <li><strong>&quot;Uranus, Neptune and Pluto have hours too.&quot;</strong> Not in the tradition. They were discovered long after it was fixed.</li>
        </ul>
        <p className={P}>There is no scientific evidence that planetary hours change outcomes. They can still be a pleasant way to give your day some rhythm.</p>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Sunrise and sunset are calculated for the coordinates of your city, using the upper edge of the Sun and standard refraction, at sea level with a flat horizon. Hills and tall buildings are not included. The city figures cover all 365 days of 2027, and the working-day figures count time between 9 am and 5 pm local time, Monday to Friday, without removing public holidays. Times are shown in the city&apos;s own time zone.
        </p>
      </section>
    </div>
  );
}
