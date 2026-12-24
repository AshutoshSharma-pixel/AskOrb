import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// sign, how you go after things, what makes you angry, how you argue, movement that suits you
const SIGNS: [string, string, string, string, string][] = [
  ["Aries", "At once and head on. You start before the plan is finished", "Waiting", "Loud, short and soon forgotten", "Sprints, boxing, anything with a timer"],
  ["Taurus", "Slowly, and you do not stop. Pressure makes you dig in", "Being pushed or rushed", "Silent for weeks, then a landslide", "Strength training, long walks, gardening"],
  ["Gemini", "By talking, asking and trying three routes at once", "Being bored or not listened to", "With words, fast and sharp", "Tennis, dance classes, variety"],
  ["Cancer", "Sideways. You protect first and attack only when you must", "Threats to family or home", "Withdraws, and brings it up later", "Swimming, home workouts"],
  ["Leo", "With pride and flair. You give more when people watch", "Disrespect and being laughed at", "Dramatic but honest", "Team captain roles, dance, a class with music"],
  ["Virgo", "Step by step, with a list. You improve what exists", "Sloppiness and wasted effort", "Points out every detail", "Pilates, running with a plan, technique work"],
  ["Libra", "With charm and allies. You weigh both sides first", "Unfairness", "Politely, or by not replying", "Partner sports, yoga, dancing"],
  ["Scorpio", "With total focus. You say little and miss nothing", "Betrayal", "Calm on the surface. Remembers everything", "Endurance, martial arts, training alone"],
  ["Sagittarius", "With a big leap and good faith", "Rules without reasons", "Blunt, then laughs about it", "Hiking, climbing, outdoor sports"],
  ["Capricorn", "With a long plan. You can work without applause", "Incompetence and lost time", "Cold and factual", "Steady routines with measurable goals"],
  ["Aquarius", "Your own way, often for a cause", "Being told what to do", "Goes logical and distant", "Cycling, unusual sports, group projects"],
  ["Pisces", "By following a feeling. You move in waves", "Cruelty", "Avoids it, then cries or creates", "Swimming, surfing, slow flowing movement"],
];

// distance from the Sun sign, share of births, share of those born retrograde
const DIST: [string, string, string][] = [
  ["Same sign", "13.9%", "0%"], ["One sign away", "26.8%", "0%"], ["Two signs away", "23.1%", "0%"], ["Three signs away", "16.5%", "0%"],
  ["Four signs away", "10.0%", "9%"], ["Five signs away", "6.7%", "80%"], ["Opposite sign", "3.0%", "100%"],
];

const LONG: [string, string][] = [
  ["Aries", "June 2020 to January 2021"], ["Taurus", "July 2005 to February 2006"], ["Gemini", "August 2022 to March 2023"], ["Cancer", "September 1992 to April 1993"],
  ["Leo", "October 1962 to June 1963, October 2009 to June 2010"], ["Virgo", "November 1964 to June 1965, November 2011 to July 2012"], ["Libra", "December 1981 to August 1982, December 2013 to July 2014"],
  ["Scorpio", "January to August 1984"], ["Sagittarius", "February to September 1969, February to September 2001"], ["Capricorn", "March to October 1986"], ["Aquarius", "May to November 1971"], ["Pisces", "June to December 2003"],
];

const HOUSES: [string, string][] = [
  ["1st", "Energy is visible. People see you as direct"], ["2nd", "You fight for money and security"], ["3rd", "Sharp words, quick mind, busy days"], ["4th", "Drive for home and family. Tension there too"],
  ["5th", "Playful, competitive, bold in romance"], ["6th", "Hard worker. Needs exercise to stay well"], ["7th", "You choose strong partners, and argue with them"], ["8th", "Intense, good in a crisis"],
  ["9th", "You fight for beliefs, study and travel"], ["10th", "Ambition in public. Career comes first"], ["11th", "You lead friends and groups"], ["12th", "Anger is hidden, even from you. Works well alone"],
];

export default function MarsSignContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["by-sign", "Mars in the 12 signs"], ["sun-and-mars", "Mars and your Sun sign"], ["stay", "How long Mars stays"], ["time", "Do you need a birth time?"], ["dignity", "Strong and weak signs"], ["work", "Mars at work"], ["anger", "Using anger well"],
          ["love", "Love and compatibility"], ["houses", "Mars by house"], ["retrograde", "Born in retrograde"], ["return", "Mars return"], ["dates", "Mars dates 2027"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What your Mars sign means in Western astrology</h2>
        <p className={P}>
          Your Mars sign is the zodiac sign Mars was in when you were born. It describes <strong>how you act, what drives you and how you handle anger</strong>. The Sun is the reason you get up, and Mars is how you get out of the door. It also colours desire, competition and the kind of exercise you will actually keep doing.
        </p>
        <p className={P}>Mars is the first planet that is not tied to the Sun, so you cannot guess its sign. We calculated it for every day from 1940 to 2019 and found:</p>
        <ul className={UL}>
          <li>Any birthday can have <strong>any of the twelve</strong> Mars signs, depending on the year.</li>
          <li>The most common are <strong>Leo and Virgo (10.1% each)</strong>. The rarest is <strong>Aquarius (6.7%)</strong>, just ahead of Pisces (6.8%) and Capricorn (6.9%).</li>
          <li>Only <strong>14%</strong> of people have Mars in the same sign as their Sun.</li>
          <li>About <strong>1 person in 11</strong> was born while Mars was retrograde.</li>
        </ul>
      </section>

      <section id="by-sign">
        <h2 className={H2}>Mars in the 12 signs: drive, anger, arguments and movement</h2>
        <p className={P}>Find your sign with the calculator above and read across. The third column is worth knowing about the people you live and work with.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Mars in</th><th className={TH}>How you go after things</th><th className={TH}>What makes you angry</th><th className={TH}>How you argue</th><th className={TH}>Movement that suits you</th></tr></thead>
            <tbody>{SIGNS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="sun-and-mars">
        <h2 className={H2}>Mars and your Sun sign: the odds, and a hidden clue</h2>
        <p className={P}>
          Mars can be in any sign, but the signs near your Sun are far more likely. The distance between the two also tells you something almost no guide mentions: whether Mars was retrograde when you were born.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Mars compared with your Sun sign</th><th className={TH}>Share of people</th><th className={TH}>Of these, born with Mars retrograde</th></tr></thead>
            <tbody>{DIST.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          So if your Mars is in the sign <strong>opposite</strong> your Sun, you were born with Mars retrograde. In 80 years of data there was not one exception. If it is within three signs, it was direct. The reason is simple: Mars only turns back when the Earth passes between it and the Sun, which puts the two on opposite sides of the sky.
        </p>
        <p className={P}>
          When Mars shares an element with the Sun, as it does for 24% of people, wanting and doing feel like one thing. When it does not, you may surprise yourself. A Cancer Sun with Mars in Aries is gentle until someone they love is in trouble.
        </p>
      </section>

      <section id="stay">
        <h2 className={H2}>How long does Mars stay in a sign?</h2>
        <p className={P}>
          Usually about <strong>six and a half weeks</strong>. Four visits in five last between 36 and 52 days. It is a little quicker through Pisces (40 days) and slower through Virgo (51), because its orbit is not a perfect circle. When Mars turns retrograde, it can stay for <strong>almost eight months</strong>. Everyone born in one of these windows has the same Mars sign:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Mars in</th><th className={TH}>Stays of six months or more since 1960</th></tr></thead>
            <tbody>{LONG.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Mars has a memory too, but a long one. Two people born on the same date one year apart practically never share a Mars sign: we found no case in 80 years. At 32 years apart, 82% do, and at 79 years apart, 94%. You may share your Mars with a grandparent&apos;s generation.
        </p>
      </section>

      <section id="time">
        <h2 className={H2}>Do you need your birth time?</h2>
        <p className={P}>
          Hardly ever for the sign. Mars changes sign on only <strong>one day in 53</strong>. If your birthday is one of them, the calculator shows the time of the change. A birth time and place are needed for the house, which shows the area of life where you push hardest.
        </p>
      </section>

      <section id="dignity">
        <h2 className={H2}>The strongest and weakest signs for Mars</h2>
        <ul className={UL}>
          <li><strong>At home in Aries and Scorpio.</strong> Mars rules both. Aries wins by speed, Scorpio by patience and nerve.</li>
          <li><strong>Exalted in Capricorn.</strong> Energy with a plan. Often called the most effective Mars.</li>
          <li><strong>In detriment in Taurus and Libra.</strong> These belong to Venus. Taurus prefers peace and Libra prefers agreement, so action starts late.</li>
          <li><strong>In fall in Cancer.</strong> Feelings get in first. Direct attack is hard, and defending others is easy.</li>
        </ul>
        <p className={P}>
          These labels describe comfort, not success. A Mars in Taurus that takes a year to begin may still be there ten years later, when faster people have given up.
        </p>
      </section>

      <section id="work">
        <h2 className={H2}>Your Mars sign at work: what keeps you going</h2>
        <ul className={UL}>
          <li><strong>Fire (Aries, Leo, Sagittarius):</strong> you need a challenge and a visible result. Give yourself short deadlines, and ask someone else to check the details.</li>
          <li><strong>Earth (Taurus, Virgo, Capricorn):</strong> you need a clear method and a reason that lasts. You are the one who finishes. Watch for saying yes to too much.</li>
          <li><strong>Air (Gemini, Libra, Aquarius):</strong> you need people and ideas. Talking about a task gets you moving, so work with a partner.</li>
          <li><strong>Water (Cancer, Scorpio, Pisces):</strong> you need to care. When the work means something, you outlast everyone. When it does not, no reward will do.</li>
        </ul>
        <p className={P}>
          If you keep running out of steam, look here before you blame your willpower. An air Mars alone in a quiet room and a fire Mars in a two-year project are both working against themselves.
        </p>
      </section>

      <section id="anger">
        <h2 className={H2}>How to use anger well, by Mars sign</h2>
        <p className={P}>Anger is information. It says that a limit has been crossed. The four elements need different ways to let it move:</p>
        <ul className={UL}>
          <li><strong>Fire:</strong> move your body first and speak second. Ten minutes is usually enough.</li>
          <li><strong>Earth:</strong> say it while it is small. Your anger is slow, so others do not see it coming.</li>
          <li><strong>Air:</strong> write it down, then find the one sentence that matters.</li>
          <li><strong>Water:</strong> name the hurt underneath. &quot;That hurt me&quot; works better than a week of silence.</li>
        </ul>
        <p className={P}>If anger regularly frightens you or the people around you, astrology is not the right tool. A doctor or counsellor can help.</p>
      </section>

      <section id="love">
        <h2 className={H2}>Mars in love: chemistry and compatibility</h2>
        <p className={P}>
          Mars shows how you pursue someone and what wakes up your interest. Older books gave Mars to men and Venus to women. Everyone has both, so look at both. This is what astrologers compare between two people:
        </p>
        <ol className={OL}>
          <li><strong>Your Mars and their Venus.</strong> The same sign is the classic mark of attraction. For any two people, there is a 16% chance that it happens in at least one direction.</li>
          <li><strong>Your Mars and their Mars.</strong> The same element means a similar pace. Square signs, three apart, mean sparks and arguments.</li>
          <li><strong>Your Mars and their Sun or Moon.</strong> Exciting, and sometimes too much. You may push where they are tender.</li>
        </ol>
        <p className={P}>
          Find the other half with the <Link href="/venus-sign" className={A}>Venus sign calculator</Link>, or let the <Link href="/compatibility-calculator" className={A}>compatibility calculator</Link> compare every planet in both charts.
        </p>
      </section>

      <section id="houses">
        <h2 className={H2}>Mars in the houses</h2>
        <p className={P}>The sign is how you act. The house is where. With a birth time, the calculator shows your Mars house as well.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>House</th><th className={TH}>Where your drive goes</th></tr></thead>
            <tbody>{HOUSES.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="retrograde">
        <h2 className={H2}>Were you born with Mars retrograde?</h2>
        <p className={P}>
          <strong>9.4%</strong> of people were. Astrologers describe a delay between wanting and acting. You rehearse, doubt and prepare, and then move with surprising force. Many people with this placement are late starters who become very good at one thing. It is most common with Mars in Leo and Virgo, where about one in eight is retrograde, and least common in Capricorn, Aquarius and Pisces, at about one in sixteen. Check yours with the <Link href="/natal-retrograde-calculator" className={A}>natal retrograde calculator</Link>.
        </p>
      </section>

      <section id="return">
        <h2 className={H2}>When is your Mars return?</h2>
        <p className={P}>
          A Mars return is the day Mars comes back to its exact place in your birth chart. It is read as a fresh supply of energy and a good time to begin something hard. Websites give it as every 687 days, every two years or every two and a half years. We calculated more than 3,400 gaps. <strong>88% of them are 23 months</strong>. Nearly all the others are <strong>17 to 18 months</strong>. None was longer than two years. So your return comes a little earlier each time, and now and then half a year early.
        </p>
      </section>

      <section id="dates">
        <h2 className={H2}>Where is Mars now? Mars sign dates for 2027</h2>
        <ul className={UL}>
          <li><strong>Virgo</strong> since 25 November 2026</li>
          <li><strong>Retrograde</strong> from 10 January 2027 at 10° Virgo to 1 April at 20° Leo</li>
          <li><strong>Back into Leo</strong> on 21 February</li>
          <li><strong>Virgo</strong> again on 14 May</li>
          <li><strong>Libra</strong> on 15 July, <strong>Scorpio</strong> on 2 September, <strong>Sagittarius</strong> on 15 October, <strong>Capricorn</strong> on 25 November</li>
        </ul>
        <p className={P}>
          Dates are in UTC. The first months of 2027 are read as a time to review effort: finish, repair and rest before you launch. More on that in the <Link href="/retrograde-calendar" className={A}>retrograde calendar</Link>. The live position is on <Link href="/todays-sky" className={A}>today&apos;s sky</Link>.
        </p>
      </section>

      <section id="myths">
        <h2 className={H2}>Mars sign myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;Mars takes two years to pass through each sign.&quot;</strong> That is about the time for the whole zodiac. One sign takes six or seven weeks.</li>
          <li><strong>&quot;Your Mars sign follows from your birthday.&quot;</strong> Only with the year. The same birthday can have any of the twelve.</li>
          <li><strong>&quot;The Mars return comes every two and a half years.&quot;</strong> It has never taken more than about 23 and a half months in our data.</li>
          <li><strong>&quot;A weak Mars means a weak person.&quot;</strong> It means a different route. Persistence and care are forms of strength.</li>
          <li><strong>&quot;Mars is only about sex and anger.&quot;</strong> It is about all effort, including getting up for work.</li>
        </ul>
        <p className={P}>There is no scientific evidence that Mars shapes behaviour. Use your sign as a starting point for noticing your own habits.</p>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Positions come from the Swiss Ephemeris in the tropical zodiac. The percentages use every day from 1 January 1940 to 31 December 2019 at midnight UTC, 29,220 days, and assume births are spread evenly through the year. Mars returns were followed for up to 16 years after each sampled birth. When a retrograde brought three passes, we counted them as one return and measured from the first. To see Mars with your other planets, open the free <Link href="/birth-chart" className={A}>birth chart</Link>.
        </p>
      </section>
    </div>
  );
}
