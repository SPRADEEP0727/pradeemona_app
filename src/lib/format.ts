import type { DateParts } from "@/lib/dates";

const pad = (n: number) => String(n).padStart(2, "0");

/** YYYY-MM-DD, for <time dateTime>. */
export function isoDate(d: DateParts): string {
  return `${d.year}-${pad(d.month)}-${pad(d.day)}`;
}
