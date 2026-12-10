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

// Beim Hover wird jede Kachel orange (Farbe «sun», wie der Kontakt-Button), der Titel weiss.
const tones: Record<ServiceTone, { surface: string; label: string }> = {
  light: { surface: "bg-tile-light", label: "text-hero group-hover:text-white motion-safe:transition-colors motion-safe:duration-500" },
  dark: { surface: "bg-tile-dark", label: "text-white" },
};

/** Hover-Verläufe über dem Orange (dunkleres Orange, nicht Schwarz). */
const hoverGradient = "bg-[linear-gradient(135deg,transparent_45%,rgb(150_50_0/0.28)_100%)]";
const hoverGradientWithImage =
  "bg-[radial-gradient(ellipse_at_top_right,rgb(120_40_0/0.55)_0%,transparent_60%),linear-gradient(135deg,transparent_35%,rgb(140_45_0/0.45)_100%)]";

type ServiceCardProps = {
  href: string;
  title: string;
  tone: ServiceTone;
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
  image,
  note,
  teaser,
  linkLabel,
  sizes = "(min-width: 1024px) 34vw, (min-width: 640px) 40vw, 80vw",
}: ServiceCardProps) {
  const colors = tones[tone];
  const surface = `${colors.surface} group-hover:bg-sun`;

  return (
    <Link href={href} className="group block">
      <div className="relative" style={{ paddingTop: IMAGE_OVERHANG }}>
        <div
          className={`relative aspect-[4/3] lg:aspect-[16/9] motion-safe:transition-colors motion-safe:duration-500 ${surface}`}
        >
          {/* Verlauf über dem Orange beim Hover, blendet zusammen mit der Hover-Farbe ein:
              - ohne Bild: leise, fast einfarbig, nach unten rechts etwas dunkler
              - mit Bild: kräftiger, zusätzlich oben rechts deutlich dunkler (unter dem Bild),
                damit das Foto wie abgehoben wirkt – nur Verlauf, kein Schatten */}
          <div
            aria-hidden
            className={`absolute inset-0 opacity-0 group-hover:opacity-100 motion-safe:transition-opacity motion-safe:duration-500 ${
              image ? hoverGradientWithImage : hoverGradient
            }`}
          />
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
