"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type ReactNode } from "react";
import { mobileImage, projectHref, projectInquiry, standardBilder, type Project } from "@/content/projects";
import { Arrow } from "../ui/Arrow";
import { orangeSteps } from "../ui/orange";
import { ProjectMedia } from "./parts";

/*
 * Projektbühne
 * ------------
 * Desktop (ab 1024 px), 12er-Raster:
 *
 *        ───────────────────────────────────────────────── ┌───────┐
 *        01  Projekttitel                                  │ b 1:1 │  so hoch wie
 *        Kurztext, Beschreibung (2 Zeilen)  Mehr lesen →  │ Logo  │  Projekt 01
 *        ───────────────────────────────────────────────── └───────┘
 *   ◄──┌──────────────────┐   ───────────────────────────────────
 *      │ a, ragt links    │   02  Titel · Kurztext …    Mehr lesen →
 *      │ heraus           │   ───────────────────────────────────
 *      │                  │   03  Titel · Kurztext …    Mehr lesen →
 *      │                  │   ───────────────────────────────────
 *      └──────────────────┘   ███ Denken Sie ruhig gross. (CTA-Block) ███
 *                             ███ Text           [Projekt besprechen →] ███
 *
 * Bildplätze:
 * - b (quadratisch, rechts oben): ohne Hover ein Standardbild, beim Hover das Logo des Projekts.
 * - a (links, ragt heraus): ohne Hover ein Standardbild, beim Hover `bilder[0]` des Projekts.
 *   a ist genau so hoch wie die Projekte daneben – Bild und Text wirken wie ein Block.
 * Verlässt man die Bühne, kommen die Standardbilder zurück.
 *
 * Aktionen sind schlichte Textlinks wie im Hero der Startseite (wenig Blau). Die ganze Zeile ist
 * klickbar: Die Klickfläche von «Mehr lesen» zieht sich per ::after darüber.
 * Hover «Spotlight»: Die anderen Projekte treten zurück, über dem aktiven zieht sich die
 * Trennlinie in Blau von links nach rechts nach – passend zum Bildwechsel.
 *
 * Mobile/Tablet: eine Spalte, jedes Projekt mit seinem Bild darüber, ohne Hover.
 * Einblenden (data-fade, siehe FadeIn.tsx): 0 und 1 sind Seitenkopf und Projektnavigation.
 */

/** Überstand von Bild a über den linken Inhaltsrand. */
const overhang = "calc(var(--page-pad) * -1)";

/** Ebene der Standardbilder (kein Projekt aktiv). */
const STANDARD = "standard";
/** Wartezeit, bevor ein Hover zählt – wer nur über die Zeilen streicht, löst keinen Wechsel aus. */
const HOVER_INTENT_MS = 120;
/** Dauer der Überblendung – muss zu `.slot-fade-in` in globals.css passen. */
const FADE_MS = 900;

/**
 * Was die Bildplätze zeigen. Regel für den Bildwechsel:
 * - `current` liegt oben und blendet von 0 ein (CSS-Animation .slot-fade-in).
 * - `previous` bleibt darunter voll sichtbar, bis `current` deckt – nie ein Loch, nie ein harter Schnitt.
 * - Alle anderen Ebenen sind unsichtbar. `previous: null` = Bild steht ohne Animation.
 * Die Animation startet bei jedem neuen `current` frisch, darum blendet auch ein Zurückwechseln weich.
 */
type View = { current: string; previous: string | null; since: number };

/** Nächster Zustand. Wechsel mitten in einer Überblendung: Basis bleibt das Bild, das gerade überwiegt. */
function nextView(v: View, key: string): View {
  if (v.current === key) return v;
  const now = Date.now();
  const mostlyOld = v.previous !== null && now - v.since < FADE_MS / 2;
  if (!mostlyOld) return { current: key, previous: v.current, since: now };
  // Die laufende Überblendung ist noch unter der Hälfte – das alte Bild überwiegt.
  if (v.previous === key) return { current: key, previous: null, since: now }; // zurück: einfach abbrechen
  return { current: key, previous: v.previous, since: now };
}

export function ProjectStage({ projects }: { projects: Project[] }) {
  const [view, setView] = useState<View>({ current: STANDARD, previous: null, since: 0 });
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  /** Wechselt (mit kurzer Wartezeit) auf ein Projekt bzw. zurück auf die Standardbilder. */
  function show(key: string) {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setView((v) => nextView(v, key)), HOVER_INTENT_MS);
  }

  const [lead, ...rest] = projects;
  if (!lead) return null;

  // Bühne per Tastatur verlassen → zurück zu den Standardbildern.
  function handleBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) show(STANDARD);
  }

  /** Aktives Projekt (oder null) – steuert Bilder, Linienzug und Ausgrauen gemeinsam. */
  const active = view.current === STANDARD ? null : view.current;
  /* Rasterzeilen: 1 = erstes Projekt, 2 … = weitere Projekte, danach die Anfrage. */
  const inquiryRow = rest.length + 2;

  return (
    <section
      aria-label="Grosse Projekte"
      className="overflow-x-clip"
      onMouseLeave={() => show(STANDARD)}
      onBlur={handleBlur}
    >
      <div className="page-container grid grid-cols-[minmax(0,1fr)] lg:grid-cols-12 lg:gap-x-[var(--space-gap)]">
        <ol className="lg:contents">
          <ProjectRow
            project={lead}
            index={0}
            fade={3}
            active={active === lead.slug}
            dimmed={active !== null && active !== lead.slug}
            onActivate={() => show(lead.slug)}
            className="lg:col-span-9 lg:col-start-1 lg:row-start-1 lg:border-b"
          />
          {rest.map((project, i) => (
            <ProjectRow
              key={project.slug}
              project={project}
              index={i + 1}
              fade={5 + i}
              active={active === project.slug}
              dimmed={active !== null && active !== project.slug}
              onActivate={() => show(project.slug)}
              className={`lg:col-span-7 lg:col-start-6 lg:row-start-[var(--row)] ${
                i === 0 ? "lg:mt-[calc(var(--spacing)*48)]" : ""
              }`}
              style={{ "--row": i + 2 } as CSSProperties}
            />
          ))}
        </ol>

        {/* b – quadratisch, rechts oben: Standardbild bzw. Logo des aktiven Projekts. */}
        <Slot
          fade={2}
          // Quadrat, genau so hoch wie Projekt 01 – die Breite ergibt sich aus der Höhe.
          className="aspect-square lg:col-span-3 lg:col-start-10 lg:row-start-1 lg:w-auto lg:self-stretch lg:justify-self-end"
          view={view}
          layers={[
            { key: STANDARD, content: <SlotImage image={standardBilder[1]} sizes="(min-width: 1024px) 22vw, 1px" /> },
            ...projects.map((project) => ({ key: project.slug, content: <SlotLogo project={project} /> })),
          ]}
        />

        {/* a – links, tiefer gesetzt, ragt über den Inhaltsrand hinaus; so hoch wie die Zeilen daneben. */}
        <Slot
          fade={4}
          className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:row-end-[var(--row-end)] lg:mt-[calc(var(--spacing)*48)] lg:self-stretch"
          style={{ marginLeft: overhang, "--row-end": inquiryRow + 1 } as CSSProperties}
          view={view}
          layers={[
            { key: STANDARD, content: <SlotImage image={standardBilder[0]} sizes="(min-width: 1024px) 45vw, 1px" /> },
            ...projects.map((project) => ({
              key: project.slug,
              content: <SlotImage image={project.bilder[0] ?? null} sizes="(min-width: 1024px) 45vw, 1px" />,
            })),
          ]}
        />

        {/*
          Abschluss: CTA-Block in PolySol-Blau – grosse Aussage, kurzer Text, ein weisser Button.
          Hover/Fokus auf dem Block zeigt wieder die Standardbilder.
          Desktop: Der Block belegt zwei Rasterzeilen (oben die Aussage, unten Text + Button);
          Bild a endet nach der oberen – also etwa auf halber Höhe des Blocks.
          Mobile: ein normaler Block (lg:contents löst die Hülle erst auf dem Desktop auf).
        */}
        <div
          aria-hidden
          data-fade={5 + rest.length}
          onMouseEnter={() => show(STANDARD)}
          className="hidden bg-hero lg:block lg:col-span-7 lg:col-start-6 lg:row-start-[var(--row)] lg:row-end-[var(--row-end)]"
          style={{ "--row": inquiryRow, "--row-end": inquiryRow + 2 } as CSSProperties}
        />
        <div className="bg-hero px-24 py-32 text-white md:px-32 md:py-36 lg:contents">
          <div
            id="ihr-projekt"
            data-fade={5 + rest.length}
            onMouseEnter={() => show(STANDARD)}
            className="relative scroll-mt-[120px] lg:col-span-7 lg:col-start-6 lg:row-start-[var(--row)] lg:px-[calc(var(--spacing)*40)] lg:pt-[calc(var(--spacing)*36)]"
            style={{ "--row": inquiryRow } as CSSProperties}
          >
            <p className="type-h2 text-white lg:text-[calc(var(--spacing)*36)]">{projectInquiry.title}</p>
          </div>
          <div
            data-fade={6 + rest.length}
            onMouseEnter={() => show(STANDARD)}
            className="relative mt-8 flex flex-col gap-20 sm:flex-row sm:items-end sm:justify-between sm:gap-[calc(var(--space-gap)*1.5)] lg:col-span-7 lg:col-start-6 lg:row-start-[var(--row)] lg:mt-0 lg:px-[calc(var(--spacing)*40)] lg:pt-[calc(var(--spacing)*8)] lg:pb-[calc(var(--spacing)*36)]"
            style={{ "--row": inquiryRow + 1 } as CSSProperties}
          >
            <p className="type-body max-w-[46ch] text-white/80">{projectInquiry.text}</p>
            {/* Einzige gefüllte Aktion der Bühne: weiss auf Blau – klar als Aufforderung erkennbar. */}
            <Link
              href={projectInquiry.href}
              onFocus={() => show(STANDARD)}
              className="type-link group inline-flex h-48 shrink-0 items-center gap-12 bg-white px-24 font-medium whitespace-nowrap text-hero hover:bg-sun hover:text-white motion-safe:transition-colors motion-safe:duration-300 lg:h-[max(46px,calc(var(--spacing)*52))] lg:px-[calc(var(--spacing)*28)]"
            >
              {projectInquiry.button}
              {/* Schräg nach unten: der Kontaktbereich folgt weiter unten (wie «Individuelle Preisanfrage»). */}
              <span
                aria-hidden
                className="inline-block shrink-0 motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-2 group-hover:translate-y-2"
              >
                <Arrow className="w-[1.3em] rotate-45" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Textlink */

/** Schlichter Textlink mit feiner Unterstreichung und Pfeil – wie im Hero der Startseite. */
function ArrowLink({
  href,
  className = "",
  children,
  ...props
}: {
  href: string;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
  onFocus?: () => void;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex shrink-0 items-center gap-10 whitespace-nowrap text-ink underline decoration-ink/25 decoration-1 underline-offset-[0.3em] hover:text-sun hover:decoration-sun motion-safe:transition-colors motion-safe:duration-300 ${className}`}
      {...props}
    >
      {children}
      <Arrow className="w-22 shrink-0 text-hero group-hover:text-sun motion-safe:transition-[color,transform] motion-safe:duration-300 group-hover:translate-x-4 lg:w-[max(20px,calc(var(--spacing)*24))]" />
    </Link>
  );
}

/* ----------------------------------------------------------------- Zeile */

function ProjectRow({
  project,
  index,
  fade,
  active,
  dimmed,
  onActivate,
  className,
  style,
}: {
  project: Project;
  index: number;
  fade: number;
  active: boolean;
  /** Ein anderes Projekt ist aktiv – diese Zeile tritt zurück. */
  dimmed: boolean;
  onActivate: () => void;
  className: string;
  style?: CSSProperties;
}) {
  return (
    <li
      id={project.slug}
      data-fade={fade}
      onMouseEnter={onActivate}
      style={style}
      // Hover «Spotlight»: Die übrigen Projekte treten zurück (Deckkraft), über dem aktiven zieht
      // sich die Trennlinie in dunklerem Orange von links nach rechts nach. Titel blau, Pfeil nach rechts.
      className={`group/row relative scroll-mt-[120px] border-t border-ink py-28 md:py-32 lg:py-[calc(var(--spacing)*36)] ${className}`}
    >
      {/* Projektmarke: ein oranges Quadrat am Anfang der Trennlinie, je Projekt eine Stufe dunkler.
          Hover (Desktop): Das Quadrat fliesst an der Spitze des Linienzugs nach rechts, wird am Ende
          kleiner und gibt ein winziges Quadrat frei – Abschluss wie beim letzten Schritt von
          «So arbeiten wir» (6 px + 4 px, je 5 px Abstand). Beim Verlassen läuft alles rückwärts. */}
      <span
        aria-hidden
        className={`absolute top-[-0.5px] z-10 -translate-y-1/2 ${
          active
            ? "left-0 size-10 lg:left-[calc(100%-15px)] lg:size-6 motion-safe:[transition:left_700ms_cubic-bezier(0.22,1,0.36,1),width_250ms_ease-out_600ms,height_250ms_ease-out_600ms]"
            : "left-0 size-10 motion-safe:[transition:left_600ms_cubic-bezier(0.22,1,0.36,1)_250ms,width_200ms_ease-out_100ms,height_200ms_ease-out_100ms]"
        }`}
        style={{ backgroundColor: orangeSteps[index % orangeSteps.length] }}
      >
        {/* Winziges Quadrat: liegt in gleicher Farbe unsichtbar im grossen und gleitet am Ende heraus. */}
        <span
          className={`absolute top-1/2 size-4 -translate-y-1/2 ${
            active
              ? "left-[3px] lg:left-[calc(100%+5px)] motion-safe:[transition:left_300ms_cubic-bezier(0.22,1,0.36,1)_750ms]"
              : "left-[3px] motion-safe:[transition:left_200ms_ease-in]"
          }`}
          style={{ backgroundColor: "inherit" }}
        />
      </span>
      {/* Am Ende deckt ein weisses Stück die dunkle Linie zwischen den Abschlussquadraten ab. Es blendet
          schon ein, wenn das Quadrat ~95 % des Wegs hat (Easing: nach ~330 ms), damit nichts nachruckelt.
          Beim Verlassen wartet es, bis die Quadrate wieder vereint sind und losfahren (250 ms). */}
      <span
        aria-hidden
        className={`absolute -top-px right-0 hidden h-px w-[20px] bg-white lg:block ${
          active ? "opacity-100 motion-safe:transition-opacity motion-safe:duration-200 motion-safe:delay-300" : "opacity-0 motion-safe:transition-opacity motion-safe:duration-200 motion-safe:delay-250"
        }`}
      />
      {/* Linienzug: liegt auf der oberen Trennlinie und wächst von links bis kurz vor die
          Abschlussquadrate (nur Desktop mit Maus/Tastatur). */}
      <span
        aria-hidden
        className={`absolute -top-px right-[20px] left-0 hidden h-[2px] origin-left bg-[#E87511] motion-safe:transition-transform motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] lg:block ${
          active ? "scale-x-100 motion-safe:duration-700" : "scale-x-0 motion-safe:duration-600 motion-safe:delay-250"
        }`}
      />
      {/* Inhalt – tritt zurück, wenn ein anderes Projekt aktiv ist (eigenes Element: data-fade
          der Zeile setzt eine eigene Übergangszeit). */}
      <div className={`motion-safe:transition-opacity motion-safe:duration-500 ${dimmed ? "lg:opacity-55" : ""}`}>
        {/* Mobile/Tablet: Projektbild über der Zeile. */}
        <ProjectMedia
          image={mobileImage(project)}
          sizes="(min-width: 768px) 90vw, 100vw"
          className="mb-20 aspect-[16/10] md:aspect-[2/1] lg:hidden"
        />
        <div className="flex items-baseline gap-16 lg:gap-[calc(var(--spacing)*20)]">
          <span className="type-label tabular-nums text-muted">{String(index + 1).padStart(2, "0")}</span>
          <h3
            className={`type-h2 motion-safe:transition-colors motion-safe:duration-300 group-hover/row:text-hero lg:text-[calc(var(--spacing)*30)] ${
              active ? "text-hero" : ""
            }`}
          >
            {project.titel}
          </h3>
        </div>
        <div className="mt-10 flex flex-col gap-16 sm:flex-row sm:items-end sm:justify-between sm:gap-[calc(var(--space-gap)*1.5)] lg:mt-[calc(var(--spacing)*12)]">
          <div className="max-w-[60ch]">
            {/* Worum es geht – ein Satz, dann kurz die Beschreibung (Desktop: höchstens zwei Zeilen). */}
            <p className="type-body font-medium text-ink">{project.kurztext}</p>
            <p className="type-body mt-6 text-text line-clamp-3 lg:line-clamp-2">{project.beschreibung}</p>
          </div>
          <ArrowLink
            href={projectHref(project)}
            aria-label={`${project.titel}: mehr lesen`}
            onFocus={onActivate}
            // Klickfläche über die ganze Zeile.
            className="type-link after:absolute after:inset-0"
          >
            Mehr lesen
          </ArrowLink>
        </div>
      </div>
    </li>
  );
}

/* ------------------------------------------------------------ Bildplatz */

/** Bildplatz mit übereinanderliegenden Ebenen; die aktive blendet ein (nur Deckkraft). */
function Slot({
  layers,
  view,
  fade,
  className,
  style,
}: {
  layers: { key: string; content: ReactNode }[];
  view: View;
  fade: number;
  className: string;
  style?: CSSProperties;
}) {
  return (
    // Dekorativ: Die Inhalte stehen in den Zeilen.
    <div
      aria-hidden
      data-fade={fade}
      style={style}
      className={`relative hidden overflow-hidden bg-[#dde4ee] lg:block ${className}`}
    >
      {layers.map((layer) => {
        // Regel siehe `View`: neue Ebene oben (blendet ein), vorherige darunter, Rest unsichtbar.
        // Beim ersten Laden (noch kein Wechsel) steht das Standardbild ohne Animation.
        const state =
          layer.key === view.current
            ? view.previous === null
              ? "z-20"
              : "z-20 slot-fade-in"
            : layer.key === view.previous
              ? "z-10"
              : "opacity-0";
        return (
          <div key={layer.key} className={`absolute inset-0 ${state}`}>
            {layer.content}
          </div>
        );
      })}
    </div>
  );
}

function SlotImage({ image, sizes }: { image: { src: string; position?: string } | null | undefined; sizes: string }) {
  if (!image) {
    // TODO(Asset): Platzhalter – Bild in src/content/projects.ts eintragen.
    return (
      <span className="type-small absolute inset-0 flex items-center justify-center bg-[#dde4ee] text-muted/70">
        Bild folgt
      </span>
    );
  }
  return (
    <Image
      // Alle Ebenen sofort laden – sonst springt das Bild beim ersten Hover hart herein.
      loading="eager"
      src={image.src}
      alt=""
      fill
      sizes={sizes}
      className="object-cover"
      style={{ objectPosition: image.position }}
    />
  );
}

/** Logo des Projekts, ruhig auf heller Fläche. */
function SlotLogo({ project }: { project: Project }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-mist">
      {/* eslint-disable-next-line @next/next/no-img-element -- SVG-Logos in fester Grösse */}
      <img
        src={project.logo.src}
        alt=""
        width={project.logo.width}
        height={project.logo.height}
        className="h-auto w-[56%] max-w-none"
      />
    </div>
  );
}
