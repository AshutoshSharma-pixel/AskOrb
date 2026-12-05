// Computed with the Swiss Ephemeris (sweph, apparent geocentric tropical longitude) by scratch_sat/moon.cjs and moonex.cjs. Do not hand-edit.
// Sample: every sign change of the Moon from 1 Jan 1950 to 31 Dec 2025.
export const MOON_STATS = {
  changes: 12192, days: 27759, changeDayPct: 43.9, shortestH: 46.9, meanH: 54.6, longestH: 61.1,
  slowDegDay: 11.76, fastDegDay: 15.38, noonWrongPct: 11.0, nearEdgePct: 6.7, meeusLon: 133.1667, meeusRef: 133.1673,
};
/** Share of births (%) whose Moon sign differs from the Moon sign at local noon, by local birth hour 0 to 23. */
export const NOON_ERR_BY_HOUR = [20.9, 19.2, 17.5, 15.6, 13.8, 11.7, 10.0, 8.1, 6.4, 4.6, 2.7, 1.0, 0.9, 2.8, 4.5, 6.5, 8.0, 10.1, 12.0, 13.9, 15.6, 17.4, 19.1, 21.0];
/** Chance (%) that a birth-time error of this size moves the Moon into a different sign. */
export const FLIP_BY_ERROR: [string, number][] = [["15 minutes", 0.48], ["30 minutes", 0.91], ["1 hour", 1.85], ["2 hours", 3.72], ["4 hours", 7.38]];
/** 21 September 1991, London (BST, UTC+1). Local clock time, Moon sign and degree. */
export const MOON_EXAMPLE: [string, string, string][] = [
  ["12:00 am", "Aquarius", "22.6"], ["6:00 am", "Aquarius", "25.7"], ["12:00 pm", "Aquarius", "28.8"], ["2:20 pm", "Moon enters Pisces", "0.0"],
  ["3:00 pm", "Pisces", "0.3"], ["6:00 pm", "Pisces", "1.9"], ["11:59 pm", "Pisces", "5.0"],
];
