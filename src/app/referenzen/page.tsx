import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ProjectInquiry } from "@/components/projects/ProjectInquiry";
import { ProjectLarge } from "@/components/projects/ProjectLarge";
import { ProjectOverview } from "@/components/projects/ProjectOverview";
import { ProjectReveal } from "@/components/projects/ProjectReveal";
import { ProjectSmall } from "@/components/projects/ProjectSmall";
import { projects, referencesPage, type Project } from "@/content/projects";

export const metadata: Metadata = {
  title: referencesPage.title,
  description: referencesPage.description,
};

/*
 * Referenzen & Projekte
 * ---------------------
 * 1. Kompakter Kopf: Titel, kurze Einleitung und typografische Sprungnavigation.
 * 2. Alle Projekte auf einer Seite, kompakt. Grosse Projekte erscheinen einzeln mit eigenem
 *    Auftritt, kleine paarweise gemeinsam. Projekte mit `detail` verlinken zusätzlich auf ihre
 *    Unterseite (/referenzen/<id>), alle anderen stehen vollständig hier.
 * 3. Projektanfrage als letzte, noch freie Projektzeile.
 * Inhalte: src/content/projects.ts.
 */

/** Kleine Projekte, die gemeinsam erscheinen – höchstens so viele pro Gruppe. */
const SMALL_GROUP_SIZE = 2;

type Block = { key: string; variant: "feature" | "group"; projects: Project[] };

function toBlocks(list: Project[]): Block[] {
  const blocks: Block[] = [];
  for (const project of list) {
    const last = blocks.at(-1);
    if (project.size === "small" && last?.variant === "group" && last.projects.length < SMALL_GROUP_SIZE) {
      last.projects.push(project);
    } else {
      blocks.push({ key: project.id, variant: project.size === "large" ? "feature" : "group", projects: [project] });
    }
  }
  return blocks;
}

function ProjectFrame({ project, index }: { project: Project; index: number }) {
  const content =
    project.size === "large" ? <ProjectLarge project={project} /> : <ProjectSmall project={project} />;
  const style = { "--g": index } as CSSProperties;

  return project.background === "tint" ? (
    <div style={style} className="bg-[#f1f4f8] py-40 lg:py-[calc(var(--spacing)*56)]">
      <div className="page-container">{content}</div>
    </div>
  ) : (
    <div style={style} className="page-container w-full">
      {content}
    </div>
  );
}

export default function ReferencesPage() {
  return (
    <main>
      {/* Kompakter, redaktioneller Kopf – die Projekte sollen möglichst früh sichtbar sein. */}
      <header className="page-container grid gap-y-24 pt-40 pb-48 md:pt-48 md:pb-56 lg:grid-cols-12 lg:gap-x-[var(--space-gap)] lg:gap-y-[calc(var(--spacing)*20)] lg:pt-[calc(var(--spacing)*64)] lg:pb-[calc(var(--spacing)*72)]">
        <h1 className="type-statement lg:col-span-12">{referencesPage.title}</h1>
        {/* 17–18 px: etwas kleiner als type-lead (17–19 px) */}
        <p className="type-lead max-w-[46ch] text-[clamp(1.0625rem,1.0405rem+0.0939vw,1.125rem)] text-text lg:col-span-5">
          {referencesPage.intro}
        </p>
        <ProjectOverview projects={projects} className="lg:col-span-6 lg:col-start-7 lg:self-end" />
      </header>

      <div className="flex flex-col gap-56 pb-[var(--space-section)] md:gap-64 lg:gap-[calc(var(--spacing)*72)]">
        {toBlocks(projects).map((block) => (
          <ProjectReveal
            key={block.key}
            variant={block.variant}
            className="flex flex-col gap-40 md:gap-48 lg:gap-[calc(var(--spacing)*52)]"
          >
            {block.projects.map((project, index) => (
              <ProjectFrame key={project.id} project={project} index={index} />
            ))}
          </ProjectReveal>
        ))}

        <ProjectReveal variant="group" className="page-container w-full">
          <ProjectInquiry />
        </ProjectReveal>
      </div>
    </main>
  );
}
