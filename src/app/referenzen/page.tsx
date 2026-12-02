import type { Metadata } from "next";
import Link from "next/link";
import { MoreProjects } from "@/components/projects/MoreProjects";
import { ProjectStage } from "@/components/projects/ProjectStage";
import { FadeInScope } from "@/components/ui/FadeIn";
import { largeProjects, referencesPage, smallProjects } from "@/content/projects";

export const metadata: Metadata = {
  title: referencesPage.title,
  description: referencesPage.description,
};

/*
 * Referenzen & Projekte
 * ---------------------
 * 1. Kopf: Brotkrümel, Titel und kurze Einleitung (wie Dienstleistungs- und Projektseiten).
 * 2. Projektbühne: Projektzeilen zwischen zwei versetzten Bildern, Abschluss mit
 *    «Projekt besprechen» (ProjectStage).
 * 3. Weitere Projekte: kleinere Projekte, nicht klickbar (MoreProjects).
 * Einblenden: FadeInScope + data-fade (Reihenfolge 0, 1 = Titel, Einleitung).
 * Inhalte: src/content/projects.ts.
 */
export default function ReferencesPage() {
  const large = largeProjects();
  return (
    <main className="pb-[var(--space-section)]">
      <FadeInScope>
        {/* Kopf wie auf den übrigen Unterseiten: Brotkrümel, Titel, Einleitung. */}
        <header className="page-container pt-40 pb-40 md:pt-56 md:pb-56 lg:pt-[calc(var(--spacing)*72)] lg:pb-[calc(var(--spacing)*68)]">
          <div>
            <nav data-fade={0} aria-label="Brotkrümel" className="type-small text-muted">
              <Link href="/" className="hover:text-ink hover:underline">
                Startseite
              </Link>
              <span aria-hidden className="mx-8">
                /
              </span>
              <span aria-current="page">{referencesPage.title}</span>
            </nav>
            <h1
              data-fade={0}
              className="type-page mt-20 max-md:text-[clamp(24px,7.4vw,34px)] lg:mt-[calc(var(--spacing)*28)]"
            >
              {referencesPage.title}
            </h1>
            <p
              data-fade={1}
              className="type-intro title-space max-w-[36ch] text-text lg:mt-[calc(var(--spacing)*24)] lg:max-w-[calc(var(--spacing)*600)]"
            >
              {referencesPage.intro}
            </p>
          </div>
        </header>

        <ProjectStage projects={large} />
        <MoreProjects projects={smallProjects()} />
      </FadeInScope>
    </main>
  );
}
