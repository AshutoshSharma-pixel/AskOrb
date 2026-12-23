import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// return number, average age, range, commonly quoted age
const RETURNS: [string, string, string, string][] = [
  ["1st", "18.63", "18.54 to 18.80", "18 or 19"],
  ["2nd", "37.23", "37.11 to 37.38", "36 or 37"],
  ["3rd", "55.82", "55.67 to 55.93", "54 to 56"],
  ["4th", "74.42", "74.27 to 74.50", "72 to 75"],
  ["5th", "93.09", "93.03 to 93.25", "90 to 93"],
];

// reverse nodal return number, average age, range
const REVERSE: [string, string, string][] = [
  ["1st", "9.31", "9.16 to 9.42"],
  ["2nd", "27.89", "27.74 to 27.97"],
  ["3rd", "46.56", "46.50 to 46.70"],
  ["4th", "65.18", "65.06 to 65.33"],
];

// birth window with true North Node in Aquarius
const AQUARIUS: string[] = [
  "29 March 1952 to 9 October 1953",
  "3 November 1970 to 27 April 1972",
  "23 May 1989 to 18 November 1990",
  "19 December 2007 to 21 August 2009",
];

// birth window with true North Node in Capricorn
const CAPRICORN: string[] = [
  "10 October 1953 to 2 April 1955",
  "28 April 1972 to 27 October 1973",
  "19 November 1990 to 1 August 1992",
  "22 August 2009 to 3 March 2011",
];

const HOUSES: [string, string][] = [
  ["1st", "Identity and independence. A nodal return here asks you to act on your own behalf instead of waiting for others."],
  ["2nd", "Values, money and self-worth. Building something of your own, slowly, matters more than borrowed security."],
  ["3rd", "Learning, writing and local life. Speaking up, studying or starting conversations you have avoided."],
  ["4th", "Home and family. Choices about where you live, who you live with, and the roots you want to put down."],
  ["5th", "Creativity, romance and children. Taking a risk on joy, play or self-expression."],
  ["6th", "Work, health and daily routines. Practical habits that support the bigger purpose."],
  ["7th", "Partnership. Commitments, collaboration and learning to meet another person halfway."],
  ["8th", "Intimacy and shared resources. Trust, deep bonds, inheritances and letting go of control."],
  ["9th", "Belief, travel and study. A wider philosophy, a move abroad, a teacher or a new field."],
  ["10th", "Career and public role. Stepping into visible responsibility or changing direction at work."],
  ["11th", "Friends, groups and the future. Finding your people and the cause you want to serve."],
  ["12th", "Rest, spirituality and the inner life. Solitude, retreat and releasing what no longer fits."],
];

export default function NodalReturnContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["ages", "Exact ages"], ["reverse", "Reverse nodal return"], ["true-mean", "True vs mean node"], ["now", "Who has one now"], ["eclipses", "Eclipses"],
          ["cycle", "The nodal cycle"], ["meaning", "What each return means"], ["houses", "By house"], ["working", "Working with it"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>When is my nodal return? The short answer</h2>
        <p className={P}>
          Your nodal return, or North Node return, is when the transiting North Node of the Moon comes back to the exact degree and sign it held when you were born. The nodes take about 18.6 years to travel backwards through the whole zodiac, so nodal returns come at roughly 18 and a half, 37, 56, 74 and 93. Enter your birth date above and this calculator gives the exact dates of every nodal return in your life in the Western tropical zodiac, using the true node.
        </p>
        <p className={P}>
          The lunar nodes are not planets. They are the two points where the Moon&apos;s orbit crosses the path of the Sun, and astrologers read the North Node as the direction of growth and the South Node as what is familiar. A nodal return is read as a checkpoint on that path: a time when life seems to steer you back toward your purpose. We calculated the true node return for 800 random births from 1930 to 2009 to give real numbers instead of rounded ones:
        </p>
        <ul className={UL}>
          <li>The <strong>first nodal return</strong> came at <strong>18.63</strong> on average, and never earlier than 18.54 or later than 18.80.</li>
          <li>Every later return lands within about three months of the same age for everyone: <strong>37.2, 55.8, 74.4 and 93.1</strong>.</li>
          <li>About <strong>96%</strong> of returns are a single exact day. The rest have three or, rarely, five passes, all inside about 33 days.</li>
          <li>The <strong>reverse nodal return</strong>, when the North Node reaches your natal South Node, comes at about <strong>9.3, 27.9, 46.6 and 65.2</strong>.</li>
          <li>People born with the North Node in <strong>Aquarius</strong>, including many born from December 2007 to August 2009, have their nodal return between 28 July 2026 and 26 March 2028.</li>
        </ul>
      </section>

      <section id="ages">
        <h2 className={H2}>Exact nodal return ages</h2>
        <p className={P}>
          Unlike Jupiter or Saturn, the nodes move at an almost steady pace, so the age of each return barely changes from one person to the next. Here are the averages and full ranges from our sample, next to the ages most often quoted online:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Return</th><th className={TH}>Average age</th><th className={TH}>Range in our sample</th><th className={TH}>Often quoted</th></tr></thead>
            <tbody>{RETURNS.map(([n, a, r, q]) => <tr key={n} className="border-t border-white/10"><td className={TD}>{n}</td><td className={TD}>{a}</td><td className={TD}>{r}</td><td className={TD}>{q}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Two things stand out. First, the quoted ages of 18, 36, 54 and 72 drift further from reality with each return, because the true cycle is 18.6 years, not 18. By the fourth return the gap is more than two years. Second, the window is tiny. Everyone&apos;s first return falls in a band only about three months wide, which is why astrologers sometimes say that everyone around 18 and a half is going through it together.
        </p>
        <h3 className={H3}>One, three or five dates</h3>
        <p className={P}>
          The nodes normally move backwards through the zodiac, but the true node wobbles. It speeds up, slows down and occasionally turns direct for a few days. When one of those wobbles falls on your natal degree, the node crosses it more than once. In our sample about 96% of returns had a single exact date, about 3 to 5% had three, and a handful had five. Even then every pass fell within about 33 days, so a nodal return is a short, sharp moment, not a long season. The calculator lists every pass.
        </p>
      </section>

      <section id="reverse">
        <h2 className={H2}>The reverse nodal return (nodal opposition)</h2>
        <p className={P}>
          Halfway between returns, the transiting North Node reaches your natal South Node and the transiting South Node reaches your natal North Node. This is the reverse nodal return, also called the nodal opposition or nodal reversal. It is read as a time when the pull of the past is strongest, and old habits, people or places come back to be weighed against where you are heading.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Reverse return</th><th className={TH}>Average age</th><th className={TH}>Range in our sample</th></tr></thead>
            <tbody>{REVERSE.map(([n, a, r]) => <tr key={n} className="border-t border-white/10"><td className={TD}>{n}</td><td className={TD}>{a}</td><td className={TD}>{r}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Some guides define the reversal by sign, as the whole stretch when the North Node is in your South Node sign. That can last about 18 months. The exact degree version above is a single date or a short cluster, like the return itself. The second reverse return, at about 27.9, arrives just before the first Saturn return, which is one reason the late twenties are read as such a turning point. You can check your Saturn timing with the <Link href="/saturn-return-calculator" className={A}>Saturn return calculator</Link>.
        </p>
      </section>

      <section id="true-mean">
        <h2 className={H2}>True node vs mean node: does it change the date?</h2>
        <p className={P}>
          There are two ways to calculate the nodes. The <strong>mean node</strong> is a smoothed average that moves backwards at a constant speed. The <strong>true node</strong> follows the real, slightly wobbly position, which the Sun&apos;s pull on the Moon&apos;s orbit causes. Most modern Western software uses the true node by default, and so does this calculator. Some popular calculators use the mean node, so their dates can differ from ours.
        </p>
        <p className={P}>We compared the two for every birth in our sample:</p>
        <ul className={UL}>
          <li>At birth the true and mean node differed by <strong>0.95°</strong> on average and by up to <strong>1.95°</strong>.</li>
          <li>They differed by more than one degree in <strong>52.6%</strong> of births.</li>
          <li>They put the North Node in <strong>different signs</strong> in <strong>2.3%</strong> of births, so a small share of people have a different node sign depending on the setting.</li>
          <li>For the second return, the true node date differed from a mean node estimate by between <strong>43 days earlier and 54 days later</strong>.</li>
        </ul>
        <p className={P}>
          So if another site gives a nodal return date about a month or two from ours, the node setting is the usual reason, not an error. If your node is near the edge of a sign, check both and read the themes of each. You can see your natal node sign and degree in the <Link href="/north-node-calculator" className={A}>North Node calculator</Link>.
        </p>
      </section>

      <section id="now">
        <h2 className={H2}>Who has a nodal return in 2026, 2027 and 2028?</h2>
        <p className={P}>
          The true North Node is in Aquarius from 28 July 2026 to 26 March 2028. Anyone born with the North Node in Aquarius has their exact return during that stretch, on the day the node reaches their degree. Late Aquarius degrees come first, because the node moves backwards, and early Aquarius degrees come last. These are the birth windows with the true North Node in Aquarius:
        </p>
        <ul className={UL}>{AQUARIUS.map((w) => <li key={w}>{w}</li>)}</ul>
        <p className={P}>
          That means the first return for the 2007 to 2009 group, the second for 1989 and 1990, the third for 1970 to 1972 and the fourth for 1952 and 1953. Next in line is the North Node in Capricorn, from 27 March 2028 to 23 September 2029, which brings returns for people born in these windows:
        </p>
        <ul className={UL}>{CAPRICORN.map((w) => <li key={w}>{w}</li>)}</ul>
        <p className={P}>
          A quick check shows why the exact degree matters. One calculator we read says someone born in March 2007 has a nodal return in mid 2026. For a birth on 15 March 2007 the true North Node was at about 16° Pisces, not Aquarius, and the exact return came on 15 November 2025. The node only entered Aquarius in December 2007.
        </p>
      </section>

      <section id="eclipses">
        <h2 className={H2}>Nodal returns and eclipses</h2>
        <p className={P}>
          The nodes are where eclipses happen. An eclipse is only possible when the New or Full Moon falls close to the nodal axis, which creates an eclipse season about every six months. So during your nodal return the eclipses fall in the same signs as your natal nodes, and many astrologers read those eclipses as part of the return story.
        </p>
        <p className={P}>
          For the Aquarius and Leo returns of 2026 to 2028, the eclipse seasons include the annular solar eclipse of 17 February 2026, the total solar eclipse of 12 August 2026, the annular solar eclipse of 6 February 2027 and the total solar eclipse of 2 August 2027, along with the lunar eclipses around them. If an eclipse lands within a few degrees of your natal North or South Node, that is read as a stronger version of the same theme. Our <Link href="/eclipse-calendar" className={A}>eclipse calendar</Link> lists the degree of each one.
        </p>
      </section>

      <section id="cycle">
        <h2 className={H2}>The full nodal cycle</h2>
        <p className={P}>
          A nodal return is one point on an 18.6 year loop, and astrologers track the stages in between the way they track the Moon&apos;s phases. Dividing the cycle into quarters gives these approximate ages for the first loop:
        </p>
        <ol className={OL}>
          <li><strong>Birth.</strong> The node sits at your natal degree.</li>
          <li><strong>First square, about 4.7.</strong> The node is 90° from its starting point.</li>
          <li><strong>Reverse return, about 9.3.</strong> The node reaches your natal South Node.</li>
          <li><strong>Second square, about 14.0.</strong> The node is 90° away again, from the other side.</li>
          <li><strong>Nodal return, about 18.6.</strong> The loop closes and starts again.</li>
        </ol>
        <p className={P}>
          The same pattern repeats: squares at about 23.3 and 32.6, a reverse return at 27.9, a return at 37.2, and so on. Squares are usually read as smaller nudges and the return and reverse return as the main turning points. Because the nodes move so evenly, these quarter ages are close for everyone, unlike the squares of Chiron or Saturn.
        </p>
      </section>

      <section id="meaning">
        <h2 className={H2}>What each nodal return means</h2>
        <p className={P}>
          In Western astrology the North Node describes qualities you are growing into and the South Node describes skills and habits you already lean on. At each return the transiting nodes line up with your natal nodes, so the question of where you are heading comes into focus. Astrologers describe it as a time when people, opportunities or endings seem to arrive at the right moment to point you back on course. Each return has a different flavour because of where it falls in a life.
        </p>
        <h3 className={H3}>First nodal return, about 18.6</h3>
        <p className={P}>
          It arrives as most people finish school and choose a first direction: study, work, moving out or a first serious relationship. It is often remembered as the first decision that felt like your own. It falls a few years before the first <Link href="/jupiter-return-calculator" className={A}>Jupiter return</Link> wraps up its second cycle, and well before the Saturn return.
        </p>
        <h3 className={H3}>Second nodal return, about 37.2</h3>
        <p className={P}>
          The most talked about return comes near the end of the thirties, close to the second Saturn square. People often describe a change of career, relocation, the start or end of a long relationship, or a sense that the life built in their twenties no longer fits. It is read as a chance to correct course with much more experience behind you.
        </p>
        <h3 className={H3}>Third nodal return, about 55.8</h3>
        <p className={P}>
          It comes a few years after the <Link href="/chiron-return-calculator" className={A}>Chiron return</Link> and just before the second Saturn return. Themes include what you want to pass on, a later career or vocation, and what the next chapter will be when family or work demands ease.
        </p>
        <h3 className={H3}>Fourth and fifth returns, about 74.4 and 93.1</h3>
        <p className={P}>
          These are read as reviews of a whole life: legacy, wisdom and the meaning you have made. They are quieter in tone but often described as clear, unhurried moments of perspective.
        </p>
      </section>

      <section id="houses">
        <h2 className={H2}>Your nodal return by house</h2>
        <p className={P}>
          With a birth time, the house of your natal North Node shows where the return focuses. The South Node sits in the opposite house and shows the comfort zone you are moving away from. Find your houses with the <Link href="/house-calculator" className={A}>house calculator</Link>, then read the line for your North Node house:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>North Node house</th><th className={TH}>Where the return focuses</th></tr></thead>
            <tbody>{HOUSES.map(([h, t]) => <tr key={h} className="border-t border-white/10"><td className={TD}>{h}</td><td className={TD}>{t}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="working">
        <h2 className={H2}>How to work with your nodal return</h2>
        <ul className={UL}>
          <li><strong>Look back one cycle.</strong> What happened about 18.6 years earlier, or at your previous return? Astrologers find the same themes often come back in a more mature form.</li>
          <li><strong>Notice the timing.</strong> Because the exact date is so short, mark it and watch the weeks on either side, along with any eclipse near your nodes.</li>
          <li><strong>Read your node sign.</strong> The sign of your North Node describes the qualities to lean into, and the opposite sign shows what to rely on less. Our <Link href="/north-node-calculator" className={A}>North Node calculator</Link> explains each.</li>
          <li><strong>Check what else is happening.</strong> A nodal return near a Saturn or Chiron transit carries more weight. The <Link href="/transit-calculator" className={A}>transit calculator</Link> shows what else is active.</li>
          <li><strong>Don&apos;t force it.</strong> Many people notice only a quiet shift in priorities. The return is read as an invitation, not a deadline.</li>
        </ul>
      </section>

      <section id="myths">
        <h2 className={H2}>Nodal return myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;Nodal returns happen at 18, 36, 54 and 72.&quot;</strong> The cycle is 18.6 years, so the real ages are 18.6, 37.2, 55.8 and 74.4. By the fourth return the round numbers are more than two years early.</li>
          <li><strong>&quot;The nodal return lasts 18 months.&quot;</strong> That is how long the node spends in one sign. The exact return is one day for 96% of people, and never more than about a month.</li>
          <li><strong>&quot;Everyone born in the same year has the same return date.&quot;</strong> Close, but not quite. Births a few months apart can have different node signs, and the return date follows the exact degree.</li>
          <li><strong>&quot;Different calculators should agree.&quot;</strong> Only if they use the same node. True and mean node dates can differ by up to about two months.</li>
          <li><strong>&quot;The reverse nodal return comes at 9 and 27.&quot;</strong> Close for the first two. The precise ages are 9.3, 27.9, 46.6 and 65.2, so the later ones drift away from multiples of nine.</li>
          <li><strong>&quot;It is always a dramatic event.&quot;</strong> Some people do describe big changes, but many describe a subtle shift. Astrologers read it as a moment of alignment, not a guaranteed upheaval.</li>
        </ul>
      </section>

      <section id="astronomy">
        <h2 className={H2}>Why the nodes move</h2>
        <p className={P}>
          The Moon&apos;s orbit is tilted about five degrees to the plane of Earth&apos;s orbit. The two crossing points are the nodes: the North Node where the Moon crosses heading north, the South Node exactly opposite. The Sun&apos;s gravity slowly twists the Moon&apos;s orbit, so the crossing points slide backwards around the zodiac, completing one circuit in about 18.6 years. The same pull makes the true node wobble back and forth by up to about a degree and a half, which is why it sometimes appears to stop or move direct briefly.
        </p>
        <p className={P}>
          Eclipses only happen near the nodes, so the 18.6 year cycle also governs when eclipses return to the same part of the sky. The nodes are always exactly opposite each other, which is why your North Node return is also your South Node return.
        </p>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Node positions come from the Swiss Ephemeris true node in the tropical zodiac, through the same return function that powers this calculator: it steps through time and finds every moment the transiting North Node&apos;s longitude equals its natal longitude, grouping nearby passes into one return. We ran it for 800 random birth moments between 1930 and 2009 for return ages and pass counts, and for 300 more for reverse return ages. The true and mean node comparison uses the same 800 births, with the mean node estimated from its constant motion. Sign windows are the dates the true North Node entered and left Aquarius and Capricorn. Square ages are arithmetic quarters of the 18.6 year cycle. Interpretations are traditional and offered for reflection and entertainment.
        </p>
      </section>
    </div>
  );
}
