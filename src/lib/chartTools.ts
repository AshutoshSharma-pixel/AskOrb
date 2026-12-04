// Copy and config for the four free chart tool pages. Western tropical astrology only.
import type { ToolMode } from "@/components/BirthChartTool";
import { FOCUS_DEFS, MISC_DEFS } from "./chartTools2";
import { WAVE3_DEFS } from "./chartTools3";
import { WAVE4_DEFS } from "./chartTools4";

export type ToolPageDef = {
  path: string; mode: ToolMode | "none"; focus?: string; widget?: "synastry" | "saturn" | "solar" | "transits" | "retro-mercury" | "retro-all" | "sky" | "sunsign" | "hours" | "moonphases" | "voc" | "eclipses" | "return-jupiter" | "return-chiron" | "return-node" | "lunar" | "progress" | "astromap"; title: string; h1: string; description: string; eyebrow: string; lead: string;
  short: { q: string; a: string };
  sections: { h: string; p: string[] }[];
  faq: { q: string; a: string }[];
  related: string[];
  riseTable?: boolean;
};

export const CORE_PATHS = ["/birth-chart", "/big-3", "/rising-sign", "/moon-sign"] as const;
export const TOOL_PATHS: string[] = [
  "/birth-chart", "/big-3", "/rising-sign", "/moon-sign", "/compatibility-calculator", "/transit-calculator", "/todays-sky", "/mercury-retrograde", "/retrograde-calendar",
  "/saturn-return-calculator", "/solar-return-calculator", "/venus-sign", "/mars-sign", "/mercury-sign", "/north-node-calculator", "/lilith-calculator", "/chiron-calculator", "/midheaven-calculator",
  "/sun-sign-calculator", "/moon-phase-calendar", "/void-of-course-moon", "/eclipse-calendar", "/planetary-hours-calculator", "/chart-ruler-calculator", "/element-balance-calculator", "/natal-retrograde-calculator", "/decan-calculator", "/composite-chart-calculator", "/draconic-chart-calculator", "/jupiter-return-calculator", "/chiron-return-calculator", "/north-node-return-calculator", "/vertex-calculator", "/part-of-fortune-calculator", "/ceres-sign", "/pallas-sign", "/juno-sign", "/vesta-sign",
  "/lunar-return-calculator", "/secondary-progressions-calculator", "/aspect-calculator", "/house-calculator", "/astrocartography-calculator",
];
export const TOOL_NAMES: Record<string, string> = {
  "/birth-chart": "Free birth chart calculator", "/big-3": "Big 3 calculator", "/rising-sign": "Rising sign calculator", "/moon-sign": "Moon sign calculator",
  "/compatibility-calculator": "Compatibility calculator (synastry)", "/transit-calculator": "Transit calculator", "/todays-sky": "Today's sky", "/mercury-retrograde": "Mercury retrograde tracker",
  "/retrograde-calendar": "Retrograde calendar", "/saturn-return-calculator": "Saturn return calculator", "/solar-return-calculator": "Solar return calculator",
  "/venus-sign": "Venus sign calculator", "/mars-sign": "Mars sign calculator", "/mercury-sign": "Mercury sign calculator", "/north-node-calculator": "North Node calculator",
  "/lilith-calculator": "Black Moon Lilith calculator", "/chiron-calculator": "Chiron calculator", "/midheaven-calculator": "Midheaven calculator",
  "/sun-sign-calculator": "Sun sign calculator", "/moon-phase-calendar": "Moon phase calendar", "/void-of-course-moon": "Void-of-course Moon", "/eclipse-calendar": "Eclipse calendar", "/planetary-hours-calculator": "Planetary hours calculator", "/chart-ruler-calculator": "Chart ruler calculator", "/element-balance-calculator": "Element balance calculator", "/natal-retrograde-calculator": "Natal retrograde calculator", "/decan-calculator": "Decan calculator", "/composite-chart-calculator": "Composite chart calculator", "/draconic-chart-calculator": "Draconic chart calculator", "/jupiter-return-calculator": "Jupiter return calculator", "/chiron-return-calculator": "Chiron return calculator", "/north-node-return-calculator": "North Node return calculator", "/vertex-calculator": "Vertex calculator", "/part-of-fortune-calculator": "Part of Fortune calculator", "/ceres-sign": "Ceres calculator", "/pallas-sign": "Pallas calculator", "/juno-sign": "Juno calculator", "/vesta-sign": "Vesta calculator",
  "/lunar-return-calculator": "Lunar return calculator", "/secondary-progressions-calculator": "Secondary progressions calculator", "/aspect-calculator": "Aspect calculator", "/house-calculator": "House calculator", "/astrocartography-calculator": "Astrocartography calculator",
};
export const TOOL_BLURB: Record<string, string> = {
  "/birth-chart": "Full natal chart with wheel, houses, aspects and readings.",
  "/big-3": "Your Sun, Moon and Rising sign in one step, plus Mercury, Venus and Mars.",
  "/rising-sign": "Find your Ascendant, or see every possible one if you lack a birth time.",
  "/moon-sign": "Your Moon sign, with a warning when the Moon changed sign on your birth date.",
  "/compatibility-calculator": "Compare two birth charts: strongest links, scores by area and a composite chart.",
  "/transit-calculator": "Which planets are touching your birth chart today, or on any date.",
  "/todays-sky": "Planet positions, Moon sign and Moon phase right now.",
  "/mercury-retrograde": "Is Mercury retrograde now? Exact dates and shadow periods.",
  "/retrograde-calendar": "Retrograde dates for every planet, this year and the next two.",
  "/saturn-return-calculator": "The exact dates of your first, second and third Saturn return.",
  "/solar-return-calculator": "Your birthday chart: Rising sign, Sun house and Moon for the year.",
  "/venus-sign": "How you love and what you value.", "/mars-sign": "How you act, assert yourself and pursue what you want.", "/mercury-sign": "How you think, learn and communicate.",
  "/north-node-calculator": "Your growth direction, with the South Node opposite.", "/lilith-calculator": "Your Black Moon Lilith sign.", "/chiron-calculator": "Your wounded healer sign.",
  "/midheaven-calculator": "Your MC sign: public image and career direction.",
  "/sun-sign-calculator": "Your zodiac sign from your birth date, with a cusp check.", "/moon-phase-calendar": "Full and New Moon dates for the next 12 months.", "/void-of-course-moon": "Is the Moon void of course now? Exact times.", "/eclipse-calendar": "Solar and lunar eclipse dates with zodiac signs.", "/planetary-hours-calculator": "The ruling planet of every hour, for your city.", "/chart-ruler-calculator": "The planet that rules your Rising sign, and where it sits.", "/element-balance-calculator": "Fire, earth, air and water counts and your dominant element.", "/natal-retrograde-calculator": "Which planets were retrograde at your birth.", "/decan-calculator": "The decan and decan ruler of every placement.", "/composite-chart-calculator": "The midpoint chart of two people.", "/draconic-chart-calculator": "Your planets measured from the North Node.", "/jupiter-return-calculator": "The exact dates of your Jupiter returns.", "/chiron-return-calculator": "The date of your Chiron return, around age 50.", "/north-node-return-calculator": "Your nodal returns, about every 18.6 years.", "/vertex-calculator": "Your Vertex sign, the point of fated meetings.", "/part-of-fortune-calculator": "Your Lot of Fortune sign and house.", "/ceres-sign": "Your Ceres sign: nurturing and care.", "/pallas-sign": "Your Pallas sign: strategy and pattern.", "/juno-sign": "Your Juno sign: commitment and partnership.", "/vesta-sign": "Your Vesta sign: devotion and focus.",
  "/lunar-return-calculator": "Your monthly Moon return chart, with Rising sign and Moon house.", "/secondary-progressions-calculator": "Your progressed Sun, Moon and Ascendant, with progressed aspects.", "/aspect-calculator": "Every aspect in your chart, in a grid with orbs.", "/house-calculator": "Your twelve houses, rulers and planet placements.", "/astrocartography-calculator": "Your planetary lines on a world map, and the cities near them.",
};

const METHOD =
  "Planet positions come from the Swiss Ephemeris, the standard high-precision astronomical library used by professional astrology software. Positions are tropical (the zodiac is anchored to the March equinox, as in Western astrology), houses are Placidus by default with Whole Sign available, and the Ascendant and Midheaven are computed from your birth time and the latitude and longitude of your birth city. Your birth time is converted to Universal Time using the historical time zone rules for that place and date, including daylight saving. Astrology is offered for entertainment and self-reflection and is not scientifically validated.";
export const METHOD_NOTE = METHOD;

export const TOOLS: Record<string, ToolPageDef> = {
  "/birth-chart": {
    path: "/birth-chart", mode: "chart",
    title: "Free Birth Chart Calculator: Natal Chart, Houses & Aspects",
    h1: "Free birth chart calculator",
    eyebrow: "Natal chart",
    description: "Free natal chart calculator with no sign-up. Get your chart wheel, Sun, Moon and Rising sign, planets, houses and aspects, calculated with the Swiss Ephemeris.",
    lead: "Enter your birth date, time and city to see your full natal chart: wheel, planets, houses, aspects and a plain-language reading. No account, no email.",
    short: { q: "What is a birth chart?", a: "A birth chart (also called a natal chart) is a map of the sky at the exact moment and place you were born. It shows the zodiac sign and house of the Sun, Moon, planets and the Ascendant, and the angles (aspects) between them. Your birth time is needed for the Rising sign and houses." },
    sections: [
      { h: "How to read your birth chart", p: [
        "Start with the Big 3. Your Sun sign shows your core identity, your Moon sign your emotional nature and needs, and your Rising sign (Ascendant) the way you come across and approach new situations.",
        "Then look at the planets. Mercury describes how you think and communicate, Venus how you love and what you value, and Mars how you act and assert yourself. Jupiter and Saturn describe growth and discipline. Uranus, Neptune and Pluto move slowly, so their signs are shared by a whole generation, and their houses show where they touch your own life.",
        "Houses are the twelve areas of life, from self (1st) and money (2nd) to partnership (7th), career (10th) and the inner life (12th). A planet in a house colours that area. Aspects are the angles between planets: conjunctions blend, trines and sextiles support, squares and oppositions create tension that drives growth.",
        "On the wheel, the Ascendant sits on the left at the 9 o'clock position and the zodiac runs counter-clockwise from there. The Midheaven (MC) sits near the top for most birth places.",
      ] },
      { h: "Placidus or Whole Sign houses?", p: [
        "Placidus is the most widely used house system in Western astrology and is the default here. Whole Sign makes the entire Rising sign the 1st house and each following sign the next house, which is simpler and favoured by many traditional astrologers.",
        "The house system changes only the houses. The sign and degree of every planet, and the Rising sign, are identical in both. Use the toggle above the wheel to compare.",
      ] },
      { h: "Why birth time matters", p: [
        "The Rising sign changes roughly every two hours, and it is the starting point of the houses, so a few minutes can change your houses and sometimes your Rising sign. The Moon moves about 13 degrees a day, so it can change sign on your birth date.",
        "If you do not know your birth time, tick the box above. You still get your planets, and you will see which signs your Sun and Moon could be, plus a table of the Rising sign for each time of day. Your birth certificate or hospital record is the best source of an exact time.",
      ] },
    ],
    faq: [
      { q: "Is this birth chart really free?", a: "Yes. There is no account, email or payment needed to calculate your chart, read the planets, houses and aspects, or share it." },
      { q: "How accurate is the calculation?", a: "Planetary positions use the Swiss Ephemeris and are accurate to a fraction of an arcminute. The result is only as accurate as your birth data: exact time and the correct birth city matter most." },
      { q: "What if I don't know my birth time?", a: "Tick \"I don't know my birth time\". You get planets and aspects, a warning if your Moon or Sun changed sign on that day, and a table of possible Rising signs. Houses and the Rising sign need a time." },
      { q: "What is the difference between a birth chart and a natal chart?", a: "Nothing. They are two names for the same chart, calculated for the moment and place of your birth." },
      { q: "Does this use the tropical or sidereal zodiac?", a: "Tropical, which is the Western astrology standard. The sidereal zodiac used in Vedic astrology is about 24 degrees behind, so many placements fall in a different sign." },
      { q: "Are my birth details stored?", a: "The calculator does not save your birth details to our database. A share link contains your birth data in the web address, so only share it with people you trust." },
    ],
    related: ["/big-3", "/rising-sign", "/moon-sign"],
  },
  "/big-3": {
    path: "/big-3", mode: "big3",
    title: "Big 3 Calculator: Sun, Moon & Rising Sign (Free)",
    h1: "Big 3 calculator: Sun, Moon and Rising sign",
    eyebrow: "Sun, Moon, Rising",
    description: "Free Big 3 calculator. Find your Sun, Moon and Rising sign from your birth date, time and city, with meanings and your Mercury, Venus and Mars signs too.",
    lead: "Your Big 3 are your Sun, Moon and Rising sign. Enter your birth details to find all three, free and with no sign-up.",
    short: { q: "What are the Big 3 in astrology?", a: "Your Big 3 are your Sun sign (core identity), Moon sign (emotions and inner needs) and Rising sign or Ascendant (how you come across). The Sun and Moon need your birth date, and the Rising sign also needs your exact birth time and place." },
    sections: [
      { h: "What each of the Big 3 means", p: [
        "Sun sign: the sign the Sun was in when you were born, which is the one most people mean by \"my sign\". It describes your core identity, drive and what makes you feel alive.",
        "Moon sign: the sign the Moon occupied. It describes your emotional nature, what makes you feel safe, and your instinctive reactions.",
        "Rising sign (Ascendant): the sign rising on the eastern horizon at birth. It describes your outward manner, first impressions and how you begin things, and it sets the houses of your chart.",
      ] },
      { h: "Big 3 vs Big 6", p: [
        "Many astrologers add Mercury, Venus and Mars for a Big 6. Mercury is how you think and speak, Venus is how you love and what you value, and Mars is how you pursue what you want. The calculator above shows all six.",
        "Together they give a far more personal picture than a Sun sign alone. For the full set of planets, houses and aspects, use the free birth chart calculator.",
      ] },
      { h: "Do you need your birth time?", p: [
        "Your Sun sign needs only your date, except if you were born on the day the Sun changes sign. Your Moon sign needs only your date in most cases, since the Moon changes sign on about 44% of days, and a birth time settles those.",
        "Your Rising sign always needs your birth time. If you don't have it, the tool shows every Rising sign possible for your date and place, with the time ranges.",
      ] },
    ],
    faq: [
      { q: "How do I find my Big 3?", a: "Enter your birth date, time and city in the calculator above. It returns your Sun, Moon and Rising sign instantly." },
      { q: "Can I find my Big 3 without a birth time?", a: "You can find your Sun sign, and usually your Moon sign. Your Rising sign needs a time, but the tool lists every possible one by time of day." },
      { q: "Which of the Big 3 matters most?", a: "There is no ranking. The Sun is identity, the Moon is emotional life, and the Rising sign is outward manner. Astrologers read them together." },
      { q: "Why is my Big 3 different from what I expected?", a: "Common reasons are a Sun-sign cusp birthday, a Moon that changed sign that day, a wrong time zone or birth city, or a different zodiac. This tool uses the tropical zodiac." },
      { q: "Is the Big 3 calculator free?", a: "Yes. No sign-up or email is needed." },
    ],
    related: ["/birth-chart", "/rising-sign", "/moon-sign"],
  },
  "/rising-sign": {
    path: "/rising-sign", mode: "rising", riseTable: true,
    title: "Rising Sign Calculator: Find Your Ascendant (Free)",
    h1: "Rising sign calculator: find your Ascendant",
    eyebrow: "Ascendant",
    description: "Free rising sign calculator. Find your Ascendant from your birth time and place, or see every possible rising sign by time of day if you don't know it.",
    lead: "Your rising sign (Ascendant) is the sign on the eastern horizon when you were born. Enter your birth details to find it.",
    short: { q: "What is a rising sign?", a: "Your rising sign, or Ascendant, is the zodiac sign that was rising over the eastern horizon at your exact birth time and place. It changes about every two hours, so you need your birth time to find it." },
    sections: [
      { h: "How the rising sign is calculated", p: [
        "The Earth turns once a day, so every sign takes its turn on the eastern horizon. The Ascendant moves about one degree every four minutes, and a new sign rises roughly every two hours on average. Because of the tilt of the Earth, some signs rise faster than others, and the pattern depends on your latitude.",
        "That is why the calculation needs your birth time and the latitude and longitude of your birth city, not just your birth date.",
      ] },
      { h: "What your rising sign says", p: [
        "Your Rising sign describes your outward manner, how you approach new situations, and the first impression others get. It also sets your 1st house and, in most house systems, the rest of your houses.",
        "The planet that rules your Rising sign is called your chart ruler, and its sign and house colour the whole chart.",
      ] },
      { h: "If you don't know your birth time", p: [
        "Tick \"I don't know my birth time\". The calculator lists the Rising sign for each time-of-day range on your birth date and place. If you know roughly when you were born (morning, evening, after midnight), that narrows it down to one or two signs.",
        "For an exact answer, find your birth certificate or hospital record, or ask a parent. Some regions record the time on the certificate and some do not.",
      ] },
    ],
    faq: [
      { q: "How do I find my rising sign?", a: "Enter your birth date, exact time and city in the calculator. It returns your Ascendant and how many minutes before and after your birth time it stays the same sign." },
      { q: "Can I find my rising sign without my birth time?", a: "Not exactly. You can see every possible rising sign with its time range for your birth date and place, and pick the range that fits what you know." },
      { q: "Is the rising sign the same as the ascendant?", a: "Yes. Rising sign and Ascendant are two names for the same point." },
      { q: "Why does my birth city matter?", a: "The Ascendant depends on your latitude and longitude. The same clock time gives different rising signs in different places." },
      { q: "How often does the rising sign change?", a: "About every two hours on average, but the length varies by sign and by latitude." },
    ],
    related: ["/birth-chart", "/big-3", "/moon-sign"],
  },
  "/moon-sign": {
    path: "/moon-sign", mode: "moon",
    title: "Moon Sign Calculator: What's My Moon Sign? (Free)",
    h1: "Moon sign calculator: what's my Moon sign?",
    eyebrow: "Moon sign",
    description: "Free Moon sign calculator. Find your Moon sign from your birth date, with a warning if the Moon changed sign on that day, plus Sun and Rising sign.",
    lead: "Your Moon sign shows your emotional nature and inner needs. Enter your birth date to find it, no sign-up needed.",
    short: { q: "What is a Moon sign?", a: "Your Moon sign is the zodiac sign the Moon was in at your birth. It describes your emotional nature, instincts and what makes you feel safe. The Moon spends about two and a quarter days in each sign, so your birth date narrows it down and your birth time settles it." },
    sections: [
      { h: "What your Moon sign means", p: [
        "Where the Sun is who you are becoming, the Moon is how you feel. It describes your emotional responses, your habits, what comforts you, and what you need in order to feel secure.",
        "The Moon also reflects your relationship to home, family and the past, and it often shows up most when you are tired, stressed or relaxed.",
      ] },
      { h: "Why birth time can matter for the Moon", p: [
        "The Moon moves about 13 degrees a day and changes sign about every two and a quarter days. That means it changes sign on roughly 44% of days.",
        "If it changed sign on your birth date, the sign depends on your birth time. The calculator tells you when this happened, and at what local time, so you can check it against your birth record.",
      ] },
      { h: "Moon sign and the rest of your chart", p: [
        "The Moon's house shows where your emotional life is focused, and its aspects show how your feelings interact with the rest of you. The Moon phase at birth adds another layer.",
        "See all of it in the free birth chart calculator.",
      ] },
    ],
    faq: [
      { q: "How do I find my Moon sign?", a: "Enter your birth date, time and city in the calculator above." },
      { q: "Can I find my Moon sign without a birth time?", a: "Usually yes. If the Moon changed sign on your birth date, the tool shows both signs and the time of the change." },
      { q: "Is the Moon sign the same as the Rising sign?", a: "No. The Moon sign is the Moon's zodiac position and the Rising sign is the sign on the eastern horizon. They only match by coincidence." },
      { q: "How long does the Moon stay in each sign?", a: "About two and a quarter days." },
      { q: "Does my birth city matter for the Moon sign?", a: "Slightly. Your time zone decides the exact moment in Universal Time, which matters on the days the Moon changes sign." },
    ],
    related: ["/birth-chart", "/big-3", "/rising-sign"],
  },
};

/** Average minutes each sign takes to rise (Aries to Pisces), computed with our own Ascendant engine near the March equinox. */
export const RISE_MINUTES: Record<string, number[]> = {
  "London": [52,69,106,151,170,170,170,170,151,106,69,52],
  "New York": [71,86,114,143,152,152,151,153,142,114,86,72],
  "Mumbai": [95,106,123,134,132,128,127,133,133,123,107,96],
  "Sydney": [143,145,139,118,93,80,80,94,118,139,145,142],
};

Object.assign(TOOLS, FOCUS_DEFS, MISC_DEFS, WAVE3_DEFS, WAVE4_DEFS);
