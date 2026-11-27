"use client";

import Link from "next/link";
import { useState } from "react";
import type { NavItem } from "@/content/site";

/** Menü für Bildschirme unter 1024 px – dort hat die Navigation neben dem Logo keinen Platz. */
export function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="ml-auto self-center lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
        className="nav-reveal -mr-8 flex h-44 items-center gap-10 px-8 type-nav font-semibold text-ink"
      >
        {open ? "Schliessen" : "Menü"}
        <span aria-hidden className="relative block h-14 w-22">
          {open ? (
            <>
              <span className="absolute top-6 left-0 block h-2 w-22 rotate-45 bg-ink" />
              <span className="absolute top-6 left-0 block h-2 w-22 -rotate-45 bg-ink" />
            </>
          ) : (
            <>
              <span className="absolute top-0 left-0 block h-2 w-22 bg-ink" />
              <span className="absolute top-6 left-0 block h-2 w-22 bg-ink" />
              <span className="absolute top-12 left-0 block h-2 w-22 bg-ink" />
            </>
          )}
        </span>
      </button>

      <nav
        id="mobile-navigation"
        aria-label="Hauptnavigation"
        hidden={!open}
        className="absolute top-full right-0 left-0 z-50 max-h-[calc(100dvh-64px)] overflow-y-auto border-b border-line bg-white px-[var(--page-pad)] pb-24 shadow-[0_18px_40px_-24px_rgba(5,7,39,0.3)]"
      >
        <ul>
          {items.map((item) => (
            <li key={item.href} className="border-b border-line">
              <Link href={item.href} onClick={close} className="type-h3 block py-16">
                {item.label}
              </Link>
              {item.children && (
                <ul className="-mt-4 pb-14">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        onClick={close}
                        className="flex items-baseline gap-10 type-body py-8 pl-16 text-text"
                      >
                        <span aria-hidden className="size-5 shrink-0 translate-y-[-2px] bg-tile-light" />
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
