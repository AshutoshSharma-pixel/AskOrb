import Link from "next/link";
import { ZODIAC } from "@/lib/zodiac";
import { LILITH_YEAR_ROWS, LILITH_UPCOMING, LILITH_STATS } from "@/lib/lilithData";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const A = "underline underline-offset-4";

const SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];

const SIGN_TEXT: Record<string, string> = {
  Aries: "Lilith in Aries is about the right to act first and to be angry without apology. Many people with it learned that assertiveness was selfish, or that anger made them unlovable, so the instinct went underground and tends to surface as sudden bluntness or a refusal to be told what to do. Owned, it becomes clean self-direction: the ability to say no quickly, begin things without permission and defend your space without turning every disagreement into a war.",
  Taurus: "Lilith in Taurus gathers around appetite, the body, money and pleasure. The old message may have been that wanting comfort is greedy or that your worth depends on what you produce. It can show up as stubbornness, possessiveness or swinging between indulgence and denial. Owned, it is a grounded sensuality: knowing what you need to feel safe in your body, refusing to be rushed and valuing rest and enjoyment without guilt.",
  Gemini: "Lilith in Gemini gathers around speech, curiosity and what you were allowed to say. Some people were told they talked too much, asked too many questions or said the wrong thing at the wrong moment. The instinct can come out as sharp humour, gossip or going silent. Owned, it is a fearless honesty in words: the willingness to ask the awkward question, say the unpopular thing plainly and refuse a script that was written for you.",
  Cancer: "Lilith in Cancer gathers around home, family roles and emotional privacy. You may have been the one who was expected to nurture, or you may have learned to hide how much you feel. It can look like moodiness, guarded softness or fierce protectiveness. Owned, it is emotional sovereignty: choosing who gets close, making a home on your own terms and caring for people without surrendering yourself to the role of caretaker.",
  Leo: "Lilith in Leo gathers around visibility, pride and creative self-expression. Being too much, too loud or too proud may once have been punished, so the wish to be seen can feel both urgent and risky. It tends to show up as drama or as hiding. Owned, it is unapologetic presence: making things, performing or leading without waiting to be approved, and letting your own enjoyment count as enough reason.",
  Virgo: "Lilith in Virgo gathers around purity scripts, usefulness and the body. Perfectionism and self-criticism are common, along with a sense that natural urges or messiness need to be cleaned up. It can swing between rigid control and rebellion against routine. Owned, it is a practical independence: setting your own standards, doing work on your terms and treating the body as something to care for rather than correct.",
  Libra: "Lilith in Libra gathers around fairness, partnership and the cost of keeping the peace. You may have learned to smooth things over at your own expense, or to hide anger behind charm. It can appear as people-pleasing that turns into quiet resentment. Owned, it is honest relating: naming what is unfair, ending arrangements that only work if you shrink and choosing partnerships built on equal terms.",
  Scorpio: "Lilith in Scorpio gathers around intimacy, power, secrecy and taboo. Intensity may have been seen as threatening, so depth, desire and the wish to control outcomes can feel dangerous to admit. It can show up as jealousy, testing people or a magnetic reserve. Owned, it is fearless emotional honesty: the ability to look at what others avoid, keep your own counsel and choose depth deliberately rather than by default.",
  Sagittarius: "Lilith in Sagittarius gathers around freedom, belief and the refusal to be fenced in. You may have been told your questions were disrespectful or that your restlessness was irresponsible. It can show up as commitment-shyness, preaching or running away from anything that feels like a cage. Owned, it is a lived philosophy: seeking your own truth, travelling or learning as an act of independence and questioning inherited dogma without contempt.",
  Capricorn: "Lilith in Capricorn gathers around authority, status and the price of ambition. You may have learned that approval comes only through achievement, or that wanting power is unfeminine or unseemly, whatever your gender. It can look like coldness, workaholism or defiance of every rule. Owned, it is self-authored success: building something on your own terms, earning respect without performing for it and refusing structures that demand your silence.",
  Aquarius: "Lilith in Aquarius gathers around belonging, difference and the group. You may have felt like the odd one out, or been punished for questioning how things are done. It can come out as detachment, contrarianism or hiding behind the role of observer. Owned, it is principled independence: staying connected to people without conforming, defending outsiders and bringing unusual ideas into the room without needing a vote.",
  Pisces: "Lilith in Pisces gathers around sensitivity, imagination and boundaries. Soaking up other people's moods, or being told to be more practical, can push the dreamy and spiritual side underground. It can show up as escapism, martyrdom or a sudden vanishing act. Owned, it is a protected inner life: setting limits so compassion stays chosen, giving imagination and spirituality a real outlet and trusting intuition without apology.",
};

const HOUSES: [string, string][] = [
  ["1st house", "Lilith in the 1st house puts the instinct for independence on the surface of your personality. People often meet you as intense, direct or hard to categorise, and you may have been told early on that you were too much, too blunt or too different. The task is to stop managing your first impression and let your presence be what it is. Others tend to project onto you, so clear boundaries matter, and so does choosing who gets to define you."],
  ["2nd house", "Lilith in the 2nd house ties the theme to money, possessions and self-worth. You may have mixed feelings about earning, owning or enjoying material comfort, or a history of being judged for what you value. It can show up as feast and famine spending, or a refusal to price yourself by other people's standards. Owned, it is the freedom to decide what you are worth and to build security that does not depend on anyone's approval."],
  ["3rd house", "Lilith in the 3rd house shows up in speech, siblings, early school and everyday contact. You may have been labelled as difficult, talked over or told to be quiet, and the result can be sharp wit, blunt honesty or long silences. Words carry charge for you, so what you say tends to land harder than you expect. The growth is learning to speak plainly without either swallowing it or throwing it."],
  ["4th house", "Lilith in the 4th house sits at the root of the chart: home, family and the private self. The family may have had unspoken rules, unusual arrangements or roles that did not fit, and you may feel like the one who sees what is not discussed. Many people with this placement build a home that deliberately breaks from the one they grew up in. Owned, it becomes a protected private life that answers to you."],
  ["5th house", "Lilith in the 5th house charges romance, creativity, play and, for some, parenting. Attraction can be intense or unconventional, and creative work tends to resist rules and audiences. You may have learned to hide pleasure or to perform it. The healthy form is full-blooded enjoyment, making things purely because you want to, and treating romance as a choice instead of a test of worth."],
  ["6th house", "Lilith in the 6th house shows up in daily routine, work conditions, health habits and service. Being used, micromanaged or told how to look after yourself can set off a strong no. It often produces people who do excellent work on their own terms and poor work under control. The task is to design routines that respect your body and your limits, and to refuse jobs that need you to disappear."],
  ["7th house", "Lilith in the 7th house colours marriage and close partnership. Chemistry can be strong, and so can the sense of being projected onto or pulled into power struggles. You may attract partners who carry your own disowned traits, or fear that commitment means surrender. Owned, it means negotiating relationships as equals and noticing which parts of yourself you are asking a partner to live out for you."],
  ["8th house", "Lilith in the 8th house points at intimacy, shared resources, loss and what stays hidden. Depth comes naturally, but so can control, secrecy or wariness about trust. Topics others avoid, such as sex, death and money entanglement, may feel like home ground. The work is to stay honest and consensual around power, and to let closeness happen without testing it first."],
  ["9th house", "Lilith in the 9th house shows up in belief, travel, education and philosophy. You may have rejected the faith, school or worldview you were handed, sometimes loudly, and you tend to want first-hand truth. It can look like a restless seeker or a debater who enjoys challenging authority. Owned, it is a lived philosophy built from your own experience, held without needing to convert anyone."],
  ["10th house", "Lilith in the 10th house shapes career, reputation and your relationship with authority. You may feel torn between ambition and a distrust of the systems that reward it, or have a public image that does not match how you feel inside. Work goes best when you set the terms, whether that means leading, freelancing or building something new. The lesson is earning respect without performing for it."],
  ["11th house", "Lilith in the 11th house sits among friends, groups and long-term hopes. Belonging can feel conditional, and you may have been the odd one out or the one who left the group first. Friendships that value independence over conformity suit you best. Owned, it is a loyalty to your own principles that still lets you be part of a community, and a willingness to stand with outsiders."],
  ["12th house", "Lilith in the 12th house is the most private placement: solitude, sleep, dreams and the unconscious. The theme is often felt rather than said, and it may surface through creativity, spiritual practice or sudden need for retreat. Without outlets, it can leak out as restlessness or self-doubt. Giving it quiet time, honest rest and a creative or reflective practice usually does more than trying to explain it."],
];

export default function LilithContent() {
  const slug = (n: string) => ZODIAC.find((z) => z.name === n)?.slug ?? n.toLowerCase();
  return (
    <>
      <nav aria-label="On this page" className="no-print mt-12 flex flex-wrap gap-2 text-sm">
        {[["#quick-answer", "At a glance"], ["#what-is", "What it is"], ["#which-lilith", "Which Lilith"], ["#how-to-read", "How to read it"], ["#right-now", "Right now"], ["#by-year", "By birth year"], ["#by-sign", "By sign"], ["#by-house", "By house"], ["#mean-true", "Mean vs True"], ["#cycle", "The 9-year cycle"], ["#method", "How it is calculated"]].map(([h, l]) => (
          <a key={h} href={h} className="rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1 hover:border-white/30">{l}</a>
        ))}
      </nav>

      <section id="quick-answer" className="mt-12" aria-label="Quick answer">
        <h2 className={H2}>Black Moon Lilith at a glance</h2>
        <p className={P}><strong className="text-white">Black Moon Lilith is the point in the Moon&apos;s orbit farthest from the Earth, read in astrology as your instinct for independence and the part of you that refuses to be tamed.</strong> Your Lilith sign depends on your birth date and changes about every nine months. Your Lilith house depends on your birth time and place.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[320px] text-sm">
            <caption className="sr-only">Key facts about Black Moon Lilith</caption>
            <tbody>
              {[
                ["What it is", "A calculated point, the lunar apogee, not a planet"],
                ["Time in each sign", `About ${LILITH_STATS.avgSignDays} days (roughly 9 months)`],
                ["Full cycle", "About 8.85 years, so a Lilith return at roughly 9, 18, 27, 35, 44, 53, 62 and 71"],
                ["Mean Lilith", "Smooth average, never retrograde, the default in most software"],
                ["True Lilith", "Wobbles around the mean by up to about 30 degrees"],
                ["Now (5 Dec 2026)", `Mean Lilith in ${LILITH_STATS.currentSign} until ${LILITH_STATS.currentTo}`],
                ["Needs birth time?", "Sign: only your date. House: time and place"],
              ].map(([k, v]) => (
                <tr key={k} className="border-t border-white/10 align-top"><th scope="row" className="py-2 pr-3 text-left font-normal text-[var(--muted)]">{k}</th><td className="py-2">{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>Everyone has a Black Moon Lilith, whatever their gender. The sections below explain how to read it, with a sign for every birth year and a reading for each sign and house.</p>
      </section>

      <section id="what-is" className="mt-12" aria-label="What Black Moon Lilith is">
        <h2 className={H2}>What Black Moon Lilith is</h2>
        <p className={P}>Black Moon Lilith is not a planet, a moon or a body you can see. It is a calculated point: the direction in which the Moon&apos;s orbit takes it farthest from the Earth, called the lunar apogee. Because the Moon&apos;s orbit is an ellipse, the apogee is a real feature of the sky, and astrologers give it a sign and a house like any other chart point. Everyone has one, whatever their gender.</p>
        <p className={P}>The name comes from Lilith, a figure from Jewish folklore who is said to have been the first woman, created alongside Adam, and who left rather than accept a lesser place. Modern astrologers borrowed the image for the part of the chart that stands for refusal, instinct and the things you were told to tone down. It is a twentieth century addition to western astrology, so you will not find it in traditional texts.</p>
        <p className={P}>In practice, a Lilith reading is about where you tend to feel shame, defiance or untamed energy, and what changes when you stop apologising for it. It is a prompt for self-reflection rather than a verdict. Where a source treats Lilith as sinister or promises dramatic effects, take that as the writer&apos;s style, not as astronomy.</p>
      </section>

      <section id="which-lilith" className="mt-12" aria-label="Which Lilith">
        <h2 className={H2}>Which Lilith? Mean, True, Dark Moon and the asteroid</h2>
        <p className={P}>Several different things are called Lilith, and sites often do not say which one they show. That is the main reason two calculators can give different answers.</p>
        <ul className="mt-4 space-y-3 leading-[1.7] text-[#d8d3e6]">
          <li><strong className="text-white">Mean Black Moon Lilith.</strong> The smoothed, average position of the lunar apogee. It moves steadily forward, never turns retrograde and is the version most astrologers and software default to. The calculator shows it by default.</li>
          <li><strong className="text-white">True (osculating) Black Moon Lilith.</strong> The apogee of the orbit the Moon is following at that exact moment. Because the Sun pulls on the Moon, it swings back and forth around the mean position and can appear to turn retrograde. Use the Mean/True switch in the calculator to see it.</li>
          <li><strong className="text-white">Dark Moon Lilith.</strong> A faint second moon of the Earth proposed by Georg Waldemath in the 1890s. No telescope has confirmed it, so it is a symbolic point.</li>
          <li><strong className="text-white">Asteroid Lilith.</strong> Minor planet 1181 Lilith is a real main-belt asteroid discovered in 1927, with its own, smaller following.</li>
        </ul>
        <p className={P}>If a source says only &quot;Lilith&quot; or &quot;Black Moon Lilith&quot;, it almost always means the Mean version. Check which one a chart uses before comparing results.</p>
      </section>

      <section id="how-to-read" className="mt-12" aria-label="How to read your Lilith">
        <h2 className={H2}>How to read your Lilith: sign, house and aspects</h2>
        <p className={P}>The <strong className="text-white">sign</strong> shows the style of the instinct, what kind of energy was pushed down and how it tends to come out. The <strong className="text-white">house</strong>, which needs your birth time and place, shows the area of life where it plays out. <strong className="text-white">Aspects</strong>, such as a close link to your Sun, Moon, Venus or Mars, show which parts of you carry the theme. The full <Link className={A} href="/birth-chart">birth chart</Link> lays them all out, and it is worth comparing Lilith with <Link className={A} href="/chiron-calculator">Chiron</Link>, which points to vulnerability and healing, and the <Link className={A} href="/north-node-calculator">North Node</Link>, which points to direction.</p>
        <p className={P}>Treat the result as a prompt, not a diagnosis or a character judgement. Lilith can suggest where you were made to feel &quot;too much&quot;, but it cannot tell you what happened or what to do about it.</p>
      </section>

      <section id="right-now" className="mt-12" aria-label="Where Lilith is now">
        <h2 className={H2}>Where Black Moon Lilith is right now</h2>
        <p className={P}>On 5 December 2026 Mean Black Moon Lilith is in {LILITH_STATS.currentSign}, where it has been since {LILITH_STATS.currentFrom}. It stays there until {LILITH_STATS.currentTo}. Mean Lilith spends close to nine months in each sign, about {LILITH_STATS.avgSignDays} days on average, so the next few changes are listed below, in UTC.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[320px] text-sm">
            <caption className="sr-only">Upcoming Black Moon Lilith sign changes</caption>
            <thead><tr className="text-left text-[var(--muted)]"><th scope="col" className="py-2 pr-3 font-normal">Lilith enters</th><th scope="col" className="font-normal">Date (UTC)</th></tr></thead>
            <tbody>
              {LILITH_UPCOMING.map((r) => (
                <tr key={r.sign + r.enters} className="border-t border-white/10"><td className="py-2 pr-3">{r.sign}</td><td>{r.enters}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="by-year" className="mt-12" aria-label="Lilith sign by birth year">
        <h2 className={H2}>Black Moon Lilith sign by birth year</h2>
        <p className={P}>Find your birth year to see which sign Mean Black Moon Lilith was in. Because it changes sign about every nine months, most years list two or three signs, and your exact birth date decides. Dates are in UTC and come from our own calculation, not a rounded lookup table. Mean Lilith never moves backward, so each date appears only once.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <caption className="sr-only">Mean Black Moon Lilith sign for each birth year from 1920 to 2026</caption>
            <thead><tr className="text-left text-[var(--muted)]"><th scope="col" className="py-2 pr-3 font-normal">Born in</th><th scope="col" className="font-normal">Lilith in</th></tr></thead>
            <tbody>
              {LILITH_YEAR_ROWS.map((r) => (
                <tr key={r.year} className="border-t border-white/10 align-top"><td className="py-2 pr-3">{r.year}</td><td>{r.text}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>The stay in each sign varies by only a few days, from {LILITH_STATS.minSignDays} to {LILITH_STATS.maxSignDays}, because Mean Lilith moves at an almost steady pace of about 40.7 degrees a year. That makes it far more predictable than Chiron, but it also means that two people born a year apart will usually have different Lilith signs.</p>
      </section>

      <section id="by-sign" className="mt-12" aria-label="Lilith in each sign">
        <h2 className={H2}>Black Moon Lilith in each of the 12 signs</h2>
        <p className={P}>Start with the sign from your result, then read the others to see how the same instinct changes shape around the wheel. These are themes astrologers describe, not facts about your history, and many people recognise only part of theirs. For the sign itself, see the sign page linked in each heading.</p>
        {SIGNS.map((s) => (
          <div key={s} className="mt-8">
            <h3 className="font-display text-xl sm:text-2xl">Lilith in <Link className={A} href={`/astrology/${slug(s)}`}>{s}</Link></h3>
            <p className={P}>{SIGN_TEXT[s]}</p>
          </div>
        ))}
      </section>

      <section id="by-house" className="mt-12" aria-label="Lilith in each house">
        <h2 className={H2}>Black Moon Lilith in the 12 houses</h2>
        <p className={P}>The sign is the style, and the house is where it lives. Houses depend on the horizon at your birthplace, so the calculator above needs your birth time and place before it can show yours. If you are unsure of your time, the <Link className={A} href="/rising-sign">rising sign calculator</Link> is a good first step, and the <Link className={A} href="/house-calculator">house calculator</Link> shows every house at once.</p>
        {HOUSES.map(([h, t]) => (
          <div key={h} className="mt-8">
            <h3 className="font-display text-xl sm:text-2xl">Lilith in the {h}</h3>
            <p className={P}>{t}</p>
          </div>
        ))}
      </section>

      <section id="mean-true" className="mt-12" aria-label="Mean versus True Lilith">
        <h2 className={H2}>Mean vs True Lilith: how far apart can they be?</h2>
        <p className={P}>Mean Lilith runs smoothly, while True Lilith wobbles around it. To see how much that matters, we compared the two on 988 birth dates spread across 1920 to 2019. They sat in different signs on 36.7 percent of those dates, and the largest gap was 29.7 degrees, almost a full sign. So roughly one person in three would get a different sign from a True Lilith calculator.</p>
        <p className={P}>Neither is wrong. Mean is the standard in most software and in psychological astrology, and it is steadier and less sensitive to the exact birth time. True is more literal, and some astrologers prefer it for that reason. A common compromise is to read both and treat the space between them, sometimes called the Black Moon corridor, as Lilith territory. This calculator lets you switch between the two, so you can see your Mean and True signs side by side. True Lilith moves faster and needs your exact birth time, while Mean needs only a date.</p>
      </section>

      <section id="cycle" className="mt-12" aria-label="The Lilith cycle">
        <h2 className={H2}>The Lilith cycle and Lilith return</h2>
        <p className={P}>Mean Lilith goes once around the zodiac in about 8.85 years, so it returns to its natal position at roughly ages 9, 18, 27, 35, 44, 53, 62, 71, 80 and 88. Astrologers treat these returns as recurring chapters in which themes of independence and refusal resurface. The half return, when Lilith reaches the opposite sign, comes about every four and a half years. Unlike the <Link className={A} href="/saturn-return-calculator">Saturn return</Link> or the <Link className={A} href="/chiron-return-calculator">Chiron return</Link>, a Lilith return happens many times in a life, so it carries less weight on its own.</p>
      </section>

      <section id="myths" className="mt-12" aria-label="Common mistakes">
        <h2 className={H2}>Common mistakes with a Lilith lookup</h2>
        <ul className="mt-4 list-disc space-y-3 pl-6 leading-[1.7] text-[#d8d3e6]">
          <li><strong className="text-white">Mixing up the Liliths.</strong> Mean, True, Dark Moon and asteroid Lilith are four different points, so check which one a source uses.</li>
          <li><strong className="text-white">Thinking it is only for women.</strong> Lilith is a chart point, so everyone has one.</li>
          <li><strong className="text-white">Treating it as evil.</strong> Lilith is a symbol of refusal and instinct, not of harm.</li>
          <li><strong className="text-white">Expecting a house without a birth time.</strong> The sign needs only a date, but the house depends on the horizon at your birthplace.</li>
          <li><strong className="text-white">Using a year-only table.</strong> Lilith changes sign about every nine months, so a year can contain two or three signs.</li>
        </ul>
      </section>

      <section id="aspects" className="mt-12" aria-label="Lilith aspects">
        <h2 className={H2}>Lilith and your other planets</h2>
        <p className={P}>A sign and house give the setting, and the links to your other planets show who carries the theme. These are the connections astrologers watch most closely, usually within a few degrees.</p>
        <ul className="mt-4 space-y-3 leading-[1.7] text-[#d8d3e6]">
          <li><strong className="text-white">Lilith and the Sun.</strong> Identity and the wish to be seen get tangled with defiance. Many people with it feel they must prove their right to take up space.</li>
          <li><strong className="text-white">Lilith and the Moon.</strong> Strong, sometimes stormy feelings and a deep need for emotional freedom. The Moon sign page is a good companion read.</li>
          <li><strong className="text-white">Lilith and Venus.</strong> Love, desire and self-worth carry an edge. Attraction can be intense, and the lesson is to want what you want without shame.</li>
          <li><strong className="text-white">Lilith and Mars.</strong> Anger and drive are close to the surface. It can give fierce courage, and a need to channel it cleanly.</li>
          <li><strong className="text-white">Lilith and Saturn.</strong> Rules and instinct pull against each other. It often means a long process of deciding which restrictions are yours.</li>
        </ul>
        <p className={P}>Because astrologers disagree about Lilith&apos;s orb, we do not list Lilith aspects in the chart. Your <Link className={A} href="/birth-chart">birth chart</Link> shows the exact degrees so you can check close pairs yourself.</p>
      </section>

      <section id="method" className="mt-12" aria-label="How the calculator works">
        <h2 className={H2}>How this Lilith calculator works</h2>
        <p className={P}>The calculator reads the tropical longitude of the Mean lunar apogee for your birth moment from the Swiss Ephemeris, the same engine behind our <Link className={A} href="/birth-chart">birth chart</Link>. It converts your local birth time to UTC using the time zone and daylight saving rules for your place and date, then reports the sign and degree. If Lilith changed sign on your birth date, it says so and shows the time of the change so you can check it against your birth record.</p>
        <p className={P}>The sign needs only a birth date, since Mean Lilith moves about a tenth of a degree a day. A birth time and place add the house, shown in Placidus or whole-sign form. All dates in the tables on this page are in UTC, so a birth near midnight local time can fall on the neighbouring date.</p>
        <p className={P}>This site uses the tropical zodiac, the western astrology standard, throughout. Astrology is offered for reflection and entertainment and is not scientifically validated, so treat the dates as astronomy and the meanings as prompts for your own judgement. We do not save your birth details to a database.</p>
      </section>
    </>
  );
}
