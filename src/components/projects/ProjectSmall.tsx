import Image from "next/image";
import type { ReactNode } from "react";
import { projectDetailLinkLabel, projectHref, type SmallProject } from "@/content/projects";
import { ArrowTextLink, ProjectGrid, ProjectMedia, type Slot } from "./parts";

/*
 * Kleines Projekt: eine flache Zeile über die volle Breite, nie zwei nebeneinander.
 * Desktop ca. 25 % Logo · 42 % Text · 33 % Bild (bzw. gespiegelt bei «logoRight»).
 * Mobile: Titel und Text zuerst, darunter Logo und Bild nebeneinander.
 */

export function ProjectSmall({ project, className }: { project: SmallProject; className?: string }) {
  const titleId = `${project.id}-title`;
  return (
    <ProjectGrid id={project.id} titleId={titleId} slots={smallProjectSlots(project, titleId)} className={className} />
  );
}

/** Flächen und Positionen eines kleinen Projekts (auch für die Miniatur der Übersicht). */
export function smallProjectSlots(project: SmallProject, titleId = `${project.id}-title`): Slot[] {
  const hasLogo = Boolean(project.logo);
  const extra: ReactNode = project.aside ? (
    <p className="type-lead flex h-full min-h-[160px] items-end bg-[#f1f4f8] p-20 text-ink lg:p-[calc(var(--spacing)*24)]">
      {project.aside}
    </p>
  ) : project.images.length > 0 ? (
    <ProjectMedia
      image={project.images[0]}
      sizes="(min-width: 1024px) 30vw, 50vw"
      className="aspect-[4/3] md:aspect-[2/1] lg:aspect-auto lg:h-full lg:min-h-[calc(var(--spacing)*190)]"
    />
  ) : null;
  const hasExtra = extra !== null;
  const right = project.layout === "logoRight";

  // Positionen im Desktop-Raster – mit Logo links bzw. rechts, ohne Bild rückt der Text auf.
  const areas = right
    ? { text: hasExtra ? "1 / 1 / 2 / 6" : "1 / 1 / 2 / 8", extra: "1 / 6 / 2 / 10", logo: "1 / 10 / 2 / 13" }
    : hasLogo
      ? { logo: "1 / 1 / 2 / 4", text: hasExtra ? "1 / 4 / 2 / 9" : "1 / 4 / 2 / 11", extra: "1 / 9 / 2 / 13" }
      : { logo: "", text: "1 / 1 / 2 / 7", extra: "1 / 8 / 2 / 13" };

  const pair: 1 | 2 = hasLogo && hasExtra ? 1 : 2;
  const slots: Slot[] = [
    {
      key: "text",
      area: areas.text,
      span: 2,
      kind: "text",
      order: 0,
      className: `self-center py-4 ${right ? "lg:pr-[calc(var(--spacing)*28)]" : "lg:px-[calc(var(--spacing)*28)]"}`,
      content: (
        <>
          <h2 id={titleId} className="type-h3">
            {project.name}
          </h2>
          <p className="type-body mt-4 text-muted">{project.subtitle}</p>
          <div className="mt-12 max-w-[60ch] space-y-12 lg:mt-[calc(var(--spacing)*16)]">
            {project.description.map((paragraph) => (
              <p key={paragraph} className="type-body">
                {paragraph}
              </p>
            ))}
          </div>
          {project.detail && (
            <ArrowTextLink href={projectHref(project)} className="mt-16 lg:mt-[calc(var(--spacing)*20)]">
              {projectDetailLinkLabel}
            </ArrowTextLink>
          )}
        </>
      ),
    },
  ];

  // Reihenfolge im Code = Mobile-Reihenfolge: Text, dann Logo neben dem Bild.
  if (project.logo) {
    slots.push({
      key: "logo",
      area: areas.logo,
      span: pair,
      kind: "logo",
      order: 1,
      logo: project.logo,
      content: (
        <div
          className={`flex h-full items-center justify-center bg-mist p-24 lg:aspect-auto lg:min-h-[calc(var(--spacing)*190)] ${
            // Neben einem Bild gleiche Proportionen wie das Bild, damit beide Flächen gleich hoch sind.
            pair === 1 ? "aspect-[4/3] md:aspect-[2/1]" : "min-h-[140px]"
          }`}
        >
          <Image
            src={project.logo.src}
            alt={project.logo.alt}
            width={project.logo.width}
            height={project.logo.height}
            className="h-auto max-h-32 w-auto max-w-[70%] lg:max-h-[calc(var(--spacing)*36)]"
          />
        </div>
      ),
    });
  }
  if (hasExtra) {
    slots.push({
      key: "extra",
      area: areas.extra,
      span: pair,
      kind: project.aside ? "aside" : "media",
      order: 2,
      image: project.aside ? undefined : project.images[0],
      content: extra,
    });
  }

  return slots;
}
