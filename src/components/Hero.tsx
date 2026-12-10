import { getImageProps } from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { hero } from "@/content/landing";
import { serviceHref, services } from "@/content/services";
import { Arrow } from "./ui/Arrow";
import { AccentedText } from "./AccentWord";
import { HeroImage } from "./HeroImage";
import { HeroLine } from "./HeroLine";

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

/** Hintergrund als <picture>: Hochformat auf dem Handy, Querformat ab 768 px (lädt nur eines). */
function HeroBackground() {
  // Nicht `preload`/`eager`: sonst lädt der Browser beide Fassungen (siehe Next-Doku «Art direction»).
  const common = { alt: hero.background.alt, fill: true, fetchPriority: "high", sizes: "100vw", quality: 90 } as const;
  const { props: desktop } = getImageProps({ ...common, src: hero.background.src });
  const { props: mobile } = getImageProps({ ...common, src: hero.backgroundMobile.src });
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes={desktop.sizes} />
      <HeroImage
        {...mobile}
        alt={hero.background.alt}
        className="object-cover object-[var(--pos-mobile)] md:object-[var(--pos)]"
        style={
          {
            ...mobile.style,
            "--pos": hero.background.position,
            "--pos-mobile": hero.backgroundMobile.position,
          } as CSSProperties
        }
      />
    </picture>
  );
}

/**
 * Fläche für Foto und Linie: rechts verankert, ab Desktop höchstens 3 × so breit wie der Hero hoch.
 * Nur wenn das Foto dadurch die Breite nicht füllt, läuft es links weich ins Blau aus (.hero-photo-area
 * in globals.css) – sonst bleibt es unverändert.
 */
const photoArea = "hero-photo-area absolute inset-y-0 right-0 w-full lg:w-[min(100cqw,300cqh)]";

export function Hero() {
  return (
    <section id="start" aria-labelledby="hero-title" className="on-dark relative overflow-hidden">
      {/*
        Das Bild startet leicht eingerückt und zieht beim Laden bis an den linken und
        rechten Rand auf (siehe .hero-reveal in globals.css), dabei zoomt es minim.
      */}
      {/*
        [container-type:size]: Die Fotofläche rechnet mit der Hero-Höhe (cqh). Auf sehr breiten
        Bildschirmen wird das Foto höchstens 3 × so breit wie der Hero hoch ist (bis ~1800 px also
        volle Breite, wie bisher) – es zoomt nicht weiter auf, damit Gipfel, Licht und Wald sichtbar
        bleiben. Es sitzt dann rechts und läuft nach links unauffällig ins Blau aus.
      */}
      <div aria-hidden className="hero-reveal absolute inset-0 overflow-hidden bg-hero [container-type:size]">
        <div className={photoArea}>
        {/* Das Foto ist bereits farbkorrigiert (Abendlicht am Gipfel) und wird nicht weiter verändert. */}
        <div className="hero-zoom absolute inset-0">
          <HeroBackground />
        </div>
        </div>
        {/*
          Blaue Fläche über dem Foto: Handy oben lichter (Gipfel, Licht), nach unten dichter; ab Tablet
          hinter dem Text dicht (lesbar) und rechts beim Berg lichter, damit Fels und Licht sichtbar
          bleiben.
        */}
        <div className="absolute inset-0 bg-linear-to-b from-hero/55 via-hero/72 to-hero/85 md:bg-linear-to-r md:from-hero/88 md:via-hero/65 md:to-hero/20" />
        {/* Ab Tablet: unten rechts (Wald) etwas mehr Blau, damit das Grün nicht zu stark wirkt. */}
        <div className="absolute inset-0 hidden md:block md:bg-[radial-gradient(ellipse_75%_85%_at_100%_100%,color-mix(in_srgb,var(--color-hero)_60%,transparent),transparent_75%)]" />
        {/* Über dem eingefärbten Bild, aber noch im Ausschnitt, der beim Laden aufzieht – gleiche Fläche wie das Foto. */}
        <div className={photoArea}>
          <HeroLine />
        </div>
      </div>

      <div className="page-container relative py-96 md:py-[128px] lg:py-[calc(var(--spacing)*160)]">
        <h1
          id="hero-title"
          className="type-display fade-up max-w-[18ch] text-white"
          style={delay(0.5)}
        >
          <AccentedText text={hero.title} accent={hero.accent} trigger="hero" />
        </h1>

        <p
          className="type-intro fade-up mt-20 max-w-[40ch] font-light text-white/80 md:mt-24 lg:mt-[calc(var(--spacing)*28)]"
          style={delay(0.65)}
        >
          {hero.lead}
        </p>

        {/*
          Die Leistungen lesen sich als Fortsetzung des Textes: schlichte Textlinks mit feiner
          Unterstreichung, getrennt durch leise Punkte – keine Buttons.
        */}
        <nav aria-label="Leistungen" className="fade-up mt-32 md:mt-40 lg:mt-[calc(var(--spacing)*48)]" style={delay(0.8)}>
          <ul className="type-lead flex flex-wrap items-baseline gap-x-14 gap-y-10 lg:gap-x-[calc(var(--spacing)*18)]">
            {services.map((service) => (
              <li key={service.slug} className="flex items-baseline gap-x-14 lg:gap-x-[calc(var(--spacing)*18)]">
                <Link
                  href={serviceHref(service.slug)}
                  aria-label={service.title}
                  className="text-white underline decoration-white/30 decoration-1 underline-offset-[0.3em] hover:text-sun hover:decoration-sun motion-safe:transition-colors motion-safe:duration-300"
                >
                  {service.shortTitle}
                </Link>
                <span aria-hidden className="text-white/30">
                  ·
                </span>
              </li>
            ))}
            <li>
              <Link
                href={hero.moreHref}
                className="group inline-flex items-center gap-8 text-white/65 hover:text-sun motion-safe:transition-colors motion-safe:duration-300"
              >
                {hero.more}
                <Arrow className="w-22 shrink-0 motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-4 lg:w-[max(20px,calc(var(--spacing)*24))]" />
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  );
}
