import Image from "next/image";
import { customerLogos } from "@/content/landing";

/** Wie oft die Logos pro Gruppe wiederholt werden, damit das Band auch auf breiten Bildschirmen voll wirkt. */
const REPEATS = 2;

export function CustomerLogos() {
  const { caption, logos } = customerLogos;
  if (logos.length === 0) return null;

  const group = Array.from({ length: REPEATS }, () => logos).flat();

  return (
    <section id="referenzen" aria-labelledby="referenzen-title">
      <h2 id="referenzen-title" className="sr-only">
        {caption}
      </h2>

      {/* Zwei identische Gruppen → die Animation läuft um genau 50 % und beginnt nahtlos von vorn. */}
      <div className="marquee py-[var(--space-gap)] lg:py-[calc(var(--spacing)*44)]">
        <ul className="marquee-track">
          {[0, 1].map((copy) => (
            <li
              key={copy}
              aria-hidden={copy === 1 || undefined}
              className="shrink-0"
            >
              <ul className="flex shrink-0 items-center gap-64 pr-64 lg:gap-[calc(var(--spacing)*112)] lg:pr-[calc(var(--spacing)*112)]">
                {group.map((logo, index) => (
                  <li key={`${logo.name}-${index}`} className="shrink-0">
                    <Image
                      src={logo.src}
                      alt={copy === 0 ? logo.name : ""}
                      width={logo.width}
                      height={logo.height}
                      // Alle Logos in derselben dezenten Graustufe, unabhängig von ihren Originalfarben.
                      className="h-25 w-auto opacity-40 brightness-0 lg:h-[calc(var(--spacing)*30)]"
                    />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
