// Original screenprint-style spot illustrations. Each one is two plates: a
// color plate (.plate) sitting a few units off the Press Ink key plate.
// They are decorative, so every svg is aria-hidden.

const INK = "var(--ink)";
const ORANGE = "var(--orange)";
const GOLD = "var(--gold)";
const STOCK = "var(--stock)";

const n = (value: number) => Number(value.toFixed(1));

/** Zigzag points for a pinked (crimped and cut) wrapper edge. */
function pinked(x0: number, x1: number, y: number, teeth: number, depth: number) {
  const step = (x1 - x0) / (teeth * 2);
  return Array.from({ length: teeth * 2 + 1 }, (_, i) => {
    const dy = i % 2 ? depth : 0;
    return `L${n(x0 + step * i)} ${n(y + dy)}`;
  }).join(" ");
}

/** A slightly lumpy circle, because no real cookie is round. */
function lumpy(cx: number, cy: number, r: number) {
  const points = Array.from({ length: 120 }, (_, i) => {
    const t = (i / 120) * Math.PI * 2;
    const radius = r * (1 + 0.012 * Math.sin(5 * t) + 0.007 * Math.cos(11 * t + 1));
    return `${n(cx + radius * Math.cos(t))} ${n(cy + radius * Math.sin(t))}`;
  });
  return `M${points.join("L")}Z`;
}

// Chocolate chunks: x, y, scale, rotation, shape
const chunkShapes = [
  "M-18 -6L-4 -15L14 -9L17 6L2 14L-15 9Z",
  "M-13 -13L12 -11L15 12L-10 14Z",
  "M-15 10L-3 -15L16 7Z",
];
const chips: [number, number, number, number, number][] = [
  [106, 176, 1.15, 10, 0], [147, 128, 0.7, -30, 2], [196, 116, 1.05, 12, 1], [252, 128, 0.8, 60, 0],
  [298, 170, 1.2, -15, 1], [322, 232, 0.75, 35, 2], [300, 294, 1.1, -40, 0], [254, 344, 0.8, 5, 1],
  [196, 354, 1.15, 40, 0], [140, 330, 0.75, -20, 2], [94, 282, 1.05, 20, 1], [80, 226, 0.6, 70, 0],
];
const crumbs = "M128 154l7 5M224 142l8-3M274 158l3 8M322 200l-3 8M310 262l7 4M276 324l-6 6M224 338l8 3M166 346l-7-4M112 312l5 6M100 254l-7 3M108 206l7-2M172 140l-4 7";

export function CookieArt({ className = "" }: { className?: string }) {
  const pouch = `M34 26 ${pinked(34, 366, 26, 17, 12)} Q356 235 366 444 ${pinked(366, 34, 444, 17, -12)} Q44 235 34 26Z`;
  const cookie = lumpy(200, 235, 142);
  return (
    <svg viewBox="0 0 400 470" className={className} aria-hidden="true">
      <path d={pouch} fill={STOCK} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
      <path
        d="M42 64H358M42 406H358"
        stroke={INK}
        strokeWidth="26"
        strokeDasharray="3 8"
      />
      <g className="plate">
        <path d={cookie} fill={ORANGE} />
      </g>
      <path d={cookie} fill="none" stroke={INK} strokeWidth="6" />
      {chips.map(([x, y, s, r, shape]) => (
        <path
          key={`${x}-${y}`}
          d={chunkShapes[shape]}
          transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}
          fill={INK}
          stroke={INK}
          strokeWidth="7"
          strokeLinejoin="round"
        />
      ))}
      <path d={crumbs} stroke={INK} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function LoafArt({ className = "" }: { className?: string }) {
  const loaf =
    "M112 246C98 160 124 116 186 110C226 88 302 88 342 110C404 116 430 160 416 246Q412 282 380 284H148Q116 282 112 246Z";
  return (
    <svg viewBox="0 0 528 330" className={className} aria-hidden="true">
      {/* twisted wrapper ends */}
      <path d="M112 190L14 96L30 142L8 170L28 200L10 238L34 252L22 292L114 214Z" fill={STOCK} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
      <path d="M416 190L514 96L498 142L520 170L500 200L518 238L494 252L506 292L414 214Z" fill={STOCK} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
      <path d="M104 198L42 146M102 202L40 200M104 208L46 254M424 198L486 146M426 202L488 200M424 208L482 254" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <g className="plate">
        <path d={loaf} fill={ORANGE} />
        <path d="M176 136C214 116 240 136 270 122C300 110 330 118 356 134C330 146 304 138 276 148C240 160 212 142 176 136Z" fill={GOLD} />
      </g>
      <path d={loaf} fill="none" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
      <path d="M176 136C214 116 240 136 270 122C300 110 330 118 356 134C330 146 304 138 276 148C240 160 212 142 176 136Z" fill="none" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      {/* paper band */}
      <path d="M190 176H338V286H190Z" fill={STOCK} stroke={INK} strokeWidth="6" />
      <text x="264" y="224" textAnchor="middle" fontSize="40" fill={INK} style={{ fontFamily: "var(--font-anton), Impact, sans-serif" }}>
        CAKE
      </text>
      <text x="264" y="268" textAnchor="middle" fontSize="40" fill={INK} style={{ fontFamily: "var(--font-anton), Impact, sans-serif" }}>
        BREAD
      </text>
      {/* glare on the wrap */}
      <path d="M134 236C128 196 136 164 156 146L166 150C148 172 144 204 150 238Z" fill={STOCK} />
      <path d="M380 262L388 188L396 192L392 262Z" fill={STOCK} />
    </svg>
  );
}

const seeds: [number, number][] = [
  [132, 300], [160, 278], [196, 292], [228, 274], [250, 306], [142, 342], [178, 326],
  [214, 338], [244, 352], [128, 384], [162, 372], [200, 380], [232, 396], [152, 414],
  [188, 418], [256, 418], [218, 306], [118, 420],
];

export function SliceArt({ className = "" }: { className?: string }) {
  const bag = `M154 128C140 168 62 170 52 232C42 320 42 420 54 482H306C318 420 318 320 308 232C298 170 220 168 206 128Z`;
  const crust =
    "M96 452V304C66 262 92 226 136 232C164 214 200 214 224 232C268 226 294 262 264 304V452Z";
  const crumb =
    "M112 438V298C92 266 108 246 142 250C168 232 194 232 218 250C252 246 268 266 248 298V438Z";
  return (
    <svg viewBox="0 0 360 500" className={className} aria-hidden="true">
      <path d={`M156 116L92 22 ${pinked(92, 268, 22, 8, 14)} L204 116Z`} fill={STOCK} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
      <path d="M168 108L136 50M180 108V48M192 108L224 50" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d={bag} fill={STOCK} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
      <g className="plate">
        <path d={crust} fill={ORANGE} />
        <path d={crumb} fill={GOLD} />
      </g>
      <path d={crust} fill="none" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
      {seeds.map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="4.5" ry="3" transform={`rotate(${(x * y) % 180} ${x} ${y})`} fill={INK} />
      ))}
      <path d="M72 400C67 350 68 300 74 262" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      {/* twist-tie */}
      <path d="M146 122H214M150 122L112 144M210 122L250 104" stroke={INK} strokeWidth="13" strokeLinecap="round" />
    </svg>
  );
}

/** The Texas sun: a flat half disc and rays, cut as one screen. */
export function SunArt({ className = "" }: { className?: string }) {
  const count = 22;
  const rays = Array.from({ length: count }, (_, i) => {
    const step = Math.PI / count;
    const a = Math.PI + step * (i + 0.22);
    const b = a + step * 0.56;
    const at = (r: number, t: number) => `${n(800 + r * Math.cos(t))} ${n(600 + r * Math.sin(t))}`;
    return `M${at(330, a)}L${at(1100, a)}L${at(1100, b)}L${at(330, b)}Z`;
  }).join("");
  return (
    <svg viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <path d={rays} fill={ORANGE} />
      <circle cx="800" cy="600" r="296" fill={ORANGE} />
    </svg>
  );
}
