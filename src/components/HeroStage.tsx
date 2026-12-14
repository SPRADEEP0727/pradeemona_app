/*
 * Decorative wedding-stage backdrop for the hero: a line-art mandap with lamps and a
 * homam fire, a thoranam across the top and hanging jasmine strings. Purely visual.
 * Geometry is computed at module scope so server and client markup always match.
 */

const r = (n: number) => Math.round(n * 100) / 100;

/* Thoranam: swags between anchors, with a marigold at each anchor and mango leaves below. */
const TORAN_ANCHORS = Array.from({ length: 13 }, (_, i) => i * 120);
const TORAN_ROPE = TORAN_ANCHORS.slice(1)
  .map((x) => `Q${x - 60} 46 ${x} 18`)
  .join(" ");
const TORAN_LEAVES = TORAN_ANCHORS.slice(0, -1).flatMap((x) =>
  [30, 60, 90].map((dx, j) => {
    const t = dx / 120;
    // Point on the swag's quadratic curve.
    const px = x + dx;
    const py = (1 - t) * (1 - t) * 18 + 2 * (1 - t) * t * 46 + t * t * 18;
    return { x: r(px), y: r(py), len: j === 1 ? 30 : 22 };
  }),
);

/* Hanging jasmine strings: [left %, length vh, sway seconds]. Kept to the edges to frame the stage. */
const STRANDS: [number, number, number][] = [
  [2.5, 46, 7],
  [7, 30, 8.5],
  [11.5, 40, 6.5],
  [16, 22, 9],
  [84, 24, 8],
  [88.5, 40, 6.8],
  [93, 30, 9.2],
  [97.5, 48, 7.4],
];

/* Mandap geometry (viewBox 0 0 600 700). */
const FRINGE = Array.from({ length: 20 }, (_, i) => 100 + i * 20)
  .map((x) => `M${x} 196a10 10 0 0 0 20 0`)
  .join(" ");
const BEADS = Array.from({ length: 19 }, (_, i) => 120 + i * 20).map((x, i) => ({ x, len: i % 2 ? 10 : 18 }));

/** Cusped (multi-foil) arch between the pillars, springing at y=340. */
const CUSPED_ARCH = (() => {
  const cx = 300;
  const cy = 340;
  const radius = 138;
  const lobes = 7;
  let d = `M${cx - radius} ${cy}`;
  for (let k = 1; k <= lobes; k++) {
    const a = Math.PI + (Math.PI * k) / lobes;
    const x = cx + radius * Math.cos(a);
    const y = cy + radius * Math.sin(a);
    d += ` A${r(radius / 4.2)} ${r(radius / 4.2)} 0 0 1 ${r(x)} ${r(y)}`;
  }
  return d;
})();

/** Flowers along the drape swags (two quadratic swags from 152,222 via 226,300 / 374,300 to 448,222). */
const GARLAND = (() => {
  const pts: { x: number; y: number }[] = [];
  const swag = (x0: number, cxp: number, x1: number) => {
    for (let i = 1; i < 10; i++) {
      const t = i / 10;
      pts.push({
        x: r((1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cxp + t * t * x1),
        y: r((1 - t) * (1 - t) * 222 + 2 * (1 - t) * t * 300 + t * t * 222),
      });
    }
  };
  swag(152, 226, 300);
  swag(300, 374, 448);
  return pts;
})();

function Pillar({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x - 16} 206h52v14h-52zM${x - 10} 220h40`} />
      <path d={`M${x} 234V588M${x + 20} 234V588`} />
      <path d={`M${x - 6} 234h32M${x - 4} 300h28M${x - 4} 306h28M${x - 4} 440h28M${x - 4} 446h28M${x - 6} 588h32`} />
      <path d={`M${x + 10} 318c6 10 6 24 0 34-6-10-6-24 0-34Z`} />
      <path d={`M${x - 12} 588h44v12h-44z`} />
    </g>
  );
}

function Flame({ x, y, size = 1, delay = 0 }: { x: number; y: number; size?: number; delay?: number }) {
  return (
    <path
      className="stage-flame"
      style={{ animationDelay: `${delay}s` }}
      d={`M${x} ${y}c${-5 * size} ${-6 * size} ${-4 * size} ${-14 * size} 0 ${-20 * size}c${4 * size} ${6 * size} ${5 * size} ${14 * size} 0 ${20 * size}Z`}
      fill="#f3c77a"
      stroke="none"
    />
  );
}

/** A short brass lamp, kept low so its flames sit beneath the couple's names. */
function Kuthuvilakku({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x - 22} 600c0-9 44-9 44 0M${x - 22} 600h44`} />
      <path d={`M${x - 3} 593V556M${x + 3} 593V556`} />
      <path d={`M${x - 8} 580h16M${x - 6} 566h12`} />
      <ellipse cx={x} cy={552} rx={24} ry={5} />
      <path d={`M${x - 24} 552c3 7 45 7 48 0`} />
      <path d={`M${x} 547v-12M${x - 5} 535c0-10 10-10 10 0Z`} />
      <Flame x={x - 17} y={549} size={0.7} />
      <Flame x={x} y={546} size={0.75} delay={0.4} />
      <Flame x={x + 17} y={549} size={0.7} delay={0.8} />
    </g>
  );
}

export function HeroStage() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Mandap */}
      <svg
        viewBox="0 0 600 700"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="anim-fade stage-mask absolute bottom-0 left-1/2 h-[88%] w-auto -translate-x-1/2 overflow-visible text-gold"
        style={{ animationDelay: "500ms", animationDuration: "2.4s" }}
      >
        <g strokeOpacity="0.42">
          {/* Kalasam finial */}
          <path d="M300 20v22M292 42h16M286 70c-8-16 6-28 14-28s22 12 14 28ZM282 70h36" />
          <circle cx="300" cy="16" r="4" />
          {/* Domed canopy */}
          <path d="M104 176C170 170 214 136 246 106 268 86 286 76 300 72 314 76 332 86 354 106 386 136 430 170 496 176" />
          <path
            d="M156 172C204 160 240 130 266 104 282 90 292 84 300 82M444 172C396 160 360 130 334 104 318 90 308 84 300 82"
            strokeOpacity="0.6"
          />
          <path d="M96 176h408v20H96z" />
          <path d={FRINGE} />
          {BEADS.map((b) => (
            <g key={b.x}>
              <path d={`M${b.x} 206v${b.len}`} strokeOpacity="0.7" />
              <circle cx={b.x} cy={208 + b.len} r="1.8" fill="currentColor" stroke="none" />
            </g>
          ))}
          {/* Pillars */}
          <Pillar x={130} />
          <Pillar x={450} />
          {/* Cusped arch */}
          <path d={`${CUSPED_ARCH}M162 340V588M438 340V588`} strokeOpacity="0.8" />
          {/* Drapes: swags and tied-back curtains */}
          <path d="M152 222Q226 300 300 222Q374 300 448 222" />
          <path
            d="M152 222C196 262 200 316 166 360 158 430 170 520 162 588M448 222C404 262 400 316 434 360 442 430 430 520 438 588"
            strokeOpacity="0.6"
          />
          <path d="M160 352c6 4 10 10 10 16M440 352c-6 4-10 10-10 16" />
          {/* Stage steps */}
          <path d="M40 600h520v18H40zM12 618h576v22H12zM-20 640h640v26H-20z" />
          <path d="M60 609h480M40 629h520" strokeOpacity="0.45" strokeDasharray="2 10" />
          {/* Homam kundam */}
          <path d="M262 600v-10h76v10M272 590v-10h56v10M282 580v-8h36v8" />
        </g>
        {GARLAND.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={i % 2 ? 2.4 : 3.2}
            fill={i % 2 ? "var(--ivory)" : "#e0a54a"}
            fillOpacity="0.55"
            stroke="none"
          />
        ))}
        <g className="stage-glow">
          <Flame x={300} y={572} size={1.6} delay={0.2} />
          <Flame x={288} y={572} size={1.0} delay={0.7} />
          <Flame x={312} y={572} size={1.0} delay={1.1} />
        </g>
        {/* Lamps only on wide screens, where they clear the text. */}
        <g strokeOpacity="0.42" className="max-lg:hidden">
          <Kuthuvilakku x={60} />
          <Kuthuvilakku x={540} />
        </g>
        {/* Diyas along the front step */}
        {[70, 150, 230, 370, 450, 530].map((x, i) => (
          <g key={x}>
            <path d={`M${x - 8} 640c2 6 14 6 16 0Z`} strokeOpacity="0.5" />
            <Flame x={x} y={638} size={0.5} delay={i * 0.3} />
          </g>
        ))}
      </svg>

      {/* Thoranam */}
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        className="anim-fade absolute inset-x-0 top-[var(--nav-height)] h-[clamp(64px,11vh,110px)] w-full text-gold"
        style={{ animationDelay: "300ms" }}
      >
        <path d={`M0 18${TORAN_ROPE}`} strokeOpacity="0.55" />
        {TORAN_LEAVES.map((l, i) => (
          <path
            key={i}
            d={`M${l.x} ${l.y}c6 ${r(l.len * 0.35)} 5 ${r(l.len * 0.75)} 0 ${l.len}c-5 ${r(-l.len * 0.25)} -6 ${r(-l.len * 0.65)} 0 ${-l.len}Z`}
            fill="#5f7a3a"
            fillOpacity="0.35"
            strokeOpacity="0.45"
          />
        ))}
        {TORAN_ANCHORS.map((x) => (
          <g key={x}>
            <circle cx={x} cy={18} r={7} fill="#e0a54a" fillOpacity="0.55" stroke="none" />
            <circle cx={x} cy={18} r={7} strokeDasharray="1.5 2" strokeOpacity="0.8" />
            <circle cx={x} cy={18} r={2.2} fill="var(--burgundy)" stroke="none" />
          </g>
        ))}
      </svg>

      {/* Jasmine strings */}
      {STRANDS.map(([left, len, sway], i) => (
        <span
          key={left}
          className="stage-strand"
          style={{
            left: `${left}%`,
            height: `${len}vh`,
            animationDuration: `1.6s, ${sway}s`,
            animationDelay: `${0.4 + i * 0.08}s, 0s`,
          }}
        />
      ))}
    </div>
  );
}
