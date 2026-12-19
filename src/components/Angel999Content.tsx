import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

export const FAQ_999: { q: string; a: string }[] = [
  { q: "What does 999 mean as an angel number?", a: "999 is read as a sign of completion: a chapter of your life is closing so a new one can begin. It is the number 9, the last single digit and the number of endings, wisdom and compassion, repeated three times. Its message is to finish what needs finishing and let go of what you have outgrown." },
  { q: "Does 999 mean my relationship is ending?", a: "Not necessarily. 999 more often points to the end of a pattern or phase inside a relationship, such as old arguments or an unequal dynamic. Sometimes a relationship has genuinely run its course, but the number cannot decide that for you; your own honest assessment can." },
  { q: "What does 999 mean in love?", a: "In love, 999 is about closure and healing. Couples are asked to release old conflicts and grow into a more mature bond. Singles are asked to heal past relationships first so the next one starts fresh. After a breakup it is read as permission to close the chapter." },
  { q: "What does 999 mean for twin flames?", a: "In twin flame writing, 999 marks the end of a cycle, such as a separation phase or a karmic lesson. Some writers read it as a step toward reunion, others as a sign to move on. It cannot guarantee either; the healthiest reading is to focus on your own growth." },
  { q: "What does 999 mean in the Bible?", a: "The number 999 does not appear in the Bible. Christian readings build on the number 9: there are nine fruits of the Spirit in Galatians 5:22 to 23, and Jesus cried out at the ninth hour on the cross (Mark 15:34). Any meaning for 999 itself is interpretation, not Scripture." },
  { q: "Is 999 a sign of death?", a: "No. In angel number tradition 999 symbolises endings of chapters, not of lives, and it does not predict death or illness. If you are grieving and keep seeing it, many people find comfort in reading it as a gentle sign of closure. If you have a real health or safety worry, speak to a professional." },
  { q: "What does 999 mean for money and career?", a: "999 is read as the end of a work or money chapter: a role you have outgrown, a finished project or an old money habit. The advice is to tie up loose ends, clear debts where you can and choose the next step deliberately. It is not a prediction of loss or a windfall." },
  { q: "Why do I keep seeing 999?", a: "999 never appears on a 12-hour or 24-hour clock, so sightings come from prices such as $9.99 and $99.99, gold bars stamped 999, phone numbers and in the UK the emergency number. Charm pricing makes 9s unusually common on receipts, so 999 shows up more than you might expect." },
  { q: "What does 999 mean in Chinese?", a: "In Mandarin, 9 (jiǔ) sounds like 久 (jiǔ), 'long-lasting', so 999 suggests something that lasts forever. That is why 99 or 999 roses are a romantic gesture meaning lasting love." },
  { q: "Is 999 an upside-down 666?", a: "Visually, yes: turn 666 upside down and you get 999, which is why some people call it the opposite of 666. That reading is popular but is not found in the Bible. In angel numbers, 666 means rebalancing and 999 means completion." },
  { q: "What is the difference between 999 and 9999?", a: "Both mean completion. 999 is usually read as a specific chapter closing, while 9999 (adding to 36, then 9) is read as a bigger, longer life cycle ending. Both reduce straight back to 9." },
  { q: "What is 999 in the UK?", a: "999 is the UK's emergency telephone number. Launched in London on 30 June 1937, it was the world's first emergency number. If you are in danger in the UK, call 999 (112 also works)." },
];

export default function Angel999Content() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["key-facts", "Key facts"], ["numerology", "Numerology"], ["love", "Love"], ["twin-flame", "Twin flames"], ["career", "Career and money"],
          ["bible", "Bible"], ["death", "Is 999 a bad sign?"], ["culture", "999 around the world"], ["why", "Why you keep seeing it"], ["compare", "999 vs other numbers"], ["what-to-do", "What to do"], ["faq", "FAQ"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What does 999 mean? The short answer</h2>
        <p className={P}>
          Angel number 999 is read as a sign of completion. A chapter of your life, such as a job, a relationship pattern, a belief or an old version of yourself, is closing so a new one can open. It is the number 9, the last single digit and the number of endings, wisdom and compassion, repeated three times. Its message is gentle but clear: finish what needs finishing, forgive what you can, and let go of what you have outgrown.
        </p>
        <p className={P}>
          999 is also the UK&apos;s emergency number, the fineness stamp on pure gold, a symbol of lasting love in Chinese and an upside-down 666. This guide covers all of that, what 999 means in love, twin flames, career and the Bible, answers the &quot;is it a bad sign?&quot; question honestly, and adds our own data on where you actually see it.
        </p>
      </section>

      <section id="key-facts">
        <h2 className={H2}>Key facts about 999</h2>
        <ul className={UL}>
          <li><strong>Core meaning:</strong> completion, closure, release, wisdom and preparing for a new chapter.</li>
          <li><strong>Numerology:</strong> 9 + 9 + 9 = 27, then 2 + 7 = 9. Every multiple of 9 reduces back to 9.</li>
          <li><strong>Bible:</strong> 999 does not appear in Scripture; meanings are built on the number 9.</li>
          <li><strong>On a clock:</strong> never. Minutes only run to 59, so 9:99 does not exist.</li>
          <li><strong>Maths:</strong> 999 = 9 × 111 = 27 × 37, the largest three-digit number.</li>
          <li><strong>UK:</strong> the world&apos;s first emergency telephone number, since 1937.</li>
        </ul>
      </section>

      <section id="numerology">
        <h2 className={H2}>999 in numerology: the number that always returns to 9</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Layer</th><th className={TH}>How it is read</th></tr></thead>
            <tbody>
              {[["9 (three times)", "Endings, wisdom, compassion and service, amplified."], ["9 + 9 + 9 = 27, then 9", "The number reduces to itself: a cycle complete in every sense."], ["Last single digit", "The end of the 1 to 9 cycle, just before 1 begins again."], ["999 = 1,000 minus 1", "One step from a new order of magnitude: the threshold before a fresh start."]].map(([a, b]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Nine has a unique property: add up the digits of any multiple of 9 and you always get 9 again (18, 27, 36 and so on). That self-returning quality is why numerologists treat 9 as the number of completion and why 999 feels so final. In Western astrology, Sagittarius is the ninth sign and the 9th house of the birth chart rules beliefs, higher learning, long journeys and the search for meaning. In tarot, card 9 is the Hermit, who steps back to reflect before the next stage. Your <Link className={A} href="/house-calculator">9th house placements</Link> show where this theme lives in your own chart.
        </p>
      </section>

      <section id="love">
        <h2 className={H2}>999 meaning in love and relationships</h2>
        <h3 className={H3}>If you are in a relationship</h3>
        <p className={P}>
          999 usually points to the end of a phase rather than the end of the relationship: an old argument, an unequal dynamic or a habit that keeps you stuck. Letting that close can open a more mature chapter. Sometimes a relationship really has run its course; the number cannot make that call, but it can prompt an honest conversation.
        </p>
        <h3 className={H3}>If you are single</h3>
        <p className={P}>
          For singles, 999 is read as a sign to close the door on the past: heal old hurts, drop the pattern of choosing the same kind of partner, and clear space for something new.
        </p>
        <h3 className={H3}>Seeing 999 when thinking of someone</h3>
        <p className={P}>
          If 999 appears while a person is on your mind, it is read as a question: is something between you complete, or ready to be forgiven? It cannot reveal what they feel. For a chart-based look at a connection, try the <Link className={A} href="/compatibility-calculator">compatibility calculator</Link>.
        </p>
        <h3 className={H3}>999 after a breakup</h3>
        <p className={P}>
          After a breakup, 999 is one of the most comforting numbers to see. It is read as confirmation that the chapter has closed, and permission to grieve it, learn from it and move on.
        </p>
      </section>

      <section id="twin-flame">
        <h2 className={H2}>999 twin flame meaning: separation and reunion</h2>
        <p className={P}>
          In twin flame writing, 999 marks the end of a cycle. Writers disagree on what comes next: some read it as the end of a separation, others as a sign of separation ahead, others as a sign to release the connection entirely.
        </p>
        <ul className={UL}>
          <li><strong>In separation:</strong> often read as the close of a healing phase. No number can promise a reunion.</li>
          <li><strong>In union:</strong> an old dynamic (power struggles, chasing and running) ending so a calmer one can begin.</li>
          <li><strong>If you feel stuck:</strong> 999 is a strong sign to turn the focus back to your own life.</li>
        </ul>
        <p className={P}>
          The twin flame idea comes from modern spiritual writing, not psychology. Because 999 is about endings, the healthiest reading is that something in you is completing, whatever happens with the other person.
        </p>
      </section>

      <section id="career">
        <h2 className={H2}>999 meaning for career and money</h2>
        <p className={P}>
          <strong>Career:</strong> 999 is read as the end of a professional chapter: a role you have outgrown, a project wrapping up or a field that no longer fits your values. The practical advice is to finish well, update your CV, keep good relationships and choose the next step deliberately rather than leaping in a panic.
        </p>
        <p className={P}>
          <strong>Money:</strong> the money reading is about closing old patterns: paying off a debt, cancelling unused subscriptions, ending an anxious spending habit. It is not a prediction of loss or of a windfall. Big money decisions should rest on facts and, where needed, qualified advice.
        </p>
      </section>

      <section id="bible">
        <h2 className={H2}>999 in the Bible</h2>
        <p className={P}>
          The number 999 does not appear in the Bible. Christian readings of 999 build on the number 9, which has several notable associations in Scripture:
        </p>
        <ul className={UL}>
          <li><strong>The fruit of the Spirit:</strong> Galatians 5:22 to 23 lists nine: love, joy, peace, patience, kindness, goodness, faithfulness, gentleness and self-control.</li>
          <li><strong>The ninth hour:</strong> Jesus cried out from the cross at the ninth hour (Mark 15:34), and the ninth hour was a set time of prayer (Acts 3:1).</li>
          <li><strong>Gifts of the Spirit:</strong> 1 Corinthians 12:8 to 10 lists nine spiritual gifts.</li>
        </ul>
        <p className={P}>
          Some Christians read 999 as completion emphasised three times, or as the opposite of <Link className={A} href="/angel-numbers/666">666</Link> because it is 666 turned upside down. Both are later interpretations rather than biblical teaching, and some Christian teachers caution against treating numbers as personal signs at all. Angel numbers come from modern spirituality, not Scripture.
        </p>
      </section>

      <section id="death">
        <h2 className={H2}>Is 999 a bad sign? Endings, fear and grief</h2>
        <p className={P}>
          Because 999 is the &quot;endings&quot; number, people sometimes worry it is an omen of loss or death. It is not. In angel number tradition, 999 is about chapters closing, not lives, and it does not predict illness, accidents or death. Most writers describe it as one of the most supportive numbers to see during a hard transition.
        </p>
        <p className={P}>
          If you are grieving and keep noticing 999, many people find comfort in reading it as a sign of closure and continuing love. If a fear of numbers like this is causing you real distress, or you have a genuine health or safety worry, talk to a doctor or someone you trust.
        </p>
      </section>

      <section id="culture">
        <h2 className={H2}>999 around the world</h2>
        <ul className={UL}>
          <li><strong>The UK&apos;s emergency number:</strong> 999 launched in London on 30 June 1937, after a fatal fire in 1935, and was the first emergency telephone number in the world. The US 911 system followed in 1968. If you are in the UK and in danger, call 999; 112 also works.</li>
          <li><strong>Gold and silver:</strong> &quot;999&quot; stamped on a bar or coin means 99.9% pure, also called &quot;three nines fine&quot; and equal to 24 karat. Even purer bullion is stamped 9999.</li>
          <li><strong>Chinese:</strong> 9 (jiǔ) sounds like 久 (jiǔ), &quot;long-lasting&quot;, so 999 suggests forever. Giving 99 or 999 roses is a classic romantic gesture.</li>
          <li><strong>Music:</strong> the rapper Juice WRLD used 999 as his signature number, describing it as taking something negative and turning it into something positive. Many fans see it that way today.</li>
          <li><strong>Upside-down 666:</strong> flip 666 and you get 999, which is why it is often called its opposite.</li>
        </ul>
      </section>

      <section id="why">
        <h2 className={H2}>Why you keep seeing 999 (prices, not clocks)</h2>
        <p className={P}>
          Like 666, 777 and 888, 999 can never appear on a digital clock: there is no 9:99, and no 24-hour time contains three 9s in a row. But 999 has a secret advantage over the others: prices.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Where</th><th className={TH}>How often 999 shows up</th></tr></thead>
            <tbody>
              {[["12-hour or 24-hour clock", "Never"], ["All prices from $0.00 to $99.99", "19 of 10,000 amounts (0.19%) if prices were random"], ["Real-world prices", "Far more often: $9.99, $99.99 and $999 are classic 'charm prices'"], ["Precious metals", "Every '999 fine' gold or silver stamp"], ["UK", "Ambulances, police cars and public safety signs"]].map(([a, b]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Shops love prices ending in .99, so 999 is the one triple number that retail actively pushes in front of you. Add the frequency illusion (once a number feels meaningful, you notice every instance) and it is no surprise 999 seems to follow you. That does not take away personal meaning; it explains why the sightings come thick and fast.
        </p>
      </section>

      <section id="compare">
        <h2 className={H2}>999 vs 99, 9999, 666 and 111</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Number</th><th className={TH}>Digit sum</th><th className={TH}>Usual reading</th></tr></thead>
            <tbody>
              {[["99", "18, then 9", "Completion through service and compassion"], ["999", "27, then 9", "A chapter closing so a new one can begin"], ["9999", "36, then 9", "A bigger life cycle ending"], ["666", "18, then 9", "Rebalance; the upside-down partner of 999"], ["111", "3", "The new beginning that follows 999"]].map(([a, b, c]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td></tr>)}
            </tbody>
          </table>
        </div>
        <h3 className={H3}>When 999 appears with other numbers</h3>
        <ul className={UL}>
          <li><strong>999 and <Link className={A} href="/angel-numbers/111">111</Link>:</strong> one door closes, another opens almost straight away.</li>
          <li><strong><Link className={A} href="/angel-numbers/444">444</Link> and 999:</strong> you are supported through the ending.</li>
          <li><strong><Link className={A} href="/angel-numbers/555">555</Link> and 999:</strong> a change that completes something.</li>
          <li><strong><Link className={A} href="/angel-numbers/777">777</Link> and 999:</strong> the lesson is learned; time to move on.</li>
          <li><strong><Link className={A} href="/angel-numbers/888">888</Link> and 999:</strong> collect the reward, then close the chapter.</li>
        </ul>
      </section>

      <section id="what-to-do">
        <h2 className={H2}>What to do when you see 999</h2>
        <ol className={OL}>
          <li><strong>Name what is ending</strong>: a job, a habit, a dynamic, a belief.</li>
          <li><strong>Finish one loose end</strong> today: a reply, a payment, a conversation.</li>
          <li><strong>Forgive</strong> where you can, including yourself.</li>
          <li><strong>Rest</strong> before rushing into the next thing.</li>
          <li><strong>Log it</strong> with the date and context to see what it lines up with over a few weeks.</li>
        </ol>
        <p className={P}>
          If a dream keeps coming back alongside the number, try the <Link className={A} href="/dream">dream interpreter</Link>, or ask a question about your chart with <Link className={A} href="/ask">Ask the orb</Link>.
        </p>
      </section>

      <section id="faq">
        <h2 className={H2}>999 angel number FAQ</h2>
        <div className="mt-4 space-y-3">
          {FAQ_999.map((f) => <details key={f.q} className="glass p-5"><summary className="cursor-pointer font-display text-lg">{f.q}</summary><p className="mt-2 leading-[1.8] text-[#d8d3e6]">{f.a}</p></details>)}
        </div>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Clock checks cover all 720 distinct 12-hour times and all 1,440 24-hour times written with a leading zero; none contain 999. Price counts cover every amount from $0.00 to $99.99 written without the decimal point, assuming every amount is equally likely; real prices cluster on .99, so 999 is more common in practice. Angel number meanings are traditional interpretations offered for reflection and entertainment; religious and cultural meanings are summarised from Scripture and published sources and vary between traditions.
        </p>
      </section>
    </div>
  );
}
