import { projectInquiry } from "@/content/projects";
import { ArrowTextLink, ProjectGrid, type Slot } from "./parts";

/*
 * Projektanfrage am Seitenende – gebaut wie ein kleines Projekt, nur sind Logo- und Bildfläche
 * noch leer und gestrichelt umrandet: Hier ist bereits Platz für das nächste Projekt reserviert.
 * Kein Banner, kein Button – ein schlichter Textlink führt zum Kontaktformular in der Fusszeile.
 */

const frame =
  "flex h-full min-h-[140px] border border-dashed border-[#b9c3d2] lg:min-h-[calc(var(--spacing)*260)]";

export function inquirySlots(titleId = `${projectInquiry.id}-title`): Slot[] {
  return [
    {
      key: "text",
      area: "1 / 4 / 2 / 9",
      span: 2,
      kind: "text",
      order: 0,
      className: "self-center py-8 lg:px-[calc(var(--spacing)*32)]",
      content: (
        <>
          <h2 id={titleId} className="type-h3 max-w-[22ch]">
            {projectInquiry.title}
          </h2>
          <p className="type-body mt-12 max-w-[52ch] lg:mt-[calc(var(--spacing)*16)]">{projectInquiry.text}</p>
          <ArrowTextLink href={projectInquiry.link.href} className="mt-20 lg:mt-[calc(var(--spacing)*24)]">
            {projectInquiry.link.label}
          </ArrowTextLink>
        </>
      ),
    },
    {
      key: "logo",
      area: "1 / 1 / 2 / 4",
      span: 1,
      kind: "reserved",
      order: 1,
      content: (
        <div aria-hidden className={`${frame} items-center justify-center`}>
          <span className="type-small text-muted/70">{projectInquiry.logoPlaceholder}</span>
        </div>
      ),
    },
    {
      key: "image",
      area: "1 / 9 / 2 / 13",
      span: 1,
      kind: "reserved",
      order: 2,
      content: <div aria-hidden className={frame} />,
    },
  ];
}

export function ProjectInquiry() {
  const titleId = `${projectInquiry.id}-title`;
  return <ProjectGrid id={projectInquiry.id} titleId={titleId} slots={inquirySlots(titleId)} />;
}
