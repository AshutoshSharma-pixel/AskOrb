import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "font-display mt-6 text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-3 pl-5 leading-[1.8] text-[#d8d3e6]";

// planet, symbol, the question it answers, how long it stays in a sign
const PLANETS: [string, string, string, string][] = [
  ["Sun", "\u2609", "What makes me feel alive?", "About 30 days"],
  ["Moon", "\u263D", "What do I need to feel safe?", "About 2 and a half days"],
  ["Mercury", "\u263F", "How do I think and talk?", "2 to 10 weeks"],
  ["Venus", "\u2640", "What do I love, and how?", "3 weeks to 4 months"],
  ["Mars", "\u2642", "How do I go after things?", "6 weeks to 7 months"],
  ["Jupiter", "\u2643", "Where do I grow easily?", "About a year"],
  ["Saturn", "\u2644", "What must I learn the slow way?", "About 2 and a half years"],
  ["Uranus", "\u2645", "Where do I refuse to conform?", "About 7 years"],
  ["Neptune", "\u2646", "What do I dream of, and where am I vague?", "About 14 years"],
  ["Pluto", "\u2647", "What will I have to let go of?", "12 to 30 years"],
];

const HOUSES: [string, string, string][] = [
  ["1st", "You: body, manner, first impression", "How do people meet me?"],
  ["2nd", "Money, belongings, self-worth", "What is mine?"],
  ["3rd", "Talking, learning, siblings, neighbours", "What is close by?"],
  ["4th", "Home, parents, roots", "Where do I come from?"],
  ["5th", "Romance, children, play, creating", "What is fun?"],
  ["6th", "Daily work, health habits, pets", "What needs doing?"],
  ["7th", "Partners, contracts, open rivals", "Who stands opposite me?"],
  ["8th", "Shared money, intimacy, loss", "What do I share or lose?"],
  ["9th", "Travel, study, belief", "What lies beyond?"],
  ["10th", "Career, reputation", "What am I known for?"],
  ["11th", "Friends, groups, hopes", "Who are my people?"],
  ["12th", "Rest, solitude, what is hidden", "What do I do when nobody sees?"],
];

const RARE: [string, string][] = [
  ["At least three empty houses", "Practically everyone"],
  ["Three or more planets in one sign (a stellium)", "68%"],
  ["Four or more planets in one sign", "21%"],
  ["A T-square", "34%"],
  ["A grand trine", "10%"],
  ["A yod", "6.5%"],
  ["A kite", "3.7%"],
  ["All ten planets above, or all below, the horizon", "2.5%"],
  ["A grand cross", "1.9%"],
  ["Sun, Moon and Rising all in the same sign", "0.7%"],
];

const ERR: [string, string, string, string][] = [
  ["4 minutes", "3.5%", "0.3", "1 degree"],
  ["15 minutes", "13%", "1.2", "4 degrees"],
  ["30 minutes", "25.5%", "2.5", "7 degrees"],
  ["1 hour", "50%", "5.0", "15 degrees"],
  ["2 hours", "86%", "9.1", "30 degrees"],
];

const TABLE = "mt-4 overflow-x-auto";

export default function BirthChartContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["read", "Read it in 7 steps"], ["example", "A real example"], ["wheel", "The wheel explained"], ["planets", "The planets"], ["signs", "The signs"], ["houses", "The 12 houses"], ["empty", "Empty houses"], ["aspects", "The lines: aspects"], ["rare", "How rare is my chart?"], ["system", "Placidus or Whole Sign?"], ["time", "How exact must the time be?"], ["no-time", "No birth time"], ["find-time", "Find your birth time"], ["different", "Why sites disagree"], ["unique", "Is my chart unique?"], ["bad", "Is there a bad chart?"], ["accurate", "Is it accurate?"], ["next", "What to do next"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>Your Western birth chart in one minute</h2>
        <p className={P}>
          A birth chart, or natal chart, is a map of the sky for the minute and place you were born. In Western astrology it has four layers: <strong>planets</strong> (what is acting), <strong>signs</strong> (how it acts), <strong>houses</strong> (where in life it acts) and <strong>aspects</strong> (how the planets work together). The calculator above draws all four in the tropical zodiac and explains each one in plain words.
        </p>
        <p className={P}>We also calculated 20,000 random births to see what a normal chart looks like:</p>
        <ul className={UL}>
          <li>The average chart has <strong>5.7 empty houses</strong>. Yours are not a problem.</li>
          <li><strong>68%</strong> of people have a <Link className={A} href="/guides/stellium-astrology">stellium</Link>, which means three or more planets in one sign. It is common, not rare.</li>
          <li>If your birth time is <strong>15 minutes</strong> wrong, at least one planet changes house in 73% of charts.</li>
          <li>All ten planets stay in the same ten signs for only <strong>42 hours</strong> on average.</li>
        </ul>
      </section>

      <section id="read">
        <h2 className={H2}>How to read your birth chart in 7 steps</h2>
        <p className={P}>Do it in this order and stop when you are tired. Steps 1 to 3 already tell you most of the story.</p>
        <ol className={OL}>
          <li><strong>Start with your Big 3.</strong> The Sun is what drives you, the Moon is what comforts you, and the Rising sign is how you walk into a room. The <Link href="/big-3" className={A}>Big 3 page</Link> explains how they combine.</li>
          <li><strong>Find your chart ruler.</strong> This is the planet that rules your Rising sign. Its house is where life keeps calling you. See the <Link href="/chart-ruler-calculator" className={A}>chart ruler calculator</Link>.</li>
          <li><strong>See where the planets gather.</strong> A house or sign with three or more planets is a loud part of your life.</li>
          <li><strong>Read Mercury, Venus and Mars.</strong> They cover talking, loving and acting, so you will recognise them quickly.</li>
          <li><strong>Place Jupiter and Saturn by house.</strong> Jupiter shows where doors open. Saturn shows where you have to practise.</li>
          <li><strong>Read the three tightest aspects.</strong> Ignore the rest for now. An aspect within one degree says more than five loose ones.</li>
          <li><strong>Look for repeats.</strong> If three different things point to the same subject, take it seriously. If only one does, it is a detail.</li>
        </ol>
        <p className={P}>To put one placement into words, use this sentence: <strong>&quot;My [planet] works in a [sign] way, mostly in the area of [house].&quot;</strong></p>
      </section>

      <section id="example">
        <h2 className={H2}>A real birth chart, read step by step</h2>
        <p className={P}>Here is the method on a chart we calculated for this page: 15 May 1990, 2:30 pm, Chicago, with Placidus houses.</p>
        <ul className={UL}>
          <li><strong>Big 3:</strong> Sun in Taurus, Moon in Aquarius, Virgo Rising. Someone steady who needs emotional space and comes across as careful and helpful.</li>
          <li><strong>Chart ruler:</strong> Virgo is ruled by Mercury, which is retrograde in Taurus in the 8th house. This person thinks slowly and thoroughly, and is drawn to private or difficult subjects.</li>
          <li><strong>Where it gathers:</strong> five of the ten planets are in earth signs, and only one each in fire and air. Practical first, enthusiastic later.</li>
          <li><strong>Venus and Mars:</strong> Venus in Aries falls in love fast. Mars in Pisces acts gently. That is a real contradiction, and contradictions are normal.</li>
          <li><strong>Jupiter and Saturn:</strong> Jupiter in Cancer in the <Link className={A} href="/guides/10th-house-astrology">10th house</Link> suggests a career in looking after people. Saturn in Capricorn in the 5th suggests that play has to be learned.</li>
          <li><strong>Tightest aspects:</strong> Jupiter opposite Uranus (0.4 degrees) wants security and freedom at once. Sun trine Saturn (0.6 degrees) gives staying power.</li>
          <li><strong>The repeat:</strong> earth signs, Virgo Rising and Sun trine Saturn all say <em>reliable</em>. That is the headline. The T-square to Venus in Aries is the surprise underneath.</li>
        </ul>
        <p className={P}>The whole thing fits on a postcard: <em>a dependable carer with a hidden impulsive streak in love, who works best on serious things at their own speed.</em> Try to write yours in one sentence too.</p>
      </section>

      <section id="wheel">
        <h2 className={H2}>The chart wheel explained</h2>
        <ul className={UL}>
          <li><strong>The left point (AC)</strong> is the Ascendant, the eastern horizon. Everything is counted from here.</li>
          <li><strong>The right point (DC)</strong> is the Descendant, for other people.</li>
          <li><strong>Near the top (MC)</strong> is the Midheaven, for career and reputation. Opposite it is the IC, for home.</li>
          <li><strong>Direction:</strong> signs and houses run anticlockwise. The top half is the sky you could have seen, the bottom half was below the ground.</li>
          <li><strong>Numbers</strong> such as 24° 41&apos; give the position inside a sign, from 0 to 29 degrees. A high number is not better or stronger.</li>
          <li><strong>℞</strong> means retrograde. The <Link href="/natal-retrograde-calculator" className={A}>retrograde planets calculator</Link> tells you what each one means.</li>
        </ul>
        <p className={P}>East is on the left because you are looking south, where the planets cross the sky for anyone living in Europe or North America.</p>
      </section>

      <section id="planets">
        <h2 className={H2}>The planets: ten questions about you</h2>
        <p className={P}>The faster a planet moves, the more personal it is. Almost everyone in your school year shares your Neptune and Pluto signs, so read those two by house, not by sign.</p>
        <div className={TABLE}>
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Planet</th><th className={TH}>Symbol</th><th className={TH}>The question it answers</th><th className={TH}>Time in one sign</th></tr></thead>
            <tbody>{PLANETS.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Your chart also shows four extras: the <Link href="/north-node-calculator" className={A}>North Node</Link> (direction), <Link href="/chiron-calculator" className={A}>Chiron</Link> (an old hurt), <Link href="/lilith-calculator" className={A}>Black Moon Lilith</Link> (what you will not tame) and the <Link href="/part-of-fortune-calculator" className={A}>Part of Fortune</Link> (ease). Leave them until the ten planets make sense.</p>
      </section>

      <section id="signs">
        <h2 className={H2}>The signs: twelve ways of doing something</h2>
        <p className={P}>You do not need to memorise twelve descriptions. Learn two small groups and combine them:</p>
        <ul className={UL}>
          <li><strong>Element, or what fuels it.</strong> Fire (Aries, Leo, Sagittarius) runs on enthusiasm. Earth (Taurus, Virgo, Capricorn) on results. Air (Gemini, Libra, Aquarius) on ideas. Water (Cancer, Scorpio, Pisces) on feeling.</li>
          <li><strong>Mode, or what it does.</strong> Cardinal signs (Aries, Cancer, Libra, Capricorn) start. Fixed signs (Taurus, Leo, Scorpio, Aquarius) hold on. Mutable signs (Gemini, Virgo, Sagittarius, Pisces) adjust.</li>
        </ul>
        <p className={P}>So Scorpio is fixed water, a feeling that does not let go. Gemini is mutable air, an idea that keeps changing. The <Link href="/element-balance-calculator" className={A}>element balance calculator</Link> shows your mix.</p>
      </section>

      <section id="houses">
        <h2 className={H2}>The 12 houses: where it happens</h2>
        <div className={TABLE}>
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>House</th><th className={TH}>Area of life</th><th className={TH}>The question</th></tr></thead>
            <tbody>{HOUSES.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Houses 1, 4, 7 and 10 are the strongest, because they begin at the four main points of the wheel. For house rulers and house sizes, use the <Link href="/house-calculator" className={A}>house calculator</Link>.</p>
      </section>

      <section id="empty">
        <h2 className={H2}>What do empty houses mean?</h2>
        <p className={P}>
          Ten planets cannot fill twelve houses, so everyone has empty ones. In our test, 93% of charts had between four and seven. An <Link className={A} href="/guides/7th-house-astrology">empty 7th house</Link> does not mean you will stay single, and an empty 10th does not mean no career.
        </p>
        <p className={P}>
          To read one, look at the sign at the start of the house, find the planet that rules that sign and see where it is. If your empty 7th house begins in Leo, look at your Sun. With the Sun in the 11th house, love may begin among friends.
        </p>
      </section>

      <section id="aspects">
        <h2 className={H2}>The lines in the middle: aspects</h2>
        <ul className={UL}>
          <li><strong>Conjunction (0°):</strong> two planets share a desk.</li>
          <li><strong>Sextile (60°):</strong> two colleagues who help if asked.</li>
          <li><strong>Square (90°):</strong> two people who both want the same room at the same time.</li>
          <li><strong>Trine (120°):</strong> old friends who understand each other without talking.</li>
          <li><strong>Opposition (180°):</strong> two ends of a seesaw.</li>
        </ul>
        <p className={P}>
          The orb is the distance from the exact angle. Under one degree is strong, over six is weak. Sometimes three or four aspects make a shape. A <strong>T-square</strong> is pressure that gets things done. A <strong>grand trine</strong> is talent you may take for granted. A <strong>yod</strong> is something you keep having to adjust. The <Link href="/aspect-calculator" className={A}>aspect calculator</Link> lists all of yours.
        </p>
      </section>

      <section id="rare">
        <h2 className={H2}>How rare is my birth chart?</h2>
        <p className={P}>You may have read that your pattern is one in a million. We counted. These are shares of 20,000 random births from 1940 to 2019:</p>
        <div className={TABLE}>
          <table className="w-full min-w-[420px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>What your chart has</th><th className={TH}>How many people have it</th></tr></thead>
            <tbody>{RARE.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Exactly half of people have a day chart, with the Sun above the horizon, and half a night chart. And 56% have no T-square, grand trine or yod at all. A plain chart is the usual kind.</p>
      </section>

      <section id="system">
        <h2 className={H2}>Placidus or Whole Sign houses?</h2>
        <p className={P}>
          Placidus divides the sky by time, so houses have different sizes. It is the usual choice in modern Western astrology and the default here. Whole Sign gives every house one complete sign, starting with your Rising sign. Use the switch above the wheel to compare. Your planets, signs, Rising sign and aspects stay the same. Only the houses move.
        </p>
        <p className={P}>
          Choose Placidus if your birth time is exact. Choose Whole Sign if the time is rounded or if you were born far north, for example in Scandinavia or Scotland, where Placidus houses become very uneven. If a planet falls in two different houses, read both and keep the one you recognise.
        </p>
      </section>

      <section id="time">
        <h2 className={H2}>How exact does my birth time have to be?</h2>
        <p className={P}>We moved the birth time of each chart later and counted what changed, for New York, Los Angeles, London and Berlin:</p>
        <div className={TABLE}>
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>If the time is off by</th><th className={TH}>Rising sign changes</th><th className={TH}>Planets that change house, of 10</th><th className={TH}>Ascendant moves</th></tr></thead>
            <tbody>{ERR.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>So &quot;about three o&apos;clock&quot; is good enough for your planets and usually for your Rising sign, but not for house cusps. Enter 2:45 and 3:15 as well and trust whatever stays the same.</p>
      </section>

      <section id="no-time">
        <h2 className={H2}>Can I make a birth chart without a birth time?</h2>
        <p className={P}>
          Yes. Tick &quot;I don&apos;t know my birth time&quot;. You get every planet by sign and most aspects. You do not get the Rising sign, Midheaven or houses, and you should not trust a site that shows them anyway.
        </p>
        <p className={P}>
          The date alone fixes more than people think. On <strong>49%</strong> of days no planet changes sign at all, and on another 45% only one does. It is nearly always the Moon, which changes on 43% of days. Mercury does on 4%, Venus and the Sun on 3% each, Mars on 2%. The <Link href="/moon-sign" className={A}>Moon sign calculator</Link> shows the exact hour of the change.
        </p>
      </section>

      <section id="find-time">
        <h2 className={H2}>Where to find your birth time</h2>
        <ul className={UL}>
          <li><strong>United States:</strong> ask your state for the long-form certificate. The short form often leaves the time out.</li>
          <li><strong>Scotland:</strong> the time is recorded in every birth entry.</li>
          <li><strong>England, Wales and Ireland:</strong> the time is normally recorded only for twins and other multiple births. Ask the hospital or your family.</li>
          <li><strong>Elsewhere in Europe:</strong> many registers record it, but not every certificate prints it. Ask for a full copy of the entry.</li>
          <li><strong>Anywhere:</strong> look in baby books, hospital bracelets, birth announcements and old messages.</li>
        </ul>
        <p className={P}>Type the time exactly as the clock showed it. The calculator corrects for summer time. If nothing turns up, the <Link href="/rising-sign" className={A}>Rising sign page</Link> shows which signs were possible that day.</p>
      </section>

      <section id="different">
        <h2 className={H2}>Why is my birth chart different on another site?</h2>
        <ol className={OL}>
          <li><strong>The time or place was read differently.</strong> Check for a missing summer time hour, am instead of pm, or another town with the same name.</li>
          <li><strong>The house system is different.</strong> Then only the houses differ.</li>
          <li><strong>The zodiac is different.</strong> We use the tropical zodiac, the Western standard, which starts at the spring equinox. Some traditions start elsewhere, and most planets then move back by almost a sign.</li>
          <li><strong>The site rounded.</strong> A planet at 29° 59&apos; may be shown as 0° of the next sign.</li>
        </ol>
      </section>

      <section id="unique">
        <h2 className={H2}>Is my birth chart unique?</h2>
        <p className={P}>
          Not quite. Someone born in the same minute in the same hospital has the same chart, and twins born a few minutes apart have nearly the same one. At 15 minutes apart, their Rising signs differ in about one case in eight.
        </p>
        <p className={P}>
          Your ten planet signs are shared by even more people. The full set lasts 42 hours on average, and about 360,000 babies are born each day. So roughly <strong>600,000 people</strong> have all ten signs in common with you. The Rising sign and houses make the chart personal, and what you do with it makes it yours.
        </p>
      </section>

      <section id="bad">
        <h2 className={H2}>Is there such a thing as a bad birth chart?</h2>
        <p className={P}>
          No. Squares and Saturn describe effort, not punishment. And a missing sign, a missing element or an empty career house is not a ban on anything. If you have read something in a chart that frightened you, about love, health or how long you will live, put it aside. A birth chart cannot know that, and no responsible astrologer says so.
        </p>
        <p className={P}>A good reading leaves you with more choices than you had before. If it leaves you with fewer, it was a bad reading, not a bad chart.</p>
      </section>

      <section id="accurate">
        <h2 className={H2}>Are birth charts accurate?</h2>
        <p className={P}>
          <strong>The astronomy is.</strong> The positions here come from the Swiss Ephemeris and are correct to a small fraction of a degree. If your birth data is right, the map is right.
        </p>
        <p className={P}>
          <strong>The meaning has not been proven.</strong> In a <a className={A} href="https://www.clearerthinking.org/post/can-astrologers-use-astrological-charts-to-understand-people-s-character-and-lives-our-new-study-pu" rel="noopener" target="_blank">2024 study</a>, 152 people with astrology experience tried to match 12 strangers to their real charts, choosing from five each time. They got 2.5 right on average. Guessing would give 2.4. So use your chart as a set of good questions about yourself. Do not use it to decide on medical treatment, money or whether to leave someone.
        </p>
      </section>

      <section id="next">
        <h2 className={H2}>What to do after your birth chart</h2>
        <ul className={UL}>
          <li><strong>What is happening now?</strong> The <Link href="/transit-calculator" className={A}>transit calculator</Link> compares today&apos;s sky with your chart.</li>
          <li><strong>What about this year?</strong> A <Link href="/solar-return-calculator" className={A}>solar return</Link> is a chart for your birthday.</li>
          <li><strong>Around 29 or 58?</strong> Check your <Link href="/saturn-return-calculator" className={A}>Saturn return</Link>.</li>
          <li><strong>The two of us?</strong> The <Link href="/compatibility-calculator" className={A}>compatibility calculator</Link> puts two charts together.</li>
          <li><strong>Work?</strong> Start with your <Link href="/midheaven-calculator" className={A}>Midheaven</Link>.</li>
        </ul>
        <h3 className={H3}>A small exercise</h3>
        <p className={P}>Print your chart. Mark the three things that sound most like you and one that does not. Ask someone who knows you well to do the same without seeing yours. Where you disagree is usually the most interesting part.</p>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          We drew 20,000 random moments between 1 January 1940 and 31 December 2019 and cast each one in turn for New York, London, Los Angeles or Berlin, with the Swiss Ephemeris, the tropical zodiac and Placidus houses. We used the ten planets from the Sun to Pluto. Orbs were 8 degrees for conjunctions and oppositions, 7 for squares and trines, 4 for sextiles and 2 for the wide angles in a yod. Wider or narrower orbs would change the pattern figures. The 42 hours come from checking every hour from 1940 to 2019, about 701,000 hours, which gave 16,713 different sets. Sign changes by day use UTC days. Real births are not spread evenly over the day, so true shares may differ slightly.
        </p>
      </section>
    </div>
  );
}
