/**
 * Pfeil für Links und Buttons: gerade Linie mit offener, spitzer Pfeilspitze und eckigen Enden
 * (wie die eckigen Buttons). Hinten sitzt ein kleines Quadrat – ein leiser Verweis auf die «Pixel»
 * im PolySol-Logo. Zeigt nach rechts; für andere Richtungen per Klasse drehen (z. B. -rotate-45).
 */
export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden
      className={className}
    >
      <path d="M2 12H41" />
      <path d="M34 5 41 12 34 19" />
    </svg>
  );
}
