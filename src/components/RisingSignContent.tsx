import Link from "next/link";
import { ZODIAC } from "@/lib/zodiac";
import { RISE_TIMES, RISE_BY_SUN_NY, RISE_BY_SUN_LONDON, RISE_SPAN } from "@/lib/risingData";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const A = "underline underline-offset-4";

const SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
const ord = (n: number) => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10 < 4 ? n % 10 : 0]);
const opp = (s: string) => SIGNS[(SIGNS.indexOf(s) + 6) % 12];

const RULERS: Record<string, [string, string]> = {
  Aries: ["Mars", "Mars"], Taurus: ["Venus", "Venus"], Gemini: ["Mercury", "Mercury"], Cancer: ["Moon", "Moon"], Leo: ["Sun", "Sun"], Virgo: ["Mercury", "Mercury"],
  Libra: ["Venus", "Venus"], Scorpio: ["Mars", "Pluto"], Sagittarius: ["Jupiter", "Jupiter"], Capricorn: ["Saturn", "Saturn"], Aquarius: ["Saturn", "Uranus"], Pisces: ["Jupiter", "Neptune"],
};

const BY_SIGN: Record<string, string> = {
  Aries: "Aries rising meets the world head on. People notice the speed first: quick movement, direct speech, a readiness to start before everything is planned. The face and posture often look forward and alert, and the manner can read as bold or blunt even when you feel casual. The strength is initiative and courage in new situations. The thing to watch is impatience, since the first move is not always the best one. Mars, your chart ruler, shows where that drive goes, and its house is worth reading closely.",
  Taurus: "Taurus rising comes across as calm, steady and grounded. You tend to move at your own pace, speak after thinking, and give an impression of reliability and good taste. Many people with this Ascendant have a pleasant voice, a strong build or an easy physical presence. The strength is patience and the ability to make a space feel safe. The thing to watch is stubbornness, because a slow start can look like refusal. Venus rules the chart, so comfort, money and pleasure are the lens through which you meet new situations.",
  Gemini: "Gemini rising is quick, curious and talkative. Hands, eyes and expressions are active, and people often meet you through a question, a joke or a piece of information. You adapt your tone to the room without effort and can look younger than your age. The strength is communication and the ability to connect different people. The thing to watch is scattered energy and a first impression that is lighter than what you actually feel. Mercury is your chart ruler, so how you learn, write and talk shapes the whole chart.",
  Cancer: "Cancer rising is protective, receptive and often hard to read at first, with a soft face and a tendency to hold back until you feel safe. People sense warmth and a caretaking quality quickly, and your mood shows more than you intend. The strength is intuition and a natural ability to make others feel looked after. The thing to watch is guardedness, a shell that can look like coldness. The Moon is your chart ruler, so its sign, house and phase colour how you meet life.",
  Leo: "Leo rising has presence. People notice you when you enter a room, whether you want them to or not, because of the posture, the warmth, the voice or the way you hold attention. There is usually generosity and a sense of drama, and a need to be taken seriously. The strength is warmth, loyalty and creative confidence. The thing to watch is pride, which can look like vanity when you are really hoping to be appreciated. The Sun is your chart ruler, so your Sun sign carries extra weight in how your chart works.",
  Virgo: "Virgo rising looks careful, observant and tidy, with an alert, slightly reserved first impression. You notice details quickly and tend to offer help in practical ways. People often read you as capable and modest, and sometimes as shy or critical. The strength is skill, reliability and discernment. The thing to watch is self-criticism and over-analysing a situation before you step into it. Mercury is your chart ruler, so your daily habits, work and way of thinking are central to the chart.",
  Libra: "Libra rising is graceful, polite and socially easy. People often describe a pleasant face, a balanced manner and an instinct for making others comfortable. You read the room and soften conflict, and you tend to look put together. The strength is diplomacy, taste and a gift for partnership. The thing to watch is indecision and smoothing things over so much that your own opinion disappears. Venus is your chart ruler, so love, aesthetics and agreement are the lens through which you meet life.",
  Scorpio: "Scorpio rising is intense, private and magnetic. The eyes and the stillness are often the first thing people notice, along with the sense that you are taking in more than you say. Trust is earned slowly and you can seem formidable before people know you. The strength is depth, resilience and the ability to see through a performance. The thing to watch is secrecy and testing people. Mars and Pluto are the traditional and modern rulers, so read both when you study your chart ruler.",
  Sagittarius: "Sagittarius rising is open, frank and energetic, with a friendly, adventurous first impression. You tend to be tall in bearing if not in height, quick to laugh and happy to start a conversation with a stranger. The strength is optimism, honesty and a hunger for meaning and new places. The thing to watch is tactlessness and over-promising. Jupiter is your chart ruler, so travel, study, belief and growth shape how the whole chart plays out.",
  Capricorn: "Capricorn rising looks composed, serious and older than your years early on, and often grows more relaxed with age. People meet competence first: a measured voice, a direct gaze, a sense that you take responsibility seriously. The strength is discipline, patience and long-term thinking. The thing to watch is guardedness and holding yourself to a harsh standard. Saturn is your chart ruler, so structure, time and commitment are the lens through which you meet the world.",
  Aquarius: "Aquarius rising is friendly but a little apart, with an individual style and an interest in ideas over small talk. People often describe you as unusual, cool or hard to categorise, and you can seem at ease with a wide range of people. The strength is originality, independence and a tolerant mind. The thing to watch is detachment, which can look like disinterest. Saturn and Uranus are the traditional and modern rulers, so read the sign and house of both.",
  Pisces: "Pisces rising is gentle, dreamy and receptive, with soft eyes and a manner that adapts to whoever is in front of you. People sense sensitivity and imagination, and you may absorb the mood of a room without realising it. The strength is compassion, creativity and intuition. The thing to watch is blurry boundaries and escapism when things get hard. Jupiter and Neptune are the traditional and modern rulers, so check where both sit in your chart.",
};

const COMBOS: [string, string][] = [
  ["Same sign (for example Leo Sun and Leo rising)", "The inner and outer self point the same way, so what people see matches what you feel. Many describe themselves as a strong example of the sign. The risk is having no contrast to balance the traits."],
  ["Same element (for example Aries Sun and Leo rising)", "Fire, earth, air or water on both sides gives a shared way of meeting life. The two parts work well together, and the differences between the signs add detail rather than conflict."],
  ["Opposite signs (for example Gemini Sun and Sagittarius rising)", "The Sun sign sits opposite the Ascendant. You were born close to sunset, with the Sun on the Descendant. This pairing often feels like a pull between the self you show and the self you are developing, and many people grow into it."],
  ["Contrasting elements (for example Virgo Sun and Leo rising)", "People may expect something different from what you deliver. A Leo-rising Virgo can look confident and warm and then turn out to be quiet and exacting once you know them, and a Virgo-rising Leo can seem reserved before the warmth shows up."],
];

const HOUSE_NOTE: [string, string][] = [
  ["Ascendant (ASC)", "The eastern horizon and the start of the 1st house. Self, body, first impressions and how you begin things."],
  ["Descendant (DSC)", "The western horizon, always the sign opposite your Ascendant, and the start of the 7th house. Partnerships and what you look for in others."],
  ["Midheaven (MC)", "The highest point of the chart and the usual start of the 10th house. Career, public role and reputation."],
  ["Imum Coeli (IC)", "The lowest point, opposite the Midheaven, and the start of the 4th house. Home, roots and the private base of your life."],
];

function SunTable({ rows }: { rows: { sun: string; rising: string[] }[] }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[820px] text-xs sm:text-sm">
        <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Sun sign</th>{RISE_TIMES.map((t) => <th key={t} className="pr-3 font-normal">{t}</th>)}</tr></thead>
        <tbody>{rows.map((r) => (
          <tr key={r.sun} className="border-t border-white/10"><td className="py-1.5 pr-3 text-white">{r.sun}</td>{r.rising.map((x, i) => <td key={i} className="pr-3">{x}</td>)}</tr>
        ))}</tbody>
      </table>
    </div>
  );
}

const DUR: string[][] = [
  ["Aries", "1 h 50", "1 h 11", "52 min", "29 min", "2 h 22"],
  ["Taurus", "1 h 58", "1 h 26", "1 h 09", "44 min", "2 h 25"],
  ["Gemini", "2 h 08", "1 h 54", "1 h 46", "1 h 32", "2 h 19"],
  ["Cancer", "2 h 09", "2 h 22", "2 h 31", "2 h 45", "1 h 58"],
  ["Leo", "2 h 00", "2 h 33", "2 h 50", "3 h 14", "1 h 33"],
  ["Virgo", "1 h 52", "2 h 31", "2 h 50", "3 h 13", "1 h 20"],
  ["Libra", "1 h 52", "2 h 32", "2 h 50", "3 h 13", "1 h 20"],
  ["Scorpio", "2 h 00", "2 h 33", "2 h 50", "3 h 14", "1 h 34"],
  ["Sagittarius", "2 h 09", "2 h 22", "2 h 31", "2 h 45", "1 h 58"],
  ["Capricorn", "2 h 08", "1 h 54", "1 h 46", "1 h 32", "2 h 19"],
  ["Aquarius", "1 h 58", "1 h 26", "1 h 09", "44 min", "2 h 25"],
  ["Pisces", "1 h 50", "1 h 11", "52 min", "30 min", "2 h 23"],
];
const RPLANET: string[][] = [
  ["Sun", "Visible, self-assured, hard to overlook. You were born close to sunrise", "Being on show even when tired"],
  ["Moon", "Feelings show on the face. People confide in you quickly", "Taking on the mood of the room"],
  ["Mercury", "Quick, talkative, curious, often younger looking", "Restlessness, talking over the feeling"],
  ["Venus", "Charm, taste, an easy first impression", "Needing to be liked"],
  ["Mars", "Energy, directness, a competitive edge", "Seeming cross when you are only in a hurry"],
  ["Jupiter", "Warmth, humour, a big presence", "Overpromising"],
  ["Saturn", "Serious, capable, older than your years when young", "Looking distant or severe"],
  ["Uranus", "Original, unpredictable, ahead of the group", "Feeling like an outsider"],
  ["Neptune", "Soft, dreamy, hard to pin down", "Others projecting their wishes on you"],
  ["Pluto", "Intense, private, strong eye contact", "People being wary before they know you"],
];
const SEVENTH: string[][] = [
  ["Aries", "Libra", "Venus", "Someone fair, calm and willing to talk it through"],
  ["Taurus", "Scorpio", "Mars, Pluto", "Depth, passion and complete honesty"],
  ["Gemini", "Sagittarius", "Jupiter", "Adventure, humour and a wider view"],
  ["Cancer", "Capricorn", "Saturn", "Steadiness, commitment, someone who delivers"],
  ["Leo", "Aquarius", "Saturn, Uranus", "Independence and a mind of their own"],
  ["Virgo", "Pisces", "Jupiter, Neptune", "Kindness, imagination and room to be imperfect"],
  ["Libra", "Aries", "Mars", "Courage, initiative and plain speaking"],
  ["Scorpio", "Taurus", "Venus", "Calm, loyalty and simple pleasures"],
  ["Sagittarius", "Gemini", "Mercury", "Conversation, curiosity and play"],
  ["Capricorn", "Cancer", "Moon", "Warmth, care and a real home life"],
  ["Aquarius", "Leo", "Sun", "Heart, loyalty and generous affection"],
  ["Pisces", "Virgo", "Mercury", "Order, practical help and reliability"],
];
const RULERHOUSE: string[][] = [
  ["1st", "Self and body", "You are your own project. Strong, direct expression of the sign"],
  ["2nd", "Money and worth", "Life keeps returning to earning, owning and self-respect"],
  ["3rd", "Speech, siblings, local life", "You find yourself by talking, writing and moving about"],
  ["4th", "Home and family", "Roots, property and private life come first"],
  ["5th", "Creativity, romance, children", "Play, art and love affairs carry the story"],
  ["6th", "Work and health", "Skill, service and daily habits shape you"],
  ["7th", "Partnership", "You learn who you are through other people"],
  ["8th", "Shared resources, intimacy", "Trust, change and other people's money"],
  ["9th", "Travel, study, belief", "You go further away to understand things"],
  ["10th", "Career and reputation", "Public role and ambition lead the way"],
  ["11th", "Friends and groups", "Networks, causes and long hopes matter most"],
  ["12th", "Solitude and the inner life", "Private work, rest and imagination"],
];
const RFAMOUS: string[][] = [
  ["Marilyn Monroe", "1 June 1926, 9:30 am, Los Angeles", "Leo, 13°", "Gemini"],
  ["Queen Elizabeth II", "21 April 1926, 2:40 am, London", "Capricorn, 21°", "Taurus"],
  ["Barack Obama", "4 August 1961, 7:24 pm, Honolulu", "Aquarius, 18°", "Leo"],
  ["Prince William", "21 June 1982, 9:03 pm, London", "Sagittarius, 27°", "Cancer"],
  ["Albert Einstein", "14 March 1879, 11:30 am, Ulm", "Cancer, 11°", "Pisces"],
  ["Frida Kahlo", "6 July 1907, 8:30 am, Mexico City", "Leo, 23°", "Cancer"],
  ["Vincent van Gogh", "30 March 1853, 11:00 am, Zundert", "Cancer, 21°", "Aries"],
];

export default function RisingSignContent() {
  const slug = (n: string) => ZODIAC.find((z) => z.name === n)?.slug ?? n.toLowerCase();
  return (
    <>
      <nav aria-label="On this page" className="no-print mt-12 flex flex-wrap gap-2 text-sm">
        {[["#quick-answer", "At a glance"], ["#what-is", "What it is"], ["#how-to-find", "How to find it"], ["#example", "Worked example"], ["#chart-position", "On your chart"], ["#no-time", "No birth time"], ["#by-sun-time", "By Sun sign and time"], ["#error", "Timing errors"], ["#differ", "Why results differ"], ["#durations", "Rarest signs"], ["#by-sign", "Each rising sign"], ["#planets", "Planets rising"], ["#sun-vs-rising", "Sun vs rising"], ["#ruler", "Chart ruler"], ["#compatibility", "Love and compatibility"], ["#modifiers", "What modifies it"], ["#progressed", "Progressed Ascendant"], ["#famous", "Famous examples"], ["#transits", "Saturn in Aries"], ["#angles", "The four angles"], ["#houses", "Houses"], ["#myths", "Myths"], ["#method", "How it is calculated"]].map(([h, l]) => (
          <a key={h} href={h} className="rounded-full border border-[var(--line)] bg-white/5 px-3.5 py-1 hover:border-white/30">{l}</a>
        ))}
      </nav>

      <section id="quick-answer" className="mt-12" aria-label="Quick answer">
        <h2 className={H2}>Rising sign at a glance</h2>
        <p className={P}><strong className="text-white">Your rising sign, also called your Ascendant, is the zodiac sign on the eastern horizon at the exact time and place you were born.</strong> It needs three inputs: birth date, birth time and birth city. Your Sun sign needs only the date, and your Moon sign usually needs only the date as well, which is why the rising sign is the one people most often cannot find.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <tbody>
              {[["Also called", "Ascendant, ASC, AC, rising"], ["What you need", "Birth date, exact birth time, birth city"], ["How often it changes", "Roughly every two hours, 12 times a day"], ["Speed", "About 1 degree every 4 minutes on average"], ["Opposite point", `The Descendant, always the opposite sign (Aries rising, Libra Descendant)`], ["Where it sits on a chart", "The 9 o'clock position, at the start of the 1st house"], ["Without a birth time", "No single answer, but you can see every possible sign for your date and place"]].map(([a, b]) => (
                <tr key={a} className="border-t border-white/10"><td className="py-2 pr-4 text-[var(--muted)]">{a}</td><td className="py-2">{b}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="what-is" className="mt-12">
        <h2 className={H2}>What is a rising sign?</h2>
        <p className={P}>Because the Earth turns once a day, the whole zodiac passes over the eastern horizon in 24 hours. At any moment one sign is just coming over that horizon, and one particular degree of it is exactly on the line. That degree is your Ascendant, and the sign it falls in is your rising sign. Astrologers use both words for the same point: &quot;rising sign&quot; is the everyday term and &quot;Ascendant&quot; is the chart term.</p>
        <p className={P}>The Ascendant is not a planet. It is a calculated point, like the Midheaven, and it is the only part of a birth chart that is fixed by the combination of time and place rather than by the sky alone. Two people born on the same day in the same hospital a few hours apart have almost identical planets and completely different rising signs, which is why the Ascendant is the part of the chart that makes it feel personal.</p>
        <p className={P}>In Western astrology the Ascendant is read as your approach to life: how you meet new situations, how you move and speak before people know you, and the filter other people use to form a first impression. It also opens the 1st house and, in most house systems, sets the position of every other house. If you want the full picture, the <Link className={A} href="/big-3">Big 3 calculator</Link> puts your Sun, Moon and rising sign together, and the <Link className={A} href="/birth-chart">birth chart calculator</Link> shows the whole wheel.</p>
      </section>

      <section id="how-to-find" className="mt-12">
        <h2 className={H2}>How to find your rising sign</h2>
        <p className={P}>The method takes about a minute once you have your birth details.</p>
        <ol className="mt-3 list-decimal space-y-3 pl-6 leading-[1.8] text-[#d8d3e6]">
          <li><strong className="text-white">Find your birth time.</strong> A birth certificate is the best source, but whether it shows the time depends on where you were born and which copy you hold. In the United States the time is usually on the full or long-form certified copy and left off the short-form or abstract copy, so ask your state vital records office for the full version. In England and Wales the certificate normally leaves the time out unless the birth was one of a twin or triplet set (see the <a className={A} href="https://www.gov.uk/government/publications/family-tree-guide-to-birth-certificates/guide-to-birth-certificates-accessible-version" target="_blank" rel="noopener noreferrer">GOV.UK guide to birth certificates</a>), and Scottish certificates generally do show it. Where the certificate does not, the hospital or midwife record is the next best source, then a baby book or a parent&apos;s note from the time. Rules differ by country and by year, so check with the registry that holds your record.</li>
          <li><strong className="text-white">Enter the place you were born, not where you grew up.</strong> The Ascendant depends on latitude and longitude, so a different city can mean a different sign. Pick the right country and region if the city name is common.</li>
          <li><strong className="text-white">Use the local clock time on the record.</strong> Enter the time as written, with the right AM or PM. Do not convert it yourself. The calculator applies the time zone and daylight saving rules that were in force at that place and date.</li>
          <li><strong className="text-white">Read the sign and the degree.</strong> The sign is your rising sign. The degree matters too: an Ascendant at 0 or 29 degrees is close to a neighbouring sign, so any doubt about the time matters more.</li>
        </ol>
        <p className={P}>On a chart wheel you can also find it by sight. Look at the left side of the wheel, the 9 o&apos;clock position, for the label ASC or AC. The sign symbol on that line is the rising sign.</p>
      </section>

      <section id="example" className="mt-12">
        <h2 className={H2}>Worked example: same birthday, six different rising signs</h2>
        <p className={P}>Take six people born in New York on 15 July 1995. All six have a Cancer Sun, since the Sun was at about 22 degrees of Cancer that day. The only thing that differs is the local clock time on their birth records, and it changes the rising sign, the house layout and with it the whole feel of the chart.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Born at</th><th className="pr-3 font-normal">Rising sign</th><th className="pr-3 font-normal">Descendant</th><th className="pr-3 font-normal">Chart ruler (traditional)</th></tr></thead>
            <tbody>
              {[["5:00 am", "Cancer"], ["7:00 am", "Leo"], ["10:00 am", "Virgo"], ["3:00 pm", "Scorpio"], ["6:00 pm", "Sagittarius"], ["9:00 pm", "Aquarius"]].map(([t, sg]) => (
                <tr key={t} className="border-t border-white/10"><td className="py-2 pr-3 text-[var(--muted)]">{t}</td><td className="pr-3">{sg}</td><td className="pr-3">{opp(sg)}</td><td className="pr-3">{RULERS[sg][0]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>Same Sun sign, same date, six Ascendants, six different chart rulers. The 5 am birth has Cancer rising and the Moon as chart ruler, with the Cancer Sun in the 1st house of whole sign houses. The 6 pm Sagittarius has Jupiter as chart ruler and the Cancer Sun in the 8th house of whole sign houses. On paper they share a sign. In a full reading they would sound quite different.</p>
        <p className={P}><strong className="text-white">Would 15 minutes or an hour change your sign?</strong> It depends on the degree. On this day each sign lasts about two to two and a half hours from early morning to mid afternoon, but only about an hour and a half in the evening, so a 15 minute slip usually changes nothing yet an Ascendant within about two degrees of a sign boundary can flip with a 10 minute error. The <a className={A} href="#error">error table below</a> shows the odds for different places, and as a rule of thumb you should treat a time that is rounded to the hour as a range and test both ends of it.</p>
      </section>

      <section id="chart-position" className="mt-12">
        <h2 className={H2}>Where the rising sign sits on your chart</h2>
        <p className={P}>A birth chart is a circle divided into 12 houses. The Ascendant is the line on the left, at 9 o&apos;clock, where the sky meets the eastern horizon. The houses run counter-clockwise from there, so the 1st house sits just below the line and houses 1 to 6 fill the lower half of the chart, below the horizon, while houses 7 to 12 fill the upper half. Planets close to the Ascendant, especially within about five degrees, tend to colour your first impression strongly, and you may hear a planet &quot;rising&quot; when it is just above the horizon.</p>
        <p className={P}>Because the Ascendant is where the 1st house begins, it also decides which sign sits on each house. If you have Cancer rising, Cancer is on the 1st house, Leo on the 2nd (in whole sign houses) and so on. That is why a change of just a few hours in your birth time can rearrange which planets fall in which houses, and why astrologers insist on a good birth time for house-based readings.</p>
      </section>

      <section id="no-time" className="mt-12">
        <h2 className={H2}>Can you find your rising sign without a birth time?</h2>
        <p className={P}><strong className="text-white">Not with certainty.</strong> A date narrows nothing: all twelve signs rise during every day. Any website that gives you one sign with no time is guessing, usually with a noon chart that assumes you were born at midday. A noon chart is a reasonable default for the Sun and for the Moon on most dates, but its Ascendant is just one of twelve possible answers.</p>
        <p className={P}>What you can do is narrow it down. Tick &quot;I don&apos;t know my birth time&quot; in the calculator above and it lists every sign that rose on your birth date at your birthplace, with the local clock times of each. If you know that you were born in the morning, after dark or around midnight, one or two signs usually remain. Then:</p>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-[1.8] text-[#d8d3e6]">
          <li>Ask family, check baby books and hospital or midwife records, and look at early photographs or notes made at the time.</li>
          <li>Request a record from the hospital or the registry office. Many keep the time even if the certificate does not.</li>
          <li>Treat your Sun and Moon signs as the reliable parts of the chart for now. The <Link className={A} href="/moon-sign">Moon sign calculator</Link> tells you when the Moon changed sign on your birth date.</li>
          <li>If you want to go further, an astrologer can offer birth-time rectification. It compares candidate times with the events in your life. It is a useful estimate and it is an estimate, not a record.</li>
        </ul>
        <p className={P}>Be cautious about online &quot;rising sign quizzes&quot; that choose a sign from your looks and personality. They can be a fun way to test a candidate sign, but they work from stereotypes and the answers are not verifiable.</p>
      </section>

      <section id="by-sun-time" className="mt-12">
        <h2 className={H2}>Your rising sign by Sun sign and time of day</h2>
        <p className={P}>If you only know roughly when you were born, this lookup can narrow it down. It follows one simple fact: <strong className="text-white">at sunrise the rising sign is always your Sun sign</strong>, and from there the signs advance one after another through the day. These tables list the rising sign for each Sun sign at the middle of mid-sign dates, at two typical latitudes, in local solar time (the time the Sun is on the meridian at noon, not the clock on the wall). Clock time shifts by up to an hour or more depending on your time zone and daylight saving, so use these as a guide.</p>
        <h3 className="mt-6 font-display text-xl">New York latitude (40.7° N), also close to Madrid, Beijing and Philadelphia</h3>
        <SunTable rows={RISE_BY_SUN_NY} />
        <h3 className="mt-8 font-display text-xl">London latitude (51.5° N), also close to Berlin, Warsaw and Calgary</h3>
        <SunTable rows={RISE_BY_SUN_LONDON} />
        <p className="mt-3 text-xs text-[var(--muted)]">Each column is the rising sign at that hour. Born early or late in your Sun sign (the first or last few days) and the sign can shift one slot earlier or later. A sign can appear twice in a row when it rises slowly, such as Virgo at 40.7° N or Cancer and Sagittarius at 51.5° N. These are our own calculations from the Swiss Ephemeris, not a substitute for the exact calculator.</p>
        <p className={P}>Notice what the tables show. Someone born right at dawn has the same rising sign as their Sun sign. A Sagittarius Sun born around 7 am in New York has Sagittarius rising and Capricorn rising by 9 am, while the same Sun born at 7 pm has Cancer rising. That is why Sun-and-rising combinations feel different from person to person even within a single Sun sign.</p>
      </section>

      <section id="error" className="mt-12">
        <h2 className={H2}>How much does a few minutes of error matter?</h2>
        <p className={P}>The rising sign changes about 12 times a day. Each change is a boundary, and the closer your birth time is to a boundary, the more a small mistake matters. Averaged over the day, the chance that a timing error pushes you into a different sign depends mainly on the size of the error and hardly at all on the latitude:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Place</th><th className="pr-3 font-normal">Shortest sign</th><th className="pr-3 font-normal">Longest sign</th><th className="pr-3 font-normal">Error of 5 min</th><th className="pr-3 font-normal">15 min</th><th className="pr-3 font-normal">30 min</th></tr></thead>
            <tbody>{RISE_SPAN.map((r) => (
              <tr key={r.place} className="border-t border-white/10"><td className="py-1.5 pr-3 text-white">{r.place}</td><td className="pr-3">{r.shortest} min</td><td className="pr-3">{r.longest} min</td><td className="pr-3">{r.err[0]}%</td><td className="pr-3">{r.err[1]}%</td><td className="pr-3">{r.err[2]}%</td></tr>
            ))}</tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-[var(--muted)]">Percentages show the share of birth times for which an uncertainty of that size, in either direction, could change the rising sign. Durations come from our Ascendant calculation across a full day near the March equinox.</p>
        <p className={P}>In plain terms: if your recorded time could be off by 5 minutes either way, the sign is at risk for roughly 1 birth in 12. For 15 minutes either way it is roughly 1 in 4, and for 30 minutes either way about half. Recorded times are often rounded to the nearest 5, 10 or 15 minutes, so check the degree. If your Ascendant is at 28 or 29 degrees of a sign, or at 0 or 1 degree, treat the sign as likely but not certain. If it is in the middle, between 10 and 20 degrees, you have a lot of room.</p>
        <p className={P}>Latitude changes how long each sign lasts rather than how often it changes. Near the equator every sign takes close to two hours. At 51.5 degrees north, as in London, some signs rise in under an hour and others take close to three. At 60 degrees north the range is wider still, with some signs rising in half an hour. The <a className={A} href="#durations">table of durations by sign</a> below shows the full pattern for five cities.</p>
      </section>

      <section id="differ" className="mt-12">
        <h2 className={H2}>Why different calculators give different rising signs</h2>
        <p className={P}>If you have tried two sites and got two answers, the cause is almost always the input, not the maths. These are the usual reasons, in order of how often they happen:</p>
        <ul className="mt-3 list-disc space-y-3 pl-6 leading-[1.8] text-[#d8d3e6]">
          <li><strong className="text-white">AM and PM or a 24 hour clock mix-up.</strong> A 12 hour error produces a completely different Ascendant. 6:30 pm and 6:30 am are not close.</li>
          <li><strong className="text-white">The wrong time zone or daylight saving setting.</strong> One hour of zone error can move you a full sign. The calculator needs the time zone in force where you were born on that date, which historical rules sometimes make surprising. Check that the UTC offset shown matches the birth record.</li>
          <li><strong className="text-white">The wrong birthplace.</strong> A city with the same name in another state or country has a different latitude and longitude. Pick the correct entry from the list.</li>
          <li><strong className="text-white">An unknown time replaced by a default.</strong> Many tools silently use 12:00 noon. If a site never asks about time uncertainty, it is probably doing this.</li>
          <li><strong className="text-white">A different zodiac.</strong> Many Indian-astrology sites use a different zodiac from Western charts and can show a different sign for the same moment. This page uses the tropical zodiac that Western astrology is built on.</li>
          <li><strong className="text-white">Rounding and degree precision.</strong> An Ascendant at 29 degrees 58 minutes can round one way or the other, and a few minutes of difference in the entered time matters here.</li>
          <li><strong className="text-white">Extreme latitudes.</strong> Above about 66.5 degrees north or south, the horizon and the ecliptic can behave oddly, and different tools handle this differently.</li>
        </ul>
        <p className={P}>One thing that does not change the answer is the house system. The Ascendant is the same point whether a chart uses Placidus, Koch, Equal houses or Whole Sign, because it is the definition of the 1st house cusp in all of them. House systems only differ in where the other 11 cusps fall. If you want to compare how they place your planets, the <Link className={A} href="/house-calculator">house calculator</Link> shows both Placidus and Whole Sign.</p>
      </section>


      <section id="durations" className="mt-12">
        <h2 className={H2}>How long each sign rises, and which rising signs are rarest</h2>
        <p className={P}>Rising signs are not shared out equally. The zodiac crosses the horizon at a slant, so some signs come up quickly and others slowly, and the further you are from the equator the bigger the gap. A sign that rises quickly has fewer births. This table shows our own calculation for one full day in March 2026.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Sign</th><th className="py-2 pr-3 font-normal">Singapore (1° N)</th><th className="py-2 pr-3 font-normal">New York (41° N)</th><th className="py-2 pr-3 font-normal">London (52° N)</th><th className="py-2 pr-3 font-normal">Oslo (60° N)</th><th className="py-2 pr-3 font-normal">Sydney (34° S)</th></tr></thead>
            <tbody>{DUR.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={i === 0 ? "py-2 pr-3 text-white" : "py-2 pr-3"}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}><strong className="text-white">In the northern half of the world, Aries and Pisces are the rarest rising signs and Virgo, Libra, Leo and Scorpio the most common.</strong> If births were spread evenly through the day, Aries and Pisces rising would each make up 5.0% of births in New York and 3.6% in London, against 10.6% for Libra in New York and 11.9% in London. In Oslo, Libra rises for more than six times as long as Aries.</p>
        <p className={P}>South of the equator it turns round. In Sydney, Virgo and Libra are the rare ones at 5.6% each, and Taurus and Aquarius the most common at about 10%. So a page that names one rarest rising sign for the whole world is only right for half of it. Rare does not mean special. It only means the horizon moved through that sign quickly.</p>
      </section>

      <section id="by-sign" className="mt-12">
        <h2 className={H2}>The 12 rising signs</h2>
        <p className={P}>These notes describe the rising sign on its own, as the style of first contact. They are generalisations, and a real Ascendant is modified by its degree, its ruler and any planets close to it. Treat them as a starting point rather than a verdict.</p>
        <div className="mt-4 space-y-4">
          {SIGNS.map((s) => (
            <div key={s} className="glass p-5">
              <h3 className="font-display text-xl"><Link className={A} href={`/astrology/${slug(s)}`}>{s} rising</Link></h3>
              <p className="mt-1 text-xs text-[var(--muted)]">Chart ruler {RULERS[s][0] === RULERS[s][1] ? RULERS[s][0] : `${RULERS[s][0]} (traditional) and ${RULERS[s][1]} (modern)`}. Descendant in {opp(s)}.</p>
              <p className={P}>{BY_SIGN[s]}</p>
            </div>
          ))}
        </div>
      </section>


      <section id="planets" className="mt-12">
        <h2 className={H2}>A planet on your Ascendant</h2>
        <p className={P}>If a planet sits close to your Ascendant, it often describes you better than the rising sign does. We checked 40,000 random birth moments in New York. <strong className="text-white">About 1 in 4 (24.7%) had a planet within 5 degrees of the Ascendant, and 35.8% had one within 8 degrees.</strong> Any single planet does it in about 1 chart in 20, so the exact match is personal.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Planet rising</th><th className="py-2 pr-3 font-normal">How it tends to come across</th><th className="py-2 pr-3 font-normal">What to watch</th></tr></thead>
            <tbody>{RPLANET.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={i === 0 ? "py-2 pr-3 text-white" : "py-2 pr-3"}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>The side matters too. A planet just below the horizon, in the 1st house, works in the open: you know it is there and so does everyone else. A planet just above the horizon, in the <Link className={A} href="/guides/12th-house-astrology">12th house</Link>, is often easier for others to see than for you. If friends keep describing something in you that you do not recognise, check that side of the line first. The <Link href="/birth-chart" className={A}>birth chart calculator</Link> shows both.</p>
      </section>

      <section id="sun-vs-rising" className="mt-12">
        <h2 className={H2}>Rising sign vs Sun sign vs Moon sign</h2>
        <p className={P}>Your Sun sign, Moon sign and rising sign are called the Big 3 because together they cover three different layers. A short way to remember it: the Sun is who you are becoming, the Moon is how you feel, and the rising sign is how you arrive. Neither one replaces the others, and none is the &quot;real you&quot; with the others a mask.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal"></th><th className="pr-3 font-normal">Sun sign</th><th className="pr-3 font-normal">Moon sign</th><th className="pr-3 font-normal">Rising sign</th></tr></thead>
            <tbody>
              {[["What it describes", "Core identity, vitality, direction", "Emotions, needs, instincts", "Outward manner, first impression, approach"], ["Needs", "Birth date", "Birth date, sometimes time", "Date, exact time and place"], ["Changes about every", "30 days", "2 to 2.5 days", "2 hours"], ["Reliable without a birth time?", "Yes", "Mostly", "No"]].map((r) => (
                <tr key={r[0]} className="border-t border-white/10"><td className="py-2 pr-3 text-[var(--muted)]">{r[0]}</td>{r.slice(1).map((c, i) => <td key={i} className="pr-3">{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>The way the Sun and rising sign combine is part of what makes people with the same Sun sign feel different. A few common patterns:</p>
        <div className="mt-3 space-y-3">
          {COMBOS.map(([h, b]) => (
            <div key={h} className="glass p-4"><div className="font-medium text-white">{h}</div><p className="mt-1 text-sm leading-relaxed text-[#d8d3e6]">{b}</p></div>
          ))}
        </div>
        <p className={P}>You can look up your Sun sign with the <Link className={A} href="/sun-sign-calculator">Sun sign calculator</Link>, your Moon sign with the <Link className={A} href="/moon-sign">Moon sign calculator</Link> and all three at once with the <Link className={A} href="/big-3">Big 3 calculator</Link>.</p>
        <p className={P}>Many astrologers also read a horoscope for the rising sign alongside the Sun sign, because the rising sign tells you which house a transit lands in. For a given transit, your Sun sign horoscope and your rising sign horoscope describe different areas of life. Whether one is more accurate is a matter of debate and of personal experience, and there is no study that settles it, so reading both is a reasonable choice.</p>
      </section>

      <section id="ruler" className="mt-12">
        <h2 className={H2}>Your chart ruler: the planet that rules your rising sign</h2>
        <p className={P}>The planet that rules your rising sign is called your chart ruler. In many traditions it is treated as the most important planet in the chart, because it is the &quot;lord&quot; of the 1st house. Its sign shows the style, its house shows where your attention goes, and its aspects show what it is connected to. Two people with the same rising sign can have very different charts depending on where that ruler sits.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Rising sign</th><th className="pr-3 font-normal">Traditional ruler</th><th className="pr-3 font-normal">Modern ruler</th><th className="pr-3 font-normal">Descendant</th></tr></thead>
            <tbody>{SIGNS.map((s) => (
              <tr key={s} className="border-t border-white/10"><td className="py-1.5 pr-3 text-white">{s}</td><td className="pr-3">{RULERS[s][0]}</td><td className="pr-3">{RULERS[s][1]}</td><td className="pr-3">{opp(s)}</td></tr>
            ))}</tbody>
          </table>
        </div>
        <p className={P}>Find the exact planet, sign and house with the <Link className={A} href="/chart-ruler-calculator">chart ruler calculator</Link>. Modern rulers apply only to Scorpio, Aquarius and Pisces, where Pluto, Uranus and Neptune were assigned after they were discovered. Many astrologers still use the traditional ruler first and the modern one as a second voice.</p>
        <h3 className="mt-8 font-display text-xl">Your chart ruler in the twelve houses</h3>
        <p className={P}>The rising sign says how you set out, and the house of its ruler says where you are heading. In our sample the ruler landed in each whole sign house between 7.9% and 8.8% of the time, so no placement is unusual.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Ruler in the</th><th className="py-2 pr-3 font-normal">Area of life</th><th className="py-2 pr-3 font-normal">Short reading</th></tr></thead>
            <tbody>{RULERHOUSE.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={i === 0 ? "py-2 pr-3 text-white" : "py-2 pr-3"}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>An older test asks whether the ruler can see the Ascendant. In whole sign houses, a ruler in the 2nd, 6th, 8th or 12th makes no aspect to the rising sign, and about one chart in three is like this. Traditional astrologers compared it to being away from home: you still own the house, but it takes more effort to run it. Modern astrologers read it as a life that develops through a detour, such as money, health, crisis or solitude, rather than head on.</p>
      </section>


      <section id="compatibility" className="mt-12">
        <h2 className={H2}>Rising sign in love: your Descendant and compatibility</h2>
        <p className={P}>The point opposite your Ascendant is the Descendant, the start of the <Link className={A} href="/guides/7th-house-astrology">7th house</Link>, the house of partnership. Many astrologers read it as the qualities you are drawn to because you do not lead with them yourself. Find your rising sign on the left.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Your rising sign</th><th className="py-2 pr-3 font-normal">Descendant</th><th className="py-2 pr-3 font-normal">Ruler of the 7th</th><th className="py-2 pr-3 font-normal">What you tend to look for</th></tr></thead>
            <tbody>{SEVENTH.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={i === 0 ? "py-2 pr-3 text-white" : "py-2 pr-3"}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Between two people, rising signs describe the first meeting. Fire rising signs usually click with air, and earth with water, because the pace matches. The same rising sign feels familiar at once but shares the same blind spots. Opposite rising signs are the strongest version: your Ascendant is their Descendant, so each of you looks like what the other is searching for.</p>
        <p className={P}>That is chemistry, not staying power. An easy first impression says little about how two people handle money, illness or a bad year. No study we know of links rising signs to lasting relationships. For the deeper layers, compare Moon, Venus and Mars with the <Link href="/compatibility-calculator" className={A}>compatibility calculator</Link>.</p>
      </section>

      <section id="modifiers" className="mt-12">
        <h2 className={H2}>What changes how your rising sign shows up</h2>
        <p className={P}>The sign alone is the starting point. Three things adjust it. <strong className="text-white">Planets close to the Ascendant</strong>, especially within about five degrees on either side, add their own tone: Venus near the Ascendant softens almost any sign, and Saturn near it makes the first impression more serious. <strong className="text-white">Aspects to the Ascendant</strong> from other planets add further colour. <strong className="text-white">The chart ruler</strong>, the planet that rules the rising sign, shows where the energy of the Ascendant goes: its sign, its house and its aspects describe how you actually pursue what the Ascendant points to. Use the <Link className={A} href="/chart-ruler-calculator">chart ruler calculator</Link> to find it, and the <Link className={A} href="/birth-chart">birth chart calculator</Link> to see what else sits near your Ascendant.</p>
      </section>


      <section id="progressed" className="mt-12">
        <h2 className={H2}>The progressed Ascendant: does your rising sign ever change?</h2>
        <p className={P}>Your birth Ascendant is fixed for life. In secondary progressions, though, astrologers move the whole chart forward by one day for each year of life, and the Ascendant moves with it, by about a degree a year on average. When it crosses into the next sign, the change is read as a new way of presenting yourself: a different style, a move, a relationship that starts or ends, a new public role.</p>
        <p className={P}>We worked out how often that happens, using 20,000 random birth moments at the latitude of New York. <strong className="text-white">Half of all people have their first change of progressed rising sign by the age of about 15 and a half</strong>, one in ten before they are 4, and nearly everyone by 39. By the age of 80, 56% have had two changes, 27% three and 18% four. If you felt like a different person at a certain age, this is one of the techniques astrologers check. The <Link href="/secondary-progressions-calculator" className={A}>secondary progressions calculator</Link> gives your own date, and it needs an accurate birth time.</p>
      </section>

      <section id="transits" className="mt-12">
        <h2 className={H2}>Saturn in Aries (February 2026 to April 2028) by rising sign</h2>
        <p className={P}>One practical use of the rising sign is to see which area of life a slow transit lands in. Saturn entered Aries on 14 February 2026 and stays there until 13 April 2028 (it also dipped in for a few months in 2025). Using whole sign houses, the house that Aries occupies in your chart depends only on your rising sign:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Rising sign</th><th className="pr-3 font-normal">House of Aries</th></tr></thead>
            <tbody>
              {SIGNS.map((sg, i) => (
                <tr key={sg} className="border-t border-white/10"><td className="py-2 pr-3">{sg}</td><td className="pr-3">{ord(((12 - i) % 12) + 1)} house</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>So Saturn in Aries is a 1st house story for Aries rising, a 10th house (career and public standing) story for Cancer rising, and a 4th house (home and family) story for Capricorn rising. In the Placidus system, house boundaries do not follow sign boundaries, so a planet near the edge of a sign can fall in the neighbouring house. For your own Saturn dates see the <Link className={A} href="/saturn-return-calculator">Saturn return calculator</Link>.</p>
      </section>


      <section id="famous" className="mt-12">
        <h2 className={H2}>Famous rising signs, and why lists disagree</h2>
        <p className={P}>Celebrity lists are the least reliable part of rising sign pages. Comparing the ones people find most often, we saw Marilyn Monroe given as Leo rising on one list and Gemini rising on another, and Barack Obama as both Aquarius and Leo rising. The usual reason is that someone mixed up the Sun sign and the rising sign, or had no birth time at all. These are people with a recorded or officially announced birth time, and we ran each one ourselves.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="py-2 pr-3 font-normal">Name</th><th className="py-2 pr-3 font-normal">Recorded birth</th><th className="py-2 pr-3 font-normal">Rising sign</th><th className="py-2 pr-3 font-normal">Sun sign</th></tr></thead>
            <tbody>{RFAMOUS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={i === 0 ? "py-2 pr-3 text-white" : "py-2 pr-3"}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Notice how often the rising sign and the Sun sign tell different stories. Obama is a Leo by Sun and comes across through cool, thoughtful Aquarius, and his Descendant is Leo. If a list gives you a rising sign with no birth time and no source, treat it as a guess.</p>
      </section>

      <section id="angles" className="mt-12">
        <h2 className={H2}>The Ascendant and the other angles</h2>
        <p className={P}>The Ascendant is one of four angles that form the frame of a chart. They are the most sensitive points in the chart, and planets that sit close to them are often called angular and read as especially visible.</p>
        <div className="mt-4 space-y-3">
          {HOUSE_NOTE.map(([h, b]) => (
            <div key={h} className="glass p-4"><div className="font-medium text-white">{h}</div><p className="mt-1 text-sm leading-relaxed text-[#d8d3e6]">{b}</p></div>
          ))}
        </div>
        <p className={P}>The Ascendant and Descendant are always exactly opposite, so if you have Taurus rising, your Descendant is in Scorpio. The Midheaven sits at a varying distance from the Ascendant, so find it separately with the <Link className={A} href="/midheaven-calculator">Midheaven calculator</Link>.</p>
      </section>

      <section id="houses" className="mt-12">
        <h2 className={H2}>Rising sign and the houses</h2>
        <p className={P}>The rising sign is the first thing every house system needs. With Whole Sign houses, the rising sign occupies the entire 1st house and the next sign takes the 2nd. With quadrant systems such as Placidus, the Ascendant degree is the exact cusp of the 1st house, and the other cusps are calculated from the time and place. Either way, if your rising sign changes, every house in the chart changes with it.</p>
        <p className={P}>That is why astrologers describe the rising sign as the doorway into the chart. It does not tell you what planets you have, but it tells you which areas of life they affect. A Venus in the 7th house means one thing, and a Venus in the 2nd house means another. Without a trustworthy rising sign, house readings have to be treated with care, while sign-based readings of the planets stay valid.</p>
      </section>

      <section id="myths" className="mt-12">
        <h2 className={H2}>Common myths about the rising sign</h2>
        <ul className="mt-3 list-disc space-y-3 pl-6 leading-[1.8] text-[#d8d3e6]">
          <li><strong className="text-white">&quot;It is just a mask.&quot;</strong> Many modern astrologers describe it as a mask. Others read it as the body and the habitual style of living, not just a performance. It is how you move through life, not only how you pretend.</li>
          <li><strong className="text-white">&quot;My rising sign is the same as my birthday sign.&quot;</strong> Sometimes, by chance, around dawn. Generally not. Your birthday gives your Sun sign.</li>
          <li><strong className="text-white">&quot;I can guess it from how I look.&quot;</strong> Appearance descriptions are loose tendencies. Genetics, culture and age matter far more, and most people do not match a single description neatly.</li>
          <li><strong className="text-white">&quot;Twins have the same rising sign.&quot;</strong> Usually, but not always. Twins born a few minutes apart can be on either side of a boundary.</li>
          <li><strong className="text-white">&quot;A noon chart is close enough.&quot;</strong> It is not for the rising sign. A noon chart is just one of twelve possible Ascendants, so it is right about one time in twelve.</li>
          <li><strong className="text-white">&quot;Every sign rises for two hours.&quot;</strong> That is only the average. In London it runs from 52 minutes for Aries to 2 hours 50 minutes for Libra.</li>
          <li><strong className="text-white">&quot;You turn into your rising sign at 30.&quot;</strong> A popular saying with no fixed rule behind it. Some astrologers say the opposite, that the Sun sign gets stronger with age.</li>
          <li><strong className="text-white">&quot;The rising sign decides your destiny.&quot;</strong> It describes a symbolic tendency. It cannot predict an event or determine what a person must become.</li>
        </ul>
      </section>

      <section id="method" className="mt-12">
        <h2 className={H2}>How this calculator works</h2>
        <p className={P}>We take your birth date, time and city, look up the latitude, longitude and the time zone that applied on that date, and convert your local time to Universal Time. We then compute the Ascendant with the Swiss Ephemeris, the same astronomical library used by professional astrology software, using the Western tropical zodiac. The sign is the 30 degree sector the Ascendant falls in, and the degree is shown with it. For the &quot;I don&apos;t know my time&quot; view we repeat the calculation across the whole local day and list each sign with the clock times at which it starts and ends. </p>
        <p className={P}>The sunrise rule gives an easy check on any result: if you were born at sunrise, your rising sign should match your Sun sign. If you want to check your answer elsewhere, make sure the other site uses the same birth place, the same time zone and the tropical zodiac. If you still see a different result, compare the Ascendant degree first and then the time zone used.</p>
      </section>
    </>
  );
}
