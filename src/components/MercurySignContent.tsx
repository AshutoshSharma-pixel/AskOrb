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

// sign, where it trips you up, what helps, where it is useful
const SHADOW: [string, string, string, string][] = [
  ["Aries", "You interrupt, and defend the first idea", "Wait one breath, then ask a question", "Emergencies, pitching, starting things"],
  ["Taurus", "Once decided, you stop listening", "Say what would change your mind", "Money, craft, anything that needs patience"],
  ["Gemini", "Ten topics open, none finished", "Pick two and close the rest", "Reporting, sales, teaching, languages"],
  ["Cancer", "You hear a tone that was not there", "Check: \"Did you mean it that way?\"", "Care, history, writing about people"],
  ["Leo", "A correction feels like an insult", "Separate the idea from yourself", "Speaking, leading, storytelling"],
  ["Virgo", "You fix what nobody asked you to fix", "Ask if they want help or an ear", "Editing, science, planning, health"],
  ["Libra", "You collect opinions and lose your own", "Set a deadline and choose", "Mediation, law, design, clients"],
  ["Scorpio", "You suspect a motive behind everything", "Ask directly before you conclude", "Research, investigation, psychology"],
  ["Sagittarius", "You promise big and forget the details", "Write down dates and numbers", "Teaching, travel, publishing"],
  ["Capricorn", "You dismiss an idea before it has grown", "Give new ideas one week", "Management, law, long projects"],
  ["Aquarius", "Right in theory, cold in the room", "Name the feeling before the logic", "Technology, science, reform"],
  ["Pisces", "Names, dates and plans slip away", "Put it in writing the same day", "Music, film, fiction, counselling"],
];

// planet, share with any major aspect, conjunction, sextile or trine, square or opposition
const ASPECTS: [string, string, string, string, string][] = [
  ["Moon", "29%", "You say what you feel, often as you feel it", "Head and heart agree. People open up to you", "Mood colours your judgment. Sleep on it"],
  ["Venus", "21%", "Charm, tact and a pleasant way with words", "A gift for writing, music or smoothing things over (sextile only)", "Impossible at birth"],
  ["Mars", "27%", "Fast, sharp and ready to debate", "You say it plainly and act on it", "Arguments start before the facts are in"],
  ["Jupiter", "28%", "Big ideas and a love of learning", "You see the whole picture and explain it well", "You exaggerate, or promise too much"],
  ["Saturn", "29%", "Careful, serious, exact", "Clear planning. You mean what you say", "You replay conversations and doubt your words"],
  ["Uranus", "29%", "Original, restless, ahead of the topic", "Solutions arrive in a flash", "You shock people, or change course mid-sentence"],
  ["Neptune", "29%", "Poetic, visual, easily absorbed", "Imagination you can put into words", "Wish and fact get mixed. Check the source"],
  ["Pluto", "29%", "Penetrating. You ask what others avoid", "A researcher's focus", "Words become a contest for power"],
];

const PARTNER: [string, string][] = [
  ["Mercury", "The same rhythm, if the signs agree. In the same sign you finish each other's sentences, and share each other's blind spots"],
  ["Moon", "Your words land on their feelings. Praise heals, sarcasm stays for days"],
  ["Venus", "They enjoy how you talk. Conversation is part of the attraction"],
  ["Mars", "Lively debate that can turn into a fight about tone"],
  ["Jupiter", "They widen your ideas and laugh at your jokes"],
  ["Saturn", "They steady your thinking, or you feel marked like a schoolchild"],
];

const FAMOUS: [string, string, string, string][] = [
  ["Albert Einstein", "14 March 1879", "Pisces", "Aries"],
  ["Charles Darwin", "12 February 1809", "Aquarius", "Pisces"],
  ["Abraham Lincoln", "12 February 1809", "Aquarius", "Pisces"],
  ["Jane Austen", "16 December 1775", "Sagittarius", "Sagittarius"],
  ["Mark Twain", "30 November 1835", "Sagittarius", "Scorpio"],
  ["Marie Curie", "7 November 1867", "Scorpio", "Sagittarius"],
  ["Agatha Christie", "15 September 1890", "Virgo", "Libra"],
  ["Martin Luther King Jr.", "15 January 1929", "Capricorn", "Aquarius"],
  ["Anne Frank", "12 June 1929", "Gemini", "Gemini, retrograde"],
  ["Carl Sagan", "9 November 1934", "Scorpio", "Scorpio, retrograde"],
];

// the visits of about 66 to 69 days, by the year they began (UTC)
const LONG: [string, string][] = [
  ["1960","Pisces 9 Feb to 16 Apr; Scorpio 1 Oct to 7 Dec"],
  ["1961","Cancer 28 May to 4 Aug"],
  ["1962","Aquarius 7 Jan to 15 Mar; Gemini 3 May to 11 Jul; Libra 29 Aug to 5 Nov"],
  ["1963","Capricorn 6 Dec to 10 Feb 1964"],
  ["1964","Taurus 2 Apr to 9 Jun; Virgo 27 Jul to 3 Oct"],
  ["1965","Aries 9 Mar to 15 May; Sagittarius 2 Nov to 7 Jan 1966"],
  ["1966","Leo 26 Jun to 1 Sep"],
  ["1967","Pisces 6 Feb to 14 Apr; Cancer 31 May to 8 Aug; Scorpio 30 Sep to 5 Dec"],
  ["1968","None began this year"],
  ["1969","Aquarius 4 Jan to 12 Mar; Gemini 30 Apr to 8 Jul; Capricorn 9 Dec to 13 Feb 1970"],
  ["1970","Taurus 6 Apr to 13 Jun; Virgo 31 Jul to 7 Oct"],
  ["1971","Sagittarius 6 Nov to 11 Jan 1972"],
  ["1972","Aries 5 Mar to 12 May; Leo 28 Jun to 5 Sep"],
  ["1973","Pisces 9 Feb to 16 Apr; Scorpio 2 Oct to 8 Dec"],
  ["1974","Cancer 29 May to 5 Aug"],
  ["1975","Aquarius 8 Jan to 16 Mar; Gemini 4 May to 12 Jul; Libra 30 Aug to 6 Nov"],
  ["1976","Capricorn 6 Dec to 10 Feb 1977"],
  ["1977","Taurus 3 Apr to 10 Jun; Virgo 28 Jul to 4 Oct"],
  ["1978","Aries 10 Mar to 16 May; Sagittarius 3 Nov to 8 Jan 1979"],
  ["1979","Leo 27 Jun to 2 Sep"],
  ["1980","Pisces 7 Feb to 14 Apr; Cancer 31 May to 9 Aug; Scorpio 30 Sep to 5 Dec"],
  ["1981","None began this year"],
  ["1982","Aquarius 5 Jan to 13 Mar; Gemini 1 May to 9 Jul; Libra 28 Aug to 3 Nov"],
  ["1983","Taurus 7 Apr to 14 Jun; Capricorn 4 Dec to 9 Feb 1984"],
  ["1984","Virgo 26 Jul to 30 Sep"],
  ["1985","Aries 7 Mar to 14 May; Leo 29 Jun to 6 Sep"],
  ["1986","Scorpio 4 Oct to 10 Dec"],
  ["1987","Cancer 30 May to 6 Aug"],
  ["1988","Aquarius 10 Jan to 16 Mar; Gemini 4 May to 12 Jul; Libra 30 Aug to 6 Nov"],
  ["1989","Capricorn 7 Dec to 12 Feb 1990"],
  ["1990","Taurus 4 Apr to 12 Jun; Virgo 29 Jul to 5 Oct"],
  ["1991","Aries 11 Mar to 16 May; Sagittarius 4 Nov to 10 Jan 1992"],
  ["1992","Leo 27 Jun to 3 Sep"],
  ["1993","Pisces 7 Feb to 15 Apr; Cancer 2 Jun to 10 Aug; Scorpio 1 Oct to 7 Dec"],
  ["1994","None began this year"],
  ["1995","Aquarius 6 Jan to 14 Mar; Gemini 2 May to 10 Jul; Libra 29 Aug to 4 Nov"],
  ["1996","Taurus 8 Apr to 13 Jun; Capricorn 4 Dec to 9 Feb 1997"],
  ["1997","Virgo 27 Jul to 2 Oct"],
  ["1998","Aries 8 Mar to 15 May; Leo 30 Jun to 8 Sep; Sagittarius 1 Nov to 7 Jan 1999"],
  ["1999","None began this year"],
  ["2000","Pisces 5 Feb to 13 Apr; Cancer 30 May to 7 Aug"],
  ["2001","Gemini 6 May to 12 Jul; Libra 1 Sep to 7 Nov"],
  ["2002","Gemini 30 Apr to 7 Jul; Capricorn 8 Dec to 13 Feb 2003"],
  ["2003","Taurus 5 Apr to 13 Jun; Virgo 30 Jul to 7 Oct"],
  ["2004","Sagittarius 4 Nov to 10 Jan 2005"],
  ["2005","Aries 5 Mar to 12 May; Leo 28 Jun to 4 Sep"],
  ["2006","Pisces 9 Feb to 16 Apr; Scorpio 2 Oct to 8 Dec"],
  ["2007","Cancer 29 May to 4 Aug"],
  ["2008","Aquarius 8 Jan to 14 Mar; Gemini 2 May to 10 Jul; Libra 29 Aug to 4 Nov"],
  ["2009","Capricorn 5 Dec to 10 Feb 2010"],
  ["2010","Taurus 2 Apr to 10 Jun; Virgo 27 Jul to 3 Oct"],
  ["2011","Aries 9 Mar to 15 May; Sagittarius 2 Nov to 8 Jan 2012"],
  ["2012","Leo 26 Jun to 1 Sep"],
  ["2013","Pisces 5 Feb to 14 Apr; Cancer 31 May to 8 Aug; Scorpio 29 Sep to 5 Dec"],
  ["2014","None began this year"],
  ["2015","Aquarius 5 Jan to 13 Mar; Gemini 1 May to 8 Jul; Libra 27 Aug to 2 Nov"],
];

const HOUSES: [string, string, string][] = [
  ["1st", "Yourself. You think out loud, and people know your opinion", "Speaking before the thought is finished"],
  ["2nd", "Money, skills and what things are worth", "Measuring your worth by what you earn"],
  ["3rd", "At home here. Writing, talking, siblings, constant messages", "Taking in more than you digest"],
  ["4th", "Family, home and the past. You think best in private", "Repeating what your family always said"],
  ["5th", "Play, romance, children, games and creative writing", "Choosing the entertaining idea over the true one"],
  ["6th", "Work, lists, systems and health facts", "Worry. Every small ache becomes a project"],
  ["7th", "Other people. You think best with a partner", "Not knowing your view until you hear theirs"],
  ["8th", "Secrets, shared money, psychology and research", "Going round and round one question"],
  ["9th", "Languages, travel, study and big questions", "Being certain too early"],
  ["10th", "Career. You are known for your words", "Saying only what looks good"],
  ["11th", "Friends, groups and plans for the future", "Letting the group think for you"],
  ["12th", "Dreams and private thoughts. Ideas arrive when you are alone", "Keeping good ideas to yourself"],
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
        {[["quick-answer", "Quick answer"], ["rules", "What Mercury rules"], ["by-sign", "Mercury in the 12 signs"], ["shadow", "Blind spots and strengths"], ["elements", "Elements"], ["sun-and-mercury", "Mercury and your Sun sign"], ["guess", "Guess it from your birthday"], ["stay", "How long Mercury stays"], ["long-stays", "Long stays 1960 to 2015"], ["time", "Do you need a birth time?"], ["disagree", "Why calculators disagree"], ["dignity", "Strong and weak signs"], ["message", "One message, four ways"],
          ["compatibility", "Talking to each other"], ["aspects", "Mercury aspects"], ["houses", "Mercury by house"], ["ruler", "Mercury as chart ruler"], ["retrograde", "Born in retrograde"], ["combust", "Close to the Sun"], ["star", "Morning or evening star"], ["famous", "Famous examples"], ["return", "Mercury return"], ["dates", "Mercury dates 2027"], ["myths", "Myths checked"], ["method", "Method"]]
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

      <section id="rules">
        <h2 className={H2}>What does Mercury rule in astrology?</h2>
        <p className={P}>
          Mercury is the messenger. It rules <strong>thinking, speech, writing, learning and memory</strong>, and also the everyday traffic of life: short trips, siblings, neighbours, trade, paperwork and devices. It rules two signs, <strong>Gemini and Virgo</strong>. In a chart it is drawn as ☿, a circle with a cross below and a small crescent on top. The Venus symbol looks the same without the crescent. An R or Rx next to it means retrograde.
        </p>
        <p className={P}>People often mix up their four best known placements. This is who does what:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Placement</th><th className={TH}>What it describes</th><th className={TH}>In an argument, it is</th><th className={TH}>What you need</th></tr></thead>
            <tbody>
              <tr className="border-t border-white/10 align-top"><td className={TD}>Sun sign</td><td className={TD}>Who you are and what you want</td><td className={TD}>What you are fighting for</td><td className={TD}>Birth date</td></tr>
              <tr className="border-t border-white/10 align-top"><td className={TD}><Link href="/moon-sign" className={A}>Moon sign</Link></td><td className={TD}>What you feel and need</td><td className={TD}>Why it hurt</td><td className={TD}>Date, and often the time</td></tr>
              <tr className="border-t border-white/10 align-top"><td className={TD}>Mercury sign</td><td className={TD}>How you think and say it</td><td className={TD}>The words you use</td><td className={TD}>Birth date</td></tr>
              <tr className="border-t border-white/10 align-top"><td className={TD}><Link href="/rising-sign" className={A}>Rising sign</Link></td><td className={TD}>How you come across</td><td className={TD}>Your face and tone at the door</td><td className={TD}>Date, exact time and place</td></tr>
            </tbody>
          </table>
        </div>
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

      <section id="shadow">
        <h2 className={H2}>Where each Mercury sign goes wrong, and where it shines</h2>
        <p className={P}>Every way of thinking has a cost. Read your Mercury sign, not your Sun sign:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Mercury in</th><th className={TH}>Where it trips you up</th><th className={TH}>What helps</th><th className={TH}>Where it is useful</th></tr></thead>
            <tbody>{SHADOW.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>The last column is about style, not talent. Nobody should choose or refuse a job because of a planet.</p>
      </section>

      <section id="elements">
        <h2 className={H2}>Fire, earth, air and water Mercury</h2>
        <ul className={UL}>
          <li><strong>Fire (Aries, Leo, Sagittarius)</strong> thinks in sparks. It is quick, sure and bored by long introductions.</li>
          <li><strong>Earth (Taurus, Virgo, Capricorn)</strong> thinks in evidence. It asks what works, what it costs and who has tried it.</li>
          <li><strong>Air (Gemini, Libra, Aquarius)</strong> thinks in connections. It needs to talk an idea through, and can argue a side it does not hold.</li>
          <li><strong>Water (Cancer, Scorpio, Pisces)</strong> thinks in undercurrents. It hears the mood first and the words second.</li>
        </ul>
        <p className={P}>
          The mode adds the pace. <strong>Cardinal</strong> Mercury (Aries, Cancer, Libra, Capricorn) opens the subject. <strong>Fixed</strong> Mercury (Taurus, Leo, Scorpio, Aquarius) holds a position. <strong>Mutable</strong> Mercury (Gemini, Virgo, Sagittarius, Pisces) adjusts as it goes. See the balance of your whole chart in the <Link href="/element-balance-calculator" className={A}>element calculator</Link>.
        </p>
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
          Usually <strong>two to three weeks</strong>. Two visits in three last 14 to 21 days, and the typical one lasts 19 days. But a retrograde can keep Mercury in one sign for <strong>66 to 69 days</strong>, more than two months. This happens 1.75 times a year on average: some years have none, others three. 2026 had three: in Pisces from February to April, in Cancer from June to August and in Scorpio from October to December.
        </p>
        <p className={P}>
          Mercury has a neat rhythm. After 13 years, it is back in the same sign on the same date 92% of the time, and after 46 years 97% of the time. So someone who shares your birthday but is exactly 13 years older or younger very probably shares your Mercury sign.
        </p>
      </section>

      <section id="long-stays">
        <h2 className={H2}>Mercury sign by birth year: the long stays from 1960 to 2015</h2>
        <p className={P}>
          <strong>One person in three (32%)</strong> is born during one of Mercury&apos;s long stays. If your birthday falls inside one of these periods, you have your answer without a calculator. On the first or last day, check the time above.
        </p>
        <p className={P}>
          There is a hidden pattern. The long stays that begin in one calendar year nearly always share an <strong>element</strong>: all water in 1993, all air in 1995, all fire in 1998. In the 81 years between 1940 and 2028 that had at least one, only three mixed two elements.
        </p>
        <div className="mt-4 max-h-[480px] overflow-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Year it began</th><th className={TH}>Mercury stayed in (UTC dates)</th></tr></thead>
            <tbody>{LONG.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="time">
        <h2 className={H2}>Do you need your birth time?</h2>
        <p className={P}>
          Usually not. Mercury changes sign on about <strong>one day in 25</strong>. That is more often than Venus or Mars, so the calculator checks for you and shows the time of the change if it fell on your birthday. For the house you do need a birth time and place.
        </p>
      </section>

      <section id="disagree">
        <h2 className={H2}>Why do two calculators give you different Mercury signs?</h2>
        <ul className={UL}>
          <li><strong>They guessed your birth time.</strong> Without a time, many tools quietly use noon or midnight. We tested both: a noon guess gives the wrong Mercury sign for <strong>1 person in 100</strong>, a midnight guess for <strong>1 in 50</strong>.</li>
          <li><strong>The table ignored retrograde.</strong> A list with one entry date per sign misses the weeks when Mercury steps back into the sign before.</li>
          <li><strong>The dates are in another time zone.</strong> A birth late in the evening can fall on the next day in a printed table.</li>
          <li><strong>They use another zodiac.</strong> Western astrology uses the tropical zodiac, which starts at the March equinox. Other systems can move Mercury to the sign before.</li>
        </ul>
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
          Then look at which of their planets sits in <strong>your Mercury sign</strong>. This is the part of <strong>synastry</strong>, the comparison of two charts, you hear every day:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Their planet</th><th className={TH}>What happens when you talk</th></tr></thead>
            <tbody>{PARTNER.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Easy talk is not the same as love. A couple can chat for hours and still avoid the one subject that matters. It keeps a relationship running, and it matters even more for friends, flatmates and colleagues. For the full picture, the <Link href="/compatibility-calculator" className={A}>compatibility calculator</Link> compares every planet, and the <Link href="/venus-sign" className={A}>Venus</Link> and <Link href="/mars-sign" className={A}>Mars</Link> signs cover affection and desire.
        </p>
      </section>

      <section id="aspects">
        <h2 className={H2}>Mercury aspects in the birth chart</h2>
        <p className={P}>
          The sign is your accent. The aspects are the company your mind keeps. A planet at a meaningful angle to Mercury joins every conversation. The second column shows how many people have any major aspect between Mercury and that planet:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Mercury with</th><th className={TH}>How common</th><th className={TH}>Together (conjunction)</th><th className={TH}>Easy (sextile, trine)</th><th className={TH}>Tense (square, opposition)</th></tr></thead>
            <tbody>{ASPECTS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          <strong>Some aspects do not exist.</strong> Mercury stays so close to the Sun that the conjunction is the only major aspect the two can form. With Venus it can form a conjunction or a sextile, never a square, trine or opposition. If a report describes your &quot;Mercury square Venus&quot;, it is wrong.
        </p>
        <p className={P}>
          <strong>Tense does not mean bad.</strong> A square between Mercury and Saturn is often blamed for slow learning. Many people who have it are careful, thorough students. They are just hard on themselves about how they sound.
        </p>
        <p className={P}>
          <strong>No aspects at all?</strong> That is an unaspected Mercury, and about <strong>1 person in 15 (6.5%)</strong> has it. It is read as a mind that runs on its own track: independent, sometimes brilliant, and slow to notice that nobody is following. At the other end, about one in six has four or more. The <Link href="/aspect-calculator" className={A}>aspect calculator</Link> lists yours.
        </p>
      </section>

      <section id="houses">
        <h2 className={H2}>Mercury in the houses</h2>
        <p className={P}>The sign is how your mind works. The house is what it keeps coming back to.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>House</th><th className={TH}>What your mind returns to</th><th className={TH}>Watch for</th></tr></thead>
            <tbody>{HOUSES.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Tradition gives Mercury its &quot;joy&quot; in the 1st house, where the mind is out in the open. The 3rd is its natural home, because that house also covers talk, short trips and siblings.
        </p>
      </section>

      <section id="ruler">
        <h2 className={H2}>Is Mercury your chart ruler?</h2>
        <p className={P}>
          If your <Link href="/rising-sign" className={A}>rising sign</Link> is <strong>Gemini or Virgo</strong>, Mercury rules your whole chart. Its sign, house and aspects then say more about you than usual, and people tend to meet your mind first. If your Sun or Moon is in Gemini or Virgo, Mercury also answers for that part of you. The houses with Gemini and Virgo on them show where you negotiate, write and organise most. The <Link href="/chart-ruler-calculator" className={A}>chart ruler calculator</Link> does this in one step.
        </p>
      </section>

      <section id="retrograde">
        <h2 className={H2}>Were you born with Mercury retrograde?</h2>
        <p className={P}>
          <strong>19.2%</strong> of people were. Astrologers describe a mind that goes over things twice: slower to answer, better at editing, often stronger in writing than in speech. It has nothing to do with bad luck, and it is not the same as the <Link href="/mercury-retrograde" className={A}>Mercury retrograde</Link> periods in the news. There is a pattern here as well. Two thirds of people born with Mercury retrograde have it in their own Sun sign, because Mercury turns back when it passes between the Earth and the Sun. Check yours with the <Link href="/natal-retrograde-calculator" className={A}>natal retrograde calculator</Link>.
        </p>
        <p className={P}>
          <strong>It does not last for ever.</strong> In <Link href="/secondary-progressions-calculator" className={A}>secondary progressions</Link>, a technique that counts each day after birth as a year of life, a retrograde Mercury turns direct at some point. We counted: for half of these people it happens by the age of 12, and for everyone by 25. Astrologers read it as the time when speaking up gets easier. It works the other way too. Of those born with Mercury direct, about a third see it turn retrograde by progression before 30, and more than half before 50, often read as a more reflective period.
        </p>
      </section>

      <section id="combust">
        <h2 className={H2}>Combust and cazimi: Mercury very close to the Sun</h2>
        <p className={P}>
          Traditional astrologers call Mercury <strong>combust</strong> when it is within about 8.5 degrees of the Sun, and say it is burned. That sounds alarming until you count: <strong>one person in four</strong> has it. It is usually read as a mind that finds it hard to step back from itself, with a blind spot for how its words sound to others. Within 17 arcminutes, about a quarter of a degree, the meaning flips. This is <strong>cazimi</strong>, &quot;in the heart of the Sun&quot;, and it is considered a gift for clear thought. Only about <strong>1 person in 120</strong> is born with it. Some lists stretch combustion to 12 or 14 degrees, which would cover even more people, so check which limit a website uses before you worry. Compare the degrees of your Sun and Mercury in the <Link href="/birth-chart" className={A}>birth chart</Link> to see where you stand.
        </p>
        <p className={P}>
          Between 8.5 and 15 degrees, Mercury is <strong>under the beams</strong>: hidden in the glare, but not burned. Another 22% of people have this, and it is read as thinking that goes on behind the scenes. So nearly half of us are born with a Mercury too close to the Sun to be seen easily. Many traditional astrologers also protect a combust Mercury in its own signs, Gemini and Virgo. That covers about one combust Mercury in six.
        </p>
      </section>

      <section id="star">
        <h2 className={H2}>Morning star or evening star Mercury?</h2>
        <p className={P}>
          If Mercury is in an earlier degree or sign than your Sun, it rose before the Sun. Astrologers call this the Promethean type: ideas come fast, and you speak before you have finished thinking. If it is in a later degree or sign, it set after the Sun. That is the Epimethean type: you reflect first and explain well afterwards. The split is almost exactly half and half.
        </p>
        <p className={P}>
          <strong>Speed</strong> is one more clue. Mercury can cover up to 2.2 degrees a day. Four people in ten were born when it was running fast, at more than 1.5 degrees a day, which is read as a quick tongue. About 8% were born when it was moving forward but almost standing still, at less than half a degree a day, which is read as a slow and concentrated mind. About one in eight (12.6%) has Mercury <strong>out of bounds</strong>, further north or south than the Sun ever goes. That is read as thinking outside the usual limits.
        </p>
      </section>

      <section id="famous">
        <h2 className={H2}>Famous Mercury signs, calculated</h2>
        <p className={P}>We checked these dates ourselves. In each case Mercury stayed in the sign all day, so an unknown birth time does not matter.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Name</th><th className={TH}>Born</th><th className={TH}>Sun</th><th className={TH}>Mercury</th></tr></thead>
            <tbody>{FAMOUS.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Darwin and Lincoln were born on the same day, so they share a Mercury sign. One needed twenty years to publish an idea, the other is remembered for a speech of about two minutes. A sign describes a style, not a career.</p>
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
          <li><strong>&quot;Mercury goes round the zodiac in 88 days.&quot;</strong> That is its orbit around the Sun. Seen from Earth it needs about a year, because it travels with the Sun.</li>
          <li><strong>&quot;Mercury is exalted in Aquarius.&quot;</strong> Some modern lists say so. The traditional exaltation is Virgo.</li>
          <li><strong>&quot;Mercury in Pisces means you cannot think clearly.&quot;</strong> It means you think in pictures.</li>
          <li><strong>&quot;Combust Mercury makes you less intelligent.&quot;</strong> A quarter of humanity has it.</li>
        </ul>
        <p className={P}>There is no scientific evidence that Mercury shapes the mind. Use your sign as a way to talk about how you like to be talked to.</p>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Positions come from the Swiss Ephemeris in the tropical zodiac. The percentages use every day from 1 January 1940 to 31 December 2019 at midnight UTC, 29,220 days, and assume births are spread evenly through the year. Early, middle and late in a sign mean the first, second and third ten degrees of the Sun. Rows may not add up to exactly 100 because of rounding. Aspects use orbs of 8 degrees for conjunctions and oppositions, 7 for squares and trines and 4 for sextiles, from Mercury to the Moon and the planets. The birth time test compares each hour of the day with noon and midnight. A long stay is a visit of more than 50 days; none lasted between 50 and 65. Out of bounds means a declination beyond 23.44 degrees.
        </p>
      </section>
    </div>
  );
}
