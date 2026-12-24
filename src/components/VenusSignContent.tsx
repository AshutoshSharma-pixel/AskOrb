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

// sign, where love goes wrong, what helps, what you do well
const SHADOW: [string, string, string, string][] = [
  ["Aries", "You lose interest once the chase is over", "Keep a shared project or challenge going", "Honesty. Nobody has to guess"],
  ["Taurus", "You stay because it is comfortable, and call it love", "Ask once a year if you would choose it again", "Calm, steady presence"],
  ["Gemini", "You talk about feelings instead of having them", "Stay with one hard subject to the end", "Keeping love curious and light"],
  ["Cancer", "You withdraw and hope to be followed", "Say \"I am hurt\" the same day", "Making people feel at home"],
  ["Leo", "You read a quiet partner as a cold one", "Ask for praise plainly, without a test", "Making someone feel chosen"],
  ["Virgo", "Help turns into correction", "Say the kind thing before the useful thing", "Noticing what others miss"],
  ["Libra", "You agree now and resent it later", "Practise a small, friendly no", "Fairness, tact and good company"],
  ["Scorpio", "You test people without telling them", "Ask for reassurance instead of proof", "Loyalty that lasts through trouble"],
  ["Sagittarius", "You leave when it gets heavy", "Take a break, and say when you will be back", "Laughter and generosity"],
  ["Capricorn", "You provide, and forget to say it", "Use the words as well as the deeds", "Keeping promises for years"],
  ["Aquarius", "You call distance a principle", "Tell them you need space before you take it", "Letting people be themselves"],
  ["Pisces", "You love who they could become", "Look at what they did this month", "Forgiveness and tenderness"],
];

// planet, share with any major aspect, conjunction, sextile or trine, square or opposition
const ASPECTS: [string, string, string, string, string][] = [
  ["Moon", "28.9%", "You love with your whole mood. Warm and easily hurt", "Affection feels natural. People relax around you", "What you want and what soothes you differ"],
  ["Mercury", "21.2%", "Charm in words. You flirt by talking", "Tact, taste and an ear for tone (sextile only)", "Impossible at birth"],
  ["Mars", "30.5%", "Magnetic and direct. Love and desire are one thing", "You can ask for what you like without a scene", "Attraction comes with sparks, and sometimes a fight"],
  ["Jupiter", "28.8%", "Generous, sociable, fond of the good life", "Luck through people and goodwill", "Too much of a good thing: spending, promises, dessert"],
  ["Saturn", "28.8%", "Serious about love. Slow to trust, hard to lose", "Loyal, sensible with money, gets better with age", "You feel you must earn affection"],
  ["Uranus", "28.5%", "Sudden attractions and an original style", "Friendship and freedom inside a relationship", "Close, then gone. Routine feels like a trap"],
  ["Neptune", "28.5%", "Romantic, artistic, a dreamer", "Imagination and compassion that others can feel", "Rose-tinted glasses. Check facts and finances"],
  ["Pluto", "28.5%", "All or nothing. Love changes you", "Depth without drama", "Jealousy, or a struggle about who holds power"],
];

const PARTNER: [string, string][] = [
  ["Sun", "You simply like who they are. One of the kindest links between two charts"],
  ["Moon", "Affection that feels like home. Good for living together"],
  ["Mercury", "You enjoy the way they talk, and they feel heard"],
  ["Venus", "The same taste and the same idea of a nice evening. Easy, sometimes a little sleepy"],
  ["Mars", "Physical attraction. They pursue what you find attractive"],
  ["Jupiter", "They spoil you, and you both spend more"],
  ["Saturn", "Commitment and duty. Solid, or a bit cool, depending on the rest"],
];

const FAMOUS: [string, string, string, string][] = [
  ["Princess Diana", "1 July 1961", "Cancer", "Taurus"],
  ["Marilyn Monroe", "1 June 1926", "Gemini", "Aries"],
  ["Audrey Hepburn", "4 May 1929", "Taurus", "Aries, retrograde"],
  ["Frida Kahlo", "6 July 1907", "Cancer", "Gemini"],
  ["Coco Chanel", "19 August 1883", "Leo", "Leo"],
  ["Oscar Wilde", "16 October 1854", "Libra", "Libra"],
  ["Edith Piaf", "19 December 1915", "Sagittarius", "Capricorn"],
  ["Muhammad Ali", "17 January 1942", "Capricorn", "Aquarius, retrograde"],
  ["Vincent van Gogh", "30 March 1853", "Aries", "Pisces"],
  ["Billie Holiday", "7 April 1915", "Aries", "Pisces"],
];

const HOUSES: [string, string, string][] = [
  ["1st", "In your manner. People warm to you quickly, and looks and style matter to you", "Pleasing everyone, and hiding what you think"],
  ["2nd", "In comfort, good things and money earned through taste or people", "Measuring love in gifts, or your worth in things"],
  ["3rd", "In words. Messages, flirting, siblings, neighbours", "Smoothing over what should be said"],
  ["4th", "At home. You want a beautiful, peaceful private life", "Repeating your parents' relationship"],
  ["5th", "In romance, art, play and children. Tradition calls this house the joy of Venus", "Liking the start of love more than the middle"],
  ["6th", "In daily care and at work. You may meet partners there", "Being useful in order to be loved"],
  ["7th", "In partnership itself. You are at your best as one of two", "Choosing a relationship over the right person"],
  ["8th", "In deep bonds, secrets and shared money", "Confusing intensity with love"],
  ["9th", "With travellers, teachers and people from elsewhere", "Thinking that love is better somewhere else"],
  ["10th", "In public. A pleasing image, and work in beauty, art or diplomacy", "A couple that looks better than it feels"],
  ["11th", "Among friends. Partners often start there", "Keeping it so casual that nobody is sure"],
  ["12th", "In private or in secret. Deep compassion, love of solitude and art", "Unavailable people, and giving without being seen"],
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
        {[["quick-answer", "Quick answer"], ["rules", "What Venus rules"], ["by-sign", "Venus in the 12 signs"], ["shadow", "Blind spots and strengths"], ["elements", "Elements"], ["sun-and-venus", "Venus and your Sun sign"], ["stay", "How long Venus stays"], ["time", "Do you need a birth time?"], ["disagree", "Why calculators disagree"], ["dignity", "Strong and weak signs"], ["compatibility", "Compatibility"],
          ["mars", "Venus and Mars"], ["aspects", "Venus aspects"], ["combust", "Venus close to the Sun"], ["houses", "Venus by house"], ["ruler", "Venus as chart ruler"], ["retrograde", "Born in retrograde"], ["star", "Morning or evening star"], ["return", "Venus return"], ["dates", "Venus dates 2027"], ["famous", "Famous examples"], ["myths", "Myths checked"], ["method", "Method"]]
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

      <section id="rules">
        <h2 className={H2}>What does Venus rule in astrology?</h2>
        <p className={P}>
          Venus rules <strong>love, beauty, pleasure, art, friendship and money</strong>. The common thread is value: what you like, what you would pay for, and what you feel you deserve. It rules two signs, <strong>Taurus and Libra</strong>, and traditional astrologers call it the lesser benefic, the smaller of the two lucky planets after Jupiter. Its symbol is ♀, a circle with a cross below. An R or Rx next to it means retrograde.
        </p>
        <p className={P}>Four placements are often mixed up when people talk about love. This is who does what:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Placement</th><th className={TH}>In love, it is</th><th className={TH}>When it matters most</th><th className={TH}>What you need to find it</th></tr></thead>
            <tbody>
              <tr className="border-t border-white/10 align-top"><td className={TD}>Venus sign</td><td className={TD}>What you like and how you show it</td><td className={TD}>Dating, gifts, weekends, taste</td><td className={TD}>Birth date</td></tr>
              <tr className="border-t border-white/10 align-top"><td className={TD}><Link href="/mars-sign" className={A}>Mars sign</Link></td><td className={TD}>What you want and how you go after it</td><td className={TD}>The first move, desire, arguments</td><td className={TD}>Birth date</td></tr>
              <tr className="border-t border-white/10 align-top"><td className={TD}><Link href="/moon-sign" className={A}>Moon sign</Link></td><td className={TD}>What makes you feel safe</td><td className={TD}>Living together, bad days</td><td className={TD}>Date, and often the time</td></tr>
              <tr className="border-t border-white/10 align-top"><td className={TD}>Sun sign</td><td className={TD}>Who you are while you do all that</td><td className={TD}>Plans, pride, respect</td><td className={TD}>Birth date</td></tr>
            </tbody>
          </table>
        </div>
        <p className={P}>A simple rule: Venus starts a relationship and the Moon lives in it. If the dates are lovely and the Tuesdays are hard, compare your Moon signs next.</p>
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

      <section id="shadow">
        <h2 className={H2}>Where each Venus sign goes wrong in love, and what it does well</h2>
        <p className={P}>Every way of loving has a cost. Read your Venus sign, not your Sun sign:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Venus in</th><th className={TH}>Where it goes wrong</th><th className={TH}>What helps</th><th className={TH}>What you do well</th></tr></thead>
            <tbody>{SHADOW.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="elements">
        <h2 className={H2}>Fire, earth, air and water Venus</h2>
        <ul className={UL}>
          <li><strong>Fire (Aries, Leo, Sagittarius)</strong> loves with enthusiasm. It wants to be wanted, out loud, and spends on fun.</li>
          <li><strong>Earth (Taurus, Virgo, Capricorn)</strong> loves with deeds. It trusts time and touch more than declarations, and buys things that last.</li>
          <li><strong>Air (Gemini, Libra, Aquarius)</strong> loves with words and ideas. It needs a friend in a partner, and spends on people and events.</li>
          <li><strong>Water (Cancer, Scorpio, Pisces)</strong> loves with feeling. It senses more than it says, and spends on those it loves.</li>
        </ul>
        <p className={P}>
          The mode adds the pace. <strong>Cardinal</strong> Venus (Aries, Cancer, Libra, Capricorn) starts things. <strong>Fixed</strong> Venus (Taurus, Leo, Scorpio, Aquarius) keeps them. <strong>Mutable</strong> Venus (Gemini, Virgo, Sagittarius, Pisces) adapts to the other person, sometimes too much. Money quarrels in a couple are often two elements at work: one calls it a treat, the other calls it a risk. The <Link href="/element-balance-calculator" className={A}>element calculator</Link> shows the balance of your whole chart.
        </p>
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

      <section id="disagree">
        <h2 className={H2}>Why do two calculators give you different Venus signs?</h2>
        <ul className={UL}>
          <li><strong>They guessed your birth time.</strong> Without a time, many tools use noon or midnight. We tested both against every hour of the day: a noon guess gives the wrong Venus sign for about <strong>1 person in 114</strong>, a midnight guess for about <strong>1 in 57</strong>.</li>
          <li><strong>The table missed a retrograde.</strong> Venus can cross the same border three times in a few months. In 2026 it entered Scorpio in September, went back into Libra in October and entered Scorpio again in December.</li>
          <li><strong>The dates are in another time zone.</strong> A late evening birth can fall on the next day in a printed list.</li>
          <li><strong>They use another zodiac.</strong> Western astrology uses the tropical zodiac, which starts at the March equinox. Other systems can move Venus to the sign before.</li>
        </ul>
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
        <p className={P}>
          With two people, look at which of their planets sits in <strong>your Venus sign</strong>. This is one of the first things an astrologer checks when comparing two charts:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Their planet in your Venus sign</th><th className={TH}>How it feels</th></tr></thead>
            <tbody>{PARTNER.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="aspects">
        <h2 className={H2}>Venus aspects in the birth chart</h2>
        <p className={P}>
          Two people with the same Venus sign can love very differently, and aspects are the usual reason. A planet at a meaningful angle to Venus has a say in every relationship. The second column shows how many people have any major aspect between Venus and that planet:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Venus with</th><th className={TH}>How common</th><th className={TH}>Together (conjunction)</th><th className={TH}>Easy (sextile, trine)</th><th className={TH}>Tense (square, opposition)</th></tr></thead>
            <tbody>{ASPECTS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          <strong>Some aspects do not exist.</strong> Venus stays within about 47 degrees of the Sun, so the conjunction is the only major aspect the two can form. Venus and Mercury can form a conjunction or a sextile and nothing else. We found readings of &quot;Sun trine Venus&quot; and &quot;Venus square Mercury&quot; in a birth chart while researching this page. Nobody has ever been born with either.
        </p>
        <p className={P}>
          <strong>Tense does not mean unlucky.</strong> Venus square or opposite Saturn is often sold as a life without love. About 1 person in 8 has it. It usually describes someone who is careful with their heart and keeps what they build.
        </p>
        <p className={P}>
          <strong>No aspects at all?</strong> That is an unaspected Venus, and about <strong>1 person in 15 (6.7%)</strong> has it. It is read as love that does not mix with the rest of life: pure, sometimes all or nothing, and hard for others to read. At the other end, nearly one in five has four aspects or more. The <Link href="/aspect-calculator" className={A}>aspect calculator</Link> lists yours with the exact orb.
        </p>
      </section>

      <section id="combust">
        <h2 className={H2}>Venus combust, cazimi or out of bounds</h2>
        <ul className={UL}>
          <li><strong>Combust</strong> (within 8.5 degrees of the Sun): about 1 person in 8 (12.6%). Older books say the Sun burns up Venus. In practice it is read as someone whose identity and love life are hard to separate, or who puts their own wishes last. One combust Venus in four is in Taurus, Libra or Pisces, where it is strong anyway.</li>
          <li><strong>Cazimi</strong> (within 17 minutes of arc): about 1 person in 250. The same closeness, but in the heart of the Sun, which tradition reads as a gift.</li>
          <li><strong>Under the beams</strong> (8.5 to 15 degrees): another 10%. A quieter version, with affection that is felt more than shown.</li>
          <li><strong>Out of bounds</strong> (further north or south than the Sun ever goes): 12%. Unusual taste and love outside the usual script.</li>
        </ul>
        <p className={P}>
          Venus is brightest in the sky when it is well away from the Sun, so all of these come from an old question: could you see it that night? None of them stops anyone from being loved.
        </p>
      </section>

      <section id="houses">
        <h2 className={H2}>Venus in the houses</h2>
        <p className={P}>The sign is the style, and the house is the place. With a birth time, the calculator shows your Venus house too.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>House</th><th className={TH}>Where love and pleasure show up</th><th className={TH}>Watch for</th></tr></thead>
            <tbody>{HOUSES.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="ruler">
        <h2 className={H2}>Is Venus your chart ruler?</h2>
        <p className={P}>
          If your <Link href="/rising-sign" className={A}>rising sign</Link> is <strong>Taurus or Libra</strong>, Venus rules your whole chart. Its sign, house and aspects then describe your path and not only your love life, and people tend to notice your charm or your taste first. If your Sun or Moon is in Taurus or Libra, Venus answers for that part of you too. The houses with Taurus and Libra on them show where you look for peace, comfort or a partner. The <Link href="/chart-ruler-calculator" className={A}>chart ruler calculator</Link> works it out in one step.
        </p>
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
        <p className={P}>
          <strong>It does not last for ever.</strong> In <Link href="/secondary-progressions-calculator" className={A}>secondary progressions</Link>, which count each day after birth as a year of life, a retrograde Venus turns direct at some point. For half of these people it happens by the age of <strong>22</strong>, and for all of them by 43. Astrologers read it as the time when love gets simpler. It works the other way too: about 1 in 11 of those born with Venus direct see it turn retrograde by progression before 50.
        </p>
        <p className={P}>
          In the sky, the last Venus retrograde ran from 3 October to 14 November 2026, in Scorpio and Libra. The next is from <strong>10 May to 22 June 2028, in Gemini</strong>. Mark the five retrograde places of any eight years on the zodiac and join them up, and you get an almost perfect five-pointed star. This is the famous rose of Venus.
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

      <section id="famous">
        <h2 className={H2}>Famous Venus signs, calculated</h2>
        <p className={P}>We checked these dates ourselves. In each case Venus stayed in the sign all day, so an unknown birth time does not matter.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Name</th><th className={TH}>Born</th><th className={TH}>Sun</th><th className={TH}>Venus</th></tr></thead>
            <tbody>{FAMOUS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Marilyn Monroe is remembered as soft and dreamy, yet her Venus is in blunt, impatient Aries. Edith Piaf, the great voice of passion, has the most reserved Venus of all. A public image is not a Venus sign, which is a good reason to look at the person and not only at the chart.</p>
      </section>

      <section id="myths">
        <h2 className={H2}>Venus sign myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;Your Venus sign is usually your Sun sign.&quot;</strong> For three people in four it is not.</li>
          <li><strong>&quot;Venus is never more than 45 degrees from the Sun.&quot;</strong> The real limit is just over 47 degrees.</li>
          <li><strong>&quot;Venus spends two to three weeks in each sign.&quot;</strong> The normal visit is about 25 days, and the longest are 126.</li>
          <li><strong>&quot;Your Venus is in your Sun sign, the one before or the one after.&quot;</strong> That leaves out 18% of people, who have it two signs away.</li>
          <li><strong>&quot;Venus square Venus means you are not compatible.&quot;</strong> It means you show love differently. That can be learned.</li>
          <li><strong>&quot;Venus matters more for women.&quot;</strong> There is nothing in the chart to support that. Everyone has a Venus.</li>
          <li><strong>&quot;Each Venus sign has one love language.&quot;</strong> Lists disagree with each other. Treat them as a conversation starter.</li>
        </ul>
        <p className={P}>There is no scientific evidence that Venus shapes love. Use it as a way of putting preferences into words.</p>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Positions come from the Swiss Ephemeris in the tropical zodiac. The percentages use Venus, Mars and the Sun every 12 or 24 hours from 1 January 1940 to 31 December 2019, about 29,000 days, and assume births are spread evenly through the year. Rows in the odds table may add up to slightly more or less than 100 because of rounding and because the Sun spends a little longer in some signs. Aspects use orbs of 8 degrees for conjunctions and oppositions, 7 for squares and trines and 4 for sextiles, from Venus to the Sun, Moon and planets. The birth time test compares each hour of the day with noon and midnight. Out of bounds means a declination beyond 23.44 degrees. To see Venus with the rest of your planets, use the free <Link href="/birth-chart" className={A}>birth chart</Link>.
        </p>
      </section>
    </div>
  );
}
