import Link from "next/link";
import { ZODIAC } from "@/lib/zodiac";
import { NODE_YEAR_ROWS, NODE_STAYS, NODE_UPCOMING, NODE_STATS, NODE_DISAGREE, NODE_MEAN_UPCOMING, NODE_DISAGREE_STATS } from "@/lib/northNodeData";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const A = "underline underline-offset-4";

const SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
const opp = (s: string) => SIGNS[(SIGNS.indexOf(s) + 6) % 12];

const AXIS: Record<string, string> = {
  Aries: "North Node in Aries asks you to practise going first: choosing for yourself, saying what you want and tolerating the discomfort of someone being disappointed. The South Node in Libra is the habit of keeping the peace, weighing every side and building your life around a partner's preferences. Libra gives you charm and diplomacy, and the growth is to use them without losing your own voice. Small, early, direct decisions are the practice.",
  Taurus: "North Node in Taurus points toward steadiness: a body you listen to, money you earn and keep, and pleasures that do not need a crisis to feel real. The South Node in Scorpio is a pull toward intensity, secrecy and all-or-nothing bonds. Those depths are a real strength, and the growth is to find peace in simple, slow things and to trust what you build rather than what you merge with.",
  Gemini: "North Node in Gemini invites curiosity, questions and everyday conversation over certainty. The South Node in Sagittarius is the comfortable stance of already knowing the answer, preaching a belief or running toward the next horizon. The growth is to listen, learn from the people nearby and stay with details long enough to understand them. Asking more than you declare is the practice.",
  Cancer: "North Node in Cancer points toward feeling, belonging and care that is given and received. The South Node in Capricorn is the reflex to stay in control, achieve and carry responsibility alone. Capricorn habits build real competence, and the growth is to let people see your needs, make a home worth coming back to and measure success by closeness as well as results.",
  Leo: "North Node in Leo asks you to be seen: to create, play, take a risk with your heart and let yourself be the one in the middle of the room. The South Node in Aquarius is the safe seat of the observer, the group member or the person who is a little above it all. The growth is wholehearted self-expression, with joy as a valid reason to do something.",
  Virgo: "North Node in Virgo points toward practical care: routines, craft, health and being useful in a concrete way. The South Node in Pisces is the pull toward escape, vagueness and soaking up everyone else's feelings. Imagination and compassion are real gifts, and the growth is to ground them with schedules, boundaries and work you can finish.",
  Libra: "North Node in Libra points toward partnership: negotiating, sharing space and letting other people matter to your decisions. The South Node in Aries is the habit of doing everything alone, moving fast and winning the argument. Independence is a strength that you already have, and the growth is cooperation, fairness and a willingness to be changed by someone else.",
  Scorpio: "North Node in Scorpio points toward depth: honest intimacy, emotional risk and being willing to be transformed by what you face. The South Node in Taurus is the comfort zone of security, routine and holding on to what is familiar. The growth is to let go of what only feels safe, share resources and trust, and stay in the room when things get intense.",
  Sagittarius: "North Node in Sagittarius points toward meaning, travel, learning and a bigger picture. The South Node in Gemini is the habit of collecting facts, staying in the loop and keeping every option open without committing to a view. The growth is to choose a direction, test your beliefs in real life and trust what you have learned enough to act on it.",
  Capricorn: "North Node in Capricorn points toward responsibility, structure and building something that lasts. The South Node in Cancer is the comfort of family, mood and caretaking, along with a habit of seeking safety in other people. The growth is to take the lead, set limits and let your effort be visible, while keeping the warmth that Cancer gives you.",
  Aquarius: "North Node in Aquarius points toward community, ideas and a cause larger than your own story. The South Node in Leo is the need to be admired, to be the star and to treat life as a stage. The growth is to contribute without needing applause, join a group as an equal and think about what the whole circle needs.",
  Pisces: "North Node in Pisces points toward surrender, faith, imagination and compassion. The South Node in Virgo is the over-analysing mind, with its lists, criticism and need to fix everything. Discernment is a real skill, and the growth is to trust what you cannot control, make room for rest and creativity and let intuition count as information.",
};

const HOUSES: [string, string][] = [
  ["1st house", "Your growth happens through who you are and how you act, which makes this the most personal placement. The South Node falls in the 7th house, so the habit to loosen is shaping yourself around partners, or waiting for someone else to confirm a choice. The task is to make visible decisions, take the first step and let people meet you as you are. Others tend to notice the direction before you do, and the discomfort usually eases once you act on your own preferences."],
  ["2nd house", "Growth comes from earning, owning and valuing what you can do. The South Node in the 8th house points at depending on shared money, other people's resources or intense bonds for security, so the practice is building your own income and a steady sense of worth. Savings, skills and a plain relationship with money are part of it. The lesson is that what you have built yourself is more dependable than what you have borrowed or merged with."],
  ["3rd house", "Your path runs through everyday learning, writing, speaking and the people nearby, including siblings and neighbours. The South Node in the 9th house is the pull toward big beliefs, far horizons and being the one who already knows. The growth is staying curious about what is close to hand: asking questions, listening, taking short trips and writing things down. Local friendships and small conversations are where the direction becomes real."],
  ["4th house", "Growth is about home, family and the inner foundation of your life. The South Node in the 10th house is the habit of seeking identity through career, status and reputation, so applause at work can feel safer than rest at home. The practice is putting roots and emotional security first, even when work offers more recognition. Making a home, caring for family or simply slowing down can be the quiet turning point."],
  ["5th house", "Your growth comes through creativity, romance, play and being willing to be seen. The South Node in the 11th house is the safety of the group, of fitting in and of belonging to the right circle. The practice is making things for their own sake, taking romantic risks and letting yourself be the centre of your own life without waiting for the group to approve. Joy is a legitimate direction here, not a reward for finishing your responsibilities."],
  ["6th house", "Development comes through daily routine, craft, health habits and useful work. The South Node in the 12th house is the pull toward escape, solitude, daydreaming and avoidance, and the habit of floating above the details. The practice is showing up consistently, with small repeatable habits and work that other people can rely on. Many people with this placement find that ordinary structure, such as a schedule, a skill and a body that is looked after, is what finally steadies them."],
  ["7th house", "Your growth happens in close partnership: marriage, business partners and honest one-to-one relationships. The South Node in the 1st house is the habit of self-reliance, going it alone and treating every decision as yours alone. The practice is sharing decisions, being changed by another person and letting someone matter. It is not about giving up independence, which stays a strength, but about learning that closeness takes cooperation as well as courage."],
  ["8th house", "Growth runs through intimacy, shared resources, loss and change. The South Node in the 2nd house is the comfort of what you own and control, including a tendency to hold on to stability even when it has stopped serving you. The practice is trusting others, allowing transformation, joining finances or lives and tolerating emotional depth. Letting something end, whether a role, a belief or a relationship, is often where the direction becomes clear."],
  ["9th house", "Your path goes through learning, travel, belief and perspective. The South Node in the 3rd house is the familiar loop of information, small talk and keeping options open without committing to a view. The practice is studying something in depth, travelling or living among different people, and forming a larger picture of life that you test by experience. The growth is moving from collecting facts to choosing what you believe and why."],
  ["10th house", "Development comes through vocation, public responsibility and being known for something. The South Node in the 4th house is the safety of home and family, and the habit of staying small and private because it is comfortable. The practice is stepping into leadership, building a body of work and letting your effort be visible, while keeping your roots. Career here is less about status than about answering the question of what you are here to contribute."],
  ["11th house", "Growth happens through friendship, groups and long-term hopes. The South Node in the 5th house is the pull toward being the star, seeking personal romance and attention and treating life as a stage. The practice is joining something larger than yourself as one voice among many, working toward shared goals and valuing friends who see you as an equal. Contribution, rather than applause, is the direction."],
  ["12th house", "Your growth runs through solitude, rest, imagination and spiritual life. The South Node in the 6th house is the habit of doing, fixing, organising and staying busy to stay in control. The practice is making room for stillness, reflection, sleep and trust, and letting some things be unresolved. Many people with this placement find that creative or contemplative work, done quietly and without an audience, shows the direction better than effort does."],
];

const RULERS: [string, string, string][] = [
  ["Aries", "Mars", "Mars"], ["Taurus", "Venus", "Venus"], ["Gemini", "Mercury", "Mercury"], ["Cancer", "Moon", "Moon"], ["Leo", "Sun", "Sun"], ["Virgo", "Mercury", "Mercury"],
  ["Libra", "Venus", "Venus"], ["Scorpio", "Mars", "Pluto"], ["Sagittarius", "Jupiter", "Jupiter"], ["Capricorn", "Saturn", "Saturn"], ["Aquarius", "Saturn", "Uranus"], ["Pisces", "Jupiter", "Neptune"],
];

export default function NorthNodeContent() {
  const slug = (n: string) => ZODIAC.find((z) => z.name === n)?.slug ?? n.toLowerCase();
  const recent = (s: string) => NODE_STAYS.filter((r) => r.sign === s && Number(r.to.slice(-4)) >= 1980).slice(0, 3);
  return (
    <>
      <nav aria-label="On this page" className="no-print mt-12 flex flex-wrap gap-2 text-sm">
        {[["#quick-answer", "At a glance"], ["#what-is", "What it is"], ["#how-to-read", "How to read it"], ["#birth-time", "Birth time"], ["#compare", "Why results differ"], ["#right-now", "Right now"], ["#by-year", "By birth year"], ["#stays", "Sign dates"], ["#by-sign", "By sign"], ["#by-house", "By house"], ["#ruler", "Node ruler"], ["#mean-true", "Mean vs True"], ["#aspects", "Aspects"], ["#schools", "Schools of reading"], ["#return", "Nodal return"], ["#practice", "How to use it"], ["#method", "How it is calculated"]].map(([h, l]) => (
          <a key={h} href={h} className="rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1 hover:border-white/30">{l}</a>
        ))}
      </nav>

      <section id="quick-answer" className="mt-12" aria-label="Quick answer">
        <h2 className={H2}>North Node at a glance</h2>
        <p className={P}><strong className="text-white">The North Node is the point where the Moon&apos;s orbit crosses the Sun&apos;s path heading north, read in astrology as the direction your life is asking you to grow toward.</strong> Your North Node sign depends on your birth date and changes about every 18 months. Your North Node house depends on your birth time and place. Your South Node is always the opposite sign.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[320px] text-sm">
            <caption className="sr-only">Key facts about the North Node</caption>
            <tbody>
              {[
                ["What it is", "A calculated point on the Moon's orbit, not a planet"],
                ["South Node", "Always exactly opposite, the same degree in the opposite sign"],
                ["Time in each sign", `About ${NODE_STATS.avgStayDays} days (roughly 18 months)`],
                ["Full cycle", "About 18.6 years, moving backward through the zodiac"],
                ["Nodal returns", "At about ages 18.6, 37.2, 55.8 and 74.4"],
                ["Now (5 Dec 2026)", `True North Node in ${NODE_STATS.currentSign} until ${NODE_STATS.currentTo}, South Node in Leo`],
                ["Needs birth time?", "Sign: only your date. House: time and place"],
              ].map(([k, v]) => (
                <tr key={k} className="border-t border-white/10 align-top"><th scope="row" className="py-2 pr-3 text-left font-normal text-[var(--muted)]">{k}</th><td className="py-2">{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>Everyone has a North and South Node, whatever their gender. The sections below show how to find yours, with a sign for every birth year and a reading for each sign and house.</p>
      </section>

      <section id="what-is" className="mt-12" aria-label="What the North Node is">
        <h2 className={H2}>What the North Node is, and what it is not</h2>
        <p className={P}>The Moon does not orbit in the same flat plane as the Earth goes around the Sun. Its path is tilted by about five degrees, so twice every month it crosses the Sun&apos;s apparent path, called the ecliptic. The crossing where the Moon moves from south to north is the ascending node, and astrologers call it the North Node. The opposite crossing is the South Node. Eclipses happen only when a New or Full Moon falls near one of these points, which is why the Nodes are also called the eclipse axis.</p>
        <p className={P}>You will see the same point under several names: the Lunar North Node, the Moon&apos;s North Node, the Ascending Node and, in older texts, the Dragon&apos;s Head. They all mean the point described here, and the Descending Node is the South Node. The tilt of the Moon&apos;s orbit is about 5.1 degrees, and the Sun passes near a node roughly every 173 days, which is what produces two eclipse seasons a year.</p>
        <p className={P}>Because it is a point in space rather than a body, the North Node has no light, mass or surface. It has a sign, a degree and, once your birth time is known, a house, like any other chart point. Western astrologers read it as a growth direction: the unfamiliar territory that feels awkward at first and more satisfying with practice. The South Node is the opposite, the familiar skills and habits you can rely on, and sometimes lean on too hard.</p>
        <p className={P}>Treat this as a reflective framework, not a destiny. The Nodes are best read as a question to ask yourself, which is where you are comfortable and where you could stretch, rather than a prediction. Nothing here is scientifically validated, and the meanings are interpretations that astrologers have built up over decades.</p>
      </section>

      <section id="how-to-read" className="mt-12" aria-label="How to read your North Node">
        <h2 className={H2}>How to read your North Node: sign, house and aspects</h2>
        <p className={P}>The <strong className="text-white">sign</strong> describes the style of growth, the qualities you are developing. The <strong className="text-white">house</strong> shows the area of life where it happens, such as career, home or friendships. <strong className="text-white">Aspects</strong>, meaning close links to planets like the Sun, Moon or Venus, show which parts of you take part in the story. Read the North Node and South Node together, as one axis: the sign and house of one define the other.</p>
        <p className={P}>For the wider picture, compare the Nodes with <Link className={A} href="/chiron-calculator">Chiron</Link>, which points to tender spots, and <Link className={A} href="/lilith-calculator">Black Moon Lilith</Link>, which points to instinct and refusal. The full <Link className={A} href="/birth-chart">birth chart</Link> shows all three side by side, with exact degrees.</p>
      </section>

      <section id="birth-time" className="mt-12" aria-label="Do you need your birth time">
        <h2 className={H2}>Do you need your birth time for the North Node?</h2>
        <p className={P}>For the sign, usually not. The North Node moves only about 0.05 degrees a day, so a birth date settles the sign on almost every date. The exception is a birth on a day the node crossed a sign border. On those days the sign depends on the hour, and the calculator tells you when it changed and at what time, so you can check against your birth record.</p>
        <p className={P}>For the house, yes. The houses turn through the whole zodiac every day, so your node moves from one house to the next about every two hours while its sign barely moves. If your birth time is off by a few minutes, the house stays the same unless your node sits within a degree or two of a house line. In that case, read both neighbouring houses. House systems matter as well: Placidus and whole-sign houses can put the same node in different houses, so use the one your astrologer uses.</p>
      </section>

      <section id="compare" className="mt-12" aria-label="Why results differ">
        <h2 className={H2}>Why another site may show a different North Node</h2>
        <p className={P}>A different answer does not always mean one calculator is wrong. These are the usual reasons, from most to least common.</p>
        <ul className="mt-4 list-disc space-y-3 pl-6 leading-[1.7] text-[#d8d3e6]">
          <li><strong className="text-white">True vs Mean Node.</strong> The two methods agree on the sign on about 97 days in 100, and differ near a sign border. Check which one a site uses.</li>
          <li><strong className="text-white">Tropical vs sidereal zodiac.</strong> This page uses the tropical zodiac, the western standard. A sidereal calculation sits about 24 degrees behind and can name a different sign.</li>
          <li><strong className="text-white">Birth data.</strong> A wrong date, time zone or daylight saving rule can move a chart. The node moves slowly, so a small time error usually changes the house before it changes the sign.</li>
          <li><strong className="text-white">House system.</strong> Placidus and whole-sign houses can put the same node in different houses. The sign never depends on the house system.</li>
          <li><strong className="text-white">Date tables.</strong> Printed year tables round to the nearest day or month, so they can be off near a border. Our year table is date-level.</li>
          <li><strong className="text-white">Reading style.</strong> Astrologers weigh sign, house, ruler and aspects differently. That is a difference of interpretation, not of position.</li>
        </ul>
        <h3 className="font-display mt-8 text-xl sm:text-2xl">Does your North Node change?</h3>
        <p className={P}>Your natal North Node stays the same for life, because it is the position at your birth. The Nodes themselves keep moving, and that moving point is the transiting North Node, which is why people say the North Node is in Aquarius right now. When someone asks what their North Node is, they mean the natal one.</p>
        <h3 className="font-display mt-8 text-xl sm:text-2xl">North Node vs Sun, Moon and Rising sign</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <caption className="sr-only">How the North Node differs from the Sun, Moon and Rising sign</caption>
            <thead><tr className="text-left text-[var(--muted)]"><th scope="col" className="py-2 pr-3 font-normal">Placement</th><th scope="col" className="pr-3 font-normal">Read as</th><th scope="col" className="font-normal">Changes sign</th></tr></thead>
            <tbody>
              {[["Sun sign", "Identity and self-expression", "About every month"], ["Moon sign", "Emotional needs and responses", "About every 2.5 days"], ["Rising sign", "Outward approach and first impressions", "About every 2 hours"], ["North Node", "Growth direction and unfamiliar practice", "About every 18 months"]].map(([a, b, c]) => (
                <tr key={a} className="border-t border-white/10 align-top"><td className="py-2 pr-3">{a}</td><td className="pr-3">{b}</td><td>{c}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="right-now" className="mt-12" aria-label="Where the North Node is now">
        <h2 className={H2}>Where the North Node is right now</h2>
        <p className={P}>On 5 December 2026 the True North Node is in {NODE_STATS.currentSign}, where it arrived on {NODE_STATS.currentFrom} (00:47 UTC). It stays until {NODE_STATS.currentTo} (16:03 UTC), when it enters Capricorn. The South Node is in Leo for the same stretch. Because dates are given in UTC, the change can fall a day earlier or later in your time zone. The next sign changes are below.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[320px] text-sm">
            <caption className="sr-only">Upcoming North Node sign changes</caption>
            <thead><tr className="text-left text-[var(--muted)]"><th scope="col" className="py-2 pr-3 font-normal">North Node enters</th><th scope="col" className="font-normal">Date (UTC)</th></tr></thead>
            <tbody>
              {NODE_UPCOMING.map((r) => (
                <tr key={r.sign + r.enters} className="border-t border-white/10"><td className="py-2 pr-3">{r.sign}</td><td>{r.enters}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>Some US sources list 26 July 2026 and 26 March 2028 because they use US time zones, and this page uses UTC. The Mean Node reaches the same border earlier, on {NODE_MEAN_UPCOMING[0].enters} for Capricorn, because it does not wobble. The table below shows both so you can see when each method changes sign.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[320px] text-sm">
            <caption className="sr-only">Upcoming Mean North Node sign changes</caption>
            <thead><tr className="text-left text-[var(--muted)]"><th scope="col" className="py-2 pr-3 font-normal">Mean North Node enters</th><th scope="col" className="font-normal">Date (UTC)</th></tr></thead>
            <tbody>
              {NODE_MEAN_UPCOMING.map((r) => (
                <tr key={r.sign + r.enters} className="border-t border-white/10"><td className="py-2 pr-3">{r.sign}</td><td>{r.enters}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="font-display mt-8 text-xl sm:text-2xl">What the Aquarius and Leo transit means for your chart</h3>
        <p className={P}>If your own North Node is in Aquarius, the transiting node is on your natal North Node, which is your nodal return. If your North Node is in Leo, the transiting South Node sits on it instead, and the pull is toward the familiar habit you were growing away from. If your nodes are in Taurus and Scorpio, or Libra and Aries, the transit squares them, which tends to feel like pressure to choose. For everyone else, the transit runs through whichever two houses Aquarius and Leo occupy in your chart, and a birth time settles which ones.</p>
        <p className={P}>The Aquarius and Leo axis is about the pull between belonging to something larger and being individually seen. If you were born with your North Node in Aquarius, Leo or the opposite pairs, your <Link className={A} href="/saturn-return-calculator">Saturn return</Link> and your nodal return are worth reading together, because both are slow cycles that mark chapters.</p>
      </section>

      <section id="by-year" className="mt-12" aria-label="North Node sign by birth year">
        <h2 className={H2}>North Node sign by birth year</h2>
        <p className={P}>Find your birth year to see the sign of the True North Node. Most years list one or two signs, and your exact birth date decides. Dates are in UTC and come from our own calculation, not a rounded lookup table. Because the True Node wobbles, it can briefly cross back over a border, and the rows show those moments when they happen.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <caption className="sr-only">True North Node sign for each birth year from 1920 to 2026</caption>
            <thead><tr className="text-left text-[var(--muted)]"><th scope="col" className="py-2 pr-3 font-normal">Born in</th><th scope="col" className="font-normal">North Node in</th></tr></thead>
            <tbody>
              {NODE_YEAR_ROWS.map((r) => (
                <tr key={r.year} className="border-t border-white/10 align-top"><td className="py-2 pr-3">{r.year}</td><td>{r.text}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="stays" className="mt-12" aria-label="North Node sign dates">
        <h2 className={H2}>When the North Node was in each sign</h2>
        <p className={P}>This table lists each stay from the first entry to the final exit. A stay lasts between {NODE_STATS.minStayDays} and {NODE_STATS.maxStayDays} days, about {NODE_STATS.avgStayDays} on average, and the full lap takes about 18.6 years. A dip count above zero means the True Node stepped back across the border once before settling, so people born in that gap have the earlier sign for a few weeks.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <caption className="sr-only">North Node sign stays from 1915 to 2030</caption>
            <thead><tr className="text-left text-[var(--muted)]"><th scope="col" className="py-2 pr-3 font-normal">Sign</th><th scope="col" className="pr-3 font-normal">First entry</th><th scope="col" className="pr-3 font-normal">Final exit</th><th scope="col" className="font-normal">Dips</th></tr></thead>
            <tbody>
              {NODE_STAYS.map((r) => (
                <tr key={r.sign + r.from} className="border-t border-white/10"><td className="py-2 pr-3">{r.sign}</td><td className="pr-3">{r.from}</td><td className="pr-3">{r.to}</td><td>{r.dips || "none"}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="south-node" className="mt-12" aria-label="South Node lookup">
        <h2 className={H2}>South Node calculator: find your South Node from your North Node</h2>
        <p className={P}>The South Node is always the same degree in the opposite sign, so you can read it off your North Node. The calculator above shows both, with the house for each when you add a birth time.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[320px] text-sm">
            <caption className="sr-only">North Node sign and the matching South Node sign</caption>
            <thead><tr className="text-left text-[var(--muted)]"><th scope="col" className="py-2 pr-3 font-normal">North Node in</th><th scope="col" className="font-normal">South Node in</th></tr></thead>
            <tbody>
              {SIGNS.map((x) => (<tr key={x} className="border-t border-white/10"><td className="py-2 pr-3">{x}</td><td>{opp(x)}</td></tr>))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="by-sign" className="mt-12" aria-label="North Node in each sign">
        <h2 className={H2}>North Node in each of the 12 signs (with the South Node)</h2>
        <p className={P}>Each sign below pairs a North Node with its opposite South Node, because the two always come as a set. Read yours first, then its mirror, which describes the habit you are moving away from. The recent dates show when the North Node was last in that sign.</p>
        {SIGNS.map((s) => {
          const r = recent(s);
          return (
            <div key={s} className="mt-8">
              <h3 className="font-display text-xl sm:text-2xl">North Node in <Link className={A} href={`/astrology/${slug(s)}`}>{s}</Link>, South Node in <Link className={A} href={`/astrology/${slug(opp(s))}`}>{opp(s)}</Link></h3>
              <p className={P}>{AXIS[s]}</p>
              {r.length > 0 && <p className="mt-2 text-sm text-[var(--muted)]">Recent stays in {s}: {r.map((x) => `${x.from} to ${x.to}`).join("; ")}.</p>}
            </div>
          );
        })}
      </section>

      <section id="by-house" className="mt-12" aria-label="North Node in each house">
        <h2 className={H2}>North Node in the 12 houses</h2>
        <p className={P}>The sign is the style, and the house is the setting. Houses depend on the horizon at your birthplace, so the calculator above needs your birth time and place to show yours. If you are unsure of your time, the <Link className={A} href="/rising-sign">rising sign calculator</Link> is a good first step, and the <Link className={A} href="/house-calculator">house calculator</Link> shows every house at once. If your North Node is in one house, your South Node is in the opposite one, so each paragraph names both.</p>
        {HOUSES.map(([h, t]) => (
          <div key={h} className="mt-8">
            <h3 className="font-display text-xl sm:text-2xl">North Node in the {h}</h3>
            <p className={P}>{t}</p>
          </div>
        ))}
      </section>

      <section id="ruler" className="mt-12" aria-label="The nodal ruler">
        <h2 className={H2}>Your North Node ruler</h2>
        <p className={P}>The planet that rules your North Node sign adds a second layer. Find that planet in your chart, and its sign, house and aspects describe how your growth direction tends to work in practice. If your North Node is in Gemini and Mercury sits in your 10th house, for example, the direction is about learning and communicating, and it shows up through your career. Read the South Node ruler the same way, as the source of your developed skills and the habits you lean on.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[380px] text-sm">
            <caption className="sr-only">Traditional and modern rulers of each sign</caption>
            <thead><tr className="text-left text-[var(--muted)]"><th scope="col" className="py-2 pr-3 font-normal">Node sign</th><th scope="col" className="pr-3 font-normal">Traditional ruler</th><th scope="col" className="font-normal">Modern ruler</th></tr></thead>
            <tbody>
              {RULERS.map(([sg, tr, mo]) => (<tr key={sg} className="border-t border-white/10"><td className="py-2 pr-3">{sg}</td><td className="pr-3">{tr}</td><td>{mo}</td></tr>))}
            </tbody>
          </table>
        </div>
        <p className={P}>Use the traditional ruler first, then check the modern one where the two differ. Our <Link className={A} href="/chart-ruler-calculator">chart ruler calculator</Link> does the same for your Rising sign.</p>
      </section>

      <section id="mean-true" className="mt-12" aria-label="Mean versus True North Node">
        <h2 className={H2}>True Node vs Mean Node: which should you use?</h2>
        <p className={P}>There are two ways to calculate the North Node. The <strong className="text-white">Mean Node</strong> is a smooth average that always moves backward at a steady pace. The <strong className="text-white">True Node</strong> follows the Moon&apos;s actual orbit moment by moment, so it speeds up, slows down and can briefly move forward. In our own data the True Node moves forward on about {NODE_STATS.directSharePct} percent of days, mostly in short stretches.</p>
        <p className={P}>The two are close. On {NODE_STATS.sample} sample dates between 1920 and 2019 they differed by {NODE_STATS.avgDiffDeg} degrees on average and by at most {NODE_STATS.maxDiffDeg}. Counted day by day from 1930 to 2030, they sit in different signs on {NODE_DISAGREE_STATS.days} days, about {NODE_DISAGREE_STATS.sharePct} percent, spread over {NODE_DISAGREE_STATS.runs} short windows. So for roughly 97 people in 100 the choice makes no difference to the sign, and it matters mainly when your birth falls in one of the windows below. Many modern astrologers use the True Node, while others, including some well-known teachers, prefer the Mean Node. This calculator shows the True Node first and lets you switch to the Mean Node.</p>
        <p className={P}>The difference comes from the Moon and Earth orbiting a shared centre of gravity, with the Sun pulling on the Moon&apos;s orbit as well. The orbit wobbles, and the True Node tracks the wobble while the Mean Node smooths it out. The signs differ only when the node is close to a border, and one well-known teacher advises judging the two methods by sign, not by house, because house lines are blurrier and depend on an accurate birth time.</p>
        <p className={P}>If your birth date falls in a window below, read both signs and see which one fits your experience better.</p>
        <div className="mt-4 max-h-[420px] overflow-auto">
          <table className="w-full min-w-[420px] text-sm">
            <caption className="sr-only">Dates when the Mean and True North Node are in different signs, 1930 to 2030</caption>
            <thead><tr className="text-left text-[var(--muted)]"><th scope="col" className="py-2 pr-3 font-normal">From</th><th scope="col" className="pr-3 font-normal">To</th><th scope="col" className="pr-3 font-normal">Mean Node</th><th scope="col" className="font-normal">True Node</th></tr></thead>
            <tbody>
              {NODE_DISAGREE.map((r) => (<tr key={r.from} className="border-t border-white/10"><td className="py-2 pr-3">{r.from}</td><td className="pr-3">{r.to}</td><td className="pr-3">{r.mean}</td><td>{r.true}</td></tr>))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="aspects" className="mt-12" aria-label="Aspects to the North Node">
        <h2 className={H2}>Aspects to your North Node</h2>
        <p className={P}>An aspect is a measured angle between two chart points. A close link between a planet and your North Node, usually within about five degrees, shows which part of you carries the growth theme. The angle itself is calculated geometry, and the meaning is interpretation. Your <Link className={A} href="/birth-chart">birth chart</Link> lists the exact aspects with degrees.</p>
        <ul className="mt-4 space-y-3 leading-[1.7] text-[#d8d3e6]">
          <li><strong className="text-white">Conjunction.</strong> The planet sits on the node, so its themes sit close to your direction of growth. A planet near the South Node, called an opposition to the North Node, is read as a strength you may lean on too hard.</li>
          <li><strong className="text-white">Trine and sextile.</strong> The planet supports the node. Growth tends to feel more natural, and the risk is that it stays comfortable.</li>
          <li><strong className="text-white">Square.</strong> The planet creates friction with the node, which is often read as the pressure that pushes you into motion.</li>
        </ul>
        <p className={P}>By planet, a link with Mercury points to communication and learning, with Venus to values and relationships, with Mars to drive and courage, and with Saturn to responsibility and timing. Jupiter links suggest opportunity and belief, and links with Uranus, Neptune or Pluto point to larger, slower changes. These are prompts for reflection, not statements about what will happen. Two people can share a North Node sign and still have different degrees, houses and aspects, which is why a sign alone cannot describe the whole nodal picture.</p>
      </section>

      <section id="schools" className="mt-12" aria-label="How astrologers read the Nodes">
        <h2 className={H2}>How different astrologers read the Nodes</h2>
        <p className={P}>The Nodes have no single reading. Karmic and past-life approaches, popularised by writers such as Martin Schulman and Jan Spiller, treat the South Node as familiar patterns carried in and the North Node as the lesson to practise. Evolutionary astrologers, following Jeffrey Wolf Green, describe the axis as a movement between an earlier and a current mode of growth. Steven Forrest reads the North Node as a direction that still requires choice and a free decision to go there. Liz Greene reads both ends as one polarity, with neither end better than the other.</p>
        <p className={P}>These are interpretive traditions rather than facts. A practical way to use them is to read your axis for the mix of themes that fit, and to treat the South Node as a set of strengths with a cost, not as a punishment. The symbol for the North Node looks like an upright horseshoe with two small circles, and the South Node is the same shape upside down. Their older Latin names are the Dragon&apos;s Head and the Dragon&apos;s Tail.</p>
        <p className={P}>The Nodes are also the eclipse axis. Solar and lunar eclipses happen only when a New or Full Moon falls close to the Nodes, which is why eclipse seasons arrive about twice a year. Check the <Link className={A} href="/eclipse-calendar">eclipse calendar</Link> for dates and signs, or the <Link className={A} href="/draconic-chart-calculator">draconic chart calculator</Link> to see your chart measured from the North Node.</p>
      </section>

      <section id="return" className="mt-12" aria-label="The nodal return">
        <h2 className={H2}>The nodal cycle and your nodal return</h2>
        <p className={P}>The Nodes travel backward around the zodiac in about 18.6 years. When the transiting North Node comes back to the degree it held at your birth, you have a nodal return. It lands at about ages 18.6, 37.2, 55.8 and 74.4, and the half return, when the nodes swap places, comes at about 9.3, 27.9, 46.5 and 65.1. Astrologers read the first return as the start of adult independence, the second as a midlife check on direction, and the later ones as chapters of wisdom and legacy.</p>
        <p className={P}>These are interpretations, not events everyone feels. The exact age shifts by a few months with your own node and the wobble of the True Node. For a date-level result, use the <Link className={A} href="/north-node-return-calculator">nodal return calculator</Link>, and compare it with your <Link className={A} href="/saturn-return-calculator">Saturn return</Link> and <Link className={A} href="/chiron-return-calculator">Chiron return</Link>.</p>
      </section>

      <section id="practice" className="mt-12" aria-label="How to use your result">
        <h2 className={H2}>A practical way to use your North Node</h2>
        <p className={P}>Start with the calculated placement before reaching for a large conclusion. Read the sign and house, then the South Node opposite, then see where the North Node ruler sits in your chart. Treat the result as a set of questions, not instructions. A North Node in Virgo does not require perfection, a North Node in Leo does not require constant attention, and a North Node in Capricorn does not mean choosing work over family.</p>
        <ul className="mt-4 list-disc space-y-3 pl-6 leading-[1.7] text-[#d8d3e6]">
          <li>Which qualities of my North Node sign feel less familiar or less practised?</li>
          <li>Where do I lean heavily on the habits of my South Node sign?</li>
          <li>Does my North Node house point to an area where I learn best by doing?</li>
          <li>Which aspects add support, pressure or complexity to the theme?</li>
          <li>What would one small, realistic experiment with this theme look like this month?</li>
        </ul>
        <p className={P}>Your own experience is the real test. If a reading does not fit, set it aside. The calculation is astronomy, while the meaning is a framework for reflection that has not been scientifically validated.</p>
        <h3 className="font-display mt-8 text-xl sm:text-2xl">How accurate is a North Node calculator?</h3>
        <p className={P}>The position is a calculation from the Moon&apos;s orbit and is accurate to a small fraction of a degree when the birth date, time and place are right. The Nodes complete a lap in about 18.6 years, or 6,793 days, and cover one degree in just under 19 days. The accuracy of the result then depends on your birth data and on whether you choose the True or Mean Node. The meaning is a separate matter and cannot be tested the same way.</p>
      </section>

      <section id="myths" className="mt-12" aria-label="Common mistakes">
        <h2 className={H2}>Common mistakes with a North Node lookup</h2>
        <ul className="mt-4 list-disc space-y-3 pl-6 leading-[1.7] text-[#d8d3e6]">
          <li><strong className="text-white">Reading only the North Node.</strong> The North and South Node are one axis, so read both.</li>
          <li><strong className="text-white">Mixing Mean and True.</strong> Check which version a source uses, especially near a sign border.</li>
          <li><strong className="text-white">Using a year-only table.</strong> The node changes sign about every 18 months, so a year can list two signs.</li>
          <li><strong className="text-white">Expecting a house without a birth time.</strong> The sign needs only a date. The house depends on the horizon at your birthplace.</li>
          <li><strong className="text-white">Confusing the North Node with the Rising sign.</strong> The Rising sign changes about every two hours and needs a birth time. The North Node changes sign about every 18 months.</li>
          <li><strong className="text-white">Treating the South Node as bad.</strong> It marks skills and comfort, which are useful until they become the only thing you do.</li>
        </ul>
      </section>

      <section id="method" className="mt-12" aria-label="How the calculator works">
        <h2 className={H2}>How this North Node calculator works</h2>
        <p className={P}>The calculator reads the tropical longitude of the True North Node for your birth moment from the Swiss Ephemeris, the same engine behind our <Link className={A} href="/birth-chart">birth chart</Link>. It converts your local birth time to UTC using the time zone and daylight saving rules for your place and date, then reports the sign and degree. The South Node is the same degree 180 degrees away. If the node changed sign on your birth date, the page says so and shows the time of the change so you can check it against your birth record.</p>
        <p className={P}>The sign needs only a birth date, since the node moves about a twentieth of a degree a day. A birth time and place add the house, shown in Placidus or whole-sign form. All dates in the tables on this page are in UTC, so a birth near midnight local time can fall on the neighbouring date.</p>
        <p className={P}>This site uses the tropical zodiac, the western astrology standard, throughout. Astrology is offered for reflection and entertainment and is not scientifically validated, so treat the dates as astronomy and the meanings as prompts for your own judgement. We do not save your birth details to a database.</p>
      </section>
    </>
  );
}
