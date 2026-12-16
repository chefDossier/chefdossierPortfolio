// Règles du formulaire de contact : types et validation, sans dépendance au framework.

export const PROJECT_TYPES = ["Site vitrine", "Application web", "Refonte d'un site existant", "Autre"] as const;
export type ProjectType = (typeof PROJECT_TYPES)[number];

/** Tournure de chaque type dans la phrase du formulaire (« J'aimerais un site vitrine »). La valeur envoyée reste le type. */
export const PROJECT_TYPE_PHRASES: Record<ProjectType, string> = {
  "Site vitrine": "un site vitrine",
  "Application web": "une application web",
  "Refonte d'un site existant": "la refonte de mon site",
  Autre: "autre chose",
};

export type ContactField = "name" | "email" | "projectType" | "message";

export type ContactInput = {
  name: string;
  email: string;
  projectType: ProjectType;
  message: string;
};

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string; fieldErrors?: Partial<Record<ContactField, string>>; values?: Partial<Record<ContactField, string>> };

export const LIMITS = {
  name: 100,
  email: 200,
  messageMin: 10,
  messageMax: 5000,
} as const;

/** Délai minimal (ms) entre l'affichage du formulaire et l'envoi : en dessous, c'est très probablement un robot. */
export const MIN_FILL_TIME_MS = 3000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const read = (form: FormData, key: string) => {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
};

export type ValidationResult =
  | { ok: true; data: ContactInput }
  | { ok: false; fieldErrors: Partial<Record<ContactField, string>>; values: Record<ContactField, string> };

export function validateContact(form: FormData): ValidationResult {
  const values = {
    name: read(form, "name"),
    email: read(form, "email"),
    projectType: read(form, "projectType"),
    message: read(form, "message"),
  };
  const fieldErrors: Partial<Record<ContactField, string>> = {};

  if (!values.name) fieldErrors.name = "Indiquez votre nom.";
  else if (values.name.length > LIMITS.name) fieldErrors.name = `${LIMITS.name} caractères maximum.`;

  if (!values.email) fieldErrors.email = "Indiquez votre adresse email.";
  else if (values.email.length > LIMITS.email || !EMAIL_RE.test(values.email))
    fieldErrors.email = "Cette adresse email ne semble pas valide.";

  if (!PROJECT_TYPES.includes(values.projectType as ProjectType)) fieldErrors.projectType = "Choisissez un type de projet.";

  if (values.message.length < LIMITS.messageMin)
    fieldErrors.message = `Décrivez votre projet en ${LIMITS.messageMin} caractères minimum.`;
  else if (values.message.length > LIMITS.messageMax) fieldErrors.message = `${LIMITS.messageMax} caractères maximum.`;

  if (Object.keys(fieldErrors).length > 0) return { ok: false, fieldErrors, values };
  return { ok: true, data: { ...values, projectType: values.projectType as ProjectType } };
}
