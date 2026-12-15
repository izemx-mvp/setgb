// The logo's arches and chevrons, traced as outlines on the logo's own 512 × 378 grid.
export const LOGO_OUTLINES = [
  "M78 57C122 17 172 8 214 20C262 34 296 66 326 114C364 174 398 236 425 314H357C332 236 300 160 262 108C232 68 196 50 162 58C128 66 104 84 78 118Z",
  "M237 14C300 24 354 58 394 112C416 142 436 168 450 196C470 236 482 274 493 315H441C420 248 396 184 358 126C326 78 288 42 237 14Z",
  "M78 137C112 104 152 88 198 79C208 78 216 82 224 90C244 108 260 126 273 148C252 130 234 114 214 105C204 101 194 101 182 104C142 114 108 136 78 167Z",
  "M78 183C112 150 152 130 198 121C208 119 218 122 227 130C254 150 278 176 300 207C274 186 248 166 222 152C210 146 198 146 186 149C144 160 108 182 78 212Z",
  "M78 229C112 198 152 178 200 168C212 166 222 168 232 176C262 196 290 218 315 243C286 226 258 208 232 198C220 193 206 193 194 196C148 206 110 228 78 256Z",
  "M78 275C112 246 152 224 206 213C218 211 230 213 240 218C278 238 312 264 344 291C308 272 272 254 240 243C228 239 214 240 202 243C152 254 112 280 78 318Z",
];

const CONSTRUCTION_LINES = [
  // Ground line and vertical axes
  "M30 318H560",
  "M78 34V350",
  "M194 -6V318",
  "M493 296V350",
];

const DIMENSION_LINES = [
  // Overall span, with end ticks
  "M78 340H493M72 346L84 334M487 346L499 334",
  // Overall height
  "M540 12V318M534 18L546 6M534 324L546 312",
  // Rise of the first chevron
  "M46 137V318M40 143L52 131M40 324L52 312",
];

/**
 * Decorative outline of the logo, dimensioned like a drawing. With `draw`, strokes are traced in
 * one after the other (pathLength is normalised to 1, see .blueprint-draw in styles.css). It is
 * pure CSS so the hero starts drawing before hydration and honours prefers-reduced-motion.
 */
export function BlueprintMotif({
  className = "",
  draw = false,
  dimensions = false,
}: {
  className?: string;
  draw?: boolean;
  dimensions?: boolean;
}) {
  const strokes = [
    ...(dimensions ? CONSTRUCTION_LINES.map((d) => ({ d, kind: "construction" })) : []),
    ...LOGO_OUTLINES.map((d) => ({ d, kind: "outline" })),
    ...(dimensions ? DIMENSION_LINES.map((d) => ({ d, kind: "dimension" })) : []),
  ];
  return (
    <svg
      aria-hidden="true"
      className={`blueprint-motif ${draw ? "blueprint-draw" : ""} ${className}`}
      viewBox={dimensions ? "20 -10 550 370" : "70 4 432 320"}
      fill="none"
    >
      {strokes.map(({ d, kind }, index) => (
        <path
          key={d}
          d={d}
          className={`blueprint-${kind}`}
          pathLength={1}
          style={draw ? { animationDelay: `${(0.15 + index * 0.13).toFixed(2)}s` } : undefined}
        />
      ))}
    </svg>
  );
}

export function EngineeringSketch() {
  return (
    <svg
      className="engineering-sketch"
      viewBox="0 0 640 520"
      role="img"
      aria-labelledby="sketch-title sketch-desc"
    >
      <title id="sketch-title">Schéma technique d'un ouvrage</title>
      <desc id="sketch-desc">
        Élévation d'un bâtiment sur trois niveaux avec ses fondations, ses axes et ses lignes de
        cote.
      </desc>
      <defs>
        <pattern id="sketch-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" className="sketch-grid-line" />
        </pattern>
      </defs>
      <rect x="8" y="8" width="624" height="504" rx="10" fill="url(#sketch-grid)" />
      <g className="sketch-axes" fill="none">
        <path d="M152 64V452M280 64V452M408 64V452M536 64V452" />
      </g>
      <g className="sketch-axis-marks" fill="none">
        <circle cx="152" cy="50" r="14" />
        <circle cx="280" cy="50" r="14" />
        <circle cx="408" cy="50" r="14" />
        <circle cx="536" cy="50" r="14" />
      </g>
      <g className="sketch-fill">
        <path d="M128 112H560V124H128ZM140 206H548V218H140ZM140 300H548V312H140ZM104 394H584V406H104Z" />
        <path d="M146 124H158V394H146ZM274 124H286V394H274ZM402 124H414V394H402ZM530 124H542V394H530Z" />
        <path d="M128 432H176V446H128ZM256 432H304V446H256ZM384 432H432V446H384ZM512 432H560V446H512Z" />
        <path d="M144 406H160V432H144ZM272 406H288V432H272ZM400 406H416V432H400ZM528 406H544V432H528Z" />
      </g>
      <g className="sketch-lines" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M158 218L274 300M274 218L158 300" />
        <path d="M414 394V338C414 322 440 312 472 312C504 312 530 322 530 338V394" />
        <path d="M312 394V340H376V394M312 284V240H376V284ZM312 190V146H376V190ZM440 284V240H504V284ZM440 190V146H504V190ZM184 190V146H248V190Z" />
        <path d="M104 406L92 418M140 406L128 418M190 406L178 418M240 406L228 418M320 406L308 418M370 406L358 418M450 406L438 418M500 406L488 418M584 406L572 418" />
      </g>
      <g className="sketch-dimensions" fill="none">
        <path d="M152 474H536M146 480L158 468M274 480L286 468M402 480L414 468M530 480L542 468" />
        <path d="M76 118V400M70 124L82 112M70 218L82 206M70 312L82 300M70 406L82 394" />
      </g>
      <g className="sketch-labels" fontSize="12" textAnchor="middle">
        <text x="152" y="54">
          A
        </text>
        <text x="280" y="54">
          B
        </text>
        <text x="408" y="54">
          C
        </text>
        <text x="536" y="54">
          D
        </text>
        <text x="216" y="494">
          5,40
        </text>
        <text x="344" y="494">
          5,40
        </text>
        <text x="472" y="494">
          5,40
        </text>
        <text x="60" y="171" transform="rotate(-90 60 171)">
          3,20
        </text>
        <text x="60" y="265" transform="rotate(-90 60 265)">
          3,20
        </text>
        <text x="60" y="359" transform="rotate(-90 60 359)">
          3,60
        </text>
      </g>
    </svg>
  );
}

/** Solid, single-colour version of the logo's symbol. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="70 4 432 320" fill="currentColor">
      {LOGO_OUTLINES.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
