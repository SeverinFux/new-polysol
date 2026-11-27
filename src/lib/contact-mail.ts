import type { ContactFormValues } from "./contact-form";

/*
 * Anbindung des E-Mail-Versands für das Kontaktformular.
 *
 * TODO(E-Mail-Dienst): Noch kein Dienst angebunden. Zum Aktivieren:
 *   1. sendContactMessage() implementieren (z. B. SMTP über nodemailer oder einen Dienst wie
 *      Postmark/Resend; Zugangsdaten als Umgebungsvariablen in .env.local, nie im Code).
 *   2. isMailServiceConfigured() so anpassen, dass es die Konfiguration prüft.
 * Bis dahin meldet das Formular ehrlich, dass nichts gesendet wurde.
 */

export function isMailServiceConfigured(): boolean {
  return false;
}

export async function sendContactMessage(message: ContactFormValues): Promise<void> {
  throw new Error(
    `Kein E-Mail-Dienst konfiguriert – Nachricht von ${message.email} wurde nicht gesendet.`,
  );
}
