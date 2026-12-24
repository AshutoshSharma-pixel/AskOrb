import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";

const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// sign, how you think, how you talk, how you learn best, how to reach you
const SIGNS: [string, string, string, string, string][] = [
  ["Aries", "Fast and first. You decide, then check", "Direct, sometimes before you mean to", "Short bursts and quick wins", "Get to the point"],
  ["Taurus", "Slow, practical and hard to budge", "Few words, well chosen", "By doing it with your hands, at your own pace", "Give me time to think"],
  ["Gemini", "In several directions at once", "Quick, funny, full of side stories", "Through variety, talk and short videos", "Keep it moving, and ask questions"],
  ["Cancer", "Through memory and feeling", "Gently, and around the subject first", "With a teacher or friend you trust", "Start with how we are, then the issue"],
  ["Leo", "In big pictures and stories", "Warm and confident. Likes to finish the story", "By explaining it to others", "Show respect in front of people"],
  ["Virgo", "In details, steps and categories", "Precise. Corrects the small things", "With notes, lists and practice", "Bring facts, and be exact"],
  ["Libra", "By comparing. Sees both sides", "Polite, balanced, slow to decide", "In discussion with one other person", "Ask what I think, and wait"],
  ["Scorpio", "Deep and suspicious of easy answers", "Little, but it lands", "By digging into one subject alone", "Tell me the truth, including the hard part"],
  ["Sagittarius", "In ideas and meaning. Skips details", "Openly, loudly and with examples", "By travelling, debating and trying it out", "Give me the reason, not the rules"],
  ["Capricorn", "In structure and consequences", "Dry, short and useful", "With a goal, a plan and a deadline", "Tell me what you need, and by when"],
  ["Aquarius", "Logically, from an unusual angle", "Like someone presenting a theory", "By taking the system apart", "Let me disagree without a drama"],
  ["Pisces", "In images, moods and hunches", "Softly, in hints and metaphors", "Through music, film and stories", "Be kind, and watch my face too"],
];

const NAMES = SIGNS.map((s) => s[0]);
// Sun sign, chance of Mercury in the sign before, the same sign, the sign after
const ODDS: [number, number, number][] = [[37, 47, 16], [33, 47, 20], [26, 48, 26], [20, 47, 33], [17, 48, 36], [14, 49, 36], [14, 53, 33], [16, 57, 27], [21, 58, 21], [27, 57, 16], [32, 53, 14], [36, 50, 14]];

const THIRDS: [string, string, string, string][] = [
  ["First 10 days", "43%", "52%", "5%"], ["Middle 10 days", "26%", "49%", "26%"], ["Last 10 days", "5%", "52%", "43%"],
];

const HOUSES: [string, string][] = [
  ["1st", "You think out loud. People know your opinion"], ["2nd", "A head for money and value"], ["3rd", "At home here. Writing, talking, constant messages"], ["4th", "Thoughts return to family and the past"],
  ["5th", "Playful mind. Good with children, games and writing"], ["6th", "Useful mind. Lists, systems, health facts"], ["7th", "You think best with a partner"], ["8th", "Drawn to secrets, psychology and research"],
  ["9th", "Languages, travel, big questions"], ["10th", "Known for your words. Media, teaching, planning"], ["11th", "Ideas grow in groups"], ["12th", "Private thinker. Ideas arrive when you are alone"],
];

const DATES: [string, string][] = [
  ["December 2026", "Sagittarius from 6 December, Capricorn from 25 December"],
  ["January to March 2027", "Aquarius 13 January, Pisces 1 February, back to Aquarius 18 February, Pisces 18 March"],
  ["April to June 2027", "Aries 8 April, Taurus 24 April, Gemini 9 May, Cancer 28 May, back to Gemini 26 June"],
  ["July to September 2027", "Cancer 12 July, Leo 2 August, Virgo 17 August, Libra 3 September, Scorpio 27 September"],
  ["October to December 2027", "Back to Libra 16 October, Scorpio 10 November, Sagittarius 29 November, Capricorn 18 December"],
];

export default function MercurySignContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["by-sign", "Mercury in the 12 signs"], ["sun-and-mercury", "Mercury and your Sun sign"], ["guess", "Guess it from your birthday"], ["stay", "How long Mercury stays"], ["time", "Do you need a birth time?"], ["dignity", "Strong and weak signs"], ["message", "One message, four ways"],
          ["compatibility", "Talking to each other"], ["houses", "Mercury by house"], ["retrograde", "Born in retrograde"], ["combust", "Close to the Sun"], ["star", "Morning or evening star"], ["return", "Mercury return"], ["dates", "Mercury dates 2027"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What your Mercury sign means in Western astrology</h2>
        <p className={P}>
          Your Mercury sign is the zodiac sign Mercury was in when you were born. It describes <strong>how you think, speak, learn and make decisions</strong>. If people often misunderstand you, this is a better place to look than your Sun sign. Two people with the same Sun can talk in completely different ways, because their Mercury differs.
        </p>
        <p className={P}>We calculated Mercury for every day from 1940 to 2019. The main results:</p>
        <ul className={UL}>
          <li><strong>51%</strong> of people have Mercury in the same sign as their Sun. The others have it in the sign just before or just after.</li>
          <li>No birthday is certain. Each one has <strong>two or three</strong> possible Mercury signs, depending on the year.</li>
          <li>The most common is <strong>Scorpio (9.2%)</strong> and the rarest is <strong>Taurus (7.5%)</strong>, so none is truly rare.</li>
          <li>About <strong>1 person in 5</strong> was born with Mercury retrograde.</li>
        </ul>
      </section>

      <section id="by-sign">
        <h2 className={H2}>Mercury in the 12 signs: thinking, talking and learning</h2>
        <p className={P}>Find your sign with the calculator above. The last column is written in your own voice, so you can send it to someone who never quite gets through to you.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Mercury in</th><th className={TH}>How you think</th><th className={TH}>How you talk</th><th className={TH}>How you learn best</th><th className={TH}>How to reach you</th></tr></thead>
            <tbody>{SIGNS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="sun-and-mercury">
        <h2 className={H2}>Which Mercury signs are possible for your Sun sign?</h2>
        <p className={P}>
          Mercury is the closest planet to the Sun. From Earth it is never more than about 28 degrees away, which is less than one sign. That leaves three options. Most guides stop there. The odds are not equal, and they change with the season:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Sun in</th><th className={TH}>Sign before</th><th className={TH}>Same sign</th><th className={TH}>Sign after</th></tr></thead>
            <tbody>{ODDS.map((o, i) => <tr key={NAMES[i]} className="border-t border-white/10"><td className={TD}>{NAMES[i]}</td>{o.map((p, k) => <td key={k} className={TD}>{NAMES[(i + k + 11) % 12]} {p}%</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          An Aries Sun is more than twice as likely to have Mercury in Pisces as in Taurus. For a Virgo Sun it is the other way round: Libra is far more likely than Leo. The cause is Mercury&apos;s stretched orbit, which carries it further from the Sun on one side than on the other, depending on the time of year.
        </p>
        <p className={P}>
          Same sign: you say what you are. Sign before or after: there is a gap, and it can be useful. A Leo Sun with Mercury in Virgo has a big heart and a careful editor. A Pisces Sun with Mercury in Aries feels everything and says it anyway.
        </p>
      </section>

      <section id="guess">
        <h2 className={H2}>Can you guess your Mercury sign from your birthday?</h2>
        <p className={P}>You can get close. What matters is whether you were born early or late in your Sun sign:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Born in your Sun sign&apos;s</th><th className={TH}>Mercury one sign before</th><th className={TH}>Same sign</th><th className={TH}>One sign after</th></tr></thead>
            <tbody>{THIRDS.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          So if your birthday falls in the first ten days of your sign, you can almost rule out the next sign. If it falls in the last ten days, you can almost rule out the previous one. To be certain, use the calculator. Not sure which part of your sign you are in? The <Link href="/decan-calculator" className={A}>decan calculator</Link> shows it.
        </p>
      </section>

      <section id="stay">
        <h2 className={H2}>How long does Mercury stay in a sign?</h2>
        <p className={P}>
          Usually <strong>two to three weeks</strong>. Two visits in three last 14 to 21 days, and the typical one lasts 19 days. Once or twice a year a retrograde keeps Mercury in one sign for <strong>66 to 70 days</strong>, more than two months. In 2026 it did so three times: in Pisces from February to April, in Cancer from June to August and in Scorpio from October to December.
        </p>
        <p className={P}>
          Mercury has a neat rhythm. After 13 years, it is back in the same sign on the same date 92% of the time, and after 46 years 97% of the time. So someone who shares your birthday but is exactly 13 years older or younger very probably shares your Mercury sign.
        </p>
      </section>

      <section id="time">
        <h2 className={H2}>Do you need your birth time?</h2>
        <p className={P}>
          Usually not. Mercury changes sign on about <strong>one day in 25</strong>. That is more often than Venus or Mars, so the calculator checks for you and shows the time of the change if it fell on your birthday. For the house you do need a birth time and place.
        </p>
      </section>

      <section id="dignity">
        <h2 className={H2}>Strong and weak signs for Mercury</h2>
        <ul className={UL}>
          <li><strong>At home in Gemini and Virgo.</strong> Mercury rules both. Gemini gathers information, Virgo sorts it.</li>
          <li><strong>Exalted in Virgo as well.</strong> It is the only planet exalted in a sign it already rules.</li>
          <li><strong>In detriment in Sagittarius and Pisces.</strong> These belong to Jupiter. The mind goes for meaning and skips the footnotes.</li>
          <li><strong>In fall in Pisces.</strong> Facts blur, while images and moods come through clearly.</li>
        </ul>
        <p className={P}>
          None of this measures intelligence. It says whether your mind likes detail or the whole. Poets and inventors need the second kind. Accountants and surgeons are glad of the first.
        </p>
      </section>

      <section id="message">
        <h2 className={H2}>One message, four ways: how to write to each Mercury element</h2>
        <p className={P}>Imagine you need a friend to pay back money. The facts are the same. The sentence that works is not:</p>
        <ul className={UL}>
          <li><strong>Fire Mercury (Aries, Leo, Sagittarius):</strong> &quot;Quick one: can you send me the 50 today? Then we are square.&quot;</li>
          <li><strong>Earth Mercury (Taurus, Virgo, Capricorn):</strong> &quot;You owe me 50 from 3 May. Could you transfer it by Friday?&quot;</li>
          <li><strong>Air Mercury (Gemini, Libra, Aquarius):</strong> &quot;I was going through my accounts and found the 50 from May. How shall we do it?&quot;</li>
          <li><strong>Water Mercury (Cancer, Scorpio, Pisces):</strong> &quot;I feel awkward bringing this up. I am a bit short this month. Could you send the 50 when you can?&quot;</li>
        </ul>
        <p className={P}>Most of us send everyone the version we would like to receive. Knowing someone&apos;s Mercury reminds you that there are three others.</p>
      </section>

      <section id="compatibility">
        <h2 className={H2}>Mercury sign compatibility: do you speak the same language?</h2>
        <ol className={OL}>
          <li><strong>Same element:</strong> conversation is easy. One pair in four has this.</li>
          <li><strong>Fire with air, earth with water:</strong> different styles that feed each other.</li>
          <li><strong>Signs three apart:</strong> you argue about how things were said as much as what was said.</li>
          <li><strong>Neighbouring signs:</strong> you miss each other&apos;s point without noticing. Ask, &quot;What did you hear me say?&quot;</li>
        </ol>
        <p className={P}>
          Easy talk is not the same as love. It keeps a relationship running, and it matters even more for friends, flatmates and colleagues. For the full picture, the <Link href="/compatibility-calculator" className={A}>compatibility calculator</Link> compares every planet, and the <Link href="/venus-sign" className={A}>Venus</Link> and <Link href="/mars-sign" className={A}>Mars</Link> signs cover affection and desire.
        </p>
      </section>

      <section id="houses">
        <h2 className={H2}>Mercury in the houses</h2>
        <p className={P}>The sign is how your mind works. The house is what it keeps coming back to.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>House</th><th className={TH}>What your mind returns to</th></tr></thead>
            <tbody>{HOUSES.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="retrograde">
        <h2 className={H2}>Were you born with Mercury retrograde?</h2>
        <p className={P}>
          <strong>19.2%</strong> of people were. Astrologers describe a mind that goes over things twice: slower to answer, better at editing, often stronger in writing than in speech. It has nothing to do with bad luck, and it is not the same as the <Link href="/mercury-retrograde" className={A}>Mercury retrograde</Link> periods in the news. There is a pattern here as well. Two thirds of people born with Mercury retrograde have it in their own Sun sign, because Mercury turns back when it passes between the Earth and the Sun. Check yours with the <Link href="/natal-retrograde-calculator" className={A}>natal retrograde calculator</Link>.
        </p>
      </section>

      <section id="combust">
        <h2 className={H2}>Combust and cazimi: Mercury very close to the Sun</h2>
        <p className={P}>
          Traditional astrologers call Mercury <strong>combust</strong> when it is within about 8.5 degrees of the Sun, and say it is burned. That sounds alarming until you count: <strong>one person in four</strong> has it. It is usually read as a mind that finds it hard to step back from itself. Within 17 arcminutes, about a quarter of a degree, the meaning flips. This is <strong>cazimi</strong>, &quot;in the heart of the Sun&quot;, and it is considered a gift for clear thought. Only about <strong>1 person in 125</strong> is born with it. Some lists stretch combustion to 12 or 14 degrees, which would cover even more people, so check which limit a website uses before you worry. Compare the degrees of your Sun and Mercury in the <Link href="/birth-chart" className={A}>birth chart</Link> to see where you stand.
        </p>
      </section>

      <section id="star">
        <h2 className={H2}>Morning star or evening star Mercury?</h2>
        <p className={P}>
          If Mercury is in an earlier degree or sign than your Sun, it rose before the Sun. Astrologers call this the Promethean type: ideas come fast, and you speak before you have finished thinking. If it is in a later degree or sign, it set after the Sun. That is the Epimethean type: you reflect first and explain well afterwards. The split is almost exactly half and half.
        </p>
      </section>

      <section id="return">
        <h2 className={H2}>When is your Mercury return?</h2>
        <p className={P}>
          Mercury comes back to its birth position about once a year, always close to your birthday. For half of people the first one falls within a week of it, and it is never more than about six weeks away. One return in nine brings three passes instead of one, because of a retrograde. It is a good moment to clear your inbox, choose what to study and say something you have been putting off.
        </p>
      </section>

      <section id="dates">
        <h2 className={H2}>Where is Mercury now? Mercury sign dates for 2027</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Period</th><th className={TH}>Mercury enters (UTC)</th></tr></thead>
            <tbody>{DATES.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Mercury is retrograde three times in 2027: 9 February to 3 March, 10 June to 4 July and 7 to 28 October. The live position is on <Link href="/todays-sky" className={A}>today&apos;s sky</Link>.
        </p>
      </section>

      <section id="myths">
        <h2 className={H2}>Mercury sign myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;Your Mercury sign is probably different from your Sun sign.&quot;</strong> It is about even, with a slight lead for the same sign (51%).</li>
          <li><strong>&quot;Mercury can be two signs away from the Sun.&quot;</strong> No, one at most. Venus is the one that reaches two.</li>
          <li><strong>&quot;A quarter of people are born in Mercury retrograde.&quot;</strong> It is just over 19%.</li>
          <li><strong>&quot;Mercury in Pisces means you cannot think clearly.&quot;</strong> It means you think in pictures.</li>
          <li><strong>&quot;Combust Mercury makes you less intelligent.&quot;</strong> A quarter of humanity has it.</li>
        </ul>
        <p className={P}>There is no scientific evidence that Mercury shapes the mind. Use your sign as a way to talk about how you like to be talked to.</p>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Positions come from the Swiss Ephemeris in the tropical zodiac. The percentages use every day from 1 January 1940 to 31 December 2019 at midnight UTC, 29,220 days, and assume births are spread evenly through the year. Early, middle and late in a sign mean the first, second and third ten degrees of the Sun. Rows may not add up to exactly 100 because of rounding.
        </p>
      </section>
    </div>
  );
}
