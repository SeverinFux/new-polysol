"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Blendet den Inhalt auf den angegebenen Seiten aus (z. B. den Kontaktbereich im Impressum). */
export function HideOnPaths({ paths, children }: { paths: string[]; children: ReactNode }) {
  const pathname = usePathname();
  return paths.includes(pathname) ? null : children;
}
