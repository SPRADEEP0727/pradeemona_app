/* Decorative hero backdrop, shown until a hero photograph is configured. Purely visual. */

/** Hero backdrop: a fine double arch with a lotus at the apex. */
export function HeroArch() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute left-1/2 top-[14%] h-[44%] w-[80%] -translate-x-1/2"
        style={{ background: "radial-gradient(50% 45% at 50% 40%, rgba(213,180,126,0.1), transparent 70%)" }}
      />
      <svg
        viewBox="0 0 200 330"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        className="anim-fade stage-mask absolute left-1/2 top-[11%] h-[66%] w-auto -translate-x-1/2 text-gold"
        style={{ animationDelay: "400ms", animationDuration: "2.4s" }}
      >
        <g strokeWidth="0.9" strokeOpacity="0.45">
          <path d="M12 330V118a88 88 0 0 1 176 0v212" />
          <path d="M24 330V120a76 76 0 0 1 152 0v210" strokeOpacity="0.6" />
        </g>
        {/* Lotus at the apex */}
        <g strokeWidth="0.9" strokeOpacity="0.8">
          <path d="M100 14c5 5.5 5 13.5 0 20-5-6.5-5-14.5 0-20Z" />
          <path d="M100 34c-6-2-9-7.5-8.4-12.8 4.4 2 7.2 6.6 8.4 12.8Z" />
          <path d="M100 34c6-2 9-7.5 8.4-12.8-4.4 2-7.2 6.6-8.4 12.8Z" />
          <path d="M84 30h-8M116 30h8" strokeOpacity="0.5" />
        </g>
      </svg>
    </div>
  );
}
