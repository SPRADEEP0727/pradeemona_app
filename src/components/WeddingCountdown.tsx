"use client";

import { useSyncExternalStore } from "react";
import { countdownParts } from "@/lib/dates";
import { wedding } from "@/lib/wedding";

/* A shared one-second clock. The interval only runs while something is subscribed. */
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | null = null;

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!timer) timer = setInterval(() => listeners.forEach((l) => l()), 1000);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && timer) {
      clearInterval(timer);
      timer = null;
    }
  };
}
// Whole seconds keep the snapshot stable between renders within the same tick.
const getSnapshot = () => Math.floor(Date.now() / 1000) * 1000;
// No time on the server: the HTML is prerendered, so render a neutral placeholder instead.
const getServerSnapshot = () => null;

const UNITS = [
  { key: "days", singular: "Day", plural: "Days" },
  { key: "hours", singular: "Hour", plural: "Hours" },
  { key: "minutes", singular: "Minute", plural: "Minutes" },
  { key: "seconds", singular: "Second", plural: "Seconds" },
] as const;

export function WeddingCountdown() {
  const now = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const parts = now === null ? null : countdownParts(wedding.targetMs, now);
  const arrived = now !== null && parts === null;

  if (arrived) {
    return (
      <div className="text-center" role="status">
        <p className="display text-4xl italic text-ivory sm:text-6xl">Today, our forever begins</p>
        <p className="eyebrow mt-6">The celebration has begun</p>
      </div>
    );
  }

  return (
    <div>
      <ol aria-label="Time until the wedding" className="grid grid-cols-4 gap-2 sm:gap-6">
        {UNITS.map((unit, i) => {
          const value = parts ? parts[unit.key] : null;
          const display = value === null ? "––" : String(value).padStart(unit.key === "days" ? 1 : 2, "0");
          return (
            <li
              key={unit.key}
              className={`flex flex-col items-center py-4 sm:py-6 ${i > 0 ? "border-l border-line" : ""}`}
            >
              <span className="display block overflow-hidden text-[clamp(2.4rem,10vw,6rem)] leading-none tabular-nums text-ivory">
                <span key={display} className="anim-tick inline-block" aria-hidden={value === null}>
                  {display}
                </span>
              </span>
              <span className="sr-only"> </span>
              <span className="mt-3 text-[0.625rem] font-medium tracking-[0.28em] text-muted uppercase sm:text-xs">
                {value === 1 ? unit.singular : unit.plural}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
