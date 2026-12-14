const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;

export type DateParts = { year: number; month: number; day: number };
export type TimeParts = { hour: number; minute: number };

export function parseDate(value: string | null | undefined): DateParts | null {
  if (!value) return null;
  const m = DATE_RE.exec(value);
  if (!m) return null;
  const [year, month, day] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const check = new Date(Date.UTC(year, month - 1, day));
  if (check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) return null;
  return { year, month, day };
}

export function parseTime(value: string | null | undefined): TimeParts | null {
  if (!value) return null;
  const m = TIME_RE.exec(value);
  if (!m) return null;
  return { hour: Number(m[1]), minute: Number(m[2]) };
}

export function isValidTimeZone(timeZone: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
    return true;
  } catch {
    return false;
  }
}

/** Offset (ms) of `timeZone` from UTC at the given instant. */
function zoneOffset(instant: number, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(instant));
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
  return asUtc - instant;
}

/** Converts a wall-clock time in `timeZone` to a UTC timestamp (ms). */
export function zonedTimeToUtc(date: DateParts, time: TimeParts | null, timeZone: string): number {
  const wall = Date.UTC(date.year, date.month - 1, date.day, time?.hour ?? 0, time?.minute ?? 0);
  const zone = isValidTimeZone(timeZone) ? timeZone : "UTC";
  let utc = wall - zoneOffset(wall, zone);
  // Second pass corrects for DST transitions between the guess and the result.
  utc = wall - zoneOffset(utc, zone);
  return utc;
}

export function formatLongDate(date: DateParts): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(Date.UTC(date.year, date.month - 1, date.day)));
}

export function formatDayMonthYear(date: DateParts): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(Date.UTC(date.year, date.month - 1, date.day)));
}

export function formatTime(time: TimeParts): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "UTC",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(Date.UTC(2000, 0, 1, time.hour, time.minute)));
}

/** "12 · 02 · 2027" */
export function formatDotted(date: DateParts): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(date.day)} · ${pad(date.month)} · ${date.year}`;
}

export type CountdownParts = { days: number; hours: number; minutes: number; seconds: number };

export function countdownParts(targetMs: number, nowMs: number): CountdownParts | null {
  const diff = targetMs - nowMs;
  if (diff <= 0) return null;
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}
