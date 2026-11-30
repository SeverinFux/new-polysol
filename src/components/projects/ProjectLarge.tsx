import Image from "next/image";
import type { ImageAsset } from "@/content/landing";
import { projectDetailLinkLabel, projectHref, type LargeProject } from "@/content/projects";
import { ArrowTextLink, ProjectGrid, ProjectMedia, ProjectSections, ProjectStatement, type Slot } from "./parts";

/*
 * Grosses Projekt: zwei bis drei Rasterzeilen, mehrere zusammengehörende Flächen.
 * Die Positionen werden je nach vorhandenen Bildern berechnet – fehlt ein Bild, rücken die
 * übrigen Flächen nach, statt eine Lücke zu hinterlassen. Bilder ohne festen Platz im Layout
 * erscheinen paarweise in zusätzlichen Zeilen.
 * Hat das Projekt eine eigene Unterseite, entfallen hier die ergänzenden Abschnitte – sie stehen
 * ausführlich auf der Unterseite, verlinkt über «Projekt entdecken ↗».
 */

const FULL = "(min-width: 1024px) 50vw, 100vw";
const HALF = "(min-width: 1024px) 34vw, 50vw";
const NARROW = "(min-width: 1024px) 24vw, 50vw";

export function ProjectLarge({ project }: { project: LargeProject }) {
  const titleId = `${project.id}-title`;
  return <ProjectGrid id={project.id} titleId={titleId} slots={largeProjectSlots(project, titleId)} />;
}

/** Flächen und Positionen eines grossen Projekts (auch für die Miniatur der Übersicht). */
export function largeProjectSlots(project: LargeProject, titleId = `${project.id}-title`): Slot[] {
  return project.layout === "textLead" ? textLeadSlots(project, titleId) : imageLeadSlots(project, titleId);
}

/* ---------------------------------------------------------------- Bausteine */

function Intro({ project, titleId }: { project: LargeProject; titleId: string }) {
  return (
    <div className="pb-8 lg:pb-[calc(var(--spacing)*16)]">
      {project.logo && (
        <Image
          src={project.logo.src}
          alt={project.logo.alt}
          width={project.logo.width}
          height={project.logo.height}
          className="mb-24 h-28 w-auto lg:mb-[calc(var(--spacing)*32)] lg:h-[calc(var(--spacing)*32)]"
        />
      )}
      <h2 id={titleId} className="type-h2">
        {project.name}
      </h2>
      <p className="type-intro title-space max-w-[34ch] text-ink">{project.subtitle}</p>
      <div className="mt-16 max-w-[58ch] space-y-12 lg:mt-[calc(var(--spacing)*20)]">
        {/* Mit Unterseite genügt hier der erste Absatz – der Rest steht ausführlich auf der Unterseite. */}
        {(project.detail ? project.description.slice(0, 1) : project.description).map((paragraph) => (
          <p key={paragraph} className="type-body">
            {paragraph}
          </p>
        ))}
      </div>
      {project.detail && (
        <ArrowTextLink href={projectHref(project)} className="mt-20 lg:mt-[calc(var(--spacing)*24)]">
          {projectDetailLinkLabel}
        </ArrowTextLink>
      )}
    </div>
  );
}

/** Rest-Bilder ohne festen Platz: paarweise in zusätzlichen Zeilen ab `firstRow`. */
function overflowSlots(images: (ImageAsset | null)[], firstRow: number, firstOrder: number): Slot[] {
  return images.map((image, index) => {
    const row = firstRow + Math.floor(index / 2);
    const [colStart, colEnd] = index % 2 === 0 ? [1, 7] : [7, 13];
    return {
      key: `extra-${index}`,
      area: `${row} / ${colStart} / ${row + 1} / ${colEnd}`,
      span: 1,
      kind: "media",
      order: firstOrder + index,
      image,
      content: <ProjectMedia image={image} sizes={HALF} className="aspect-[4/3]" />,
    };
  });
}

/* ------------------------------------------------- Layout «imageLead» */
/*
 *  ┌───────────────┬──────────┐
 *  │               │ Titel    │
 *  │  Hauptbild    │ Text     │
 *  │  (2 Zeilen)   ├──────────┤
 *  │               │ Bild 2   │
 *  ├───────┬───────┴───┬──────┤
 *  │ Bild 3│ Abschnitte│Aussage│  ← Aussage oder Bild 4
 *  └───────┴───────────┴──────┘
 */
function imageLeadSlots(project: LargeProject, titleId: string): Slot[] {
  const [main, side, third, fourth, ...rest] = project.images;
  const has = (index: number) => index < project.images.length;
  const hasSide = has(1);
  const hasThird = has(2);
  const sections = project.detail ? [] : (project.sections ?? []);
  // Rechts unten steht die Aussage – ohne Aussage das vierte Bild.
  const rightIsStatement = Boolean(project.statement);
  const hasRight = rightIsStatement || has(3);
  const extras = [...(rightIsStatement && has(3) ? [fourth] : []), ...rest];
  // Untere Zeile: ohne zweites Bild rückt sie direkt unter das Hauptbild.
  const r = hasSide ? 3 : 2;

  const slots: Slot[] = [
    { key: "intro", area: has(0) ? "1 / 8 / 2 / 13" : "1 / 1 / 2 / 8", span: 2, kind: "text", order: 1, content: <Intro project={project} titleId={titleId} />, className: "lg:pl-[calc(var(--spacing)*20)] lg:self-start" },
  ];

  if (has(0)) {
    slots.push({
      key: "main",
      area: hasSide ? "1 / 1 / 3 / 8" : "1 / 1 / 2 / 8",
      span: 2,
      kind: "media",
      order: 0,
      image: main,
      content: (
        <ProjectMedia
          image={main}
          sizes={FULL}
          className={`aspect-[4/3] ${hasSide ? "lg:aspect-auto lg:h-full lg:min-h-[calc(var(--spacing)*340)]" : ""}`}
        />
      ),
    });
  }
  if (hasSide) {
    slots.push({
      key: "side",
      area: "2 / 8 / 3 / 13",
      span: hasThird ? 1 : 2,
      kind: "media",
      order: 2,
      image: side,
      content: <ProjectMedia image={side} sizes={HALF} className="aspect-[4/3] lg:aspect-[21/9]" />,
      className: "lg:self-end",
    });
  }
  if (hasThird) {
    slots.push({
      key: "third",
      // Ohne Abschnitte teilen sich Bild und Aussage die Zeile.
      area: sections.length > 0 ? `${r} / 1 / ${r + 1} / 5` : `${r} / 1 / ${r + 1} / 7`,
      span: hasSide ? 1 : 2,
      kind: "media",
      order: 3,
      image: third,
      content: <ProjectMedia image={third} sizes={sections.length > 0 ? NARROW : HALF} className={`aspect-[4/3] ${sections.length > 0 ? "" : "lg:aspect-[3/1]"}`} />,
    });
  }
  if (sections.length > 0) {
    slots.push({
      key: "sections",
      area: hasThird ? `${r} / 5 / ${r + 1} / 10` : `${r} / 1 / ${r + 1} / 7`,
      span: 2,
      kind: "text",
      order: 3,
      content: <ProjectSections sections={sections} />,
      // Neben einem Bild mit Innenabstand, am linken Rand bündig mit dem Raster.
      className: `py-12 lg:py-[calc(var(--spacing)*8)] ${hasThird ? "lg:px-[calc(var(--spacing)*20)]" : "lg:pr-[calc(var(--spacing)*20)]"}`,
    });
  }
  if (hasRight) {
    slots.push({
      key: "right",
      area: !hasThird ? `${r} / 8 / ${r + 1} / 13` : sections.length > 0 ? `${r} / 10 / ${r + 1} / 13` : `${r} / 7 / ${r + 1} / 13`,
      span: 2,
      kind: rightIsStatement ? "statement" : "media",
      order: 4,
      image: rightIsStatement ? undefined : fourth,
      tone: project.statementTone ?? "dark",
      content: rightIsStatement ? (
        <ProjectStatement text={project.statement!} tone={project.statementTone} />
      ) : (
        <ProjectMedia image={fourth} sizes={NARROW} className="aspect-[4/3] lg:aspect-auto lg:h-full" />
      ),
    });
  }

  return [...slots, ...overflowSlots(extras, r + 1, 5)];
}

/* -------------------------------------------------- Layout «textLead» */
/*
 *  ┌──────┬────────────┬──────┐
 *  │Titel │  Bild 1    │      │
 *  │Text  │  (breit)   │Bild 2│  ← schmal, unten bündig
 *  ├──────┴──────┬─────┴──────┤
 *  │             │ Abschnitte │
 *  │  Bild 3     │ Aussage    │
 *  │  (2 Zeilen, ├────────────┤
 *  │   mit Bild 4)│ Bild 4    │
 *  └─────────────┴────────────┘
 */
function textLeadSlots(project: LargeProject, titleId: string): Slot[] {
  const [first, second, third, fourth, ...rest] = project.images;
  const has = (index: number) => index < project.images.length;
  const hasSecond = has(1);
  const hasThird = has(2);
  const hasFourth = has(3);
  const sections = project.detail ? [] : (project.sections ?? []);
  const hasStack = sections.length > 0 || Boolean(project.statement);

  const slots: Slot[] = [
    { key: "intro", area: "1 / 1 / 2 / 5", span: 2, kind: "text", order: 0, content: <Intro project={project} titleId={titleId} />, className: "lg:pr-[calc(var(--spacing)*20)]" },
  ];

  if (has(0)) {
    slots.push({
      key: "first",
      area: hasSecond ? "1 / 5 / 2 / 10" : "1 / 5 / 2 / 13",
      span: hasSecond ? 1 : 2,
      kind: "media",
      order: 1,
      image: first,
      content: (
        <ProjectMedia
          image={first}
          sizes={hasSecond ? HALF : FULL}
          className={hasSecond ? "aspect-[4/5]" : "aspect-[4/3] lg:aspect-[16/10]"}
        />
      ),
    });
  }
  if (hasSecond) {
    slots.push({
      key: "second",
      area: "1 / 10 / 2 / 13",
      span: 1,
      kind: "media",
      order: 2,
      image: second,
      content: <ProjectMedia image={second} sizes={NARROW} className="aspect-[4/5] lg:aspect-[3/4]" />,
      className: "lg:self-end",
    });
  }
  if (hasThird) {
    slots.push({
      key: "third",
      area: hasFourth ? "2 / 1 / 4 / 8" : "2 / 1 / 3 / 8",
      span: 2,
      kind: "media",
      order: 3,
      image: third,
      content: (
        <ProjectMedia
          image={third}
          sizes={FULL}
          className={`aspect-[16/10] ${hasFourth ? "lg:aspect-auto lg:h-full" : ""}`}
        />
      ),
    });
  }
  if (hasStack) {
    slots.push({
      key: "stack",
      area: hasThird ? "2 / 8 / 3 / 13" : "2 / 5 / 3 / 11",
      span: 2,
      kind: sections.length > 0 ? "text" : "statement",
      order: 4,
      tone: project.statementTone ?? "dark",
      content: (
        <div className="flex h-full flex-col gap-24 lg:gap-[calc(var(--spacing)*28)]">
          {sections.length > 0 && (
            <div
              className={`py-12 lg:py-[calc(var(--spacing)*8)] ${hasThird ? "lg:px-[calc(var(--spacing)*20)]" : "lg:pr-[calc(var(--spacing)*20)]"}`}
            >
              <ProjectSections sections={sections} />
            </div>
          )}
          {project.statement && (
            <div className="mt-auto">
              <ProjectStatement text={project.statement} tone={project.statementTone} />
            </div>
          )}
        </div>
      ),
    });
  }
  if (hasFourth) {
    slots.push({
      key: "fourth",
      area: hasThird ? "3 / 8 / 4 / 13" : "3 / 1 / 4 / 7",
      span: 2,
      kind: "media",
      order: 5,
      image: fourth,
      content: <ProjectMedia image={fourth} sizes={HALF} className="aspect-[16/10]" />,
    });
  }

  return [...slots, ...overflowSlots(rest, 4, 6)];
}
