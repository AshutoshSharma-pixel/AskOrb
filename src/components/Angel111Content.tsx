import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

export const FAQ_111: { q: string; a: string }[] = [
  { q: "What does 111 mean?", a: "111 is read as the angel number of first steps: a new beginning, a fresh idea and a reminder that your current thoughts are shaping what happens next. It is the number 1, the number of starting, repeated three times for emphasis." },
  { q: "What does it mean when you keep seeing 111 or 1:11?", a: "The traditional reading is that you are at the start of something and should notice what you are focusing on. Statistically, 1:11 shows twice a day on a 12-hour clock, and on our count 22 minutes a day contain the digits 111 somewhere, so frequent clock checkers see it often." },
  { q: "What does 111 mean in love?", a: "For singles it points to a new connection or a fresh approach to dating. In a relationship it suggests a new chapter and honest talk about what you both want. After a breakup it is read as a fresh start for you, not a sign that an ex is returning." },
  { q: "What does seeing 111 mean when thinking of someone?", a: "It is read as a sign that the person or the idea matters to you and that this is a moment to act with intention. It does not tell you what the other person thinks or feels." },
  { q: "Is 111 a twin flame number?", a: "Yes, it is often linked with twin flame awakening, the first recognition of a deep connection. During a separation it is read as a nudge toward personal growth. The twin flame idea comes from modern spiritual writing, so treat it as reflection, not prediction." },
  { q: "What is the difference between 111 and 1111?", a: "111 adds up to 3 and is read as the spark: an idea or intention forming. 1111 adds up to 4, the number of structure, and is read as the moment to build. A common shorthand is that 111 is the seed and 1111 is the first growth." },
  { q: "Is 111 a manifestation number?", a: "Yes. In manifestation teaching, 111 is read as a reminder that your attention is powerful right now, so focus on what you want rather than what you fear. The useful version is to write one clear intention and take one action within a day." },
  { q: "What does 111 mean for money and career?", a: "It is read as a green light to start: apply for the role, launch the project, pitch the idea. For money it is a prompt to look at your beliefs and set one concrete habit. It is not a sign that an investment is safe." },
  { q: "Is 111 a warning?", a: "111 is almost never read as a warning. The closest reading is a check-in: if you were dwelling on a fear when you saw it, take it as a cue to redirect your focus." },
  { q: "What is the biblical meaning of 111?", a: "The Bible gives no special meaning to the number 111, and chapter and verse numbers were added long after the texts were written. Some Christians link three ones to the unity of God and the Trinity, and Psalm 111 ends with the line that the fear of the Lord is the beginning of wisdom." },
  { q: "What does 111 mean in numerology?", a: "Three 1s amplify the number of independence, initiative and beginnings. Adding the digits gives 1 + 1 + 1 = 3, the number of creativity and self-expression, so 111 is read as starting something and then expressing it." },
  { q: "What does it mean if you stop seeing 111?", a: "In angel number tradition, a number fades once its message has been taken in or a phase has moved on. Practically, attention moves on too. Many people start noticing a different number, such as 222 or 444, at the next stage." },
];

export default function Angel111Content() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["key-facts", "Key facts"], ["numerology", "Numerology"], ["manifestation", "Manifestation"], ["love", "Love"], ["twin-flame", "Twin flames"],
          ["career", "Career and money"], ["bible", "Bible"], ["why", "Why you keep seeing it"], ["elsewhere", "111 outside numerology"], ["compare", "111 vs 1111"], ["what-to-do", "What to do"], ["faq", "FAQ"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What does 111 mean? The short answer</h2>
        <p className={P}>
          111 is the angel number of first steps. It is the number 1, the number of beginnings, independence and initiative, repeated three times for emphasis. When you keep seeing 111 on a clock (1:11), a receipt, a page number or a number plate, the traditional message is simple: something new is starting, and what you focus on right now matters.
        </p>
        <p className={P}>
          That is why 111 is so closely linked with manifestation. It is read as a moment to check your thoughts, choose a clear intention and take the first small action toward it. This guide covers what 111 means in love, twin flames, career and money, what numerology and the Bible say about it, how it differs from 1111, and how often you would see it by pure chance, using our own clock calculations.
        </p>
      </section>

      <section id="key-facts">
        <h2 className={H2}>Key facts about 111</h2>
        <ul className={UL}>
          <li><strong>Core meaning:</strong> new beginnings, initiative, focus and the power of your current thoughts.</li>
          <li><strong>Numerology:</strong> three 1s (beginnings, amplified) and a digit sum of 3 (creativity and expression).</li>
          <li><strong>On a clock:</strong> 1:11 shows twice a day on a 12-hour clock. Counting 11:10 to 11:19 too, 22 minutes a day contain the digits 111.</li>
          <li><strong>Love:</strong> a new connection, a new chapter together, or a clean start after a breakup.</li>
          <li><strong>Vs 1111:</strong> 111 is the spark; <Link className={A} href="/angel-numbers/1111">1111</Link> is the moment to build.</li>
          <li><strong>Timing:</strong> 2026 adds up to 10 and then 1, so in numerology it is a Universal Year 1, a year of beginnings. 2027 adds up to 11, a master number.</li>
        </ul>
      </section>

      <section id="meaning">
        <h2 className={H2}>The spiritual meaning of 111</h2>
        <p className={P}>
          The number 1 is the first number: the single point everything starts from. It stands for the self, will, courage and the decision to go first. Three of them in a row turn that into a clear call to begin. Spiritual writers often describe 111 as a door or a portal opening: a window when a new idea, habit or relationship can take root more easily than usual.
        </p>
        <p className={P}>
          People commonly report seeing 111 at the start of things: after a decision to change jobs, early in a new relationship, during a spiritual awakening, or when they first take an idea seriously. Some read it as a sign from angels or guides, others as a message from the universe or their own intuition. Whatever your belief, the practical reading is the same: notice where your attention is, because 111 is said to amplify it.
        </p>
        <p className={P}>
          111 is also the first of the triple-digit angel numbers, and many readers treat the sequence as a journey: 111 to begin, <Link className={A} href="/angel-numbers/222">222</Link> to build trust and partnership, <Link className={A} href="/angel-numbers/333">333</Link> to grow and express, <Link className={A} href="/angel-numbers/444">444</Link> to stabilise, and so on to <Link className={A} href="/angel-numbers/999">999</Link>, the number of endings.
        </p>
      </section>

      <section id="numerology">
        <h2 className={H2}>111 in numerology: three ones and the number 3</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Layer</th><th className={TH}>How it is read</th></tr></thead>
            <tbody>
              {[["1 (three times)", "Beginnings, independence, leadership and will, amplified by repetition."], ["11 inside 111", "The master number of intuition and insight, so 111 also carries a sense of inner knowing."], ["1 + 1 + 1 = 3", "Creativity, communication and self-expression. The new start is meant to be shared and expressed."], ["111 = 3 × 37", "A repdigit: every number made of repeated 1s is a multiple of the next. 111 is the first three-digit example."]].map(([a, b]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Read together, the numerology of 111 says: start (1), trust your instinct about it (11), then express it in the world (3). That is why 111 is often linked with creative projects, speaking up and taking the lead. Your <Link className={A} href="/astrology">sun sign</Link> and the rest of your chart add personal context to any number you keep noticing.
        </p>
      </section>

      <section id="manifestation">
        <h2 className={H2}>111 and manifestation</h2>
        <p className={P}>
          In law of attraction teaching, 111 is one of the most important numbers. It is read as a sign that your thoughts are &quot;planting seeds&quot; quickly, so the moment you see it is a good time to check what you were thinking. If it was a hope, keep going. If it was a fear, gently turn it around into what you want instead.
        </p>
        <p className={P}>The most useful way to work with 111 for manifestation is to pair the thought with action:</p>
        <ol className={OL}>
          <li><strong>Notice the seed thought</strong> you had just before you saw 111.</li>
          <li><strong>Rewrite it as one clear intention</strong>, specific and in the present tense.</li>
          <li><strong>Take one small step within 24 hours</strong>: an email, an application, a first draft.</li>
          <li><strong>Log the sighting</strong> with the date and what you intended, so you can look back and see what followed.</li>
        </ol>
        <p className={P}>
          Seeing 111 while manifesting is commonly read as &quot;it is on the way&quot;, while <Link className={A} href="/angel-numbers/1111">1111</Link> is read as &quot;it is arriving&quot;. Neither replaces the work; both are reminders to keep your attention and effort pointed in the same direction.
        </p>
      </section>

      <section id="love">
        <h2 className={H2}>111 meaning in love and relationships</h2>
        <h3 className={H3}>If you are single</h3>
        <p className={P}>
          111 is read as a new romantic chapter opening. The grounded version: decide what you actually want, then put yourself where you can meet it. Join something new, say yes to an invitation, or reach out first. 111 favours the person who makes the first move.
        </p>
        <h3 className={H3}>If you are in a relationship</h3>
        <p className={P}>
          In a relationship, 111 suggests a fresh start together: a new phase, a shared goal or a reset after a rough patch. It is a good time for an honest conversation about where you are heading, and for each partner to keep their own interests alive, since 1 is also the number of independence.
        </p>
        <h3 className={H3}>After a breakup or with an ex</h3>
        <p className={P}>
          Seeing 111 after a breakup is usually read as encouragement to begin again on your own terms. It is not, on its own, a sign that an ex will come back. If you keep seeing 111 while thinking about an ex, ask yourself what new beginning you actually want: a reconciliation with real change, or a clean start elsewhere.
        </p>
        <h3 className={H3}>Seeing 111 when thinking of someone</h3>
        <p className={P}>
          If 1:11 appears while a particular person is on your mind, it is read as a sign that the connection matters to you and deserves intention, not drift. It does not reveal what the other person feels. Use it as a cue to act honestly: send the message, ask the question, or let it go. For a chart-based view of a relationship, try the <Link className={A} href="/compatibility-calculator">compatibility calculator</Link>.
        </p>
      </section>

      <section id="twin-flame">
        <h2 className={H2}>111 twin flame meaning</h2>
        <p className={P}>
          In twin flame writing, 111 is linked with awakening, the first conscious recognition of a mirror-soul connection. <strong>Before meeting</strong>, it is read as a sign to work on yourself so you are ready. <strong>During a separation</strong>, it is read as encouragement to heal and grow independently rather than chase. <strong>In a reunion</strong>, it marks a fresh start on a new footing.
        </p>
        <p className={P}>
          Because 1 is the number of the individual, the most balanced twin flame reading of 111 is about healthy independence: two whole people, not two halves. The twin flame idea comes from modern spiritual writing and can feed obsessive thinking about one person, so treat 111 as a prompt for self-reflection rather than proof about someone else. The <Link className={A} href="/north-node-calculator">North Node calculator</Link> is a chart-based way to explore your own growth direction.
        </p>
      </section>

      <section id="career">
        <h2 className={H2}>111 meaning for career and money</h2>
        <p className={P}>
          <strong>Career:</strong> 111 is one of the clearest &quot;start now&quot; numbers. It is read as a green light to apply for the job, pitch the idea, ask for the promotion, start the side project or launch the business you keep planning. Because 111 reduces to 3, the number of expression, it especially favours creative work, writing, speaking and leading.
        </p>
        <p className={P}>
          <strong>Money:</strong> the money reading is about mindset and first steps. Notice any belief like &quot;I am bad with money&quot; and replace it with one concrete action: open the savings account, set up a budget, raise your rate or take a course. 111 is not a sign that a particular investment is safe, so make financial decisions on the facts and, for big ones, with qualified advice.
        </p>
      </section>

      <section id="bible">
        <h2 className={H2}>111 meaning in the Bible</h2>
        <p className={P}>
          The Bible does not give the number 111 any special meaning, and the chapter and verse numbers people quote were added many centuries after the texts were written. Some Christians still find meaning in three ones as a picture of one God in three persons, and in the opening of Deuteronomy 6:4, which declares that the Lord is one.
        </p>
        <p className={P}>
          Two passages are often mentioned. Psalm 111 is a short hymn of praise that ends with the line &quot;the fear of the Lord is the beginning of wisdom&quot;, which fits the theme of beginnings. Genesis 1:11 is the verse where the earth brings forth plants yielding seed, a fitting image for a number read as planting seeds. Many Christian writers also caution against treating numbers as messages, and suggest using a sighting as a cue to pray or reflect instead.
        </p>
      </section>

      <section id="why">
        <h2 className={H2}>Why you keep seeing 111: the numbers behind it</h2>
        <p className={P}>
          111 is one of the easiest repeating numbers to see, because it lives on every digital clock. 1:11 appears twice a day on a 12-hour clock. And because the times 11:10 to 11:19 also contain the digits 111, a 12-hour clock shows &quot;111&quot; somewhere in the display for 22 minutes a day. Here is how often you would catch it by chance, glancing at random moments:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Clock checks per day</th><th className={TH}>Exactly 1:11, per year</th><th className={TH}>Any time showing 111, per year</th><th className={TH}>Chance on a given day</th></tr></thead>
            <tbody>
              {[["10", "5.1", "55.8", "14%"], ["30", "15.2", "167", "37%"], ["60", "30.4", "335", "60%"]].map(([a, b, c, d]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td><td className={TD}>{d}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Compare that with <Link className={A} href="/angel-numbers/888">888</Link> or <Link className={A} href="/angel-numbers/999">999</Link>, which a 12-hour clock never shows, and it is clear why 111 is one of the most reported angel numbers. Prices are rarer: only 19 of the 10,000 amounts from $0.00 to $99.99 contain 111, such as $1.11 or $11.15.
        </p>
        <p className={P}>
          Psychology adds the rest. Once a number feels meaningful you notice it more and forget the times you saw nothing, an effect called the frequency illusion. Catching a &quot;special&quot; number also feels rewarding, which trains you to look. None of this rules out personal meaning; it simply explains why 111 can seem to follow you around.
        </p>
      </section>

      <section id="elsewhere">
        <h2 className={H2}>111 outside numerology</h2>
        <ul className={UL}>
          <li><strong>UK health line:</strong> in the UK, 111 is the NHS non-urgent medical helpline. If you keep seeing 111 on signs or leaflets there, this is why.</li>
          <li><strong>New Zealand:</strong> 111 is New Zealand&apos;s emergency number, the equivalent of 911 or 999.</li>
          <li><strong>Cricket:</strong> a score of 111 is called a &quot;Nelson&quot; and is a famous superstition in English cricket, with some players and umpires lifting a foot until the score moves on.</li>
          <li><strong>Binary:</strong> 111 in binary is 7, another number with spiritual associations.</li>
        </ul>
      </section>

      <section id="compare">
        <h2 className={H2}>111 vs 1111, 11 and other ones</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Number</th><th className={TH}>Digit sum</th><th className={TH}>Usual reading</th><th className={TH}>Stage</th></tr></thead>
            <tbody>
              {[["11", "2", "Intuition and insight", "The inner nudge"], ["111 / 1:11", "3", "A new start, focus your thoughts", "The seed"], ["1111 / 11:11", "4", "Alignment, time to build", "The first growth"], ["1010 / 10:10", "2", "Step up, a new cycle within a familiar one", "The next level"]].map(([a, b, c, d]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td><td className={TD}>{d}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          If you see 111 and 1111 in the same week, the combined reading is that an idea is moving from thought into action. See <Link className={A} href="/angel-numbers/1111">1111</Link>, <Link className={A} href="/angel-numbers/1010">1010</Link> and <Link className={A} href="/angel-numbers/000">000</Link> for the neighbouring meanings.
        </p>
        <h3 className={H3}>When 111 appears with other numbers</h3>
        <ul className={UL}>
          <li><strong>111 and 222:</strong> start, then be patient and work with others.</li>
          <li><strong>111 and 333:</strong> a new beginning that wants to be shared, often creative.</li>
          <li><strong>111 and 444:</strong> the start is well supported; build steadily.</li>
          <li><strong>111 and <Link className={A} href="/angel-numbers/555">555</Link>:</strong> a beginning that comes through change.</li>
        </ul>
      </section>

      <section id="what-to-do">
        <h2 className={H2}>What to do when you see 111</h2>
        <ol className={OL}>
          <li><strong>Pause</strong> and notice the thought you had just before.</li>
          <li><strong>Choose one intention</strong> and say or write it in one sentence.</li>
          <li><strong>Take one first step</strong> today, however small.</li>
          <li><strong>Lead yourself:</strong> make one decision you have been waiting for someone else to make.</li>
          <li><strong>Keep a log</strong> of sightings for a few weeks to see what they line up with.</li>
        </ol>
        <p className={P}>
          If a dream keeps coming back alongside the number, try the <Link className={A} href="/dream">dream interpreter</Link>, or ask a question about your chart with <Link className={A} href="/ask">Ask the orb</Link>.
        </p>
      </section>

      <section id="faq">
        <h2 className={H2}>111 angel number FAQ</h2>
        <div className="mt-4 space-y-3">
          {FAQ_111.map((f) => <details key={f.q} className="glass p-5"><summary className="cursor-pointer font-display text-lg">{f.q}</summary><p className="mt-2 leading-[1.8] text-[#d8d3e6]">{f.a}</p></details>)}
        </div>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Clock odds assume glances at random moments. On a 12-hour clock, 11 of the 720 distinct times contain the digits 111 (1:11 and 11:10 to 11:19), and each shows twice a day, so 22 of the 1,440 minutes. Expected sightings per year are checks per day × 365 × the share of minutes. Price counts cover every amount from $0.00 to $99.99 written without the decimal point. Universal Year numbers add the digits of the year. Meanings are traditional interpretations offered for reflection and entertainment.
        </p>
      </section>
    </div>
  );
}
