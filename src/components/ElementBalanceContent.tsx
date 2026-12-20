import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// element, signs, quality pair, keyword, when strong, when missing
const ELEM: [string, string, string, string, string, string][] = [
  ["Fire", "Aries, Leo, Sagittarius", "Hot and dry", "Action and spirit", "Confident, warm, quick to start, restless when bored, can burn out or overpromise.", "Slower to start, can doubt yourself, may wait for permission; often drawn to bold, lively people."],
  ["Earth", "Taurus, Virgo, Capricorn", "Cold and dry", "Form and follow-through", "Practical, patient, good with money, routines and the body; can get stuck or cautious.", "Ideas outrun execution, money and routines take effort; often drawn to steady, capable people."],
  ["Air", "Gemini, Libra, Aquarius", "Hot and wet", "Mind and connection", "Curious, social, articulate, fair-minded; can live in the head and talk past feelings.", "Can find it hard to step back and see the bigger picture or explain what you feel; often drawn to talkers and thinkers."],
  ["Water", "Cancer, Scorpio, Pisces", "Cold and wet", "Feeling and intuition", "Empathic, perceptive, loyal, imaginative; can absorb moods and struggle with boundaries.", "Feelings run deep but arrive late or come out sideways; often drawn to emotionally open people."],
];

// decade: missing % F,E,A,W | single-leader dominant % F,E,A,W
const DEC: [string, number[], number[]][] = [
  ["1950s", [0.0, 10.8, 5.3, 0.3], [23.3, 11.1, 18.0, 19.2]],
  ["1960s", [10.1, 0.0, 12.9, 0.0], [7.9, 36.3, 7.8, 17.6]],
  ["1970s", [2.4, 12.0, 0.0, 5.7], [21.7, 11.3, 26.9, 13.9]],
  ["1980s", [4.7, 7.6, 10.5, 0.5], [25.3, 17.9, 18.0, 12.6]],
  ["1990s", [8.6, 1.8, 5.6, 8.4], [14.4, 29.9, 14.8, 14.3]],
  ["2000s", [4.4, 13.1, 0.0, 5.3], [16.8, 9.0, 30.9, 14.2]],
];

const f = (n: number) => n.toFixed(1) + "%";

export default function ElementBalanceContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["how-to-count", "How to count"], ["data", "What is normal?"], ["generations", "By birth decade"], ["methods", "Count vs weighted"],
          ["meanings", "Element meanings"], ["missing", "Missing an element"], ["modalities", "Modalities"], ["pairs", "Element pairs"], ["history", "History"], ["differ", "Why sites disagree"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What is my dominant element? The short answer</h2>
        <p className={P}>
          Every planet in your birth chart sits in a zodiac sign, and every sign belongs to one of four elements: fire, earth, air or water. Count how many of your ten planets, the Sun through Pluto, fall in each element and you have your element balance. The element with the most planets is your dominant element. An element with no planets at all is called a missing element. This calculator does the count for you in the Western tropical zodiac and does the same for the three modalities: cardinal, fixed and mutable.
        </p>
        <p className={P}>
          Your dominant element is often not the element of your Sun sign. A Taurus Sun is an earth sign, but if the Moon, Mercury, Venus and Mars all sit in water signs, the chart leans to water. That is why the element balance is one of the first things an astrologer looks at: it describes the overall temperament of a chart before any single placement is read.
        </p>
        <p className={P}>We ran this calculator&apos;s exact method on 100,000 random birth moments from 1950 to 2009. The headline results:</p>
        <ul className={UL}>
          <li><strong>About 1 chart in 5 (21.4%) is missing an element</strong>; only 0.3% are missing two.</li>
          <li><strong>Missing water is the rarest gap</strong> at 3.4% of charts; missing earth is the most common at 7.6%.</li>
          <li><strong>Your Sun&apos;s element is your dominant element in only 57%</strong> of charts that have a clear leader.</li>
          <li><strong>28% of charts have a tie</strong> for the top element, so there is no single dominant element.</li>
          <li><strong>Missing a whole modality is rare</strong>: only 4.4% of charts have no cardinal, fixed or mutable planet.</li>
        </ul>
      </section>

      <section id="how-to-count">
        <h2 className={H2}>How to work out your element balance by hand</h2>
        <p className={P}>
          You only need the sign of each planet. Each sign has one element and one modality, and no two signs share both, so the twelve signs fill a neat grid:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead><tr className="border-b border-white/15 text-[#cfc6ea]"><th className={TH}>Element</th><th className={TH}>Cardinal</th><th className={TH}>Fixed</th><th className={TH}>Mutable</th></tr></thead>
            <tbody>
              <tr className="border-b border-white/10"><td className={TD}>Fire</td><td className={TD}>Aries</td><td className={TD}>Leo</td><td className={TD}>Sagittarius</td></tr>
              <tr className="border-b border-white/10"><td className={TD}>Earth</td><td className={TD}>Capricorn</td><td className={TD}>Taurus</td><td className={TD}>Virgo</td></tr>
              <tr className="border-b border-white/10"><td className={TD}>Air</td><td className={TD}>Libra</td><td className={TD}>Aquarius</td><td className={TD}>Gemini</td></tr>
              <tr className="border-b border-white/10"><td className={TD}>Water</td><td className={TD}>Cancer</td><td className={TD}>Scorpio</td><td className={TD}>Pisces</td></tr>
            </tbody>
          </table>
        </div>
        <ol className={OL}>
          <li>Get your planet signs from the <Link className={A} href="/birth-chart">free birth chart calculator</Link>.</li>
          <li>Write down the element of the Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune and Pluto.</li>
          <li>Add up each element. The totals always come to ten.</li>
          <li>The highest total is your dominant element; any zero is a missing element. Do the same for the modality columns.</li>
          <li>Optionally, add your Rising sign as an eleventh point, or give the Sun, Moon and Rising extra weight (see <a className={A} href="#methods">count vs weighted</a>).</li>
        </ol>
        <p className={P}>
          A birth time is not needed for the ten-planet count. The one exception is a Moon that changed sign on your birthday, since the Moon moves through a sign in about two and a half days. If you do not know your time, check whether your Moon sits near 0° or 29° of a sign; the <Link className={A} href="/moon-sign">Moon sign calculator</Link> shows this.
        </p>
      </section>

      <section id="data">
        <h2 className={H2}>What does a normal element balance look like?</h2>
        <p className={P}>
          Ten planets spread over four elements average exactly 2.5 per element, so a perfectly even chart is impossible. Real charts are lumpy. Here is how big the largest element gets across our 100,000 charts:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead><tr className="border-b border-white/15 text-[#cfc6ea]"><th className={TH}>Planets in your strongest element</th><th className={TH}>Share of charts</th><th className={TH}>How it reads</th></tr></thead>
            <tbody>
              {[["3", "20.6%", "Fairly even chart"], ["4", "47.4%", "Mild lean, the most common result"], ["5", "24.2%", "Clear dominant element"], ["6", "6.5%", "Strongly dominant"], ["7", "1.2%", "Very strongly dominant"], ["8", "0.1%", "Extreme, about 1 in 1,000"]]
                .map(([a, b, c]) => <tr key={a} className="border-b border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Many guides say five or more planets in one element make it dominant and one or none make it weak. By that rule 32% of people have a dominant element, so having one is common but not universal. When we count a single clear leader, the four elements win almost equally often: fire 18.2%, earth 19.2%, air 19.4% and water 15.3%, with the other 27.8% tied at the top.
        </p>
        <p className={P}>
          Missing elements follow a different pattern. Earth is missing in 7.6% of charts, air in 5.7%, fire in 5.0% and water in only 3.4%. The reason is generational: Neptune and Pluto spent long stretches of the late twentieth century in water signs, so few people born then lack water.
        </p>
      </section>

      <section id="generations">
        <h2 className={H2}>Why your element balance depends on your birth decade</h2>
        <p className={P}>
          Uranus, Neptune and Pluto move slowly, staying in one sign for 7 to 30 years. In 43% of charts at least two of the three share an element, which gives everyone born in a few years the same head start in that element. Here is how the element balance shifts by birth decade:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead><tr className="border-b border-white/15 text-[#cfc6ea]"><th className={TH}>Born in</th><th className={TH}>Missing fire</th><th className={TH}>Missing earth</th><th className={TH}>Missing air</th><th className={TH}>Missing water</th><th className={TH}>Most common dominant element</th></tr></thead>
            <tbody>
              {DEC.map(([d, m, dom]) => {
                const names = ["Fire", "Earth", "Air", "Water"]; const top = dom.indexOf(Math.max(...dom));
                return <tr key={d} className="border-b border-white/10"><td className={TD}>{d}</td>{m.map((v, i) => <td key={i} className={TD}>{f(v)}</td>)}<td className={TD}>{names[top]} ({f(dom[top])})</td></tr>;
              })}
            </tbody>
          </table>
        </div>
        <ul className={UL}>
          <li><strong>1960s:</strong> Uranus and Pluto were in Virgo and Neptune in Scorpio, so almost nobody born then lacks earth or water, and earth leads in 36% of charts.</li>
          <li><strong>1990s:</strong> Uranus and Neptune shared Capricorn, so earth again leads and is rarely missing.</li>
          <li><strong>2000s:</strong> Neptune spent the whole decade in Aquarius (with Uranus until 2003), so no one in our sample lacks air, and air leads in 31% of charts.</li>
          <li><strong>1943 to 1955:</strong> we checked a published claim that no one born then is missing fire or air. Across 30,000 charts it holds: 0.0% missing fire and 0.0% missing air, while 17.9% are missing earth.</li>
        </ul>
        <p className={P}>
          So compare your balance with people your own age before reading too much into it. A chart that is missing air is ordinary for someone born in the 1960s and unusual for someone born in 2005.
        </p>
      </section>

      <section id="methods">
        <h2 className={H2}>Plain count or weighted count: why the answer changes</h2>
        <p className={P}>
          There is no single agreed formula. This calculator uses the simplest one, one point for each of the ten planets, because it needs no birth time and anyone can check it by hand. Other methods give the Sun, Moon and Rising sign more weight or leave out the outer planets. We compared them on the same charts:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead><tr className="border-b border-white/15 text-[#cfc6ea]"><th className={TH}>Method</th><th className={TH}>Points counted</th><th className={TH}>What we found</th></tr></thead>
            <tbody>
              <tr className="border-b border-white/10"><td className={TD}>Plain count (this tool)</td><td className={TD}>Sun to Pluto, 1 point each</td><td className={TD}>21.4% of charts miss an element</td></tr>
              <tr className="border-b border-white/10"><td className={TD}>Plus Rising sign</td><td className={TD}>10 planets + Ascendant</td><td className={TD}>Changes or ties the top element in 32.9% of charts</td></tr>
              <tr className="border-b border-white/10"><td className={TD}>Weighted</td><td className={TD}>Sun, Moon, Rising 2 points; Mercury to Saturn 1</td><td className={TD}>Names a different dominant element in 23.8% of charts</td></tr>
              <tr className="border-b border-white/10"><td className={TD}>Traditional</td><td className={TD}>7 classical planets + Ascendant</td><td className={TD}>42.4% of charts miss an element</td></tr>
              <tr className="border-b border-white/10"><td className={TD}>Personal planets only</td><td className={TD}>Sun, Moon, Mercury, Venus, Mars</td><td className={TD}>82.2% of charts miss an element</td></tr>
              <tr className="border-b border-white/10"><td className={TD}>Without outer planets</td><td className={TD}>Sun to Saturn</td><td className={TD}>Changes the dominant element in 6.8% of charts</td></tr>
            </tbody>
          </table>
        </div>
        <p className={P}>
          The lesson: &quot;missing an element&quot; means very different things depending on what you count. With five personal planets almost everyone misses something; with all ten planets it is one in five. If your result here differs from another site, check which points it counts before deciding which is right. If you know your birth time, add your Rising sign by hand from the <Link className={A} href="/rising-sign">Rising sign calculator</Link>, or see the Sun, Moon and Rising together with the <Link className={A} href="/big-3">Big 3 calculator</Link>.
        </p>
      </section>

      <section id="meanings">
        <h2 className={H2}>What each element means when it is strong or missing</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead><tr className="border-b border-white/15 text-[#cfc6ea]"><th className={TH}>Element</th><th className={TH}>Signs</th><th className={TH}>Core theme</th><th className={TH}>When dominant</th><th className={TH}>When missing</th></tr></thead>
            <tbody>{ELEM.map(([e, s, , k, d, m]) => <tr key={e} className="border-b border-white/10 align-top"><td className={TD}>{e}</td><td className={TD}>{s}</td><td className={TD}>{k}</td><td className={TD}>{d}</td><td className={TD}>{m}</td></tr>)}</tbody>
          </table>
        </div>
        <h3 className={H3}>Dominant fire</h3>
        <p className={P}>A fire-heavy chart runs on enthusiasm. You start things, take risks and lift a room. The work is pacing: finishing what you start, resting before you burn out and noticing other people&apos;s feelings as well as your own drive.</p>
        <h3 className={H3}>Dominant earth</h3>
        <p className={P}>An earth-heavy chart trusts what it can see and touch. You are reliable, patient and good at turning plans into results. The work is flexibility: allowing for change, play and the value of things that cannot be measured.</p>
        <h3 className={H3}>Dominant air</h3>
        <p className={P}>An air-heavy chart thinks in ideas and conversations. You see patterns, connect people and stay fair under pressure. The work is landing: acting on ideas, and feeling emotions rather than only explaining them.</p>
        <h3 className={H3}>Dominant water</h3>
        <p className={P}>A water-heavy chart reads the room. You are intuitive, caring and loyal, and you remember how things felt. The work is boundaries: telling your feelings apart from other people&apos;s and protecting your energy.</p>
      </section>

      <section id="missing">
        <h2 className={H2}>What a missing element means, and what it does not</h2>
        <p className={P}>
          A missing element does not mean you lack that quality. Someone with no water planets still has feelings; the route to them is simply less automatic. Most astrologers read a missing element as a skill you learn deliberately rather than one you run on by default, and often one you notice in the people you are drawn to.
        </p>
        <ul className={UL}>
          <li><strong>Look for compensations.</strong> A planet that rules the missing element&apos;s signs can stand in for it. Saturn can supply earth&apos;s structure; a prominent Moon, Neptune or Pluto can supply water&apos;s depth; Mercury can supply air; Mars or the Sun can supply fire.</li>
          <li><strong>Check the houses.</strong> Houses carry an elemental flavour too: the 1st, 5th and 9th are fire houses, the 2nd, 6th and 10th earth, the 3rd, 7th and 11th air, and the 4th, 8th and 12th water. Planets there add some of that tone. The <Link className={A} href="/house-calculator">house calculator</Link> shows yours.</li>
          <li><strong>Check the Rising sign.</strong> If your Ascendant is in the missing element, the gap is smaller than the count suggests.</li>
          <li><strong>Practise it on purpose.</strong> Missing fire: movement, small risks, saying what you want. Missing earth: routines, budgets, time in your body. Missing air: writing, talking things through, learning something new. Missing water: naming feelings, rest, creative work, time near water.</li>
          <li><strong>Notice who you attract.</strong> Partners and friends often carry the element you lack. That can balance you, or it can become a habit of outsourcing it.</li>
        </ul>
      </section>

      <section id="modalities">
        <h2 className={H2}>Cardinal, fixed and mutable: your modality balance</h2>
        <p className={P}>
          The modalities, also called qualities, describe how energy moves. Cardinal signs (Aries, Cancer, Libra, Capricorn) open each season and like to start things. Fixed signs (Taurus, Leo, Scorpio, Aquarius) sit in the middle of each season and sustain. Mutable signs (Gemini, Virgo, Sagittarius, Pisces) close each season and adapt.
        </p>
        <p className={P}>
          In our sample the three modalities lead almost equally often (cardinal 27.2%, fixed 28.0%, mutable 27.4%, the rest tied). Missing a modality entirely is much rarer than missing an element: only 4.4% of charts, with no-cardinal at 2.2%, no-mutable at 1.6% and no-fixed at 0.6%. Element and modality together give a chart signature: a chart heavy in fire and fixed signs, for example, reads a lot like Leo even if the Sun is elsewhere.
        </p>
        <ul className={UL}>
          <li><strong>Strong cardinal:</strong> initiator, ambitious, impatient with slow processes; may leave things half done.</li>
          <li><strong>Strong fixed:</strong> loyal, determined, steady; may resist change long after it is needed.</li>
          <li><strong>Strong mutable:</strong> adaptable, curious, good in a crisis; may scatter energy or struggle to commit.</li>
        </ul>
      </section>

      <section id="pairs">
        <h2 className={H2}>Element pairs and compatibility</h2>
        <p className={P}>
          Fire and air are the active, outgoing pair: air feeds fire, and both like movement and ideas. Earth and water are the receptive, inward pair: water nourishes earth, and both value security and closeness. Same-element pairs understand each other easily. Fire with water and earth with air tend to create friction, which can feel either draining or productive.
        </p>
        <p className={P}>
          For relationships, compare whole element balances rather than Sun signs. Two people whose strong elements fill each other&apos;s gaps often describe the relationship as balancing. The <Link className={A} href="/compatibility-calculator">compatibility calculator</Link> compares two full charts.
        </p>
      </section>

      <section id="history">
        <h2 className={H2}>Where the four elements come from</h2>
        <p className={P}>
          The four elements come from Greek natural philosophy. Empedocles described fire, earth, air and water as the roots of all things, and later writers paired each with two of four qualities: fire hot and dry, earth cold and dry, air hot and wet, water cold and wet. Hellenistic astrologers grouped the twelve signs into four triangles of three signs each, called triplicities, each 120 degrees apart, and assigned each triangle an element and a set of ruling planets.
        </p>
        <p className={P}>
          Medieval medicine linked the same four elements to the four temperaments: choleric (fire), melancholic (earth), sanguine (air) and phlegmatic (water). Twentieth-century psychological astrology, influenced by Carl Jung&apos;s four functions, recast them as intuition, sensation, thinking and feeling. Counting planets by element, as this calculator does, became standard practice in modern Western astrology, and the idea of reading what is missing as much as what is present is a modern addition.
        </p>
      </section>

      <section id="differ">
        <h2 className={H2}>Why different calculators give different element balances</h2>
        <ul className={UL}>
          <li><strong>Different points:</strong> some count 10 planets, some add the Ascendant, Midheaven, Chiron or the lunar nodes, and some use only the seven classical planets.</li>
          <li><strong>Different weights:</strong> some give the Sun and Moon 2 points or more; others give every point the same weight.</li>
          <li><strong>Degree 29 rules:</strong> a few systems split a planet at the last degree of a sign between two elements.</li>
          <li><strong>Houses and aspects:</strong> some add house elements or aspects to the score, which makes the result harder to check.</li>
          <li><strong>Zodiac:</strong> this calculator uses the Western tropical zodiac. Sites built on a different zodiac place every planet about 24 degrees away, which moves many planets into the previous sign and changes the elements.</li>
        </ul>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Planet positions come from the astronomy-engine library using the tropical zodiac, through the same code that powers this calculator. We drew 100,000 random moments, evenly spread in time from 1 January 1950 to 31 December 2009 (Universal Time), and counted the ten planets from the Sun to Pluto by element and modality. Rising sign comparisons use London (51.51°N, 0.13°W). The 1943 to 1955 check used a further 30,000 random moments, and the outer-planet and personal-planet comparisons used 60,000. A clear dominant element means one element strictly ahead of the others; ties are reported separately. Element and modality meanings are traditional interpretations offered for reflection and entertainment.
        </p>
      </section>
    </div>
  );
}
