import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// sign, what you need to stay, partner who suits you, what feels unfair, the promise that matters
const SIGNS: [string, string, string, string, string][] = [
  ["Aries", "Independence and an equal who says what they think", "Brave, direct, has their own goals", "Being held back or decided for", "I will never make you smaller"],
  ["Taurus", "Reliability, touch and a secure base", "Calm, steady, good with everyday life", "Broken routines and careless spending", "I will still be here"],
  ["Gemini", "A partner who keeps talking to you", "Curious, funny, easy to talk to", "Silence, and being left out of the loop", "I will tell you things first"],
  ["Cancer", "A home, tenderness and family loyalty", "Warm, protective, close to family", "Coldness, or a partner who sides with others", "You come home to me"],
  ["Leo", "Pride in each other, romance that does not stop", "Generous, proud of you, playful", "Being taken for granted", "I will choose you in public"],
  ["Virgo", "Shared work and a partner who does their part", "Thoughtful, capable, notices details", "Carrying the whole list alone", "I will notice what needs doing"],
  ["Libra", "Fairness, courtesy and decisions made together", "Fair, considerate, good in company", "One-sided compromise", "We decide this as two"],
  ["Scorpio", "Total honesty and depth", "Loyal, honest, not afraid of depth", "Secrets, however small", "I will not hide it from you"],
  ["Sagittarius", "Freedom, shared adventure, a common belief", "Open-minded, optimistic, loves to learn", "Jealous rules", "I will grow with you, not around you"],
  ["Capricorn", "Respect, ambition and long-term plans", "Responsible, ambitious, keeps their word", "Promises without follow-through", "I will do what I said"],
  ["Aquarius", "Friendship first, and room for your own life", "Independent, original, a real friend", "Roles you never agreed to", "We make our own rules"],
  ["Pisces", "Compassion and a feeling of being understood without words", "Gentle, imaginative, kind to everyone", "Harshness, and being laughed at for caring", "I will be gentle with you"],
];

// sign, share of births, typical stay in days
const SHARE: [string, string, string][] = [
  ["Aries", "5.7%", "59 days"], ["Taurus", "4.9%", "55 days"], ["Gemini", "5.1%", "53 days"], ["Cancer", "5.4%", "59 days"], ["Leo", "7.7%", "70 days"], ["Virgo", "9.2%", "80 days"],
  ["Libra", "11.1%", "93 days"], ["Scorpio", "13.3%", "100 days"], ["Sagittarius", "12.0%", "97 days"], ["Capricorn", "11.0%", "85 days"], ["Aquarius", "8.4%", "73 days"], ["Pisces", "6.1%", "64 days"],
];

const HOUSES: [string, string][] = [
  ["1st", "Partnership is part of your identity. Guard some time that is only yours"], ["2nd", "Shared money and values make or break it"], ["3rd", "You commit to someone you never run out of words with"], ["4th", "Building a home together matters more than the wedding"],
  ["5th", "Romance, play and perhaps children keep you committed"], ["6th", "Love is in the daily chores, shared fairly"], ["7th", "Juno's natural place. You take vows seriously"], ["8th", "Deep trust, joint finances, no secrets"],
  ["9th", "You need shared beliefs, travel or study"], ["10th", "Your partnership and your public life affect each other"], ["11th", "Friends first. You want a partner and an ally"], ["12th", "Private bonds. Watch the habit of giving in quietly"],
];

const YEARS: [string, string, string][] = [
  ["1960", "Sagittarius", "Capricorn 7 Nov"],
  ["1961", "Capricorn", "Aquarius 25 Jan, Pisces 9 Apr, Aries 23 Jul, Pisces 19 Aug, Aries 28 Dec"],
  ["1962", "Aries", "Taurus 28 Feb, Gemini 22 Apr, Cancer 12 Jun, Leo 6 Aug, Virgo 7 Oct"],
  ["1963", "Virgo", "Libra 2 Aug, Scorpio 29 Oct"],
  ["1964", "Scorpio", "Sagittarius 6 Feb, Scorpio 6 May, Sagittarius 23 Sep, Capricorn 23 Dec"],
  ["1965", "Capricorn", "Aquarius 18 Mar"],
  ["1966", "Aquarius", "Pisces 5 Jan, Aries 7 Mar, Taurus 30 Apr, Gemini 21 Jun, Cancer 13 Aug, Leo 13 Oct"],
  ["1967", "Leo", "Virgo 5 Jul, Libra 21 Sep, Scorpio 15 Dec"],
  ["1968", "Scorpio", "Libra 22 May, Scorpio 23 Jul, Sagittarius 10 Nov"],
  ["1969", "Sagittarius", "Capricorn 8 Feb, Aquarius 20 Dec"],
  ["1970", "Aquarius", "Pisces 27 Feb, Aries 2 May, Taurus 6 Jul"],
  ["1971", "Taurus", "Gemini 18 Feb, Cancer 24 Apr, Leo 24 Jun, Virgo 27 Aug, Libra 8 Nov"],
  ["1972", "Libra", "Scorpio 24 Sep, Sagittarius 22 Dec"],
  ["1973", "Sagittarius", "Capricorn 18 Nov"],
  ["1974", "Capricorn", "Aquarius 5 Feb, Pisces 25 Apr"],
  ["1975", "Pisces", "Aries 17 Jan, Taurus 15 Mar, Gemini 5 May, Cancer 26 Jun, Leo 19 Aug, Virgo 22 Oct"],
  ["1976", "Virgo", "Libra 14 Aug, Scorpio 7 Nov"],
  ["1977", "Scorpio", "Sagittarius 13 Mar, Scorpio 22 Mar, Sagittarius 6 Oct"],
  ["1978", "Sagittarius", "Capricorn 2 Jan, Aquarius 4 Apr, Capricorn 30 Jul, Aquarius 31 Oct"],
  ["1979", "Aquarius", "Pisces 18 Jan, Aries 19 Mar, Taurus 13 May, Gemini 6 Jul, Cancer 31 Aug"],
  ["1980", "Cancer", "Leo 30 Apr, Virgo 18 Jul, Libra 1 Oct, Scorpio 29 Dec"],
  ["1981", "Scorpio", "Libra 19 Apr, Scorpio 14 Aug, Sagittarius 20 Nov"],
  ["1982", "Sagittarius", "Capricorn 23 Feb, Sagittarius 4 Jul, Capricorn 4 Oct"],
  ["1983", "Capricorn", "Aquarius 1 Jan, Pisces 12 Mar, Aries 18 May, Taurus 8 Aug, Aries 25 Oct"],
  ["1984", "Aries", "Taurus 6 Jan, Gemini 15 Mar, Cancer 11 May, Leo 7 Jul, Virgo 8 Sep, Libra 21 Nov"],
  ["1985", "Libra", "Virgo 18 Apr, Libra 18 Jun, Scorpio 5 Oct"],
  ["1986", "Scorpio", "Sagittarius 3 Jan, Capricorn 30 Nov"],
  ["1987", "Capricorn", "Aquarius 17 Feb, Pisces 19 May, Aquarius 24 Aug, Pisces 26 Nov"],
  ["1988", "Pisces", "Aries 4 Feb, Taurus 29 Mar, Gemini 19 May, Cancer 9 Jul, Leo 1 Sep, Virgo 8 Nov"],
  ["1989", "Virgo", "Leo 2 Mar, Virgo 20 May, Libra 25 Aug, Scorpio 17 Nov"],
  ["1990", "Scorpio", "Sagittarius 18 Oct"],
  ["1991", "Sagittarius", "Capricorn 13 Jan, Aquarius 4 May, Capricorn 15 Jun, Aquarius 20 Nov"],
  ["1992", "Aquarius", "Pisces 31 Jan, Aries 31 Mar, Taurus 26 May, Gemini 21 Jul, Cancer 22 Sep"],
  ["1993", "Cancer", "Leo 20 May, Virgo 30 Jul, Libra 11 Oct"],
  ["1994", "Libra", "Scorpio 17 Jan, Libra 21 Mar, Scorpio 28 Aug, Sagittarius 30 Nov"],
  ["1995", "Sagittarius", "Capricorn 12 Mar, Sagittarius 4 Jun, Capricorn 21 Oct"],
  ["1996", "Capricorn", "Aquarius 12 Jan, Pisces 23 Mar, Aries 6 Jun"],
  ["1997", "Aries", "Taurus 5 Feb, Gemini 3 Apr, Cancer 26 May, Leo 21 Jul, Virgo 20 Sep, Libra 9 Dec"],
  ["1998", "Libra", "Virgo 13 Mar, Libra 12 Jul, Scorpio 15 Oct"],
  ["1999", "Scorpio", "Sagittarius 15 Jan, Scorpio 14 Jun, Sagittarius 31 Aug, Capricorn 10 Dec"],
  ["2000", "Capricorn", "Aquarius 1 Mar, Pisces 17 Dec"],
  ["2001", "Pisces", "Aries 18 Feb, Taurus 13 Apr, Gemini 3 Jun, Cancer 24 Jul, Leo 18 Sep, Virgo 22 Dec, Leo 29 Dec"],
  ["2002", "Leo", "Virgo 13 Jun, Libra 5 Sep, Scorpio 27 Nov"],
  ["2003", "Scorpio", "Sagittarius 27 Oct"],
  ["2004", "Sagittarius", "Capricorn 23 Jan, Aquarius 3 Dec"],
  ["2005", "Aquarius", "Pisces 11 Feb, Aries 14 Apr, Taurus 12 Jun, Gemini 12 Aug"],
  ["2006", "Gemini", "Cancer 28 Mar, Leo 5 Jun, Virgo 11 Aug, Libra 22 Oct"],
  ["2007", "Libra", "Scorpio 9 Sep, Sagittarius 8 Dec"],
  ["2008", "Sagittarius", "Capricorn 2 Nov"],
  ["2009", "Capricorn", "Aquarius 21 Jan, Pisces 4 Apr, Aries 3 Jul, Pisces 14 Sep, Aries 19 Dec"],
  ["2010", "Aries", "Taurus 23 Feb, Gemini 17 Apr, Cancer 8 Jun, Leo 2 Aug, Virgo 3 Oct"],
  ["2011", "Virgo", "Libra 27 Jul, Scorpio 25 Oct"],
  ["2012", "Scorpio", "Sagittarius 29 Jan, Scorpio 17 May, Sagittarius 16 Sep, Capricorn 19 Dec"],
];

export default function JunoSignContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["by-sign", "Juno in the 12 signs"], ["spouse", "Your future spouse?"], ["venus", "Juno or Venus?"], ["myth", "The myth"], ["stay", "Common and rare signs"], ["table", "Juno signs by year"], ["houses", "Juno by house"], ["aspects", "Juno aspects"], ["synastry", "Juno in synastry"], ["compatibility", "Compatibility"], ["retrograde", "Juno retrograde"], ["jealousy", "Jealousy"], ["return", "Juno return"], ["now", "Where is Juno now?"], ["talk", "Talk about it"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What your Juno sign means in Western astrology</h2>
        <p className={P}>
          Your Juno sign is the zodiac sign the asteroid Juno was in when you were born. Juno is known as the marriage asteroid. It describes <strong>what you need in order to stay committed, and what feels unfair to you in a partnership</strong>. Venus is about falling in love. Juno is about the years that follow.
        </p>
        <p className={P}>We calculated Juno for every day from 1940 to 2019. This is what stood out:</p>
        <ul className={UL}>
          <li>Juno signs are very uneven. <strong>Scorpio (13.3%)</strong> is almost three times as common as <strong>Taurus (4.9%)</strong>.</li>
          <li>A typical stay in a sign is <strong>79 days</strong>, but some last eleven months.</li>
          <li>If you believe your partner&apos;s Sun sign should match your Juno sign, you should know that <strong>1 random person in 12</strong> passes that test.</li>
          <li><strong>21%</strong> of people are born with Juno retrograde.</li>
        </ul>
      </section>

      <section id="by-sign">
        <h2 className={H2}>Juno in the 12 signs: what makes you stay</h2>
        <p className={P}>Use the calculator above, then find your row. The third column describes qualities, not a zodiac sign to look for. The last column is the promise that tends to mean most to that Juno sign. Not everyone gets married, and Juno applies to any bond you have agreed to keep.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[920px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Juno in</th><th className={TH}>What you need to stay</th><th className={TH}>A partner who suits you</th><th className={TH}>What feels unfair</th><th className={TH}>The promise that matters</th></tr></thead>
            <tbody>{SIGNS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="spouse">
        <h2 className={H2}>Does your Juno sign show your future spouse?</h2>
        <p className={P}>
          This is the most popular claim about Juno: find your Juno sign, and your soulmate will have it as their Sun sign. It is easy to test. We paired 20,000 people at random. In <strong>8.2%</strong> of pairs, one person&apos;s Sun was in the other&apos;s Juno sign. That is one in twelve, which is pure chance. In a school year of 120 people, about ten would fit.
        </p>
        <p className={P}>
          Juno gives you something more useful than a name badge. It describes <strong>you</strong>: which agreement you can live with, and where resentment starts. Two people with difficult Juno signs who can say this out loud are better off than two people with a perfect match who cannot.
        </p>
      </section>

      <section id="venus">
        <h2 className={H2}>Juno or Venus: what is the difference?</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}></th><th className={TH}>Venus</th><th className={TH}>Juno</th></tr></thead>
            <tbody>
              <tr className="border-t border-white/10 align-top"><td className={TD}>Question</td><td className={TD}>Who do I like?</td><td className={TD}>What do we owe each other?</td></tr>
              <tr className="border-t border-white/10 align-top"><td className={TD}>Loudest at</td><td className={TD}>The first dates</td><td className={TD}>Moving in, marriage, money, a crisis</td></tr>
              <tr className="border-t border-white/10 align-top"><td className={TD}>When unhappy</td><td className={TD}>Loses interest</td><td className={TD}>Keeps score</td></tr>
              <tr className="border-t border-white/10 align-top"><td className={TD}>Weight in the chart</td><td className={TD}>A main planet</td><td className={TD}>A finer detail</td></tr>
            </tbody>
          </table>
        </div>
        <p className={P}>
          Only <strong>11%</strong> of people have both in the same sign. For the other 89%, the kind of person who attracts you and the kind of partnership that suits you are described by two different signs. Find your <Link href="/venus-sign" className={A}>Venus sign</Link> and compare. If you keep falling for people you cannot build anything with, that gap is a good place to start. The sign on your 7th house, opposite your <Link href="/rising-sign" className={A}>Rising sign</Link>, adds a third view: the kind of person you meet as a partner.
        </p>
      </section>

      <section id="myth">
        <h2 className={H2}>The myth behind Juno</h2>
        <p className={P}>
          Juno was queen of the Roman gods and protector of marriage. The Greeks called her Hera. Her husband Jupiter was unfaithful again and again, and she answered with rage, usually at the wrong person. The month of June is generally thought to be named after her, and it is still a favourite month for weddings. The Roman mint stood beside her temple as Juno Moneta, which is where our word money comes from.
        </p>
        <p className={P}>
          The story gives the asteroid both of its sides. One is loyalty, dignity and the wish for an equal. The other is jealousy, score-keeping and staying because of the title. Astrologers do not read Juno as a duty to endure. If a relationship frightens or harms you, no placement is a reason to stay in it.
        </p>
        <p className={P}>
          In the sky, Juno is a rocky asteroid about 250 km across, between Mars and Jupiter. Karl Ludwig Harding discovered it on 1 September 1804. It was the third asteroid found, though not the third largest, as is sometimes claimed. It is in fact the smallest of the four main asteroids in astrology. Astrologers have used it widely only since the 1970s and 1980s, so you will not find it in older textbooks.
        </p>
      </section>

      <section id="stay">
        <h2 className={H2}>The most common and rarest Juno signs</h2>
        <p className={P}>
          Juno goes round the Sun in 4.4 years on a stretched orbit. It is slow on one side and fast on the other, and seen from Earth the slow side falls around Scorpio. That is why so many more people have Juno there:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Juno in</th><th className={TH}>Share of births</th><th className={TH}>Typical stay</th></tr></thead>
            <tbody>{SHARE.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Overall, 65% of visits last 90 days or less. One in eight lasts more than 200 days, because Juno turns retrograde and stays put. Everyone born between 27 November 2002 and 27 October 2003 has Juno in Scorpio. People born exactly one, two or three years apart never share a Juno sign. After 13 years the same sign returns on the same date 77% of the time, and after 48 years 93%.
        </p>
      </section>

      <section id="table">
        <h2 className={H2}>Juno sign table: 1960 to 2012</h2>
        <p className={P}>Take the sign on 1 January and follow the changes to your birthday. Dates are in UTC. If you were born on or beside one of them, let the calculator decide. When a sign comes up twice in one year, Juno moved back into it while retrograde.</p>
        <div className="mt-4 max-h-[480px] overflow-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Year</th><th className={TH}>On 1 January</th><th className={TH}>Then moves to</th></tr></thead>
            <tbody>{YEARS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="houses">
        <h2 className={H2}>Juno in the houses</h2>
        <p className={P}>The sign says what you need from a partnership. The house says which part of life it plays out in. Some sites use the house to predict where you will meet your spouse. We read it as the area where commitment is tested.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>House</th><th className={TH}>Where commitment plays out</th></tr></thead>
            <tbody>{HOUSES.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>To spot Juno in a chart drawing, look for its symbol ⚵, a star on top of a cross. You need your birth time for the house. For your planets and all twelve houses, use the <Link href="/birth-chart" className={A}>birth chart calculator</Link>.</p>
      </section>

      <section id="aspects">
        <h2 className={H2}>Juno aspects in the birth chart</h2>
        <ul className={UL}>
          <li><strong>Juno and Sun:</strong> partnership is central to who you are.</li>
          <li><strong>Juno and Moon:</strong> you want emotional safety above all, and you notice every shift in it.</li>
          <li><strong>Juno and Mercury:</strong> you need to talk everything through. Silence worries you more than an argument.</li>
          <li><strong>Juno and Venus:</strong> attraction and commitment point the same way.</li>
          <li><strong>Juno and Mars:</strong> passion with friction. You fight for the relationship, and sometimes in it.</li>
          <li><strong>Juno and Jupiter:</strong> the couple from the myth. You want a partner who widens your world, and may promise too much too soon.</li>
          <li><strong>Juno and Saturn:</strong> you commit late or slowly, and you mean it.</li>
          <li><strong>Juno and Uranus:</strong> you need an unusual arrangement and plenty of air.</li>
          <li><strong>Juno and Neptune:</strong> you see the ideal first and the person second. Give it time before you sign anything.</li>
          <li><strong>Juno and Pluto:</strong> all or nothing. Trust is the lifelong subject.</li>
        </ul>
        <p className={P}>Asteroids deserve small orbs. Two degrees is enough, three for the Sun, Moon and Ascendant.</p>
      </section>

      <section id="synastry">
        <h2 className={H2}>Juno in synastry: how special is a Juno contact?</h2>
        <p className={P}>
          In synastry, astrologers look for one person&apos;s Juno on the other&apos;s Sun, Moon, Venus, Ascendant or Descendant. It is read as recognition: this is someone I could build a life with. It is often sold as a soulmate sign, so we counted. Among 20,000 random pairs:
        </p>
        <ul className={UL}>
          <li>Your Juno is within 3 degrees of the other person&apos;s Sun, Moon, Venus or Ascendant in <strong>6.5%</strong> of pairs.</li>
          <li>A contact in at least one direction appears in <strong>12.7%</strong> of pairs, about one in eight.</li>
        </ul>
        <p className={P}>
          So a Juno contact is pleasant but not a miracle. You have one with many people you will never date. It means most when the rest of the comparison is good too. The <Link href="/compatibility-calculator" className={A}>compatibility calculator</Link> checks the main planets, and the <Link href="/composite-chart-calculator" className={A}>composite chart</Link> describes the relationship itself.
        </p>
      </section>

      <section id="compatibility">
        <h2 className={H2}>Juno sign compatibility</h2>
        <p className={P}>When you compare two Juno signs, you compare two ideas of a fair deal.</p>
        <ol className={OL}>
          <li><strong>Same element (one pair in four):</strong> you expect similar things and rarely need to explain them.</li>
          <li><strong>Fire and air:</strong> both want freedom and honesty. Agree on who handles the practical side.</li>
          <li><strong>Earth and water:</strong> security meets tenderness. Watch for dependence.</li>
          <li><strong>Fire and water, or earth and air:</strong> one of you calls it closeness, the other calls it pressure. Spell the agreement out.</li>
          <li><strong>Opposite signs:</strong> you are missing what the other has. Strong, if neither tries to win.</li>
        </ol>
        <p className={P}>
          Be careful with a match if you are almost the same age. People born 30 days apart share a Juno sign <strong>72%</strong> of the time, 60 days apart 46%, and six months apart 25%. A shared sign with a classmate says little. With someone several years older or younger, the match is no longer built in.
        </p>
      </section>

      <section id="retrograde">
        <h2 className={H2}>Born with Juno retrograde</h2>
        <p className={P}>
          One person in five (21%) has it. Astrologers describe someone who thinks hard before committing, questions the usual script of marriage, or learns from an early relationship what they will not accept again. It does not mean you will stay single or get divorced.
        </p>
        <p className={P}>
          You can almost work it out in your head. Juno turns retrograde when it stands opposite the Sun. If your Juno sign is opposite your Sun sign, it is always retrograde. If it is five signs away, it is in 96% of cases, and four signs away in 36%. Closer than three signs, it never is.
        </p>
      </section>

      <section id="jealousy">
        <h2 className={H2}>When Juno turns sour: jealousy and keeping score</h2>
        <p className={P}>
          In the myth, Juno rarely punishes Jupiter. She goes after the other women. That is the pattern to watch for: anger that lands on whoever is safest to blame. In real life it can be the friend who takes up their time, the colleague, the in-laws, or yourself.
        </p>
        <p className={P}>
          Your row in the table above names the likely trigger under &quot;what feels unfair&quot;. When it goes off, try three steps. Name the promise you think was broken. Ask whether your partner ever knew it was a promise. Then say it to them, not to a friend. Many Juno grievances turn out to be agreements that only one person made.
        </p>
      </section>

      <section id="return">
        <h2 className={H2}>When is your Juno return?</h2>
        <p className={P}>
          Juno returns to its birth position about every 4.4 years. From Earth the timing shifts a little: around the ages of <strong>4.3, 8.7, 13, 17.4, 21.8</strong>, and so on through life. Allow a few months either way. About one return in seven brings three passes over the same degree.
        </p>
        <p className={P}>
          For couples it can serve as a review date, about every fourth anniversary. What did we promise? What has changed? What would we agree to today?
        </p>
      </section>

      <section id="now">
        <h2 className={H2}>Where is Juno now? Juno dates for 2026 to 2028</h2>
        <ul className={UL}>
          <li><strong>Until 15 January 2027:</strong> Juno in Aquarius.</li>
          <li><strong>2027:</strong> Pisces from 15 January, Aries 16 March, Taurus 10 May, Gemini 2 July, Cancer 26 August, Leo 7 November.</li>
          <li><strong>2028:</strong> back to Cancer 1 January, Leo 22 April, Virgo 14 July, Libra 27 September, Scorpio 23 December.</li>
          <li><strong>Juno retrograde:</strong> 5 December 2027 to 26 February 2028, from Leo back into Cancer. It is not retrograde for most of 2027.</li>
        </ul>
        <p className={P}>Retrogrades come about every 15 and a half months and last between 10 and 16 weeks.</p>
      </section>

      <section id="talk">
        <h2 className={H2}>Use Juno for a better conversation</h2>
        <p className={P}>Look up both signs, then each answer these four questions before you compare:</p>
        <ol className={OL}>
          <li>What does being loyal mean to you, in one concrete example?</li>
          <li>Which chore, cost or worry do you carry that the other has not noticed?</li>
          <li>When did you last feel like equals?</li>
          <li>What would you like us to promise for the next year only?</li>
        </ol>
        <p className={P}>Single? Answer them about your last relationship. The question you find hardest is usually the one that fits your Juno sign. For how you like to be cared for day to day, see your <Link href="/ceres-sign" className={A}>Ceres sign</Link>. For the part of you that stays yours inside a relationship, see <Link href="/vesta-sign" className={A}>Vesta</Link>.</p>
      </section>

      <section id="myths">
        <h2 className={H2}>Juno myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;Your soulmate&apos;s Sun sign is your Juno sign.&quot;</strong> One random person in 12 fits.</li>
          <li><strong>&quot;Juno spends four to five months in each sign.&quot;</strong> Two visits in three last 90 days or less, and it depends on the sign: 53 days in Gemini, 100 in Scorpio.</li>
          <li><strong>&quot;Juno is the third-largest asteroid.&quot;</strong> It was the third to be discovered. Ceres, Vesta and Pallas are all far larger.</li>
          <li><strong>&quot;All 12 Juno signs are equally likely.&quot;</strong> Juno in Scorpio is 2.7 times as common as Juno in Taurus.</li>
          <li><strong>&quot;No Juno contact, no marriage.&quot;</strong> About seven random pairs in eight have no close contact, and many of them marry happily.</li>
        </ul>
        <p className={P}>There is no scientific evidence that Juno affects relationships. Treat it as a set of good questions about commitment.</p>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Positions come from the Swiss Ephemeris in the tropical zodiac. The percentages use every day from 1 January 1940 to 31 December 2019 at midnight UTC, 29,220 days, and assume births are spread evenly through the year. Typical stays are medians from 276 complete visits. The 20,000 pairs were random birth dates from the same period, with the Ascendant treated as equally likely at any degree.
        </p>
      </section>
    </div>
  );
}
