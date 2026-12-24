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

// sign, when there is too much of it, when there is too little, what brings it back
const SHADOW: [string, string, string, string][] = [
  ["Aries", "You start a fight to feel awake", "You wait for permission", "One small risk a day"],
  ["Taurus", "You hold out long after it stopped mattering", "Comfort wins every time", "Begin with ten minutes, then decide"],
  ["Gemini", "You argue for sport", "Twelve plans, no action", "Finish one thing before you talk about it"],
  ["Cancer", "You punish with silence", "You look after everyone except yourself", "Ask for one thing directly"],
  ["Leo", "You have to win, even at dinner", "You stop trying when nobody watches", "Do one good thing in secret"],
  ["Virgo", "You correct people until they leave", "It is never ready to show", "Set a finish time, not a standard"],
  ["Libra", "You recruit allies instead of speaking up", "You ask five people and do nothing", "Decide small things in one minute"],
  ["Scorpio", "You keep score and plan revenge", "You control yourself so well that nothing moves", "Tell one person what you want"],
  ["Sagittarius", "You preach, promise and vanish", "You dream of leaving and stay on the sofa", "Book it, with a date"],
  ["Capricorn", "You treat people like tasks", "You work hard at someone else's goal", "Write down whose summit it is"],
  ["Aquarius", "You rebel against things you agree with", "You analyse your anger away", "Join one real group, in one real room"],
  ["Pisces", "You suffer in a way everyone can see", "You drift, and call it going with the flow", "Give energy a fixed hour and a place"],
];

// planet, share with any major aspect, conjunction, sextile or trine, square or opposition
const ASPECTS: [string, string, string, string, string][] = [
  ["Sun", "27.4%", "You are what you do. Strong will, short fuse", "Steady energy and natural courage", "You feel challenged easily, and achieve a lot to prove a point"],
  ["Moon", "29.0%", "Feelings turn into action within seconds", "You defend people without drama", "Hurt comes out as anger. Name the hurt first"],
  ["Mercury", "26.7%", "Quick mind, quick tongue", "You say it plainly and then do it", "Words leave the mouth too early"],
  ["Venus", "30.5%", "Warm, magnetic, impatient in love", "Desire and affection pull the same way", "You want one kind of person and like another"],
  ["Jupiter", "30.2%", "Big appetite for life and for risk", "Confidence that is usually justified", "Too much, too fast, too many promises"],
  ["Saturn", "28.1%", "Controlled strength. Built for long work", "Discipline without strain", "Foot on the gas and the brake at once"],
  ["Uranus", "29.0%", "Sudden, brave, allergic to orders", "Inventive under pressure", "Restless and accident-prone when bored. Slow down on the stairs"],
  ["Neptune", "27.8%", "You act for a dream or a cause", "Graceful effort, good for art, dance and healing", "Energy leaks away, or the goal keeps moving"],
  ["Pluto", "27.3%", "Enormous stamina. You do not let go", "You can rebuild after anything", "Power struggles. Ask what winning would cost"],
];

// sign, how you show interest, what keeps it alive
const DESIRE: [string, string, string][] = [
  ["Aries", "You make the first move, and soon", "A little competition"], ["Taurus", "You stay close and take your time", "Touch, food and no hurry"],
  ["Gemini", "You tease, text and ask questions", "Wit and something new"], ["Cancer", "You look after them and wait for a sign", "Trust and tenderness"],
  ["Leo", "You court them openly and generously", "Admiration, both ways"], ["Virgo", "You notice details and offer help", "Being appreciated in private"],
  ["Libra", "You create the right setting and let them come", "Courtesy and a real exchange"], ["Scorpio", "You say little and look a second longer", "Depth and complete honesty"],
  ["Sagittarius", "You make them laugh and suggest a trip", "Freedom and adventure"], ["Capricorn", "You turn up, again and again", "Respect and a shared aim"],
  ["Aquarius", "You become their friend first", "Space and surprise"], ["Pisces", "You drift closer and hope they notice", "Romance and imagination"],
];

const PARTNER: [string, string][] = [
  ["Sun", "They wake you up. Great energy, and rivalry on a bad day"],
  ["Moon", "Your directness can bruise them. Lower the volume, keep the honesty"],
  ["Mercury", "Lively talks that turn into debates"],
  ["Venus", "Attraction. You pursue, they enjoy it"],
  ["Mars", "The same pace and the same way of fighting, so nobody calms things down"],
  ["Jupiter", "You encourage each other, sometimes into trouble"],
  ["Saturn", "They slow you down. Useful for building something, tiring in an argument"],
];

const FAMOUS: [string, string, string, string][] = [
  ["Muhammad Ali", "17 January 1942", "Capricorn", "Taurus"],
  ["Nelson Mandela", "18 July 1918", "Cancer", "Libra"],
  ["Winston Churchill", "30 November 1874", "Sagittarius", "Libra"],
  ["Bruce Lee", "27 November 1940", "Sagittarius", "Scorpio"],
  ["Rosa Parks", "4 February 1913", "Aquarius", "Capricorn"],
  ["Albert Einstein", "14 March 1879", "Pisces", "Capricorn"],
  ["Frida Kahlo", "6 July 1907", "Cancer", "Capricorn, retrograde"],
  ["Martin Luther King Jr.", "15 January 1929", "Capricorn", "Gemini, retrograde"],
  ["Amelia Earhart", "24 July 1897", "Leo", "Virgo"],
  ["Edith Piaf", "19 December 1915", "Sagittarius", "Leo"],
];

const HOUSES: [string, string, string][] = [
  ["1st", "Into yourself. People see you as direct and energetic", "Coming on stronger than you feel"],
  ["2nd", "Into money, skills and security. You like to earn your own", "Impulse buying, and measuring yourself by income"],
  ["3rd", "Into words, learning and busy days", "Winning the point and losing the friend"],
  ["4th", "Into home and family. You defend them, and argue there most", "Old family fights in new rooms"],
  ["5th", "Into play, sport, romance and creative work", "Risk for the thrill of it"],
  ["6th", "Into work and routine. You need exercise to stay well", "Irritation with slower people, and overwork"],
  ["7th", "Into partnership. You choose strong people", "Fighting your own battles through a partner"],
  ["8th", "Into crisis, shared money and deep research", "Control, and secrets kept too long"],
  ["9th", "Into beliefs, study and travel", "Being right at all costs"],
  ["10th", "Into career and public goals", "No energy left for anyone at home"],
  ["11th", "Into groups, friends and causes", "Clashing with your own team"],
  ["12th", "Behind the scenes. You work well alone and for others", "Anger you do not notice until it leaks out"],
];

export default function MarsSignContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["rules", "What Mars rules"], ["by-sign", "Mars in the 12 signs"], ["shadow", "Too much or too little"], ["sun-and-mars", "Mars and your Sun sign"], ["stay", "How long Mars stays"], ["time", "Do you need a birth time?"], ["disagree", "Why calculators disagree"], ["dignity", "Strong and weak signs"], ["work", "Mars at work"], ["anger", "Using anger well"],
          ["love", "Love and compatibility"], ["aspects", "Mars aspects"], ["combust", "Combust and out of bounds"], ["houses", "Mars by house"], ["ruler", "Mars as chart ruler"], ["retrograde", "Born in retrograde"], ["return", "Mars return"], ["dates", "Mars dates 2027"], ["famous", "Famous examples"], ["myths", "Myths checked"], ["method", "Method"]]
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

      <section id="rules">
        <h2 className={H2}>What does Mars rule in astrology?</h2>
        <p className={P}>
          Mars rules <strong>action, courage, anger, competition, desire and physical energy</strong>, along with sharp tools, fire, sport and surgery. It is the planet that separates things: it says no, cuts loose and defends a border. It rules <strong>Aries</strong> and, in the traditional system, <strong>Scorpio</strong>, which modern astrologers share with Pluto. Older books call it the lesser malefic, the smaller of the two difficult planets. Its symbol is ♂, a circle with an arrow. An R or Rx next to it means retrograde.
        </p>
        <p className={P}>Three placements are easy to confuse when you try to explain your own temper:</p>
        <ul className={UL}>
          <li><strong>Sun sign:</strong> what you are trying to become. It gives the goal.</li>
          <li><strong><Link href="/moon-sign" className={A}>Moon sign</Link>:</strong> what you need to feel safe. It explains why something hurt.</li>
          <li><strong>Mars sign:</strong> what you do in the next ten seconds.</li>
        </ul>
        <p className={P}>
          Tradition adds one detail that few pages mention. Mars is said to behave better in a chart of someone <strong>born at night</strong>, when the Sun is below the horizon, and to run hotter in a daytime birth. If your Mars sign sounds milder or rougher than you are, that is one possible reason.
        </p>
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

      <section id="shadow">
        <h2 className={H2}>Too much Mars or too little: signs to look for</h2>
        <p className={P}>
          Most lists only describe Mars when it shouts. A Mars that is never used is just as common. It shows up as tiredness, putting things off, or being furious with people who simply ask for what they want. Find your sign and be honest about which column is yours this year:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Mars in</th><th className={TH}>Too much</th><th className={TH}>Too little</th><th className={TH}>What helps</th></tr></thead>
            <tbody>{SHADOW.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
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

      <section id="disagree">
        <h2 className={H2}>Why do two calculators give you different Mars signs?</h2>
        <ul className={UL}>
          <li><strong>They guessed your birth time.</strong> Mars is slow, so this rarely matters. We tested it: a noon guess gives the wrong sign for about <strong>1 person in 220</strong>, a midnight guess for <strong>1 in 100</strong>.</li>
          <li><strong>The table missed a retrograde.</strong> In 2027 Mars leaves Virgo, spends almost twelve weeks back in Leo and enters Virgo a second time. A list with one date per sign gets those births wrong.</li>
          <li><strong>The dates are in another time zone.</strong> A late evening birth can fall on the next day in a printed list.</li>
          <li><strong>They use another zodiac.</strong> Western astrology uses the tropical zodiac, which starts at the March equinox. Other systems often place Mars one sign earlier.</li>
        </ul>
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
        <h3 className={H3}>How each Mars sign shows interest</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Mars in</th><th className={TH}>How you show interest</th><th className={TH}>What keeps it alive</th></tr></thead>
            <tbody>{DESIRE.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>This is about pace and style only. No planet can tell you what someone likes, and none of them replaces asking.</p>
        <h3 className={H3}>Which of their planets is in your Mars sign?</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Their planet in your Mars sign</th><th className={TH}>What happens</th></tr></thead>
            <tbody>{PARTNER.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Couples who fight often look for the answer in their Mars signs. The contact between one person&apos;s Mars and the other&apos;s Moon explains more. It is behind the oldest argument of all: &quot;It was how you said it.&quot; &quot;I only said it once.&quot;
        </p>
      </section>

      <section id="aspects">
        <h2 className={H2}>Mars aspects in the birth chart</h2>
        <p className={P}>
          Aspects show which other planets have a hand on the wheel. They are the reason why two people with Mars in Aries can be a firefighter and someone who apologises to furniture. The second column shows how many people have any major aspect between Mars and that planet:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Mars with</th><th className={TH}>How common</th><th className={TH}>Together (conjunction)</th><th className={TH}>Easy (sextile, trine)</th><th className={TH}>Tense (square, opposition)</th></tr></thead>
            <tbody>{ASPECTS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          <strong>Do not fear the last column.</strong> Tense aspects are where stamina comes from. An easy trine often stays unused, because nothing pushes it. Older texts attach violence or bad luck to squares and oppositions with Saturn, Uranus and Pluto. About 1 person in 9 has each of these pairs, and no chart can tell you who is violent.
        </p>
        <p className={P}>
          <strong>No aspects at all?</strong> That is an unaspected Mars, and about <strong>1 person in 20 (5.1%)</strong> has it. It is read as an engine without a gearbox: all on or all off, with little warning for others. Nearly one in four people has four or more aspects to Mars. The <Link href="/aspect-calculator" className={A}>aspect calculator</Link> lists yours with the exact orb.
        </p>
      </section>

      <section id="combust">
        <h2 className={H2}>Mars combust, cazimi or out of bounds</h2>
        <ul className={UL}>
          <li><strong>Combust</strong> (within 8.5 degrees of the Sun): about 1 person in 13 (7.7%). Traditionally the Sun outshines Mars. It is read as someone who pushes themselves without noticing the cost.</li>
          <li><strong>Cazimi</strong> (within 17 minutes of arc): about 1 person in 500. The rare exact meeting, read as will and action in perfect agreement.</li>
          <li><strong>Under the beams</strong> (8.5 to 15 degrees): another 6%. Drive that works out of sight.</li>
          <li><strong>Out of bounds</strong> (further north or south than the Sun ever goes): 17.6%, more than 1 person in 6. Read as energy that ignores the usual limits, in sport, work or opinions.</li>
        </ul>
        <p className={P}>
          A <strong>retrograde Mars can never be combust or cazimi</strong>. When it is retrograde it stands on the other side of the sky from the Sun, bright all night. If a reading gives you both, one of them is wrong.
        </p>
      </section>

      <section id="houses">
        <h2 className={H2}>Mars in the houses</h2>
        <p className={P}>The sign is how you act. The house is where. With a birth time, the calculator shows your Mars house as well.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>House</th><th className={TH}>Where your drive goes</th><th className={TH}>Watch for</th></tr></thead>
            <tbody>{HOUSES.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="ruler">
        <h2 className={H2}>Is Mars your chart ruler?</h2>
        <p className={P}>
          If your <Link href="/rising-sign" className={A}>rising sign</Link> is <strong>Aries</strong>, Mars rules your whole chart. With <strong>Scorpio</strong> rising it does so in the traditional system, and modern astrologers read Pluto next to it. Its sign, house and aspects then describe your path through life and not only your temper. If your Sun or Moon is in Aries or Scorpio, Mars answers for that part of you too. The houses with Aries and Scorpio on them show where you like to act without asking. The <Link href="/chart-ruler-calculator" className={A}>chart ruler calculator</Link> works it out in one step.
        </p>
      </section>

      <section id="retrograde">
        <h2 className={H2}>Were you born with Mars retrograde?</h2>
        <p className={P}>
          <strong>9.4%</strong> of people were. Astrologers describe a delay between wanting and acting. You rehearse, doubt and prepare, and then move with surprising force. Many people with this placement are late starters who become very good at one thing. It is most common with Mars in Leo and Virgo, where about one in eight is retrograde, and least common in Capricorn, Aquarius and Pisces, at about one in sixteen. Check yours with the <Link href="/natal-retrograde-calculator" className={A}>natal retrograde calculator</Link>.
        </p>
        <p className={P}>
          <strong>Does it ever turn direct?</strong> In <Link href="/secondary-progressions-calculator" className={A}>secondary progressions</Link>, which count each day after birth as a year of life, yes. Half of these people reach that point by the age of <strong>37</strong>, and one in four by 19. For another quarter it comes after 56. It is read as the time when acting on a wish stops feeling dangerous. It works the other way too: about 1 in 14 of those born with Mars direct see it turn retrograde by progression before 50.
        </p>
        <p className={P}>
          You will also find pages that explain a retrograde Mars as punishment for violence in a past life. Nothing supports that, and nobody should have to carry it. It is a matter of where the Earth was that week.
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
        <h3 className={H3}>How to use the retrograde of January to April 2027</h3>
        <ul className={UL}>
          <li><strong>Good for:</strong> finishing, repairing, changing your training plan, settling an old argument, going back to a project you left.</li>
          <li><strong>Go slowly with:</strong> ultimatums, expensive tools and machines, and anything you decide while furious.</li>
          <li><strong>Most personal if</strong> you have planets between 20° Leo and 10° Virgo, or in the same degrees of Aquarius, Pisces, Taurus, Gemini, Scorpio or Sagittarius.</li>
        </ul>
        <p className={P}>It is a symbol for timing, not a ban. If life needs you to start something in February, start it.</p>
      </section>

      <section id="famous">
        <h2 className={H2}>Famous Mars signs, calculated</h2>
        <p className={P}>We checked these dates ourselves. In each case Mars stayed in the sign all day, so an unknown birth time does not matter.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Name</th><th className={TH}>Born</th><th className={TH}>Sun</th><th className={TH}>Mars</th></tr></thead>
            <tbody>{FAMOUS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Look at the first three. A heavyweight champion, a freedom fighter and a wartime leader all had Mars in detriment, the sign tradition calls weak. Ali tired opponents out in classic Taurus style. Mandela and Churchill fought with words and alliances, as Libra does. A &quot;weak&quot; Mars can win. It wins differently.
        </p>
      </section>

      <section id="myths">
        <h2 className={H2}>Mars sign myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;Mars takes two years to pass through each sign.&quot;</strong> That is about the time for the whole zodiac. One sign takes six or seven weeks.</li>
          <li><strong>&quot;Your Mars sign follows from your birthday.&quot;</strong> Only with the year. The same birthday can have any of the twelve.</li>
          <li><strong>&quot;The Mars return comes every two and a half years.&quot;</strong> It has never taken more than about 23 and a half months in our data.</li>
          <li><strong>&quot;A weak Mars means a weak person.&quot;</strong> It means a different route. Persistence and care are forms of strength.</li>
          <li><strong>&quot;Only 5% of people are born with Mars retrograde.&quot;</strong> It is 9.4%.</li>
          <li><strong>&quot;Mars goes through the whole zodiac every year.&quot;</strong> That is the Sun. Mars needs almost two years.</li>
          <li><strong>&quot;Mars is only about sex and anger.&quot;</strong> It is about all effort, including getting up for work.</li>
        </ul>
        <p className={P}>There is no scientific evidence that Mars shapes behaviour. Use your sign as a starting point for noticing your own habits.</p>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Positions come from the Swiss Ephemeris in the tropical zodiac. The percentages use every day from 1 January 1940 to 31 December 2019 at midnight UTC, 29,220 days, and assume births are spread evenly through the year. Mars returns were followed for up to 16 years after each sampled birth. When a retrograde brought three passes, we counted them as one return and measured from the first. Aspects use orbs of 8 degrees for conjunctions and oppositions, 7 for squares and trines and 4 for sextiles, from Mars to the Sun, Moon and planets. The birth time test compares each hour of the day with noon and midnight. Out of bounds means a declination beyond 23.44 degrees. To see Mars with your other planets, open the free <Link href="/birth-chart" className={A}>birth chart</Link>.
        </p>
      </section>
    </div>
  );
}
