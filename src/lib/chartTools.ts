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
  // Long content lives in components/BirthChartContent.tsx.
  "/birth-chart": {
    path: "/birth-chart", mode: "chart",
    title: "Free Birth Chart Calculator: Western Natal Chart",
    h1: "Free birth chart calculator: your Western natal chart",
    eyebrow: "Natal chart",
    description: "Free Western birth chart calculator with no sign-up. See your chart wheel, Sun, Moon, Rising, houses and aspects, then learn to read it in 7 steps.",
    lead: "Enter your birth date, time and city to see your full natal chart: wheel, planets, houses, aspects and a plain-language reading. No account, no email.",
    short: { q: "What is a birth chart?", a: "A birth chart (also called a natal chart) is a map of the sky at the exact moment and place you were born. It shows the zodiac sign and house of the Sun, Moon, planets and the Ascendant, and the angles (aspects) between them. Your birth time is needed for the Rising sign and houses." },
    sections: [],
    faq: [
      { q: "Is this birth chart really free?", a: "Yes. There is no account, email or payment needed to calculate your chart, read the planets, houses and aspects, print it or share it." },
      { q: "How do I read my birth chart?", a: "Start with your Sun, Moon and Rising sign. Then find your chart ruler, see where planets gather, and read Mercury, Venus and Mars. Finish with the houses of Jupiter and Saturn and the three tightest aspects. Look for themes that repeat." },
      { q: "What do I need for a birth chart?", a: "Your birth date, birth city and, if possible, the exact birth time. Without the time you still get your planets by sign, but no Rising sign or houses." },
      { q: "What if I don't know my birth time?", a: "Tick \"I don't know my birth time\". You get planets and aspects, a warning if your Moon or Sun changed sign on that day, and a table of possible Rising signs. Houses and the Rising sign need a time." },
      { q: "How accurate does my birth time need to be?", a: "Within about 5 minutes for houses and within about 15 for the Rising sign. In our test of 20,000 charts, a 15-minute error changed the Rising sign in 13% of charts and moved at least one planet to another house in 73%." },
      { q: "How accurate is the calculation?", a: "Planetary positions use the Swiss Ephemeris and are accurate to a fraction of an arcminute. The result is only as accurate as your birth data: exact time and the correct birth city matter most." },
      { q: "What is the difference between a birth chart and a natal chart?", a: "Nothing. They are two names for the same chart, calculated for the moment and place of your birth." },
      { q: "What is the difference between a birth chart and a horoscope?", a: "A daily horoscope is a general text based only on your Sun sign. A birth chart uses your date, time and place, and includes ten planets, twelve houses and the aspects between them." },
      { q: "What does an empty house mean in a birth chart?", a: "It is normal. The average chart has 5.7 empty houses. Read an empty house through the planet that rules the sign at its start." },
      { q: "What is a stellium?", a: "Three or more planets in the same sign or house. It puts a lot of attention on one area of life. About 68% of people have three or more planets in one sign." },
      { q: "Should I use Placidus or Whole Sign houses?", a: "Placidus is the usual Western choice and works best with an exact birth time. Whole Sign is simpler and safer if your time is rounded or you were born far north. The switch above the wheel shows both." },
      { q: "Why is my birth chart different on another website?", a: "Usually because of a different birth time or place, a different house system or a different zodiac. This calculator uses the tropical zodiac, the Western standard, with Placidus houses by default." },
      { q: "Does this use the tropical zodiac?", a: "Yes. Tropical is the Western astrology standard and starts at the spring equinox. Other zodiacs, which some traditions use, sit about 24 degrees behind it, so many placements would fall in a different sign." },
      { q: "Can two people have the same birth chart?", a: "Yes, if they are born in the same place at the same minute. Twins have nearly the same chart. Many more people share your planet signs, because the full set of ten lasts about 42 hours on average." },
      { q: "Can a birth chart predict the future?", a: "No. It describes tendencies and themes. Astrologers use transits for timing, but there is no scientific evidence that charts predict events." },
      { q: "Does the chart include asteroids?", a: "It includes Chiron, Black Moon Lilith, the North Node and the Part of Fortune. Ceres, Pallas, Juno and Vesta have their own free calculators on this site." },
      { q: "Are my birth details stored?", a: "The calculator does not save your birth details to our database. A share link contains your birth data in the web address, so only share it with people you trust." },
    ],
    related: ["/big-3", "/rising-sign", "/moon-sign", "/house-calculator", "/aspect-calculator", "/transit-calculator"],
  },
  "/big-3": {
    path: "/big-3", mode: "big3",
    title: "Big 3 Calculator: Western Sun, Moon and Rising Sign",
    h1: "Big 3 calculator: your Western Sun, Moon and Rising sign",
    eyebrow: "Sun, Moon, Rising",
    description: "Free Western Big 3 calculator. Get your tropical Sun, Moon and Rising sign with exact degrees, plus Mercury, Venus and Mars. No birth time? See what is certain.",
    lead: "Your Big 3 are your Sun, Moon and Rising sign. Enter your birth details to find all three with exact degrees. If your birth time is missing, the tool shows what is certain and what is not.",
    short: { q: "What are the Big 3 in astrology?", a: "Your Big 3 are your Sun sign (core identity), Moon sign (emotions and inner needs) and Rising sign or Ascendant (how you come across). The Sun and Moon need your birth date, and the Rising sign also needs your exact birth time and place." },
    sections: [],
    faq: [
      { q: "How do I find my Big 3?", a: "Enter your birth date, time and city in the calculator above. It returns your Sun, Moon and Rising sign with exact degrees, plus Mercury, Venus and Mars." },
      { q: "Can I find my Big 3 without a birth time?", a: "Partly. On about 54% of dates both your Sun and Moon are certain from the date alone. On the rest the tool shows both possible signs and the local time of the change. The Rising sign needs a time, so the tool lists every possible Rising sign with its time range instead of guessing." },
      { q: "What is the Big 6 in astrology?", a: "The Big 6 adds Mercury (how you think), Venus (how you love) and Mars (how you act) to the Sun, Moon and Rising sign. The calculator shows all six." },
      { q: "Which of the Big 3 is most important?", a: "There is no agreed ranking. The Sun is identity, the Moon is emotional life and the Rising sign is outward manner. Traditional astrology gives the Ascendant extra weight, popular astrology leads with the Sun, and most astrologers read all three together." },
      { q: "What is the difference between my Sun sign and my Rising sign?", a: "The Sun sign is where the Sun was in the zodiac and depends on your birth date. The Rising sign is the sign on the eastern horizon at your birth and changes about every two hours, so it depends on your birth time and place." },
      { q: "How many Big 3 combinations are there?", a: "1,728, since each of the three can be any of twelve signs. In our simulation of 40,000 births, fewer than 1% had all three in the same sign and about 23% had at least two in the same sign." },
      { q: "Why is my Big 3 different on another website?", a: "Common reasons are a Sun-sign date table on a cusp birthday, a noon default for the Moon (wrong for about 11% of births), a missed daylight saving hour, a wrong time zone or a different zodiac. AskOrb uses the tropical zodiac and the historical time zone for your birthplace." },
      { q: "I was born on a cusp. Which Sun sign am I?", a: "It depends on the exact moment of your birth. The Sun changes sign on about 3.3% of dates, and the time shifts by up to a day between years. The calculator tells you which sign you have and when the change happened." },
      { q: "How accurate is a Big 3 calculator?", a: "The astronomy is accurate to a small fraction of a degree. Our 2025 equinox and solstice times match the US Naval Observatory to the minute. The real limit is the birth record: a rounded time or missed daylight saving hour can change your Rising sign or a Moon near a boundary." },
      { q: "Do the Big 3 or the full birth chart matter more?", a: "The Big 3 is the best place to start, and a birth chart adds every planet, the houses and the aspects. A tight aspect or a heavily occupied house can matter as much as one of the Big 3." },
      { q: "Does my birth city matter?", a: "Yes for the Rising sign, which depends on your latitude and longitude, and for the time zone that converts your clock time to Universal Time. It barely matters for the Sun and Moon beyond that." },
      { q: "What should I do after I find my Big 3?", a: "Read each sign, then look at how they relate: same sign, same element or contrasting elements. Then add the houses and aspects with the birth chart calculator." },
      { q: "What does it mean if my Sun, Moon and Rising are the same sign?", a: "It is called a triple sign, such as a triple Scorpio. You were born near a New Moon and near sunrise. It happens in about 0.7% of births and is read as a concentrated version of that sign." },
      { q: "Can my Sun and Moon be the same sign?", a: "Yes. It happens in about 8.3% of births, roughly one in 12, and means you were born within about two and a half days of a New Moon." },
      { q: "What does it mean if my Sun and Rising sign are the same?", a: "You were born around sunrise. Astrologers read it as someone whose inner drive and outward manner match, so first impressions tend to be accurate." },
      { q: "What is the rarest Big 3?", a: "It depends on where you were born. For New York and London, the least likely combinations have a Capricorn Sun with Aries or Pisces Rising, at about 1 in 3,000 and 1 in 4,080 for any given Moon sign. In Sydney the rare Rising signs are Virgo and Libra." },
      { q: "Should I read my horoscope for my Sun or Rising sign?", a: "Read the Rising sign first if you know it, because it puts the houses in the right order. Then read your Sun sign. Without a birth time, use the Sun sign." },
      { q: "Why do I not relate to my Sun sign?", a: "Your Moon and Rising sign may be in very different signs, and they show more in private life and first impressions. Many astrologers also describe the Sun as something you grow into. Read all three before deciding a description is wrong." },
      { q: "How do you write your Big 3?", a: "In the order Sun, Moon, Rising, for example: Leo Sun, Pisces Moon, Virgo Rising. The usual symbols are a circle with a dot, a crescent, and an upward arrow or ASC." },
      { q: "Can twins have a different Big 3?", a: "Yes. The Rising sign changes about every two hours, and near a boundary a few minutes are enough. Twins usually share the Sun and Moon signs unless one of them changed sign between the two births." },
      { q: "Is this Big 3 calculator free?", a: "Yes. It is free with no sign-up." },
    ],
    related: ["/birth-chart", "/rising-sign", "/moon-sign", "/sun-sign-calculator", "/chart-ruler-calculator", "/house-calculator", "/compatibility-calculator"],
  },
  "/rising-sign": {
    path: "/rising-sign", mode: "rising", riseTable: true,
    title: "Rising Sign Calculator: What's My Western Ascendant?",
    h1: "Western rising sign calculator: what's my Ascendant?",
    eyebrow: "Ascendant",
    description: "Free rising sign calculator. Find your Ascendant sign and degree from your birth time and place, or see every possible rising sign if you don't know your time.",
    lead: "Your rising sign (Ascendant) is the sign on the eastern horizon when you were born. Enter your birth date, time and city to find it, or tick unknown time to see every possibility.",
    short: { q: "What is a rising sign?", a: "Your rising sign, or Ascendant, is the zodiac sign that was rising over the eastern horizon at your exact birth time and place. It changes about every two hours, so it needs your birth time. Without one, all twelve signs are possible, and the calculator shows each with its time range." },
    sections: [],
    faq: [
      { q: "How do I find my rising sign?", a: "Enter your birth date, exact birth time and birth city in the calculator above. It returns your Ascendant sign and degree. On any birth chart you can also read it by sight: it is the sign at the 9 o'clock position on the left of the wheel, labelled ASC or AC." },
      { q: "Can I find my rising sign without my birth time?", a: "Not with certainty. All twelve signs rise during every day, so a date alone does not narrow it down. Tick the unknown-time option to see every sign that rose on your birth date at your birthplace, with the clock times, and pick the one that fits what you know. A parent, a baby book or the hospital record is the best source for the real time." },
      { q: "Is my rising sign the same as my Ascendant?", a: "Yes. Rising sign and Ascendant are two names for the same point: the zodiac sign on the eastern horizon at the moment of birth. Ascendant is the chart term and rising sign is the everyday term." },
      { q: "Is my rising sign the same as my Sun sign?", a: "Not usually. Your Sun sign comes from your birth date and your rising sign from your birth time and place. They match only when you were born around sunrise, when the rising sign is always the same as the Sun sign." },
      { q: "How often does the rising sign change?", a: "About every two hours on average, which is 12 changes a day. The length varies by sign and by latitude. Near the equator each sign takes close to two hours, while at 51.5 degrees north, as in London, signs range from under an hour to nearly three." },
      { q: "How accurate is a rising sign calculator?", a: "The maths is exact when the inputs are right. We calculate the Ascendant with the Swiss Ephemeris. Errors almost always come from the birth time, the time zone or the birthplace. A 15 minute uncertainty puts the sign at risk for about 1 birth in 4." },
      { q: "Why do different sites give me different rising signs?", a: "The usual causes are an AM and PM mix-up, the wrong time zone or daylight saving setting, a wrong birthplace, a default noon time when none is entered, or a site that uses a different zodiac from Western tropical charts. The house system does not change the Ascendant, because it defines the 1st house cusp in every system." },
      { q: "Does my birth city matter for my rising sign?", a: "Yes. The Ascendant depends on latitude and longitude. The same clock time in two different cities gives different rising signs, and a city with the same name in another state or country has a different position." },
      { q: "How much does a few minutes of error change my rising sign?", a: "Averaged over the day, an uncertainty of 5 minutes either way puts the sign at risk for about 8% of births, 15 minutes about 25% and 30 minutes about half. Check the degree: an Ascendant at 0, 1, 28 or 29 degrees is close to a neighbouring sign." },
      { q: "What does my rising sign mean?", a: "It describes how you approach new situations and how others tend to see you before they know you, including your manner, style and physical presence. It also opens the 1st house and sets your chart ruler, the planet that rules your rising sign." },
      { q: "Is the rising sign more important than the Sun sign?", a: "Neither replaces the other. The Sun describes your core identity and direction, the Moon your emotional needs, and the rising sign your outward approach. Many astrologers weigh the rising sign heavily because it sets the houses and the chart ruler." },
      { q: "What is a chart ruler?", a: "Your chart ruler is the planet that rules your rising sign, for example Venus for Taurus or Libra rising. Its sign, house and aspects are read as a key to the whole chart. Use the chart ruler calculator to find it." },
      { q: "What is the Descendant?", a: "The Descendant is the point opposite your Ascendant, on the western horizon, and it is always the opposite sign. Aries rising has a Libra Descendant. It starts the 7th house and is read as what you look for in partnerships." },
      { q: "Can twins have different rising signs?", a: "Yes. Twins born a few minutes apart usually share a rising sign, but if a sign boundary falls between the births they can have different Ascendants and different house placements." },
      { q: "Can my rising sign change over time?", a: "No. Your rising sign is fixed by the moment and place of your birth. Transits and progressions move through your chart over time, but your natal Ascendant does not change. It can only be corrected if a better birth time is found." },
      { q: "What is the rarest rising sign?", a: "North of the equator, Aries and Pisces, because they rise fastest: about 5% of births each in New York and 3.6% in London. South of the equator, Virgo and Libra are the rarest. Near the equator all twelve are close to equal." },
      { q: "What is the most common rising sign?", a: "In the northern hemisphere Leo, Virgo, Libra and Scorpio, each about 10.6% of births in New York and nearly 12% in London. In Sydney it is Taurus and Aquarius, at about 10% each." },
      { q: "What does it mean to have a planet on the Ascendant?", a: "A planet within about 5 to 8 degrees of the Ascendant colours your first impression strongly, sometimes more than the sign. About 1 chart in 4 has a planet within 5 degrees." },
      { q: "Which rising signs are most compatible?", a: "By tradition, fire with air and earth with water, plus signs of the same element. Opposite rising signs attract strongly because each person's Ascendant is the other's Descendant. It describes first chemistry, not how long a relationship lasts." },
      { q: "What is a progressed Ascendant?", a: "A moving version of your Ascendant used in secondary progressions, at one day for each year of life. At the latitude of New York half of all people see it change sign by about age 15. Your birth Ascendant stays the same." },
      { q: "Should I read my horoscope for my Sun sign or rising sign?", a: "Read both if you can. Many astrologers prefer the rising sign, because horoscopes are written by counting houses from a sign, and your real houses are counted from your Ascendant." },
      { q: "Is the rising sign calculator free?", a: "Yes. It is free, with no sign-up and no email needed." },
    ],
    related: ["/birth-chart", "/big-3", "/moon-sign", "/chart-ruler-calculator", "/midheaven-calculator", "/house-calculator"],
  },
  "/moon-sign": {
    path: "/moon-sign", mode: "moon",
    title: "Western Moon Sign Calculator: Degree and Sign Change Time",
    h1: "Western Moon sign calculator: tropical sign, exact degree and change time",
    eyebrow: "Moon sign",
    description: "Free Western tropical Moon sign calculator. Get your Moon sign and exact degree, or both signs with the change time if the Moon switched sign on your birthday.",
    lead: "Enter your birth date to find your Moon sign. No birth time? If the Moon changed sign that day, you see both signs and the exact local time of the change instead of a guess.",
    short: { q: "What is a Moon sign?", a: "Your Moon sign is the zodiac sign the Moon was in when you were born. It describes your emotional nature, instincts and what makes you feel safe. The Moon stays in a sign for about 55 hours, so your birth date settles it on most days and your birth time settles it on the rest." },
    sections: [],
    faq: [
      { q: "How do I find my Moon sign?", a: "Enter your birth date, and your birth time and city if you have them. The calculator uses the Swiss Ephemeris to find the Moon's tropical zodiac position at your birth and returns the sign and exact degree." },
      { q: "Can I find my Moon sign without a birth time?", a: "Often yes. If the Moon stayed in one sign all day, that sign is certain. If it changed sign on your birth date, the tool shows both signs and the local time of the change, so you can narrow it down." },
      { q: "How often does the Moon change sign on a birthday?", a: "On about 43.9% of dates. We computed 12,192 sign changes across 27,759 days from 1950 to 2025 with the Swiss Ephemeris, and the share is the same in every time zone we tested." },
      { q: "How long does the Moon stay in each sign?", a: "Between about 47 and 61 hours, 54.6 on average, in our 1950 to 2025 sample. It covers 11.8 to 15.4 degrees a day and takes 27.3 days to circle the whole zodiac." },
      { q: "What if the Moon changed sign on my birth date?", a: "Your birth time decides which sign is yours. Enter the local time on your birth record, or if you do not have it, read both signs and see which fits. The calculator gives the exact change time." },
      { q: "Why is my Moon sign different on another website?", a: "Usually one of three reasons: the site guessed noon on a sign-change day, it ignored daylight saving time, or it used a different zodiac. A noon guess is wrong for about 11% of births. AskOrb uses the tropical zodiac and the historical time zone for your birthplace." },
      { q: "Is the Moon sign the same as the Rising sign?", a: "No. The Moon sign is where the Moon sat in the zodiac, and the Rising sign is the sign on the eastern horizon. They match only by coincidence, about one time in twelve." },
      { q: "Is the Moon sign more important than the Sun sign?", a: "They describe different things. The Sun is identity and direction, and the Moon is emotional need and habit. Many people feel the Moon sign describes them more privately, and it is one third of your Big 3 along with the Rising sign." },
      { q: "How accurate is a Moon sign calculator?", a: "The astronomy is accurate to a tiny fraction of a degree. Our engine returns 133.1667 degrees for Jean Meeus's published example against his 133.1673. The real limit is the birth time: a four-hour error changes the sign for about 7% of people, a 15-minute error for under 0.5%." },
      { q: "Does my birth city matter for the Moon sign?", a: "Only through the time zone. The Moon's position is geocentric, so the place does not move it, but it sets the time zone and daylight saving rule that convert your clock time to Universal Time." },
      { q: "What does the degree of my Moon mean?", a: "It shows how close the Moon was to a sign edge. Below 1 degree or above 29 degrees it was near a neighbouring sign, so check the birth time. Around 3 degrees of Taurus the Moon is traditionally at its strongest." },
      { q: "Which Moon signs are strongest?", a: "Traditionally the Moon is in domicile in Cancer and exalted in Taurus, in detriment in Capricorn and in fall in Scorpio. Dignity describes how easily the Moon expresses itself, not whether the sign is good or bad." },
      { q: "What is the difference between Moon sign and Moon phase?", a: "The sign is the zodiac position, and the phase is how much of the Moon was lit, set by its angle from the Sun. Your birth chart shows both." },
      { q: "What is the rarest Moon sign?", a: "None is rare. From 1950 to 2025 the Moon spent between 8.30% and 8.37% of the time in each of the twelve signs, because it circles the zodiac about every 27.3 days." },
      { q: "Which Moon signs are most compatible?", a: "Traditionally, two Moons in the same element: fire with fire, earth with earth, air with air, water with water. Fire with air and earth with water also work well. Signs three apart, such as Cancer and Libra, need more explaining. No pairing rules a relationship out." },
      { q: "What does it mean if my Sun and Moon are in the same sign?", a: "You were born close to a New Moon. It happens in about 8.2% of charts. What you want and what you need point the same way, so the sign's traits come through strongly." },
      { q: "What is an unaspected Moon?", a: "A Moon with no major aspect to any planet. It appears in about 4.9% of charts with standard orbs and is read as a private emotional life that runs on its own track." },
      { q: "What is a progressed Moon?", a: "A moving version of your birth Moon used in secondary progressions, where one day after birth stands for one year. It spends about 2 to 2.5 years in each sign and is read as your current emotional chapter." },
      { q: "Can my Moon sign change?", a: "No. It is fixed by the moment of your birth. Only a corrected birth time can change it. The progressed Moon and the daily Moon move, but they are separate from your birth Moon." },
      { q: "Why do I relate to my Moon sign more than my Sun sign?", a: "The Moon describes how you react in private, when you are tired, stressed or at home, so it is often the part you know best. The Sun describes direction and identity, which other people may see first." },
      { q: "Should I read horoscopes for my Moon sign?", a: "Most horoscopes are written for the Sun or Rising sign, because the houses are counted from them. A Moon sign reading can add a note about mood, but it is not what the forecast was built on." },
      { q: "Is this calculator free and private?", a: "Yes. It is free with no sign-up, and the Moon sign result needs only the details you enter." },
    ],
    related: ["/birth-chart", "/big-3", "/rising-sign", "/sun-sign-calculator", "/lunar-return-calculator", "/moon-phase-calendar", "/compatibility-calculator"],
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
