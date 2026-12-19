import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

export const FAQ_222: { q: string; a: string }[] = [
  { q: "What does 222 mean?", a: "222 is the angel number of balance, partnership and trust in timing. It is the number 2, the number of pairs, cooperation and patience, repeated three times. The usual message is that what you have started is growing, even if you cannot see it yet, so keep going and work with others rather than forcing things alone." },
  { q: "What does it mean when you keep seeing 222 or 2:22?", a: "Traditionally it is read as reassurance: you are on the right path, and patience and cooperation will serve you better than pushing. On a 12-hour clock 2:22 shows twice a day; on a 24-hour clock, used across the UK and Europe, 12 minutes a day contain 222 because 22:20 to 22:29 count too." },
  { q: "What does 222 mean in love?", a: "For singles it is read as a sign that a meaningful connection is coming if you stay open. In a relationship it asks for balance, honest communication and give and take. It is one of the most positive numbers for love in angel number tradition." },
  { q: "What does 222 mean when thinking of someone?", a: "It is read as a sign that the connection matters and that the relationship needs balance: is it mutual, and are you both giving? It cannot tell you what the other person is thinking or feeling." },
  { q: "Does 222 mean my ex is coming back?", a: "Not on its own. After a breakup, 222 is usually read as healing and restoring balance in your life. A reconciliation only makes sense if both people have changed what caused the split." },
  { q: "Is 222 a twin flame number?", a: "Yes. In twin flame writing it is linked with balance between two people and is often read as a reassuring sign during separation or as a sign of reunion. The twin flame idea comes from modern spiritual writing, so treat it as reflection, not a timeline." },
  { q: "Does 222 mean my manifestation is coming?", a: "In manifestation teaching, 222 is read as the growing phase: the seed is planted and taking root, but it has not surfaced yet. The advice is to stay patient, keep taking small steady actions and stop checking for results every day." },
  { q: "What does 222 mean during pregnancy?", a: "Some people read 222 during pregnancy or while trying to conceive as a sign of balance, support and nurturing, partly because 2 + 2 + 2 = 6, the number of home and family. It cannot confirm, predict or rule out a pregnancy or twins; a test and your doctor or midwife can." },
  { q: "What is the difference between 222 and 2222?", a: "222 reduces to 6 and is read as balance and growth in progress. 2222 reduces to 8 and is read as the same message with more emphasis, often linked to stability and material results. Both point to patience and partnership." },
  { q: "Is 222 a warning?", a: "222 is almost always read as positive. The closest thing to a warning is a nudge about imbalance: overworking, giving too much in a relationship, or rushing a decision that needs another person's input." },
  { q: "What is the biblical meaning of 222?", a: "The Bible gives 222 no special meaning, and chapter and verse numbers were added long after the texts were written. Some Christians connect the number 2 with witness and agreement, and Genesis 2:22, where Eve is brought to Adam, is often quoted for partnership." },
  { q: "What does 222 mean in numerology?", a: "Three 2s amplify cooperation, diplomacy, intuition and patience. The digits add to 6, the number of home, love and responsibility. 222 also contains the master number 22, the master builder, so it is read as steady building with others." },
];

export default function Angel222Content() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["key-facts", "Key facts"], ["numerology", "Numerology"], ["love", "Love"], ["twin-flame", "Twin flames"], ["manifestation", "Manifestation"],
          ["career", "Career and money"], ["pregnancy", "Pregnancy"], ["bible", "Bible"], ["why", "Why you keep seeing it"], ["dates", "2/22 and 22:22"], ["compare", "222 vs 2222"], ["what-to-do", "What to do"], ["faq", "FAQ"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What does 222 mean? The short answer</h2>
        <p className={P}>
          222 is the angel number of balance, partnership and trust in timing. It is the number 2, the number of pairs, cooperation, diplomacy and patience, repeated three times for emphasis. When you keep seeing 222 on a clock (2:22), a receipt, a licence plate or a phone screen, the traditional message is reassuring: what you have started is growing, even if you cannot see the results yet.
        </p>
        <p className={P}>
          Where <Link className={A} href="/angel-numbers/111">111</Link> is the spark of a new beginning, 222 is the stage after it: the seed has been planted and now needs time, care and other people. This guide covers what 222 means in love, twin flames, manifestation, career and money, what people mean by 222 in pregnancy, what the Bible says, how 222 differs from 2222, and how often you would see it by chance on 12-hour and 24-hour clocks, using our own calculations.
        </p>
      </section>

      <section id="key-facts">
        <h2 className={H2}>Key facts about 222</h2>
        <ul className={UL}>
          <li><strong>Core meaning:</strong> balance, partnership, patience, trust and steady growth.</li>
          <li><strong>Numerology:</strong> three 2s (cooperation, amplified), the master number 22 inside it, and a digit sum of 6 (home, love, responsibility).</li>
          <li><strong>On a clock:</strong> 2:22 shows twice a day on a 12-hour clock. A 24-hour clock shows 222 for 12 minutes a day, three times as often, because 02:22, 12:22 and 22:20 to 22:29 all contain it.</li>
          <li><strong>Love:</strong> one of the most positive love numbers; for singles a connection, for couples balance and give and take.</li>
          <li><strong>Manifestation:</strong> the growing phase, after 111 plants the seed.</li>
          <li><strong>Maths:</strong> 222 = 2 × 3 × 37.</li>
        </ul>
      </section>

      <section id="meaning">
        <h2 className={H2}>The spiritual meaning of 222</h2>
        <p className={P}>
          Two is the first number that needs another. It stands for pairs and relationships, for the two sides of any choice, and for the balance between giving and receiving. Three 2s in a row turn that into a clear message about harmony: in your relationships, between work and rest, and between what you want and what you are willing to wait for.
        </p>
        <p className={P}>
          People often report seeing 222 in the middle of things rather than at the start: partway through a project, a few months into a relationship, during a separation, or while waiting for news. The most common reading is &quot;keep going, it is working&quot;. Spiritual writers describe it as a sign that your guides, angels or the universe are supporting you; a more practical reading is that 222 is a cue to stop forcing, trust the process and ask for help where you need it.
        </p>
        <p className={P}>
          In the sequence of triple numbers, 222 sits between <Link className={A} href="/angel-numbers/111">111</Link> (begin) and <Link className={A} href="/angel-numbers/333">333</Link> (grow and express), which is why it is so often described as the patient middle stage of any journey.
        </p>
      </section>

      <section id="numerology">
        <h2 className={H2}>222 in numerology: three twos, 22 and 6</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Layer</th><th className={TH}>How it is read</th></tr></thead>
            <tbody>
              {[["2 (three times)", "Cooperation, diplomacy, sensitivity, intuition and patience, amplified by repetition."], ["22 inside 222", "The master builder number: big visions turned into real, lasting results through steady work."], ["2 + 2 + 2 = 6", "Home, family, love, care and responsibility. The partnership theme turns toward nurturing."], ["222 = 2 × 3 × 37", "An even number with three prime factors, a quirky echo of its three 2s."]].map(([a, b]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Together, the numerology of 222 tells a simple story: work with others (2), build something that lasts (22), and look after the people and home it is for (6). In tarot, 2 is linked with the High Priestess, the card of intuition, and with the Two of Cups, the card of mutual attraction and partnership, which is why 222 is so strongly tied to love. Your <Link className={A} href="/astrology">sun sign</Link> and wider chart add personal context to any number you keep seeing.
        </p>
      </section>

      <section id="love">
        <h2 className={H2}>222 meaning in love and relationships</h2>
        <h3 className={H3}>If you are single</h3>
        <p className={P}>
          222 is read as a sign that a meaningful connection is on its way if you stay open. The useful version: be clear about the kind of partnership you want, and look for someone who meets you halfway. 222 favours slow-building, mutual attraction over instant sparks that fizzle.
        </p>
        <h3 className={H3}>If you are in a relationship</h3>
        <p className={P}>
          In a relationship, 222 asks about balance. Is the effort shared? Are you both heard? It is a good time for honest talk, small acts of care and compromise on something that has been a sticking point. If things are good, 222 is read as confirmation that the bond is strengthening.
        </p>
        <h3 className={H3}>Seeing 222 when thinking of someone</h3>
        <p className={P}>
          If 2:22 appears while a particular person is on your mind, it is read as a sign that the connection matters to you and deserves a balanced look: does it flow both ways? It does not reveal what the other person feels. Use it as a prompt to communicate honestly rather than to wait for more signs.
        </p>
        <h3 className={H3}>Seeing 222 about an ex</h3>
        <p className={P}>
          After a breakup, 222 is usually read as healing and restoring balance in your own life first. It is not, by itself, a sign that an ex will return. If a reunion does happen, the 222 reading is that it only works when both people have changed what caused the split. For a chart-based look at two people, try the <Link className={A} href="/compatibility-calculator">compatibility calculator</Link> or the <Link className={A} href="/composite-chart-calculator">composite chart</Link>.
        </p>
      </section>

      <section id="twin-flame">
        <h2 className={H2}>222 twin flame meaning</h2>
        <p className={P}>
          In twin flame writing, 222 is one of the most reassuring numbers, because it is all about two people in balance. <strong>Before meeting</strong>, it is read as a sign to prepare by becoming balanced in yourself. <strong>During a separation</strong>, it is read as reassurance that the time apart serves growth and that the connection is not lost. <strong>In a reunion</strong>, it marks a more balanced, mature second chapter.
        </p>
        <p className={P}>
          The healthiest reading of 222 here is that balance is shared: it does not ask one person to hold a connection up alone. The twin flame idea comes from modern spiritual writing and can keep people waiting on someone who is not showing up, so treat 222 as a reminder to look after your own life, not a promise about someone else&apos;s timing.
        </p>
      </section>

      <section id="manifestation">
        <h2 className={H2}>222 and manifestation</h2>
        <p className={P}>
          In law of attraction teaching, 222 is the growing phase. <Link className={A} href="/angel-numbers/111">111</Link> plants the seed, 222 is the seed taking root underground, and later numbers like <Link className={A} href="/angel-numbers/444">444</Link> and <Link className={A} href="/angel-numbers/888">888</Link> are read as structure and harvest. So seeing 222 while manifesting is usually read as &quot;it is working, do not dig the seed up to check&quot;.
        </p>
        <ol className={OL}>
          <li><strong>Restate your intention</strong> in one sentence, so you know what you are growing.</li>
          <li><strong>Let go of your own deadline</strong> for when it should show up.</li>
          <li><strong>Take one small, steady action</strong> instead of many anxious ones.</li>
          <li><strong>Ask for help</strong>: 222 is the number of partnership, so involve someone who can support the goal.</li>
        </ol>
      </section>

      <section id="career">
        <h2 className={H2}>222 meaning for career and money</h2>
        <p className={P}>
          <strong>Career:</strong> 222 is read as steady progress through teamwork. It favours collaboration, partnerships, mentoring and patient effort over solo sprints. If progress feels slow, 222 says that slow is not the same as stuck. It can also be a nudge to rebalance work and rest if you have been overdoing it.
        </p>
        <p className={P}>
          <strong>Money:</strong> the money reading is about balance and joint effort: review your budget, balance spending and saving, and look at shared finances or partnerships with clear agreements. Some readers link 222 to a second income stream. It is not a guarantee of wealth or a reason to take a financial risk, so make money decisions on the facts and, for big ones, with qualified advice.
        </p>
      </section>

      <section id="pregnancy">
        <h2 className={H2}>222 meaning in pregnancy and fertility</h2>
        <p className={P}>
          222 is one of the numbers people most often notice during pregnancy or while trying to conceive. Because 2 is the number of pairs and 2 + 2 + 2 = 6, the number of home and family, it is commonly read as a sign of support, balance and nurturing, and some people take it as reassurance or as a sign of a strong bond with the baby.
        </p>
        <p className={P}>
          You will also see claims online that 222 means you are pregnant, that you are having twins, or that it predicts the baby&apos;s sex. No number can tell you any of that. 222 cannot confirm, rule out or predict a pregnancy; a pregnancy test and a conversation with your doctor or midwife can. If you find 222 comforting, use it as a moment to rest, breathe and lean on the people around you.
        </p>
      </section>

      <section id="bible">
        <h2 className={H2}>222 meaning in the Bible</h2>
        <p className={P}>
          The Bible does not give the number 222 any special meaning, and its chapter and verse numbers were added many centuries after the texts were written. Some Christians connect the number 2 with witness and agreement, since Jewish law asked for two or three witnesses, and with Jesus&apos; words that where two or three gather in his name, he is there (Matthew 18:20).
        </p>
        <p className={P}>
          Genesis 2:22, where God forms Eve and brings her to Adam, is often quoted alongside 222 as a picture of partnership. Many Christian writers caution against treating numbers as messages and suggest using a sighting as a reminder to pray, reflect or reconcile with someone instead.
        </p>
      </section>

      <section id="why">
        <h2 className={H2}>Why you keep seeing 222: the numbers behind it</h2>
        <p className={P}>
          How often you see 222 depends a lot on your clock. On a 12-hour clock, only 2:22 and 12:22 contain the digits 222, so 4 minutes a day. On a 24-hour clock, the standard in the UK and most of Europe, 02:22, 12:22 and the whole of 22:20 to 22:29 contain 222, so 12 minutes a day, three times as often. Here is how often you would catch it by chance, glancing at random moments:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Clock checks per day</th><th className={TH}>Exactly 2:22 per year (12-hour)</th><th className={TH}>Any 222, 12-hour clock</th><th className={TH}>Any 222, 24-hour clock</th></tr></thead>
            <tbody>
              {[["10", "5.1", "10 a year (3% a day)", "30 a year (8% a day)"], ["30", "15.2", "30 a year (8% a day)", "91 a year (22% a day)"], ["60", "30.4", "61 a year (15% a day)", "183 a year (39% a day)"]].map(([a, b, c, d]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td><td className={TD}>{d}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Prices are rarer: only 19 of the 10,000 amounts from $0.00 to $99.99 contain 222, such as $2.22 or $22.25. Psychology does the rest. Once a number feels meaningful you notice it more and forget the times you saw nothing, the frequency illusion, and catching a &quot;special&quot; number feels rewarding enough that you start to look for it. None of this rules out personal meaning; it explains why 222 can seem to follow you.
        </p>
      </section>

      <section id="dates">
        <h2 className={H2}>2/22, 22:22 and 2:22 a.m.</h2>
        <ul className={UL}>
          <li><strong>22 February (2/22):</strong> treated in the angel number community as a day for intentions about love and partnership. In 2022 it fell on a Tuesday, 2/22/22, which went viral as &quot;Twosday&quot;. In 2028, 22 February is a Tuesday again.</li>
          <li><strong>22:22:</strong> a mirror hour on 24-hour clocks, read as 222 with extra emphasis on partnership and balance.</li>
          <li><strong>2:22 a.m.:</strong> waking at 2:22 is often read as a nudge to rest and rebalance. Practically, people tend to wake briefly between sleep cycles, and checking the clock then makes any time feel significant.</li>
          <li><strong>George Washington</strong> was born on 22 February 1732, a fun fact often quoted on 2/22.</li>
        </ul>
      </section>

      <section id="compare">
        <h2 className={H2}>222 vs 22, 2222 and other numbers</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Number</th><th className={TH}>Digit sum</th><th className={TH}>Usual reading</th></tr></thead>
            <tbody>
              {[["22", "22 (master)", "The master builder: big plans made real"], ["222 / 2:22", "6", "Balance, partnership, patience; growth in progress"], ["2222 / 22:22", "8", "The same message, louder; stability and results"], ["111", "3", "The spark before it: begin"], ["333", "9", "The stage after: grow and express"]].map(([a, b, c]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td></tr>)}
            </tbody>
          </table>
        </div>
        <h3 className={H3}>When 222 appears with other numbers</h3>
        <ul className={UL}>
          <li><strong>111 and 222:</strong> a new start that now needs patience and partnership.</li>
          <li><strong>222 and 333:</strong> balance first, then share and express what you are building.</li>
          <li><strong>222 and 444:</strong> you are supported; keep building steadily.</li>
          <li><strong>222 and <Link className={A} href="/angel-numbers/555">555</Link>:</strong> change is coming; keep your balance through it.</li>
          <li><strong>222 and <Link className={A} href="/angel-numbers/999">999</Link>:</strong> one chapter closing while a partnership or new balance forms.</li>
        </ul>
      </section>

      <section id="what-to-do">
        <h2 className={H2}>What to do when you see 222</h2>
        <ol className={OL}>
          <li><strong>Pause</strong> and notice what you were worrying about or hoping for.</li>
          <li><strong>Check the balance</strong>: where are you giving too much, or too little?</li>
          <li><strong>Reach out</strong> to one person: a partner, friend, colleague or mentor.</li>
          <li><strong>Choose patience</strong> over forcing one thing you have been rushing.</li>
          <li><strong>Log it</strong> with the date and what was on your mind, to see what it lines up with over a few weeks.</li>
        </ol>
        <p className={P}>
          If a dream keeps coming back alongside the number, try the <Link className={A} href="/dream">dream interpreter</Link>, or ask a question about your chart with <Link className={A} href="/ask">Ask the orb</Link>.
        </p>
      </section>

      <section id="faq">
        <h2 className={H2}>222 angel number FAQ</h2>
        <div className="mt-4 space-y-3">
          {FAQ_222.map((f) => <details key={f.q} className="glass p-5"><summary className="cursor-pointer font-display text-lg">{f.q}</summary><p className="mt-2 leading-[1.8] text-[#d8d3e6]">{f.a}</p></details>)}
        </div>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Clock odds assume glances at random moments. On a 12-hour clock, 2 of the 720 distinct times contain 222 (2:22 and 12:22), each shown twice a day, so 4 of the 1,440 minutes. On a 24-hour clock written with a leading zero, 12 of the 1,440 minutes contain 222. Expected sightings per year are checks per day × 365 × the share of minutes. Price counts cover every amount from $0.00 to $99.99 written without the decimal point. Weekdays come from the calendar. Meanings are traditional interpretations offered for reflection and entertainment, not medical, financial or relationship advice.
        </p>
      </section>
    </div>
  );
}
