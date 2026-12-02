"use client";

import { usePathname } from "next/navigation";
import { company } from "@/content/site";
import { getLargeProject } from "@/content/projects";

/**
 * E-Mail-Link im Kontaktbereich. Auf einer Projekt-Unterseite (/referenzen/<id>) ist der Betreff
 * der E-Mail mit dem Projekt vorausgefüllt (ohne sichtbaren Hinweis).
 */
export function ContactMailLink({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const match = pathname.match(/^\/referenzen\/([^/]+)\/?$/);
  const reference = match ? (getLargeProject(match[1])?.titel ?? null) : null;

  const href = reference
    ? `mailto:${company.email}?subject=${encodeURIComponent(`Individuelle Preisanfrage – ${reference}`)}`
    : `mailto:${company.email}`;

  return (
    <a
      href={href}
      className={`type-lead mt-6 inline-block text-ink underline decoration-line underline-offset-4 hover:decoration-ink ${className}`}
    >
      {company.email}
    </a>
  );
}
