"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Verzögerung in Sekunden, z. B. für gestaffeltes Einblenden. */
  delay?: number;
};

/**
 * Blendet Inhalte sanft ein, sobald sie beim Scrollen in den sichtbaren Bereich kommen.
 *
 * Bewusst zurückhaltend:
 * - Elemente, die beim Laden schon sichtbar sind, werden nicht versteckt (kein Flackern).
 * - Ohne JavaScript oder mit «Bewegung reduzieren» ist alles sofort sichtbar.
 * Gesteuert wird über das Attribut data-reveal (siehe globals.css), ohne React neu zu rendern.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    element.dataset.reveal = "hidden";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.dataset.reveal = "shown";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} style={{ "--delay": `${delay}s` } as CSSProperties}>
      {children}
    </div>
  );
}
