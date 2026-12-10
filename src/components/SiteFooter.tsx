import Image from "next/image";
import Link from "next/link";
import { HideOnPaths } from "./HideOnPaths";
import { HomeLink } from "./HomeLink";
import { contact } from "@/content/landing";
import { serviceHref, services } from "@/content/services";
import { company, contactPersons } from "@/content/site";
import { ContactDirect } from "./ContactDirect";

/** Farbfläche hinter dem Foto einer Ansprechperson (abwechselnd hell und dunkel). */
const personTile = (index: number) => (index % 2 === 0 ? "bg-tile-light" : "bg-tile-dark");

/** Links im dunklen Unterteil: weiss, feine Unterstreichung. */
const underline = "underline decoration-white/30 underline-offset-4 hover:text-sun hover:decoration-sun";

/*
 * Fusszeile – auf jeder Seite gleich, in zwei Teilen:
 * 1. Kontaktbereich auf hellem Grund (Navigation «Kontakt» führt hierher; Telefon/E-Mail, kein Formular).
 * 2. Darunter ein eigenständiger Abschluss in tiefem PolySol-Blau: Logo, Adresse, Direktkontakt,
 *    Dienstleistungen und Copyright.
 */
export function SiteFooter() {
  return (
    <footer>
      {/* Kontaktbereich: im Impressum ausgeblendet – dort stehen die Angaben schon im Text. */}
      <HideOnPaths paths={["/impressum"]}>
      <section
        id="kontakt"
        aria-labelledby="kontakt-title"
        className="scroll-mt-24 bg-[#f1f4f8] pt-[var(--space-section)] pb-[var(--space-section)]"
      >
        <div className="page-container">
          <div className="grid-gap grid grid-cols-[minmax(0,1fr)] lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 id="kontakt-title" className="type-hero uppercase">
                {contact.title}
              </h2>
              <p className="type-lead title-space max-w-[40ch] text-ink">{contact.intro}</p>
              <ContactDirect className="mt-24 lg:mt-[calc(var(--spacing)*28)]" />
            </div>

            {/* Die Menschen hinter PolySol: Foto, Name, Rolle und eine Zeile Erfahrung */}
            <div className="mt-24 lg:col-span-5 lg:col-start-8 lg:mt-0">
              <h3 className="type-label text-muted">Ihre Ansprechpartner</h3>

              {/*
                Handy: beide Fotos nebeneinander, darunter die Texte untereinander. Der farbige
                Streifen links am Text hat die Farbe der Fläche hinter dem zugehörigen Foto.
              */}
              <div className="sm:hidden">
                <div aria-hidden className="mt-20 grid grid-cols-2 gap-20 pr-10">
                  {contactPersons.map((person, index) => (
                    <div key={person.name} className="relative">
                      <div className={`absolute -right-10 -bottom-10 h-[70%] w-[78%] ${personTile(index)}`} />
                      <div className="relative aspect-[184/221] bg-mist">
                        <Image src={person.photo} alt="" fill sizes="50vw" className="object-cover" />
                      </div>
                    </div>
                  ))}
                </div>
                <ul className="mt-36 space-y-24">
                  {contactPersons.map((person, index) => (
                    <li key={person.name} className="flex gap-14">
                      <span aria-hidden className={`w-4 shrink-0 ${personTile(index)}`} />
                      <div className="min-w-0">
                        <p className="type-h4">{person.name}</p>
                        <p className="type-small mt-2 font-semibold text-hero">{person.role}</p>
                        <p className="type-small mt-8">{person.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ab Tablet: Foto neben dem Text, Person für Person. */}
              <ul className="mt-20 space-y-40 max-sm:hidden lg:mt-[calc(var(--spacing)*24)] lg:space-y-[calc(var(--spacing)*44)]">
                {contactPersons.map((person, index) => (
                  <li
                    key={person.name}
                    className="flex flex-col gap-16 sm:flex-row sm:gap-20 lg:gap-[calc(var(--spacing)*28)]"
                  >
                    <div className="relative shrink-0 self-start">
                      <div
                        aria-hidden
                        className={`absolute -right-10 -bottom-10 h-[70%] w-[78%] lg:-right-[calc(var(--spacing)*14)] lg:-bottom-[calc(var(--spacing)*14)] ${personTile(index)}`}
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
        </div>
      </section>
      </HideOnPaths>

      {/* Abschluss in tiefem Blau – klar getrennt vom hellen Kontaktbereich. */}
      <div className="bg-hero-deep text-white/75">
        <div className="page-container pt-48 md:pt-56 lg:pt-[calc(var(--spacing)*64)]">
          <div className="flex flex-col gap-24 border-b border-white/15 pb-32 md:flex-row md:items-end md:justify-between lg:pb-[calc(var(--spacing)*40)]">
            <HomeLink className="block w-[216px] md:w-[248px] lg:w-[calc(var(--spacing)*300)]">
              {/* Das originale, farbige Logo. */}
              <Image
                src="/images/polysol-logo-transparent.png"
                alt="PolySol GmbH – zur Startseite"
                width={1200}
                height={210}
                sizes="(min-width: 1024px) 300px, 248px"
                className="block h-auto w-full select-none"
                draggable={false}
              />
            </HomeLink>
            <p className="type-lead max-w-[36ch] text-white/75">{company.claim}</p>
          </div>

          <div className="grid-gap grid pt-32 sm:grid-cols-3 lg:grid-cols-12 lg:pt-[calc(var(--spacing)*44)]">
            <div className="lg:col-span-4">
              <h3 className="type-label text-white/50">Adresse</h3>
              <address className="type-body title-space text-white not-italic">
                {company.name}
                <br />
                {company.address.street}
                <br />
                {company.address.postalCode} {company.address.city} {company.address.canton}
              </address>
            </div>
            <div className="lg:col-span-4">
              <h3 className="type-label text-white/50">Direkt</h3>
              <p className="type-body title-space text-white">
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
              <h3 className="type-label text-white/50">Dienstleistungen</h3>
              <ul className="type-body title-space space-y-4 text-white">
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

          <div className="type-small mt-48 flex flex-col gap-12 border-t border-white/15 pt-24 pb-40 text-white/75 md:flex-row md:items-center md:justify-between lg:mt-[calc(var(--spacing)*56)]">
            <p>
              © 2026 {company.name} · {company.address.street}, {company.address.postalCode} {company.address.city}{" "}
              {company.address.canton}
            </p>
            <div className="flex gap-24">
              <Link href="/impressum" className={underline}>
                Impressum
              </Link>
              <a href="#top" className={underline}>
                Nach oben
              </a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
