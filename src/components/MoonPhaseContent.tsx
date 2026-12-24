import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// date (UTC), phase, position, note
const Y2027: [string, string, string, string][] = [
  ["7 Jan, 20:25", "New Moon", "17° Capricorn", ""],
  ["22 Jan, 12:17", "Full Moon", "2° Leo", "Wolf Moon, the closest Full Moon of the year"],
  ["6 Feb, 15:56", "New Moon", "17° Aquarius", "Annular solar eclipse"],
  ["20 Feb, 23:24", "Full Moon", "2° Virgo", "Snow Moon, penumbral lunar eclipse, 21 February in central Europe"],
  ["8 Mar, 09:30", "New Moon", "17° Pisces", ""],
  ["22 Mar, 10:44", "Full Moon", "1° Libra", "Worm Moon"],
  ["6 Apr, 23:51", "New Moon", "16° Aries", "7 April in the UK and Europe"],
  ["20 Apr, 22:27", "Full Moon", "0° Scorpio", "Pink Moon, 21 April in central Europe"],
  ["6 May, 10:59", "New Moon", "15° Taurus", ""],
  ["20 May, 10:59", "Full Moon", "29° Scorpio", "Flower Moon, seasonal Blue Moon"],
  ["4 Jun, 19:40", "New Moon", "13° Gemini", ""],
  ["19 Jun, 00:45", "Full Moon", "27° Sagittarius", "Strawberry Moon, 18 June in the US"],
  ["4 Jul, 03:02", "New Moon", "11° Cancer", "3 July in the US"],
  ["18 Jul, 15:45", "Full Moon", "25° Capricorn", "Buck Moon, very slight penumbral eclipse"],
  ["2 Aug, 10:05", "New Moon", "9° Leo", "Total solar eclipse"],
  ["17 Aug, 07:29", "Full Moon", "24° Aquarius", "Sturgeon Moon, penumbral lunar eclipse"],
  ["31 Aug, 17:41", "New Moon", "8° Virgo", "Black Moon, second New Moon in August"],
  ["15 Sep, 23:04", "Full Moon", "22° Pisces", "Harvest Moon, 16 September in the UK and Europe"],
  ["30 Sep, 02:36", "New Moon", "6° Libra", "29 September in the US"],
  ["15 Oct, 13:47", "Full Moon", "21° Aries", "Hunter's Moon"],
  ["29 Oct, 13:37", "New Moon", "5° Scorpio", ""],
  ["14 Nov, 03:26", "Full Moon", "21° Taurus", "Beaver Moon, 13 November in the US"],
  ["28 Nov, 03:24", "New Moon", "5° Sagittarius", "27 November in the US"],
  ["13 Dec, 16:09", "Full Moon", "21° Gemini", "Cold Moon"],
  ["27 Dec, 20:12", "New Moon", "5° Capricorn", "Second Capricorn New Moon of the year"],
];

// phase, angle ahead of the Sun, lit, rises, best for
const PHASES: [string, string, string, string, string][] = [
  ["New Moon", "0°", "Under 4%", "Sunrise", "Rest, then choose one intention"],
  ["Waxing crescent", "45°", "4% to 31%", "Mid-morning", "Take a first small step"],
  ["First quarter", "90°", "31% to 69%", "Noon", "Decide, and deal with the first obstacle"],
  ["Waxing gibbous", "135°", "69% to 96%", "Mid-afternoon", "Refine, edit, practise"],
  ["Full Moon", "180°", "Over 96%", "Sunset", "See the result, celebrate, be honest"],
  ["Waning gibbous (disseminating)", "225°", "96% to 69%", "Mid-evening", "Share, teach, say thank you"],
  ["Last quarter", "270°", "69% to 31%", "Midnight", "Sort, cut back, forgive"],
  ["Waning crescent (balsamic)", "315°", "31% to 4%", "Before dawn", "Finish, tidy, sleep"],
];

// New Moon, matching Full Moon in the same sign
const PAIRS: [string, string, string][] = [
  ["Capricorn", "7 Jan 2027", "18 Jul 2027"], ["Aquarius", "6 Feb 2027", "17 Aug 2027"], ["Pisces", "8 Mar 2027", "15 Sep 2027"], ["Aries", "6 Apr 2027", "15 Oct 2027"],
  ["Taurus", "6 May 2027", "14 Nov 2027"], ["Gemini", "4 Jun 2027", "13 Dec 2027"], ["Cancer", "4 Jul 2027", "12 Jan 2028"], ["Leo", "2 Aug 2027", "10 Feb 2028"],
  ["Virgo", "31 Aug 2027", "11 Mar 2028"], ["Libra", "30 Sep 2027", "9 Apr 2028"], ["Scorpio", "29 Oct 2027", "8 May 2028"], ["Sagittarius", "28 Nov 2027", "7 Jun 2028"],
];

// sign, new moon theme, full moon theme
const SIGNS: [string, string, string][] = [
  ["Aries", "Start something that is only for you", "Where you have been too patient, or not patient enough"],
  ["Taurus", "Money habits, comfort, slow building", "What is truly worth keeping"],
  ["Gemini", "Learning, writing, making contact", "News, facts and mixed messages"],
  ["Cancer", "Home, family, feeling safe", "Old feelings and who takes care of whom"],
  ["Leo", "Creative work, play, romance", "Recognition, pride and being seen"],
  ["Virgo", "Routines, health, useful skills", "What is not working day to day"],
  ["Libra", "Partnership, balance, agreements", "Fairness in a relationship"],
  ["Scorpio", "Trust, shared money, deep change", "Secrets, endings and strong feeling"],
  ["Sagittarius", "Travel, study, a bigger goal", "Beliefs and blunt truths"],
  ["Capricorn", "Career plans and long-term aims", "Results, duty and overwork"],
  ["Aquarius", "Friends, groups, new ideas", "Where you fit in, and where you do not"],
  ["Pisces", "Imagination, rest, letting go", "Compassion, tiredness and illusions"],
];

const HOUSES: [string, string][] = [
  ["1st", "You, your body and first impressions"], ["2nd", "Income and self-worth"], ["3rd", "Messages, siblings, short trips"], ["4th", "Home and family"], ["5th", "Romance, children, creativity"], ["6th", "Work routines and health"],
  ["7th", "Partners and contracts"], ["8th", "Shared money and intimacy"], ["9th", "Travel, study, beliefs"], ["10th", "Career and reputation"], ["11th", "Friends and future plans"], ["12th", "Rest, privacy, closure"],
];

export default function MoonPhaseContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["calendar-2027", "2027 calendar"], ["special-2027", "What is unusual in 2027"], ["eight-phases", "The eight phases"], ["how-long", "How long each lasts"], ["pairs", "Six-month pairs"],
          ["by-sign", "Meaning by sign"], ["houses", "Find your house"], ["use-it", "Use the calendar"], ["blue-moons", "Blue, Black and supermoons"], ["birth-phase", "Your birth phase"], ["science", "Sleep and behaviour"], ["dates-differ", "Why lists differ"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>Moon phase calendar: the short answer</h2>
        <p className={P}>
          The panel at the top of this page shows tonight&apos;s Moon phase, how much of it is lit and the sign it is in. It is refreshed every hour. In 2027 there are 12 Full Moons and 13 New Moons. The first New Moon is on 7 January in Capricorn and the first Full Moon is on 22 January in Leo. In Western astrology the New Moon is for beginning, the Full Moon is for seeing results, and the two weeks after it are for letting go.
        </p>
        <p className={P}>We also calculated all 1,237 Full Moons and 1,237 New Moons from 1950 to 2049. A few of the figures most guides get wrong or leave out:</p>
        <ul className={UL}>
          <li>One cycle takes <strong>29.5 days</strong> on average and always between <strong>29.3 and 29.8</strong>. It is never 28.</li>
          <li>A &quot;week&quot; between two main phases can be as short as <strong>6.6 days</strong> or as long as <strong>8.2</strong>.</li>
          <li>The Moon looks completely full, 99% lit or more, for just under <strong>two days</strong>.</li>
          <li><strong>37</strong> years in 100 have 13 Full Moons. The next is <strong>2028</strong>.</li>
        </ul>
      </section>

      <section id="calendar-2027">
        <h2 className={H2}>2027 New Moon and Full Moon dates, with signs</h2>
        <p className={P}>Times are in UTC and signs are tropical, as used in Western astrology. Where the local date is different in the United States or in Europe, the note says so. The first and last quarters are in the live calendar above.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Date (UTC)</th><th className={TH}>Phase</th><th className={TH}>Sign</th><th className={TH}>Note</th></tr></thead>
            <tbody>{Y2027.map(([d, n, s, t]) => <tr key={d} className="border-t border-white/10"><td className={TD}>{d}</td><td className={TD}>{n === "Full Moon" ? <strong>{n}</strong> : n}</td><td className={TD}>{s}</td><td className={TD}>{t}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="special-2027">
        <h2 className={H2}>What is unusual about the Moon in 2027</h2>
        <ul className={UL}>
          <li><strong>Two Scorpio Full Moons in a row.</strong> The first falls at 0° Scorpio on 20 April and the second at 29° on 20 May. This happens in one sign or another about 38 times a century. It reads as one long story about trust, with a first look and a final answer.</li>
          <li><strong>No Full Moon in Cancer.</strong> Because Scorpio takes two, one sign goes without. The Cancer Full Moon fell on 24 December 2026, and the next is on 12 January 2028.</li>
          <li><strong>Two Capricorn New Moons,</strong> on 7 January and 27 December. The year begins and ends with a fresh start in the sign of long-term plans.</li>
          <li><strong>Five eclipses,</strong> including the long total solar eclipse of 2 August. Dates and signs are on the <Link className={A} href="/eclipse-calendar">eclipse calendar</Link>.</li>
        </ul>
      </section>

      <section id="eight-phases">
        <h2 className={H2}>The eight Moon phases and what to do in each</h2>
        <p className={P}>
          A phase is simply how far the Moon has moved ahead of the Sun. Astrologers divide the full circle into eight equal steps of 45 degrees. The table gives the middle of each phase, how much is lit, when the Moon rises and the traditional use:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Phase</th><th className={TH}>Ahead of the Sun</th><th className={TH}>Lit</th><th className={TH}>Rises about</th><th className={TH}>Best for</th></tr></thead>
            <tbody>{PHASES.map(([a, b, c, d, e]) => <tr key={a} className="border-t border-white/10 align-top"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td><td className={TD}>{d}</td><td className={TD}>{e}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          If eight steps feel like too many, use two. While the Moon is waxing, from new to full, add things. While it is waning, from full to new, take things away. To tell them apart in the northern hemisphere, a waxing Moon is lit on the right and is up in the evening. A waning Moon is lit on the left and is up in the early morning. South of the equator the sides are reversed.
        </p>
      </section>

      <section id="how-long">
        <h2 className={H2}>How long does each Moon phase last?</h2>
        <p className={P}>
          There are two honest answers. The four main phases are moments. The Moon is exactly full for an instant, and that instant is the same all over the world. As a stretch of time, each of the eight phases lasts about three and a half to four days, with extremes of 3.1 and 4.2.
        </p>
        <p className={P}>
          The spacing is uneven because the Moon speeds up when it is close to Earth and slows down when it is far away. From New Moon to Full Moon takes anywhere from 13.9 to 15.6 days. That is why a calendar worked out by adding seven days at a time is soon wrong.
        </p>
      </section>

      <section id="pairs">
        <h2 className={H2}>Six-month pairs: when a New Moon intention comes due</h2>
        <p className={P}>
          Many people set an intention at the New Moon and expect it by the Full Moon two weeks later. That Full Moon is in the opposite sign. The one that completes the story, in the same sign, comes about six months on. Here is every pair that starts in 2027:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[440px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Sign</th><th className={TH}>New Moon: begin</th><th className={TH}>Full Moon: review</th></tr></thead>
            <tbody>{PAIRS.map(([s, n, f]) => <tr key={s} className="border-t border-white/10"><td className={TD}>{s}</td><td className={TD}>{n}</td><td className={TD}>{f}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="by-sign">
        <h2 className={H2}>New Moon and Full Moon meaning by sign</h2>
        <p className={P}>The phase says what kind of moment it is. The sign says what it is about.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Sign</th><th className={TH}>New Moon: a good time to begin</th><th className={TH}>Full Moon: what comes to light</th></tr></thead>
            <tbody>{SIGNS.map(([s, n, f]) => <tr key={s} className="border-t border-white/10 align-top"><td className={TD}>{s}</td><td className={TD}>{n}</td><td className={TD}>{f}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>A Full Moon always involves two signs, because the Sun is exactly opposite. A Full Moon in Leo happens while the Sun is in Aquarius, so it weighs personal pride against the needs of the group.</p>
      </section>

      <section id="houses">
        <h2 className={H2}>Find where a New or Full Moon lands in your chart</h2>
        <p className={P}>
          This is the step that makes a lunar calendar personal. Start with your <Link className={A} href="/rising-sign">rising sign</Link> as house one and count forward through the zodiac to the sign of the New or Full Moon. If you are Virgo rising, the Full Moon in Leo on 22 January lands in your 12th house.
        </p>
        <ul className={UL}>{HOUSES.map(([h, t]) => <li key={h}><strong>{h} house:</strong> {t}</li>)}</ul>
        <p className={P}>
          A lunation matters most when its degree is within about three degrees of a planet or angle in your <Link className={A} href="/birth-chart">birth chart</Link>. The <Link className={A} href="/transit-calculator">transit calculator</Link> will show you.
        </p>
      </section>

      <section id="use-it">
        <h2 className={H2}>How to use a Moon phase calendar</h2>
        <ol className={OL}>
          <li><strong>Pick one intention at the New Moon.</strong> Write it down within a day or so. One is easier to follow than ten.</li>
          <li><strong>Check in at the first quarter.</strong> Something usually pushes back about a week later. Adjust the plan rather than dropping it.</li>
          <li><strong>Look honestly at the Full Moon.</strong> What worked, what did not, and who helped?</li>
          <li><strong>Clear out at the last quarter.</strong> Cancel, return, delete, forgive.</li>
          <li><strong>Rest before the next New Moon.</strong> The last three days of the cycle are the quietest.</li>
        </ol>
        <p className={P}>
          Two refinements help. Avoid the hours when the Moon is making no more contacts before it changes sign, which are listed on the <Link className={A} href="/void-of-course-moon">void-of-course Moon</Link> page. And treat eclipses differently: many astrologers suggest watching rather than starting something new.
        </p>
      </section>

      <section id="blue-moons">
        <h2 className={H2}>Blue Moons, Black Moons and supermoons</h2>
        <h3 className={H3}>Blue Moon</h3>
        <p className={P}>
          There are two definitions. The older one is the third Full Moon in a season that has four, which is what makes 20 May 2027 a Blue Moon. The newer one is the second Full Moon in a calendar month. That happens 41 times a century, about once every two and a half years, and the next is on 31 December 2028, together with a total lunar eclipse.
        </p>
        <h3 className={H3}>Black Moon</h3>
        <p className={P}>Usually the second New Moon in a calendar month. August 2027 has one, on the 31st. They are exactly as common as calendar Blue Moons, 41 a century, but you cannot see them.</p>
        <h3 className={H3}>Supermoon</h3>
        <p className={P}>
          A New or Full Moon close to Earth. The word was invented by an astrologer in 1979 and has no official limit. Set the line at 360,000 km and 17% of Full Moons qualify. Set it at 367,600 km and it is 32%. That is why one list gives a single full supermoon for 2027 and another gives two. By any rule 22 January counts, at about 357,600 km. The New Moons of 4 July, 2 August and 31 August 2027 are close too.
        </p>
      </section>

      <section id="birth-phase">
        <h2 className={H2}>The Moon phase you were born under</h2>
        <p className={P}>
          Each of the eight phases covers close to an eighth of the cycle, so no birth phase is rare. New Moon people are said to act on instinct, first quarter people to push through obstacles, Full Moon people to understand themselves through others, and waning crescent people to finish what came before. Your <Link className={A} href="/birth-chart">birth chart</Link> shows your phase, and your <Link className={A} href="/moon-sign">Moon sign</Link> shows how you feel things. Once a month the Moon also returns to its place in your chart, which is the start of your own cycle. The <Link className={A} href="/lunar-return-calculator">lunar return calculator</Link> finds that date.
        </p>
      </section>

      <section id="science">
        <h2 className={H2}>Does the Full Moon affect sleep or behaviour?</h2>
        <p className={P}>
          Sleep, perhaps a little. In a small lab study from 2013, 33 volunteers slept about 20 minutes less around the Full Moon. A 2021 study using wrist trackers found people fell asleep later and slept less in the three to five days before it. A study of more than 5,800 children found a difference of only about five minutes and no change in how active they were. Other research finds nothing at all. The evidence that the Full Moon changes mood or behaviour is mixed at best.
        </p>
        <p className={P}>None of this tests astrology, and we do not claim it does. A lunar calendar is useful mainly because it gives you a regular date to stop and check how you are doing. If you regularly sleep badly, talk to a doctor rather than blaming the Moon.</p>
      </section>

      <section id="dates-differ">
        <h2 className={H2}>Why Moon calendars disagree</h2>
        <ul className={UL}>
          <li><strong>Time zones.</strong> The moment is the same everywhere but the date is not. Five of the 25 lunations in 2027 fall a day earlier in New York than in UTC. The sign never changes with your location.</li>
          <li><strong>Midnight positions.</strong> Some lists read the Moon&apos;s sign once a day at midnight instead of at the exact Full Moon. The Moon moves about 13 degrees a day, so a reading taken hours late can land in the next sign. One published list for 2027 has seven of its 12 Full Moon signs wrong, including a December Full Moon in Cancer that is really in Gemini.</li>
          <li><strong>Constellations.</strong> Astronomy sites name the group of stars behind the Moon, which is usually one step away from the tropical sign.</li>
        </ul>
        <p className={P}>A quick check: a Full Moon must be in the sign opposite the Sun. If a calendar says otherwise, the calendar is wrong.</p>
      </section>

      <section id="myths">
        <h2 className={H2}>Moon phase myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;The lunar cycle is 28 days.&quot;</strong> The shortest one in our century is 29.3 days. The Moon goes around the zodiac in 27.3 days, but it then needs about two more to catch up with the Sun.</li>
          <li><strong>&quot;The New Moon is when you see a thin crescent.&quot;</strong> At New Moon you see nothing. The first sliver appears a day or two later.</li>
          <li><strong>&quot;Every sign gets one Full Moon a year.&quot;</strong> Usually, not always. Cancer has none in 2027.</li>
          <li><strong>&quot;A Full Moon on Friday the 13th is common.&quot;</strong> The next exact one, in both the US and the UK, is on 13 August 2049.</li>
          <li><strong>&quot;The phases are caused by Earth&apos;s shadow.&quot;</strong> Only a lunar eclipse is. The phases are the sunlit half of the Moon seen from a changing angle.</li>
        </ul>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          The exact time of each phase is the moment the Moon is 0, 90, 180 or 270 degrees ahead of the Sun. We compared all 25 New and Full Moon times for 2027 with the tables of the US Naval Observatory, and each agrees to within a minute. Zodiac positions come from the Swiss Ephemeris in the tropical zodiac, rounded down to the whole degree. Counts cover 1950 to 2049 in UTC. The length of the eight phases and the hours of full brightness were measured on every cycle from 2000 to 2018. Distances are from the centre of Earth. Meanings are traditional and offered for reflection and entertainment. For where the Moon is right now, see <Link className={A} href="/todays-sky">today&apos;s sky</Link>.
        </p>
      </section>
    </div>
  );
}
