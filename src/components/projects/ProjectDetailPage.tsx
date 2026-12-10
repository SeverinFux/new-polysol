import Image from "next/image";
import Link from "next/link";
import {
  projectSalesCta,
  referencesPage,
  type DetailBlock,
  type Project,
  type ProjectDetail,
} from "@/content/projects";
import { Arrow } from "../ui/Arrow";
import { orangeSteps } from "../ui/orange";
import { buttonClasses } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { ProjectMedia, ProjectStatement } from "./parts";

/*
 * Unterseite eines Projekts (/referenzen/<id>)
 * --------------------------------------------
 * Bewusst grosszügiger als die kompakte Übersicht:
 *   1. Kopf: Brotkrümel, Titel, Unterzeile und Kurzbeschreibung, darunter ein grosses Bild mit
 *      versetzter Farbfläche (wie auf den Dienstleistungsseiten).
 * Auftritt: Der Kopftext ist sofort da (kein Ladeeffekt). Nur das grosse Kopfbild erscheint wie das
 * Startseiten-Bild (ImageReveal: aufziehen und minim zoomen). Alles darunter – Texte und Bilder –
 * blendet beim Scrollen ein wie die Inhalte der Startseite (Reveal).
 *   2. Inhaltsblöcke aus src/content/projects.ts (`detail.blocks`) – Text, Listen, Aussage, Bilder.
 *   3. Verkaufsfläche «Auch interessant für Ihr Unternehmen?» mit Preisanfrage.
 * Die Preisanfrage führt zum Kontaktbereich in der Fusszeile; dort ist das Projekt bereits als
 * Bezug in der E-Mail eingetragen (siehe ContactDirect).
 */

const tint = "bg-[#f1f4f8]";
/** Abstand eines Inhaltsblocks – bewusst knapper als zwischen den Sektionen der Startseite. */
const sectionSpace = "py-40 md:py-48 lg:py-[calc(var(--spacing)*64)]";

export function ProjectDetailPage({ project, detail }: { project: Project; detail: ProjectDetail }) {
  const blocks = detail.blocks;

  return (
    <main>
      {/* 1 – Kopf */}
      <section aria-labelledby="project-title" className="page-container pt-32 md:pt-40 lg:pt-[calc(var(--spacing)*48)]">
        <nav aria-label="Brotkrümel" className="type-small text-muted">
          <Link href="/" className="hover:text-ink hover:underline">
            Startseite
          </Link>
          <span aria-hidden className="mx-8">/</span>
          <Link href="/referenzen" className="hover:text-ink hover:underline">
            {referencesPage.title}
          </Link>
        </nav>

        <div className="grid-gap mt-20 grid lg:mt-[calc(var(--spacing)*28)] lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Image
              src={project.logo.src}
              alt={project.logo.alt}
              width={project.logo.width}
              height={project.logo.height}
              className="mb-24 h-28 w-auto lg:mb-[calc(var(--spacing)*32)] lg:h-[calc(var(--spacing)*32)]"
            />
            <h1 id="project-title" className="type-page">
              {project.titel}
            </h1>
            {project.untertitel && (
              <p className="type-intro title-space max-w-[32ch] text-ink">
                {project.untertitel}
              </p>
            )}
          </div>
          <p className="type-lead max-w-[46ch] text-text lg:col-span-4 lg:col-start-9 lg:self-end">
            {detail.lead}
          </p>
        </div>

        {/* Grosses Bild mit versetzter Farbfläche */}
        {/* Die Farbfläche ragt rechts und unten deutlich hervor – wie auf den Dienstleistungsseiten. */}
        <div className="relative mt-32 mb-20 lg:mt-[calc(var(--spacing)*44)] lg:mb-[calc(var(--spacing)*40)]">
          <div
            aria-hidden
            className="absolute -right-20 -bottom-20 h-[60%] w-[40%] bg-tile-light lg:-right-[calc(var(--spacing)*40)] lg:-bottom-[calc(var(--spacing)*40)]"
          />
          <ProjectMedia
            image={detail.heroImage}
            sizes="100vw"
            reveal
            className="relative aspect-[16/10] lg:aspect-[21/9]"
          />
        </div>
        {detail.heroCaption && <Caption text={detail.heroCaption} className="mt-24 lg:mt-[calc(var(--spacing)*36)] lg:max-w-[calc(var(--spacing)*760)]" />}
      </section>

      {/* 2 – Inhaltsblöcke */}
      <div className="pt-8 lg:pt-[calc(var(--spacing)*16)]">
        {blocks.map((block, index) => (
          // Getönte Listen direkt hintereinander bilden ein gemeinsames Band (ohne doppelten Abstand).
          <DetailBlockView key={index} block={block} continued={block.kind === "list" && blocks[index - 1]?.kind === "list"} />
        ))}
      </div>

      {/* 3 – Verkaufsfläche */}
      <SalesCta projectName={project.titel} projectSlug={project.slug} />

    </main>
  );
}

/* ---------------------------------------------------------------- Blöcke */

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="type-label flex items-center gap-10 text-muted">
      <span aria-hidden className="h-2 w-20 bg-ember" />
      {children}
    </p>
  );
}

/** Bildbeschreibung: erzählt, was auf dem Bild zu sehen ist. */
function Caption({ text, className = "" }: { text: string; className?: string }) {
  return (
    <p className={`type-small max-w-[68ch] border-l-2 border-ember pl-14 text-muted ${className}`}>
      <span className="font-semibold text-ink">Im Bild: </span>
      {text}
    </p>
  );
}

function DetailBlockView({ block, continued }: { block: DetailBlock; continued: boolean }) {
  switch (block.kind) {
    case "text":
      return <TextBlock block={block} />;
    case "list":
      return <ListBlock block={block} continued={continued} />;
    case "statement":
      return <StatementBlock block={block} />;
    case "gallery":
      return <GalleryBlock block={block} />;
  }
}

function TextBlock({ block }: { block: Extract<DetailBlock, { kind: "text" }> }) {
  const hasImage = block.image !== undefined;
  const imageLeft = block.imageSide === "left";

  return (
    <section className={`page-container ${sectionSpace}`}>
      <div className="grid-gap grid lg:grid-cols-12 lg:items-center">
        <Reveal
          className={
            hasImage
              ? `lg:col-span-5 ${imageLeft ? "lg:order-2 lg:col-start-8" : "lg:pr-[calc(var(--spacing)*16)]"}`
              : "lg:col-span-4"
          }
        >
          {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
          <h2 className="type-h2 mt-12 max-w-[20ch] lg:mt-[calc(var(--spacing)*16)]">{block.title}</h2>
          {hasImage && <Paragraphs paragraphs={block.paragraphs} className="mt-20 lg:mt-[calc(var(--spacing)*28)]" />}
        </Reveal>

        {hasImage ? (
          <Reveal
            delay={0.1}
            className={`mt-16 lg:mt-0 ${imageLeft ? "lg:order-1 lg:col-span-7 lg:col-start-1" : "lg:col-span-7 lg:col-start-6"}`}
          >
            <figure>
              {/* 16:10 – zeigt Screenshots vollständig, damit die Bildbeschreibung zum Bild passt. */}
              <ProjectMedia image={block.image ?? null} sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-[16/10]" />
              {block.caption && (
                <figcaption className="mt-16 lg:mt-[calc(var(--spacing)*20)]">
                  <Caption text={block.caption} />
                </figcaption>
              )}
            </figure>
          </Reveal>
        ) : (
          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6 lg:self-end">
            <Paragraphs paragraphs={block.paragraphs} className="mt-8 lg:mt-0" lead />
          </Reveal>
        )}
      </div>
    </section>
  );
}

function Paragraphs({ paragraphs, className = "", lead = false }: { paragraphs: string[]; className?: string; lead?: boolean }) {
  return (
    <div className={`max-w-[60ch] space-y-16 ${className}`}>
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className={lead ? "type-lead text-text" : "type-body"}>
          {paragraph}
        </p>
      ))}
    </div>
  );
}

function ListBlock({ block, continued }: { block: Extract<DetailBlock, { kind: "list" }>; continued: boolean }) {
  return (
    <section className={`${tint} ${sectionSpace} ${continued ? "pt-0!" : ""}`}>
      {continued && <div aria-hidden className="page-container mb-40 md:mb-48 lg:mb-[calc(var(--spacing)*64)]"><div className="border-t border-line" /></div>}
      <div className="page-container grid-gap grid lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
          <h2 className="type-h2 mt-12 max-w-[16ch] lg:mt-[calc(var(--spacing)*16)]">{block.title}</h2>
          {block.intro && <p className="type-body title-space max-w-[36ch]">{block.intro}</p>}
        </Reveal>
        <ul className="mt-16 grid gap-x-[calc(var(--spacing)*48)] gap-y-32 sm:grid-cols-2 lg:col-span-7 lg:col-start-6 lg:mt-0 lg:gap-y-[calc(var(--spacing)*32)]">
          {block.items.map((item, index) => (
            <li key={item.title}>
              <Reveal delay={(index % 2) * 0.1}>
                <h3 className="type-h3 flex items-baseline gap-12">
                  {/* Gleiche Aufzählungsquadrate wie «Was dazugehört» auf den Dienstleistungs-Seiten. */}
                  <span aria-hidden className="size-10 shrink-0 translate-y-[-2px]" style={{ backgroundColor: orangeSteps[2] }} />
                  {item.title}
                </h3>
                {/* Einzug = Quadrat (10) + Abstand (12), damit der Text unter dem Titel steht. */}
                <p className="type-body title-space pl-22">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function StatementBlock({ block }: { block: Extract<DetailBlock, { kind: "statement" }> }) {
  const hasImage = block.image !== undefined;
  return (
    <section className={`page-container ${sectionSpace}`}>
      <Reveal className={`grid gap-10 md:gap-12 lg:gap-[calc(var(--spacing)*14)] ${hasImage ? "lg:grid-cols-12" : ""}`}>
        {hasImage && (
          <ProjectMedia
            image={block.image ?? null}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:h-full lg:min-h-[calc(var(--spacing)*320)]"
          />
        )}
        <div className={hasImage ? "lg:col-span-5" : "lg:max-w-[calc(var(--spacing)*760)]"}>
          <ProjectStatement text={block.text} tone={block.tone} />
        </div>
      </Reveal>
    </section>
  );
}

/* Redaktionelles Bildraster: ein grosses Bild, daneben zwei gestapelte – weitere paarweise. */
function GalleryBlock({ block }: { block: Extract<DetailBlock, { kind: "gallery" }> }) {
  const [first, ...rest] = block.images;
  const side = rest.slice(0, 2);
  const more = rest.slice(2);
  if (block.images.length === 0) return null;

  return (
    <section className={`page-container ${sectionSpace}`}>
      {(block.eyebrow || block.title) && (
        <Reveal className="mb-20 lg:mb-[calc(var(--spacing)*28)]">
          {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
          {block.title && <h2 className="type-h2 mt-12 lg:mt-[calc(var(--spacing)*16)]">{block.title}</h2>}
        </Reveal>
      )}
      <Reveal className="grid grid-cols-2 gap-10 md:gap-12 lg:grid-cols-12 lg:gap-[calc(var(--spacing)*14)]">
        <ProjectMedia
          image={first}
          sizes="(min-width: 1024px) 58vw, 100vw"
          className={`col-span-2 aspect-[4/3] ${side.length > 0 ? "lg:col-span-7 lg:row-span-2 lg:aspect-auto lg:h-full" : "lg:col-span-12 lg:aspect-[21/9]"}`}
        />
        {side.map((image, index) => (
          <ProjectMedia
            key={`side-${index}`}
            image={image}
            sizes="(min-width: 1024px) 40vw, 50vw"
            className={`aspect-[4/3] lg:col-span-5 ${side.length === 1 ? "col-span-2" : ""}`}
          />
        ))}
        {more.map((image, index) => (
          <ProjectMedia
            key={`more-${index}`}
            image={image}
            sizes="(min-width: 1024px) 50vw, 50vw"
            className="aspect-[4/3] lg:col-span-6"
          />
        ))}
      </Reveal>
    </section>
  );
}

/* ---------------------------------------------------------------- Verkauf */

function SalesCta({ projectName, projectSlug }: { projectName: string; projectSlug: string }) {
  return (
    <section aria-labelledby="sales-title" className="on-dark bg-hero">
      <div className="page-container grid-gap grid py-48 md:py-56 lg:py-[calc(var(--spacing)*80)] lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <p className="type-label flex items-center gap-10 text-white/70">
            <span aria-hidden className="h-2 w-20 bg-ember" />
            Lösungen wie {projectName}
          </p>
          <h2 id="sales-title" className="type-hero mt-16 text-white uppercase lg:mt-[calc(var(--spacing)*20)]">
            {projectSalesCta.title}
          </h2>
          <p className="type-lead title-space max-w-[46ch] text-white/85">{projectSalesCta.text}</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-24 lg:col-span-4 lg:col-start-9 lg:mt-0">
          <Link
            href="#kontakt"
            className={`group ${buttonClasses("md")} w-full bg-white! text-hero! hover:bg-sun! hover:text-white! sm:w-auto`}
          >
            {projectSalesCta.button}
            <span
              aria-hidden
              className="inline-block motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-2 group-hover:translate-y-2"
            >
              <Arrow className="w-[1.3em] rotate-45" />
            </span>
          </Link>
          {/* Zweiter, leiserer Weg: zurück zur Übersicht – direkt beim Projekt, von dem man kam. */}
          <p className="type-small mt-24 border-t border-white/20 pt-20 text-white/75 lg:mt-[calc(var(--spacing)*28)] lg:pt-[calc(var(--spacing)*24)]">
            Lieber zuerst weitere Beispiele ansehen?
            <br />
            <Link
              href={`/referenzen#${projectSlug}`}
              className="group mt-6 inline-flex items-center gap-8 font-medium text-white underline decoration-white/40 underline-offset-4 hover:text-sun hover:decoration-sun motion-safe:transition-colors motion-safe:duration-300"
            >
              <span aria-hidden className="motion-safe:transition-transform motion-safe:duration-300 group-hover:-translate-x-2">
                <Arrow className="w-[1.6em] rotate-180" />
              </span>
              Alle Referenzen &amp; Projekte entdecken
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
