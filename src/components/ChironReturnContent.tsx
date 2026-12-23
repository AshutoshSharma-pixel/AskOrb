import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// natal Chiron sign, years Chiron spends there (1951 to 2001 cycle), average age at first exact pass, range of first pass
const SIGNS: [string, string, string, string][] = [
  ["Aries", "8.3", "49.8", "48.5 to 50.9"],
  ["Taurus", "7.0", "49.9", "48.5 to 50.9"],
  ["Gemini", "4.6", "50.0", "49.2 to 50.9"],
  ["Cancer", "3.1", "50.2", "49.4 to 50.9"],
  ["Leo", "2.1", "50.3", "49.5 to 50.8"],
  ["Virgo", "2.0", "50.4", "50.1 to 50.8"],
  ["Libra", "1.7", "50.4", "50.1 to 50.8"],
  ["Scorpio", "1.9", "50.4", "49.5 to 50.8"],
  ["Sagittarius", "3.0", "50.3", "49.4 to 50.9"],
  ["Capricorn", "3.6", "50.1", "49.3 to 50.9"],
  ["Aquarius", "5.6", "50.1", "49.2 to 50.9"],
  ["Pisces", "7.9", "49.9", "48.6 to 50.9"],
];

// birth year (1 July), natal Chiron sign, first square, opposition, closing square
const CYCLE: [string, string, string, string, string][] = [
  ["1940", "Cancer", "5.5", "12.8", "33.0"],
  ["1945", "Virgo", "5.5", "21.8", "42.2"],
  ["1950", "Sagittarius", "13.8", "36.0", "44.2"],
  ["1955", "Aquarius", "21.9", "36.2", "42.3"],
  ["1960", "Pisces", "23.1", "33.2", "38.6"],
  ["1965", "Pisces", "22.0", "29.7", "35.5"],
  ["1970", "Aries", "19.0", "25.4", "32.5"],
  ["1975", "Aries", "15.3", "21.8", "29.6"],
  ["1980", "Taurus", "12.2", "17.5", "27.6"],
  ["1990", "Cancer", "6.2", "12.7", "32.8"],
  ["1995", "Virgo", "5.5", "19.9", "42.0"],
  ["2000", "Sagittarius", "12.8", "35.1", "44.3"],
  ["2005", "Aquarius", "21.9", "36.2", "42.3"],
];

const HOUSES: [string, string][] = [
  ["1st", "Self-image, the body, confidence and the right to take up space."],
  ["2nd", "Self-worth, money, possessions and what you believe you deserve."],
  ["3rd", "Voice, learning, siblings and being heard."],
  ["4th", "Family, home, roots and early belonging."],
  ["5th", "Creativity, play, romance, children and being seen."],
  ["6th", "Health, work, routines and the urge to be useful."],
  ["7th", "Partnership, trust, fairness and how you show up for others."],
  ["8th", "Intimacy, shared resources, loss and deep change."],
  ["9th", "Belief, meaning, teachers, travel and study."],
  ["10th", "Career, reputation, authority and your public role."],
  ["11th", "Friends, groups, belonging and your hopes for the future."],
  ["12th", "Solitude, the unconscious, spiritual life and quiet healing."],
];

export default function ChironReturnContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["age", "Exact age"], ["passes", "One, three or five dates"], ["by-sign", "Age by Chiron sign"], ["now", "Who has one now"], ["cycle", "Square and opposition"],
          ["meaning", "What it means"], ["houses", "By house"], ["working", "Working with it"], ["myths", "Myths checked"], ["astronomy", "Chiron's orbit"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>When is my Chiron return? The short answer</h2>
        <p className={P}>
          Your Chiron return is when Chiron comes back to the exact degree and sign it occupied when you were born. Chiron takes about 50 years to circle the zodiac, so it happens once in a lifetime, around your 50th birthday. Enter your birth date above and this calculator gives every exact date of your Chiron return in the Western tropical zodiac, including the extra passes when Chiron turns retrograde on your degree.
        </p>
        <p className={P}>
          Chiron is the &quot;wounded healer&quot; of astrology, named after the centaur who could heal others but not himself. Its return is read as the moment an old vulnerability is met with fifty years of experience, so that what hurt can become something you understand and can share. We calculated the return for 3,000 random births from 1930 to 2009 to give real numbers:
        </p>
        <ul className={UL}>
          <li><strong>The first exact pass comes at 50.1 years old on average</strong>, and always between 48.5 and 50.9.</li>
          <li><strong>The last pass comes at 50.7 on average</strong>, never later than 51.7.</li>
          <li><strong>Two returns in three have three exact dates</strong>, about 1 in 22 have five, and the rest have one.</li>
          <li><strong>Multi-pass returns span 10 months on average</strong>, and up to 19 months.</li>
          <li><strong>The opposition and squares vary hugely</strong>: depending on your birth year, Chiron opposes itself anywhere from age 13 to 36.</li>
        </ul>
      </section>

      <section id="age">
        <h2 className={H2}>How old are you at your Chiron return?</h2>
        <p className={P}>
          Most guides say &quot;around 50&quot;, and they are right on average, but the details are more precise. Across our sample, the first exact pass came at an average age of 50.1 and the last at 50.7. Nobody&apos;s return started before 48.5 or ended after 51.7. So if someone tells you yours could start at 46 or run to 53, that is the general influence period astrologers describe, not the exact return.
        </p>
        <p className={P}>
          Whether people say &quot;49&quot;, &quot;50&quot; or &quot;51&quot; mostly comes down to which pass they mean. The first pass is usually in your 50th year (just before your 50th birthday), and the last is usually in your 51st year. The calculator above shows all of them, so you can see exactly where your 50th birthday falls in relation to them.
        </p>
      </section>

      <section id="passes">
        <h2 className={H2}>Why your Chiron return can have one, three or five dates</h2>
        <p className={P}>
          Chiron is retrograde for about five months of every year. When that loop falls on your natal degree, Chiron crosses it forward, back, then forward again, giving three exact dates. If you were born with Chiron almost stationary, it can cross your degree five times across two retrograde loops.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead><tr className="border-b border-white/15 text-[#cfc6ea]"><th className={TH}>Exact passes</th><th className={TH}>Share of births</th><th className={TH}>Typical span</th></tr></thead>
            <tbody>
              <tr className="border-b border-white/10"><td className={TD}>1</td><td className={TD}>29.9%</td><td className={TD}>A single day</td></tr>
              <tr className="border-b border-white/10"><td className={TD}>3</td><td className={TD}>65.6%</td><td className={TD}>About 7 to 12 months</td></tr>
              <tr className="border-b border-white/10"><td className={TD}>5</td><td className={TD}>4.5%</td><td className={TD}>Up to 19 months</td></tr>
            </tbody>
          </table>
        </div>
        <p className={P}>
          Astrologers usually read the first pass as the opening of the theme, the retrograde pass as a review, and the final pass as the integration. With a single pass, the peak is short, but the themes are still read across the year or so around it. About 39% of people were born with Chiron retrograde, which makes a multi-pass return more likely.
        </p>
      </section>

      <section id="by-sign">
        <h2 className={H2}>Chiron return age by Chiron sign</h2>
        <p className={P}>
          Chiron&apos;s orbit is lopsided. It crawls through Aries and Pisces for about eight years each, then races through Libra in under two. That changes both how many people share each Chiron sign and when their return arrives:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead><tr className="border-b border-white/15 text-[#cfc6ea]"><th className={TH}>Natal Chiron</th><th className={TH}>Years Chiron spends in the sign</th><th className={TH}>Average age, first pass</th><th className={TH}>Range</th></tr></thead>
            <tbody>{SIGNS.map(([s, y, a, r]) => <tr key={s} className="border-b border-white/10"><td className={TD}>{s}</td><td className={TD}>{y}</td><td className={TD}>{a}</td><td className={TD}>{r}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          People with Chiron in the slow signs (Pisces, Aries, Taurus) start their return earliest and are most likely to have three or five passes. People with Chiron in the fast signs (Virgo, Libra, Scorpio) start latest, at about 50.4, and usually get a single, clean pass. Find your Chiron sign and house with the <Link className={A} href="/chiron-calculator">Chiron calculator</Link>.
        </p>
      </section>

      <section id="now">
        <h2 className={H2}>Who is having a Chiron return in 2026 and 2027?</h2>
        <p className={P}>
          Chiron spent 2019 to mid-2026 in Aries, dipped into Taurus on 19 June 2026, slipped back into Aries on 17 September 2026 and moves into Taurus for good on 14 April 2027. So:
        </p>
        <ul className={UL}>
          <li><strong>Natal Chiron in late Aries</strong> (most people born from about 1974 to early 1977) are in or finishing their return now.</li>
          <li><strong>Natal Chiron in Taurus</strong> (born roughly from spring 1977 to mid-1983) have their returns from 2027 into the early 2030s.</li>
          <li><strong>Chiron&apos;s own return</strong> to the degree where it was discovered on 1 November 1977 (3° Taurus) falls on 9 June 2027, with further passes on 7 October 2027 and 7 April 2028.</li>
        </ul>
        <p className={P}>
          Your Sun sign does not decide this. Only your natal Chiron degree does, so use the calculator for your exact dates.
        </p>
      </section>

      <section id="cycle">
        <h2 className={H2}>The Chiron square and opposition: not the ages you were told</h2>
        <p className={P}>
          For Saturn, the square and opposition come at predictable ages. For Chiron they do not, because the planet moves fast near the Sun and slowly far from it. Here is when the first square, the opposition and the closing square fell for people born on 1 July of different years:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead><tr className="border-b border-white/15 text-[#cfc6ea]"><th className={TH}>Born</th><th className={TH}>Natal Chiron</th><th className={TH}>First square</th><th className={TH}>Opposition</th><th className={TH}>Closing square</th></tr></thead>
            <tbody>{CYCLE.map(([y, s, a, b, c]) => <tr key={y} className="border-b border-white/10"><td className={TD}>{y}</td><td className={TD}>{s}</td><td className={TD}>age {a}</td><td className={TD}>age {b}</td><td className={TD}>age {c}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          The opposition can come anywhere from about 13 to 36, the first square from about 5 to 23, and the closing square from about 27 to 44. Only the return itself is fixed near 50. If someone tells you the Chiron opposition is at 25 or the squares at 12.5 and 37, that is the average of a very uneven cycle, and for most birth years it is wrong.
        </p>
      </section>

      <section id="meaning">
        <h2 className={H2}>What a Chiron return means</h2>
        <p className={P}>
          In astrology, natal Chiron shows a sensitive spot: a place where you felt wounded, different or not enough, and where you often become unusually wise or skilled at helping others. At the return, transiting Chiron conjoins that point. Astrologers commonly describe:
        </p>
        <ul className={UL}>
          <li><strong>Old wounds resurfacing:</strong> familiar feelings, situations or people that echo early hurts, so they can be seen with adult eyes.</li>
          <li><strong>Acceptance over cure:</strong> less fixing, more making peace with what cannot be changed.</li>
          <li><strong>Body and health awareness:</strong> the return coincides with midlife, so many people re-evaluate health, energy and limits.</li>
          <li><strong>Becoming the mentor:</strong> turning experience into teaching, guidance, care or creative work.</li>
          <li><strong>A turning point:</strong> some people change careers, relationships or priorities; it is often linked to the idea of a midlife crisis, better read as a midlife review.</li>
        </ul>
        <h3 className={H3}>Chiron return, Saturn and Uranus</h3>
        <p className={P}>
          Chiron&apos;s orbit sits between Saturn and Uranus, and so does its return in a life story: after the first Saturn return (about 29), after the Uranus opposition (about 42) and before the second Saturn return (about 59). Many astrologers see the three together as the long midlife passage. Check your Saturn dates with the <Link className={A} href="/saturn-return-calculator">Saturn return calculator</Link>.
        </p>
      </section>

      <section id="houses">
        <h2 className={H2}>Chiron return by house</h2>
        <p className={P}>
          The house your natal Chiron occupies shows where the return focuses. Find it with your birth time in the <Link className={A} href="/house-calculator">house calculator</Link>:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[440px] text-left text-sm">
            <thead><tr className="border-b border-white/15 text-[#cfc6ea]"><th className={TH}>Natal Chiron in</th><th className={TH}>Where the return tends to focus</th></tr></thead>
            <tbody>{HOUSES.map(([h, t]) => <tr key={h} className="border-b border-white/10"><td className={TD}>{h} house</td><td className={TD}>{t}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Also look at planets Chiron aspects in your birth chart. At the return, transiting Chiron makes the same aspects again, so a natal Chiron square your Moon, for example, brings emotional and family themes into the return as well.
        </p>
      </section>

      <section id="working">
        <h2 className={H2}>How to work with your Chiron return</h2>
        <ol className={OL}>
          <li><strong>Find all your dates</strong>, including the retrograde passes, and note what was happening around your Chiron opposition.</li>
          <li><strong>Name the old story.</strong> What sensitivity has followed you since childhood? Your Chiron sign and house give the language.</li>
          <li><strong>Get support.</strong> Therapy, coaching, a trusted friend or a group can make the return feel less lonely.</li>
          <li><strong>Look after your body.</strong> Midlife check-ups, rest and movement are practical ways to honour a Chiron period.</li>
          <li><strong>Share what you have learned.</strong> Teaching, mentoring, writing or volunteering are classic ways the wounded healer becomes the healer.</li>
          <li><strong>Watch other transits.</strong> The <Link className={A} href="/transit-calculator">transit calculator</Link> shows what else is touching your chart at the same time.</li>
        </ol>
      </section>

      <section id="myths">
        <h2 className={H2}>Chiron return myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;Chiron spends about four years in each sign.&quot;</strong> Only on average. In our data it spends 8.3 years in Aries and 7.9 in Pisces but only 1.7 in Libra and 1.9 in Scorpio.</li>
          <li><strong>&quot;Virgo Chiron returns come first, at 47 to 49.&quot;</strong> The opposite: Virgo, Libra and Scorpio returns start last, at about 50.4, and never before 50.1.</li>
          <li><strong>&quot;The Chiron opposition is at 25 and the squares at 12.5 and 37.&quot;</strong> Those are averages; the opposition actually ranges from about 13 to 36.</li>
          <li><strong>&quot;Your return is when Chiron re-enters your Chiron sign.&quot;</strong> Many guides use the sign, but the return proper is the exact degree, which can come years after Chiron enters a slow sign like Aries.</li>
          <li><strong>&quot;Chiron completed its first orbit since discovery when it entered Taurus in 2026.&quot;</strong> Entering Taurus is not the same as reaching 3° Taurus; the exact return to the discovery point is on 9 June 2027.</li>
          <li><strong>&quot;It is a curse.&quot;</strong> It is read as a review and a release, often followed by more self-acceptance, not a punishment.</li>
        </ul>
      </section>

      <section id="astronomy">
        <h2 className={H2}>Chiron&apos;s strange orbit</h2>
        <p className={P}>
          Chiron was discovered by Charles Kowal on 1 November 1977 and was the first known centaur: a small icy body orbiting between Saturn and Uranus. Its orbit is highly eccentric, dipping just inside Saturn&apos;s orbit at perihelion and reaching almost to Uranus at aphelion, with a period of about 50.7 years. Its last perihelion was in February 1996, when it passed through Libra, Scorpio and Virgo quickly; it next reaches perihelion in 2046.
        </p>
        <p className={P}>
          Saturn&apos;s gravity tugs Chiron&apos;s orbit, which is one reason the exact return age shifts slightly from generation to generation, and why calculators using older or simplified data can disagree by weeks. This calculator uses the Swiss Ephemeris for Chiron&apos;s position.
        </p>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Chiron positions come from the Swiss Ephemeris in the tropical zodiac, through the same return function that powers this calculator: it steps through time from age 40 to 62 and finds every moment Chiron&apos;s longitude equals its natal longitude, grouping passes into one return. We ran it for 3,000 random birth moments between 1930 and 2009 for first-pass ages, pass counts and spans, and 1,500 more for last-pass ages. Years per sign are measured over one full cycle from 1951 to 2001. Square and opposition ages are the first time Chiron reached 90°, 180° and 270° from its natal position for births on 1 July of each year shown. Interpretations are traditional and offered for reflection and entertainment.
        </p>
      </section>
    </div>
  );
}
