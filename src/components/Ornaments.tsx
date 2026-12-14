/* Decorative gold line ornaments. All are aria-hidden and purely visual. */

/** Symmetric divider: fine rules, scrolled curls and a lotus bud at the centre. */
export function Flourish({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
      className={`h-6 w-44 text-gold sm:w-52 ${className}`}
    >
      <path d="M8 12h56M136 12h56" strokeOpacity="0.55" />
      <circle cx="66" cy="12" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="134" cy="12" r="1.1" fill="currentColor" stroke="none" />
      {/* Curls */}
      <path d="M70 12c8 0 10-7 17-6 4 .6 4 5.6.4 5.6-2 0-2.6-1.8-1.4-2.8" />
      <path d="M70 12c8 0 10 7 17 6 4-.6 4-5.6.4-5.6" />
      <path d="M130 12c-8 0-10-7-17-6-4 .6-4 5.6-.4 5.6 2 0 2.6-1.8 1.4-2.8" />
      <path d="M130 12c-8 0-10 7-17 6-4-.6-4-5.6-.4-5.6" />
      {/* Lotus bud */}
      <path d="M100 3c4 4.5 4 11.5 0 17-4-5.5-4-12.5 0-17Z" />
      <path d="M100 20c-5-1.6-7.6-6-7-10.4 3.6 1.6 6 5.4 7 10.4Z" />
      <path d="M100 20c5-1.6 7.6-6 7-10.4-3.6 1.6-6 5.4-7 10.4Z" />
    </svg>
  );
}

const CORNER_POSITION = {
  tl: "left-0 top-0",
  tr: "right-0 top-0 -scale-x-100",
  bl: "bottom-0 left-0 -scale-y-100",
  br: "bottom-0 right-0 -scale-100",
} as const;

/** Filigree for one corner of a frame; mirrored for the other three. */
export function Corner({ at, className = "" }: { at: keyof typeof CORNER_POSITION; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 56 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
      className={`pointer-events-none absolute h-11 w-11 text-gold sm:h-14 sm:w-14 ${CORNER_POSITION[at]} ${className}`}
    >
      <path d="M2 54V16C2 8.3 8.3 2 16 2h38" strokeOpacity="0.7" />
      <path d="M9 40V20C9 13.9 13.9 9 20 9h20" strokeOpacity="0.45" />
      <path d="M16 16c5-5 11-6 14-3-4 3-9 5-14 3Zm0 0c-5 5-6 11-3 14 3-4 5-9 3-14Z" />
      <circle cx="16" cy="16" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="44" cy="9" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="9" cy="44" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Four corners at once, for a `relative` frame. */
export function Corners({ className = "" }: { className?: string }) {
  return (
    <>
      <Corner at="tl" className={className} />
      <Corner at="tr" className={className} />
      <Corner at="bl" className={className} />
      <Corner at="br" className={className} />
    </>
  );
}

/** Large, faint, slowly turning mandala for backgrounds. */
export function Mandala({ className = "" }: { className?: string }) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const leaves = Array.from({ length: 8 }, (_, i) => i * 45 + 22.5);
  return (
    <svg
      aria-hidden="true"
      viewBox="-100 -100 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.35"
      className={`pointer-events-none text-gold ${className}`}
    >
      <circle r="96" strokeOpacity="0.6" />
      <circle r="92" strokeDasharray="0.6 2.4" strokeLinecap="round" />
      <circle r="62" strokeOpacity="0.6" />
      <circle r="24" />
      <circle r="12" />
      {petals.map((a) => (
        <path key={a} transform={`rotate(${a})`} d="M0-24C10-40 10-56 0-90-10-56-10-40 0-24Z" />
      ))}
      {leaves.map((a) => (
        <path key={a} transform={`rotate(${a})`} d="M0-26C7-34 7-46 0-58-7-46-7-34 0-26Z" />
      ))}
      {petals.map((a) => (
        <circle key={`d${a}`} transform={`rotate(${a + 11.25})`} cy="-78" r="1.2" fill="currentColor" stroke="none" />
      ))}
    </svg>
  );
}

/* Fixed positions (not random) so server and client markup match. */
const DUST = [
  { x: 8, y: 78, s: 3, d: 14, delay: 0 },
  { x: 16, y: 40, s: 2, d: 18, delay: 3 },
  { x: 27, y: 88, s: 2, d: 16, delay: 6 },
  { x: 35, y: 55, s: 3, d: 20, delay: 1.5 },
  { x: 46, y: 92, s: 2, d: 15, delay: 8 },
  { x: 55, y: 35, s: 2, d: 19, delay: 4.5 },
  { x: 63, y: 70, s: 3, d: 17, delay: 2 },
  { x: 72, y: 48, s: 2, d: 21, delay: 7 },
  { x: 80, y: 85, s: 3, d: 16, delay: 5 },
  { x: 88, y: 30, s: 2, d: 18, delay: 9 },
  { x: 93, y: 65, s: 2, d: 14, delay: 3.5 },
  { x: 22, y: 20, s: 2, d: 22, delay: 10 },
];

/** Softly rising specks of gold light. Hidden for reduced motion. */
export function GoldDust() {
  return (
    <div aria-hidden="true" className="gold-dust pointer-events-none absolute inset-0 overflow-hidden">
      {DUST.map((p, i) => (
        <span
          key={i}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.s,
            height: p.s,
            animationDuration: `${p.d}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
