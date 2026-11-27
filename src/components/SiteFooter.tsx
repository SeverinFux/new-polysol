import Image from "next/image";
import Link from "next/link";
import { contact } from "@/content/landing";
import { imageCredits } from "@/content/image-credits";
import { serviceHref, services } from "@/content/services";
import { company, contactPersons } from "@/content/site";
import { isMailServiceConfigured } from "@/lib/contact-mail";
import { ContactForm } from "./ContactForm";

const underline = "underline decoration-line underline-offset-4 hover:decoration-ink";

/*
 * Fusszeile mit integriertem Kontaktbereich – auf jeder Seite gleich. Die Navigation «Kontakt»
 * führt zum Formular auf der Startseite und setzt den Cursor direkt ins erste Feld.
 */
export function SiteFooter() {
  return (
    <footer className="bg-[#f1f4f8]">
      <section
        id="kontakt"
        aria-labelledby="kontakt-title"
        className="page-container scroll-mt-24 pt-[var(--space-section)]"
      >
        <div className="grid-gap grid grid-cols-[minmax(0,1fr)] lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="kontakt-title" className="type-hero uppercase">
              {contact.title}
            </h2>
            <p className="type-lead title-space max-w-[40ch] text-ink">{contact.intro}</p>
            <ContactForm
              mailServiceReady={isMailServiceConfigured()}
              className="mt-24 lg:mt-[calc(var(--spacing)*28)]"
            />
          </div>

          {/* Die Menschen hinter PolySol: Foto, Name, Rolle und eine Zeile Erfahrung */}
          <div className="mt-24 lg:col-span-5 lg:col-start-8 lg:mt-0">
            <h3 className="type-label text-muted">Deine Ansprechpartner</h3>
            <ul className="mt-20 space-y-40 lg:mt-[calc(var(--spacing)*24)] lg:space-y-[calc(var(--spacing)*44)]">
              {contactPersons.map((person, index) => (
                <li key={person.name} className="flex flex-col gap-16 sm:flex-row sm:gap-20 lg:gap-[calc(var(--spacing)*28)]">
                  <div className="relative shrink-0 self-start">
                    <div
                      aria-hidden
                      className={`absolute -right-10 -bottom-10 h-[70%] w-[78%] lg:-right-[calc(var(--spacing)*14)] lg:-bottom-[calc(var(--spacing)*14)] ${
                        index === 0 ? "bg-tile-light" : "bg-tile-dark"
                      }`}
                    />
                    <div className="relative aspect-[184/221] w-[116px] bg-mist sm:w-[150px] lg:w-[max(150px,calc(var(--spacing)*184))]">
                      <Image
                        src={person.photo}
                        alt={`Porträt von ${person.name}`}
                        fill
                        sizes="(min-width: 1024px) 184px, 150px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="min-w-0 sm:self-center">
                    <p className="type-h4">{person.name}</p>
                    <p className="type-small mt-2 font-semibold text-hero">{person.role}</p>
                    <p className="type-small title-space max-w-[34ch]">{person.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="page-container">
        <div className="grid-gap mt-[var(--space-section)] grid border-t border-line pt-32 sm:grid-cols-3 lg:grid-cols-12 lg:pt-[calc(var(--spacing)*44)]">
          <div className="lg:col-span-4">
            <h3 className="type-label text-muted">Adresse</h3>
            <address className="type-body title-space text-ink not-italic">
              {company.name}
              <br />
              {company.address.street}
              <br />
              {company.address.postalCode} {company.address.city} {company.address.canton}
            </address>
          </div>
          <div className="lg:col-span-4">
            <h3 className="type-label text-muted">Direkt</h3>
            <p className="type-body title-space text-ink">
              <a href={company.phoneHref} className={underline}>
                {company.phone}
              </a>
              <br />
              <a href={`mailto:${company.email}`} className={underline}>
                {company.email}
              </a>
            </p>
          </div>
          <div className="lg:col-span-4">
            <h3 className="type-label text-muted">Dienstleistungen</h3>
            <ul className="type-body title-space space-y-4 text-ink">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={serviceHref(service.slug)} className={underline}>
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="type-small mt-48 flex flex-col gap-12 border-t border-line py-24 text-ink md:flex-row md:items-center md:justify-between lg:mt-[calc(var(--spacing)*56)]">
          <p>
            © 2026 {company.name} · {company.address.street}, {company.address.postalCode}{" "}
            {company.address.city} {company.address.canton}
          </p>
          <a href="#top" className={underline}>
            Nach oben
          </a>
        </div>

        <p className="type-micro max-w-[120ch] pb-40 text-muted">
          Bildnachweis:{" "}
          {imageCredits.map((credit, index) => (
            <span key={credit.source}>
              {index > 0 && " · "}
              {credit.subject}:{" "}
              <a href={credit.source} className="underline underline-offset-2">
                {credit.author}
              </a>
              , {credit.license}
            </span>
          ))}{" "}
          (Wikimedia Commons, zugeschnitten bzw. eingefärbt). Teamfotos: PolySol GmbH.
        </p>
      </div>
    </footer>
  );
}
