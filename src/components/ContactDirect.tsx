import { company } from "@/content/site";
import { ContactMailLink } from "./ContactMailLink";
import { buttonClasses } from "./ui/Button";
import { Arrow } from "./ui/Arrow";

const arrowMotion = "shrink-0 motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-4";

/**
 * Direkter Kontakt statt Formular: Hauptaktion ist der Anruf, die E-Mail-Adresse steht als
 * zweiter Weg gleich darunter. Auf dem Handy öffnet «Jetzt anrufen» direkt die Telefon-App.
 * Handy: Nummer und E-Mail nebeneinander, darunter der Button über die ganze Breite.
 */
export function ContactDirect({ className = "" }: { className?: string }) {
  return (
    <div className={`grid grid-cols-[auto_auto] items-baseline justify-between gap-x-16 sm:block ${className}`}>
      <div>
        <p className="type-label text-muted">
          <span className="sm:hidden">Telefon</span>
          <span className="max-sm:hidden">Am schnellsten per Telefon</span>
        </p>
        <a
          href={company.phoneHref}
          className="type-h2 mt-8 block w-fit whitespace-nowrap text-ink underline decoration-line decoration-2 underline-offset-8 hover:text-sun hover:decoration-sun motion-safe:transition-colors motion-safe:duration-300 max-sm:text-[clamp(20px,6.4vw,28px)]"
        >
          {company.phone}
        </a>
      </div>

      <a
        href={company.phoneHref}
        className={`group ${buttonClasses("md")} hover:bg-sun! col-span-2 row-start-2 mt-20 w-full sm:w-auto lg:mt-[calc(var(--spacing)*24)]`}
      >
        Jetzt anrufen
        <Arrow className={`w-30 ${arrowMotion}`} />
      </a>

      {/* Handy: rechts neben der Nummer, etwas kleiner. Ab Tablet: unter dem Button, mit oranger Linie. */}
      <div className="col-start-2 row-start-1 sm:mt-32 sm:border-l-2 sm:border-ember sm:pl-14 lg:mt-[calc(var(--spacing)*40)]">
        <p className="type-label text-muted">
          <span className="sm:hidden">E-Mail</span>
          <span className="max-sm:hidden">Lieber schriftlich?</span>
        </p>
        <ContactMailLink className="max-sm:mt-8 max-sm:text-[clamp(14px,4.2vw,18px)] max-sm:whitespace-nowrap" />
      </div>
    </div>
  );
}
