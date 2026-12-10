import { moreServicesTile, serviceHref, services, servicesSection } from "@/content/services";
import { ServiceCard } from "./ServiceCard";
import { Reveal } from "./ui/Reveal";

export function Services() {
  return (
    <section
      id="dienstleistungen"
      aria-labelledby="dienstleistungen-title"
      className="pt-[calc(var(--space-section)*0.6)] pb-[var(--space-section)]"
    >
      <div className="page-container">
        <Reveal className="max-w-[640px]">
          <h2 id="dienstleistungen-title" className="type-h2">
            {servicesSection.title}
          </h2>
          <p className="type-lead title-space">{servicesSection.intro}</p>
        </Reveal>

        <ul className="grid-gap block-space grid gap-y-[var(--space-block)] sm:grid-cols-2 lg:gap-x-[calc(var(--spacing)*40)]">
          {services.map((service, index) => (
            <li key={service.slug} id={service.slug}>
              <Reveal delay={(index % 2) * 0.12}>
                <ServiceCard
                  href={serviceHref(service.slug)}
                  title={service.title}
                  tone={service.tone}
                  image={service.image}
                  teaser={service.teaser}
                  linkLabel="Mehr erfahren"
                />
              </Reveal>
            </li>
          ))}
          <li id={moreServicesTile.id}>
            <Reveal delay={0.12}>
              <ServiceCard
                href={moreServicesTile.href}
                title={moreServicesTile.title}
                tone={moreServicesTile.tone}
                orangeHover={moreServicesTile.orangeHover}
                note={moreServicesTile.note}
                teaser={moreServicesTile.teaser}
                linkLabel={moreServicesTile.linkLabel}
              />
            </Reveal>
          </li>
        </ul>
      </div>
    </section>
  );
}
