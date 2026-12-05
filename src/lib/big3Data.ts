// Computed with the Swiss Ephemeris (sweph) by scratch_sat/big3.cjs and big3tab.cjs. Do not hand-edit.
// Sun ingress sample: all 76 ingresses per sign, 1950 to 2025. Simulation: 40,000 random births 1950 to 2025 at New York (40.71 N), Placidus Ascendant.
export const SUN_STATS = { ingressesPerSign: 76, changeDayPct: 3.28, neitherChangesPct: 54.3, days: 27759 };
/** [sign, earliest ingress, latest ingress] in UTC across 1950 to 2025. */
export const SUN_INGRESS: [string, string, string][] = [
  ["Aries", "20 Mar 03:49 UTC", "21 Mar 10:25 UTC"],
  ["Taurus", "19 Apr 13:59 UTC", "20 Apr 21:48 UTC"],
  ["Gemini", "20 May 12:59 UTC", "21 May 21:15 UTC"],
  ["Cancer", "20 Jun 20:51 UTC", "22 Jun 05:24 UTC"],
  ["Leo", "22 Jul 07:44 UTC", "23 Jul 16:20 UTC"],
  ["Virgo", "22 Aug 14:55 UTC", "23 Aug 23:16 UTC"],
  ["Libra", "22 Sep 12:43 UTC", "23 Sep 20:36 UTC"],
  ["Scorpio", "22 Oct 22:59 UTC", "24 Oct 05:35 UTC"],
  ["Sagittarius", "21 Nov 19:56 UTC", "23 Nov 02:51 UTC"],
  ["Capricorn", "21 Dec 09:20 UTC", "22 Dec 16:00 UTC"],
  ["Aquarius", "19 Jan 20:39 UTC", "21 Jan 02:38 UTC"],
  ["Pisces", "18 Feb 10:43 UTC", "19 Feb 16:56 UTC"],
];
export const B3_SIM = {
  n: 40000, allSameSign: 0.7, atLeastTwoSameSign: 23.4, allSameElement: 6.4, atLeastTwoSameElement: 62.0, threeElements: 38.0,
  sunMoonSame: 8.3, sunRisSame: 8.3, moonRisSame: 8.2, sunMoonOpp: 8.3, sunRisOpp: 8.3, sunMoonSameEl: 25.2,
};
/** 23 August 1995, New York (EDT, UTC-4): local time, Sun, Moon, Rising. */
export const B3_EXAMPLE: [string, string, string, string][] = [
  ["1:00 am", "Leo 29.6", "Cancer 25.3", "Gemini 24.3"],
  ["6:00 am", "Leo 29.8", "Cancer 27.9", "Leo 26.2"],
  ["10:00 am", "Leo 29.98", "Cancer 29.9", "Libra 13.8"],
  ["10:20 am", "Leo 29.99", "Leo 0.1", "Libra 17.8"],
  ["10:45 am", "Virgo 0.01", "Leo 0.3", "Libra 22.7"],
  ["3:00 pm", "Virgo 0.2", "Leo 2.4", "Sagittarius 13.2"],
  ["9:00 pm", "Virgo 0.4", "Leo 5.5", "Aries 4.9"],
];
