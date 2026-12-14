"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { wedding } from "@/lib/wedding";
import { INTRO_SEEN_KEY } from "@/lib/constants";
import { isoDate } from "@/lib/format";

/**
 * Full-screen opening title card. A tap anywhere (or the button, "Skip", Escape) enters; it is
 * never shown without JS and stays hidden for the rest of the browser session once dismissed.
 */
export function WelcomeIntro() {
  const [state, setState] = useState<"open" | "closing" | "closed">("open");
  const enterRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      /* storage unavailable — fine */
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setState(reduce ? "closed" : "closing");
  }, []);

  useEffect(() => {
    if (state !== "open") return;
    const root = document.documentElement;
    if (root.classList.contains("intro-seen")) return;
    root.style.overflow = "hidden";
    enterRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [state, close]);

  if (state === "closed") return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-title"
      onClick={state === "open" ? close : undefined}
      onAnimationEnd={(e) => {
        if (state === "closing" && e.target === e.currentTarget) setState("closed");
      }}
      className={`intro grain fixed inset-0 z-[60] hidden flex-col items-center justify-center bg-ink px-6 text-center [.js:not(.intro-seen)_&]:flex ${
        state === "open" ? "cursor-pointer" : "pointer-events-none animate-[fade_0.7s_var(--ease-film)_reverse_both]"
      }`}
      style={{
        backgroundImage:
          "radial-gradient(80% 60% at 50% 40%, rgba(58,17,29,0.85), transparent 75%), linear-gradient(180deg, #211016 0%, #100d10 100%)",
      }}
    >
      <button type="button" onClick={close} className="btn-ghost absolute right-5 top-4 sm:right-8 sm:top-6">
        Skip
      </button>

      <p className="eyebrow anim-rise" style={{ animationDelay: "200ms" }}>
        A Celebration of Love
      </p>

      <p
        id="intro-title"
        className="wordmark anim-unveil mt-8 text-[clamp(1.75rem,7.6vw,6.5rem)] leading-none text-ivory"
        style={{ animationDelay: "450ms" }}
      >
        {wedding.brand}
      </p>

      <div className="hairline anim-fade mt-8 w-32" style={{ animationDelay: "800ms" }} aria-hidden="true" />

      <p
        className="display anim-rise mt-8 text-2xl italic text-ivory/90 sm:text-3xl"
        style={{ animationDelay: "900ms" }}
      >
        {wedding.coupleNames}
      </p>
      <p className="anim-rise mt-3 text-sm tracking-[0.3em] text-muted" style={{ animationDelay: "1050ms" }}>
        <time dateTime={isoDate(wedding.date)}>{wedding.dateDotted}</time>
      </p>

      <button
        ref={enterRef}
        type="button"
        onClick={close}
        className="btn anim-rise mt-12"
        style={{ animationDelay: "1200ms" }}
      >
        Enter Our Wedding
      </button>
    </div>
  );
}
