"use client";

import { usePathname } from "next/navigation";
import { company } from "@/content/site";
import { getProject } from "@/content/projects";

/**
 * E-Mail-Link im Kontaktbereich. Auf einer Projekt-Unterseite (/referenzen/<id>) wird das Projekt
 * als Bezug übernommen: Hinweis über der Adresse und vorausgefüllter Betreff der E-Mail.
 */
export function ContactMailLink() {
  const pathname = usePathname();
  const match = pathname.match(/^\/referenzen\/([^/]+)\/?$/);
  const project = match ? getProject(match[1]) : undefined;
  const reference = project?.detail ? project.name : null;

  const href = reference
    ? `mailto:${company.email}?subject=${encodeURIComponent(`Individuelle Preisanfrage – ${reference}`)}`
    : `mailto:${company.email}`;

  return (
    <>
      {reference && (
        <p className="type-small mt-6 text-ink">
          Ihre Anfrage zu <strong className="font-semibold">{reference}</strong> – der Betreff ist bereits ausgefüllt.
        </p>
      )}
      <a
        href={href}
        className="type-lead mt-6 inline-block text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
      >
        {company.email}
      </a>
    </>
  );
}
