"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Ruhiges, geführtes Einblenden beim Laden und beim Scrollen.
 *
 * Jedes Element mit `data-fade="<Reihenfolge>"` innerhalb des Bereichs blendet einmal ein, sobald
 * es sichtbar wird (Deckkraft plus 12 px nach oben, siehe globals.css «Einblenden»). Was gleichzeitig
 * sichtbar wird, erscheint nacheinander in der Reihenfolge der Zahl – mit je 120 ms Versatz.
 * Mit «Bewegung reduzieren» ist alles sofort sichtbar (reines CSS).
 */
export function FadeInScope({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target as HTMLElement)
          .sort((a, b) => Number(a.dataset.fade) - Number(b.dataset.fade))
          .forEach((element, index) => {
            element.style.transitionDelay = `${index * 120}ms`;
            element.dataset.fadeState = "in";
            observer.unobserve(element);
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    root.querySelectorAll<HTMLElement>("[data-fade]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
      {/* Ohne JavaScript bleibt alles sichtbar. */}
      <noscript>
        <style>{"[data-fade]{opacity:1!important;transform:none!important}"}</style>
      </noscript>
    </div>
  );
}
