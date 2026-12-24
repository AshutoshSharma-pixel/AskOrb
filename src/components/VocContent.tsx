import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// starts, ends (UTC), hours, sign being left
const LONG: [string, string, string, string][] = [
  ["21 Jan, 00:45", "22 Jan, 08:45", "32", "Cancer"],
  ["3 Feb, 12:52", "5 Feb, 04:28", "40", "Capricorn"],
  ["8 Feb, 03:52", "10 Feb, 02:48", "47", "Pisces"],
  ["3 Mar, 01:37", "4 Mar, 11:31", "34", "Capricorn"],
  ["20 Mar, 09:33", "22 Mar, 08:01", "46", "Virgo"],
  ["30 Mar, 16:12", "31 Mar, 19:19", "27", "Capricorn"],
  ["1 May, 20:47", "3 May, 01:42", "29", "Pisces"],
  ["4 Aug, 08:46", "5 Aug, 18:54", "34", "Virgo"],
  ["9 Aug, 04:54", "10 Aug, 06:35", "26", "Scorpio"],
  ["18 Aug, 14:32", "20 Aug, 06:54", "40", "Pisces"],
  ["23 Aug, 14:42", "24 Aug, 23:26", "33", "Taurus"],
];

const LENGTHS: [string, string][] = [["Under 1 hour", "10%"], ["1 to 6 hours", "38%"], ["6 to 12 hours", "26%"], ["12 to 24 hours", "21%"], ["Over 24 hours", "5%"]];

const RULES: [string, string, string, string][] = [
  ["Modern (used here)", "Sun to Pluto", "160 a year, about 8.6 hours each", "15.7%"],
  ["Traditional planets only", "Sun to Saturn", "160 a year, about 12.1 hours each", "22.2%"],
  ["Ancient Greek, no contact in the next 30 degrees", "Sun to Saturn", "About 4 a year, some 7 hours each", "0.3%"],
];

const SIGNS: [string, string][] = [
  ["Aries", "Restless. Good for exercise and clearing a desk, poor for picking a fight"],
  ["Taurus", "One of the four exceptions. Comfortable and steady: cook, garden, repair"],
  ["Gemini", "Chatty but scattered. Catch up with messages, and check them before sending"],
  ["Cancer", "One of the four exceptions. Home, family, sleep and old photographs"],
  ["Leo", "Play without an audience. Enjoy the hobby and post it later"],
  ["Virgo", "Ideal for sorting, cleaning and editing what already exists"],
  ["Libra", "Pleasant company, weak decisions. Meet friends and leave the deal"],
  ["Scorpio", "Private and intense. Research, therapy notes, letting something go"],
  ["Sagittarius", "One of the four exceptions. Wander, read, plan a trip without booking it"],
  ["Capricorn", "Old admin and unfinished work. Not the moment to ask for the promotion"],
  ["Aquarius", "Ideas without a plan. Brainstorm and write everything down"],
  ["Pisces", "One of the four exceptions. Rest, music, daydreaming and quiet"],
];

export default function VocContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["long-2027", "Longest in 2027"], ["how-it-works", "How it works"], ["how-long", "How long it lasts"], ["avoid", "What to avoid"], ["good-for", "What it is good for"], ["work", "Can you plan around it?"], ["find-it", "Work it out yourself"], ["compare", "Compared with Mercury"],
          ["by-sign", "Meaning by sign"], ["exceptions", "The four exceptions"], ["rules", "Why sites disagree"], ["born", "Born under one"], ["progressed", "Progressed void Moon"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>Void-of-course Moon: the short answer</h2>
        <p className={P}>
          The answer at the top of this page is checked live and shown in your own time zone. The Moon is void of course from its last exact major contact with a planet until it enters the next sign. It happens every two to three days. In Western astrology it is a gap between chapters: good for routine, rest and finishing things, and traditionally a poor time to begin anything you want to grow.
        </p>
        <p className={P}>Most guides say it lasts &quot;a few minutes to a day or more&quot; and stop there. We calculated all 16,041 void periods from 1950 to 2049 to give you real figures:</p>
        <ul className={UL}>
          <li>There are about <strong>160</strong> a year, or 13 a month.</li>
          <li>The average lasts <strong>8.6 hours</strong>. Half are shorter than <strong>6.3 hours</strong>.</li>
          <li>The Moon is void <strong>15.7%</strong> of the time, close to one hour in six.</li>
          <li>The longest in the century lasts more than <strong>57 hours</strong>, in June 2001. The shortest are over in under a minute.</li>
        </ul>
      </section>

      <section id="long-2027">
        <h2 className={H2}>The longest void Moons of 2027</h2>
        <p className={P}>
          2027 has 161 void periods and is a heavier year than usual: the Moon is void for 18.9% of it. A normal year has eight or nine periods of a full day or more. 2027 has these eleven, with the times in UTC:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Starts</th><th className={TH}>Ends</th><th className={TH}>Hours</th><th className={TH}>Moon in</th></tr></thead>
            <tbody>{LONG.map(([a, b, h, s]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{h}</td><td className={TD}>{s}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          The first days of February are the stickiest stretch. Two voids of 40 and 47 hours fall either side of the solar eclipse of 6 February, and Mercury turns retrograde on the 9th. If you can choose a launch date, the <Link className={A} href="/eclipse-calendar">eclipse calendar</Link> and <Link className={A} href="/retrograde-calendar">retrograde calendar</Link> help you find a clearer week. Every other void period for the next twelve months is in the list above.
        </p>
      </section>

      <section id="how-it-works">
        <h2 className={H2}>How a void-of-course Moon works</h2>
        <p className={P}>
          The Moon crosses one sign in about two and a quarter days. On the way it forms exact angles with the other planets: conjunction (0 degrees), sextile (60), square (90), trine (120) and opposition (180). Astrologers think of each one as a conversation that moves things along.
        </p>
        <p className={P}>
          Sooner or later it has the last conversation it will have in that sign. From then until the sign changes it has nobody left to talk to. That is the void. The next sign starts a new round, and the void ends at once.
        </p>
        <h3 className={H3}>An example</h3>
        <p className={P}>
          On 8 February 2027 the Moon meets Mercury in Pisces at 03:52 UTC. It makes no other major contact in Pisces and enters Aries at 02:48 UTC on 10 February. It is void for the 47 hours in between.
        </p>
      </section>

      <section id="how-long">
        <h2 className={H2}>How long does a void-of-course Moon last?</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[320px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Length</th><th className={TH}>Share of all void periods</th></tr></thead>
            <tbody>{LENGTHS.map(([a, b]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          About half are under six hours, and many of those pass while you sleep. The sign makes almost no difference. The averages run from 8.1 hours in Aquarius to 9.1 in Cancer. What decides the length is where the planets are: if one sits in the last degrees of any sign, the Moon will meet it late and the void will be short.
        </p>
      </section>

      <section id="avoid">
        <h2 className={H2}>What not to do when the Moon is void</h2>
        <p className={P}>The old rule comes from horary astrology, where a chart is drawn for the moment of a question. With a void Moon the answer was &quot;nothing will come of the matter&quot;. Applied to daily life, it suggests waiting before you:</p>
        <ul className={UL}>
          <li>sign a contract or make a formal offer</li>
          <li>launch a product, website or business</li>
          <li>go to a first date, a first interview or a first meeting</li>
          <li>get married</li>
          <li>buy something large, such as a car or a house</li>
          <li>send the message that needs a clear reply</li>
        </ul>
        <p className={P}>
          The key word in each is <em>first</em>. Something already under way is not affected in the tradition. If the date is not yours to choose, go ahead and read the small print twice. Never delay medical care, a legal deadline or travel for safety because of a void Moon.
        </p>
      </section>

      <section id="good-for">
        <h2 className={H2}>What a void Moon is good for</h2>
        <ul className={UL}>
          <li><strong>Finishing.</strong> Clear the backlog, edit the draft, close the tabs.</li>
          <li><strong>Resting.</strong> Sleep, walk, see people you already know well.</li>
          <li><strong>Looking for lost things.</strong> An old use, often with the item close to where it should be.</li>
          <li><strong>Things you hope will come to nothing.</strong> This is the astrologer&apos;s loophole. If &quot;nothing will come of it&quot; is what you want, a void Moon is the time to file the awkward form or have the inspection.</li>
        </ul>
      </section>

      <section id="work">
        <h2 className={H2}>Can you really plan your life around it?</h2>
        <p className={P}>Only partly, so it helps to know how much you would give up. We checked every weekday of 2027 from 9 am to 5 pm:</p>
        <ul className={UL}>
          <li>In London, 171 of 261 working days have no void at all, and 24 are void from start to finish.</li>
          <li>In New York, 180 are completely clear and 20 are completely void.</li>
          <li>In all, 19% to 20% of office hours in both cities are void.</li>
        </ul>
        <p className={P}>A sensible approach has three steps:</p>
        <ol className={OL}>
          <li>Save the rule for the few events that matter: a wedding, a launch, a signing.</li>
          <li>Ignore any void shorter than an hour or two. Wait it out with a coffee.</li>
          <li>When you do pick a time, choose one soon after the Moon enters a new sign, and check the <Link className={A} href="/moon-phase-calendar">Moon phase</Link> too. A waxing Moon is preferred for beginnings.</li>
        </ol>
      </section>

      <section id="find-it">
        <h2 className={H2}>How to work out a void Moon yourself</h2>
        <ol className={OL}>
          <li>Look up the Moon&apos;s sign and degree on <Link className={A} href="/todays-sky">today&apos;s sky</Link>.</li>
          <li>Write down the degree of every other planet and ignore the signs. Only the number from 0 to 29 matters here.</li>
          <li>Find the highest number that is still ahead of the Moon, and check that the planet is in a sign that makes a major aspect to the Moon&apos;s sign.</li>
          <li>When the Moon reaches that degree, the void begins. It ends at 30 degrees, when the sign changes.</li>
        </ol>
        <p className={P}>The Moon covers about one degree every two hours, so a planet at 25 degrees gives a void of roughly ten hours. Planets move a little too, which is why an exact calculation is better for anything that matters.</p>
      </section>

      <section id="compare">
        <h2 className={H2}>Void Moon, Mercury retrograde or eclipse: which matters more?</h2>
        <p className={P}>
          All three come with the same advice to wait, but they work on very different scales. A void Moon lasts hours and returns every few days. Mercury retrograde lasts about three weeks, three or four times a year, and covers 19% of the time. An eclipse season lasts a few weeks, twice a year. Most astrologers rank eclipses first, then <Link className={A} href="/mercury-retrograde">Mercury retrograde</Link>, then the void Moon. If you tried to avoid all of them you would have very little of the year left, so choose the one that fits the decision: the void Moon for the hour, Mercury for the week, eclipses for the season.
        </p>
      </section>

      <section id="by-sign">
        <h2 className={H2}>Void-of-course Moon by sign</h2>
        <p className={P}>The sign the Moon is leaving gives the mood of the gap. The status panel tells you the next sign, so the current one is the sign before it.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Moon in</th><th className={TH}>What the void is like</th></tr></thead>
            <tbody>{SIGNS.map(([a, b]) => <tr key={a} className="border-t border-white/10 align-top"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="exceptions">
        <h2 className={H2}>The four exceptions: Taurus, Cancer, Sagittarius and Pisces</h2>
        <p className={P}>
          In 1647 the English astrologer William Lilly wrote that a void Moon can still get things done in four signs: Taurus, Cancer, Sagittarius and Pisces. Each is either ruled by Venus or Jupiter or is a sign where one of them is exalted, and two of them, Taurus and Cancer, are also the Moon&apos;s own strongest signs. So if you must act during a void, those are the ones traditional astrologers worry about least. Of the eleven long voids of 2027, five fall in these signs.
        </p>
      </section>

      <section id="rules">
        <h2 className={H2}>Why void-of-course times differ between websites</h2>
        <p className={P}>There are three definitions, and they give very different calendars:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Rule</th><th className={TH}>Planets counted</th><th className={TH}>How often and how long</th><th className={TH}>Share of time</th></tr></thead>
            <tbody>{RULES.map(([a, b, c, d]) => <tr key={a} className="border-t border-white/10 align-top"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td><td className={TD}>{d}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Leaving out Uranus, Neptune and Pluto changes the start time of about a third of all void periods and never changes the end. The ancient version ignores sign boundaries. It is so rare that it was taken seriously when it happened. A few calendars also count the small body Chiron, and many print one time zone without saying which. If two sites end a void at different times, the time zone is almost always the reason.
        </p>
      </section>

      <section id="born">
        <h2 className={H2}>Born with a void-of-course Moon</h2>
        <p className={P}>
          Some pages call this a rare spiritual mark. It is not rare: the Moon is void 15.7% of the time, so roughly <strong>one person in six</strong> is born under one, or more than one in five by the traditional rule.
        </p>
        <p className={P}>
          Astrologers read it as emotional independence. Your feelings follow their own path, you may find it hard to explain them, and you are happier when you do not have to report to anyone. Plans can take unusual turns. It is not read as bad luck, and many astrologers do not use the idea in birth charts at all. A void Moon still has a sign, a house and usually a contact behind it, so read those first with the <Link className={A} href="/moon-sign">Moon sign calculator</Link> and the <Link className={A} href="/birth-chart">birth chart</Link>. The <Link className={A} href="/aspect-calculator">aspect calculator</Link> lists the contacts your Moon makes.
        </p>
      </section>

      <section id="progressed">
        <h2 className={H2}>The progressed void Moon</h2>
        <p className={P}>
          In secondary progressions one day after birth stands for one year of life, so an hour stands for about two weeks. The same figures then describe long stretches: the average void of 8.6 hours becomes a little over <strong>four months</strong>, and the ones over 24 hours last more than a year. Astrologers describe it as a time of drifting before a new direction appears, when the progressed Moon changes sign. The <Link className={A} href="/secondary-progressions-calculator">secondary progressions calculator</Link> shows where yours is now.
        </p>
      </section>

      <section id="myths">
        <h2 className={H2}>Void Moon myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;It only lasts a few hours or less.&quot;</strong> A quarter of them last 12 hours or more.</li>
          <li><strong>&quot;Voids are longest in Taurus, Cancer and Pisces.&quot;</strong> The averages for all twelve signs are within an hour of each other.</li>
          <li><strong>&quot;The Moon is between two signs.&quot;</strong> No. It is still in the old sign until the very end.</li>
          <li><strong>&quot;Anything you start will fail.&quot;</strong> One hour in six is void. A great many marriages, companies and contracts began in one and did well.</li>
          <li><strong>&quot;Void and new Moon are the same.&quot;</strong> They are unrelated. A void can happen in any phase.</li>
        </ul>
        <p className={P}>There is no scientific evidence that a void Moon affects outcomes. Treat it as a reminder to pause.</p>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Positions come from the Swiss Ephemeris in the tropical zodiac. A period starts at the Moon&apos;s last exact conjunction, sextile, square, trine or opposition to the Sun, Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune or Pluto in its current sign, and ends when it enters the next. In the very rare case that it makes no contact in a sign, it counts as void for the whole sign. Totals cover 1950 to 2049. The ancient rule was tested with exact contacts to the Sun through Saturn over the next 30 degrees. Meanings are traditional and offered for reflection and entertainment. For the Moon&apos;s sign and phase right now, see <Link className={A} href="/todays-sky">today&apos;s sky</Link>.
        </p>
      </section>
    </div>
  );
}
