import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// date (UTC), event, position, planets retrograde afterwards
const Y2027: [string, string, string, number][] = [
  ["10 Jan", "Mars turns retrograde", "10° Virgo", 3],
  ["8 Feb", "Uranus turns direct", "1° Gemini", 2],
  ["9 Feb", "Mercury turns retrograde", "5° Pisces", 3],
  ["3 Mar", "Mercury turns direct", "20° Aquarius", 2],
  ["1 Apr", "Mars turns direct", "20° Leo", 1],
  ["13 Apr", "Jupiter turns direct", "16° Leo", 0],
  ["8 May", "Pluto turns retrograde", "7° Aquarius", 1],
  ["10 Jun", "Mercury turns retrograde", "6° Cancer", 2],
  ["4 Jul", "Mercury turns direct", "27° Gemini", 1],
  ["9 Jul", "Neptune turns retrograde", "6° Aries", 2],
  ["9 Aug", "Saturn turns retrograde", "27° Aries", 3],
  ["15 Sep", "Uranus turns retrograde", "9° Gemini", 4],
  ["7 Oct", "Mercury turns retrograde", "4° Scorpio", 5],
  ["18 Oct", "Pluto turns direct", "4° Aquarius", 4],
  ["28 Oct", "Mercury turns direct", "19° Libra", 3],
  ["15 Dec", "Neptune turns direct", "3° Aries", 2],
  ["24 Dec", "Saturn turns direct", "21° Aries", 1],
];
const Y2028: [string, string, string, number][] = [
  ["12 Jan", "Jupiter turns retrograde", "27° Virgo", 2],
  ["24 Jan", "Mercury turns retrograde", "19° Aquarius", 3],
  ["12 Feb", "Uranus turns direct", "5° Gemini", 2],
  ["14 Feb", "Mercury turns direct", "3° Aquarius", 1],
  ["9 May", "Pluto turns retrograde", "8° Aquarius", 2],
  ["10 May", "Venus turns retrograde", "19° Gemini", 3],
  ["13 May", "Jupiter turns direct", "17° Virgo", 2],
  ["21 May", "Mercury turns retrograde", "16° Gemini", 3],
  ["14 Jun", "Mercury turns direct", "7° Gemini", 2],
  ["22 Jun", "Venus turns direct", "3° Gemini", 1],
  ["11 Jul", "Neptune turns retrograde", "8° Aries", 2],
  ["22 Aug", "Saturn turns retrograde", "11° Taurus", 3],
  ["19 Sep", "Uranus turns retrograde", "14° Gemini", 4],
  ["19 Sep", "Mercury turns retrograde", "18° Libra", 5],
  ["11 Oct", "Mercury turns direct", "3° Libra", 4],
  ["19 Oct", "Pluto turns direct", "6° Aquarius", 3],
  ["16 Dec", "Neptune turns direct", "6° Aries", 2],
];

// average days (shortest to longest), starts every n days, share of time, degrees covered backwards, days within 1 degree of the retrograde station
const STATS: [string, string, string, string, string, string][] = [
  ["Mercury", "22 (20 to 24)", "116 days", "19.2%", "13.4°", "9"],
  ["Venus", "42 (41 to 43)", "584 days", "7.2%", "16.0°", "15"],
  ["Mars", "74 (60 to 81)", "780 days", "9.5%", "16.5°", "25"],
  ["Jupiter", "121 (118 to 124)", "399 days", "30.2%", "9.9°", "51"],
  ["Saturn", "138 (134 to 141)", "378 days", "36.5%", "6.8°", "69"],
  ["Uranus", "151 (149 to 154)", "370 days", "40.9%", "4.0°", "96"],
  ["Neptune", "159 (157 to 160)", "367 days", "43.3%", "2.8°", "126"],
  ["Pluto", "160 (156 to 165)", "367 days", "43.5%", "2.6°", "130"],
];

const COUNTS: [string, string][] = [["None", "9.6%"], ["One", "20.6%"], ["Two", "25.9%"], ["Three", "24.2%"], ["Four", "14.0%"], ["Five", "4.7%"], ["Six", "1.0%"], ["Seven", "Twice in 100 years"], ["All eight", "Never"]];

const CLEAR: [string, string][] = [
  ["20 March to 6 May 2026", "47 days"], ["13 April to 8 May 2027", "25 days"], ["2028", "None"], ["2029", "None"], ["20 February to 13 March 2030", "21 days"],
  ["25 February to 26 March 2031", "29 days"], ["1 to 7 March 2032", "7 days"], ["30 March to 15 May 2032", "46 days"], ["10 April to 17 May 2033", "37 days"], ["16 March to 19 May 2034", "64 days"], ["30 March to 13 May 2035", "44 days"],
];

const ZODIAC = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
const houseOf = (rising: number, sign: string) => ((ZODIAC.indexOf(sign) - rising + 12) % 12) + 1;
const ord = (n: number) => n + (n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th");
const MARS: string[] = [
  "Work routines and health first, then romance, children and creative risks.",
  "Dating and creative projects first, then home, family and property.",
  "Home repairs and family tension first, then messages, siblings and local travel.",
  "Arguments by text and overfull days first, then money and spending.",
  "Income and effort first, then your own body, image and confidence.",
  "Your energy and direction first, then rest, secrets and what you avoid.",
  "Private frustration first, then friends, groups and shared goals.",
  "Friendships and long-term plans first, then career and public standing.",
  "Work and reputation first, then travel, study and beliefs.",
  "Courses, trips and legal matters first, then shared money and trust.",
  "Debts, tax and intimacy first, then partners and open rivals.",
  "Partners and contracts first, then daily work and health habits.",
];

function Cal({ rows }: { rows: [string, string, string, number][] }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[520px] text-left text-sm text-[#d8d3e6]">
        <thead className="text-[#a99fc8]"><tr><th className={TH}>Date (UTC)</th><th className={TH}>What happens</th><th className={TH}>Position</th><th className={TH}>Planets retrograde after</th></tr></thead>
        <tbody>{rows.map(([d, e, s, n]) => <tr key={d + e} className="border-t border-white/10"><td className={TD}>{d}</td><td className={TD}>{e}</td><td className={TD}>{s}</td><td className={TD}>{n === 0 ? <strong>0, all direct</strong> : n}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

export default function RetroCalendarContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["calendar-2027", "2027 calendar"], ["calendar-2028", "2028 calendar"], ["all-direct", "Weeks with no retrogrades"], ["at-once", "How many at once"], ["how-often", "How often and how long"],
          ["meanings", "Meaning by planet"], ["mars-2027", "Mars 2027 by rising sign"], ["your-chart", "Which ones matter to you"], ["patterns", "Predict the next one"], ["why", "Why it happens"], ["dates-differ", "Why dates differ"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>Retrograde calendar: the short answer</h2>
        <p className={P}>
          The panel at the top of this page shows which planets are retrograde today and is refreshed every hour. In 2027 seven planets turn or stay retrograde: Mercury (three times), Mars, Jupiter, Saturn, Uranus, Neptune and Pluto. Venus is the exception and stays direct all year. The busiest stretch is 7 to 18 October 2027, with five planets retrograde together. The clearest is 13 April to 8 May 2027, when every planet moves forward.
        </p>
        <p className={P}>We also calculated every retrograde of every planet that begins from 1950 to 2049, so you can see what is normal and what is rare:</p>
        <ul className={UL}>
          <li>At least one planet is retrograde on <strong>90.4%</strong> of days. The average day has <strong>2.3</strong>.</li>
          <li>Venus is retrograde least, <strong>7.2%</strong> of the time. Pluto is retrograde most, <strong>43.5%</strong>.</li>
          <li>Five or more at once happens on fewer than <strong>6%</strong> of days.</li>
          <li>After the clear weeks of spring 2027, there is no day with all planets direct until <strong>20 February 2030</strong>.</li>
        </ul>
      </section>

      <section id="calendar-2027">
        <h2 className={H2}>2027 retrograde calendar in date order</h2>
        <p className={P}>
          The year opens with Jupiter and Uranus already retrograde. Each row below is a station, the day a planet changes direction, and the last column keeps a running count of how many planets are retrograde afterwards:
        </p>
        <Cal rows={Y2027} />
        <p className={P}>
          Two planets slip back into an earlier sign during the year. Mars slips from Virgo into Leo on 21 February. Mercury does it three times: into Aquarius on 18 February, into Gemini on 26 June and into Libra on 16 October. The other five stay in one sign for their whole retrograde. For the shadow periods and stages of each Mercury retrograde, see the <Link className={A} href="/mercury-retrograde">Mercury retrograde page</Link>.
        </p>
      </section>

      <section id="calendar-2028">
        <h2 className={H2}>2028 retrograde calendar in date order</h2>
        <p className={P}>
          In 2028 it is Mars that takes the year off, and Venus that turns back. The most crowded weeks are 19 September to 11 October, when Mercury joins Saturn, Uranus, Neptune and Pluto. From 21 May to 14 June, Venus and Mercury are both retrograde in Gemini, so conversations about relationships get a double review.
        </p>
        <Cal rows={Y2028} />
        <p className={P}>The Saturn retrograde that begins on 22 August 2028 runs on until 5 January 2029, and the Uranus one until 16 February 2029.</p>
      </section>

      <section id="all-direct">
        <h2 className={H2}>When are no planets retrograde?</h2>
        <p className={P}>
          Astrologers treat a stretch with all planets direct as a good time to launch, sign, move and decide, because nothing is under review. Most calendars never list these windows, so here they are from 2026 to 2035:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[360px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>All planets direct</th><th className={TH}>Length</th></tr></thead>
            <tbody>{CLEAR.map(([d, l]) => <tr key={d} className="border-t border-white/10"><td className={TD}>{d}</td><td className={TD}>{l}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Over the whole century there are 102 such windows, lasting 34 days on average, and 27 years out of 100 have none starting in them. In our table they all fall between 20 February and 19 May, because Pluto turns retrograde in early May and the other slow planets follow one after another until winter. The longest recent one ran for 89 days, from late January to 21 April 2023.
        </p>
      </section>

      <section id="at-once">
        <h2 className={H2}>How many planets can be retrograde at the same time?</h2>
        <p className={P}>Counting Mercury to Pluto, eight planets can turn retrograde. This is how the days from 1950 to 2049 divide up:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[320px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Planets retrograde at once</th><th className={TH}>Share of days</th></tr></thead>
            <tbody>{COUNTS.map(([c, s]) => <tr key={c} className="border-t border-white/10"><td className={TD}>{c}</td><td className={TD}>{s}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Seven at once has happened only twice in that century: for nearly six days from 29 April to 5 May 1984, and for under three days from 12 to 15 July 1986. You may have read that seven were retrograde together on 4 September 2023. It was a near miss. Venus turned direct at 01:19 UTC that day and Jupiter turned retrograde at 14:10 UTC, about 13 hours later, so the real maximum was six.
        </p>
      </section>

      <section id="how-often">
        <h2 className={H2}>How often is each planet retrograde, and for how long?</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Planet</th><th className={TH}>Average days (range)</th><th className={TH}>Starts every</th><th className={TH}>Share of time</th><th className={TH}>Moves back</th><th className={TH}>Days near its station</th></tr></thead>
            <tbody>{STATS.map(([p, a, b, c, d, e]) => <tr key={p} className="border-t border-white/10"><td className={TD}>{p}</td><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td><td className={TD}>{d}</td><td className={TD}>{e}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          The last column is the one to watch. It shows how long the planet stays within one degree of the point where it turns retrograde. Mercury is gone in nine days. Pluto sits there for over four months. If a slow planet stations on a planet in your chart, you feel one long contact rather than a passing one.
        </p>
        <p className={P}>
          The Mars figure is worth noting too. Its retrograde can last anywhere from 60 to 81 days, and the 2027 one, at 81, is as long as they get. The rarity rule many astrologers use follows from the same table: the less often a planet is retrograde, the more its retrograde stands out. That puts Venus and Mars first, Mercury next and the slow planets last.
        </p>
      </section>

      <section id="meanings">
        <h2 className={H2}>What each planet retrograde means</h2>
        <p className={P}>In Western astrology a retrograde turns a planet&apos;s subject inward. The theme does not stop. It goes back over old ground.</p>
        <ul className={UL}>
          <li><strong>Mercury retrograde</strong> reviews messages, travel, paperwork and technology. Good for editing, repairs and finishing old conversations.</li>
          <li><strong>Venus retrograde</strong> reviews love, money, taste and self-worth. Old partners and old feelings tend to reappear. Traditional advice is to wait on weddings, cosmetic changes and luxury purchases.</li>
          <li><strong>Mars retrograde</strong> reviews anger, drive and competition. Energy is lower or comes out sideways, so pushing harder rarely works. Good for changing the method, not the goal.</li>
          <li><strong>Jupiter retrograde</strong> reviews growth, belief and generosity. It suits checking whether you want more, or only got used to wanting it.</li>
          <li><strong>Saturn retrograde</strong> reviews duty, limits and structure. Good for repairing weak foundations and renegotiating what you carry.</li>
          <li><strong>Uranus retrograde</strong> reviews freedom and change. The outside shocks quieten, and the need for change is felt inwardly first.</li>
          <li><strong>Neptune retrograde</strong> reviews dreams, ideals and illusions. Many people see a situation more plainly than they want to.</li>
          <li><strong>Pluto retrograde</strong> reviews power, control and what has to end. It is slow, private and mostly felt when it touches your own chart.</li>
        </ul>
        <p className={P}>
          The first three are called personal planets because their retrogrades show up in daily life. The last five are retrograde for a third to almost half of every year, so on their own they describe a background mood rather than an event. Chiron, a small body many astrologers include, is also retrograde for about five months a year. You can look up your own on the <Link className={A} href="/chiron-calculator">Chiron calculator</Link>.
        </p>
      </section>

      <section id="mars-2027">
        <h2 className={H2}>Mars retrograde 2027 by rising sign</h2>
        <p className={P}>
          The biggest retrograde of 2027 is Mars, from 10 January to 1 April. It starts at 10° Virgo and returns to 20° Leo. Including its shadow, Mars covers the same ground three times between 5 November 2026 and 8 June 2027. Find your <Link className={A} href="/rising-sign">rising sign</Link> to see which two houses it crosses, using whole sign houses:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Rising sign</th><th className={TH}>Houses</th><th className={TH}>Where the review lands</th></tr></thead>
            <tbody>{ZODIAC.map((z, i) => <tr key={z} className="border-t border-white/10 align-top"><td className={TD}>{z}</td><td className={TD}>{ord(houseOf(i, "Virgo"))}, then {ord(houseOf(i, "Leo"))}</td><td className={TD}>{MARS[i]}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="your-chart">
        <h2 className={H2}>Which retrogrades will you actually notice?</h2>
        <p className={P}>Most retrogrades pass without touching you closely. Three checks sort the few that do from the rest:</p>
        <h3 className={H3}>1. Does a station land on something in your chart?</h3>
        <p className={P}>
          Compare the positions in the tables above with your <Link className={A} href="/birth-chart">birth chart</Link>. A station within about two degrees of your Sun, Moon, Rising sign or a personal planet is the strongest sign. In 2027, that means planets near 10° Virgo, 16° or 20° Leo, 27° or 21° Aries, 7° or 4° Aquarius, and 9° Gemini. The <Link className={A} href="/transit-calculator">transit calculator</Link> checks this for any date.
        </p>
        <h3 className={H3}>2. Is it your chart ruler?</h3>
        <p className={P}>
          The planet that rules your rising sign speaks for you. Aries and Scorpio rising notice Mars retrograde most, Taurus and Libra rising notice Venus, and Gemini and Virgo rising notice Mercury. The <Link className={A} href="/chart-ruler-calculator">chart ruler calculator</Link> shows yours.
        </p>
        <h3 className={H3}>3. Were you born with that planet retrograde?</h3>
        <p className={P}>
          Astrologers often find that people born under a retrograde feel at home when the same planet turns back again. The <Link className={A} href="/natal-retrograde-calculator">natal retrograde calculator</Link> lists yours.
        </p>
      </section>

      <section id="patterns">
        <h2 className={H2}>How to predict the next retrograde yourself</h2>
        <p className={P}>Retrogrades are regular enough to work out without a table:</p>
        <ul className={UL}>
          <li><strong>Pluto and Neptune</strong> start about two days later each year, <strong>Uranus</strong> four or five days later, and <strong>Saturn</strong> almost two weeks later.</li>
          <li><strong>Jupiter</strong> starts about a month later each year and one sign further on: Leo in December 2026, Virgo in January 2028, Libra in February 2029.</li>
          <li><strong>Venus</strong> repeats every eight years, two to three days earlier and about two degrees back. The May 2028 retrograde in Gemini is a repeat of May 2020.</li>
          <li><strong>Mars</strong> skips a calendar year about 4 times in 10 and <strong>Venus</strong> about 3 times in 10. Neither turns retrograde in 2032.</li>
        </ul>
        <p className={P}>
          The Sun gives the best clue. Jupiter to Pluto turn retrograde when the Sun is roughly four signs away, between 99 and 117 degrees at the start in our data. Halfway through, the Sun stands opposite the planet, which is when it is closest to Earth and brightest. When the Sun closes to about four signs on the other side, the planet turns direct.
        </p>
      </section>

      <section id="why">
        <h2 className={H2}>Why planets appear to go backwards</h2>
        <p className={P}>
          No planet reverses. From Mars outward, Earth is on the faster inside track, and as we overtake a planet it seems to slide back against the stars, the way a slower car does when you pass it. With Mercury and Venus the roles swap: they are the faster ones, and they seem to move backwards as they pass between us and the Sun. The Sun and Moon never turn retrograde, because the Moon circles Earth and the Sun&apos;s path in our sky is really our own orbit.
        </p>
      </section>

      <section id="dates-differ">
        <h2 className={H2}>Why retrograde dates differ between websites</h2>
        <ul className={UL}>
          <li><strong>Time zone.</strong> Jupiter turned retrograde at 00:56 UTC on 13 December 2026. In New York it was still the evening of the 12th. Both dates are right.</li>
          <li><strong>A different coordinate.</strong> Astronomy sites often measure along the celestial equator (right ascension) instead of the zodiac. That can move a station by a day or more.</li>
          <li><strong>Daily tables.</strong> Some calendars note the first day a planet looks retrograde in a once-a-day table, which makes them late. One 2027 list puts the start of Pluto retrograde on 11 May, three days after it happens.</li>
          <li><strong>Plain errors.</strong> The same list says Uranus slips back into Taurus in December 2026. It does not. It stops at 1° Gemini on 8 February 2027.</li>
        </ul>
      </section>

      <section id="myths">
        <h2 className={H2}>Retrograde myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;Several retrogrades at once is a cosmic emergency.&quot;</strong> Three or more are retrograde on 44% of days. It is close to a coin toss.</li>
          <li><strong>&quot;Outer planets are retrograde half the time.&quot;</strong> Not quite. The true range is 30% for Jupiter to 43.5% for Pluto, unless you add the shadow periods.</li>
          <li><strong>&quot;Every planet goes retrograde every year.&quot;</strong> Venus and Mars do not.</li>
          <li><strong>&quot;You should wait for a retrograde-free sky.&quot;</strong> You would wait almost three years after May 2027. Check the planet that rules the matter instead: Mercury for contracts, Venus for weddings, Mars for launches and contests.</li>
          <li><strong>&quot;Retrograde means bad luck.&quot;</strong> The tradition reads it as review. Plenty of good work gets finished in one.</li>
        </ul>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Positions come from the Swiss Ephemeris in the tropical zodiac, the standard in Western astrology. A retrograde starts and ends at the moment a planet&apos;s speed along the zodiac crosses zero. Averages cover every retrograde starting from 1950 to 2049. The share of days uses one reading per day at midnight UTC, while the all-direct windows and the seven-planet dates use exact station times. The days near a station are averaged over the first 30 retrogrades of each planet from 1950. Degrees are rounded down. Meanings are traditional and offered for reflection and entertainment. For live positions, see <Link className={A} href="/todays-sky">today&apos;s sky</Link>, and for eclipses the <Link className={A} href="/eclipse-calendar">eclipse calendar</Link>.
        </p>
      </section>
    </div>
  );
}
