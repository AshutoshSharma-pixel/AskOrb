import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";

export const FAQ_1111: { q: string; a: string }[] = [
  { q: "What does 1111 mean?", a: "1111 is read as a moment of alignment and awareness: your thoughts, intentions and actions lining up at the start of something new. It is the best known angel number and the one most linked with wishes, new beginnings and twin flames." },
  { q: "What does it mean when you keep seeing 11:11?", a: "Spiritually, it is read as a prompt to notice what you are thinking and to set a clear intention. Statistically, 11:11 appears twice a day on a 12-hour clock, so anyone who checks the time often will catch it several times a year, and once it feels special you notice it more." },
  { q: "What does 1111 mean in love?", a: "For singles it is read as a new connection or a clearer sense of what you want. In a relationship it suggests recommitting with intention. After a breakup it is read as a fresh start rather than a sign to go back." },
  { q: "Is 1111 a twin flame number?", a: "Yes, it is the number most often linked with twin flames, read as recognition, awakening or a reunion. The twin flame idea comes from modern spiritual writing, so treat it as a lens for reflection rather than a rule." },
  { q: "Should I make a wish at 11:11?", a: "Many people do. The tradition works best when the wish is a clear, specific intention that you then act on. Write it down and take one concrete step toward it within a day." },
  { q: "Is 1111 a warning sign?", a: "It is rarely read as a warning. The closest reading is a wake-up call: pay attention to where your thoughts are going, because you may be at a turning point." },
  { q: "What is the difference between 111 and 1111?", a: "111 adds up to 3 and is read as a first spark or a fresh idea. 1111 adds up to 4, the number of structure, so it is read as the moment to turn that idea into something solid." },
  { q: "What does 1111 mean in numerology?", a: "Four ones are read as new beginnings at full volume. Split into two master number 11s, they point to intuition and insight. The digits add up to 4, the number of foundations, and 11 + 11 makes 22, the master builder number." },
  { q: "What is the biblical meaning of 11:11?", a: "The Bible gives no special meaning to 11:11. Chapter and verse numbers were added many centuries after the texts were written, so any verse numbered 11:11 is a coincidence of later editing." },
  { q: "Is there any science behind seeing 11:11?", a: "No study shows that 11:11 carries a message. Psychologists explain repeated sightings through chance, the frequency illusion and our habit of noticing patterns. Many people still find it a useful moment to pause and reflect." },
  { q: "What does 11/11 mean as a date?", a: "11 November is treated as a high-energy day for intentions in the angel number community, and 11:11 on 11/11 happens twice that day on a 12-hour clock. It is also Armistice Day, because the First World War armistice took effect at 11 a.m. on 11 November 1918, a separate historical meaning." },
  { q: "What should I do when I see 1111?", a: "Pause, notice the thought you were having, and turn it into one clear intention. Then take one small action toward it. Keeping a short log of when and where you see 1111 helps you spot what it lines up with in your life." },
];

export default function Angel1111Content() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["key-facts", "Key facts"], ["numerology", "Numerology"], ["love", "Love"], ["twin-flame", "Twin flames"], ["career", "Career and money"],
          ["wish", "Making a wish"], ["history", "Where 11:11 comes from"], ["why", "Why you keep seeing it"], ["compare", "1111 vs 111, 11, 1212"], ["combos", "With other numbers"], ["what-to-do", "What to do"], ["faq", "FAQ"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What does 1111 mean? The short answer</h2>
        <p className={P}>
          1111 is the best known angel number. In numerology and spiritual practice it is read as a moment of alignment: the point where your thoughts, intentions and actions line up, usually at the start of something new. Seeing 11:11 on a clock, $11.11 on a receipt or 1111 on a number plate is taken as a cue to notice what you are thinking, because that focus is said to shape what comes next.
        </p>
        <p className={P}>
          That is why so many people make a wish at 11:11. The most useful way to read it is practical: treat 1111 as a pause button. Stop, notice the thought you had just before you saw it, and turn it into one clear intention you can act on. This page covers what 1111 means for love, twin flames, career and money, how numerology reads its four ones, where the 11:11 tradition actually comes from, and how often the number shows up by pure chance, using our own clock calculations.
        </p>
      </section>

      <section id="key-facts">
        <h2 className={H2}>Key facts about 1111</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li><strong>Core meaning:</strong> alignment, awareness, new beginnings and intention.</li>
          <li><strong>Numerology:</strong> four 1s, two master number 11s, a digit sum of 4 (foundations) and 11 + 11 = 22 (the master builder).</li>
          <li><strong>On a clock:</strong> 11:11 shows twice a day on a 12-hour clock and once on a 24-hour clock. A dial clock never shows it as four digits.</li>
          <li><strong>Odds:</strong> if you check a 12-hour clock 10 times a day at random moments, you will catch 11:11 about 5 times a year by chance; at 30 checks a day, about 15 times.</li>
          <li><strong>Origin:</strong> the modern 11:11 movement grew from the New Age writer Solara in the late 1980s, and the phrase &quot;angel numbers&quot; was popularised by Doreen Virtue in the 2000s.</li>
          <li><strong>Love:</strong> read as a new connection, a recommitment or a clean start after a breakup.</li>
        </ul>
      </section>

      <section id="meaning">
        <h2 className={H2}>The spiritual meaning of 1111</h2>
        <p className={P}>
          One is the first number. It stands for the self, will, independence and beginnings, the single point from which everything else starts. Four of them in a row are read as that energy at full volume, and the symmetry of 11 | 11, two pairs facing each other like a reflection, adds a sense of a threshold or doorway. That image is why 1111 is often called a &quot;portal&quot; or a &quot;wake-up call&quot; in spiritual writing.
        </p>
        <p className={P}>
          In practice, people report seeing 1111 at turning points: just before a new job, during a breakup, after a decision they have been avoiding, or while thinking hard about one person or one goal. The traditional message is the same in each case. You are at a beginning, your focus matters right now, and this is a good moment to choose deliberately rather than drift. Some people also take 1111 as reassurance that they are supported, by angels, guides, the universe or simply their own intuition, depending on what they believe.
        </p>
      </section>

      <section id="numerology">
        <h2 className={H2}>1111 in numerology: four ones, two 11s, 4 and 22</h2>
        <p className={P}>Numerology reads 1111 on several layers at once, and each adds a shade of meaning:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Layer</th><th className={TH}>How it is read</th></tr></thead>
            <tbody>
              {[["1 (four times)", "New beginnings, independence, going first. Repetition amplifies it."], ["11 + 11", "Two master number 11s: intuition, insight and spiritual awareness, doubled."], ["1 + 1 + 1 + 1 = 4", "The number of structure and foundations. The beginning is meant to become something solid."], ["11 + 11 = 22", "The master builder number: big visions turned into practical results."]].map(([a, b]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Put together, the numerology of 1111 tells a small story: an idea or intention (1), a flash of insight about it (11), and a call to build it into something lasting (4 and 22). That is why many numerologists say 1111 is less about wishing and more about starting to build. Your own <Link className={A} href="/astrology">birth chart</Link> and life path number add personal context to any number you keep seeing.
        </p>
      </section>

      <section id="love">
        <h2 className={H2}>1111 meaning in love and relationships</h2>
        <h3 className={H3}>If you are single</h3>
        <p className={P}>
          1111 is read as a new chapter in love, often a connection that feels significant from the first conversation. The more grounded reading is about clarity: decide what you actually want in a partner and what you will no longer accept, because 1111 favours intentional choices. It is a good moment to say yes to new people and settings rather than wait at home for a sign.
        </p>
        <h3 className={H3}>If you are in a relationship</h3>
        <p className={P}>
          In a relationship, 1111 suggests a fresh start together: a new phase, a shared goal, or a reset after a rough patch. It is read as a cue to talk about where you are heading as a couple and to align your plans, such as moving in, travelling or simply changing a routine that has gone stale.
        </p>
        <h3 className={H3}>After a breakup</h3>
        <p className={P}>
          Seeing 1111 after a breakup is usually read as encouragement to begin again on your own terms, not as an instruction to get back together. It points forward: what do you want your next chapter to look like? Many people find it helpful to write down what they learned and what they want differently next time.
        </p>
        <h3 className={H3}>Seeing 1111 when thinking of someone</h3>
        <p className={P}>
          If 11:11 appears while a particular person is on your mind, it is read as a sign that the connection matters to you and deserves an honest look. It does not tell you how the other person feels. Use it as a prompt to ask yourself what you want from that relationship and whether you are acting on it.
        </p>
      </section>

      <section id="twin-flame">
        <h2 className={H2}>1111 and twin flames</h2>
        <p className={P}>
          1111 is the number most linked with twin flames, the idea of one person who mirrors your soul. In that tradition it shows up at three stages. <strong>Before meeting</strong>, it is read as a sign that a significant connection is near. <strong>During a separation</strong>, it is taken as reassurance that the bond is not over and that the time apart is for personal growth. <strong>In a reunion</strong>, it marks recognition and a new beginning together.
        </p>
        <p className={P}>
          The twin flame concept comes from modern spiritual writing rather than older astrology or numerology, and it can feed obsessive thinking about one person. A balanced way to use 1111 here is to treat it as a reminder to grow as an individual, which every version of the idea says comes first. For a chart-based look at a relationship, see the <Link className={A} href="/compatibility-calculator">compatibility calculator</Link> or the <Link className={A} href="/reports/soulmate">soulmate report</Link>.
        </p>
      </section>

      <section id="career">
        <h2 className={H2}>1111 for career, money and goals</h2>
        <p className={P}>
          <strong>Career:</strong> 1111 is read as a green light for beginnings: applying for the role, starting the business, pitching the idea, or taking the lead on a project. Because the digits add up to 4, the advice is to start and then build structure around it, not just to dream.
        </p>
        <p className={P}>
          <strong>Money:</strong> the money reading is about intention rather than luck. Decide what you are building financially and why, then set up one concrete habit, such as a savings transfer or a budget, that moves you toward it. 1111 is not a sign to gamble or make a big financial bet.
        </p>
        <p className={P}>
          <strong>Well-being:</strong> some people read 1111 as a reminder to align daily habits with long-term goals: sleep, movement and time away from screens. It is not a health message, and any health worry belongs with a doctor.
        </p>
      </section>

      <section id="wish">
        <h2 className={H2}>Making a wish at 11:11: how to do it well</h2>
        <p className={P}>
          Wishing at 11:11 is a popular ritual, and many practitioners say the full minute from 11:11 to 11:12 is the window. Whether or not you believe it changes anything, a wish works better as an intention you act on. A simple method:
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li><strong>Be specific.</strong> &quot;Find a job I enjoy in design by spring&quot; beats &quot;be happier&quot;.</li>
          <li><strong>Phrase it as already in motion.</strong> &quot;I am applying to three design roles this week.&quot;</li>
          <li><strong>Write it down.</strong> Keep a note of the date, time and wish.</li>
          <li><strong>Take one action within 24 hours.</strong> The action is what turns the wish into a plan.</li>
          <li><strong>Review it.</strong> Next time you see 11:11, check how the wish is going.</li>
        </ol>
      </section>

      <section id="history">
        <h2 className={H2}>Where the 11:11 idea comes from</h2>
        <p className={P}>
          Number symbolism is ancient, and numerologists trace their ideas back to Pythagoras and his followers in the 6th century BCE. The modern fascination with 11:11 is much newer. It grew out of the New Age movement: the writer Solara, who founded the group Star-Borne Unlimited in 1986, described 11:11 as a wake-up call and organised a worldwide &quot;11:11 Doorway&quot; meditation in January 1992. The illusionist Uri Geller helped spread the idea in the 1990s.
        </p>
        <p className={P}>
          The phrase &quot;angel numbers&quot; was popularised by the author Doreen Virtue in the 2000s, including her book Angel Numbers 101. She later converted to Christianity and publicly renounced her earlier New Age teachings. Social media then turned 11:11 into a shared ritual, especially among younger people who post the moment they catch it. Separately, 11 November carries a historical meaning of its own as Armistice Day, because the First World War armistice took effect at 11 a.m. on 11 November 1918.
        </p>
      </section>

      <section id="why">
        <h2 className={H2}>Why you keep seeing 11:11: the numbers behind it</h2>
        <p className={P}>
          Spiritually, repeated sightings are read as synchronicity. Mathematically, 11:11 is exactly as likely as any other minute, but it is easy to see often if you check the time a lot. We worked out how often it appears by chance, assuming you glance at a 12-hour clock at random moments:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Clock checks per day</th><th className={TH}>11:11 per year (12-hour clock)</th><th className={TH}>11:11 per year (24-hour clock)</th></tr></thead>
            <tbody>
              {[["10", "5.1", "2.5"], ["30", "15.2", "7.6"], ["60", "30.4", "15.2"]].map(([a, b, c]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          11:11 is also one of many times that look special. On a 12-hour clock, 64 of the 720 distinct times, about 8.9%, are repeating digits (1:11, 2:22, 11:11), repeating pairs (10:10, 12:12), palindromes (12:21, 1:01) or sequences (1:23, 12:34). Check the time just 10 times a day and you have about a 61% chance of seeing at least one of them every day.
        </p>
        <p className={P}>
          Psychology adds the rest. Once a number feels meaningful, you start to notice it more and forget the times you saw nothing, an effect known as the frequency illusion. The psychiatrist Bernard Beitman, who studies coincidences, also points to your internal sense of time, quick glances you barely register and the small reward of &quot;catching&quot; a special number, which trains you to look for it. None of this rules out personal meaning; it simply explains why 11:11 seems to follow people around.
        </p>
      </section>

      <section id="compare">
        <h2 className={H2}>1111 vs 111, 11, 1:11 and 1212</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Number</th><th className={TH}>Digit sum</th><th className={TH}>Usual reading</th></tr></thead>
            <tbody>
              {[["11", "2", "Master number of intuition and insight"], ["111 / 1:11", "3", "A first spark: an idea or intention taking shape"], ["1111 / 11:11", "4", "Alignment and the moment to start building"], ["1212 / 12:12", "6", "Keep faith and keep going; support around you"]].map(([a, b, c]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Compare <Link className={A} href="/angel-numbers/111">111</Link>, <Link className={A} href="/angel-numbers/1212">1212</Link> and <Link className={A} href="/angel-numbers/1010">1010</Link> for the neighbouring meanings.
        </p>
      </section>

      <section id="combos">
        <h2 className={H2}>When 1111 shows up with other numbers</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li><strong>1111 and <Link className={A} href="/angel-numbers/222">222</Link>:</strong> a new beginning that needs patience and cooperation.</li>
          <li><strong>1111 and <Link className={A} href="/angel-numbers/333">333</Link>:</strong> start, then speak up and share what you are making.</li>
          <li><strong>1111 and <Link className={A} href="/angel-numbers/444">444</Link>:</strong> the beginning is on solid ground; keep building.</li>
          <li><strong>1111 and <Link className={A} href="/angel-numbers/555">555</Link>:</strong> a change is under way; stay flexible.</li>
          <li><strong>1111 and <Link className={A} href="/angel-numbers/999">999</Link>:</strong> one chapter closing as another opens.</li>
        </ul>
      </section>

      <section id="what-to-do">
        <h2 className={H2}>What to do when you see 1111</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]">
          <li><strong>Pause</strong> and notice the thought you had just before you saw it.</li>
          <li><strong>Name one intention</strong> in a single sentence.</li>
          <li><strong>Log it:</strong> date, time, place and what was on your mind. Patterns show up within a few weeks.</li>
          <li><strong>Take one small action</strong> within a day.</li>
          <li><strong>Drop one thing</strong> that does not fit what you want, such as a habit, a goal that is not really yours, or a draining commitment.</li>
        </ol>
        <p className={P}>
          If a dream keeps coming back alongside the number, try the <Link className={A} href="/dream">dream interpreter</Link>, or ask a question about your chart with <Link className={A} href="/ask">Ask the orb</Link>.
        </p>
      </section>

      <section id="faq">
        <h2 className={H2}>1111 angel number FAQ</h2>
        <div className="mt-4 space-y-3">
          {FAQ_1111.map((f) => <details key={f.q} className="glass p-5"><summary className="cursor-pointer font-display text-lg">{f.q}</summary><p className="mt-2 leading-[1.8] text-[#d8d3e6]">{f.a}</p></details>)}
        </div>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Clock odds assume glances at random moments: a 12-hour clock shows 11:11 for 2 of the day&apos;s 1,440 minutes and a 24-hour clock for 1. Expected sightings per year are checks per day × 365 × the share of minutes. Special-looking times were counted across all 720 distinct 12-hour clock times. Meanings are traditional interpretations offered for reflection and entertainment.
        </p>
      </section>
    </div>
  );
}
