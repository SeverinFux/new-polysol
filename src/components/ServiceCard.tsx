import Link from "next/link";
import type { ImageAsset } from "@/content/landing";
import type { ServiceTone } from "@/content/services";
import { Arrow } from "./ui/Arrow";
import { SiteImage } from "./ui/SiteImage";

/*
 * Dienstleistungs-Kachel: farbige Fläche im Querformat, das Foto ragt oben und rechts darüber
 * hinaus (wie bei «Über uns» und «Kontakt»). Masse in Prozent der Kachelbreite, damit die
 * Komposition auf jeder Breite gleich aussieht. Die ganze Kachel ist klickbar.
 */
const IMAGE_LEFT = "22%";
const IMAGE_WIDTH = "80%";
const IMAGE_OVERHANG = "12%";

const tones: Record<ServiceTone, { surface: string; hover: string; label: string }> = {
  light: { surface: "bg-tile-light", hover: "group-hover:bg-[#9eb0c9]", label: "text-hero" },
  dark: { surface: "bg-tile-dark", hover: "group-hover:bg-[#465e82]", label: "text-white" },
};

type ServiceCardProps = {
  href: string;
  title: string;
  tone: ServiceTone;
  /** Fläche wird beim Hover orange statt dunkler (Farbe «sun», wie der Kontakt-Button). */
  orangeHover?: boolean;
  /** Ohne Bild bleibt die Fläche frei (z. B. «Und vieles Weiteres!»). */
  image?: ImageAsset;
  /** Kurze Notiz oben in der Fläche (nur ohne Bild). */
  note?: string;
  teaser: string;
  linkLabel: string;
  sizes?: string;
};

export function ServiceCard({
  href,
  title,
  tone,
  orangeHover = false,
  image,
  note,
  teaser,
  linkLabel,
  sizes = "(min-width: 1024px) 34vw, (min-width: 640px) 40vw, 80vw",
}: ServiceCardProps) {
  const colors = tones[tone];
  const surface = `${colors.surface} ${orangeHover ? "group-hover:bg-sun" : colors.hover}`;

  return (
    <Link href={href} className="group block">
      <div className="relative" style={{ paddingTop: IMAGE_OVERHANG }}>
        <div
          className={`relative aspect-[4/3] lg:aspect-[16/9] motion-safe:transition-colors motion-safe:duration-500 ${surface}`}
        >
          {note && (
            <p className="type-body absolute top-16 right-16 left-16 max-w-[24ch] font-medium text-white lg:top-[calc(var(--spacing)*24)] lg:left-[calc(var(--spacing)*24)]">
              {note}
            </p>
          )}
          <h3
            className={`type-tile absolute right-16 bottom-16 left-16 max-w-[20ch] lg:right-[calc(var(--spacing)*24)] lg:bottom-[calc(var(--spacing)*22)] lg:left-[calc(var(--spacing)*24)] ${colors.label}`}
          >
            {title}
          </h3>
        </div>

        {image && (
          /* Hover: Das Bild hebt sich leicht nach oben rechts, das Foto zoomt minim. */
          <div
            className="absolute top-0 aspect-[3/2] overflow-hidden motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out group-hover:-translate-y-8 group-hover:translate-x-6"
            style={{ left: IMAGE_LEFT, width: IMAGE_WIDTH }}
          >
            <SiteImage
              image={image}
              sizes={sizes}
              imageClassName="motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:scale-[1.06]"
            />
          </div>
        )}
      </div>

      <p className="type-body title-space max-w-[44ch] text-text">{teaser}</p>
      <span className="type-link mt-12 inline-flex items-center gap-12 text-ink underline decoration-1 underline-offset-6 group-hover:decoration-2">
        {linkLabel}
        <Arrow className="w-30 shrink-0 text-hero motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-4" />
      </span>
    </Link>
  );
}
