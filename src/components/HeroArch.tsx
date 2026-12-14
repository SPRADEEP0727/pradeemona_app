/* Decorative arch that frames the hero text. Purely visual; fills its positioned parent. */

/** A fine double arch with a lotus at the apex (viewBox 0 0 260 330). */
export function HeroArch() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div
        className="absolute inset-x-[6%] top-[8%] h-[60%]"
        style={{ background: "radial-gradient(50% 50% at 50% 45%, rgba(213,180,126,0.1), transparent 70%)" }}
      />
      <svg
        viewBox="0 0 260 330"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        className="anim-fade stage-mask absolute inset-0 h-full w-full text-gold"
        style={{ animationDelay: "300ms", animationDuration: "2.4s" }}
      >
        <g strokeWidth="0.9" strokeOpacity="0.45">
          <path d="M12 330V146a118 118 0 0 1 236 0v184" />
          <path d="M24 330V148a106 106 0 0 1 212 0v182" strokeOpacity="0.6" />
        </g>
        {/* Lotus at the apex */}
        <g strokeWidth="0.9" strokeOpacity="0.8">
          <path d="M130 12c5 5.5 5 13.5 0 20-5-6.5-5-14.5 0-20Z" />
          <path d="M130 32c-6-2-9-7.5-8.4-12.8 4.4 2 7.2 6.6 8.4 12.8Z" />
          <path d="M130 32c6-2 9-7.5 8.4-12.8-4.4 2-7.2 6.6-8.4 12.8Z" />
          <path d="M114 28h-8M146 28h8" strokeOpacity="0.5" />
        </g>
      </svg>
    </div>
  );
}
