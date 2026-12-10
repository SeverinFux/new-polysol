import type { CSSProperties } from "react";

/**
 * PolySol-Logo als Inline-SVG (gestochen scharf in jeder Grösse, keine Bilddatei nötig).
 *
 * `animated`: Beim Laden ploppen die Pixel nacheinander auf (vom Zeichen nach aussen), die beiden
 * Hälften des Zeichens gleiten zusammen und die Buchstaben steigen weich ein. Auf Hover rücken die
 * Pixel leicht ab. Respektiert «Bewegung reduzieren». CSS dazu: `.logo-anim` in globals.css.
 *
 * `idPrefix` hält die Verlaufs-IDs eindeutig, wenn das Logo mehrfach auf der Seite steht.
 */

/** Pixel links vom Zeichen, sortiert nach Abstand zum Zeichen (nahe zuerst) – das ist die Einblend-Reihenfolge. */
const pixels: { fill: string; d: string }[] = [
  { fill: "#048ad1", d: "M59,55 L59,72 L77,72 L77,58 L78,57 L77,55 Z" },
  { fill: "#1496c5", d: "M65,32 L65,35 L64,36 L64,42 L65,43 L66,42 L76,42 L76,32 Z" },
  { fill: "#046cba", d: "M33,81 L33,97 L46,97 L49,96 L49,81 Z" },
  { fill: "#f9a819", d: "M38,61 L38,72 L48,72 L49,71 L48,70 L49,68 L49,61 Z" },
  { fill: "#0796d6", d: "M87,16 L87,31 L103,31 L103,16 Z" },
  { fill: "#fcb81d", d: "M38,36 L38,49 L51,49 L52,48 L52,36 Z" },
  { fill: "#fec213", d: "M47,8 L46,9 L46,21 L58,21 L59,20 L59,9 L48,9 Z" },
  { fill: "#098bce", d: "M9,77 L8,78 L8,87 L18,87 L18,78 L17,77 Z" },
  { fill: "#feb525", d: "M16,52 L16,60 L17,61 L22,61 L23,60 L24,61 L25,60 L25,52 Z" },
  { fill: "#fec315", d: "M18,20 L18,31 L30,31 L30,20 Z" },
];

const halfTop =
  "M212,47 L202,38 L196,36 L191,36 L190,35 L115,35 L111,37 L110,51 L109,52 L103,52 L102,53 L86,53 L84,57 L84,76 L82,78 L68,78 L67,79 L59,79 L57,80 L57,83 L56,84 L56,156 L57,156 L58,153 L70,138 L88,120 L108,104 L125,93 L134,89 L142,84 L144,84 L159,77 L177,71 L180,71 L184,69 L215,63 L216,62 L215,61 L215,54 Z";
const halfBottom =
  "M216,70 L202,74 L199,76 L194,77 L184,82 L182,82 L153,97 L135,109 L117,123 L97,142 L81,161 L79,165 L71,175 L68,181 L70,183 L75,183 L76,184 L79,183 L196,183 L205,179 L213,170 L215,164 L215,160 L216,159 Z";

/** Buchstaben P-o-l-y (orange) und S-o-l (blau). */
const letters: { tone: "orange" | "blue"; d: string; evenOdd?: boolean }[] = [
  {
    tone: "orange",
    evenOdd: true,
    d: "M243,50 L243,164 L270,164 L270,128 L271,127 L297,127 L298,126 L309,126 L310,127 L313,127 L314,126 L326,126 L338,121 L343,117 L348,110 L351,101 L351,97 L352,96 L352,81 L351,80 L351,74 L349,68 L344,60 L337,54 L327,50 L322,50 L321,49 L244,49 Z M270,75 L271,74 L317,74 L320,75 L324,80 L325,83 L325,93 L323,97 L320,100 L316,102 L271,102 L270,101 Z",
  },
  {
    tone: "orange",
    evenOdd: true,
    d: "M377,55 L369,63 L365,71 L365,74 L363,79 L363,136 L364,137 L364,140 L366,146 L370,153 L378,160 L384,163 L387,163 L392,165 L448,165 L449,164 L453,164 L459,162 L464,159 L471,152 L475,144 L476,138 L477,137 L477,79 L476,78 L475,71 L471,63 L463,55 L455,51 L447,50 L446,49 L394,49 L393,50 L385,51 Z M395,75 L400,73 L440,73 L445,75 L449,79 L451,84 L451,131 L450,134 L445,139 L443,140 L397,140 L390,134 L389,131 L389,84 L391,79 Z",
  },
  {
    tone: "orange",
    d: "M492,49 L492,165 L493,166 L494,165 L516,165 L517,166 L549,166 L550,165 L552,166 L586,166 L587,165 L587,141 L521,141 L519,139 L519,49 Z",
  },
  {
    tone: "orange",
    d: "M558,48 L558,50 L561,53 L565,60 L573,70 L595,103 L607,119 L607,165 L608,166 L633,166 L633,120 L666,71 L669,68 L681,50 L681,48 L651,49 L623,91 L620,94 L589,49 L586,49 L585,48 L578,48 L577,49 L560,49 Z",
  },
  {
    tone: "blue",
    d: "M695,54 L688,62 L684,74 L684,93 L685,94 L686,101 L690,108 L696,114 L702,117 L709,118 L710,119 L756,119 L762,124 L763,127 L763,133 L762,136 L756,141 L685,141 L685,166 L762,166 L763,165 L770,164 L779,159 L785,151 L788,142 L788,120 L787,119 L787,116 L785,110 L783,107 L774,99 L768,96 L764,96 L763,95 L716,95 L714,94 L710,89 L710,78 L716,73 L784,73 L784,48 L713,48 L712,49 L703,50 Z",
  },
  {
    tone: "blue",
    evenOdd: true,
    d: "M812,56 L807,61 L803,68 L802,74 L801,75 L801,80 L800,81 L800,133 L801,134 L802,143 L806,152 L814,160 L822,164 L832,165 L833,166 L882,166 L883,165 L888,165 L900,160 L909,150 L913,138 L913,76 L908,63 L899,54 L893,51 L887,50 L886,49 L877,49 L876,48 L835,48 L834,49 L823,50 Z M832,75 L837,73 L878,73 L882,75 L886,79 L887,81 L887,85 L888,86 L888,129 L886,135 L881,140 L878,141 L836,141 L833,140 L828,135 L826,130 L826,84 L828,79 Z",
  },
  { tone: "blue", d: "M927,48 L927,166 L1022,166 L1022,141 L954,141 L953,140 L953,48 Z" },
];

const delay = (i: number) => ({ "--i": i }) as CSSProperties;

export function PolySolLogo({
  idPrefix,
  animated = false,
  title = "PolySol",
  className,
}: {
  idPrefix: string;
  animated?: boolean;
  title?: string;
  className?: string;
}) {
  const id = (name: string) => `${idPrefix}-${name}`;

  return (
    <svg
      viewBox="0 0 1031 192"
      role="img"
      aria-label={title}
      className={[animated ? "logo-anim" : "", className].filter(Boolean).join(" ")}
    >
      <defs>
        <linearGradient id={id("top")} gradientUnits="userSpaceOnUse" x1="0" y1="35" x2="0" y2="156">
          <stop offset="0" stopColor="#fcbe1c" />
          <stop offset=".5" stopColor="#f9a819" />
          <stop offset="1" stopColor="#fa8607" />
        </linearGradient>
        <linearGradient id={id("bottom")} gradientUnits="userSpaceOnUse" x1="0" y1="69" x2="0" y2="184">
          <stop offset="0" stopColor="#037cc9" />
          <stop offset=".5" stopColor="#0267b6" />
          <stop offset="1" stopColor="#014ea0" />
        </linearGradient>
        <linearGradient id={id("orange")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdbb0e" />
          <stop offset=".5" stopColor="#f9a308" />
          <stop offset="1" stopColor="#f58804" />
        </linearGradient>
        <linearGradient id={id("blue")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#03a6e5" />
          <stop offset=".5" stopColor="#0286ce" />
          <stop offset="1" stopColor="#0264b2" />
        </linearGradient>
      </defs>

      <g className="logo-pixels">
        {pixels.map((p, i) => (
          <path key={i} className="logo-px" fill={p.fill} d={p.d} style={delay(i)} />
        ))}
      </g>

      <path className="logo-half-top" fill={`url(#${id("top")})`} d={halfTop} />
      <path className="logo-half-bottom" fill={`url(#${id("bottom")})`} d={halfBottom} />

      <g>
        {letters.map((l, i) => (
          <path
            key={i}
            className="logo-letter"
            fill={`url(#${id(l.tone)})`}
            fillRule={l.evenOdd ? "evenodd" : undefined}
            d={l.d}
            style={delay(i)}
          />
        ))}
      </g>
    </svg>
  );
}
