"use client";

import { useActionState, useEffect, type ReactNode } from "react";
import { submitContactForm } from "@/app/actions/contact";
import { company } from "@/content/site";
import {
  initialContactFormState,
  type ContactFormErrors,
  type ContactFormField,
  type ContactFormState,
} from "@/lib/contact-form";
import { buttonClasses } from "./ui/Button";
import { HandDrawnArrow } from "./ui/HandDrawnArrow";

const fieldErrorMessages: Record<ContactFormField, Record<"required" | "invalid", string>> = {
  name: {
    required: "Bitte geben Sie Ihren Namen ein.",
    invalid: "Bitte geben Sie Ihren Namen ein.",
  },
  email: {
    required: "Bitte geben Sie Ihre E-Mail-Adresse ein.",
    invalid: "Diese E-Mail-Adresse scheint nicht zu stimmen.",
  },
  message: {
    required: "Bitte schreiben Sie uns eine kurze Nachricht.",
    invalid: "Bitte schreiben Sie uns eine kurze Nachricht.",
  },
};

const labelClasses = "type-label mb-6 block text-ink";
const fieldClasses =
  "type-body block w-full border border-line bg-white px-16 text-ink placeholder:text-muted/70 hover:border-tile-dark focus:border-hero aria-invalid:border-error lg:px-20";

type ContactFormProps = {
  /** Ist ein E-Mail-Dienst angebunden? Sonst wird offen darauf hingewiesen. */
  mailServiceReady: boolean;
  className?: string;
};

/**
 * Wer auf einen Link zu «/#kontakt» klickt (z. B. «Kontakt» in der Navigation), landet beim
 * Formular auf der Startseite – und der Cursor steht direkt im Feld «Name».
 * Funktioniert auch beim Wechsel von einer Unterseite: Es wird gewartet, bis die Zielseite
 * geladen ist, dann wird das Feld fokussiert (ohne zusätzlich zu scrollen).
 */
function useFocusOnContactLinks() {
  useEffect(() => {
    let timer: number | undefined;

    const focusWhenReady = (targetPath: string, attempts = 0) => {
      window.clearTimeout(timer);
      const onTarget = window.location.pathname === targetPath && window.location.hash === "#kontakt";
      const field = document.getElementById("contact-name");
      if (onTarget && field) {
        // Kurz warten, bis das weiche Scrollen angekommen ist.
        timer = window.setTimeout(() => field.focus({ preventScroll: true }), 450);
        return;
      }
      if (attempts < 60) timer = window.setTimeout(() => focusWhenReady(targetPath, attempts + 1), 50);
    };

    if (window.location.hash === "#kontakt") focusWhenReady(window.location.pathname);

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a");
      if (!link?.href) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin === window.location.origin && url.hash === "#kontakt") {
        focusWhenReady(url.pathname);
      }
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      window.clearTimeout(timer);
    };
  }, []);
}

export function ContactForm({ mailServiceReady, className }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(
    submitContactForm,
    initialContactFormState,
  );
  useFocusOnContactLinks();

  const errorFor = (field: ContactFormField, errors: ContactFormErrors) => {
    const code = errors[field];
    return code ? fieldErrorMessages[field][code] : null;
  };
  const nameError = errorFor("name", state.errors);
  const emailError = errorFor("email", state.errors);
  const messageError = errorFor("message", state.errors);

  return (
    <form action={formAction} noValidate className={className}>
      <div className="grid-gap grid sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClasses}>
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            defaultValue={state.values.name}
            aria-invalid={nameError ? true : undefined}
            aria-describedby={nameError ? "contact-name-error" : undefined}
            className={`${fieldClasses} h-48 lg:h-[calc(var(--spacing)*52)]`}
          />
          <FieldError id="contact-name-error" message={nameError} />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClasses}>
            E-Mail
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={state.values.email}
            aria-invalid={emailError ? true : undefined}
            aria-describedby={emailError ? "contact-email-error" : undefined}
            className={`${fieldClasses} h-48 lg:h-[calc(var(--spacing)*52)]`}
          />
          <FieldError id="contact-email-error" message={emailError} />
        </div>
      </div>

      <div className="mt-16 lg:mt-[calc(var(--spacing)*20)]">
        <label htmlFor="contact-message" className={labelClasses}>
          Nachricht
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          placeholder="Worum geht es?"
          defaultValue={state.values.message}
          aria-invalid={messageError ? true : undefined}
          aria-describedby={messageError ? "contact-message-error" : undefined}
          className={`${fieldClasses} h-136 resize-y py-12 lg:h-[calc(var(--spacing)*148)] lg:py-14`}
        />
        <FieldError id="contact-message-error" message={messageError} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className={`${buttonClasses("md")} mt-20 w-full sm:w-auto lg:mt-[calc(var(--spacing)*24)]`}
      >
        {pending ? "Wird gesendet …" : "Nachricht senden"}
        <HandDrawnArrow className="w-30 shrink-0" />
      </button>

      <div role="status" aria-live="polite">
        <StatusMessage status={state.status} />
      </div>

      {!mailServiceReady && state.status !== "not-configured" && (
        <Notice>
          Hinweis: Das Formular ist noch nicht mit einem E-Mail-Dienst verbunden. Bis dahin
          erreichen Sie uns direkt unter <MailLink /> oder{" "}
          <span className="whitespace-nowrap">{company.phone}</span>.
        </Notice>
      )}
    </form>
  );
}

function FieldError({ id, message }: { id: string; message: string | null }) {
  if (!message) return null;
  return (
    <p id={id} className="type-small mt-6 text-error">
      {message}
    </p>
  );
}

function Notice({ children, tone = "muted" }: { children: ReactNode; tone?: "muted" | "strong" }) {
  return (
    <p
      className={`type-small mt-24 max-w-[52ch] border-l-2 border-ember pl-14 ${
        tone === "strong" ? "text-ink" : "text-muted"
      }`}
    >
      {children}
    </p>
  );
}

function MailLink() {
  return (
    <a href={`mailto:${company.email}`} className="underline underline-offset-4">
      {company.email}
    </a>
  );
}

function StatusMessage({ status }: { status: ContactFormState["status"] }) {
  switch (status) {
    case "invalid":
      return (
        <p className="type-small mt-16 text-error">Bitte prüfen Sie die markierten Felder.</p>
      );
    case "not-configured":
      return (
        <Notice tone="strong">
          Ihre Nachricht wurde <strong>nicht</strong> gesendet: Das Formular ist noch nicht mit
          einem E-Mail-Dienst verbunden. Bitte schreiben Sie uns vorerst direkt an <MailLink />.
        </Notice>
      );
    case "error":
      return (
        <Notice tone="strong">
          Beim Senden ist etwas schiefgelaufen. Bitte versuchen Sie es später noch einmal oder
          schreiben Sie uns an <MailLink />.
        </Notice>
      );
    case "sent":
      return (
        <Notice tone="strong">Danke für Ihre Nachricht! Wir melden uns so bald wie möglich.</Notice>
      );
    default:
      return null;
  }
}
