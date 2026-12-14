import { weddingConfig, type EventPlace } from "@/config/wedding";
import {
  formatDayMonthYear,
  formatDotted,
  formatLongDate,
  formatTime,
  parseDate,
  parseTime,
  zonedTimeToUtc,
  type DateParts,
  type TimeParts,
} from "@/lib/dates";

const eventDate = parseDate(weddingConfig.event.date);
if (!eventDate) {
  throw new Error(`weddingConfig.event.date must be a valid YYYY-MM-DD date, got "${weddingConfig.event.date}".`);
}
const eventTime = parseTime(weddingConfig.event.time);

const receptionDate = parseDate(weddingConfig.reception.date);
const receptionTime = parseTime(weddingConfig.reception.time);
const receptionEndTime = receptionTime ? parseTime(weddingConfig.reception.endTime) : null;

const clean = (v: string | null | undefined) => (v && v.trim() ? v.trim() : null);

/** Keyless Google Maps embed for a "lat,lng" pair or a place search. */
function mapEmbedUrl(query: string | null | undefined): string | null {
  const q = clean(query);
  if (!q) return null;
  const params = new URLSearchParams({ q, z: "16", output: "embed" });
  return `https://maps.google.com/maps?${params.toString()}`;
}

function cleanPlace(place: EventPlace) {
  return {
    name: clean(place.name),
    address: clean(place.address),
    mapsUrl: safeUrl(place.mapsUrl),
    mapEmbedUrl: mapEmbedUrl(place.mapEmbed),
  };
}

function safeUrl(v: string | null | undefined): string | null {
  const s = clean(v);
  if (!s) return null;
  try {
    const url = new URL(s);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

const targetMs = zonedTimeToUtc(eventDate, eventTime, weddingConfig.event.timeZone);

function timeZoneLabel(timeZone: string, at: number): string {
  try {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone, timeZoneName: "long" }).formatToParts(new Date(at));
    return parts.find((p) => p.type === "timeZoneName")?.value ?? timeZone;
  } catch {
    return timeZone;
  }
}

const venue = cleanPlace(weddingConfig.venue);
const receptionPlace = cleanPlace(weddingConfig.reception);

export const wedding = {
  brand: weddingConfig.brand,
  tagline: weddingConfig.tagline,
  supportingLine: weddingConfig.supportingLine,
  partnerOne: weddingConfig.couple.partnerOne,
  partnerTwo: weddingConfig.couple.partnerTwo,
  coupleNames: `${weddingConfig.couple.partnerOne} & ${weddingConfig.couple.partnerTwo}`,
  timeZone: weddingConfig.event.timeZone,
  timeZoneLabel: timeZoneLabel(weddingConfig.event.timeZone, targetMs),
  date: eventDate,
  time: eventTime,
  dateDotted: formatDotted(eventDate),
  dateLong: formatLongDate(eventDate),
  dateShort: formatDayMonthYear(eventDate),
  timeLabel: eventTime ? formatTime(eventTime) : null,
  /** UTC ms of the ceremony start (or start of the wedding day if no time). */
  targetMs,
  venue,
  reception: {
    ...receptionPlace,
    date: receptionDate,
    time: receptionTime,
    dateLabel: receptionDate ? formatLongDate(receptionDate) : null,
    endTime: receptionEndTime,
    timeLabel: receptionTime
      ? receptionEndTime
        ? `${formatTime(receptionTime)} – ${formatTime(receptionEndTime)}`
        : formatTime(receptionTime)
      : null,
  },
  hasReception: Boolean(receptionDate || receptionTime || receptionPlace.name || receptionPlace.address),
  heroPhoto: weddingConfig.photos.hero,
  portraitPhoto: weddingConfig.photos.portrait,
  portraitQuote: clean(weddingConfig.portraitQuote),
  story: weddingConfig.story,
  gallery: weddingConfig.gallery,
  audioSrc: clean(weddingConfig.audioSrc),
  siteUrl: safeUrl(weddingConfig.siteUrl),
} as const;

/* ---------- Calendar ---------- */

const pad = (n: number) => String(n).padStart(2, "0");
const ymd = (d: DateParts) => `${d.year}${pad(d.month)}${pad(d.day)}`;

function nextDay(d: DateParts): DateParts {
  const n = new Date(Date.UTC(d.year, d.month - 1, d.day + 1));
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}

function utcStamp(ms: number): string {
  const d = new Date(ms);
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(
    d.getUTCMinutes(),
  )}00Z`;
}

export type CalendarEvent = {
  title: string;
  description: string;
  location: string | null;
  allDay: boolean;
  /** For all-day: YYYYMMDD start / exclusive end. For timed: UTC stamps. */
  start: string;
  end: string;
};

const CEREMONY_DURATION_MS = 3 * 60 * 60 * 1000;

/** Ends at the reception's close when it is the same day; otherwise a 3-hour ceremony window. */
function calendarEndMs(): number {
  const sameDay =
    receptionDate &&
    receptionDate.year === eventDate!.year &&
    receptionDate.month === eventDate!.month &&
    receptionDate.day === eventDate!.day;
  const end = receptionEndTime ?? receptionTime;
  if (sameDay && end) {
    const ms = zonedTimeToUtc(receptionDate, end, weddingConfig.event.timeZone);
    if (ms > wedding.targetMs) return ms;
  }
  return wedding.targetMs + CEREMONY_DURATION_MS;
}

export function weddingCalendarEvent(): CalendarEvent {
  const location = [venue.name, venue.address?.replace(/\s*\n\s*/g, ", ")].filter(Boolean).join(", ") || null;
  const base = {
    title: `${wedding.coupleNames} — Wedding`,
    description: `${wedding.tagline}. ${wedding.brand}`,
    location,
  };
  if (eventTime) {
    return {
      ...base,
      allDay: false,
      start: utcStamp(wedding.targetMs),
      end: utcStamp(calendarEndMs()),
    };
  }
  return { ...base, allDay: true, start: ymd(eventDate!), end: ymd(nextDay(eventDate!)) };
}

export function googleCalendarUrl(ev: CalendarEvent): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: ev.title,
    dates: `${ev.start}/${ev.end}`,
    details: ev.description,
  });
  if (ev.location) params.set("location", ev.location);
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

const icsEscape = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

export function icsFile(ev: CalendarEvent, uid: string, nowStamp: string): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//PRADEEMONA//Wedding//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${nowStamp}`,
    ev.allDay ? `DTSTART;VALUE=DATE:${ev.start}` : `DTSTART:${ev.start}`,
    ev.allDay ? `DTEND;VALUE=DATE:${ev.end}` : `DTEND:${ev.end}`,
    `SUMMARY:${icsEscape(ev.title)}`,
    `DESCRIPTION:${icsEscape(ev.description)}`,
    ...(ev.location ? [`LOCATION:${icsEscape(ev.location)}`] : []),
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.join("\r\n");
}

export { utcStamp };
export type { DateParts, TimeParts };
