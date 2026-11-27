/** Handgezeichneter Pfeil aus den Hero-Karten des Mockups. */
export function HandDrawnArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 74 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M1.5 12.2c3.2-1.3 5.8.9 9.2-.2s6-.9 9.3.3 6.1.2 9.4-.7 6.2 0 9.4.8 6.1-.3 9.3-.9 6.1.1 9.3.8 5.6-.1 13.8-.3" />
      <path d="M61 1.5 72.5 12 61.5 22.5" />
    </svg>
  );
}
