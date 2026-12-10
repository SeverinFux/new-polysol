import type { Metadata } from "next";
import Link from "next/link";
import { company, webAgency, webResponsible } from "@/content/site";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum und Datenschutzhinweis der PolySol GmbH, Alpnachstad.",
  robots: { index: false },
};

/*
 * Impressum
 * ---------
 * Firmendaten aus src/content/site.ts (company), Verantwortliche/r aus webResponsible.
 * Dazu ein kurzer Datenschutzhinweis: Die Website sammelt selbst keine Daten (kein Formular,
 * kein Tracking, Schrift selbst gehostet), aber der Hoster speichert technisch bedingt
 * Zugriffsdaten wie die IP-Adresse – darüber muss nach dem Schweizer DSG informiert werden.
 */
export default function ImpressumPage() {
  const { address } = company;
  return (
    <main className="page-container pt-40 pb-[var(--space-section)] md:pt-56 lg:pt-[calc(var(--spacing)*72)]">
      <nav aria-label="Brotkrümel" className="type-small text-muted">
        <Link href="/" className="hover:text-ink hover:underline">
          Startseite
        </Link>
        <span aria-hidden className="mx-8">
          /
        </span>
        <span aria-current="page">Impressum</span>
      </nav>
      <h1 className="type-page mt-20 max-md:text-[clamp(24px,7.4vw,34px)] lg:mt-[calc(var(--spacing)*28)]">
        Impressum
      </h1>

      <div className="type-body mt-40 grid max-w-[68ch] gap-40 text-text lg:mt-[calc(var(--spacing)*56)]">
        <section>
          <h2 className="type-h4 text-ink">Betreiberin</h2>
          <p className="title-space">
            {company.name}
            <br />
            {address.street}
            <br />
            CH-{address.postalCode} {address.city} {address.canton}
            <br />
            <a href={`mailto:${company.email}`} className="underline underline-offset-4 hover:text-ink">
              {company.email}
            </a>
            <br />
            <a href={company.phoneHref} className="underline underline-offset-4 hover:text-ink">
              {company.phone}
            </a>
          </p>
        </section>

        <section>
          <h2 className="type-h4 text-ink">Verantwortlich für die Website</h2>
          <p className="title-space">
            {webResponsible.name}
            {webResponsible.address && (
              <>
                <br />
                {webResponsible.address}
              </>
            )}
            <br />
            E-Mail:{" "}
            {webResponsible.email ? (
              <a href={`mailto:${webResponsible.email}`} className="underline underline-offset-4 hover:text-ink">
                {webResponsible.email}
              </a>
            ) : (
              <span className="text-muted">noch ausstehend</span>
            )}
          </p>
        </section>

        <section>
          <h2 className="type-h4 text-ink">Konzept, Design und Umsetzung</h2>
          <p className="title-space">
            {webAgency.name}, {webAgency.person}
            <br />
            <a
              href={webAgency.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-ink"
            >
              {webAgency.website}
            </a>
          </p>
        </section>

        <section>
          <h2 className="type-h4 text-ink">Datenschutz</h2>
          <p className="title-space">
            Diese Website verwendet keine Cookies, kein Tracking und keine Formulare. Beim Aufruf
            speichert unser Hosting-Anbieter Vercel Inc. (USA) technisch notwendige Zugriffsdaten wie
            IP-Adresse, Datum und Uhrzeit, um die Website auszuliefern und abzusichern. Wenn Sie uns
            per E-Mail oder Telefon kontaktieren, verwenden wir Ihre Angaben nur zur Bearbeitung Ihrer
            Anfrage. Fragen zum Datenschutz richten Sie an{" "}
            <a href={`mailto:${company.email}`} className="underline underline-offset-4 hover:text-ink">
              {company.email}
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
