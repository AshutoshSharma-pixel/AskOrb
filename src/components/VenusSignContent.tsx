import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// sign, how you love, what you need, what puts you off, taste and money
const SIGNS: [string, string, string, string, string][] = [
  ["Aries", "Fast, honest and playful. You show interest by making the first move", "A bit of chase and someone with a life of their own", "Mixed signals and endless texting", "Bold and simple. Buys on impulse"],
  ["Taurus", "Slow and loyal. You love through touch, food and turning up", "Calm, comfort and consistency", "Drama and being rushed", "Quality over quantity. Saves, then spends well"],
  ["Gemini", "Through conversation, jokes and curiosity", "A partner who can surprise you with an idea", "Silence and routine", "Mixes styles. Books, gadgets and tickets"],
  ["Cancer", "Tender and protective. You remember every detail", "To feel safe before you open up", "Coldness and jokes about your feelings", "Homely and sentimental. Spends on home and family"],
  ["Leo", "Warm, generous and a little theatrical", "To be chosen openly and admired often", "Being ignored or kept a secret", "Striking. Loves giving impressive gifts"],
  ["Virgo", "By helping. You notice what is wrong and quietly fix it", "Reliability and small thoughtful acts", "Carelessness and big empty promises", "Clean and well made. Reads the reviews first"],
  ["Libra", "Charming and fair. You think in terms of two", "Courtesy, beauty and a real exchange", "Rudeness and one-sided effort", "Elegant. Will pay for good design"],
  ["Scorpio", "All or nothing. Private at first, devoted later", "Trust, depth and total honesty", "Small talk that never ends, and secrets", "Dark, classic, few pieces. Careful with money"],
  ["Sagittarius", "Open and funny. You want a companion for the road", "Freedom, laughter and a shared plan", "Jealousy and control", "Casual and worldly. Spends on experiences"],
  ["Capricorn", "Reserved, then very steady. You show love through effort", "Respect, patience and shared goals", "Flakiness and public scenes", "Timeless. Invests and waits for value"],
  ["Aquarius", "As a friend first. You love people for being different", "Space and a good mind", "Clinginess and fixed roles", "Unusual. Spends on causes and technology"],
  ["Pisces", "Romantic and giving. You sense what others feel", "Kindness, imagination and gentle limits", "Harshness and cynicism", "Soft and dreamy. Generous to a fault"],
];

// Sun sign, then likelihood of Venus two signs before, one before, same, one after, two after
const NAMES = SIGNS.map((s) => s[0]);
const ODDS: number[][] = [[10, 25, 30, 25, 9], [7, 34, 21, 31, 8], [10, 26, 27, 30, 9], [8, 35, 22, 29, 10], [10, 28, 23, 34, 8], [9, 31, 25, 26, 11], [9, 30, 20, 34, 7], [10, 24, 30, 24, 10], [7, 32, 19, 28, 10], [11, 24, 22, 31, 8], [9, 29, 24, 24, 10], [9, 30, 20, 33, 7]];

const LONG: [string, string, string][] = [
  ["Aries", "Early February to early June", "1961, 1969, 1977, 1985, 1993, 2001"],
  ["Gemini", "Early April to early August", "1996, 2004, 2012, 2020"],
  ["Leo", "Early June to early October", "2023"],
  ["Scorpio", "Early September to early January", "1962, 1970, 1978, 1986, 1994, 2002"],
  ["Capricorn", "Early November to early March", "2013, 2021"],
];

const RETRO: [string, string, string][] = [
  ["Aries (back into Pisces from 2009)", "March to early May", "1961, 1969, 1977, 1985, 1993, 2001, 2009, 2017, 2025"],
  ["Gemini (starting in Cancer until 1988)", "Mid May to mid July", "1964, 1972, 1980, 1988, 1996, 2004, 2012, 2020"],
  ["Virgo and Leo (only Leo from 2023)", "Late July to late September", "1967, 1975, 1983, 1991, 1999, 2007, 2015, 2023"],
  ["Scorpio (back into Libra from 2010)", "October to early December", "1962, 1970, 1978, 1986, 1994, 2002, 2010, 2018, 2026"],
  ["Aquarius and Capricorn (only Capricorn from 2013)", "Late December to mid February", "1966, 1974, 1982, 1990, 1998, 2006, 2014, 2022"],
];

const HOUSES: [string, string][] = [
  ["1st", "Charm on first meeting. Looks and manner matter to you"], ["2nd", "Love of comfort, and money through taste or people"], ["3rd", "Flirting with words. Close to siblings or neighbours"],
  ["4th", "A beautiful home. Love grows in private"], ["5th", "Romance, art and play. You enjoy being courted"], ["6th", "Affection through daily help. Attraction at work"],
  ["7th", "Partnership is central. You bring peace to others"], ["8th", "Intense bonds and shared money"], ["9th", "Love with travellers, teachers or people from elsewhere"],
  ["10th", "A pleasing public image. Work in beauty, art or diplomacy"], ["11th", "Friends who become partners. Popular in groups"], ["12th", "Private or secret affection. Deep compassion"],
];

const DATES: [string, string][] = [
  ["2026", "Scorpio from 4 December"],
  ["2027, January to June", "Sagittarius 7 January, Capricorn 3 February, Aquarius 1 March, Pisces 26 March, Aries 20 April, Taurus 14 May, Gemini 8 June"],
  ["2027, July to December", "Cancer 3 July, Leo 27 July, Virgo 20 August, Libra 14 September, Scorpio 8 October, Sagittarius 1 November, Capricorn 25 November, Aquarius 19 December"],
];

export default function VenusSignContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["by-sign", "Venus in the 12 signs"], ["sun-and-venus", "Venus and your Sun sign"], ["stay", "How long Venus stays"], ["time", "Do you need a birth time?"], ["dignity", "Strong and weak signs"], ["compatibility", "Compatibility"],
          ["mars", "Venus and Mars"], ["houses", "Venus by house"], ["retrograde", "Born in retrograde"], ["star", "Morning or evening star"], ["return", "Venus return"], ["dates", "Venus dates 2027"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What your Venus sign means in Western astrology</h2>
        <p className={P}>
          Your Venus sign is the zodiac sign Venus was in when you were born. It describes <strong>how you love, what attracts you and what you enjoy</strong>, including your taste and your habits with money. If your Sun sign is who you are, your Venus sign is what makes you smile. Many people who do not recognise themselves in their Sun sign&apos;s love horoscope recognise themselves in their Venus sign at once.
        </p>
        <p className={P}>We calculated Venus for every day from 1940 to 2019 to see how it really behaves. A few results:</p>
        <ul className={UL}>
          <li>Only <strong>24%</strong> of people have Venus in the same sign as their Sun.</li>
          <li>One birthday can have <strong>three to five different</strong> Venus signs, depending on the year.</li>
          <li>The rarest are Venus in <strong>Sagittarius (7.0%)</strong> and <strong>Pisces (7.1%)</strong>. The most common are <strong>Aries (9.9%)</strong> and <strong>Scorpio (9.8%)</strong>.</li>
          <li>About <strong>1 person in 14</strong> was born while Venus was retrograde.</li>
        </ul>
      </section>

      <section id="by-sign">
        <h2 className={H2}>Venus in the 12 signs: love, needs, turn-offs and taste</h2>
        <p className={P}>Find your sign in the calculator above, then read across. If you have a partner, read theirs too, especially the third and fourth columns.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Venus in</th><th className={TH}>How you love</th><th className={TH}>What you need</th><th className={TH}>What puts you off</th><th className={TH}>Taste and money</th></tr></thead>
            <tbody>{SIGNS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="sun-and-venus">
        <h2 className={H2}>Which Venus signs are possible for your Sun sign?</h2>
        <p className={P}>
          Seen from Earth, Venus never gets further than about 47 degrees from the Sun. So it is always in your Sun sign, or one or two signs to either side. That leaves five options. Most pages stop there, but they are not equally likely. These are the real odds:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[700px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Sun in</th><th className={TH}>Two signs before</th><th className={TH}>One before</th><th className={TH}>Same sign</th><th className={TH}>One after</th><th className={TH}>Two after</th></tr></thead>
            <tbody>{ODDS.map((o, i) => <tr key={NAMES[i]} className="border-t border-white/10"><td className={TD}>{NAMES[i]}</td>{o.map((p, k) => <td key={k} className={TD}>{NAMES[(i + k + 10) % 12]} {p}%</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Overall, 24% share the Sun&apos;s sign, 58% are one sign away and 18% are two away. A neighbouring sign is always a contrast in element. A Taurus Sun with Venus in Gemini, for example, wants security in life but conversation in love. Two signs apart is a friendlier mix, such as earth with water or fire with air.
        </p>
      </section>

      <section id="stay">
        <h2 className={H2}>How long does Venus stay in a sign?</h2>
        <p className={P}>
          Usually <strong>23 to 27 days</strong>. That covers 79% of all visits. The rest are longer or shorter because Venus turns retrograde every 19 months or so, and then it can stay in one sign for <strong>four months</strong>. Everyone born in one of these windows shares the same Venus sign:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Venus in</th><th className={TH}>Window</th><th className={TH}>Years it began</th></tr></thead>
            <tbody>{LONG.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          There is a lovely pattern here. Venus repeats itself almost exactly every eight years. In our data, two people born on the same date eight years apart had the same Venus sign <strong>97%</strong> of the time. Born one year apart, it was only 7%.
        </p>
      </section>

      <section id="time">
        <h2 className={H2}>Do you need your birth time?</h2>
        <p className={P}>
          Almost never for the sign. Venus changes sign on about <strong>one day in 29</strong>. If your birthday is one of those days, the calculator tells you and gives the time of the change, so you only need to know whether you were born before or after it. You do need a time and place for the house, which shows where in life Venus is at work.
        </p>
      </section>

      <section id="dignity">
        <h2 className={H2}>Strong and weak signs for Venus</h2>
        <ul className={UL}>
          <li><strong>At home in Taurus and Libra.</strong> Venus rules both. Taurus is the bodily side of love, Libra the social side.</li>
          <li><strong>Exalted in Pisces.</strong> Affection without calculation.</li>
          <li><strong>In detriment in Aries and Scorpio.</strong> These belong to Mars. Love comes with speed or intensity instead of ease.</li>
          <li><strong>In fall in Virgo.</strong> The critical eye gets in the way of romance, yet it makes skilled artists and very caring partners.</li>
        </ul>
        <p className={P}>
          A &quot;weak&quot; Venus is not a sentence. It means love takes a less obvious route. Aries and Scorpio are also the two most common Venus signs, so nearly one person in five has a Venus in detriment, and they do fall in love.
        </p>
      </section>

      <section id="compatibility">
        <h2 className={H2}>Venus sign compatibility: how to compare two people</h2>
        <ol className={OL}>
          <li><strong>Same element</strong> (fire, earth, air or water): you enjoy the same things without explaining.</li>
          <li><strong>Friendly elements</strong> (fire with air, earth with water): different, but each likes what the other brings.</li>
          <li><strong>Opposite signs:</strong> strong attraction and a lesson in balance. They are always friendly elements too.</li>
          <li><strong>Everything else:</strong> you show love in different ways and need to translate.</li>
        </ol>
        <p className={P}>
          Here is something compatibility lists leave out. Pick two strangers and there is a <strong>one in four</strong> chance that their Venus signs share an element, and a one in two chance that they are at least friendly. So a good match is pleasant and not rare, and a poor one is no reason to walk away. The full <Link href="/compatibility-calculator" className={A}>compatibility calculator</Link> compares both charts, which tells you far more.
        </p>
        <h3 className={H3}>When your Venus signs do not match</h3>
        <p className={P}>
          Ask each other one question: &quot;When did you last feel loved by me?&quot; Venus in Virgo may say, &quot;When you fixed my bike.&quot; Venus in Leo may say, &quot;When you told your friends about me.&quot; Neither would have guessed. That is what a Venus sign is useful for.
        </p>
      </section>

      <section id="mars">
        <h2 className={H2}>Venus and Mars: what you like and how you go after it</h2>
        <p className={P}>
          Venus attracts and Mars pursues. Venus is the person you find lovely, and Mars is what you do about it. Older books read Venus as the ideal woman in a man&apos;s chart and Mars as the ideal man in a woman&apos;s. Most modern astrologers have dropped that rule, because everyone has both planets and uses both.
        </p>
        <p className={P}>
          Between two people, one person&apos;s Venus in the same sign as the other&apos;s Mars is the classic sign of chemistry. In your own chart, 28% of people have the two in the same element, which makes desire and affection work as a team. If yours clash, you may be drawn to one kind of person and happier with another. Find the other half with the <Link href="/mars-sign" className={A}>Mars sign calculator</Link>.
        </p>
      </section>

      <section id="houses">
        <h2 className={H2}>Venus in the houses</h2>
        <p className={P}>The sign is the style, and the house is the place. With a birth time, the calculator shows your Venus house too.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>House</th><th className={TH}>Where love and pleasure show up</th></tr></thead>
            <tbody>{HOUSES.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="retrograde">
        <h2 className={H2}>Were you born with Venus retrograde?</h2>
        <p className={P}>
          About <strong>7.2%</strong> of people were. Astrologers describe them as slower to trust, thoughtful about love and often unusual in taste. The feeling is not weaker. It is processed inside before it shows. Because of the eight-year pattern, it only happens in certain signs and seasons:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Venus retrograde in</th><th className={TH}>Season</th><th className={TH}>Years</th></tr></thead>
            <tbody>{RETRO.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Between 1940 and 2019 it was very rare to be born with retrograde Venus in Taurus, Libra, Sagittarius or Pisces: fewer than 4% of all retrograde births, for the four signs together. In the last row, the year is the one in which the retrograde ended, so a birth in the final days of 1989 belongs to 1990. Check yours with the <Link href="/natal-retrograde-calculator" className={A}>natal retrograde calculator</Link>.
        </p>
      </section>

      <section id="star">
        <h2 className={H2}>Morning star or evening star?</h2>
        <p className={P}>
          Half of us were born with Venus rising before the Sun, and half with Venus setting after it. If your Venus is in an <strong>earlier</strong> sign or degree than your Sun, it was a morning star. Astrologers link that with loving quickly and thinking later. If it is <strong>later</strong> than your Sun, it was an evening star, linked with judging first and committing slowly. It is an old and simple layer that most calculators skip.
        </p>
      </section>

      <section id="return">
        <h2 className={H2}>How often do you have a Venus return?</h2>
        <p className={P}>
          A Venus return is the day Venus comes back to its exact place in your birth chart. It is read as a fresh start in love, taste and money. You will find &quot;once a year&quot;, &quot;every 11 months&quot; and &quot;every 225 days&quot; on different sites. We calculated more than 2,000 of them, and the gap is hardly ever any of those. It is <strong>about 10 months</strong> (40% of the time) or <strong>about 13 months</strong> (almost all the rest), depending on whether a retrograde falls in between. The 225 days are the time Venus takes to go round the Sun, which is not what we see from Earth.
        </p>
      </section>

      <section id="dates">
        <h2 className={H2}>Where is Venus now? Venus sign dates for 2027</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Period</th><th className={TH}>Venus enters (UTC)</th></tr></thead>
            <tbody>{DATES.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Venus is not retrograde at all in 2027, so it moves through every sign smoothly. The live position is on <Link href="/todays-sky" className={A}>today&apos;s sky</Link>.</p>
      </section>

      <section id="myths">
        <h2 className={H2}>Venus sign myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;Your Venus sign is usually your Sun sign.&quot;</strong> For three people in four it is not.</li>
          <li><strong>&quot;Venus is never more than 45 degrees from the Sun.&quot;</strong> The real limit is just over 47 degrees.</li>
          <li><strong>&quot;Venus spends two to three weeks in each sign.&quot;</strong> The normal visit is about 25 days, and the longest are 126.</li>
          <li><strong>&quot;Venus matters more for women.&quot;</strong> There is nothing in the chart to support that. Everyone has a Venus.</li>
          <li><strong>&quot;Each Venus sign has one love language.&quot;</strong> Lists disagree with each other. Treat them as a conversation starter.</li>
        </ul>
        <p className={P}>There is no scientific evidence that Venus shapes love. Use it as a way of putting preferences into words.</p>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Positions come from the Swiss Ephemeris in the tropical zodiac. The percentages use Venus, Mars and the Sun every 12 or 24 hours from 1 January 1940 to 31 December 2019, about 29,000 days, and assume births are spread evenly through the year. Rows in the odds table may add up to slightly more or less than 100 because of rounding and because the Sun spends a little longer in some signs. To see Venus with the rest of your planets, use the free <Link href="/birth-chart" className={A}>birth chart</Link>.
        </p>
      </section>
    </div>
  );
}
