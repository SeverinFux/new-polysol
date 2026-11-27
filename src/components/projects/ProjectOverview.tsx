import { projectInquiry, referencesPage, type Project } from "@/content/projects";

/*
 * Sprungnavigation im Seitenkopf: rein typografisch, Projektnamen als fliessende Textlinks mit
 * kleinem Abwärtspfeil ↘. Am Ende «Ihr Projekt» als Sprung zur Projektanfrage.
 * Die Einträge entstehen automatisch aus src/content/projects.ts.
 */
export function ProjectOverview({ projects, className = "" }: { projects: Project[]; className?: string }) {
  const entries = [
    ...projects.map((project) => ({ id: project.id, label: project.name, muted: false })),
    { id: projectInquiry.id, label: projectInquiry.navLabel, muted: true },
  ];

  return (
    <nav aria-labelledby="projekte-entdecken" className={className}>
      <h2 id="projekte-entdecken" className="type-label text-muted">
        {referencesPage.jumpNavLabel}
      </h2>
      <ul className="mt-10 flex flex-wrap gap-x-24 gap-y-8 lg:mt-[calc(var(--spacing)*12)] lg:gap-x-[calc(var(--spacing)*28)]">
        {entries.map((entry) => (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              className={`type-link group inline-block underline decoration-ink/25 decoration-1 underline-offset-6 hover:decoration-ink motion-safe:transition-colors ${
                entry.muted ? "text-muted hover:text-ink" : "text-ink"
              }`}
            >
              {entry.label}
              <span
                aria-hidden
                className="ml-4 inline-block text-hero motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-1 group-hover:translate-y-2"
              >
                ↘
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
