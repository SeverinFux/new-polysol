import { getImageProps } from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { hero } from "@/content/landing";
import { serviceHref, services } from "@/content/services";
import { HandDrawnArrow } from "./ui/HandDrawnArrow";
import { HeroAccent } from "./HeroAccent";
import { HeroLine } from "./HeroLine";

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

/** Hintergrund als <picture>: Hochformat auf dem Handy, Querformat ab 768 px (lädt nur eines). */
function HeroBackground() {
  // Nicht `preload`/`eager`: sonst lädt der Browser beide Fassungen (siehe Next-Doku «Art direction»).
  const common = { alt: hero.background.alt, fill: true, fetchPriority: "high", sizes: "100vw" } as const;
  const { props: desktop } = getImageProps({ ...common, src: hero.background.src });
  const { props: mobile } = getImageProps({ ...common, src: hero.backgroundMobile.src });
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes={desktop.sizes} />
      <img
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

/** Der Titel mit dem Wort «hero.accent», das orange wird. */
function AccentedTitle() {
  const [before, after] = hero.title.split(hero.accent);
  if (after === undefined) return hero.title;
  return (
    <>
      {before}
      <HeroAccent>{hero.accent}</HeroAccent>
      {after}
    </>
  );
}

export function Hero() {
  return (
    <section id="start" aria-labelledby="hero-title" className="on-dark relative overflow-hidden">
      {/*
        Das Bild startet leicht eingerückt und zieht beim Laden bis an den linken und
        rechten Rand auf (siehe .hero-reveal in globals.css), dabei zoomt es minim.
      */}
      <div aria-hidden className="hero-reveal absolute inset-0 overflow-hidden bg-hero">
        <div className="hero-zoom absolute inset-0">
          <HeroBackground />
        </div>
        {/*
          Kräftiges, einheitliches Blau: Der Berg soll nicht ablenken und erst auf den zweiten Blick
          auffallen. Die erste Fläche färbt das Bild fast ganz ins PolySol-Blau, die zweite legt eine
          dichte blaue Fläche darüber (ab Tablet hinter dem Text etwas dichter).
        */}
        <div className="absolute inset-0 bg-hero opacity-100 mix-blend-color" />
        <div className="absolute inset-0 bg-hero/80 md:bg-transparent md:bg-linear-to-r md:from-hero/88 md:via-hero/80 md:to-hero/72" />
        {/* Über dem eingefärbten Bild, aber noch im Ausschnitt, der beim Laden aufzieht. */}
        <HeroLine />
      </div>

      <div className="page-container relative py-96 md:py-[128px] lg:py-[calc(var(--spacing)*160)]">
        <h1
          id="hero-title"
          className="type-display fade-up max-w-[18ch] text-white"
          style={delay(0.5)}
        >
          <AccentedTitle />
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
                  className="text-white underline decoration-white/30 decoration-1 underline-offset-[0.3em] hover:decoration-white motion-safe:transition-colors motion-safe:duration-300"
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
                className="group inline-flex items-center gap-8 text-white/65 hover:text-white motion-safe:transition-colors motion-safe:duration-300"
              >
                {hero.more}
                <HandDrawnArrow className="w-22 shrink-0 motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-4 lg:w-[max(20px,calc(var(--spacing)*24))]" />
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  );
}
