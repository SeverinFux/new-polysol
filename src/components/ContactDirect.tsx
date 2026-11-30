import { company } from "@/content/site";
import { ContactMailLink } from "./ContactMailLink";
import { buttonClasses } from "./ui/Button";
import { HandDrawnArrow } from "./ui/HandDrawnArrow";

const arrowMotion =
  "shrink-0 motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-4";

/**
 * Direkter Kontakt statt Formular: Hauptaktion ist der Anruf, die E-Mail-Adresse steht als
 * zweiter Weg gleich darunter. Auf dem Handy öffnet «Jetzt anrufen» direkt die Telefon-App.
 */
export function ContactDirect({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <p className="type-label text-muted">Am schnellsten per Telefon</p>
      <a
        href={company.phoneHref}
        className="type-h2 mt-8 block w-fit whitespace-nowrap text-ink underline decoration-line decoration-2 underline-offset-8 hover:decoration-hero"
      >
        {company.phone}
      </a>

      <a
        href={company.phoneHref}
        className={`group ${buttonClasses("md")} mt-20 w-full sm:w-auto lg:mt-[calc(var(--spacing)*24)]`}
      >
        Jetzt anrufen
        <HandDrawnArrow className={`w-30 ${arrowMotion}`} />
      </a>

      <div className="mt-32 border-l-2 border-ember pl-14 lg:mt-[calc(var(--spacing)*40)]">
        <p className="type-label text-muted">Lieber schriftlich?</p>
        <ContactMailLink />
      </div>
    </div>
  );
}
