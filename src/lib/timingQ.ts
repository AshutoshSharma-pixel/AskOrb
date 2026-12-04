// Is this a "when will I meet / marry someone" question? Client and server safe.
export function isTimingQuestion(q: string): boolean {
  return /\b(when|how soon|how long|which year|what year|what age|timing|will i)\b/i.test(q) &&
    /(spouse|husband|wife|marry|marriage|partner|boyfriend|girlfriend|soulmate|relationship|love|meet|engag|wedding|settle)/i.test(q);
}
