"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ProjectRevealProps = {
  children: ReactNode;
  /**
   * - "feature": grosses Projekt mit eigenem Auftritt – erscheint erst, wenn es gut im Bild ist,
   *   Bilder ziehen sich aus einem leicht verkleinerten Ausschnitt auf (wie das Hero-Bild).
   * - "group": kleine Projekte (und die Projektanfrage) erscheinen gemeinsam, knapp gestaffelt.
   */
  variant: "feature" | "group";
  className?: string;
};

/**
 * Inszeniert ein Projekt als zusammengehörende Einheit: Ein einziger Beobachter pro Projekt bzw.
 * Gruppe schaltet `data-stage` um; die Flächen darin folgen in fester Reihenfolge (CSS-Variable
 * --i aus dem Layout, siehe globals.css «Projekte»).
 *
 * - Was beim Laden schon sichtbar ist, bleibt sichtbar (kein Flackern).
 * - Ohne JavaScript oder mit «Bewegung reduzieren» ist alles sofort da.
 * - Kein Scroll-Locking, keine an die Scrollposition gekoppelten Effekte.
 */
export function ProjectReveal({ children, variant, className }: ProjectRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight * 0.85) return;

    element.dataset.stage = "hidden";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.dataset.stage = "shown";
          observer.disconnect();
        }
      },
      { rootMargin: variant === "feature" ? "0px 0px -24% 0px" : "0px 0px -10% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [variant]);

  return (
    <div ref={ref} data-variant={variant} className={className}>
      {children}
    </div>
  );
}
