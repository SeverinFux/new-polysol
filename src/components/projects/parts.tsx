import type { ImageAsset } from "@/content/landing";
import { ImageReveal } from "../ui/ImageReveal";
import { SiteImage } from "../ui/SiteImage";

/* Gemeinsame Bausteine der Projektseiten (Übersicht /referenzen und Unterseiten). */

/**
 * Bildfläche. Ohne Bild (`null`) erscheint eine ruhige Fläche «Bild folgt».
 * `reveal`: Auftritt beim Laden wie das Startseiten-Bild (nur für das Bild im Seitenkopf).
 */
export function ProjectMedia({
  image,
  sizes,
  className = "",
  reveal = false,
}: {
  image: ImageAsset | null;
  sizes: string;
  className?: string;
  reveal?: boolean;
}) {
  const content = image ? (
    <SiteImage image={image} sizes={sizes} />
  ) : (
    // TODO(Asset): Platzhalter – Bild in src/content/projects.ts eintragen.
    <span aria-hidden className="type-small absolute inset-0 flex items-center justify-center text-muted/70">
      Bild folgt
    </span>
  );

  if (reveal) {
    return (
      <ImageReveal className={`relative overflow-hidden bg-[#dde4ee] ${className}`}>
        {content}
      </ImageReveal>
    );
  }
  return <div className={`relative overflow-hidden bg-[#dde4ee] ${className}`}>{content}</div>;
}

const statementTones = {
  dark: "bg-tile-dark text-white",
  light: "bg-tile-light text-ink",
} as const;

/** Dezente Farbfläche mit der zentralen Aussage eines Projekts. */
export function ProjectStatement({ text, tone = "dark" }: { text: string; tone?: "light" | "dark" }) {
  return (
    <p
      className={`type-intro flex h-full min-h-[140px] items-end p-24 lg:min-h-[calc(var(--spacing)*150)] lg:p-[calc(var(--spacing)*28)] ${statementTones[tone]}`}
    >
      {text}
    </p>
  );
}
