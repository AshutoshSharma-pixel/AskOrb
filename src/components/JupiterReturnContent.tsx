import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// return number, average age at first exact pass, range, share with three passes, life theme
const AGES: [string, string, string, string, string][] = [
  ["1st", "11.7", "11.3 to 12.0", "45%", "Leaving childhood: first sense of a wider world, new friends, early talents and beliefs of your own."],
  ["2nd", "23.6", "23.2 to 23.9", "18%", "Building an adult life: study, travel, first real career moves, choosing what to say yes to."],
  ["3rd", "35.6", "35.2 to 35.9", "10%", "Growth with experience: expansion after the Saturn return, leadership, family, a bigger vision."],
  ["4th", "47.5", "47.1 to 47.8", "10%", "Integration: turning experience into wisdom, teaching, mentoring, a change of direction."],
  ["5th", "59.3", "58.5 to 59.8", "19%", "Harvest: arrives alongside the second Saturn return; legacy, freedom and a new chapter."],
  ["6th", "71.1", "70.4 to 71.7", "41%", "Perspective: generosity, faith, sharing what you know."],
  ["7th", "82.8", "82.3 to 83.6", "71%", "Distillation: meaning, gratitude and the long view."],
];

// house of natal Jupiter, focus of the return
const HOUSES: [string, string][] = [
  ["1st", "Identity, appearance, confidence and personal fresh starts."],
  ["2nd", "Income, possessions, self-worth and building resources."],
  ["3rd", "Learning, writing, siblings, neighbours and everyday connections."],
  ["4th", "Home, family, property, roots and emotional foundations."],
  ["5th", "Creativity, romance, children, play and self-expression."],
  ["6th", "Work routines, health habits, skills and service."],
  ["7th", "Partnerships, marriage, contracts and close collaborators."],
  ["8th", "Shared money, investments, intimacy and deep change."],
  ["9th", "Travel, higher education, publishing, beliefs and the law."],
  ["10th", "Career, reputation, public role and ambitions."],
  ["11th", "Friends, networks, communities and future goals."],
  ["12th", "Rest, retreat, spirituality, healing and behind-the-scenes work."],
];

export default function JupiterReturnContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["ages", "Exact ages"], ["passes", "One or three dates"], ["sign-vs-degree", "Sign vs exact degree"], ["now", "Who has one now"], ["meaning", "What it means"],
          ["houses", "By house"], ["saturn", "Jupiter and Saturn returns"], ["make-the-most", "Making the most of it"], ["myths", "Myths checked"], ["cycle", "The 12-year cycle"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>When is my Jupiter return? The short answer</h2>
        <p className={P}>
          Your Jupiter return is the moment Jupiter comes back to the exact degree and sign it occupied when you were born. Jupiter takes 11.86 years to go once around the zodiac, so returns come about every 11 years and 10 months, not every 12. Enter your birth date above and this calculator lists every exact date of every Jupiter return in your life, using the Western tropical zodiac, including the extra passes when Jupiter turns retrograde on your degree.
        </p>
        <p className={P}>
          In astrology Jupiter is the planet of growth, opportunity, learning, travel and belief, so the return is read as the start of a new 12-year chapter of expansion. We calculated the returns for thousands of birth dates from 1950 to 2009 to give exact numbers instead of round ones:
        </p>
        <ul className={UL}>
          <li><strong>Returns fall at about 11.7, 23.6, 35.6, 47.5, 59.3, 71.1 and 82.8 years old</strong>, drifting earlier each time.</li>
          <li><strong>About 3 returns in 10 have three exact dates</strong> because Jupiter turns retrograde on your degree; those passes span about 7.6 months.</li>
          <li><strong>Jupiter enters your Jupiter sign an average of 109 days before the exact return</strong>, and up to 13 months before.</li>
          <li><strong>Your second return comes 5.6 years before your first Saturn return</strong>, and your fifth lands within a year of your second Saturn return in 3 charts out of 4.</li>
        </ul>
      </section>

      <section id="ages">
        <h2 className={H2}>Your Jupiter return ages, exactly</h2>
        <p className={P}>
          Most articles say 12, 24, 36, 48, 60, 72 and 84. Because the cycle is slightly shorter than 12 years, every return comes a little earlier than the round number, and by the seventh you are more than a year early. Here are the real ages of the first exact pass:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead><tr className="border-b border-white/15 text-[#cfc6ea]"><th className={TH}>Return</th><th className={TH}>Average age</th><th className={TH}>Range</th><th className={TH}>Three exact passes</th><th className={TH}>Life stage</th></tr></thead>
            <tbody>{AGES.map(([n, a, r, t, s]) => <tr key={n} className="border-b border-white/10 align-top"><td className={TD}>{n}</td><td className={TD}>{a}</td><td className={TD}>{r}</td><td className={TD}>{t}</td><td className={TD}>{s}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          So the &quot;Jupiter return at 84&quot; usually happens at 82 or 83, and the one people expect at 96 would come at about 94 or 95. If you want the exact day, the calculator above is the only reliable way, because it depends on your natal Jupiter degree.
        </p>
      </section>

      <section id="passes">
        <h2 className={H2}>Why your Jupiter return can have one date or three</h2>
        <p className={P}>
          For about four months of every thirteen, Jupiter appears to move backward. If that retrograde loop happens while Jupiter is on your natal degree, it crosses the degree three times: forward, back, then forward again. The calculator lists all three dates.
        </p>
        <ul className={UL}>
          <li><strong>One exact date</strong> means Jupiter sweeps straight across your degree. The peak is short and clear.</li>
          <li><strong>Three exact dates</strong> stretch the return over about 7.6 months (205 to 243 days in our sample). Astrologers read the first pass as the opening, the retrograde pass as a review, and the third pass as the result.</li>
          <li>The odds change from return to return, because Jupiter&apos;s yearly loop shifts each cycle. In our sample 45% of first returns had three passes, against only 10% of third and fourth returns and 71% of seventh returns.</li>
        </ul>
        <p className={P}>
          Whichever you have, most astrologers treat the whole year around the exact dates as the return period, with the themes building for months before.
        </p>
      </section>

      <section id="sign-vs-degree">
        <h2 className={H2}>Sign return vs exact return</h2>
        <p className={P}>
          Some astrologers say your Jupiter return starts the day Jupiter enters the sign it was in at your birth, and lasts the whole year it stays there. Others use only the exact degree. Both are common, and this calculator gives the exact dates so you can use either.
        </p>
        <p className={P}>
          The gap between them can be large. In our sample Jupiter entered the natal Jupiter sign on average 109 days before the first exact pass, and anywhere from the same day to 394 days before. If your Jupiter sits early in its sign (say 3°), the sign return and the exact return almost coincide; if it sits late (say 27°), Jupiter spends most of a year in your sign before the exact hit.
        </p>
      </section>

      <section id="now">
        <h2 className={H2}>Who is having a Jupiter return in 2026, 2027 and 2028?</h2>
        <p className={P}>
          Jupiter is in Leo from 30 June 2026 to 26 July 2027, with a retrograde from 12 December 2026 to about 13 April 2027, then in Virgo until 24 August 2028. If your natal Jupiter is in Leo or Virgo, your return falls in that window. Roughly, that means people born in these periods:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead><tr className="border-b border-white/15 text-[#cfc6ea]"><th className={TH}>Natal Jupiter in</th><th className={TH}>Born roughly</th><th className={TH}>Return</th></tr></thead>
            <tbody>
              <tr className="border-b border-white/10"><td className={TD}>Leo</td><td className={TD}>mid-July 2014 to 11 August 2015</td><td className={TD}>1st, 2026 to 2027</td></tr>
              <tr className="border-b border-white/10"><td className={TD}>Leo</td><td className={TD}>early August 2002 to late August 2003</td><td className={TD}>2nd, 2026 to 2027</td></tr>
              <tr className="border-b border-white/10"><td className={TD}>Leo</td><td className={TD}>mid-August 1990 to mid-September 1991</td><td className={TD}>3rd, 2026 to 2027</td></tr>
              <tr className="border-b border-white/10"><td className={TD}>Virgo</td><td className={TD}>mid-August 2015 to early September 2016</td><td className={TD}>1st, 2027 to 2028</td></tr>
              <tr className="border-b border-white/10"><td className={TD}>Virgo</td><td className={TD}>late August 2003 to late September 2004</td><td className={TD}>2nd, 2027 to 2028</td></tr>
              <tr className="border-b border-white/10"><td className={TD}>Virgo</td><td className={TD}>mid-September 1991 to 10 October 1992</td><td className={TD}>3rd, 2027 to 2028</td></tr>
              <tr className="border-b border-white/10"><td className={TD}>Virgo</td><td className={TD}>30 September 1979 to 27 October 1980</td><td className={TD}>4th, 2027 to 2028</td></tr>
            </tbody>
          </table>
        </div>
        <p className={P}>
          Births in 1966 to 1968 and 1978 to 1979 had Jupiter moving back and forth between Cancer, Leo and Virgo, so check your exact natal Jupiter with the calculator. Your Sun sign does not decide your Jupiter return: only the sign and degree of your natal Jupiter do.
        </p>
      </section>

      <section id="meaning">
        <h2 className={H2}>What a Jupiter return means</h2>
        <p className={P}>
          Jupiter is the largest planet and, in traditional astrology, the greater benefic: the planet of increase, generosity, wisdom, faith and good fortune. At the return, transiting Jupiter conjoins your natal Jupiter, so whatever Jupiter promises in your birth chart is switched on again. Astrologers commonly associate the period with:
        </p>
        <ul className={UL}>
          <li><strong>Opportunity:</strong> offers, introductions and openings, especially in the area of life ruled by your natal Jupiter&apos;s house.</li>
          <li><strong>Confidence and optimism:</strong> a renewed sense that more is possible.</li>
          <li><strong>Learning and travel:</strong> study, teachers, long journeys and new cultures.</li>
          <li><strong>Belief and meaning:</strong> a review of what you believe and what your life is for.</li>
          <li><strong>A new 12-year plan:</strong> what you start now tends to be read as setting the tone until the next return.</li>
        </ul>
        <p className={P}>
          There is a shadow too. Jupiter enlarges whatever it touches, so overspending, overcommitting, overeating and overpromising are the classic Jupiter return mistakes. The return is often described as a door opening rather than a gift arriving: the luck comes to people who walk through.
        </p>
        <h3 className={H3}>Does the sign of your Jupiter matter?</h3>
        <p className={P}>
          Yes. Jupiter is traditionally strongest in Sagittarius and Pisces (its own signs) and Cancer (its exaltation), and works harder in Gemini, Virgo (its detriments) and Capricorn (its fall). A Jupiter return in a strong sign is read as smoother; in a weaker one, growth comes through effort and detail. See your Jupiter sign and house in the <Link className={A} href="/birth-chart">free birth chart</Link>.
        </p>
      </section>

      <section id="houses">
        <h2 className={H2}>Jupiter return by house</h2>
        <p className={P}>
          The house your natal Jupiter occupies shows where the return focuses. Add your birth time in the <Link className={A} href="/house-calculator">house calculator</Link> to find it, then read:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[440px] text-left text-sm">
            <thead><tr className="border-b border-white/15 text-[#cfc6ea]"><th className={TH}>Natal Jupiter in</th><th className={TH}>Where the return tends to expand things</th></tr></thead>
            <tbody>{HOUSES.map(([h, t]) => <tr key={h} className="border-b border-white/10"><td className={TD}>{h} house</td><td className={TD}>{t}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Also check the houses with Sagittarius and Pisces on the cusp, since Jupiter rules them, and whether Jupiter rules your Rising sign (the <Link className={A} href="/chart-ruler-calculator">chart ruler calculator</Link> tells you). If it does, the return is read as one of the most personal events of your life.
        </p>
      </section>

      <section id="saturn">
        <h2 className={H2}>Jupiter returns and Saturn returns</h2>
        <p className={P}>
          Jupiter (about 12 years) and Saturn (about 29.5 years) work as a pair: Jupiter expands, Saturn tests and structures. Their returns interleave in a predictable way:
        </p>
        <ul className={UL}>
          <li><strong>Second Jupiter return (about 23.6):</strong> comes on average 5.6 years before the first Saturn return, opening the choices that Saturn will later test.</li>
          <li><strong>Third Jupiter return (about 35.6):</strong> comes on average 6.3 years after the first Saturn return, often read as growth built on what survived it.</li>
          <li><strong>Fifth Jupiter return (about 59.3):</strong> lands within a year of the second Saturn return in 76% of charts, one of the strongest double turning points in a life.</li>
        </ul>
        <p className={P}>
          Find your Saturn dates with the <Link className={A} href="/saturn-return-calculator">Saturn return calculator</Link>.
        </p>
      </section>

      <section id="make-the-most">
        <h2 className={H2}>How to make the most of your Jupiter return</h2>
        <ol className={OL}>
          <li><strong>Find the dates.</strong> Note the exact passes and the date Jupiter enters your Jupiter sign.</li>
          <li><strong>Look back 12 years.</strong> What started around your last return? The new cycle often picks up the same theme at a higher level.</li>
          <li><strong>Pick one or two big aims.</strong> Jupiter rewards a clear direction more than scattered enthusiasm.</li>
          <li><strong>Say yes to growth, carefully.</strong> Study, travel, apply, pitch, meet new people; check the small print before you sign.</li>
          <li><strong>Watch the excess.</strong> Budget, pace yourself and avoid promising more than you can deliver.</li>
          <li><strong>Share it.</strong> Jupiter is generosity: teaching, mentoring and giving are classic ways to use the return well.</li>
          <li><strong>Check other transits.</strong> Use the <Link className={A} href="/transit-calculator">transit calculator</Link> to see what else is touching your chart.</li>
        </ol>
      </section>

      <section id="myths">
        <h2 className={H2}>Jupiter return myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;It happens exactly every 12 years.&quot;</strong> The cycle is 11.86 years. The error adds up: the seventh return comes at about 82.8, not 84.</li>
          <li><strong>&quot;Everyone with a Leo Sun has a Jupiter return when Jupiter is in Leo.&quot;</strong> No. A Jupiter return depends on where Jupiter was at your birth, not the Sun. Jupiter passing your Sun sign is a different transit.</li>
          <li><strong>&quot;The return lasts a single day.&quot;</strong> The exact hit does, but with a retrograde it can recur over about 7.6 months, and the themes are usually read across the whole year.</li>
          <li><strong>&quot;It guarantees luck.&quot;</strong> Astrologers describe opportunity, not certainty. Jupiter amplifies, so it can amplify overconfidence and excess as easily as success.</li>
          <li><strong>&quot;Every return feels the same.&quot;</strong> The same planet comes back, but you do not: the first return at about 11.7 is about leaving childhood, the fifth at about 59.3 is about legacy, and the house and sign of your Jupiter colour all of them.</li>
          <li><strong>&quot;Retrograde passes cancel the luck.&quot;</strong> A retrograde pass is read as a review stage, a chance to adjust what started at the first pass, not as a loss.</li>
        </ul>
      </section>

      <section id="cycle">
        <h2 className={H2}>The rest of the Jupiter cycle</h2>
        <p className={P}>
          The return is the start of a 12-year cycle with its own checkpoints. About three years later Jupiter squares its natal position (a push to act), about six years later it opposes it (a harvest or a reckoning), and about nine years later it squares it again (a time to let go of what has not grown) before the next return. Many people find it useful to map these points against their own life story.
        </p>
        <p className={P}>
          Jupiter&apos;s return is also linked to the 12-year cycle of annual profections in traditional astrology: at 12, 24, 36, 48 and so on, the profection returns to the first house, so a fresh personal year and a fresh Jupiter cycle arrive together.
        </p>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Jupiter positions come from the astronomy-engine library in the tropical zodiac, through the same return function that powers this calculator: it steps through time and finds every moment transiting Jupiter&apos;s longitude equals your natal Jupiter&apos;s, grouping passes less than three years apart into one return. We ran it for 500 random birth moments between 1950 and 2009 and recorded the age of each return&apos;s first pass, the number of passes and their span. Saturn return comparisons use the same function for Saturn. Sign entry times come from stepping back day by day from the second return until Jupiter left the natal sign. Interpretations are traditional and offered for reflection and entertainment.
        </p>
      </section>
    </div>
  );
}
