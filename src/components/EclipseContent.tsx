import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// date (UTC), type, position, where
const ROWS: [string, string, string, string][] = [
  ["6 Feb 2027", "Annular solar", "17° Aquarius", "Ring in Chile, Argentina, Uruguay and West Africa"],
  ["20 Feb 2027", "Penumbral lunar", "2° Virgo", "UK, Europe and the eastern US. Very faint"],
  ["18 Jul 2027", "Penumbral lunar", "25° Capricorn", "Nothing to see. The shadow barely touches the Moon"],
  ["2 Aug 2027", "Total solar", "9° Leo", "Total in southern Spain, North Africa and Arabia. Partial in the UK and Europe"],
  ["17 Aug 2027", "Penumbral lunar", "24° Aquarius", "The Americas. Very faint"],
  ["12 Jan 2028", "Partial lunar", "21° Cancer", "Americas (evening of the 11th in the US), UK and Europe. A 3% bite"],
  ["26 Jan 2028", "Annular solar", "6° Aquarius", "Ring in northern South America and Spain at sunset"],
  ["6 Jul 2028", "Partial lunar", "15° Capricorn", "Asia, Australia and Africa"],
  ["22 Jul 2028", "Total solar", "29° Cancer", "Total in Australia and New Zealand. 21 July in the US"],
  ["31 Dec 2028", "Total lunar", "10° Cancer", "Asia and Australia. UK and Europe at moonrise"],
  ["14 Jan 2029", "Partial solar", "24° Capricorn", "Most of North America"],
  ["12 Jun 2029", "Partial solar", "21° Gemini", "The far north"],
  ["26 Jun 2029", "Total lunar", "4° Capricorn", "Americas (evening of the 25th in the US). Low before dawn in the UK"],
  ["11 Jul 2029", "Partial solar", "19° Cancer", "Southern Chile and Argentina"],
  ["5 Dec 2029", "Partial solar", "13° Sagittarius", "Antarctica"],
  ["20 Dec 2029", "Total lunar", "29° Gemini", "UK, Europe, Africa and the eastern US"],
  ["1 Jun 2030", "Annular solar", "10° Gemini", "Ring from North Africa and Greece to Japan. Partial in the UK"],
  ["15 Jun 2030", "Partial lunar", "24° Sagittarius", "Asia, Australia and Africa"],
  ["25 Nov 2030", "Total solar", "3° Sagittarius", "Southern Africa and Australia"],
  ["9 Dec 2030", "Penumbral lunar", "17° Gemini", "UK, Europe, Africa and Asia. Very faint"],
];

const AXES: [string, string, string][] = [
  ["Aquarius and Leo", "February 2026 to January 2028", "Belonging to a group against standing out. Friends, community, creativity and recognition"],
  ["Capricorn and Cancer", "July 2027 to July 2029", "Career against home. Responsibility, family, security and who looks after whom"],
  ["Sagittarius and Gemini", "June 2029 to June 2031", "Big beliefs against small facts. Travel, study, news and everyday conversation"],
];

const PER_YEAR: [string, string][] = [["Four", "65 years in 100"], ["Five", "24 years in 100, including 2027 and 2028"], ["Six", "8 years in 100, including 2029"], ["Seven", "3 years in 100: 1973, 1982 and 2038"]];

const TWINS: [string, string, string][] = [
  ["6 Feb 2027, 17° Aquarius", "7 Feb 2008, 17° Aquarius", "A new start with friends, groups or your place in the world"],
  ["20 Feb 2027, 2° Virgo", "21 Feb 2008, 1° Virgo", "Work, health or routines that had to change"],
  ["18 Jul 2027, 25° Capricorn", "No match", "This one opens a new series"],
  ["2 Aug 2027, 9° Leo", "1 Aug 2008, 9° Leo", "Love, children, creative work or confidence"],
  ["17 Aug 2027, 24° Aquarius", "16 Aug 2008, 24° Aquarius", "A friendship, team or plan that reached its end point"],
];

const ZODIAC = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
const houseOf = (rising: number, sign: string) => ((ZODIAC.indexOf(sign) - rising + 12) % 12) + 1;
const ord = (n: number) => n + (n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th");
const RISING: string[] = [
  "Friends and future plans against romance, children and creative work",
  "Career and public role against home and family",
  "Travel, study and beliefs against daily messages, siblings and local life",
  "Shared money and trust against your own income and worth",
  "Partners and contracts against your own identity and body",
  "Work routines and health against rest and privacy",
  "Romance and creativity against friends and long-term hopes",
  "Home and family against career and reputation",
  "Everyday learning and siblings against the bigger journey",
  "Your own money against what you share or owe",
  "You and your direction against the people you commit to",
  "Rest, secrets and closure against daily work and health",
];

export default function EclipseContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["dates", "Dates to 2030"], ["august-2027", "2 August 2027"], ["meaning", "Solar and lunar meaning"], ["nodes", "North and South Node"], ["axes", "The sign cycles"], ["rising", "2027 by rising sign"],
          ["your-chart", "Will it affect you?"], ["repeat", "Look back to 2008"], ["how-many", "How many a year"], ["what-to-do", "What to do"], ["types", "Types of eclipse"], ["lists-differ", "Why lists differ"], ["myths", "Myths checked"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>Eclipse calendar: the short answer</h2>
        <p className={P}>
          There are five eclipses in 2027. Two are solar: an annular eclipse on 6 February in Aquarius and a total eclipse on 2 August in Leo. Three are faint lunar eclipses: 20 February in Virgo, 18 July in Capricorn and 17 August in Aquarius. In Western astrology a solar eclipse is read as a powerful New Moon that opens a chapter, and a lunar eclipse as a powerful Full Moon that closes one.
        </p>
        <p className={P}>We calculated all 449 eclipses from 1950 to 2049, 221 solar and 228 lunar, to separate what is normal from what is rare:</p>
        <ul className={UL}>
          <li>Two years in three have exactly <strong>four</strong> eclipses. 2027 and 2028 have <strong>five</strong> each and 2029 has <strong>six</strong>.</li>
          <li>Eclipse seasons start about <strong>173 days</strong> apart, so they fall some 19 days earlier each year.</li>
          <li>More than three quarters of eclipses repeat after <strong>19 years</strong> at almost the same degree. The 2027 set echoes 2008.</li>
          <li>For a typical chart, any one eclipse has about an <strong>18%</strong> chance of landing within three degrees of a planet, the Rising sign degree or the Midheaven.</li>
        </ul>
      </section>

      <section id="dates">
        <h2 className={H2}>Eclipse dates and signs, 2027 to 2030</h2>
        <p className={P}>Dates are in UTC, with a note where the date differs in the United States. Positions are the tropical degree of the exact New or Full Moon, rounded down.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Date</th><th className={TH}>Eclipse</th><th className={TH}>Sign and degree</th><th className={TH}>Where it can be seen</th></tr></thead>
            <tbody>{ROWS.map(([d, t, s, w]) => <tr key={d} className="border-t border-white/10 align-top"><td className={TD}>{d}</td><td className={TD}>{t.startsWith("Total") ? <strong>{t}</strong> : t}</td><td className={TD}>{s}</td><td className={TD}>{w}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>Astrologers count an eclipse whether or not it is visible where you live, though many give more weight to the ones you can see. For the New and Full Moons in between, use the <Link className={A} href="/moon-phase-calendar">Moon phase calendar</Link>.</p>
      </section>

      <section id="august-2027">
        <h2 className={H2}>The total solar eclipse of 2 August 2027</h2>
        <p className={P}>
          This is the big one. Near Luxor in Egypt the Sun will be completely covered for 6 minutes and 23 seconds, longer than at any eclipse until 2114. The shadow crosses southern Spain, Gibraltar, Morocco, Algeria, Tunisia, Libya, Egypt, Saudi Arabia and Yemen. The peak is at 10:07 UTC, which is just after 1 pm in Egypt.
        </p>
        <ul className={UL}>
          <li><strong>From London:</strong> a partial eclipse from about 9:03 to 10:59 am, with about 42% of the Sun covered at 10 am.</li>
          <li><strong>From Dublin, Paris, Madrid and Rome:</strong> about 36%, 51%, 86% and 74% covered.</li>
          <li><strong>From the United States:</strong> not visible, apart from a brief partial phase at sunrise in the far north-east of Maine.</li>
        </ul>
        <p className={P}>
          In astrology it falls at 9° Leo, less than two degrees from the South Node. Leo is about being seen, and the South Node is about letting go, so the usual reading is the end of performing for approval and the start of something you make because you want to. Never look at a partial or annular eclipse without certified eclipse glasses.
        </p>
      </section>

      <section id="meaning">
        <h2 className={H2}>What solar and lunar eclipses mean in astrology</h2>
        <h3 className={H3}>Solar eclipse: a door opens</h3>
        <p className={P}>The Moon passes in front of the Sun at a New Moon. Traditionally this starts a chapter that takes months to unfold, often through something that happens to you rather than something you planned. A job offer, a move, a person who changes the subject.</p>
        <h3 className={H3}>Lunar eclipse: a light goes on</h3>
        <p className={P}>Earth&apos;s shadow falls on the Moon at a Full Moon. This is read as an ending, a revelation or a feeling that can no longer be ignored. It tends to be about people and emotions.</p>
        <p className={P}>The sign gives the subject, and the house in your chart gives the setting. Most astrologers allow about six months for the story to develop, up to the next eclipses in the series, and some allow a year or more.</p>
      </section>

      <section id="nodes">
        <h2 className={H2}>North Node and South Node eclipses</h2>
        <p className={P}>
          Eclipses only happen near the lunar nodes, the two points where the Moon&apos;s path crosses the Sun&apos;s. In our data every solar eclipse falls within 16 degrees of a node and every lunar one within about 17. The node tells you the direction:
        </p>
        <ul className={UL}>
          <li><strong>North Node eclipses pull you forward.</strong> More arrives, and it stretches you. In 2027 these are 6 February, 18 July and 17 August.</li>
          <li><strong>South Node eclipses clear space.</strong> Something finishes or is given up. In 2027 these are 20 February and 2 August.</li>
        </ul>
        <p className={P}>Your own nodes matter as well. The nodes come back to their birth places about every 18.6 years, which often brings eclipses close to them. See the <Link className={A} href="/north-node-calculator">North Node calculator</Link> and the <Link className={A} href="/north-node-return-calculator">North Node return calculator</Link>.</p>
      </section>

      <section id="axes">
        <h2 className={H2}>The sign cycles: which eclipses belong together</h2>
        <p className={P}>Eclipses run in opposite signs for about two years at a time, and neighbouring cycles overlap. That is why 2027 has Aquarius, Leo, Virgo and Capricorn eclipses in one year.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Signs</th><th className={TH}>Eclipses from and to</th><th className={TH}>The question it asks</th></tr></thead>
            <tbody>{AXES.map(([a, b, c]) => <tr key={a} className="border-t border-white/10 align-top"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>The older Virgo and Pisces cycle ends with the lunar eclipse of 20 February 2027. If your life was rearranged around work, health or burnout since late 2024, that is the closing scene.</p>
      </section>

      <section id="rising">
        <h2 className={H2}>2027 eclipses by rising sign</h2>
        <p className={P}>The main story of the year runs between Aquarius (6 February and 17 August) and Leo (2 August). Use your <Link className={A} href="/rising-sign">rising sign</Link> to find the two houses, counted by whole signs:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Rising sign</th><th className={TH}>Aquarius house</th><th className={TH}>Leo house</th><th className={TH}>The balance in question</th></tr></thead>
            <tbody>{ZODIAC.map((z, i) => <tr key={z} className="border-t border-white/10 align-top"><td className={TD}>{z}</td><td className={TD}>{ord(houseOf(i, "Aquarius"))}</td><td className={TD}>{ord(houseOf(i, "Leo"))}</td><td className={TD}>{RISING[i]}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="your-chart">
        <h2 className={H2}>Will this eclipse affect you?</h2>
        <p className={P}>
          Most will not, at least not closely. We tested 1,500 random charts against every eclipse from 2027 to 2036, using ten planets, the Rising sign degree and the Midheaven, and a limit of three degrees:
        </p>
        <ul className={UL}>
          <li>A single eclipse lands on one of those 12 points in about <strong>18%</strong> of charts, or a third of charts if you also count the opposite degree.</li>
          <li>It lands on the Sun, Moon or Rising sign degree in only <strong>5%</strong>. That works out at once every four or five years.</li>
          <li><strong>39%</strong> of people have no such contact from any of the five eclipses of 2027.</li>
        </ul>
        <p className={P}>
          To check yours, open your <Link className={A} href="/birth-chart">birth chart</Link> and look for anything near 17° or 24° Aquarius, 2° Virgo, 25° Capricorn or 9° Leo. Then look at the same degrees in the opposite sign, which count as well. A birthday within about three days of an eclipse means it is on your Sun. The <Link className={A} href="/transit-calculator">transit calculator</Link> will do the rest.
        </p>
        <p className={P}>Were you born close to an eclipse? About 7% of people are born within three days of one. Astrologers read it as a life with sharper turning points and treat the degree of the last eclipse before birth as sensitive for life.</p>
      </section>

      <section id="repeat">
        <h2 className={H2}>The 19-year echo: look back to 2008</h2>
        <p className={P}>
          The best way to understand an eclipse is to remember the last one at the same degree. After 19 years, 77% of eclipses come back within half a degree of the old position, on nearly the same date. For 2027 the matches are in 2008:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>2027 eclipse</th><th className={TH}>Its echo</th><th className={TH}>Ask what was changing then</th></tr></thead>
            <tbody>{TWINS.map(([a, b, c]) => <tr key={a} className="border-t border-white/10 align-top"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          Do not confuse this with the Saros, which is 18 years and about 11 days. A Saros brings back the same kind of eclipse, but 10 to 11 degrees further along the zodiac. The Saros ancestor of 2 August 2027 is the long eclipse of 22 July 2009, which was at 29° Cancer, not in Leo.
        </p>
      </section>

      <section id="how-many">
        <h2 className={H2}>How many eclipses are there in a year?</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[360px] text-left text-sm text-[#d8d3e6]">
            <thead className="text-[#a99fc8]"><tr><th className={TH}>Eclipses in the year</th><th className={TH}>How often, 1950 to 2049</th></tr></thead>
            <tbody>{PER_YEAR.map(([a, b]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}</tbody>
          </table>
        </div>
        <p className={P}>
          They come in seasons of two or three, two weeks apart. Of 211 seasons in the century, 184 have two eclipses and 27 have three. The next seasons with three are July to August 2027, June to July 2029 and May to June 2031. The two weeks between a pair are sometimes called the eclipse corridor.
        </p>
      </section>

      <section id="what-to-do">
        <h2 className={H2}>What to do, and not do, in eclipse season</h2>
        <ol className={OL}>
          <li><strong>Watch first.</strong> Traditional advice is to skip New Moon wishes and manifesting rituals at an eclipse. Write down what happens instead.</li>
          <li><strong>Leave room in the diary.</strong> Plans change more easily in these weeks, so avoid stacking deadlines around them.</li>
          <li><strong>Hold back on ultimatums.</strong> If a choice can wait ten days, let it. If it cannot, make it with the facts you have.</li>
          <li><strong>Tidy up.</strong> Eclipses near the South Node suit returning, cancelling and clearing out.</li>
          <li><strong>Check again in six months.</strong> The next season usually shows what the first one was about.</li>
        </ol>
        <p className={P}>You do not need to stay indoors, stop eating or cancel surgery. Those ideas come from folklore, and there is no evidence that eclipses harm people, including during pregnancy. The one real danger is looking at the Sun without protection.</p>
      </section>

      <section id="types">
        <h2 className={H2}>Types of eclipse and how common they are</h2>
        <ul className={UL}>
          <li><strong>Total solar</strong> (72 of 221 solar eclipses): the Moon covers the Sun completely along a narrow track.</li>
          <li><strong>Annular solar</strong> (70): the Moon is too far away to cover the Sun, so a ring of light remains.</li>
          <li><strong>Partial solar</strong> (79): only part of the Sun is covered anywhere on Earth.</li>
          <li><strong>Total lunar</strong> (87 of 228 lunar eclipses): the whole Moon enters the dark shadow and often turns red.</li>
          <li><strong>Partial lunar</strong> (58): the shadow takes a bite out of the Moon.</li>
          <li><strong>Penumbral lunar</strong> (83): only the pale outer shadow touches the Moon. Most people notice nothing.</li>
        </ul>
        <p className={P}>Many astrologers give total eclipses the most weight and penumbral ones the least.</p>
      </section>

      <section id="lists-differ">
        <h2 className={H2}>Why eclipse lists differ</h2>
        <ul className={UL}>
          <li><strong>Four or five in 2027?</strong> The eclipse of 18 July is so slight that Earth&apos;s outer shadow covers less than 1% of the Moon&apos;s width for about 12 minutes. NASA counts it, and some calendars drop it.</li>
          <li><strong>One degree apart.</strong> The peak of an eclipse and the exact New or Full Moon can be several minutes apart, and the Moon moves on in between. We use the exact New or Full Moon, as astrologers do.</li>
          <li><strong>The wrong sign.</strong> Lists that read the Moon&apos;s place at midnight can slip into the next sign. One 2027 calendar puts the July eclipse in Aquarius and the August one in Pisces. They are in Capricorn and Aquarius.</li>
        </ul>
      </section>

      <section id="myths">
        <h2 className={H2}>Eclipse myths, checked</h2>
        <ul className={UL}>
          <li><strong>&quot;There are always four eclipses a year.&quot;</strong> That is true in 65 years out of 100.</li>
          <li><strong>&quot;Solar and lunar eclipses in a season are always in opposite signs.&quot;</strong> Only half of neighbouring pairs are. In February 2027 it is Aquarius and Virgo.</li>
          <li><strong>&quot;Eclipse seasons are in spring and autumn.&quot;</strong> They move through the whole calendar. In 2027 they are in February and in July to August.</li>
          <li><strong>&quot;An eclipse is annular because it is close to the node.&quot;</strong> No. It depends on how far away the Moon is. Total and annular eclipses are equally close to the nodes.</li>
          <li><strong>&quot;Eclipses are bad luck.&quot;</strong> The tradition reads them as change, which can go either way.</li>
        </ul>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Eclipse types and peak times come from an open-source astronomy library, and all ten eclipses of 2027 and 2028 match NASA&apos;s times to within about a minute. The length of totality is NASA&apos;s figure. Zodiac positions come from the Swiss Ephemeris in the tropical zodiac. City figures give the share of the Sun&apos;s disc that is covered. Hybrid eclipses, which are total in some places and annular in others, are counted here as total or annular by what happens at their peak. Meanings are traditional and offered for reflection and entertainment. For the rest of today&apos;s sky, see <Link className={A} href="/todays-sky">today&apos;s sky</Link>.
        </p>
      </section>
    </div>
  );
}
