import type { CSSProperties, ReactNode } from "react";

/**
 * Bild-Auftritt wie beim Startseiten-Bild: Die Fläche zieht beim Laden aus einem leicht kleineren
 * Ausschnitt auf die volle Grösse auf und blendet dabei ein, das Bild darin zoomt minim (siehe
 * globals.css «Bild-Auftritt»). Reines CSS – für das grosse Bild im Seitenkopf. Inhalte weiter unten
 * erscheinen stattdessen mit `Reveal` wie auf der Startseite.
 * Mit «Bewegung reduzieren» ist das Bild sofort ganz sichtbar.
 *
 * Das Element muss das Bild füllen (relativ positioniert, mit Grösse über `className`).
 */
export function ImageReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div className={`image-reveal-load ${className}`} style={{ "--delay": `${delay}s` } as CSSProperties}>
      <div className="image-reveal-zoom absolute inset-0">{children}</div>
    </div>
  );
}
