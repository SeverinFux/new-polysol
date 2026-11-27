/** Gemeinsame Typen und Validierung für das Kontaktformular (Client und Server). */

export type ContactFormValues = {
  name: string;
  email: string;
  message: string;
};

export type ContactFormField = keyof ContactFormValues;

export type ContactFormErrors = Partial<Record<ContactFormField, "required" | "invalid">>;

export type ContactFormState = {
  /**
   * - idle: noch nicht abgeschickt
   * - invalid: Eingaben unvollständig oder fehlerhaft
   * - not-configured: Eingaben ok, aber es ist noch kein E-Mail-Dienst angebunden
   * - error: Versand fehlgeschlagen
   * - sent: Nachricht wurde tatsächlich versendet
   */
  status: "idle" | "invalid" | "not-configured" | "error" | "sent";
  values: ContactFormValues;
  errors: ContactFormErrors;
};

export const emptyContactFormValues: ContactFormValues = {
  name: "",
  email: "",
  message: "",
};

export const initialContactFormState: ContactFormState = {
  status: "idle",
  values: emptyContactFormValues,
  errors: {},
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function readContactFormValues(formData: FormData): ContactFormValues {
  const read = (key: ContactFormField) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  return { name: read("name"), email: read("email"), message: read("message") };
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (!values.name) errors.name = "required";
  if (!values.email) errors.email = "required";
  else if (!EMAIL_PATTERN.test(values.email)) errors.email = "invalid";
  if (!values.message) errors.message = "required";
  return errors;
}
