"use client";

import { useEffect } from "react";

/**
 * Sprung-Links wie «/#dienstleistungen» funktionieren auch dann, wenn genau dieser Anker schon in
 * der Adresszeile steht. Next.js ignoriert einen Klick auf die bereits aktuelle URL – dann wäre ein
 * zweiter Klick auf «Alle Leistungen» oder «Kontakt» wirkungslos. Hier wird stattdessen direkt
 * zum Ziel gescrollt (weich, ausser bei «Bewegung reduzieren»; scroll-margin wird beachtet).
 */
export function SamePageHashLinks() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href*='#']");
      if (!(link instanceof HTMLAnchorElement) || (link.target && link.target !== "_self")) return;

      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;

      // Verhindert auch die Navigation von next/link (es prüft defaultPrevented).
      event.preventDefault();
      if (url.hash !== location.hash) history.pushState(history.state, "", url.hash);
      target.scrollIntoView({ block: "start" });
    }

    // Capture-Phase: läuft vor den Klick-Handlern von next/link.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
