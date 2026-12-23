import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// shadow starts, stations retrograde, cazimi, stations direct, shadow ends, signs (UTC dates)
const DATES: [string, string, string, string, string, string][] = [
  ["11 Feb 2026", "26 Feb 2026", "7 Mar", "20 Mar 2026", "9 Apr", "22° to 8° Pisces"],
  ["13 Jun 2026", "29 Jun 2026", "13 Jul", "23 Jul 2026", "7 Aug", "26° to 16° Cancer"],
  ["4 Oct 2026", "24 Oct 2026", "4 Nov", "13 Nov 2026", "30 Nov", "20° to 5° Scorpio"],
  ["25 Jan 2027", "9 Feb 2027", "18 Feb", "3 Mar 2027", "23 Mar", "5° Pisces to 20° Aquarius"],
  ["26 May 2027", "10 Jun 2027", "23 Jun", "4 Jul 2027", "19 Jul", "6° Cancer to 27° Gemini"],
  ["17 Sep 2027", "7 Oct 2027", "19 Oct", "28 Oct 2027", "13 Nov", "4° Scorpio to 19° Libra"],
  ["8 Jan 2028", "24 Jan 2028", "2 Feb", "14 Feb 2028", "5 Mar", "19° to 3° Aquarius"],
  ["6 May 2028", "21 May 2028", "2 Jun", "14 Jun 2028", "29 Jun", "16° to 7° Gemini"],
  ["30 Aug 2028", "19 Sep 2028", "2 Oct", "11 Oct 2028", "26 Oct", "18° to 3° Libra"],
  ["21 Dec 2028", "7 Jan 2029", "16 Jan", "27 Jan 2029", "16 Feb", "3° Aquarius to 17° Capricorn"],
  ["17 Apr 2029", "1 May 2029", "12 May", "25 May 2029", "10 Jun", "26° to 17° Taurus"],
  ["13 Aug 2029", "2 Sep 2029", "15 Sep", "25 Sep 2029", "9 Oct", "1° Libra to 17° Virgo"],
  ["4 Dec 2029", "22 Dec 2029", "31 Dec", "11 Jan 2030", "30 Jan", "17° to 1° Capricorn"],
  ["30 Mar 2030", "13 Apr 2030", "23 Apr", "6 May 2030", "24 May", "7° Taurus to 27° Aries"],
  ["27 Jul 2030", "16 Aug 2030", "29 Aug", "8 Sep 2030", "22 Sep", "14° to 1° Virgo"],
  ["17 Nov 2030", "6 Dec 2030", "15 Dec", "25 Dec 2030", "13 Jan", "1° Capricorn to 15° Sagittarius"],
  ["12 Mar 2031", "26 Mar 2031", "4 Apr", "18 Apr 2031", "6 May", "19° to 7° Aries"],
  ["10 Jul 2031", "29 Jul 2031", "12 Aug", "22 Aug 2031", "5 Sep", "26° to 14° Leo"],
  ["31 Oct 2031", "19 Nov 2031", "30 Nov", "9 Dec 2031", "27 Dec", "16° Sagittarius to 29° Scorpio"],
];

// sign where the retrograde starts, average length in days (1950 to 2049), what is reviewed
const SIGNS: [string, string, string][] = [
  ["Aries", "23.3", "Quick decisions, anger and unfinished starts. Think before you hit send."],
  ["Taurus", "23.8", "Money, possessions and what things are worth. Recheck bills and big purchases."],
  ["Gemini", "23.9", "Messages, siblings, short trips and paperwork. Mercury's own sign, so the themes are at their most literal."],
  ["Cancer", "24.1", "Family conversations, home and old memories."],
  ["Leo", "24.1", "Creative work, romance and how you want to be seen."],
  ["Virgo", "23.2", "Work routines, health habits and details. Also Mercury's own sign: good for editing and repair."],
  ["Libra", "21.9", "Agreements, partners and unfinished talks about fairness."],
  ["Scorpio", "20.6", "Secrets, shared money and trust. Things that were hidden tend to come up."],
  ["Sagittarius", "19.9", "Travel, study, beliefs and promises that were too big."],
  ["Capricorn", "20.0", "Career plans, deadlines and responsibility."],
  ["Aquarius", "20.9", "Friends, groups, technology and long-term plans."],
  ["Pisces", "22.2", "Feelings, dreams and vague arrangements. Get the details in writing."],
];

const ZODIAC = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
const houseOf = (rising: number, sign: string) => ((ZODIAC.indexOf(sign) - rising + 12) % 12) + 1;
const ord = (n: number) => n + (n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th");

const ELEMENTS: [string, string][] = [
  ["2026", "All three in water signs"],
  ["2027", "All three start in water and end in air"],
  ["2028", "All three in air signs"],
  ["2029", "Air into earth, with four retrogrades starting in the year"],
  ["2030", "Earth, with two slipping back into fire"],
  ["2031", "Fire, with the last slipping back into water"],
];

export default function MercuryRetroContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["dates", "Dates to 2031"], ["stages", "The five stages"], ["how-often", "How often and how long"], ["shadow", "Shadow periods"], ["storm", "The storm"], ["cazimi", "Cazimi"],
          ["by-sign", "Meaning by sign"], ["rising", "2027 by rising sign"], ["cycles", "The 13-year repeat"], ["what-to-do", "What to do"], ["science", "The science"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>Mercury retrograde: the short answer</h2>
        <p className={P}>
          The status at the top of this page is worked out from Mercury&apos;s actual position and refreshed every hour, so it always answers for today. Mercury retrograde is a stretch of about three weeks when Mercury appears to move backwards through the zodiac as seen from Earth. It happens three or four times a year. In Western astrology Mercury stands for communication, travel, paperwork and technology, so the period is read as a time to review, repair and double-check rather than rush ahead.
        </p>
        <p className={P}>
          Most guides repeat the same rough figures. We calculated all 316 Mercury retrogrades that begin between 1950 and 2049 to get exact ones:
        </p>
        <ul className={UL}>
          <li>A retrograde lasts <strong>22.2 days</strong> on average, and always between <strong>19.8 and 24.2</strong>.</li>
          <li>Mercury is retrograde <strong>19.2%</strong> of the time, about 70 days a year.</li>
          <li>Count the shadow periods too and it is <strong>48.6%</strong> of the time, almost half your life.</li>
          <li><strong>84</strong> years in that century have three retrogrades starting in them and <strong>16</strong> have four. The next year with four is <strong>2029</strong>.</li>
          <li>Retrogrades repeat almost exactly every <strong>13 years</strong>, within about three days and three degrees.</li>
        </ul>
      </section>

      <section id="dates">
        <h2 className={H2}>Mercury retrograde dates, 2026 to 2031</h2>
        <p className={P}>
          In 2027 Mercury is retrograde from 9 February to 3 March, from 10 June to 4 July and from 7 to 28 October. The full table below adds the shadow periods, the cazimi at the middle of each retrograde and the degrees in the tropical zodiac:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Shadow starts</th><th className={TH}>Turns retrograde</th><th className={TH}>Cazimi</th><th className={TH}>Turns direct</th><th className={TH}>Shadow ends</th><th className={TH}>From and to</th></tr></thead>
            <tbody>{DATES.map(([a, b, c, d, e, f]) => <tr key={b} className="border-t border-white/10 align-top"><td className={TD}>{a}</td><td className={TD}><strong>{b}</strong></td><td className={TD}>{c}</td><td className={TD}><strong>{d}</strong></td><td className={TD}>{e}</td><td className={TD}>{f}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Dates are in UTC. For 2026 to 2028 the retrograde and direct dates are the same in New York and London. After that a few stations fall near midnight, so US Eastern dates are one day earlier for the starts of 13 April, 16 August and 6 December 2030 and 26 March 2031, and for the end of 25 September 2029. In the UK, the start of 1 May 2029 falls just after midnight on 2 May. For the other planets, see the <Link className={A} href="/retrograde-calendar">retrograde calendar</Link>.
        </p>
      </section>

      <section id="stages">
        <h2 className={H2}>The five stages of a Mercury retrograde</h2>
        <ol className={OL}>
          <li><strong>Pre-shadow.</strong> Mercury, still moving forwards, enters the stretch of zodiac it will later retrace. Lasts about 17 days.</li>
          <li><strong>Station retrograde.</strong> Mercury slows to a stop and turns. The first day of the retrograde.</li>
          <li><strong>Cazimi.</strong> Around the middle, Mercury passes between Earth and the Sun.</li>
          <li><strong>Station direct.</strong> Mercury stops again and turns forwards. The retrograde is over.</li>
          <li><strong>Post-shadow.</strong> Mercury covers the same degrees for a third time, for about 17 days, until it passes the point where it first turned.</li>
        </ol>
        <p className={P}>
          Start to finish, the whole cycle takes about eight weeks: 56.1 days on average in our data, and never less than 53.6 or more than 57.3. Mercury crosses the same 13 or so degrees three times. If one of your natal planets sits in that stretch, it is touched three times, which is why some retrogrades feel personal and others pass unnoticed.
        </p>
      </section>

      <section id="how-often">
        <h2 className={H2}>How often is Mercury retrograde, and for how long?</h2>
        <p className={P}>
          A new retrograde starts every 116 days on average, with gaps between 108 and 125 days. That is why the dates drift about two to three weeks earlier each year, and why most years hold three and some hold four. A year with four usually has one right at the start or end: 2029 begins one on 7 January and another on 22 December.
        </p>
        <p className={P}>
          The length depends on the season. Retrogrades that start in Cancer or Leo are the longest, at 24.1 days on average, while those that start in Sagittarius are the shortest, at 19.9. Mercury&apos;s orbit is noticeably oval, and because it always turns retrograde close to the Sun, the time of year decides which part of that oval it is on. So a summer retrograde in the Northern Hemisphere really does last about four days longer than a December one.
        </p>
      </section>

      <section id="shadow">
        <h2 className={H2}>Mercury retrograde shadow periods, exactly</h2>
        <p className={P}>
          The shadow, sometimes called retroshade, is the time before and after the retrograde when Mercury is in the same stretch of the zodiac but moving forwards. It is a precise thing, not a vague &quot;couple of weeks&quot;:
        </p>
        <ul className={UL}>
          <li>The <strong>pre-shadow</strong> starts when Mercury first reaches the degree where it will later turn direct. It lasts 13.8 to 20.4 days, 17.0 on average.</li>
          <li>The <strong>post-shadow</strong> ends when Mercury gets back to the degree where it turned retrograde. It lasts 14.0 to 20.2 days, 16.9 on average.</li>
        </ul>
        <p className={P}>
          The two are not always equal. In the February 2027 cycle the pre-shadow lasts 15 days and the post-shadow 20. Astrologers often say the pre-shadow introduces the topic, the retrograde revisits it and the post-shadow settles it. If you treat every shadow day as off limits, though, you would be waiting almost half the year, every year. Most astrologers save their caution for the retrograde itself, above all the days around the two stations.
        </p>
      </section>

      <section id="storm">
        <h2 className={H2}>The Mercury storm: the days around each station</h2>
        <p className={P}>
          Mercury normally covers more than a degree a day. Around each station it almost stops. In our data it travels no more than about 0.2° in the day and a half on either side of a station, and it moves slower than half a degree a day for about nine and a half days around each one. Astrologers call this the storm and expect Mercury themes to be loudest then. If you only want to take care on a few days, choose the two station dates and the day either side of each.
        </p>
      </section>

      <section id="cazimi">
        <h2 className={H2}>Mercury cazimi: the turning point</h2>
        <p className={P}>
          Near the middle of every retrograde, Mercury passes between Earth and the Sun and lines up with the Sun&apos;s exact degree. This is the cazimi, from an Arabic phrase usually translated as &quot;in the heart of the Sun&quot;. Astrologers read it as a moment of clarity: the point where a confusing question starts to make sense. Before it Mercury is an evening star, setting after the Sun; after it Mercury becomes a morning star. In 2027 the three retrograde cazimis fall on 18 February at 29° Aquarius, 23 June at 1° Cancer and 19 October at 26° Libra.
        </p>
      </section>

      <section id="by-sign">
        <h2 className={H2}>Mercury retrograde meaning by sign</h2>
        <p className={P}>
          The sign Mercury is in colours the kind of review the retrograde brings. In our data 44.9% of retrogrades cross two signs, starting in one and slipping back into the one before, so read both. The middle column is the average length of retrogrades that start in that sign.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Retrograde in</th><th className={TH}>Average days</th><th className={TH}>What comes up for review</th></tr></thead>
            <tbody>{SIGNS.map(([s, d, t]) => <tr key={s} className="border-t border-white/10 align-top"><td className={TD}>{s}</td><td className={TD}>{d}</td><td className={TD}>{t}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="rising">
        <h2 className={H2}>Mercury retrograde 2027 by rising sign</h2>
        <p className={P}>
          The house a retrograde falls in shows where in your life it plays out. Find your Rising sign in the table, using whole sign houses, for each of the three retrogrades of 2027. The first number is the house it starts in, the second the one it slips back into.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Rising sign</th><th className={TH}>9 Feb to 3 Mar</th><th className={TH}>10 Jun to 4 Jul</th><th className={TH}>7 to 28 Oct</th></tr></thead>
            <tbody>{ZODIAC.map((z, i) => <tr key={z} className="border-t border-white/10"><td className={TD}>{z}</td>
              {[["Pisces", "Aquarius"], ["Cancer", "Gemini"], ["Scorpio", "Libra"]].map(([a, b]) => <td key={a} className={TD}>{ord(houseOf(i, a))}, then {ord(houseOf(i, b))}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          In brief: 1st self, 2nd money, 3rd messages and siblings, 4th home, 5th romance and creativity, 6th work and health, 7th partners, 8th shared money and trust, 9th travel and study, 10th career, 11th friends, 12th rest and privacy. If you don&apos;t know your Rising sign, find it with the <Link className={A} href="/rising-sign">rising sign calculator</Link>. To see whether a retrograde touches one of your own planets, use the <Link className={A} href="/transit-calculator">transit calculator</Link>.
        </p>
      </section>

      <section id="cycles">
        <h2 className={H2}>The 13-year repeat and the element pattern</h2>
        <p className={P}>
          Mercury retrogrades follow a rhythm that few guides mention. After 13 years they come back to almost the same date and degree: across a full century, each one fell between 2.6 and 3.1 days later than its match 13 years before, and 2.5° to 3.2° further on. After 46 years the match is closer still, about one day and one degree. So the retrograde of 9 February 2027 is a near copy of the one in early February 2014. If you want a personal sense of what a coming retrograde might bring up, look at what was happening then.
        </p>
        <p className={P}>
          Retrogrades also walk backwards through the four elements. For a year or two they keep to one element, then slide into the one before:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Year</th><th className={TH}>Where the retrogrades fall</th></tr></thead>
            <tbody>{ELEMENTS.map(([y, t]) => <tr key={y} className="border-t border-white/10"><td className={TD}>{y}</td><td className={TD}>{t}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Water years are read as emotional and nostalgic, air years as being about ideas and communication itself, earth years as practical and financial, and fire years as testing impatience.
        </p>
      </section>

      <section id="what-to-do">
        <h2 className={H2}>What to do, and what to go easy on</h2>
        <p className={P}>The traditional advice comes down to words that start with &quot;re&quot;: review, repair, revise, reconnect, rest.</p>
        <h3 className={H3}>Good uses of the time</h3>
        <ul className={UL}>
          <li>Finish or edit something already started.</li>
          <li>Back up your phone and computer, and clear old files.</li>
          <li>Reconnect with someone you miss, or have a talk you put off.</li>
          <li>Reread contracts, bookings and statements for mistakes.</li>
        </ul>
        <h3 className={H3}>Worth extra care</h3>
        <ul className={UL}>
          <li>Signing contracts: read every line and confirm terms in writing.</li>
          <li>Travel: check times and documents, and leave room between connections.</li>
          <li>Buying phones, computers or cars: keep the receipt and check the returns policy.</li>
          <li>Texts to an ex: write it, wait a day, then decide.</li>
        </ul>
        <p className={P}>
          None of this means putting life on hold. Mercury is retrograde about one day in five, and jobs, weddings and house purchases go well on those days all the time. If something important can&apos;t wait, go ahead and check it twice. Never delay medical care, legal deadlines or safety decisions because of a retrograde.
        </p>
        <p className={P}>
          Were you born during one? About one person in five has Mercury retrograde in their birth chart. Check yours with the <Link className={A} href="/natal-retrograde-calculator">natal retrograde calculator</Link>, and see how you communicate with your <Link className={A} href="/mercury-sign">Mercury sign</Link>.
        </p>
      </section>

      <section id="science">
        <h2 className={H2}>Why Mercury seems to move backwards</h2>
        <p className={P}>
          Mercury never reverses. It circles the Sun in 88 days while Earth takes 365, so every four months or so it catches up with us on the inside track and passes between us and the Sun. While it overtakes, our line of sight to it swings the other way, and against the background stars it seems to slide backwards. Slower outer planets such as Mars go retrograde for the opposite reason: we overtake them.
        </p>
        <p className={P}>
          Skywatchers have recorded these loops since Babylonian times. You may also see slightly different dates on astronomy sites. Astronomers often measure along the celestial equator, called right ascension, while astrologers measure along the zodiac, and the two can turn on different days. There is no scientific evidence that Mercury&apos;s apparent motion affects phones, travel or people. Astrology treats it as symbolism.
        </p>
      </section>

      <section id="myths">
        <h2 className={H2}>Mercury retrograde myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;It happens three times a year.&quot;</strong> Usually. In 16 years out of 100, four start in the same year.</li>
          <li><strong>&quot;It always lasts three weeks.&quot;</strong> It ranges from 19.8 to 24.2 days, depending on the season.</li>
          <li><strong>&quot;The shadow is two weeks each side.&quot;</strong> Closer to two and a half on average, and it can be nearly three.</li>
          <li><strong>&quot;It goes retrograde because Earth overtakes it.&quot;</strong> The other way round: Mercury is the faster planet and overtakes us.</li>
          <li><strong>&quot;Gemini and Virgo always have it worst.&quot;</strong> Mercury rules both signs, so they are traditionally said to notice it more, but the house and planets it touches in your own chart matter more than your Sun sign.</li>
          <li><strong>&quot;You must never sign anything.&quot;</strong> The tradition is to read carefully, not to stop. Avoiding every retrograde and shadow would rule out almost half of all days.</li>
        </ul>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Positions come from the Swiss Ephemeris in the tropical zodiac, the same engine as the free <Link className={A} href="/birth-chart">birth chart</Link>. A retrograde starts and ends when Mercury&apos;s speed along the zodiac crosses zero. The shadow runs from the first time Mercury reaches its later direct degree to the time it returns to its retrograde degree. The cazimi is the moment Mercury and the Sun share the same longitude inside the retrograde. Averages cover all 316 retrogrades starting from 1950 to 2049. Meanings are traditional and offered for reflection and entertainment. For everything else happening today, see <Link className={A} href="/todays-sky">today&apos;s sky</Link>.
        </p>
      </section>
    </div>
  );
}
