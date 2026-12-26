const CEBU_TZ = 'Asia/Manila';

/** Wall-clock parts for Cebu, independent of the visitor's own timezone. */
export function cebuClock(date: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: CEBU_TZ, hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  }).formatToParts(date);
  const read = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((part) => part.type === type)?.value ?? 0);
  return {
    hour: read('hour') % 24,
    minute: read('minute'),
    second: read('second'),
    time: date.toLocaleTimeString([], { timeZone: CEBU_TZ, hour: 'numeric', minute: '2-digit' }),
    date: date.toLocaleDateString([], { timeZone: CEBU_TZ, weekday: 'short', month: 'short', day: 'numeric' }),
  };
}
