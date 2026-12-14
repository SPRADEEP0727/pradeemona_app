"use client";

import { googleCalendarUrl, icsFile, utcStamp, weddingCalendarEvent } from "@/lib/wedding";

/**
 * Calendar actions. Without a confirmed ceremony time this creates an all-day event
 * rather than inventing a time.
 */
export function AddToCalendar() {
  const event = weddingCalendarEvent();

  const downloadIcs = () => {
    const ics = icsFile(event, `pradeemona-${event.start}@pradeemona`, utcStamp(Date.now()));
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "pradeemona-wedding.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
      <button type="button" onClick={downloadIcs} className="btn">
        Add to Calendar
      </button>
      <a href={googleCalendarUrl(event)} target="_blank" rel="noopener noreferrer" className="btn-ghost">
        Google Calendar
        <span className="sr-only"> (opens in a new tab)</span>
        <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
