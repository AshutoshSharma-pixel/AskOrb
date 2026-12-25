import Link from "next/link";
import { ZODIAC } from "@/lib/zodiac";
import { CHIRON_STAYS, CHIRON_YEAR_ROWS, CHIRON_STATIONS, CHIRON_AVG_SPAN, CHIRON_STATS } from "@/lib/chironData";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const A = "underline underline-offset-4";

const SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];

const SIGN_TEXT: Record<string, string> = {
  Aries: "Chiron in Aries gathers around the right to want things and to go first. The sore spot is often a memory of being talked out of ambition, punished for taking up room, or beaten to something that mattered. It can show up as hesitation before you start, or as a temper that arrives faster than you expect. What grows from it is courage that has been tested: you know how it feels to hold back, so you are good at helping other people make a first move. The work is learning to ask for what you want without treating every request as a fight.",
  Taurus: "Chiron in Taurus gathers around safety, the body and the question of what counts as enough. Early scarcity, or being valued for what you could produce, can leave a lingering doubt about whether you deserve comfort and rest. Money habits, food, sleep and physical ease are common places to look. The gift is steadiness: you can help others build security slowly and in a way that lasts. The work is separating your worth from your balance, and letting pleasure count as a real need rather than a reward you have to earn.",
  Gemini: "Chiron in Gemini gathers around words, learning and being listened to. School, siblings or a family that talked past you can leave a belief that your way of thinking was wrong or your voice did not count. Some people over-explain, others go quiet rather than risk saying it badly. The gift is translation: you can take something tangled and hand it back in plain language. The work is saying the simple thing before it is polished, and trusting that being understood does not require being perfect.",
  Cancer: "Chiron in Cancer gathers around home, belonging and who looked after whom. Perhaps care was unreliable, or you became the carer long before anyone cared for you. It can leave you guarding your softness, testing whether people will stay, or giving so much that nothing is left to receive. The gift is the ability to make a place where others feel safe, because you know exactly what its absence feels like. The work is letting yourself be looked after, and becoming the steady presence you once needed.",
  Leo: "Chiron in Leo gathers around being seen and being loved for who you are rather than for what you perform. A childhood where attention was conditional, or where your shine was dimmed to keep the peace, can leave you either reaching for the spotlight or avoiding it. Creative work and self-expression are the usual battlegrounds. The gift is helping other people claim their own place without apology. The work is making things for the joy of making them, and finding that your worth does not switch off when the applause stops.",
  Virgo: "Chiron in Virgo gathers around usefulness, flaws and the fear of being a burden. It tends to speak the language of self-correction: the checklist, the second-guessing, the worry that you have not done enough or are not well enough. Health anxiety and perfectionism are common ways it shows up. The gift is practical help that actually lands, because you pay attention to detail and to what people really need. The work is trading punishing standards for workable ones, and treating your own mistakes with the patience you would give a friend.",
  Libra: "Chiron in Libra gathers around fairness and close relationships. Experiences of rejection, of being treated unjustly, or of losing yourself in the effort to keep the peace can leave you over-accommodating and unsure what you prefer. There may be a fear that having needs will cost you the connection. The gift is mediation: you can see both sides and help others disagree without breaking the bond. The work is stating your own preference early and staying in the relationship while you do.",
  Scorpio: "Chiron in Scorpio gathers around trust, power and what happens when they break. Betrayal, control or loss in early life can leave you braced for hidden motives and slow to let anyone close. Intimacy feels high stakes because it once was. The gift is staying steady with other people's hardest material, since you have learned not to flinch from your own. The work is letting trust build gradually and on purpose, and loosening grudges that have outlived their use.",
  Sagittarius: "Chiron in Sagittarius gathers around meaning, faith and the freedom to believe what you actually believe. A belief system that did not fit, a message that your way of seeing was too much, or a sudden loss of meaning can leave you restless or cynical. The gift is restoring other people's hope without lying to them about reality. The work is building a wisdom you have lived rather than borrowed, and holding it with curiosity instead of certainty.",
  Capricorn: "Chiron in Capricorn gathers around achievement, authority and the feeling that approval has to be earned. A standard that never quite said well done, or a family where rest looked like failure, can leave you driven and quietly braced for the verdict that you have not done enough. The gift is mastery rooted in integrity, and the ability to mentor others without the harshness you were handed. The work is defining success on terms that include your own life, and letting your worth exist before the work is finished.",
  Aquarius: "Chiron in Aquarius gathers around belonging and being different. Many people with this placement remember watching the group from one step outside it, too unusual to fit or told to file down their edges. It can leave you proudly detached, or quietly aching to be let in while insisting you do not care. The gift is building communities with room for people who never had a place. The work is allowing real ties without hiding behind distance, and finding groups that value your strangeness.",
  Pisces: "Chiron in Pisces gathers around boundaries and sensitivity. Some people with this placement absorb the mood of every room and cannot tell which feelings are theirs. Compassion and self-erasure can get confused, and escape through sleep, screens or substances can look like relief. The gift is a presence that can sit with another person's pain without drowning in it. The work is grounding: routine, rest, clear limits and a creative or spiritual outlet that gives the sensitivity somewhere to go.",
};

const HOUSES: [string, string][] = [
  ["1st house", "identity, body and first impressions. The tender spot is often about feeling different or flawed, and the gift is helping others accept their own difference."],
  ["2nd house", "money, possessions and self-worth. Worth tangled up with earning or having, and a gift for teaching people what they are actually worth."],
  ["3rd house", "speech, school, siblings and neighbours. Feeling misunderstood early, and a gift for explaining and listening."],
  ["4th house", "home, family and roots. A sense of not quite belonging at home, and a gift for building a safe place for others."],
  ["5th house", "creativity, romance, play and children. Doubts about joy and self-expression, and a gift for bringing other people back to play."],
  ["6th house", "work routines, health and service. Worry about being useful or well, and a gift for practical care and healing work."],
  ["7th house", "marriage and one-to-one partnerships. Fear of rejection or of losing yourself in love, and a gift for honest, equal partnership."],
  ["8th house", "shared money, intimacy, loss and inheritance. Trust and vulnerability feel high stakes, and the gift is staying with other people through crisis."],
  ["9th house", "beliefs, higher learning, travel and publishing. A broken or borrowed worldview, and a gift for teaching what you have lived."],
  ["10th house", "career, reputation and public role. Feeling unrecognised or under pressure to prove yourself, and a gift for leading in your own way."],
  ["11th house", "friends, groups and long-term hopes. Not fitting in with peers, and a gift for building inclusive communities."],
  ["12th house", "solitude, sleep, the unconscious and hidden things. Wounds that are hard to name, and a gift for quiet, spiritual or behind-the-scenes work."],
];

export default function ChironContent() {
  const slug = (n: string) => ZODIAC.find((z) => z.name === n)?.slug ?? n.toLowerCase();
  return (
    <>
      <nav aria-label="On this page" className="no-print mt-12 flex flex-wrap gap-2 text-sm">
        {[["#what-is", "What Chiron is"], ["#how-to-read", "How to read it"], ["#right-now", "Right now"], ["#by-year", "By birth year"], ["#stays", "Sign dates"], ["#by-sign", "By sign"], ["#by-house", "By house"], ["#retrograde", "Retrograde"], ["#cycle", "The cycle"], ["#method", "How it is calculated"]].map(([h, l]) => (
          <a key={h} href={h} className="rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1 hover:border-white/30">{l}</a>
        ))}
      </nav>

      <section id="what-is" className="mt-12" aria-label="What Chiron is">
        <h2 className={H2}>What Chiron is, and what it is not</h2>
        <p className={P}>Chiron is a small icy body that orbits the Sun between Saturn and Uranus. Astronomer Charles Kowal found it on photographic plates taken at Palomar Observatory in 1977. It has two catalogue entries, minor planet 2060 Chiron and comet 95P/Chiron, because it is large enough to count as an asteroid and also releases a faint cloud of gas like a comet. Objects on this kind of orbit are called centaurs. It is not one of the classical planets, and traditional astrologers never used it, so Chiron belongs to modern western astrology.</p>
        <p className={P}>The name comes from Greek myth. Chiron was a centaur known for wisdom, medicine and teaching, a tutor of heroes. He was wounded by an arrow dipped in poison, and because he was immortal he could not die of it. In most tellings he eventually gave up his immortality. Astrologers took the image of a healer who could not cure himself and called Chiron the wounded healer: the place in a chart where you are tender, and where that same tenderness becomes skill, patience and a way of helping other people.</p>
        <p className={P}>Because Chiron sits between Saturn, which stands for limits and structure, and Uranus, which stands for disruption and change, it is often read as a bridge between the two. Some writers add that its role is to teach through experience rather than rules. That is interpretation, not astronomy, and it is best held lightly.</p>
      </section>

      <section id="how-to-read" className="mt-12" aria-label="How to read your Chiron">
        <h2 className={H2}>How to read your Chiron: sign, house, degree and motion</h2>
        <p className={P}>Four details shape a Chiron reading, and the calculator above reports all of them. The <strong className="text-white">sign</strong> is the style of the sore spot and of the skill that grows around it. The <strong className="text-white">house</strong>, which needs your birth time and place, is the area of life where it plays out. The <strong className="text-white">degree</strong> shows how close Chiron sits to a sign border and to other points in your chart. The <strong className="text-white">motion</strong> tells you whether Chiron was retrograde when you were born.</p>
        <p className={P}>Aspects add a fifth layer. A Chiron within a few degrees of your Sun, Moon, Venus, Mars or Saturn, or of an angle such as the Ascendant, is usually read with more weight than a Chiron with no close contacts. Run your full <Link className={A} href="/birth-chart">birth chart</Link> to see them all together. Chiron is also worth comparing with <Link className={A} href="/lilith-calculator">Black Moon Lilith</Link> and the <Link className={A} href="/north-node-calculator">North Node</Link>, which describe instinct and direction rather than vulnerability.</p>
        <p className={P}>Read the result as a prompt, not a diagnosis. Chiron cannot tell you what happened to you, whether you were hurt or what you should do about it. It offers a question worth sitting with: where do I tend to feel not good enough, and what do I know because of it? If you are dealing with real pain, a therapist or doctor is a better guide than any chart.</p>
      </section>

      <section id="right-now" className="mt-12" aria-label="Where Chiron is now">
        <h2 className={H2}>Where Chiron is right now</h2>
        <p className={P}>On 5 December 2026 Chiron is at about 26°44′ Aries and moving retrograde. It stations direct on 6 January 2027 at 26°16′ Aries, then enters Taurus on 14 April 2027 and stays there for about six years, until July 2033. People born from 18 February 2019 to 19 June 2026 and from 18 September 2026 to 14 April 2027 have Chiron in Aries, along with a short window from 17 April to 26 September 2018.</p>
        <p className={P}>The retrograde stations for the next few years are below, in UTC. Chiron turns retrograde in early to mid August and direct in early to mid January, and both dates slide about four days later each year. The January 2028 station falls at 0°01′ Taurus, only about an arcminute (68 arcseconds) from the Aries border. We checked it against NASA JPL Horizons, which gives the same minimum of 30.019 degrees on 10 January 2028, so Chiron stays in Taurus and does not step back into Aries. Some other calculators show one more dip, so if a source disagrees for a birth in that window, the JPL figures side with this page.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <caption className="sr-only">Chiron stations from 2025 to 2030</caption>
            <thead><tr className="text-left text-[var(--muted)]"><th scope="col" className="py-2 pr-3 font-normal">Station</th><th scope="col" className="pr-3 font-normal">Date (UTC)</th><th scope="col" className="font-normal">Position</th></tr></thead>
            <tbody>
              {CHIRON_STATIONS.map((s) => (
                <tr key={s.date} className="border-t border-white/10"><td className="py-2 pr-3">{s.type === "R" ? "Retrograde" : "Direct"}</td><td className="pr-3">{s.date}</td><td>{s.pos}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="by-year" className="mt-12" aria-label="Chiron sign by birth year">
        <h2 className={H2}>Chiron sign by birth year</h2>
        <p className={P}>Find your birth year to see which sign Chiron was in. Where a year lists more than one sign, Chiron crossed a border during the year, so your exact birth date decides. Dates are in UTC and come from our own calculation rather than a rounded lookup table.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <caption className="sr-only">Chiron sign for each birth year from 1920 to 2026</caption>
            <thead><tr className="text-left text-[var(--muted)]"><th scope="col" className="py-2 pr-3 font-normal">Born in</th><th scope="col" className="font-normal">Chiron in</th></tr></thead>
            <tbody>
              {CHIRON_YEAR_ROWS.map((r) => (
                <tr key={r.year} className="border-t border-white/10 align-top"><td className="py-2 pr-3">{r.year}</td><td>{r.text}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>The uneven stays are why two classmates can have different Chiron signs while a whole school year shares one. Chiron&apos;s orbit is a long ellipse, so it crawls when it is far from the Sun and races when it is close. It spends around {CHIRON_AVG_SPAN.Aries} years from first entry to last exit in Aries, {CHIRON_AVG_SPAN.Pisces} in Pisces and {CHIRON_AVG_SPAN.Taurus} in Taurus, but only about {CHIRON_AVG_SPAN.Virgo} in Virgo and {CHIRON_AVG_SPAN.Libra} in Libra.</p>
      </section>

      <section id="stays" className="mt-12" aria-label="Chiron sign dates">
        <h2 className={H2}>Chiron sign dates, including the border dips</h2>
        <p className={P}>Because of its yearly retrograde, Chiron often crosses a sign border several times before it settles. A simple table gives one date and hands people born in the gaps the wrong sign. The table below lists, for every stay, when Chiron first entered the sign, when it left for good, and the stretches in between when it was back in a neighbouring sign. Neighbouring stays overlap by design, which is exactly where the dips fall.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <caption className="sr-only">Chiron sign stays with first entry, final exit and border dips</caption>
            <thead><tr className="text-left text-[var(--muted)]"><th scope="col" className="py-2 pr-3 font-normal">Sign</th><th scope="col" className="pr-3 font-normal">First enters</th><th scope="col" className="pr-3 font-normal">Leaves for good</th><th scope="col" className="font-normal">Back in another sign</th></tr></thead>
            <tbody>
              {CHIRON_STAYS.map((r) => (
                <tr key={r.sign + r.from} className="border-t border-white/10 align-top"><td className="py-2 pr-3">{r.sign}</td><td className="pr-3">{r.from}</td><td className="pr-3">{r.to}</td><td>{r.dips || "None"}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="by-sign" className="mt-12" aria-label="Chiron in each sign">
        <h2 className={H2}>Chiron in each of the 12 signs</h2>
        <p className={P}>Start with the sign from your result, then read the others to see how the same theme changes style. Each reading below gives the sore spot, the gift that can grow from it and the work involved. These are themes astrologers describe, not facts about your history, and many people recognise only part of theirs. For the full meaning of the sign itself, see the sign page linked in each heading.</p>
        {SIGNS.map((s) => (
          <div key={s} className="mt-8">
            <h3 className="font-display text-xl sm:text-2xl">Chiron in <Link className={A} href={`/astrology/${slug(s)}`}>{s}</Link></h3>
            <p className={P}>{SIGN_TEXT[s]}</p>
          </div>
        ))}
      </section>

      <section id="by-house" className="mt-12" aria-label="Chiron in each house">
        <h2 className={H2}>Chiron in the 12 houses</h2>
        <p className={P}>The sign is the flavour of the sore spot, and the house is the room it lives in. Chiron in Virgo reads differently in the <Link className={A} href="/guides/6th-house-astrology">6th house</Link> of work and health than in the <Link className={A} href="/guides/8th-house-astrology">8th house</Link> of trust and shared resources. Houses depend on your birth time and place, so the calculator above needs both before it can show yours. If you do not know your time, the <Link className={A} href="/rising-sign">rising sign calculator</Link> is a useful first step, and the <Link className={A} href="/house-calculator">house calculator</Link> shows every house at once.</p>
        <ul className="mt-4 space-y-3 leading-[1.7] text-[#d8d3e6]">
          {HOUSES.map(([h, t]) => (
            <li key={h}><strong className="text-white">Chiron in the {h}:</strong> {t}</li>
          ))}
        </ul>
        <p className={P}>Chiron is often said to be felt most strongly in the angular houses, the 1st, 4th, 7th and 10th, because they touch identity, home, partnership and public life. That is a common observation, not a rule, and a Chiron in a quieter house can matter just as much when it sits close to a personal planet.</p>
      </section>

      <section id="retrograde" className="mt-12" aria-label="Retrograde Chiron">
        <h2 className={H2}>Retrograde Chiron at birth</h2>
        <p className={P}>Like the planets, Chiron appears to move backward for part of each year, an effect of Earth passing it on the inside track. Across recent cycles that backward motion lasts about {CHIRON_STATS.avgRetroDays} days, close to five months. In our own count of {CHIRON_STATS.sample} birth dates spread across 1920 to 2019, Chiron was retrograde on {CHIRON_STATS.retroSharePct} percent of them, so roughly two people in five have a retrograde Chiron. The calculator above tells you which you have.</p>
        <p className={P}>Astrologers read a retrograde Chiron as a wound that turns inward: slower to be named, more private, and often worked through later in life or through writing, therapy and quiet reflection rather than in public. A direct Chiron is read as more outwardly visible. Neither is better or worse, and the difference is a matter of emphasis. The retrograde also explains why sign borders are messy, since Chiron can step back over a border you thought it had left, as the dips in the table above show. For the yearly dates, see the <Link className={A} href="/retrograde-calendar">retrograde calendar</Link>.</p>
      </section>

      <section id="cycle" className="mt-12" aria-label="The Chiron cycle">
        <h2 className={H2}>The Chiron cycle: half return and return</h2>
        <p className={P}>Chiron takes about 50 years to go once around the zodiac. The moment it comes back to your natal degree is the Chiron return, which our calculation places between about age 48 and 52. In a sample of {553} birth dates from 1920 to 1975, the first exact pass fell between ages 48.4 and 50.9, and about four in five people had three passes because of the retrograde. For your own dates, use the <Link className={A} href="/chiron-return-calculator">Chiron return calculator</Link>. If you want to compare it with the other great milestone, the <Link className={A} href="/saturn-return-calculator">Saturn return</Link> comes about twenty years earlier.</p>
        <p className={P}>The half return, when Chiron opposes its natal position, is often described as arriving in the mid-twenties. The average is about right, but the spread is wide. In our sample the first exact opposition fell anywhere from about age 13 to 37, because Chiron&apos;s speed varies so much around its orbit. Treat any single age for the half return as an average rather than a promise.</p>
      </section>

      <section id="myths" className="mt-12" aria-label="Common mistakes">
        <h2 className={H2}>Common mistakes with a Chiron lookup</h2>
        <ul className="mt-4 list-disc space-y-3 pl-6 leading-[1.7] text-[#d8d3e6]">
          <li><strong className="text-white">Trusting a one-date table near a border.</strong> Chiron can cross the same border three to five times, so check your exact date against the dips above or let the calculator do it.</li>
          <li><strong className="text-white">Reading Chiron as a diagnosis.</strong> It is a symbol for tenderness and skill, not evidence of what happened to you.</li>
          <li><strong className="text-white">Mixing it up with Black Moon Lilith.</strong> Lilith is a calculated point on the Moon&apos;s orbit and moves in about nine months a sign. Chiron is a real body and moves in years.</li>
          <li><strong className="text-white">Expecting a house without a birth time.</strong> The sign needs only a date, but the house depends on the horizon at your birthplace.</li>
          <li><strong className="text-white">Assuming your whole generation feels the same.</strong> A shared sign is a shared backdrop, and the house, degree and aspects make each chart different.</li>
        </ul>
      </section>

      <section id="method" className="mt-12" aria-label="How the calculator works">
        <h2 className={H2}>How this Chiron calculator works</h2>
        <p className={P}>The calculator reads Chiron&apos;s tropical longitude for your birth moment from the Swiss Ephemeris, the same engine behind our <Link className={A} href="/birth-chart">birth chart</Link>. It converts your local birth time to UTC using the time zone and daylight saving rules for your place and date, then reports the sign, the degree and whether Chiron was moving forward or backward. If Chiron changed sign on your birth date, it says so and shows the time of the change so you can check it against your birth record.</p>
        <p className={P}>The sign needs only a birth date, since Chiron rarely changes sign. A birth time and place add the house, which can be shown in Placidus or whole-sign form. All dates in the tables on this page are in UTC, so a birth near midnight local time can fall on the neighbouring date. The data runs well beyond a human lifetime, so it also covers children born now and the next few years.</p>
        <p className={P}>This site uses the tropical zodiac, the western astrology standard, throughout. Astrology is offered for reflection and entertainment and is not scientifically validated, so treat the dates as astronomy and the meanings as prompts for your own judgement. We do not save your birth details to a database.</p>
      </section>
    </>
  );
}
