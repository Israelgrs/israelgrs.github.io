// UTC offset of a time zone, in minutes, at a given instant (DST aware).
export function offsetMinutes(timeZone, date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric',
      hour: 'numeric', minute: 'numeric', second: 'numeric'
    }).formatToParts(date).map((p) => [p.type, Number(p.value)])
  );
  const asUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
  return Math.round((asUtc - Math.floor(date.getTime() / 1000) * 1000) / 60000);
}

// Both 9-to-18 workdays, expressed in the home zone's hours, and where they meet.
export function workdayOverlap(home, other, date, start = 9, end = 18) {
  const shift = (offsetMinutes(home, date) - offsetMinutes(other, date)) / 60;
  const from = Math.max(start, start + shift);
  const to = Math.min(end, end + shift);
  return { home: [start, end], other: [start + shift, end + shift], both: [from, to], hours: Math.max(0, to - from) };
}
