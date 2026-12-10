"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

/**
 * Logo-Link zur Startseite. Steht man schon auf der Startseite, lädt ein Klick die Seite neu – ganz
 * oben und ohne Anker (#…) in der Adresse, damit sie nicht wieder zu einem Abschnitt springt und die
 * Einstiegsanimationen von vorne laufen.
 */
export function HomeLink({ className, children }: { className?: string; children: ReactNode }) {
  const pathname = usePathname();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    // Neuer Tab / neues Fenster (Cmd-, Ctrl-, Shift-Klick, Mittelklick) bleibt unangetastet.
    if (pathname !== "/" || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    // Anker entfernen und die gemerkte Scrollposition nicht wiederherstellen lassen.
    history.replaceState(history.state, "", "/");
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    window.location.reload();
  }

  return (
    <Link href="/" className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}
