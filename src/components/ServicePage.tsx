import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { hero } from "@/content/landing";
import {
  processSteps,
  serviceHref,
  services,
  type ServiceDetail,
} from "@/content/services";
import { ServiceCard } from "./ServiceCard";
import { Arrow } from "./ui/Arrow";
import { orangeSteps } from "./ui/orange";
import { Reveal } from "./ui/Reveal";
import { SiteImage } from "./ui/SiteImage";

/*
 * Unterseite einer Dienstleistung.
 * Übernimmt Elemente der Startseite (Foto mit versetzter Farbfläche, Pfeile,
 * Kacheln, Hero-Foto), ordnet sie aber anders an:
 *   1. Kopf: Titel links, Foto rechts bis an den Rand, darüber eine Leiste mit Sprunglinks
 *   2. Getöntes Band: Einleitung und Leistungen
 *   3. Blaues Band: Vorgehen in vier Schritten
 *   4. Die beiden anderen Dienstleistungen
 */
const surfaces = { light: "bg-tile-light", dark: "bg-tile-dark" } as const;
const tint = "bg-[#f1f4f8]";

/** Farben der Schrittmarken: von Schritt 1 bis 4 je eine Stufe dunkler. */
const stepColors = orangeSteps;
const lastColor = stepColors[stepColors.length - 1];
/** Aufzählungsquadrate in «Was dazugehört»: alle in derselben Stufe wie Schritt 3. */
const offeringColor = stepColors[2];

/**
 * Schrittmarke über einem Schritt (reine Dekoration): oranges Quadrat, daran eine feine weisse Linie
 * bis zum nächsten Schritt. Beim letzten Schritt endet die Linie in zwei kleineren Quadraten.
 * Desktop: waagrecht über dem Titel. Handy: senkrecht links; das Quadrat sitzt dort im Titel.
 */
function StepMarker({ index, isLast }: { index: number; isLast: boolean }) {
  const ending = (
    <>
      <span className="size-6 shrink-0 max-lg:mt-5 lg:ml-5" style={{ backgroundColor: lastColor }} />
      <span className="size-4 shrink-0 max-lg:mt-5 lg:ml-5" style={{ backgroundColor: lastColor }} />
    </>
  );

  return (
    <>
      {/* Desktop: Quadrat + Linie über die Lücke bis zum nächsten Quadrat */}
      <div aria-hidden className="mb-16 hidden h-10 items-center lg:flex">
        <span className="size-10 shrink-0" style={{ backgroundColor: stepColors[index] }} />
        <span
          className={`h-px flex-1 bg-white/35 ${isLast ? "" : "-mr-[calc(var(--spacing)*56)]"}`}
        />
        {isLast && ending}
      </div>

      {/* Handy: senkrechte Linie links, von der Titelmitte bis zum nächsten Titel. Bezug ist der
          Reveal-Block (relative, beginnt beim Text) – darum -left-28 bis zur Quadrat-Spalte. */}
      <div
        aria-hidden
        className={`absolute top-[calc(var(--fs-h3)*0.625)] -left-28 flex w-10 flex-col items-center lg:hidden ${
          isLast ? "bottom-0" : "-bottom-32"
        }`}
      >
        <span className="w-px flex-1 bg-white/35" />
        {isLast && ending}
      </div>
    </>
  );
}

export function ServicePage({ service }: { service: ServiceDetail }) {
  const others = services.filter((other) => other.slug !== service.slug);

  return (
    <main>
      {/* 1 – Kopf */}
      <section aria-labelledby="service-title" className="relative overflow-hidden">
        {/* Foto rechts, läuft bis an den Bildschirmrand (Desktop) */}
        <div className="absolute inset-y-0 right-0 hidden w-[42%] lg:block">
          <div
            aria-hidden
            className={`absolute bottom-[calc(var(--spacing)*96)] -left-[calc(var(--spacing)*56)] h-[46%] w-[calc(var(--spacing)*220)] ${surfaces[service.tone]}`}
          />
          <div className="absolute inset-0">
            <SiteImage image={service.image} sizes="42vw" priority />
          </div>
        </div>

        <div className="page-container relative pt-40 pb-56 md:pt-56 md:pb-72 lg:pt-[calc(var(--spacing)*72)] lg:pb-[calc(var(--spacing)*128)]">
          <nav aria-label="Brotkrümel" className="type-small fade-up text-muted" style={{ "--delay": "0.3s" } as CSSProperties}>
            <Link href="/" className="hover:text-ink hover:underline">
              Startseite
            </Link>
            <span aria-hidden className="mx-8">/</span>
            <Link href="/#dienstleistungen" className="hover:text-ink hover:underline">
              Dienstleistungen
            </Link>
          </nav>
          <h1
            id="service-title"
            className="type-page fade-up mt-20 max-md:text-[clamp(24px,7.4vw,34px)] lg:mt-[calc(var(--spacing)*28)] lg:max-w-[calc(var(--spacing)*640)]"
            style={{ "--delay": "0.4s" } as CSSProperties}
          >
            {service.title}
          </h1>
          <p
            className="type-intro fade-up title-space max-w-[30ch] text-text lg:mt-[calc(var(--spacing)*24)] lg:max-w-[calc(var(--spacing)*560)]"
            style={{ "--delay": "0.55s" } as CSSProperties}
          >
            {service.lead}
          </p>
        </div>

        {/* Foto auf Mobile/Tablet unter dem Text */}
        <div className="relative mx-[var(--page-pad)] aspect-[3/2] lg:hidden">
          <div aria-hidden className={`absolute -bottom-12 -left-12 h-[60%] w-[40%] ${surfaces[service.tone]}`} />
          <div className="absolute inset-0">
            <SiteImage image={service.image} sizes="100vw" />
          </div>
        </div>
      </section>

      {/* Leiste mit Sprunglinks – liegt halb über dem Foto, halb über dem getönten Band */}
      <div className="relative z-10 mt-32 bg-[linear-gradient(180deg,transparent_50%,#f1f4f8_50%)] lg:-mt-[calc(var(--spacing)*34)]">
        <div className="page-container">
          <nav
            aria-label="Auf dieser Seite"
            className="flex items-stretch border border-line bg-white shadow-[0_14px_34px_-20px_rgba(5,7,39,0.28)]"
          >
            {[
              { label: "Leistungen", href: "#leistungen" },
              { label: "Vorgehen", href: "#vorgehen" },
              { label: "Kontakt", href: "#kontakt" },
            ].map((anchor, index) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className={`group flex flex-1 items-center justify-center gap-10 px-10 type-link py-16 text-ink hover:bg-mist sm:flex-none sm:justify-start md:px-24 lg:px-[calc(var(--spacing)*28)] lg:py-[calc(var(--spacing)*20)] ${
                  index > 0 ? "border-l border-line" : ""
                }`}
              >
                <Arrow className="hidden w-20 rotate-90 text-hero sm:block motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-y-2" />
                {anchor.label}
              </a>
            ))}
            <Link
              href="/#dienstleistungen"
              className="ml-auto hidden shrink-0 items-center type-small px-24 font-medium text-muted hover:text-ink hover:underline sm:flex lg:px-[calc(var(--spacing)*28)]"
            >
              Alle Dienstleistungen
            </Link>
          </nav>
        </div>
      </div>

      {/* 2 – Einleitung und Leistungen */}
      <section id="leistungen" aria-labelledby="leistungen-title" className={`${tint} scroll-mt-24 pb-[var(--space-section)]`}>
        <div className="page-container pt-48 lg:pt-[calc(var(--spacing)*72)]">
          <Reveal>
            <p className="type-intro max-w-[62ch] text-ink">{service.intro}</p>
          </Reveal>

          <div className="grid-gap mt-[var(--space-section)] grid lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <h2 id="leistungen-title" className="type-h2">
                Was dazugehört
              </h2>
            </Reveal>
            <ul className="mt-12 grid gap-x-[calc(var(--spacing)*48)] gap-y-32 sm:grid-cols-2 lg:col-span-8 lg:mt-0 lg:gap-y-[calc(var(--spacing)*44)]">
              {service.offerings.map((offering, index) => (
                <li key={offering.title}>
                  <Reveal delay={(index % 2) * 0.1}>
                    <h3 className="type-h3 flex items-baseline gap-12">
                      <span
                        aria-hidden
                        className="size-10 shrink-0 translate-y-[-2px]"
                        style={{ backgroundColor: offeringColor }}
                      />
                      {offering.title}
                    </h3>
                    {/* Einzug = Quadrat (10) + Abstand (12), damit der Text unter dem Titel steht. */}
                    <p className="type-body title-space pl-22">{offering.text}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3 – Vorgehen auf dem Hero-Foto */}
      <section
        id="vorgehen"
        aria-labelledby="vorgehen-title"
        className="on-dark relative scroll-mt-24 overflow-hidden bg-hero"
      >
        {/*
          Unterer Teil des Bergbilds (Fels und Wald, nicht ganz unten), im selben ruhigen Blau wie auf der Startseite –
          nur minim heller: Das Bild bleibt im Hintergrund, die weisse Schrift gut lesbar.
        */}
        <div aria-hidden className="absolute inset-0">
          <Image
            src={hero.background.src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: "70% 78%" }}
          />
          <div className="absolute inset-0 bg-hero mix-blend-color" />
          <div className="absolute inset-0 bg-hero/75" />
        </div>
        <div className="page-container relative py-[var(--space-section)]">
          <Reveal className="max-w-[640px]">
            <h2 id="vorgehen-title" className="type-h2 text-white">
              So arbeiten wir
            </h2>
            <p className="type-lead title-space text-white/80">
              Vier Schritte, feste Ansprechpartner – vom ersten Gespräch bis lange nach dem Projekt.
            </p>
          </Reveal>

          <ol className="block-space grid gap-32 lg:grid-cols-4 lg:gap-[calc(var(--spacing)*56)]">
            {processSteps.map((step, index) => (
              <li key={step.title} className="relative max-lg:pl-28">
                {/* relative: fester Bezug für die Handy-Linie – auch während der Einblend-Animation
                    (transform macht den Block sonst nur zeitweise zum Bezug, die Linie springt). */}
                <Reveal delay={index * 0.12} className="relative">
                  <StepMarker index={index} isLast={index === processSteps.length - 1} />
                  <h3 className="type-h3 relative text-white">
                    {/* Handy: Quadrat links auf Höhe des Titels */}
                    <span
                      aria-hidden
                      className="absolute top-1/2 -left-28 size-10 -translate-y-1/2 lg:hidden"
                      style={{ backgroundColor: stepColors[index] }}
                    />
                    {step.title}
                  </h3>
                  <p className="type-body title-space text-white/80">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4 – Die anderen Dienstleistungen */}
      <section aria-labelledby="weitere-title" className="pt-[var(--space-section)] pb-[var(--space-section)]">
        <div className="page-container">
          <Reveal>
            <h2 id="weitere-title" className="type-h2">
              Weitere Dienstleistungen
            </h2>
          </Reveal>
          <ul className="grid-gap block-space grid gap-y-[var(--space-block)] sm:grid-cols-2 lg:gap-x-[calc(var(--spacing)*40)]">
            {others.map((other, index) => (
              <li key={other.slug}>
                <Reveal delay={index * 0.12}>
                  <ServiceCard
                    href={serviceHref(other.slug)}
                    title={other.title}
                    tone={other.tone}
                    image={other.image}
                    teaser={other.teaser}
                    linkLabel="Mehr erfahren"
                  />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
