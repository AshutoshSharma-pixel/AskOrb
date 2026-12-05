import Link from "next/link";
import { ZODIAC } from "@/lib/zodiac";
import { MOON_STATS as M, NOON_ERR_BY_HOUR, FLIP_BY_ERROR, MOON_EXAMPLE } from "@/lib/moonData";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const A = "underline underline-offset-4";

const hourLabel = (h: number) => (h === 0 ? "12 am" : h < 12 ? `${h} am` : h === 12 ? "12 pm" : `${h - 12} pm`);

/** [element and modality, ruler, dignity, reading] */
const SIGN: Record<string, [string, string, string, string]> = {
  Aries: ["Fire, cardinal", "Mars", "Neutral", "An Aries Moon feels first and thinks second. Emotions arrive fast, burn hot and pass quickly, and security comes from independence and the freedom to react honestly. You tend to deal with a problem by doing something about it, and sitting still with a feeling can be harder than acting on it. Patience with slow emotional processes, your own and other people's, is the lesson. When you are upset, movement helps more than discussion."],
  Taurus: ["Earth, fixed", "Venus", "Exaltation", "A Taurus Moon needs steadiness, comfort and a predictable rhythm. Good food, a calm home, physical touch and a settled routine are not luxuries for you, they are how you regulate. Feelings build slowly and last, and you resist change until you have had time to absorb it. This is the Moon in its traditional exaltation, which is why Taurus Moons are often described as unusually composed. The shadow side is stubbornness and holding on after something has stopped serving you."],
  Gemini: ["Air, mutable", "Mercury", "Neutral", "A Gemini Moon processes feeling by talking, writing and asking questions. You often understand an emotion only after you have put words to it, and you can be curious about your own moods in a way that looks detached from the outside. Variety keeps you settled, and a long stretch of sameness feels like confinement. You tend to need conversation, new information and several things on the go at once. The risk is analysing a feeling instead of feeling it."],
  Cancer: ["Water, cardinal", "Moon", "Domicile", "A Cancer Moon is the Moon at home. Feelings run deep and close to the surface, memory is strong, and security means belonging: family, home, a place or a person you can rely on. You read other people's moods quickly and often take care of them before being asked. Moods can swell and recede like a tide. The protective shell is real, and trust is usually offered slowly. Looking after your own needs as carefully as other people's is the long-term work."],
  Leo: ["Fire, fixed", "Sun", "Neutral", "A Leo Moon needs warmth, appreciation and room to express itself. You feel safest when you are seen, enjoyed and treated with loyalty, and you give generously in return. Emotions are dramatic in the original sense of the word: sincere, large and expressive. Pride is the sensitive point, and being ignored hurts more than being disagreed with. At its best this Moon is a source of warmth for everyone nearby. The lesson is asking for reassurance directly rather than expecting it to be noticed."],
  Virgo: ["Earth, mutable", "Mercury", "Neutral", "A Virgo Moon settles through usefulness. Tidying, planning, fixing and helping are how you work through a feeling, and an orderly environment calms you. You notice small things, in yourself and in other people, and your inner critic can be louder than anyone else's. Emotion is often expressed as practical care rather than words. Health routines, work and small rituals hold you steady. The lesson is to let imperfect feelings be acceptable without first sorting or improving them."],
  Libra: ["Air, cardinal", "Venus", "Neutral", "A Libra Moon is soothed by harmony, fairness and good company. You are sensitive to the atmosphere in a room and often smooth tension before you decide how you feel about it. Relationships are central to your emotional life, and being alone for long stretches can feel unsettling. Beauty, music and a pleasant environment restore you. The difficulty is conflict: you may postpone saying what you need to keep the peace, so a clear and kind way of stating your own preference is the growth point."],
  Scorpio: ["Water, fixed", "Mars (traditional), Pluto (modern)", "Fall", "A Scorpio Moon feels everything at full depth and shows very little of it. Loyalty, privacy and emotional honesty matter more than comfort, and trust is tested before it is given. You read motive well and sense what is unsaid. Strong feelings can come with jealousy, secrecy or a long memory for slights. Traditionally the Moon is in its fall here, meaning its easy, receptive nature is strained by this intensity. The same depth makes you steadfast and perceptive in close relationships."],
  Sagittarius: ["Fire, mutable", "Jupiter", "Neutral", "A Sagittarius Moon needs freedom, meaning and room to roam. Optimism is your emotional default, and you recover from setbacks by finding the larger picture, a plan or a journey. Honesty comes easily, sometimes too easily, and being confined or micromanaged is the fastest way to feel low. Travel, learning, the outdoors and humour all restore you. Intimacy can feel like a trade-off with independence until you find a partner who treats it as a shared adventure."],
  Capricorn: ["Earth, cardinal", "Saturn", "Detriment", "A Capricorn Moon is reserved, self-reliant and often mature early. Security comes from competence, structure and being able to count on yourself. Feelings are managed privately and shown through responsibility rather than display, which can make you look calmer than you are. Traditionally the Moon is in detriment here, the sign opposite Cancer, because the receptive Moon sits in the sign of control and duty. Many Capricorn Moons grow warmer and more at ease with age."],
  Aquarius: ["Air, fixed", "Saturn (traditional), Uranus (modern)", "Neutral", "An Aquarius Moon needs space, independence and mental stimulation. You are loyal to people and principles more than to moods, and you can step back from an emotional scene to look at it objectively. Friendship, causes and communities feed you. Others may read you as cool when you are simply processing at a distance. Needing intimacy and needing autonomy are both true for you, and the work is saying so plainly instead of withdrawing without explanation."],
  Pisces: ["Water, mutable", "Jupiter (traditional), Neptune (modern)", "Neutral", "A Pisces Moon is porous, imaginative and compassionate. You absorb the moods around you and can struggle to tell your own feelings from other people's. Music, water, art, quiet and time alone restore you, and escapism is the temptation when things get heavy. Intuition is strong and often hard to explain. Firm routines and some boundaries make this sensitivity sustainable. The same openness makes you gentle, forgiving and creative."],
};

const HOUSE: [string, string][] = [
  ["1st house", "Emotions are visible. You wear your mood on your face, react instantly and often feel the world through your own body and appearance."],
  ["2nd house", "Security is tied to money, possessions and self-worth. Comfort spending and a need for a stable income are common themes."],
  ["3rd house", "Feelings are processed through talking, writing and local life. Siblings, neighbours and daily learning shape your emotional world."],
  ["4th house", "The Moon is at home. Family, roots and the place you live are central, and you feel the past strongly."],
  ["5th house", "Emotional life runs through creativity, play, romance and children. You need to enjoy yourself to feel well."],
  ["6th house", "Mood follows routine, work and health. Looking after the body and having useful daily habits settle you."],
  ["7th house", "You feel most yourself in partnership. Relationships mirror your emotions, and you can lean on a partner for security."],
  ["8th house", "Feelings are intense, private and tied to trust, intimacy and shared resources. Transformation and loss are strong themes."],
  ["9th house", "You need freedom, learning and meaning. Travel, study and belief give emotional nourishment."],
  ["10th house", "Your emotional life is public. Career, reputation and visibility matter to your sense of security."],
  ["11th house", "Friends, groups and shared ideals are your emotional home. You feel safest inside a community."],
  ["12th house", "A private, sensitive Moon. Solitude, sleep, dreams and quiet are essential, and feelings can be hard to name."],
];

const COMPARE: [string, string, string][] = [
  ["Sun sign", "Core identity, vitality, what you are growing into", "Birth date only"],
  ["Moon sign", "Emotions, habits, what makes you feel safe", "Birth date, plus birth time on sign-change days"],
  ["Rising sign", "First impressions, approach to life, the chart framework", "Birth date, exact time and place"],
];

export default function MoonSignContent() {
  const slug = (n: string) => ZODIAC.find((z) => z.name === n)?.slug ?? n.toLowerCase();
  const names = Object.keys(SIGN);
  return (
    <>
      <nav aria-label="On this page" className="no-print mt-12 flex flex-wrap gap-2 text-sm">
        {[["#quick-answer", "At a glance"], ["#what-is", "What it is"], ["#how-to-find", "How to find it"], ["#change-days", "Sign-change days"], ["#no-time", "No birth time"], ["#example", "Worked example"], ["#boundary", "Near a boundary"], ["#time-zone", "Time zones and DST"], ["#by-sign", "Moon in each sign"], ["#dignity", "Dignity"], ["#houses", "Moon in the houses"], ["#phase", "Moon phase"], ["#compare", "Sun vs Moon vs Rising"], ["#method", "How we calculate"]].map(([h, l]) => (
          <a key={h} href={h} className="rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1 hover:border-white/30">{l}</a>
        ))}
      </nav>

      <section id="quick-answer" className="mt-12" aria-label="Quick answer">
        <h2 className={H2}>Moon sign at a glance</h2>
        <p className={P}><strong className="text-white">Your Moon sign is the zodiac sign the Moon was travelling through at the moment you were born.</strong> In Western astrology it describes your emotional nature: how you react, what comforts you and what you need in order to feel secure. Unlike your Sun sign, it cannot be read off a calendar, because the Moon moves about thirteen degrees a day and changes sign roughly every two and a quarter days.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <tbody>
              {[["What you need", "Birth date. Birth time and birth city make it exact on sign-change days"], ["How long it stays in a sign", `Between ${M.shortestH} and ${M.longestH} hours, ${M.meanH} on average`], ["Share of birthdays with a sign change", `${M.changeDayPct}%, so about 4 in 9`], ["Speed", `${M.slowDegDay} to ${M.fastDegDay} degrees a day, about 0.55 degrees an hour`], ["Zodiac used", "Tropical, measured from the March equinox"]].map(([a, b]) => (
                <tr key={a} className="border-t border-white/10"><td className="py-2 pr-4 text-[var(--muted)]">{a}</td><td className="py-2">{b}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>The calculator above gives you the sign, the exact degree and, if your Moon changed sign on your birth date, both signs with the local time of the change. The sections below explain what each part means and how far you can trust it.</p>
      </section>

      <section id="what-is" className="mt-12">
        <h2 className={H2}>What is a Moon sign?</h2>
        <p className={P}>The Moon circles the Earth once every 27⅓ days, passing in front of each of the twelve signs of the zodiac in turn. Each sign is a 30 degree slice of the ecliptic, the Sun&apos;s apparent path through the sky. The slice the Moon was in when you were born is your Moon sign. Astrologers read it as the emotional and instinctive layer of the personality: the part of you that responds before you have thought about it.</p>
        <p className={P}>The Sun describes who you are working to become, and the Moon describes how you feel while you do it. It is linked with habits, memory, comfort, the home and early family life, and with what you need when you are tired, stressed or relaxed. That is why many people say they recognise themselves in their Moon sign more than in their Sun sign: it is the part of the personality that shows up in private.</p>
        <p className={P}>Two people with the same Moon sign do not have the same emotional life. The Moon&apos;s degree, its house, its aspects to other planets and the phase of the Moon at your birth all modify the sign. The <Link href="/birth-chart" className={A}>full birth chart calculator</Link> shows all of them, and the Moon sign alone is a starting point rather than a verdict.</p>
      </section>

      <section id="how-to-find" className="mt-12">
        <h2 className={H2}>How to find your Moon sign</h2>
        <ol className="mt-3 list-decimal space-y-3 pl-6 leading-[1.8] text-[#d8d3e6]">
          <li><strong className="text-white">Enter your birth date.</strong> This alone is enough on most days, because the Moon stays in one sign for the whole local day on about {(100 - M.changeDayPct).toFixed(1)}% of dates.</li>
          <li><strong className="text-white">Add your birth time if you have it.</strong> Use the local clock time on the record, with the right AM or PM. Do not convert it to UTC yourself, because the calculator applies the time zone and daylight saving rules that applied at your birthplace on that date.</li>
          <li><strong className="text-white">Enter the city you were born in.</strong> Astrologers use the Moon&apos;s geocentric position, so your location does not move it directly. The place matters because it sets the time zone, and the time zone decides the exact moment.</li>
          <li><strong className="text-white">Read the sign and the degree.</strong> A degree below 1 or above 29 means the Moon was close to a neighbouring sign, so any doubt about the birth time matters more.</li>
        </ol>
        <p className={P}>If you do not know your birth time, tick the unknown box. The calculator then looks at the whole local day. If the Moon stayed in one sign from midnight to midnight, you get that one sign with certainty. If it changed sign, you get both signs and the time of the change, so you can check it against what you know about your birth.</p>
      </section>

      <section id="change-days" className="mt-12">
        <h2 className={H2}>How often does the Moon change sign on your birthday?</h2>
        <p className={P}>More often than most people expect. We ran the Swiss Ephemeris over every Moon sign change between 1950 and 2025 and found {M.changes.toLocaleString("en-US")} of them across {M.days.toLocaleString("en-US")} calendar days. The Moon changed sign on {M.changeDayPct}% of those days, which is the same in every time zone we tested from UTC-8 to UTC+2. So for about four people in nine, the Moon sign depends on the birth time, and for the other five it does not.</p>
        <p className={P}>The reason is arithmetic. A sign is 30 degrees wide, and the Moon covers between {M.slowDegDay} and {M.fastDegDay} degrees a day depending on where it is in its slightly oval orbit. That gives each sign a stay of {M.shortestH} to {M.longestH} hours, {M.meanH} on average. A stay of 54.6 hours is a little over two days, so on most days the Moon is in one sign all day, and on the rest it crosses a boundary somewhere between midnight and midnight.</p>
        <p className={P}>Because your Sun sign changes about once a month and your Moon sign about every two days, the Moon is the placement most likely to be wrong when a site guesses. A calculator that quietly assumes noon will be wrong for a measurable share of people, and it will not tell them.</p>
      </section>

      <section id="no-time" className="mt-12">
        <h2 className={H2}>Finding your Moon sign without a birth time</h2>
        <p className={P}>You can often do it, and the honest version is a three-step check: find the local day, see whether the Moon crosses a boundary during it, and if it does, narrow it down with whatever you know about the time. Parts of the day are less ambiguous than others. If you know only that you were born in the morning, the afternoon or at night, the change time often settles the question on its own.</p>
        <p className={P}>Guessing noon is the shortcut many tools take, and it is wrong on {M.noonWrongPct}% of births overall. The error is not even across the day. The table below shows, for each local birth hour, how often the Moon sign at that hour differs from the Moon sign at noon. It is lowest at midday and climbs towards the early hours, since a noon guess is furthest from the truth for someone born near midnight.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-xs sm:text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Born at</th>{[0, 3, 6, 9, 12, 15, 18, 21, 23].map((h) => <th key={h} className="pr-3 font-normal">{hourLabel(h)}</th>)}</tr></thead>
            <tbody><tr className="border-t border-white/10"><td className="py-1.5 pr-3 text-white">Noon guess wrong</td>{[0, 3, 6, 9, 12, 15, 18, 21, 23].map((h) => <td key={h} className="pr-3">{NOON_ERR_BY_HOUR[h].toFixed(1)}%</td>)}</tr></tbody>
          </table>
        </div>
        <p className={P}>Someone born at 11 pm or 1 am has roughly a one-in-five chance of a different Moon sign from the noon default. Someone born at midday has about one in a hundred. This is why our tool refuses to guess on sign-change days and shows the two candidates instead. If you want to narrow it down, read both sign descriptions below and see which one feels like you, then check the change time against family stories such as &quot;born after lunch&quot; or &quot;in the middle of the night&quot;.</p>
      </section>

      <section id="example" className="mt-12">
        <h2 className={H2}>Worked example: a Moon sign change in London</h2>
        <p className={P}>Take a birth in London on 21 September 1991, when the UK was still on British Summer Time (UTC+1). On that day the Moon crosses from Aquarius into Pisces at 2:20 pm local time. Everyone born before it has an Aquarius Moon, and everyone born after it has a Pisces Moon, even though they share a birthday and a hospital.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Local time</th><th className="pr-3 font-normal">Moon sign</th><th className="font-normal">Degree</th></tr></thead>
            <tbody>{MOON_EXAMPLE.map(([t, s, d]) => <tr key={t} className="border-t border-white/10"><td className="py-1.5 pr-3">{t}</td><td className="pr-3 text-white">{s}</td><td>{d}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Two things are worth noticing. A noon default gives Aquarius to everyone born on this date, which is wrong for the roughly 40% of people born after 2:20 pm. And the Moon is at 28.8 degrees of Aquarius at noon, a reminder that a late-degree Moon is only a couple of hours from the next sign.</p>
      </section>

      <section id="boundary" className="mt-12">
        <h2 className={H2}>When your Moon is close to a sign boundary</h2>
        <p className={P}>A birth time is only as good as the clock that recorded it. Many records are rounded to the nearest 5 or 15 minutes, hospital clocks run fast or slow, and some times are remembered rather than written down. The question is how much that matters for the Moon. The answer is that it matters rarely, and a lot when it does.</p>
        <p className={P}>The Moon was within one degree of a sign edge for {M.nearEdgePct}% of the time between 1950 and 2025. Those are the births where a small timing error can flip the sign. The table shows how often a time error of a given size moves the Moon into a different sign, averaged over all births.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Error in your birth time</th><th className="font-normal">Chance the Moon sign is different</th></tr></thead>
            <tbody>{FLIP_BY_ERROR.map(([e, p]) => <tr key={e} className="border-t border-white/10"><td className="py-1.5 pr-3">{e}</td><td>{p}%</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>So a 15-minute rounding error affects fewer than one birth in 200, and even a four-hour error affects about one in 14. If the degree in your result is below 1 or above 29, treat the sign as provisional and check the time on your certificate. Our result flags this: it warns you when your Moon is within an hour of a sign change.</p>
      </section>

      <section id="time-zone" className="mt-12">
        <h2 className={H2}>Time zones and daylight saving: the quiet error</h2>
        <p className={P}>Every Moon sign calculation converts your local clock time to Universal Time, and the conversion depends on the time zone and the daylight saving rules in force at that place on that date, which are not the rules in force today. Forgetting the extra hour of summer time is the commonest cause of a wrong Moon sign.</p>
        <p className={P}>In the London example above, a birth at 2:00 pm BST happened at 1:00 pm UTC and the Moon was still in Aquarius. Read the same clock time as 2:00 pm GMT and you get 2:00 pm UTC, which is after the change, so the Moon appears to be in Pisces. One forgotten hour, one different sign.</p>
        <p className={P}>The same applies to wartime and unusual local time rules, to places that changed their offset, and to people who were born while daylight saving was in force but whose certificate shows standard time. If your result sits near a boundary, it is worth confirming how your birth place kept time that year.</p>
      </section>

      <section id="by-sign" className="mt-12">
        <h2 className={H2}>Moon in each zodiac sign</h2>
        <p className={P}>These are the traditional Western readings. Use them as descriptions to recognise rather than rules to obey, and remember that your Moon&apos;s house, aspects and phase all add detail. Each heading links to the sign&apos;s own page.</p>
        {names.map((n) => (
          <div key={n} className="mt-6">
            <h3 className="font-display text-xl"><Link href={`/astrology/${slug(n)}`} className={A}>Moon in {n}</Link></h3>
            <p className="mt-1 text-sm text-[var(--muted)]">{SIGN[n][0]}. Ruler: {SIGN[n][1]}. Moon dignity: {SIGN[n][2]}.</p>
            <p className={P}>{SIGN[n][3]}</p>
          </div>
        ))}
      </section>

      <section id="dignity" className="mt-12">
        <h2 className={H2}>Essential dignity of the Moon</h2>
        <p className={P}>Traditional astrology grades a planet by how comfortable it is in a sign. The Moon is strongest in Cancer, the sign it rules, and exalted in Taurus, where it is traditionally strongest at 3 degrees. It is in detriment in Capricorn, the sign opposite Cancer, and in fall in Scorpio, the sign opposite Taurus. In the other eight signs it has no special dignity. This is a technique for reading how easily the Moon expresses itself, not a measure of how good a person is.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Condition</th><th className="pr-3 font-normal">Sign</th><th className="font-normal">What it means</th></tr></thead>
            <tbody>
              {[["Domicile", "Cancer", "The Moon rules the sign and acts at ease"], ["Exaltation", "Taurus", "Honoured and steady, especially around 3 degrees"], ["Detriment", "Capricorn", "Opposite its home, so expression is restrained"], ["Fall", "Scorpio", "Opposite its exaltation, so feelings feel intense and guarded"]].map(([c, s, w]) => (
                <tr key={c} className="border-t border-white/10"><td className="py-1.5 pr-3">{c}</td><td className="pr-3 text-white">{s}</td><td>{w}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="houses" className="mt-12">
        <h2 className={H2}>Moon in the twelve houses</h2>
        <p className={P}>The sign is how your Moon feels, and the house is where. Houses need a birth time and place, because they depend on the Ascendant. If you only know your date, the sign above is the part you can trust, and you can read the house section once you have a time.</p>
        <ul className="mt-4 space-y-3 leading-[1.8] text-[#d8d3e6]">
          {HOUSE.map(([h, t]) => <li key={h}><strong className="text-white">Moon in the {h}.</strong> {t}</li>)}
        </ul>
        <p className={P}>Look up the exact houses in your chart with the <Link href="/house-calculator" className={A}>house calculator</Link>, or the <Link href="/birth-chart" className={A}>birth chart calculator</Link>, which shows the Moon&apos;s house, aspects and phase together.</p>
      </section>

      <section id="phase" className="mt-12">
        <h2 className={H2}>Moon sign versus Moon phase</h2>
        <p className={P}>These are two separate things and people often mix them up. The Moon sign is where the Moon sits along the zodiac. The Moon phase is how much of the Moon is lit, which depends on the angle between the Moon and the Sun. A New Moon birth means the Moon and Sun share a sign, and a Full Moon birth means they are in opposite signs. Your Moon sign tells you how you feel, and your birth phase adds how you tend to relate to the world: new and crescent phases are described as instinctive and beginning-oriented, full phases as relational and clarifying, and waning phases as reflective.</p>
        <p className={P}>Our birth chart shows your phase name and illumination alongside the sign. For future Moon dates, see the <Link href="/moon-phase-calendar" className={A}>Moon phase calendar</Link>, and for a given day&apos;s Moon changes check the <Link href="/void-of-course-moon" className={A}>void-of-course Moon</Link> page.</p>
      </section>

      <section id="compare" className="mt-12">
        <h2 className={H2}>Sun sign, Moon sign and Rising sign compared</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Placement</th><th className="pr-3 font-normal">What it describes</th><th className="font-normal">What you need to find it</th></tr></thead>
            <tbody>{COMPARE.map(([a, b, c]) => <tr key={a} className="border-t border-white/10"><td className="py-1.5 pr-3 text-white">{a}</td><td className="pr-3">{b}</td><td>{c}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>The three together are known as the Big 3. Find yours in one step with the <Link href="/big-3" className={A}>Big 3 calculator</Link>, or look at them one at a time with the <Link href="/sun-sign-calculator" className={A}>Sun sign calculator</Link> and the <Link href="/rising-sign" className={A}>rising sign calculator</Link>. When two of them match, the traits tend to reinforce each other. When they conflict, the difference is usually what makes a person feel complicated.</p>
        <p className={P}>For relationships, the Moon sign is the placement people compare most. Moons in the same element tend to feel understood by each other, and Moons in opposite signs often balance each other. The <Link href="/compatibility-calculator" className={A}>compatibility calculator</Link> compares full charts, including the Moon.</p>
      </section>

      <section id="method" className="mt-12">
        <h2 className={H2}>How AskOrb calculates your Moon sign</h2>
        <p className={P}>We use the <a href="https://www.astro.com/swisseph/" className={A} target="_blank" rel="noopener noreferrer">Swiss Ephemeris</a>, the same astronomical library used by professional astrology software. Your local birth time is converted to Universal Time with the historical offset for your birthplace. The Moon&apos;s apparent geocentric ecliptic longitude is then computed in the tropical zodiac, so 0 degrees Aries is the March equinox point, and the sign is the 30 degree sector that longitude falls in.</p>
        <p className={P}>We check the engine against published control values. Jean Meeus gives the Moon at 133.1673 degrees apparent longitude for 12 April 1992 at 0h Terrestrial Time in Astronomical Algorithms, example 47.a, and our calculation returns {M.meeusLon}, a difference of about 0.0006 of a degree, or a few seconds of lunar motion. The statistics on this page come from the same engine, run over every Moon sign change from 1950 to 2025, not from a published figure.</p>
        <p className={P}>The one thing no calculator can fix is the birth record itself. If your time is rounded, remembered or uncertain, the sign is as reliable as the time, which is why we show you the change time on sign-change days instead of picking for you.</p>
      </section>
    </>
  );
}
