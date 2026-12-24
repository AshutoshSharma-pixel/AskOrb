import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// sign, how you spot the answer, the problems you like, your blind spot, a move to try
const SIGNS: [string, string, string, string, string][] = [
  ["Aries", "By trying something and watching what happens", "Emergencies and fresh starts", "You solve the first problem and miss the second", "Plan the step after next before you begin"],
  ["Taurus", "By handling it. You trust what you can touch and test", "Money, materials, slow repairs", "You keep a plan because it once worked", "Ask what has changed since you made it"],
  ["Gemini", "By linking two things nobody had put together", "Puzzles, words, information", "Ten ideas, no decision", "Pick one and give it a deadline"],
  ["Cancer", "By sensing the mood and remembering last time", "Family matters, care, keeping people safe", "You protect people from facts they need", "Say the difficult part kindly, and say it early"],
  ["Leo", "By picturing the finished result", "Creative work, leading, presenting", "You choose the impressive answer over the useful one", "Show it to someone who does not need to please you"],
  ["Virgo", "By finding the one part that is broken", "Editing, diagnosis, systems", "You improve it for ever and never finish", "Decide in advance what good enough looks like"],
  ["Libra", "By listening to both sides and finding the balance", "Negotiation, design, disputes", "You weigh until the chance has gone", "State your own view first, then theirs"],
  ["Scorpio", "By looking at what is being avoided", "Research, secrets, crises", "You see a plot where there is only a muddle", "Check your theory with a plain question"],
  ["Sagittarius", "By stepping back to the big picture", "Teaching, law, travel, strategy", "You skip the step that makes it possible", "Name three things that must happen this month"],
  ["Capricorn", "By working backwards from the goal", "Long projects, organisations, budgets", "The structure becomes more important than its purpose", "Ask who the plan is for, and ask them"],
  ["Aquarius", "By redesigning the whole system", "Technology, groups, reform", "Elegant in theory, hard on real people", "Walk one real person through it"],
  ["Pisces", "It arrives as an image or a feeling", "Art, music, healing, anything without rules", "Nobody else can see what you see", "Draw it or write one page about it"],
];

const FAMOUS: [string, string][] = [
  ["Aries", "Albert Einstein"], ["Virgo", "Magnus Carlsen, Serena Williams"], ["Libra", "Ada Lovelace"], ["Scorpio", "Agatha Christie"],
  ["Sagittarius", "Marie Curie, Katherine Johnson, Zaha Hadid"], ["Capricorn", "Hedy Lamarr"], ["Aquarius", "J. R. R. Tolkien, Ruth Bader Ginsburg, Martin Luther King Jr."], ["Pisces", "Bobby Fischer, Gloria Steinem"],
];

const SHARE: [string, string, string][] = [
  ["Aries", "10.1%", "86 days"], ["Taurus", "6.3%", "66 days"], ["Gemini", "4.8%", "55 days"], ["Cancer", "4.5%", "53 days"], ["Leo", "5.3%", "60 days"], ["Virgo", "6.9%", "68 days"],
  ["Libra", "8.2%", "71 days"], ["Scorpio", "8.5%", "76 days"], ["Sagittarius", "9.3%", "81 days"], ["Capricorn", "10.2%", "84 days"], ["Aquarius", "13.1%", "103 days"], ["Pisces", "12.8%", "101 days"],
];

const HOUSES: [string, string][] = [
  ["1st", "People notice your mind first, and may find you hard to surprise"], ["2nd", "Money, skills and materials. You see where value hides"], ["3rd", "Words. You hear the pattern in a conversation"], ["4th", "Family. You know who sets off whom"],
  ["5th", "Games, art, sport and children. Strategy as play"], ["6th", "Work and routines. You redesign the way things are done"], ["7th", "Partnerships and disputes. A natural go-between"], ["8th", "Crises, shared money, what people hide"],
  ["9th", "Study, law, travel, belief. You compare whole systems"], ["10th", "Career. You are known for your judgment"], ["11th", "Groups and causes. You see how people fit together"], ["12th", "Quiet, private insight. Often the adviser nobody sees"],
];

const YEARS: [string, string, string][] = [
  ["1960", "Sagittarius", "Capricorn 21 Jan, Aquarius 11 Dec"],
  ["1961", "Aquarius", "Pisces 11 Mar"],
  ["1962", "Pisces", "Aries 18 Feb, Taurus 4 May, Gemini 9 Jul, Cancer 12 Sep"],
  ["1963", "Cancer", "Leo 7 May, Virgo 12 Jul, Libra 15 Sep, Scorpio 21 Nov"],
  ["1964", "Scorpio", "Sagittarius 9 Feb, Scorpio 11 May, Sagittarius 12 Sep, Capricorn 3 Dec"],
  ["1965", "Capricorn", "Aquarius 20 Feb"],
  ["1966", "Aquarius", "Pisces 29 Jan, Aries 30 Apr"],
  ["1967", "Aries", "Taurus 12 Mar, Gemini 10 May, Cancer 30 Jun, Leo 19 Aug, Virgo 12 Oct, Libra 27 Dec"],
  ["1968", "Libra", "Virgo 19 Feb, Libra 16 Jul, Scorpio 30 Sep, Sagittarius 7 Dec"],
  ["1969", "Sagittarius", "Capricorn 21 Feb, Sagittarius 7 Jul, Capricorn 2 Oct"],
  ["1970", "Capricorn", "Aquarius 6 Jan, Pisces 6 Apr, Aquarius 20 Sep, Pisces 4 Dec"],
  ["1971", "Pisces", "Aries 15 Mar, Taurus 3 Jun, Gemini 2 Sep, Taurus 9 Nov"],
  ["1972", "Taurus", "Gemini 25 Feb, Cancer 24 Apr, Leo 17 Jun, Virgo 13 Aug, Libra 13 Oct, Scorpio 23 Dec"],
  ["1973", "Scorpio", "Libra 20 May, Scorpio 17 Jul, Sagittarius 17 Oct, Capricorn 29 Dec"],
  ["1974", "Capricorn", "Aquarius 21 Mar, Capricorn 30 Jul, Aquarius 14 Nov"],
  ["1975", "Aquarius", "Pisces 20 Feb, Aries 2 Jun, Pisces 11 Sep"],
  ["1976", "Pisces", "Aries 25 Jan, Taurus 9 Apr, Gemini 9 Jun, Cancer 3 Aug, Leo 26 Sep, Virgo 11 Dec"],
  ["1977", "Virgo", "Leo 12 Jan, Virgo 8 Jun, Libra 22 Aug, Scorpio 29 Oct"],
  ["1978", "Scorpio", "Sagittarius 7 Jan, Capricorn 11 Nov"],
  ["1979", "Capricorn", "Aquarius 31 Jan, Pisces 14 May, Aquarius 20 Jul"],
  ["1980", "Aquarius", "Pisces 8 Jan, Aries 8 Apr, Taurus 16 Jul, Aries 9 Oct"],
  ["1981", "Aries", "Taurus 10 Feb, Gemini 12 Apr, Cancer 3 Jun, Leo 23 Jul, Virgo 15 Sep, Libra 17 Nov"],
  ["1982", "Libra", "Scorpio 7 Sep, Sagittarius 18 Nov"],
  ["1983", "Sagittarius", "Capricorn 28 Jan, Aquarius 19 Dec"],
  ["1984", "Aquarius", "Pisces 17 Mar"],
  ["1985", "Pisces", "Aries 24 Feb, Taurus 10 May, Gemini 19 Jul, Cancer 1 Oct, Gemini 24 Dec"],
  ["1986", "Gemini", "Cancer 10 Mar, Leo 19 May, Virgo 21 Jul, Libra 22 Sep, Scorpio 29 Nov"],
  ["1987", "Scorpio", "Sagittarius 4 Mar, Scorpio 10 Apr, Sagittarius 24 Sep, Capricorn 11 Dec"],
  ["1988", "Capricorn", "Aquarius 28 Feb"],
  ["1989", "Aquarius", "Pisces 3 Feb, Aries 7 May, Pisces 28 Oct, Aries 24 Dec"],
  ["1990", "Aries", "Taurus 20 Mar, Gemini 18 May, Cancer 9 Jul, Leo 29 Aug, Virgo 23 Oct"],
  ["1991", "Virgo", "Libra 28 Jul, Scorpio 9 Oct, Sagittarius 16 Dec"],
  ["1992", "Sagittarius", "Capricorn 6 Mar, Sagittarius 11 Jun, Capricorn 16 Oct"],
  ["1993", "Capricorn", "Aquarius 13 Jan, Pisces 14 Apr, Aquarius 1 Sep, Pisces 16 Dec"],
  ["1994", "Pisces", "Aries 22 Mar, Taurus 13 Jun"],
  ["1995", "Taurus", "Gemini 14 Mar, Cancer 7 May, Leo 29 Jun, Virgo 23 Aug, Libra 23 Oct"],
  ["1996", "Libra", "Scorpio 7 Jan, Libra 15 Apr, Scorpio 8 Aug, Sagittarius 27 Oct"],
  ["1997", "Sagittarius", "Capricorn 7 Jan, Aquarius 4 Apr, Capricorn 7 Jul, Aquarius 26 Nov"],
  ["1998", "Aquarius", "Pisces 27 Feb, Aries 20 Jun, Pisces 17 Aug"],
  ["1999", "Pisces", "Aries 4 Feb, Taurus 20 Apr, Gemini 21 Jun, Cancer 18 Aug, Leo 17 Oct"],
  ["2000", "Leo", "Cancer 19 Feb, Leo 26 Mar, Virgo 25 Jun, Libra 2 Sep, Scorpio 8 Nov"],
  ["2001", "Scorpio", "Sagittarius 20 Jan, Scorpio 21 Jun, Sagittarius 17 Aug, Capricorn 21 Nov"],
  ["2002", "Capricorn", "Aquarius 8 Feb"],
  ["2003", "Aquarius", "Pisces 17 Jan, Aries 17 Apr"],
  ["2004", "Aries", "Taurus 25 Feb, Gemini 24 Apr, Cancer 15 Jun, Leo 4 Aug, Virgo 27 Sep, Libra 2 Dec"],
  ["2005", "Libra", "Virgo 1 Apr, Libra 26 Jun, Scorpio 19 Sep, Sagittarius 27 Nov"],
  ["2006", "Sagittarius", "Capricorn 8 Feb, Aquarius 27 Dec"],
  ["2007", "Aquarius", "Pisces 25 Mar"],
  ["2008", "Pisces", "Aries 4 Mar, Taurus 20 May, Gemini 4 Aug"],
  ["2009", "Gemini", "Cancer 6 Apr, Leo 4 Jun, Virgo 2 Aug, Libra 3 Oct, Scorpio 11 Dec"],
  ["2010", "Scorpio", "Sagittarius 7 Oct, Capricorn 20 Dec"],
  ["2011", "Capricorn", "Aquarius 10 Mar, Capricorn 24 Aug, Aquarius 27 Oct"],
  ["2012", "Aquarius", "Pisces 12 Feb, Aries 18 May, Pisces 3 Oct"],
];

export default function PallasSignContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["by-sign", "Pallas in the 12 signs"], ["mercury", "Pallas, Mercury or Mars?"], ["work", "Pallas at work"], ["famous", "Famous Pallas signs"], ["myth", "The myth"], ["share", "Common and rare signs"], ["tilt", "The asteroid off the map"], ["table", "Pallas signs by year"], ["houses", "Pallas by house"], ["aspects", "Pallas aspects"], ["synastry", "Pallas in synastry"], ["father", "Father and approval"], ["shadow", "The shadow side"], ["rules", "Which sign does Pallas rule?"], ["retrograde", "Pallas retrograde"], ["return", "Return and transits"], ["now", "Where is Pallas now?"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What your Pallas sign means in Western astrology</h2>
        <p className={P}>
          Your Pallas sign is the zodiac sign the asteroid Pallas was in when you were born. Pallas, also called Pallas Athena, describes <strong>how you solve problems</strong>: how you spot a pattern, plan a move, settle a dispute or make something well. It is not a measure of how clever you are. It shows the route your mind takes when the easy answer has failed.
        </p>
        <p className={P}>We calculated Pallas for every day from 1940 to 2019, and found:</p>
        <ul className={UL}>
          <li><strong>Aquarius (13.1%)</strong> and Pisces (12.8%) are the most common Pallas signs. <strong>Cancer (4.5%)</strong> and Gemini (4.8%) are the rarest.</li>
          <li>A typical stay in a sign is <strong>79 days</strong>. The longest was 345, just under a year.</li>
          <li>Only <strong>11%</strong> of people have Pallas and Mercury in the same sign, so most of us think one way and strategise another.</li>
          <li>Pallas spends <strong>82% of its time outside the zodiac belt</strong>, further out than any planet or any of the other main asteroids.</li>
        </ul>
      </section>

      <section id="by-sign">
        <h2 className={H2}>Pallas in the 12 signs: how you solve problems</h2>
        <p className={P}>Find your sign with the calculator above. The last column is a small habit that covers the blind spot.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[880px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Pallas in</th><th className={TH}>How you find the answer</th><th className={TH}>Problems you enjoy</th><th className={TH}>Blind spot</th><th className={TH}>Try this</th></tr></thead>
            <tbody>{SIGNS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="mercury">
        <h2 className={H2}>Pallas, Mercury or Mars: what is the difference?</h2>
        <p className={P}>All three are active when you face a difficult situation. Imagine your landlord raises the rent:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}></th><th className={TH}>What it does</th><th className={TH}>In this case</th></tr></thead>
            <tbody>
              <tr className="border-t border-white/10 align-top"><td className={TD}>Mercury</td><td className={TD}>Gathers and explains</td><td className={TD}>Reads the contract and writes the letter</td></tr>
              <tr className="border-t border-white/10 align-top"><td className={TD}>Mars</td><td className={TD}>Acts and pushes</td><td className={TD}>Rings the landlord and argues</td></tr>
              <tr className="border-t border-white/10 align-top"><td className={TD}>Pallas</td><td className={TD}>Sees the pattern and picks the move</td><td className={TD}>Notices that three neighbours got the same letter, and gets everyone to reply together</td></tr>
            </tbody>
          </table>
        </div>
        <p className={P}>Compare your <Link href="/mercury-sign" className={A}>Mercury sign</Link> and <Link href="/mars-sign" className={A}>Mars sign</Link>. If all three are in different elements, you probably have a good plan, a different way of describing it and a third way of carrying it out.</p>
      </section>

      <section id="work">
        <h2 className={H2}>Pallas at work: strategy, craft and career</h2>
        <p className={P}>
          Athena looked after generals and judges, and also weavers, potters and shipbuilders. For the Greeks these belonged together, because each has to see the finished thing before it exists. So Pallas is about making as much as planning:
        </p>
        <ul className={UL}>
          <li><strong>Fire Pallas (Aries, Leo, Sagittarius)</strong> does best with a real audience and little time: pitching, coaching, performing, starting something.</li>
          <li><strong>Earth Pallas (Taurus, Virgo, Capricorn)</strong> thinks with materials and numbers: building, engineering, cooking, finance, editing.</li>
          <li><strong>Air Pallas (Gemini, Libra, Aquarius)</strong> thinks with people and ideas: law, software, mediation, teaching, writing.</li>
          <li><strong>Water Pallas (Cancer, Scorpio, Pisces)</strong> reads what is not said: therapy, research, nursing, music, investigation.</li>
        </ul>
        <p className={P}>
          Pallas does not choose your profession. It tells you which kind of difficulty wakes you up. If you are bored in a job that suits you on paper, the problems may be the wrong kind. For career direction as a whole, look at your <Link href="/midheaven-calculator" className={A}>Midheaven</Link>.
        </p>
      </section>

      <section id="famous">
        <h2 className={H2}>Famous people and their Pallas signs</h2>
        <p className={P}>We calculated these from published birth dates. In every case Pallas stayed in the same sign all day, so no birth time is needed.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Pallas in</th><th className={TH}>People</th></tr></thead>
            <tbody>{FAMOUS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>It is tempting to nod at Agatha Christie in Scorpio or world chess champion Magnus Carlsen in Virgo. Remember that we picked the list. With 12 signs, some matches always look perfect, and it proves nothing about the other people born that month.</p>
      </section>

      <section id="myth">
        <h2 className={H2}>The myth behind Pallas Athena</h2>
        <p className={P}>
          Zeus had been told that a child of the clever goddess Metis would outdo him, so he swallowed Metis while she was pregnant. A terrible headache followed. When his skull was opened, Athena stepped out, grown up and in full armour. She became goddess of wisdom, crafts and just war. Ares, her brother, loved fighting. Athena loved not having to.
        </p>
        <p className={P}>
          The name Pallas has a sadder origin. In one version Pallas was her childhood friend, killed by accident while they practised with spears, and Athena took the name to remember her. Her animal is the owl, which sees in the dark. Her tree is the olive, her gift to Athens. In charts, her symbol ⚴ is a spearhead on top of a cross.
        </p>
        <p className={P}>
          The asteroid was discovered by Heinrich Olbers in Bremen on 28 March 1802, the second ever found. It is about 510 km across, close to Vesta in size. The metal palladium, identified around the same time, was named after it.
        </p>
      </section>

      <section id="share">
        <h2 className={H2}>The most common and rarest Pallas signs</h2>
        <p className={P}>Pallas has a stretched orbit, so it moves slowly through one half of the zodiac and hurries through the other. Almost three times as many people have it in Aquarius as in Cancer.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Pallas in</th><th className={TH}>Share of births</th><th className={TH}>Typical stay</th></tr></thead>
            <tbody>{SHARE.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          In the 80 years we checked, Pallas never stayed in a sign for a full year, and in 63% of cases it left within 90 days. People born exactly one, two or three years apart never share a Pallas sign. Of the gaps we tested, the best matches were 23 years (84%) and 60 years (90%).
        </p>
      </section>

      <section id="tilt">
        <h2 className={H2}>The asteroid that wanders off the map</h2>
        <p className={P}>
          The planets keep close to one line across the sky, and the zodiac belt covers about nine degrees either side of it. Pallas does not follow the rule. Its orbit is tilted by roughly 35 degrees, and seen from Earth it can stand as far as <strong>56 degrees</strong> above or below the line. It is outside the belt 82% of the time. For Ceres the figure is 28%, for Juno 49% and for Vesta 10%.
        </p>
        <p className={P}>
          Your Pallas sign is still valid, because astrologers measure position along the zodiac and not height above it. But the night sky may show Pallas in front of a constellation that is not part of the zodiac at all. As a picture of someone who solves problems by looking from an unusual angle, it is hard to beat.
        </p>
      </section>

      <section id="table">
        <h2 className={H2}>Pallas sign table: 1960 to 2012</h2>
        <p className={P}>Begin with the sign on 1 January and follow the changes to your birthday. Dates are in UTC. Born on or next to one of them? Use the calculator. A repeated sign means Pallas went back into it while retrograde.</p>
        <div className="mt-4 max-h-[480px] overflow-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Year</th><th className={TH}>On 1 January</th><th className={TH}>Then moves to</th></tr></thead>
            <tbody>{YEARS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="houses">
        <h2 className={H2}>Pallas in the houses</h2>
        <p className={P}>The sign is how you solve things. The house is where people come to you for it. Add your birth time and city in the calculator above to see it. For your planets and all twelve houses, use the <Link href="/birth-chart" className={A}>birth chart calculator</Link>.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>House</th><th className={TH}>Where your strategy shows</th></tr></thead>
            <tbody>{HOUSES.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="aspects">
        <h2 className={H2}>Pallas aspects in the birth chart</h2>
        <p className={P}>Keep to three degrees for the Sun, Moon, Mercury and Ascendant, and two for the rest.</p>
        <ul className={UL}>
          <li><strong>Pallas and Sun:</strong> being competent is part of your identity. Being wrong stings.</li>
          <li><strong>Pallas and Moon:</strong> you analyse feelings, yours included. Sometimes they only want to be felt.</li>
          <li><strong>Pallas and Mercury:</strong> you explain complicated things clearly. A close conjunction is found in 2.6% of births.</li>
          <li><strong>Pallas and Venus:</strong> an eye for design, and a diplomat in love.</li>
          <li><strong>Pallas and Mars:</strong> plan and action together. You pick your battles well.</li>
          <li><strong>Pallas and Jupiter:</strong> father and daughter in the myth. Big questions, law, teaching.</li>
          <li><strong>Pallas and Saturn:</strong> patient mastery, along with doubts about whether you know enough.</li>
          <li><strong>Pallas and Uranus:</strong> sudden solutions you find hard to explain.</li>
          <li><strong>Pallas and Neptune:</strong> images before arguments. Write them down before you trust them.</li>
          <li><strong>Pallas and Pluto:</strong> you see through people. Use it gently.</li>
        </ul>
      </section>

      <section id="synastry">
        <h2 className={H2}>Pallas in synastry: a meeting of minds</h2>
        <p className={P}>
          When your Pallas touches someone&apos;s Mercury, you plan well together. On their Sun, you help them see how to use their gifts. On their Moon, you understand their moods, and must be careful not to correct them. It is a contact of friends, colleagues and couples who like a project more than a candle.
        </p>
        <p className={P}>
          We checked 20,000 random pairs. In <strong>11.6%</strong>, about one in nine, at least one person&apos;s Pallas is within three degrees of the other&apos;s Sun, Moon, Mercury or Ascendant. So it is a pleasant extra, not a sign of destiny. Good planning also needs someone to do the work, which is where Mars and Saturn come in. The <Link href="/compatibility-calculator" className={A}>compatibility calculator</Link> compares those.
        </p>
      </section>

      <section id="father">
        <h2 className={H2}>Pallas, fathers and the need for approval</h2>
        <p className={P}>
          Athena had no mother that she knew of and was her father&apos;s favourite. Many astrologers therefore link Pallas with the father, or with whoever set the standard for being clever at home. The useful question applies to everyone, whatever your gender: <strong>whose approval were you after when you learned to be good at things?</strong>
        </p>
        <p className={P}>
          Some people with a strong Pallas were praised for being sensible and hardly ever comforted. They become the one everybody asks for advice, and nobody asks how they are. If that sounds familiar, your <Link href="/ceres-sign" className={A}>Ceres sign</Link> is the other half of the story.
        </p>
      </section>

      <section id="shadow">
        <h2 className={H2}>The shadow side of Pallas</h2>
        <ol className={OL}>
          <li><strong>Thinking instead of deciding.</strong> The plan gets better and better, and nothing happens.</li>
          <li><strong>Managing people.</strong> You see what someone will do next, and quietly arrange things so that they do.</li>
          <li><strong>Winning the argument, losing the person.</strong> You were right. They have gone to bed.</li>
          <li><strong>Hiding behind reason.</strong> &quot;I am just being logical&quot; is often said by someone who is hurt.</li>
        </ol>
        <p className={P}>One sentence helps with all four. Before you explain your solution, say what you want for the other person: &quot;I would like this to be easier for you.&quot; Then ask whether they want a solution at all.</p>
      </section>

      <section id="rules">
        <h2 className={H2}>Which sign does Pallas rule?</h2>
        <p className={P}>
          None, officially. Asteroids were not known when the traditional rulers were set. <strong>Libra</strong> is proposed most often, for justice and balance. Others prefer <strong>Aquarius</strong> for systems, <strong>Leo</strong> for creativity or <strong>Virgo</strong> for craft. This site keeps the usual rulers and treats Pallas as an extra voice.
        </p>
      </section>

      <section id="retrograde">
        <h2 className={H2}>Born with Pallas retrograde</h2>
        <p className={P}>
          <strong>22.5%</strong> of people have it. Astrologers read it as a private way of solving problems: you reach the answer by an odd route, check it several times and may struggle to show your working. At school this can look like slowness. Later it is often called originality.
        </p>
        <p className={P}>
          Your Sun sign gives it away. Pallas is always retrograde when it is in the sign opposite your Sun, in 99% of cases when it is five signs away, and in about half when it is four. Within two signs it never is.
        </p>
      </section>

      <section id="return">
        <h2 className={H2}>Pallas return and transits</h2>
        <p className={P}>
          Pallas returns to its birth position about every 4.6 years, around the ages of <strong>4.5, 9.1, 13.8, 18.3 and 23</strong>, and so on, give or take a few months. One return in five comes as three passes. It is a good time to ask whether your strategy still fits your aim.
        </p>
        <p className={P}>
          A Pallas transit over one of your planets usually lasts about a week, and three weeks or more near a retrograde. Use it for negotiations, applications, design work, or a conflict that needs a cooler head. It is a small influence, so do not postpone anything because of it.
        </p>
      </section>

      <section id="now">
        <h2 className={H2}>Where is Pallas now? Pallas dates for 2026 to 2028</h2>
        <ul className={UL}>
          <li><strong>Pallas in Aries</strong> from 26 April 2026 to 8 March 2027.</li>
          <li><strong>2027:</strong> Taurus from 8 March, Gemini 6 May, Cancer 27 June, Leo 16 August, Virgo 10 October, Libra 23 December.</li>
          <li><strong>2028:</strong> back to Virgo 24 February, Libra 14 July, Scorpio 28 September, Sagittarius 5 December.</li>
          <li><strong>Pallas retrograde:</strong> the last one ended on 1 December 2026. There is none in 2027. The next runs from 25 January to 2 May 2028.</li>
        </ul>
        <p className={P}>Retrogrades come about every 15 months and last from 11 to 17 weeks.</p>
      </section>

      <section id="myths">
        <h2 className={H2}>Pallas myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;Pallas shows how intelligent you are.&quot;</strong> It shows a style. All 12 signs include brilliant people and foolish ones.</li>
          <li><strong>&quot;Pallas was discovered in the 20th century.&quot;</strong> It was 1802, by eye, at a telescope.</li>
          <li><strong>&quot;Pallas only matters in women&apos;s charts.&quot;</strong> Everyone has it, and it works the same way.</li>
          <li><strong>&quot;Pallas rules your health or immune system.&quot;</strong> There is no evidence for this. See a doctor, not a chart.</li>
          <li><strong>&quot;Pallas spends four to five months in each sign.&quot;</strong> That is its orbit divided by 12. Seen from Earth, a typical stay is 79 days, and a few are much longer.</li>
        </ul>
        <p className={P}>There is no scientific evidence that an asteroid shapes how people think. Use your Pallas sign as a prompt to notice your own method, and to ask others about theirs.</p>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Positions come from the Swiss Ephemeris in the tropical zodiac. The percentages use every day from 1 January 1940 to 31 December 2019 at midnight UTC, 29,220 days, and assume births are spread evenly through the year. Typical stays are medians from 285 complete visits. The time outside the zodiac belt was measured every fifth day. The 20,000 pairs were random birth dates from the same period, with the Ascendant treated as equally likely at any degree.
        </p>
      </section>
    </div>
  );
}
