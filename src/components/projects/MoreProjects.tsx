import Image from "next/image";
import { referencesPage, type Project } from "@/content/projects";

/*
 * Weitere Projekte – kleinere Projekte mit Logo, Titel und kurzem Text, eines pro Zeile.
 * Bewusst ruhig: nicht klickbar, kein Button, kein Hover-Effekt.
 * Handy: Logo neben dem Text (etwa 3 : 7 wie auf dem Desktop), immer links.
 */
export function MoreProjects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;

  return (
    <section aria-labelledby="weitere-projekte" className="page-container pt-[var(--space-section)]">
      <h2 id="weitere-projekte" className="type-h2">
        {referencesPage.moreTitle}
      </h2>

      <ul className="block-space border-t border-line">
        {projects.map((project) => (
          <li
            key={project.slug}
            id={project.slug}
            className="flex scroll-mt-24 gap-16 border-b border-line py-24 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-24 md:py-32 lg:grid-cols-12 lg:gap-[var(--space-gap)] lg:py-[calc(var(--spacing)*40)]"
          >
            <div className="flex w-[30%] shrink-0 items-center justify-center bg-mist px-10 md:h-full md:w-auto md:px-24 md:min-h-[120px] lg:col-span-3 lg:min-h-[calc(var(--spacing)*140)]">
              <Image
                src={project.logo.src}
                alt={project.logo.alt}
                width={project.logo.width}
                height={project.logo.height}
                className="h-auto w-[85%] max-w-[110px] md:h-28 md:w-auto md:max-w-[70%] lg:h-[calc(var(--spacing)*32)]"
              />
            </div>
            <div className="min-w-0 flex-1 self-center lg:col-span-7 lg:col-start-5">
              <h3 className="type-h3">{project.titel}</h3>
              <p className="type-body title-space max-w-[64ch]">{project.beschreibung}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
