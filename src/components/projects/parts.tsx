import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { ImageAsset } from "@/content/landing";
import type { ProjectLogo, ProjectSection } from "@/content/projects";
import { SiteImage } from "../ui/SiteImage";

/*
 * Bausteine der Projektraster
 * ---------------------------
 * Mobile/Tablet: zweispaltiges Raster, Reihenfolge = Reihenfolge im Code (Titel und Einleitung
 * stehen deshalb immer zuerst). Desktop: zwölfspaltiges Raster, jede Fläche bekommt ihre Position
 * über `area` (CSS grid-area: Zeile-Start / Spalte-Start / Zeile-Ende / Spalte-Ende).
 * So lassen sich Layouts als reine Daten beschreiben und Lücken bei fehlenden Bildern schliessen.

 */

/** Abstand zwischen den Flächen innerhalb eines Projekts (bewusst knapp). */
export const projectGridGap = "gap-10 md:gap-12 lg:gap-[calc(var(--spacing)*14)]";

/** Art einer Fläche – bestimmt die Darstellung in der Miniatur der Projektübersicht. */
/** `reserved` = leer gehaltene Fläche der Projektanfrage am Seitenende. */
export type SlotKind = "text" | "media" | "statement" | "logo" | "aside" | "reserved";

export type Slot = {
  key: string;
  area: string;
  span: 1 | 2;
  kind: SlotKind;
  /** Reihenfolge beim Einblenden (0 = zuerst). */
  order: number;
  content: ReactNode;
  className?: string;
  /** Nur bei `media`: das Bild (für die Miniatur). */
  image?: ImageAsset | null;
  /** Nur bei `statement`: Farbton (für die Miniatur). */
  tone?: "light" | "dark";
  /** Nur bei `logo`: das Logo (für die Miniatur). */
  logo?: ProjectLogo;
};

type CellProps = {
  /** Position im Desktop-Raster, z. B. "1 / 1 / 3 / 8". */
  area: string;
  /** Breite im zweispaltigen Raster (Mobile/Tablet). */
  span?: 1 | 2;
  kind: SlotKind;
  order?: number;
  className?: string;
  children: ReactNode;
};

export function Cell({ area, span = 2, kind, order = 0, className = "", children }: CellProps) {
  return (
    <div
      data-kind={kind}
      className={`pr-cell ${span === 2 ? "max-lg:col-span-2" : "max-lg:col-span-1"} min-w-0 lg:[grid-area:var(--area)] ${className}`}
      style={{ "--area": area, "--i": order } as CSSProperties}
    >
      {children}
    </div>
  );
}

/** Gemeinsames Raster eines Projekts – grosse und kleine Projekte, ebenso die Projektanfrage. */
export function ProjectGrid({
  id,
  titleId,
  slots,
  className = "",
}: {
  id: string;
  titleId: string;
  slots: Slot[];
  className?: string;
}) {
  return (
    <article
      id={id}
      aria-labelledby={titleId}
      className={`grid scroll-mt-24 grid-cols-2 lg:grid-cols-12 ${projectGridGap} ${className}`}
    >
      {slots.map((slot) => (
        <Cell key={slot.key} area={slot.area} span={slot.span} kind={slot.kind} order={slot.order} className={slot.className}>
          {slot.content}
        </Cell>
      ))}
    </article>
  );
}

/**
 * Bildfläche. Ohne Bild (`null`) erscheint eine ruhige Fläche «Bild folgt», damit das Raster
 * schon vor dem Bildmaterial stimmt. Die innere Ebene (.pr-zoom) trägt die Zoom-Animation.
 */
export function ProjectMedia({
  image,
  sizes,
  className = "",
}: {
  image: ImageAsset | null;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={`pr-media relative overflow-hidden bg-[#dde4ee] ${className}`}>
      <div className="pr-zoom absolute inset-0">
        {image ? (
          <SiteImage image={image} sizes={sizes} />
        ) : (
          // TODO(Asset): Platzhalter – Bild in src/content/projects.ts eintragen.
          <span aria-hidden className="type-small absolute inset-0 flex items-center justify-center text-muted/70">
            Bild folgt
          </span>
        )}
      </div>
    </div>
  );
}

export function ProjectSections({ sections }: { sections: ProjectSection[] }) {
  return (
    <div className="space-y-24 lg:space-y-[calc(var(--spacing)*28)]">
      {sections.map((section, index) => (
        <div key={section.title ?? index}>
          {section.title && <h3 className="type-body font-medium text-ink">{section.title}</h3>}
          <div className={`max-w-[58ch] space-y-12 ${section.title ? "mt-6" : ""}`}>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="type-body">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const statementTones = {
  dark: "bg-tile-dark text-white",
  light: "bg-tile-light text-ink",
} as const;

/** Dezente Farbfläche mit der zentralen Aussage eines Projekts. */
export function ProjectStatement({ text, tone = "dark" }: { text: string; tone?: "light" | "dark" }) {
  return (
    <p
      className={`type-intro flex h-full min-h-[140px] items-end p-24 lg:min-h-[calc(var(--spacing)*150)] lg:p-[calc(var(--spacing)*28)] ${statementTones[tone]}`}
    >
      {text}
    </p>
  );
}

/** Schlichter Textlink mit Pfeil ↗ – wie «Lernen Sie uns kennen» auf der Startseite. */
export function ArrowTextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`type-link group inline-block text-ink underline decoration-ink/25 decoration-1 underline-offset-6 hover:decoration-ink motion-safe:transition-colors ${className}`}
    >
      {children}
      <span
        aria-hidden
        className="ml-6 inline-block text-hero motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-2 group-hover:-translate-y-2"
      >
        ↗
      </span>
    </Link>
  );
}
