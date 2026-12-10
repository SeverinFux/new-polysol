"use client";

import { useEffect, useRef, type ComponentProps } from "react";
import { markHeroImageReady } from "./heroReady";

/** Spätestens nach dieser Zeit starten die Animationen trotzdem (sehr langsames Netz). */
const FALLBACK_MS = 5000;

/** Das <img> des Hero-Hintergrunds: meldet, sobald das Foto geladen ist (auch aus dem Cache). */
export function HeroImage({ alt, ...props }: ComponentProps<"img">) {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Schon vor dem Hydrieren geladen (Cache): onLoad kam zu früh, darum hier nachprüfen.
    if (ref.current?.complete) markHeroImageReady();
    const timer = window.setTimeout(markHeroImageReady, FALLBACK_MS);
    return () => window.clearTimeout(timer);
  }, []);

  // Bereits über getImageProps optimiert (Art-Direction mit <picture>), darum kein next/image.
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} alt={alt} {...props} onLoad={markHeroImageReady} onError={markHeroImageReady} />;
}
