// Copy for the fourth wave of free tools: lunar return, secondary progressions, aspects, houses, astrocartography. Western tropical astrology only.
import type { ToolPageDef } from "./chartTools";

const OK = "Astrology is offered for entertainment and self-reflection and is not scientifically validated.";
const std = (extra: { q: string; a: string }[]) => [
  ...extra,
  { q: "Does this use the tropical or sidereal zodiac?", a: "Tropical, the Western astrology standard. Sidereal zodiacs, which some traditions use, sit about 24 degrees behind the tropical one, so many placements would fall in a different sign." },
  { q: "Is this calculator free?", a: "Yes. No sign-up or email is needed, and your birth details are not saved to our database." },
];

export const WAVE4_DEFS: Record<string, ToolPageDef> = {
  "/lunar-return-calculator": {
    path: "/lunar-return-calculator", mode: "none", widget: "lunar",
    title: "Lunar Return Calculator: Your Monthly Moon Return Chart (Free)", h1: "Lunar return calculator", eyebrow: "Monthly forecast",
    description: "Free lunar return calculator. Enter your birth details to get the exact date and time of your next lunar return, with the chart, Rising sign and Moon house for the month.",
    lead: "Your lunar return happens about every 27 days, when the Moon comes back to the exact degree it held at your birth. Enter your birth details to get the exact moment and the chart for that month.",
    short: { q: "What is a lunar return?", a: "A lunar return is the moment the transiting Moon returns to the exact zodiac degree it occupied when you were born. It happens about every 27.3 days. Astrologers cast a chart for that moment and read its Rising sign, Moon house and aspects as the emotional theme of the month ahead." },
    sections: [
      { h: "What a lunar return is", p: ["The Moon travels around the whole zodiac in about 27.3 days. Each time it reaches the position it held at your birth, it is back at your natal Moon, and astrologers call that your lunar return. It comes a little more than twelve times a year, which is why this calculator shows your next 13.", `The chart for that moment is read the way a solar return is, but on a one-month scale. The Moon rules mood, habits and needs, so a lunar return chart is mostly used to look at how you are likely to feel and what will occupy your attention until the next one. ${OK}`] },
      { h: "How to read your lunar return chart", p: ["Start with the Rising sign of the chart. It sets the tone of the month, in the same way your natal Rising sign shapes how you meet life. Next look at the house the Moon falls in, because that house is where your feelings and attention tend to gather. A Moon in the 6th house points to routines, work and health. A Moon in the 7th points to partners, and so on. The tool lists the theme of each house.", "Then look at the other planets by house and at their aspects to the Moon. Planets on the angles (the Ascendant, Midheaven, Descendant and IC) are the loudest. You can compare the lunar return chart with your natal chart in the birth chart calculator to see which natal placements the month activates."] },
      { h: "Why the place matters", p: ["The Moon's position at the return moment is the same everywhere, but the houses and the Rising sign depend on where you are standing. Most astrologers cast a lunar return for the place you are in at that time, so this calculator lets you enter a different city. Choose where you will be, not where you were born, if you are travelling.", "The exact moment also depends on your birth time. The Moon moves about half a degree an hour, so an error of an hour in your birth time moves the return by about an hour and can change the Rising sign. That is why this tool asks for an exact birth time."] },
      { h: "Lunar return, solar return and the monthly New Moon", p: ["A solar return is the yearly chart for the day the Sun returns to its natal degree, and it sets a theme for the year. A lunar return is the monthly chart, and it is more personal and more changeable. The New Moon in the sky each month is a different event: it is the same for everyone, while your lunar return is calculated for your own natal Moon. Use the solar return calculator and the moon phase calendar together with this tool."] },
    ],
    faq: std([
      { q: "How often is a lunar return?", a: "About every 27.3 days, so a little more than once a month and a little over 13 times a year." },
      { q: "Do I need my exact birth time?", a: "Yes. The Moon moves about half a degree an hour, so the return moment and the Rising sign both depend on your birth time." },
      { q: "Which city should I use for the chart?", a: "The city you will be in when the lunar return happens. Tick the box above to enter it. If you are at home, leave it unticked and your birth city is used." },
      { q: "Is the lunar return the same as a New Moon?", a: "No. A New Moon is the same for everyone. Your lunar return is when the Moon reaches your own natal Moon degree, and it can fall in any phase." },
    ]),
    related: ["/solar-return-calculator", "/moon-phase-calendar", "/transit-calculator"],
  },

  "/secondary-progressions-calculator": {
    path: "/secondary-progressions-calculator", mode: "none", widget: "progress",
    title: "Secondary Progressions Calculator: Progressed Chart (Free)", h1: "Secondary progressions calculator", eyebrow: "Progressed chart",
    description: "Free secondary progressions calculator. See your progressed Sun, Moon, Ascendant and planets for any date, progressed aspects to your natal chart, and upcoming sign changes.",
    lead: "Secondary progressions show how your inner life develops over the years. Enter your birth details and a date to see your progressed Sun, Moon and planets, the aspects they make to your natal chart, and when they change sign.",
    short: { q: "What are secondary progressions?", a: "Secondary progressions move your birth chart forward using a day-for-a-year rule: the sky on the 30th day after your birth is read as your chart at age 30. The progressed Moon changes sign about every two and a half years and the progressed Sun about every 30 years, so progressions track slow personal development." },
    sections: [
      { h: "How secondary progressions work", p: ["The method assumes that the first days of life symbolise the years that follow. To progress your chart to age 30, astrologers look at where the planets were 30 days after your birth. This calculator uses the tropical year (365.2422 days) as the length of a progressed day.", "Because planets move slowly, most of the progressed chart looks like your natal chart. The progressed Moon is the exception. It travels about 12 to 13 degrees a year in progressed time, so it changes sign roughly every 2.5 years and completes the zodiac in about 27 years."] },
      { h: "The progressed Sun, Moon and Ascendant", p: ["The progressed Sun changes sign only about once in 30 years, and a change is read as a shift in how you express yourself. The progressed Moon sets the emotional climate for the current stretch of life, and its phase, measured from the progressed Sun, gives a 29.5-year cycle that starts at your natal phase. The progressed Ascendant and Midheaven, which need a birth time, are advanced here by the progressed Sun's movement in right ascension (the solar arc in RA method) at your birth latitude.", "A progressed Moon in a house of your natal chart shows where your emotional attention is placed at that time. Mercury, Venus and Mars progress fast enough to change sign during a lifetime and mark smaller changes in thinking, love and drive."] },
      { h: "Which progressed aspects matter", p: ["Progressed planets are compared with your natal planets using a tight orb. This calculator lists progressed Sun, Moon, Mercury, Venus, Mars, Ascendant and Midheaven that sit within 1 degree of a natal planet or angle. A progressed Sun conjunct a natal planet or a progressed Moon conjunct a natal angle are the classic markers of a turning point.", "Use the sign change table to see what is coming over the next 30 years. Progressions describe inner development, so read them together with the outer timing of your transit calculator and your Saturn return."] },
      { h: "Birth time and accuracy", p: ["Sign-change dates are calculated to the day, but they depend on your birth time. A one-hour error moves the progressed Moon by about half a degree, which shifts its sign changes by roughly two weeks. A missing birth time means the Moon is taken at noon, which can move it by up to about 6 degrees, or about six months of real time. For a precise progressed Moon, and for the Ascendant and Midheaven, use your exact birth time."] },
    ],
    faq: std([
      { q: "What is the difference between secondary progressions and transits?", a: "Transits are today's real planets touching your chart. Progressions are a symbolic, slow-moving version of your own chart. Astrologers use transits for outer events and progressions for inner development." },
      { q: "How often does the progressed Moon change sign?", a: "About every 2.5 years, and it completes the zodiac in about 27 years." },
      { q: "Do I need a birth time for progressions?", a: "Not for the planets, but the progressed Moon is more accurate with one, and the progressed Ascendant, Midheaven and houses need it." },
      { q: "What is the difference between progressions and solar arc directions?", a: "Solar arc directions move every point forward by the same amount, the progressed Sun's movement. Secondary progressions use each planet's own movement, so the progressed Moon moves much faster than the Sun." },
    ]),
    related: ["/transit-calculator", "/solar-return-calculator", "/saturn-return-calculator"],
  },

  "/aspect-calculator": {
    path: "/aspect-calculator", mode: "aspects", title: "Western Natal Aspect Calculator: Birth Chart Aspects, Orbs and Grid", h1: "Western natal aspect calculator: your birth chart aspects, orbs and grid", eyebrow: "Natal aspects",
    description: "Free Western aspect calculator. See every major aspect in your birth chart with exact orbs, an aspect grid, applying or separating motion, and how your count compares with 20,000 real charts.",
    lead: "Aspects are the angles between the planets in your chart. Enter your birth details to see every conjunction, sextile, square, trine and opposition in a grid and a sorted list with exact orbs, then compare your chart with a large sample.",
    short: { q: "What is an aspect in astrology?", a: "An aspect is the angle between two planets or points in a chart. The five major aspects are the conjunction (0 degrees), sextile (60), square (90), trine (120) and opposition (180). The smaller the orb, the distance from the exact angle, the stronger the aspect. A typical chart has about 11 major aspects between the ten planets." },
    sections: [],
    faq: std([
      { q: "What orbs does this calculator use?", a: "8 degrees for conjunctions and oppositions, 7 for squares and trines and 5 for sextiles, reduced to 6 for Uranus, Neptune and Pluto, 5 for the angles and nodes and 4 for Chiron." },
      { q: "How many aspects does a birth chart have?", a: "In our test of 20,000 random charts, the ten planets formed between 3 and 28 major aspects, with a median of 11. Ten percent of charts had 8 or fewer and ten percent had 15 or more." },
      { q: "Which aspects are major and which are minor?", a: "The five major aspects are the conjunction, sextile, square, trine and opposition. Minor aspects include the semi-sextile (30), semi-square (45), quintile (72), sesquiquadrate (135), biquintile (144) and quincunx (150). This calculator shows the major five." },
      { q: "What is an orb in astrology?", a: "The allowed gap on either side of an exact angle. With a 7 degree orb, two planets 85 degrees apart still count as a square. Smaller orbs mean stronger aspects." },
      { q: "What is the difference between applying and separating?", a: "An applying aspect is moving toward exact, and a separating one is moving away. Applying aspects are traditionally read as more active. About half of all aspects are each." },
      { q: "What does an exact aspect mean?", a: "One within about 1 degree. About 86% of charts have at least one, and astrologers read it as the strongest and most noticeable connection in the chart." },
      { q: "What is an unaspected planet?", a: "A planet with no major aspects. About 55% of charts have at least one, most often an outer planet. It is often read as acting alone, without a partner to temper it." },
      { q: "Are squares and oppositions bad?", a: "No. They are called hard because they create friction, and friction often drives growth and skill. About 37% of all aspects are hard and every chart has some." },
      { q: "How common are a grand trine and a T-square?", a: "In our sample, about 28% of charts have a T-square, 9% have a grand trine and about 0.3% have a grand cross." },
      { q: "Which planets aspect each other most often?", a: "Venus and Mars, Mars and Jupiter and the Moon with Mars or Mercury come up in about 30% of charts. Sun and Venus is the rarest pair, at about 12%, because Venus stays within 48 degrees of the Sun." },
      { q: "Do I need my birth time to find my aspects?", a: "Not for aspects between planets, but the Moon is taken at noon without a time and can be off by up to about 6.5 degrees. Aspects to the Ascendant and Midheaven need an exact time." },
      { q: "How do I read an aspect grid?", a: "Sort by orb and read the tightest three or four first. Name the two planets, note the tone of the aspect, then add the signs and houses to see how and where it plays out." },
    ]),
    related: ["/birth-chart", "/house-calculator", "/natal-retrograde-calculator", "/big-3", "/transit-calculator", "/element-balance-calculator"],
  },

  "/house-calculator": {
    path: "/house-calculator", mode: "houses", title: "Western House Calculator: Your 12 Houses in Placidus or Whole Sign", h1: "Western house calculator: your 12 houses in Placidus or Whole Sign", eyebrow: "Houses",
    description: "Free Western astrology house calculator. Find your 12 houses, cusps and planets in each house, and compare Placidus with Whole Sign for your exact birth time and city.",
    lead: "Houses show which area of life each part of your chart speaks to. Enter your birth date, exact time and city to see your twelve tropical houses in Placidus or Whole Sign, and see which planets change house between the two.",
    short: { q: "What are the houses in Western astrology?", a: "The houses divide your birth chart into twelve areas of life, such as money, home, relationships and career. They depend on your exact birth time and place, and on the house system used. In our test of random births, about 97% of charts at New York have at least one planet in a different house under Placidus than under Whole Sign." },
    sections: [],
    faq: std([
      { q: "How are my houses calculated?", a: "From your birth time and the latitude and longitude of your birth city. We calculate the Ascendant and Midheaven with the Swiss Ephemeris and then divide the sky into twelve houses in the system you choose." },
      { q: "Which house system should I use?", a: "Placidus is the most common in modern Western software and Whole Sign is the oldest and works at any latitude. If you work with an astrologer, use their system. You can switch between them above and compare." },
      { q: "What is the difference between Placidus and Whole Sign houses?", a: "Whole Sign makes each zodiac sign one house of exactly 30 degrees, starting with your rising sign. Placidus divides the time each degree takes to rise, so houses vary in size and the cusps fall mid-sign." },
      { q: "How many planets change house between Placidus and Whole Sign?", a: "In our test of random births at New York, an average of 5.3 of the ten planets from the Sun to Pluto land in a different house, and 97% of charts have at least one planet that does." },
      { q: "Why does my Midheaven not fall in my 10th house?", a: "In Whole Sign the 10th house is the whole sign tenth from your rising sign, so the Midheaven can fall in the 9th, 10th or 11th. At New York only about 57% of charts have it in the 10th." },
      { q: "What is an intercepted sign?", a: "A sign that sits inside a Placidus house without touching a cusp. About 58% of charts at New York and 89% at Oslo have at least one. Whole Sign never has them." },
      { q: "Can I find my houses without a birth time?", a: "No. Houses depend on the time of day, because they rotate around the chart as the Earth turns. Without a time only the signs of the planets are reliable." },
      { q: "What does an empty house mean?", a: "Nothing is missing. Read the house through the sign on its cusp and the position of the planet that rules that sign." },
      { q: "Which house system is best at high latitudes?", a: "Whole Sign or Equal House, because their houses are defined everywhere. Placidus houses stretch from 15.7 to 60.6 degrees at London and become extreme near the Arctic Circle." },
      { q: "What are angular, succedent and cadent houses?", a: "Angular houses (1, 4, 7, 10) start at the four angles and are the most active. Succedent houses (2, 5, 8, 11) are about building and keeping. Cadent houses (3, 6, 9, 12) are about learning and adjusting." },
      { q: "How do I find my houses by hand?", a: "In Whole Sign, write your rising sign as the 1st house and move through the zodiac in order, then place each planet by its sign. Placidus needs trigonometry and local sidereal time, so use the calculator." },
      { q: "Does my birth time need to be exact?", a: "As close as you can get. Your Ascendant changes sign about every two hours and the Midheaven moves about 15 degrees per hour, so even an hour of error can move planets across house borders." },
    ]),
    related: ["/rising-sign", "/birth-chart", "/big-3", "/chart-ruler-calculator", "/natal-retrograde-calculator", "/sun-sign-calculator"],
  },

  "/astrocartography-calculator": {
    path: "/astrocartography-calculator", mode: "none", widget: "astromap",
    title: "Astrocartography Calculator: Free Astro Map & Planet Lines", h1: "Astrocartography calculator", eyebrow: "Astro map",
    description: "Free astrocartography calculator. Draw your planetary lines on a world map and see which cities sit near your Venus, Jupiter, Sun, Moon and other lines.",
    lead: "Astrocartography maps where each planet was rising, setting or overhead for you at birth. Enter your birth details to draw your lines on a world map and see which cities they pass near.",
    short: { q: "What is astrocartography?", a: "Astrocartography is an astrological technique, developed in the 1970s, that maps where on Earth each planet in your birth chart was on one of the four angles (rising, setting, overhead or underfoot) at the moment you were born. Astrologers read a line passing near a place as a theme that place emphasises for you. It is not scientifically validated." },
    sections: [
      { h: "The four lines of each planet", p: ["Each planet has four lines. The Ascendant (ASC) line passes through places where the planet was rising when you were born, and is read as identity and how you come across. The Descendant (DSC) line is where it was setting and is read as partnerships. The Midheaven (MC) line is where it was at its highest point and is read as career and reputation. The Imum Coeli (IC) line is the opposite of the MC and is read as home, family and inner life.", "The MC and IC lines are vertical, because they depend only on the planet's position and your birth moment. The ASC and DSC lines curve, because the rising and setting of a planet depends on latitude."] },
      { h: "What the planets add", p: ["Astrocartography readings combine a planet with an angle. Venus on a DSC line is traditionally read as love and harmony in relationships, and Jupiter on an MC line as luck and recognition in work. The Sun brings vitality and visibility, the Moon emotional belonging, Mercury communication and learning, and the North Node a sense of direction. Mars, Saturn and Pluto lines are read as demanding: competition, pressure and intensity. Uranus, Neptune and Chiron lines are mixed and are usually read as change, dreaminess and healing.", "A challenging line is not a warning sign. Many people report that their hardest lines were the most formative places. Treat the lines as themes to reflect on, not forecasts."] },
      { h: "How to use your map", p: ["Look first at the cities where you live, have lived or are thinking about and use the place check above. Most astrocartographers use an orb of about 300 to 700 km, and the effect is read as strongest nearest the line. This calculator measures the distance east to west along the parallel, and lists every city in its set within 700 km of a line.", "You can also browse the lists of places that stand out for love, career, home, growth and challenge. Move the lines on the map using the planet and angle buttons. Because each line is tied to your natal chart, read it together with your birth chart and your solar return, which is cast for where you are on your birthday."] },
      { h: "Accuracy and limits", p: ["Line positions depend on your birth time. The lines move about one degree of longitude, roughly 100 km, for every four minutes of time error, so use an exact time from a birth certificate. This tool draws the classic planet lines only. It does not draw parans, local space lines or a relocated chart with new houses. " + OK] },
    ],
    faq: std([
      { q: "Do I need an exact birth time?", a: "Yes. A line moves about one degree of longitude, roughly 100 km, for every four minutes of error." },
      { q: "Which line is best for love?", a: "Astrologers usually look at Venus and Jupiter lines, most often on the Descendant or Ascendant. A place with both close together is read as especially favourable." },
      { q: "What is the difference between astrocartography and a relocation chart?", a: "Astrocartography draws the lines on a world map. A relocation chart recasts your whole chart for one city, with new houses and a new Rising sign. They are related but not the same." },
      { q: "How close to a line do I need to be?", a: "Astrologers usually allow about 300 to 700 km, with the effect strongest nearest the line. This calculator uses 700 km." },
    ]),
    related: ["/solar-return-calculator", "/birth-chart", "/transit-calculator"],
  },
};
