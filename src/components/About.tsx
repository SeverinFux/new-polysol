import Link from "next/link";
import type { ReactNode } from "react";
import { about } from "@/content/landing";
import { Arrow } from "./ui/Arrow";
import { Reveal } from "./ui/Reveal";
import { SiteImage } from "./ui/SiteImage";

/** Wandelt **betonte** Textstellen in <strong> um. */
function withEmphasis(text: string): ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/g).map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-medium text-ink">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

/*
 * «Über uns»: der Text steht im Fokus und blendet zuerst ein, das grosse Bild folgt kurz danach.
 * Die leicht getönte Fläche läuft nach unten ins Weiss aus und führt so weich in die nächste
 * Sektion. Die Gesichter des Teams stehen im Kontaktbereich im Footer.
 */
export function About() {
  const [intro, ...paragraphs] = about.paragraphs;

  return (
    <section
      id="ueber-uns"
      aria-labelledby="ueber-uns-title"
      className="bg-[linear-gradient(180deg,#e9eff6_0%,#f1f4f9_55%,#ffffff_100%)] py-[var(--space-section)]"
    >
      <div className="page-container grid gap-64 md:gap-72 lg:grid-cols-12 lg:items-center lg:gap-x-[calc(var(--spacing)*64)]">
        <Reveal className="lg:col-span-5">
          <h2 id="ueber-uns-title" className="type-statement max-w-[14ch] lg:max-w-[18ch]">
            {about.title}
          </h2>
          <div className="mt-32 max-w-[48ch] space-y-24 lg:mt-[calc(var(--spacing)*44)] lg:space-y-[calc(var(--spacing)*26)]">
            <p className="type-intro text-ink">{withEmphasis(intro)}</p>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="type-lead">
                {withEmphasis(paragraph)}
              </p>
            ))}
          </div>
          {/* Schlichter Textlink statt Button – die Hauptaktion folgt im Kontaktbereich. */}
          <Link
            href={about.link.href}
            className="type-link group mt-36 inline-block text-ink underline decoration-ink/25 decoration-1 underline-offset-6 hover:decoration-ink lg:mt-[calc(var(--spacing)*48)] motion-safe:transition-colors"
          >
            {about.link.label}
            <span
              aria-hidden
              className="ml-8 inline-block text-hero motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-2 group-hover:-translate-y-2"
            >
              <Arrow className="w-[1.3em] -rotate-45" />
            </span>
          </Link>
        </Reveal>

        {/* Grosses Bild mit versetzter Farbfläche – wie bei den Kacheln */}
        <Reveal delay={0.2} className="lg:col-span-7">
          <div className="relative">
            <div
              aria-hidden
              className="absolute -right-12 -bottom-12 h-[62%] w-[48%] bg-tile-light md:-right-24 md:-bottom-20 lg:-right-[calc(var(--spacing)*32)] lg:-bottom-[calc(var(--spacing)*32)]"
            />
            <div className="relative aspect-[4/3] lg:aspect-[5/4]">
              <SiteImage image={about.image} sizes="(min-width: 1024px) 58vw, 100vw" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
