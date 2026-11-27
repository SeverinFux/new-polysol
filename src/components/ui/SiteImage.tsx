import Image from "next/image";
import type { ImageAsset } from "@/content/landing";

const PLACEHOLDER_SRC = "/images/platzhalter.svg";

type SiteImageProps = {
  /** `null` zeigt den neutralen Bildplatzhalter. */
  image: ImageAsset | null;
  /** Angabe für responsive Bildgrössen, siehe next/image `sizes`. */
  sizes: string;
  priority?: boolean;
  /** Zusätzliche Klassen für das Bild selbst (z. B. Hover-Zoom). */
  imageClassName?: string;
};

/**
 * Füllt den (relativ positionierten) Elterncontainer vollständig aus.
 * Die Proportionen bestimmt der Container, z. B. über `aspect-[954/519]`.
 */
export function SiteImage({ image, sizes, priority = false, imageClassName = "" }: SiteImageProps) {
  if (!image) {
    // TODO(Asset): Platzhalter – echtes Bild im Inhalt eintragen.
    return (
      <Image
        src={PLACEHOLDER_SRC}
        alt=""
        aria-hidden
        fill
        sizes={sizes}
        className={`object-fill ${imageClassName}`}
      />
    );
  }

  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${imageClassName}`}
      style={image.position ? { objectPosition: image.position } : undefined}
    />
  );
}
