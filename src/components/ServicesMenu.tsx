"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type FocusEvent, type PointerEvent } from "react";
import type { NavItem } from "@/content/site";
import { HandDrawnArrow } from "./ui/HandDrawnArrow";

const linkClasses =
  "type-nav text-ink underline-offset-6 hover:underline";

/**
 * «Dienstleistungen» mit Dropdown (Desktop).
 * - Klick auf das Wort: springt wie bisher zu den Kacheln auf der Startseite.
 * - Maus darüber oder Klick auf den Pfeil: öffnet die drei Unterseiten.
 * - Kurze Schliess-Verzögerung, damit das Menü beim Weg der Maus nach unten nicht zuklappt.
 * - Tastatur: Pfeil-Knopf öffnet/schliesst, Esc schliesst und setzt den Fokus zurück.
 */
export function ServicesMenu({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const children = item.children ?? [];

  const cancelClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const openNow = () => {
    cancelClose();
    setOpen(true);
  };
  const closeSoon = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpen(false), 160);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => cancelClose, []);

  const onPointerEnter = (event: PointerEvent) => {
    if (event.pointerType === "mouse") openNow();
  };
  const onPointerLeave = (event: PointerEvent) => {
    if (event.pointerType === "mouse") closeSoon();
  };
  const onBlur = (event: FocusEvent<HTMLLIElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
  };

  return (
    <li
      className="relative"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onBlur={onBlur}
    >
      <div className="flex items-center gap-4">
        <Link href={item.href} className={linkClasses} onClick={() => setOpen(false)}>
          {item.label}
        </Link>
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${item.label}: Unterseiten ${open ? "schliessen" : "anzeigen"}`}
          onClick={() => setOpen((value) => !value)}
          // Pfeil bündig am rechten Rand: sonst wirkt der Abstand zum nächsten Menüpunkt grösser.
          className="flex h-28 w-20 items-center justify-end text-ink"
        >
          <svg
            viewBox="0 0 12 8"
            aria-hidden
            className={`w-10 motion-safe:transition-transform motion-safe:duration-200 ${open ? "rotate-180" : ""}`}
          >
            <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
      </div>

      {/* Transparenter Steg oben (pt) überbrückt den Weg vom Menüpunkt ins Panel. */}
      <div
        id={panelId}
        data-open={open}
        className="dropdown-panel absolute top-full -left-[calc(var(--spacing)*24)] z-50 w-[max(400px,calc(var(--spacing)*460))] pt-[calc(var(--spacing)*22)]"
      >
        <div className="border border-line bg-white shadow-[0_18px_40px_-18px_rgba(5,7,39,0.25)]">
          <ul className="p-8">
            {children.map((child) => (
              <li key={child.href}>
                <Link
                  href={child.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center gap-16 p-12 hover:bg-mist focus-visible:bg-mist"
                >
                  <span className="relative block aspect-[4/3] w-64 shrink-0 overflow-hidden bg-mist">
                    <Image
                      src={child.image}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-110"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="type-link block font-semibold text-ink">{child.label}</span>
                    <span className="type-small mt-2 block text-muted">
                      {child.description}
                    </span>
                  </span>
                  <HandDrawnArrow className="w-26 shrink-0 text-hero opacity-0 motion-safe:transition-all motion-safe:duration-300 group-hover:translate-x-2 group-hover:opacity-100 group-focus-visible:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-t border-line px-20 py-14">
            <Link
              href={item.href}
              onClick={() => setOpen(false)}
              className="type-small font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              Alle Dienstleistungen im Überblick
            </Link>
          </div>
        </div>
      </div>
    </li>
  );
}
