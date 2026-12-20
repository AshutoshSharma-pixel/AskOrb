import Link from "next/link";

const P = "mt-3 leading-[1.8] text-[#d8d3e6]";
const H2 = "font-display text-2xl sm:text-3xl";
const H3 = "mt-6 font-display text-xl";
const TH = "py-2 pr-3 font-normal";
const TD = "py-2 pr-3";
const A = "underline underline-offset-4";
const UL = "mt-3 list-disc space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";
const OL = "mt-3 list-decimal space-y-2 pl-5 leading-[1.8] text-[#d8d3e6]";

// sign, decan, usual start (UTC, most common date 1950 to 2029), start range, Chaldean ruler, triplicity ruler, Golden Dawn card, Book T title
const D: [string, number, string, string, string, string, string, string][] = [
  ["Aries", 1, "20 Mar", "20 to 21 Mar", "Mars", "Mars", "2 of Wands", "Dominion"],
  ["Aries", 2, "30 Mar", "30 to 31 Mar", "Sun", "Sun", "3 of Wands", "Established Strength"],
  ["Aries", 3, "10 Apr", "9 to 10 Apr", "Venus", "Jupiter", "4 of Wands", "Perfected Work"],
  ["Taurus", 1, "20 Apr", "19 to 20 Apr", "Mercury", "Venus", "5 of Pentacles", "Material Trouble"],
  ["Taurus", 2, "30 Apr", "29 Apr to 1 May", "Moon", "Mercury", "6 of Pentacles", "Material Success"],
  ["Taurus", 3, "10 May", "10 to 11 May", "Saturn", "Saturn", "7 of Pentacles", "Success Unfulfilled"],
  ["Gemini", 1, "21 May", "20 to 21 May", "Jupiter", "Mercury", "8 of Swords", "Shortened Force"],
  ["Gemini", 2, "31 May", "30 May to 1 Jun", "Mars", "Venus", "9 of Swords", "Despair and Cruelty"],
  ["Gemini", 3, "11 Jun", "10 to 11 Jun", "Sun", "Saturn (Uranus)", "10 of Swords", "Ruin"],
  ["Cancer", 1, "21 Jun", "20 to 22 Jun", "Venus", "Moon", "2 of Cups", "Love"],
  ["Cancer", 2, "1 to 2 Jul", "1 to 2 Jul", "Mercury", "Mars (Pluto)", "3 of Cups", "Abundance"],
  ["Cancer", 3, "12 Jul", "11 to 13 Jul", "Moon", "Jupiter (Neptune)", "4 of Cups", "Blended Pleasure"],
  ["Leo", 1, "22 Jul", "22 to 23 Jul", "Saturn", "Sun", "5 of Wands", "Strife"],
  ["Leo", 2, "2 Aug", "1 to 3 Aug", "Jupiter", "Jupiter", "6 of Wands", "Victory"],
  ["Leo", 3, "12 Aug", "12 to 13 Aug", "Mars", "Mars", "7 of Wands", "Valour"],
  ["Virgo", 1, "23 Aug", "22 to 23 Aug", "Sun", "Mercury", "8 of Pentacles", "Prudence"],
  ["Virgo", 2, "2 Sep", "1 to 3 Sep", "Venus", "Saturn", "9 of Pentacles", "Material Gain"],
  ["Virgo", 3, "12 Sep", "12 to 13 Sep", "Mercury", "Venus", "10 of Pentacles", "Wealth"],
  ["Libra", 1, "23 Sep", "22 to 23 Sep", "Moon", "Venus", "2 of Swords", "Peace Restored"],
  ["Libra", 2, "3 Oct", "2 to 4 Oct", "Saturn", "Saturn (Uranus)", "3 of Swords", "Sorrow"],
  ["Libra", 3, "13 Oct", "12 to 14 Oct", "Jupiter", "Mercury", "4 of Swords", "Rest from Strife"],
  ["Scorpio", 1, "23 Oct", "22 to 24 Oct", "Mars", "Mars (Pluto)", "5 of Cups", "Loss in Pleasure"],
  ["Scorpio", 2, "2 Nov", "1 to 3 Nov", "Sun", "Jupiter (Neptune)", "6 of Cups", "Pleasure"],
  ["Scorpio", 3, "12 Nov", "11 to 13 Nov", "Venus", "Moon", "7 of Cups", "Illusionary Success"],
  ["Sagittarius", 1, "22 Nov", "21 to 23 Nov", "Mercury", "Jupiter", "8 of Wands", "Swiftness"],
  ["Sagittarius", 2, "2 Dec", "1 to 2 Dec", "Moon", "Mars", "9 of Wands", "Great Strength"],
  ["Sagittarius", 3, "12 Dec", "11 to 12 Dec", "Saturn", "Sun", "10 of Wands", "Oppression"],
  ["Capricorn", 1, "22 Dec", "21 to 22 Dec", "Jupiter", "Saturn", "2 of Pentacles", "Harmonious Change"],
  ["Capricorn", 2, "31 Dec", "31 Dec to 1 Jan", "Mars", "Venus", "3 of Pentacles", "Material Works"],
  ["Capricorn", 3, "10 Jan", "9 to 11 Jan", "Sun", "Mercury", "4 of Pentacles", "Earthly Power"],
  ["Aquarius", 1, "20 Jan", "19 to 21 Jan", "Venus", "Saturn (Uranus)", "5 of Swords", "Defeat"],
  ["Aquarius", 2, "30 Jan", "29 to 30 Jan", "Mercury", "Mercury", "6 of Swords", "Earned Success"],
  ["Aquarius", 3, "9 Feb", "8 to 9 Feb", "Moon", "Venus", "7 of Swords", "Unstable Effort"],
  ["Pisces", 1, "19 Feb", "18 to 19 Feb", "Saturn", "Jupiter (Neptune)", "8 of Cups", "Abandoned Success"],
  ["Pisces", 2, "28 Feb", "28 Feb to 1 Mar", "Jupiter", "Moon", "9 of Cups", "Material Happiness"],
  ["Pisces", 3, "10 Mar", "10 to 11 Mar", "Mars", "Mars (Pluto)", "10 of Cups", "Perfected Success"],
];

const FLAVOUR: [string, string, string, string][] = [
  ["Aries", "Pure Aries: direct, fast, competitive", "Leo flavour: proud, creative, wants recognition", "Sagittarius flavour: adventurous, restless, optimistic"],
  ["Taurus", "Pure Taurus: steady, sensual, loyal", "Virgo flavour: practical, precise, health-minded", "Capricorn flavour: ambitious, disciplined, long-term"],
  ["Gemini", "Pure Gemini: curious, quick, talkative", "Libra flavour: charming, social, fair-minded", "Aquarius flavour: inventive, independent, idealistic"],
  ["Cancer", "Pure Cancer: caring, protective, home-loving", "Scorpio flavour: intense, private, perceptive", "Pisces flavour: dreamy, empathetic, imaginative"],
  ["Leo", "Pure Leo: warm, expressive, generous", "Sagittarius flavour: big-hearted, travel and teaching", "Aries flavour: bold, driven, competitive"],
  ["Virgo", "Pure Virgo: analytical, helpful, detailed", "Capricorn flavour: serious, organised, career-focused", "Taurus flavour: calm, grounded, sensual"],
  ["Libra", "Pure Libra: diplomatic, stylish, partnership-minded", "Aquarius flavour: principled, unconventional, social causes", "Gemini flavour: witty, curious, communicative"],
  ["Scorpio", "Pure Scorpio: intense, determined, private", "Pisces flavour: intuitive, compassionate, spiritual", "Cancer flavour: protective, emotional, family-centred"],
  ["Sagittarius", "Pure Sagittarius: free, honest, philosophical", "Aries flavour: daring, impatient, pioneering", "Leo flavour: confident, generous, theatrical"],
  ["Capricorn", "Pure Capricorn: ambitious, responsible, patient", "Taurus flavour: steady, comfort-loving, practical", "Virgo flavour: precise, hardworking, modest"],
  ["Aquarius", "Pure Aquarius: original, detached, forward-looking", "Gemini flavour: clever, social, quick-thinking", "Libra flavour: charming, fair, relationship-oriented"],
  ["Pisces", "Pure Pisces: sensitive, imaginative, gentle", "Cancer flavour: nurturing, emotional, home-centred", "Scorpio flavour: deep, intense, transformative"],
];

export default function DecanContent() {
  return (
    <div className="mt-12 space-y-14">
      <nav className="flex flex-wrap gap-2 text-sm text-[#cfc6ea]">
        {[["quick-answer", "Quick answer"], ["which-decan", "Which decan am I?"], ["dates", "Decan dates"], ["birth-time", "Why birth time matters"], ["systems", "Three decan systems"], ["meanings", "Decan meanings"],
          ["tarot", "Decans and tarot"], ["history", "History"], ["use", "How to use your decan"], ["differ", "Why sites disagree"], ["method", "Method"]]
          .map(([id, t]) => <a key={id} href={"#" + id} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">{t}</a>)}
      </nav>

      <section id="quick-answer">
        <h2 className={H2}>What is a decan? The short answer</h2>
        <p className={P}>
          A decan is one third of a zodiac sign. Every sign covers 30 degrees of the zodiac, so it splits into three decans of 10 degrees each: the first decan runs from 0° to 9°59&apos;, the second from 10° to 19°59&apos; and the third from 20° to 29°59&apos;. That gives 36 decans around the whole zodiac. Each decan has its own ruling planet, which adds a second flavour to anything placed there. Two people with a Leo Sun can feel quite different if one has it at 3° Leo and the other at 25° Leo, because they sit in different decans with different rulers.
        </p>
        <p className={P}>
          This calculator finds the exact degree of your Sun, Moon, Rising sign and every planet, then shows the decan and decan ruler of each. It uses the Western tropical zodiac and the traditional Chaldean decans, and the tables below also give the modern triplicity rulers and the Golden Dawn tarot card for all 36 decans, so you can compare systems side by side.
        </p>
        <ul className={UL}>
          <li><strong>3 decans per sign, 36 in total</strong>, each exactly 10° wide.</li>
          <li><strong>The Sun spends 9.8 to 10.5 days</strong> in each decan, so the decan dates shift slightly from year to year.</li>
          <li><strong>The Moon changes decan every 18.2 hours</strong> on average, and your Rising sign roughly every 40 minutes.</li>
          <li><strong>The two main systems agree on only 9 of 36 decans</strong>, which is why different sites give different answers.</li>
        </ul>
      </section>

      <section id="which-decan">
        <h2 className={H2}>Which decan am I? Three ways to find out</h2>
        <ol className={OL}>
          <li><strong>Use the calculator above</strong> with your birth date, time and place. This is the only reliable way for the Moon and Rising sign, and the safest way for the Sun if your birthday is near a boundary.</li>
          <li><strong>Use the degree</strong> if you already know it from a <Link className={A} href="/birth-chart">birth chart</Link>: 0° to 9° is the first decan, 10° to 19° the second and 20° to 29° the third. A Sun at 14° Scorpio is in the second decan of Scorpio.</li>
          <li><strong>Use the date table below</strong> for a quick Sun-decan check. It is accurate for most birthdays, but if you were born within a day of a decan start date, check with the calculator.</li>
        </ol>
        <p className={P}>
          Decans apply to every planet and point, not only the Sun. Most decan articles only talk about your Sun decan because it can be guessed from a birthday. Your Moon decan and Rising decan are just as meaningful and need the calculator. To get your Sun, Moon and Rising together, see the <Link className={A} href="/big-3">Big 3 calculator</Link>.
        </p>
      </section>

      <section id="dates">
        <h2 className={H2}>Decan dates and rulers for all 36 decans</h2>
        <p className={P}>
          The table shows when the Sun usually enters each decan, using the most common date from 1950 to 2029 (in Universal Time), with the full range of start dates seen in those 80 years. Each decan ends the day before the next one starts. The Chaldean ruler is the traditional system this calculator uses; the triplicity ruler is the modern system found in many books and magazines, with modern planets in brackets.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Sign</th><th className={TH}>Decan</th><th className={TH}>Degrees</th><th className={TH}>Usual start</th><th className={TH}>Start range 1950 to 2029</th><th className={TH}>Chaldean ruler</th><th className={TH}>Triplicity ruler</th></tr></thead>
            <tbody>
              {D.map(([s, n, start, range, ch, tr]) => <tr key={s + n} className="border-t border-white/10"><td className={TD}>{s}</td><td className={TD}>{n}</td><td className={TD}>{(n - 1) * 10}° to {(n - 1) * 10 + 9}°59&apos;</td><td className={TD}>{start}</td><td className={TD}>{range}</td><td className={TD}>{ch}</td><td className={TD}>{tr}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          Notice that Mars rules two decans in a row in the Chaldean system: the third decan of Pisces and the first decan of Aries. The sequence of seven planets runs 36 times around the zodiac, so one planet has to appear six times, and Mars is the one that gets the extra decan.
        </p>
      </section>

      <section id="birth-time">
        <h2 className={H2}>Why your birth time matters (our data)</h2>
        <p className={P}>
          Many decan pages give a single date range for each decan and stop there. Our calculations show why that is not always enough.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Placement</th><th className={TH}>How long it stays in one decan</th><th className={TH}>What that means</th></tr></thead>
            <tbody>
              {[["Sun", "9.8 to 10.5 days", "86 of the 365 calendar dates fell in either of two decans between 1950 and 2029, depending on the year and time"], ["Moon", "18.2 hours on average (15.7 to 20.3)", "You need your birth time; a birthday alone cannot give your Moon decan"], ["Rising sign (London)", "40 minutes on average (17 to 58)", "Even a 20-minute error in birth time can change your Rising decan"], ["Rising sign (New York)", "40 minutes on average (23 to 51)", "Same pattern at lower latitudes, with less extreme short and long decans"]].map(([a, b, c]) => <tr key={a} className="border-t border-white/10"><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          In plain terms: for almost a quarter of all birthdays, the Sun decan depends on the year you were born and, on the changeover day itself, the time. That happens because a calendar year is not exactly 365 days, leap years reset the dates, and the Sun moves slightly faster in January than in July. If your birthday is within a day of a start date in the table, trust the calculator over any date chart. The <Link className={A} href="/sun-sign-calculator">Sun sign calculator</Link> handles the same problem for sign cusps.
        </p>
      </section>

      <section id="systems">
        <h2 className={H2}>Chaldean, triplicity and Manilius: the three decan systems</h2>
        <h3 className={H3}>Chaldean decans (faces)</h3>
        <p className={P}>
          The traditional system. Starting with Mars at 0° Aries, the decans are ruled in turn by the seven classical planets in the Chaldean order, from slowest to fastest as seen from Earth: Saturn, Jupiter, Mars, Sun, Venus, Mercury and Moon, repeated around the zodiac. This is the system of Hellenistic and medieval astrology, of William Lilly&apos;s table of &quot;faces&quot; in Christian Astrology (1647) and of the Golden Dawn tarot. It is the default here.
        </p>
        <h3 className={H3}>Triplicity decans</h3>
        <p className={P}>
          The system most popular in modern magazines. Each sign&apos;s three decans are ruled by the three signs of its element in zodiac order: the first by the sign itself, the second by the next sign of the same element and the third by the one after that. So the Aries decans belong to Aries (Mars), Leo (Sun) and Sagittarius (Jupiter). Modern versions use Uranus, Neptune and Pluto for Aquarius, Pisces and Scorpio decans.
        </p>
        <h3 className={H3}>Decans of Manilius</h3>
        <p className={P}>
          A rarer scheme from the Roman poet Manilius, in which each decan is given a sign rather than a planet, running through the zodiac in order. Some chart services still offer it as an option.
        </p>
        <p className={P}>
          How different are the two main systems? We compared all 36 decans: the Chaldean and triplicity rulers agree on only 9 (25%), namely Aries 1 and 2, Taurus 3, Leo 2 and 3, Libra 2, Scorpio 1, Aquarius 2 and Pisces 3. Neither is &quot;wrong&quot;; they are different traditions, so it helps to know which one a writer is using.
        </p>
      </section>

      <section id="meanings">
        <h2 className={H2}>Decan meanings for all 12 signs</h2>
        <p className={P}>
          Popular decan descriptions usually follow the triplicity system, because it is easy to read: the second and third decans borrow a little of the other two signs of the same element. Here is that reading in brief. The Chaldean ruler in the table above adds a further planetary layer if you want to go deeper.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Sign</th><th className={TH}>First decan</th><th className={TH}>Second decan</th><th className={TH}>Third decan</th></tr></thead>
            <tbody>
              {FLAVOUR.map(([s, a, b, c]) => <tr key={s} className="border-t border-white/10"><td className={TD}>{s}</td><td className={TD}>{a}</td><td className={TD}>{b}</td><td className={TD}>{c}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          A decan never replaces your sign. A third-decan Leo is still a Leo; the decan only colours how the Leo energy comes out. Element balance matters too: if the decans of your planets lean heavily one way, the <Link className={A} href="/element-balance-calculator">element balance calculator</Link> shows the bigger picture.
        </p>
      </section>

      <section id="tarot">
        <h2 className={H2}>Decans and tarot: the 36 Minor Arcana cards</h2>
        <p className={P}>
          In the late nineteenth century the Hermetic Order of the Golden Dawn matched the 36 decans to the 36 numbered Minor Arcana cards from 2 to 10 (the Aces stand for whole elements). The suit follows the element: Wands for fire, Cups for water, Swords for air and Pentacles for earth. The number follows the modality: 2 to 4 for cardinal signs, 5 to 7 for fixed signs and 8 to 10 for mutable signs. Each card also carries the Chaldean decan ruler, which is why the Golden Dawn system and the Chaldean decans always match.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-[#bdb3dd]"><tr><th className={TH}>Decan</th><th className={TH}>Planet in sign</th><th className={TH}>Tarot card</th><th className={TH}>Golden Dawn title</th></tr></thead>
            <tbody>
              {D.map(([s, n, , , ch, , card, title]) => <tr key={s + n + "t"} className="border-t border-white/10"><td className={TD}>{s} {n}</td><td className={TD}>{ch} in {s}</td><td className={TD}>{card}</td><td className={TD}>{title}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className={P}>
          The titles come from the Golden Dawn&apos;s Book T and are short summaries of how the planet behaves in that part of the sign. Many tarot readers use the card for their Sun decan as a personal card. You can draw cards in our <Link className={A} href="/tarot">tarot reading</Link>.
        </p>
      </section>

      <section id="history">
        <h2 className={H2}>Where decans come from: a short history</h2>
        <p className={P}>
          Decans are older than the zodiac signs themselves. In ancient Egypt, astronomers tracked 36 groups of stars that rose in turn through the year, each marking roughly ten days; lists of these star groups appear on coffin lids from around the twenty-first century BCE, where they served as star clocks for the night. Because 36 ten-day periods do not quite fill a year, the system needed constant adjustment.
        </p>
        <p className={P}>
          When Greek astrologers in Hellenistic Egypt built the twelve-sign zodiac in the last centuries BCE, they fitted the 36 decans into it, three per sign, and gave each a planetary ruler. Later writers linked decans to parts of the body, from the head (first decan of Aries) to the feet (last decan of Pisces), and to images used in talismans, a tradition that runs through the Picatrix and Cornelius Agrippa. In the medieval system of essential dignities, a planet in its own face scores the lowest of the five dignities (one point in Lilly&apos;s scoring, against five for a planet in its own sign), so decans were always a fine-tuning tool rather than a headline factor.
        </p>
      </section>

      <section id="use">
        <h2 className={H2}>How to use your decans</h2>
        <ul className={UL}>
          <li><strong>Read the sign first.</strong> Your Sun sign, Moon sign and Rising sign set the tone; the decan refines it.</li>
          <li><strong>Find the decan ruler in your chart.</strong> If your Sun is in a Mars decan, look at where Mars sits by sign and house. Its condition colours how your Sun expresses itself, a little like a sub-ruler.</li>
          <li><strong>Check your Rising decan.</strong> It adds detail to first impressions and your approach to life. The <Link className={A} href="/chart-ruler-calculator">chart ruler calculator</Link> covers the main ruler of the Rising sign.</li>
          <li><strong>Look for repeats.</strong> If several planets share one decan ruler, that planet gains extra weight in your chart.</li>
          <li><strong>Use it for timing.</strong> Transits to your decan ruler can be read as indirect activations of the placement it rules.</li>
        </ul>
      </section>

      <section id="differ">
        <h2 className={H2}>Why different sites give you different decans</h2>
        <ul className={UL}>
          <li><strong>Different systems:</strong> Chaldean and triplicity rulers differ for 27 of the 36 decans.</li>
          <li><strong>Date-only lookups:</strong> date tables cannot handle birthdays near a boundary, and some published tables contain overlapping or impossible ranges.</li>
          <li><strong>Different degree conventions:</strong> some writers say the second decan is 11° to 20°, others 10° to 19°59&apos;. Astrologers count the first degree as 0°, so 10°00&apos; is the start of the second decan.</li>
          <li><strong>Modern planets:</strong> some tables put Uranus, Neptune or Pluto in charge of certain decans, others keep the traditional seven.</li>
          <li><strong>Zodiac:</strong> this calculator uses the Western tropical zodiac. Sites built on a different zodiac place every planet about 24 degrees away and give different results.</li>
        </ul>
      </section>

      <section id="method">
        <h2 className={H2}>How we worked out the numbers</h2>
        <p className={P}>
          Planet positions come from the astronomy-engine library using the tropical zodiac. Decan start dates are the moments the Sun reached each multiple of 10° of ecliptic longitude in every year from 1950 to 2029, reported in Universal Time; the &quot;usual start&quot; is the most common calendar date. A calendar date counts as ambiguous if the Sun&apos;s decan at 00:00 and 23:59 UTC differed in any of those years, or differed between years. Moon decan durations cover every change in 2026; Rising decan durations cover two days from 1 June 2026 at London and New York. The system comparison uses the seven traditional rulers. Decan meanings are traditional interpretations offered for reflection and entertainment.
        </p>
      </section>
    </div>
  );
}
