"use server";

import {
  emptyContactFormValues,
  readContactFormValues,
  validateContactForm,
  type ContactFormState,
} from "@/lib/contact-form";
import { isMailServiceConfigured, sendContactMessage } from "@/lib/contact-mail";

export async function submitContactForm(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const values = readContactFormValues(formData);
  const errors = validateContactForm(values);

  if (Object.keys(errors).length > 0) {
    return { status: "invalid", values, errors };
  }

  // Ohne angebundenen E-Mail-Dienst wird bewusst kein Erfolg gemeldet.
  if (!isMailServiceConfigured()) {
    return { status: "not-configured", values, errors: {} };
  }

  try {
    await sendContactMessage(values);
  } catch (error) {
    console.error("Kontaktformular: Versand fehlgeschlagen", error);
    return { status: "error", values, errors: {} };
  }

  return { status: "sent", values: emptyContactFormValues, errors: {} };
}
