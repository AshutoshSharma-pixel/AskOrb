import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// sign, what you give yourself to, how you get into focus, what puts the fire out, how to tend it
const SIGNS: [string, string, string, string, string][] = [
  ["Aries", "A cause or skill you started yourself", "Early, alone, before anyone asks for you", "Committees, waiting, adrenaline with no rest", "Put the day off in the diary first"],
  ["Taurus", "Something you can touch: land, food, craft, savings", "The same chair, the same hour, no hurry", "Sudden change, or a habit that has gone stale", "Once a season, change one thing in the routine"],
  ["Gemini", "Words, study, teaching, keeping people informed", "A notebook, a question, a good conversation", "Five projects at once", "Give one of them the first hour of the day"],
  ["Cancer", "Family, a home, people who depend on you", "Quiet rooms and familiar rituals", "Looking after everyone but yourself", "Cook one meal a week only for you"],
  ["Leo", "Creative work, children, performance", "Rehearsal. You love getting it right", "Needing applause to go on", "Make something nobody will see"],
  ["Virgo", "Useful work done properly", "Lists, tools in order, one task at a time", "Correcting for ever", "Set a finishing time and keep it"],
  ["Libra", "A partnership, fairness, beauty", "Working beside someone in silence", "Keeping the peace at your own cost", "Say one thing you want, without a reason"],
  ["Scorpio", "Truth, healing, whatever others avoid", "Total privacy, no interruptions", "Secrets and suspicion", "Tell one trusted person what you are working on"],
  ["Sagittarius", "A belief, a subject, a long journey", "A big reason. Then the hours follow", "Certainty that stops you learning", "Read one good book by someone who disagrees"],
  ["Capricorn", "Building something that lasts", "Deadlines and long plans", "Treating rest as failure", "Guard one hour a week that produces nothing"],
  ["Aquarius", "A community, an idea, the future", "Working for a group from a distance", "Loving people in general and forgetting them in person", "Ring one friend instead of the group chat"],
  ["Pisces", "Art, faith, kindness nobody notices", "Music, water, being left alone", "Disappearing into it", "Fix a start time and an end time"],
];

const FAMOUS: [string, string][] = [
  ["Aries", "Emily Dickinson, Martin Luther King Jr., Rafael Nadal"], ["Taurus", "Mother Teresa, Florence Nightingale, Vincent van Gogh"], ["Gemini", "Nelson Mandela, Frida Kahlo, Steve Jobs"], ["Cancer", "Marie Curie, Queen Elizabeth II"],
  ["Leo", "Bruce Lee"], ["Virgo", "Jane Goodall"], ["Libra", "Serena Williams, Roger Federer"], ["Sagittarius", "Georgia O'Keeffe, Rosalind Franklin, Kobe Bryant"], ["Pisces", "The Dalai Lama, Simone Biles"],
];

const SHARE: [string, string, string][] = [
  ["Aries", "8.8%", "70 days"], ["Taurus", "9.9%", "74 days"], ["Gemini", "10.3%", "73 days"], ["Cancer", "9.8%", "74 days"], ["Leo", "9.2%", "71 days"], ["Virgo", "7.8%", "67 days"],
  ["Libra", "7.9%", "62 days"], ["Scorpio", "6.5%", "62 days"], ["Sagittarius", "7.1%", "58 days"], ["Capricorn", "7.0%", "62 days"], ["Aquarius", "7.8%", "62 days"], ["Pisces", "7.9%", "66 days"],
];

const GAPS: [string, string][] = [
  ["1, 2 or 3 years", "0%"], ["4 years", "5%"], ["5, 9, 14, 23, 28 or 32 years", "0%"], ["11 years", "62%"], ["18 years", "52%"], ["29 years", "89%"], ["40 years", "73%"], ["58 years", "80%"],
];

const HOUSES: [string, string][] = [
  ["1st", "Yourself. People see a dedicated, self-contained person"], ["2nd", "Your skills, tools and income"], ["3rd", "Study, writing, brothers and sisters, neighbours"], ["4th", "The home itself. Family tradition"],
  ["5th", "Creative work, children, a sport or a game"], ["6th", "Daily work, health routines, animals, service"], ["7th", "Marriage or a close working partnership"], ["8th", "Research, crisis work, intimacy, shared money"],
  ["9th", "Faith, travel, teaching, a lifelong subject"], ["10th", "Your career, treated as a calling"], ["11th", "A community or cause"], ["12th", "Private work that few people know about"],
];

const YEARS: [string, string, string][] = [
  ["1960", "Scorpio", "Sagittarius 3 Jan, Capricorn 8 Mar, Aquarius 18 Nov"],
  ["1961", "Aquarius", "Pisces 22 Jan, Aries 25 Mar, Taurus 29 May, Gemini 24 Aug, Taurus 5 Nov"],
  ["1962", "Taurus", "Gemini 9 Mar, Cancer 26 May, Leo 3 Aug, Virgo 11 Oct"],
  ["1963", "Virgo", "Libra 16 Jan, Virgo 13 Feb, Libra 3 Jul, Scorpio 10 Sep, Sagittarius 6 Nov"],
  ["1964", "Sagittarius", "Capricorn 1 Jan, Aquarius 27 Feb, Pisces 3 May"],
  ["1965", "Pisces", "Aries 28 Jan, Taurus 6 Apr, Gemini 13 Jun, Cancer 29 Aug"],
  ["1966", "Cancer", "Gemini 26 Jan, Cancer 7 Mar, Leo 10 Jun, Virgo 16 Aug, Libra 17 Oct, Scorpio 19 Dec"],
  ["1967", "Scorpio", "Sagittarius 22 Mar, Scorpio 16 Apr, Sagittarius 27 Aug, Capricorn 4 Nov"],
  ["1968", "Capricorn", "Aquarius 2 Jan, Pisces 1 Mar, Aries 2 May, Taurus 23 Jul, Aries 10 Oct"],
  ["1969", "Aries", "Taurus 2 Feb, Gemini 22 Apr, Cancer 1 Jul, Leo 11 Sep"],
  ["1970", "Leo", "Virgo 16 Jun, Libra 22 Aug, Scorpio 20 Oct, Sagittarius 16 Dec"],
  ["1971", "Sagittarius", "Capricorn 12 Feb, Aquarius 28 Apr, Capricorn 20 Jul, Aquarius 19 Oct"],
  ["1972", "Aquarius", "Pisces 4 Jan, Aries 9 Mar, Taurus 12 May, Gemini 25 Jul"],
  ["1973", "Gemini", "Cancer 9 May, Leo 18 Jul, Virgo 22 Sep, Libra 2 Dec"],
  ["1974", "Libra", "Scorpio 19 Aug, Sagittarius 20 Oct, Capricorn 15 Dec"],
  ["1975", "Capricorn", "Aquarius 10 Feb, Pisces 11 Apr, Aries 6 Jul, Pisces 27 Aug"],
  ["1976", "Pisces", "Aries 5 Jan, Taurus 21 Mar, Gemini 28 May, Cancer 8 Aug"],
  ["1977", "Cancer", "Leo 21 May, Virgo 30 Jul, Libra 30 Sep, Scorpio 29 Nov"],
  ["1978", "Scorpio", "Sagittarius 2 Feb, Capricorn 12 Oct, Aquarius 16 Dec"],
  ["1979", "Aquarius", "Pisces 13 Feb, Aries 15 Apr, Taurus 24 Jun"],
  ["1980", "Taurus", "Gemini 5 Apr, Cancer 15 Jun, Leo 24 Aug, Virgo 10 Nov"],
  ["1981", "Virgo", "Leo 6 Mar, Virgo 15 May, Libra 4 Aug, Scorpio 3 Oct, Sagittarius 28 Nov"],
  ["1982", "Sagittarius", "Capricorn 24 Jan, Aquarius 26 Mar, Pisces 13 Dec"],
  ["1983", "Pisces", "Aries 21 Feb, Taurus 27 Apr, Gemini 5 Jul"],
  ["1984", "Gemini", "Cancer 19 Apr, Leo 2 Jul, Virgo 5 Sep, Libra 9 Nov"],
  ["1985", "Libra", "Scorpio 28 Jan, Libra 13 Apr, Scorpio 20 Jul, Sagittarius 30 Sep, Capricorn 28 Nov"],
  ["1986", "Capricorn", "Aquarius 23 Jan, Pisces 23 Mar, Aries 30 May"],
  ["1987", "Aries", "Taurus 3 Mar, Gemini 13 May, Cancer 22 Jul, Leo 12 Oct"],
  ["1988", "Leo", "Cancer 27 Jan, Leo 24 Apr, Virgo 13 Jul, Libra 13 Sep, Scorpio 11 Nov"],
  ["1989", "Scorpio", "Sagittarius 9 Jan, Capricorn 19 Mar, Sagittarius 17 Jul, Capricorn 29 Aug, Aquarius 25 Nov"],
  ["1990", "Aquarius", "Pisces 27 Jan, Aries 29 Mar, Taurus 3 Jun, Gemini 9 Sep, Taurus 15 Oct"],
  ["1991", "Taurus", "Gemini 15 Mar, Cancer 31 May, Leo 8 Aug, Virgo 17 Oct"],
  ["1992", "Virgo", "Libra 11 Jul, Scorpio 15 Sep, Sagittarius 11 Nov"],
  ["1993", "Sagittarius", "Capricorn 5 Jan, Aquarius 4 Mar, Pisces 12 May, Aquarius 19 Sep, Pisces 3 Nov"],
  ["1994", "Pisces", "Aries 2 Feb, Taurus 11 Apr, Gemini 18 Jun, Cancer 5 Sep"],
  ["1995", "Cancer", "Gemini 5 Jan, Cancer 22 Mar, Leo 15 Jun, Virgo 21 Aug, Libra 22 Oct, Scorpio 26 Dec"],
  ["1996", "Scorpio", "Sagittarius 5 Sep, Capricorn 9 Nov"],
  ["1997", "Capricorn", "Aquarius 6 Jan, Pisces 5 Mar, Aries 7 May, Taurus 7 Aug, Aries 20 Sep"],
  ["1998", "Aries", "Taurus 9 Feb, Gemini 27 Apr, Cancer 5 Jul, Leo 16 Sep"],
  ["1999", "Leo", "Virgo 23 Jun, Libra 28 Aug, Scorpio 25 Oct, Sagittarius 21 Dec"],
  ["2000", "Sagittarius", "Capricorn 18 Feb, Aquarius 16 May, Capricorn 20 Jun, Aquarius 28 Oct"],
  ["2001", "Aquarius", "Pisces 8 Jan, Aries 13 Mar, Taurus 17 May, Gemini 31 Jul, Taurus 21 Dec"],
  ["2002", "Taurus", "Gemini 9 Feb, Cancer 14 May, Leo 22 Jul, Virgo 27 Sep, Libra 10 Dec"],
  ["2003", "Libra", "Virgo 22 Apr, Libra 30 May, Scorpio 26 Aug, Sagittarius 25 Oct, Capricorn 20 Dec"],
  ["2004", "Capricorn", "Aquarius 14 Feb, Pisces 16 Apr"],
  ["2005", "Pisces", "Aries 11 Jan, Taurus 25 Mar, Gemini 1 Jun, Cancer 13 Aug"],
  ["2006", "Cancer", "Leo 27 May, Virgo 4 Aug, Libra 4 Oct, Scorpio 4 Dec"],
  ["2007", "Scorpio", "Sagittarius 9 Feb, Capricorn 19 Oct, Aquarius 20 Dec"],
  ["2008", "Aquarius", "Pisces 17 Feb, Aries 19 Apr, Taurus 30 Jun, Aries 5 Dec, Taurus 27 Dec"],
  ["2009", "Taurus", "Gemini 9 Apr, Cancer 19 Jun, Leo 28 Aug, Virgo 19 Nov"],
  ["2010", "Virgo", "Leo 16 Feb, Virgo 26 May, Libra 9 Aug, Scorpio 8 Oct, Sagittarius 3 Dec"],
  ["2011", "Sagittarius", "Capricorn 28 Jan, Aquarius 2 Apr, Pisces 20 Dec"],
  ["2012", "Pisces", "Aries 25 Feb, Taurus 30 Apr, Gemini 9 Jul"],
];

export default function VestaSignContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["by-sign", "Vesta in the 12 signs"], ["saturn", "Vesta, Saturn or the Moon?"], ["calling", "Vesta and your calling"], ["famous", "Famous Vesta signs"], ["myth", "The goddess and the Vestals"], ["space", "The asteroid you can touch"], ["share", "Common and rare signs"], ["table", "Vesta signs by year"], ["age", "Same Vesta sign by age gap"], ["houses", "Vesta by house"], ["aspects", "Vesta aspects"], ["love", "Vesta in love"], ["celibacy", "Does Vesta mean celibacy?"], ["burnout", "The shadow side"], ["rules", "Which sign does Vesta rule?"], ["retrograde", "Vesta retrograde"], ["return", "Return and transits"], ["now", "Where is Vesta now?"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What your Vesta sign means in Western astrology</h2>
        <p className={P}>
          Your Vesta sign is the zodiac sign the asteroid Vesta was in when you were born. Vesta was the Roman goddess of the hearth, whose fire was never supposed to go out. In a birth chart she describes <strong>what you devote yourself to and how you concentrate</strong>: the thing you go on doing when nobody is watching, and the conditions you need to do it.
        </p>
        <p className={P}>We calculated Vesta for every day from 1940 to 2019, and found:</p>
        <ul className={UL}>
          <li><strong>Gemini (10.3%)</strong> is the most common Vesta sign and <strong>Scorpio (6.5%)</strong> the rarest. The differences are smaller than for the other three main asteroids.</li>
          <li>A typical stay in a sign is <strong>69 days</strong>. The shortest was 11 and the longest 290.</li>
          <li>Two people born <strong>29 years</strong> apart to the day have the same Vesta sign 89% of the time. Born five years apart, never.</li>
          <li><strong>18.2%</strong> of people were born with Vesta retrograde.</li>
        </ul>
      </section>

      <section id="by-sign">
        <h2 className={H2}>Vesta in the 12 signs: devotion, focus and rest</h2>
        <p className={P}>Find your sign with the calculator above, then read across. The last column matters most, because a fire that is never tended goes out, and one that is never contained burns the house down.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[880px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Vesta in</th><th className={TH}>What you give yourself to</th><th className={TH}>How you focus</th><th className={TH}>What puts the fire out</th><th className={TH}>How to tend it</th></tr></thead>
            <tbody>{SIGNS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="saturn">
        <h2 className={H2}>Vesta, Saturn or the Moon: what is the difference?</h2>
        <p className={P}>All three can keep you up late. The reason is different:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}></th><th className={TH}>The feeling</th><th className={TH}>If you stopped</th></tr></thead>
            <tbody>
              <tr className="border-t border-white/10 align-top"><td className={TD}>Moon</td><td className={TD}>&quot;This makes me feel safe&quot;</td><td className={TD}>You would feel unsettled</td></tr>
              <tr className="border-t border-white/10 align-top"><td className={TD}>Saturn</td><td className={TD}>&quot;I have to do this&quot;</td><td className={TD}>You would feel guilty, and perhaps relieved</td></tr>
              <tr className="border-t border-white/10 align-top"><td className={TD}>Vesta</td><td className={TD}>&quot;This is mine to look after&quot;</td><td className={TD}>You would feel less like yourself</td></tr>
            </tbody>
          </table>
        </div>
        <p className={P}>The question is useful for any commitment you are unsure about. Compare your <Link href="/moon-sign" className={A}>Moon sign</Link>, and see <Link href="/ceres-sign" className={A}>Ceres</Link> for how you look after people. Ceres feeds the family. Vesta keeps the stove lit.</p>
      </section>

      <section id="calling">
        <h2 className={H2}>Vesta and your calling</h2>
        <p className={P}>
          A calling sounds grand, like founding a hospital. Most are small: a garden, a choir, a child who needs more help than others, a language, a shop that opens on time every day for 30 years. Vesta is about the keeping, not the size. Four questions to find yours:
        </p>
        <ol className={OL}>
          <li>What do you do carefully even when you are tired?</li>
          <li>What do you protect from other people&apos;s opinions?</li>
          <li>What did you love at about ten years old that you still do in some form?</li>
          <li>When did you last forget to look at your phone, and what were you doing?</li>
        </ol>
        <p className={P}>
          <strong>Try the Vesta hour.</strong> Choose one hour a week. Same time, same place, one activity, no phone, nobody to impress. After four weeks, ask whether you guarded it or dreaded it. That tells you more than any chart. For work in the outside world, look at your <Link href="/midheaven-calculator" className={A}>Midheaven</Link>.
        </p>
      </section>

      <section id="famous">
        <h2 className={H2}>Famous people and their Vesta signs</h2>
        <p className={P}>We calculated these from published birth dates. Vesta stayed in one sign all day in each case, so the birth time makes no difference.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Vesta in</th><th className={TH}>People</th></tr></thead>
            <tbody>{FAMOUS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>We chose people known for devotion to something, and they are spread over nine signs. That is the honest lesson: no Vesta sign is more devoted than another.</p>
      </section>

      <section id="myth">
        <h2 className={H2}>The goddess Vesta and the Vestal Virgins</h2>
        <p className={P}>
          The Greeks called her Hestia. She was the eldest child of Saturn and the sister of Jupiter, Juno and Ceres. Apollo and Neptune both wanted to marry her. She turned them down and asked to look after the hearth instead. There are almost no stories about her, because she never started any trouble. She was simply thanked first at every meal.
        </p>
        <p className={P}>
          In Rome her fire burned in a round temple in the Forum, tended by up to six priestesses, the Vestals. They were chosen between the ages of six and ten and served for 30 years. By tradition, ten were for learning, ten for doing the work and ten for teaching. They had rights most Roman women did not, such as managing their own property. The price was high: a Vestal who broke her vow of chastity could be buried alive. Afterwards they were free to marry, though few did.
        </p>
        <p className={P}>
          The fire was put out for good in about 394, when the emperor Theodosius closed the old temples. Vesta&apos;s festival, the Vestalia, ran from 7 to 15 June. Her symbol ⚶ shows a flame on an altar. Our word &quot;focus&quot; is simply the Latin for hearth.
        </p>
      </section>

      <section id="space">
        <h2 className={H2}>The asteroid you can touch</h2>
        <p className={P}>
          Heinrich Olbers discovered Vesta in Bremen on 29 March 1807, and let the mathematician Carl Friedrich Gauss choose the name. It is about 525 km across and is the second heaviest body in the asteroid belt after Ceres. It is also the <strong>brightest asteroid in our sky</strong>, and at its best you can just see it without a telescope from a dark place. That suits a goddess of fire.
        </p>
        <p className={P}>
          NASA&apos;s Dawn spacecraft circled Vesta from July 2011 to September 2012 and found a crater almost as wide as the asteroid itself. Pieces from that impact still reach us. Scientists think around 6% of the meteorites found on Earth come from Vesta, so a natural history museum near you may well have a piece of Vesta in a glass case.
        </p>
      </section>

      <section id="share">
        <h2 className={H2}>The most common and rarest Vesta signs</h2>
        <p className={P}>Share of all days from 1940 to 2019. Vesta moves a little more slowly from Aries to Leo, so more people are born with it there.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Vesta in</th><th className={TH}>Share of births</th><th className={TH}>Typical stay</th></tr></thead>
            <tbody>{SHARE.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>78% of visits to a sign last 90 days or less. A visit that includes a retrograde can last eight or nine months. For example, Vesta was in Pisces from April 2004 to January 2005.</p>
      </section>

      <section id="table">
        <h2 className={H2}>Vesta sign table: 1960 to 2012</h2>
        <p className={P}>Start with the sign on 1 January, then follow the changes to your birthday. Dates are in UTC, so use the calculator if you were born on or next to one of them. When a sign appears twice, Vesta went back into it during a retrograde.</p>
        <div className="mt-4 max-h-[480px] overflow-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Year</th><th className={TH}>On 1 January</th><th className={TH}>Then moves to</th></tr></thead>
            <tbody>{YEARS.map((r) => <tr key={r[0]} className="border-t border-white/10 align-top">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="age">
        <h2 className={H2}>Do people the same age share a Vesta sign?</h2>
        <p className={P}>Only if they were born within a few weeks of each other. After 30 days, 67% still match. After 60 days it is 37%, and after 90 days 25%. With whole years between two birthdays, the pattern is odd:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[360px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>Same birthday, born this far apart</th><th className={TH}>Same Vesta sign</th></tr></thead>
            <tbody>{GAPS.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className={P}>The reason is simple arithmetic. Vesta needs 3.63 years for one orbit, and eight orbits take almost exactly 29 years. For any two people picked at random, the chance of a match is 8.5%.</p>
      </section>

      <section id="houses">
        <h2 className={H2}>Vesta in the houses</h2>
        <p className={P}>The house shows where you put the fire. Add your birth time and city in the calculator above to see it. For your planets and all twelve houses, use the <Link href="/birth-chart" className={A}>birth chart calculator</Link>.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className={TH}>House</th><th className={TH}>What you tend</th></tr></thead>
            <tbody>{HOUSES.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="aspects">
        <h2 className={H2}>Vesta aspects in the birth chart</h2>
        <p className={P}>Allow three degrees for the Sun, Moon and Ascendant, and two for the others.</p>
        <ul className={UL}>
          <li><strong>Vesta and Sun:</strong> your work and your identity are hard to separate. The two are within three degrees in 2.4% of births.</li>
          <li><strong>Vesta and Moon:</strong> home is sacred, and you need time alone in it.</li>
          <li><strong>Vesta and Mercury:</strong> deep concentration. You prefer one subject to ten.</li>
          <li><strong>Vesta and Venus:</strong> you love seriously or not at all.</li>
          <li><strong>Vesta and Mars:</strong> all your energy goes into one aim.</li>
          <li><strong>Vesta and Jupiter:</strong> faith, teaching, generous service.</li>
          <li><strong>Vesta and Saturn:</strong> great stamina and a harsh inner judge. Good enough really is enough.</li>
          <li><strong>Vesta and Uranus:</strong> devotion to change. Your calling may switch without warning.</li>
          <li><strong>Vesta and Neptune:</strong> art and prayer, with an ideal nobody can reach.</li>
          <li><strong>Vesta and Pluto:</strong> total commitment. Learn to stop before you are empty.</li>
        </ul>
      </section>

      <section id="love">
        <h2 className={H2}>Vesta in love and synastry</h2>
        <p className={P}>
          Vesta shows the part of you that stays yours in a relationship. Partners sometimes take this for coldness. It is more like a room with the door half closed. The kindest thing you can say to someone with a strong Vesta is &quot;take your time, I will be here&quot;. The worst is to laugh at the thing they care about.
        </p>
        <p className={P}>
          In synastry, one person&apos;s Vesta on the other&apos;s Sun, Moon, Venus or Mars suggests loyalty and a shared purpose. With hard aspects, one person&apos;s calling can compete with the other&apos;s need for attention. We tested 20,000 random pairs and found such a conjunction, within three degrees, in <strong>12.2%</strong>, about one in eight. If that is you, agree on two things in advance: which time is for work and which is for us.
        </p>
        <p className={P}>For commitment itself, look at your <Link href="/juno-sign" className={A}>Juno sign</Link> and the <Link href="/compatibility-calculator" className={A}>compatibility calculator</Link>.</p>
      </section>

      <section id="celibacy">
        <h2 className={H2}>Does Vesta mean celibacy?</h2>
        <p className={P}>
          No. The Vestals took a vow of chastity, so some books connect Vesta with going without sex, and others with sex as something sacred. Neither can be read from a sign. A better modern reading is <strong>choice</strong>: what you do with your body and your time belongs to you. Some people with a strong Vesta are happily single for long periods. Others have been with the same partner for 40 years.
        </p>
      </section>

      <section id="burnout">
        <h2 className={H2}>The shadow side: when devotion burns you out</h2>
        <ol className={OL}>
          <li><strong>Overwork that feels noble.</strong> You miss dinners for a good cause. They are still missed dinners.</li>
          <li><strong>Hiding.</strong> The work becomes the place where nobody can ask you anything.</li>
          <li><strong>Purity.</strong> Only one way is right, and other people keep doing it wrong.</li>
          <li><strong>Silent resentment.</strong> You gave more than anyone asked for, and nobody noticed.</li>
        </ol>
        <p className={P}>Remember that the Vestals worked in turns. Nobody watched the fire alone all night for 30 years. Name one person who could take a turn. And if you have been exhausted for weeks, talk to a doctor. That is not something to solve with a chart.</p>
      </section>

      <section id="rules">
        <h2 className={H2}>Which sign does Vesta rule?</h2>
        <p className={P}>
          There is no official answer, because asteroids were unknown when the rulers were chosen. Most astrologers who give Vesta a sign choose <strong>Virgo</strong>, for careful service, and some add <strong>Scorpio</strong>, for intensity. This site keeps the usual rulers and reads Vesta as an extra layer.
        </p>
      </section>

      <section id="retrograde">
        <h2 className={H2}>Born with Vesta retrograde</h2>
        <p className={P}>
          Vesta was retrograde for <strong>18.2%</strong> of births. Astrologers read it as devotion turned inward. You may keep quiet about what matters most to you, come to your calling late, or need to give up someone else&apos;s idea of duty first.
        </p>
        <p className={P}>
          Your Sun sign is a clue. If Vesta is in the sign opposite your Sun, it is always retrograde. Five signs away it is 96%, four signs away 26%. Three signs or closer, never.
        </p>
      </section>

      <section id="return">
        <h2 className={H2}>Vesta return and transits</h2>
        <p className={P}>
          Vesta comes back to its birth position about every 3.6 years, close to the ages of <strong>3.6, 7.2, 10.9, 14.5 and 18.1</strong>. It gets there in one pass 92% of the time. Treat it as a review: is the thing I look after still alive, or am I guarding ashes?
        </p>
        <p className={P}>
          A Vesta transit to one of your planets usually lasts about five or six days, and up to three weeks near a retrograde. It is a good time for a retreat, an exam, finishing a long piece of work or keeping a promise to yourself. The effect is subtle at most.
        </p>
      </section>

      <section id="now">
        <h2 className={H2}>Where is Vesta now? Vesta dates for 2026 to 2028</h2>
        <ul className={UL}>
          <li><strong>Vesta in Aries</strong> from 13 May 2026 to 16 February 2027.</li>
          <li><strong>2027:</strong> Taurus from 16 February, Gemini 1 May, Cancer 10 July, Leo 22 September.</li>
          <li><strong>2028:</strong> Virgo from 28 June, Libra 1 September, Scorpio 29 October, Sagittarius 26 December.</li>
          <li><strong>Vesta retrograde:</strong> the last one ended on 28 November 2026. The next runs from 15 December 2027 to 19 March 2028, from 18° to 3° Leo.</li>
        </ul>
        <p className={P}>Retrogrades come roughly every 17 months and last 12 to 14 weeks.</p>
      </section>

      <section id="myths">
        <h2 className={H2}>Vesta myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;Vesta is about housework.&quot;</strong> The hearth was the centre of the house, not a chore. Vesta is about what is central to you.</li>
          <li><strong>&quot;Vesta means you will be alone.&quot;</strong> It describes a need for some time alone, not a future without love.</li>
          <li><strong>&quot;Vesta spends three or four months in each sign.&quot;</strong> That is the average. The typical stay is shorter, 69 days, and a few very long ones pull the average up.</li>
          <li><strong>&quot;Vesta orbits the Sun in 3.26 years.&quot;</strong> The figure is 3.63 years. The digits get swapped.</li>
        </ul>
        <p className={P}>No scientific study shows that an asteroid gives anyone a vocation. Use your Vesta sign as a good question about where your attention goes, and trust your own answer over ours.</p>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Positions come from the Swiss Ephemeris in the tropical zodiac. Percentages use every day from 1 January 1940 to 31 December 2019 at midnight UTC, 29,220 days, and assume births are spread evenly through the year. Typical stays are medians from 324 complete visits. The 20,000 pairs were random birth dates from the same period.
        </p>
      </section>
    </div>
  );
}
