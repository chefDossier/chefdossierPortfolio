"use server";

import { CONTACT_EMAIL } from "@/data/socials";
import { MIN_FILL_TIME_MS, validateContact, type ContactState } from "@/lib/contact";

const RESEND_ENDPOINT = "https://api.resend.com/emails";

/**
 * Envoie le message du formulaire de contact via l'API Resend.
 * Variables d'environnement (voir .env.example) :
 * - RESEND_API_KEY (obligatoire)
 * - CONTACT_TO_EMAIL (destinataire, par défaut CONTACT_EMAIL)
 * - CONTACT_FROM_EMAIL (expéditeur, par défaut l'adresse de test de Resend)
 */
export async function sendContactMessage(_prev: ContactState, form: FormData): Promise<ContactState> {
  // Anti-spam : champ piège invisible rempli, ou formulaire envoyé trop vite → on fait comme si tout allait bien.
  // startedAt est rempli par JavaScript : s'il est absent (JS désactivé), on ne bloque pas le visiteur.
  const honeypot = form.get("website");
  const startedAt = Number(form.get("startedAt"));
  const tooFast = startedAt > 0 && Date.now() - startedAt < MIN_FILL_TIME_MS;
  if ((typeof honeypot === "string" && honeypot !== "") || tooFast) {
    return { status: "success" };
  }

  const result = validateContact(form);
  if (!result.ok) {
    return {
      status: "error",
      message: "Certains champs sont à corriger.",
      fieldErrors: result.fieldErrors,
      values: result.values,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fallback = `Le formulaire est momentanément indisponible. Écrivez-moi directement à ${CONTACT_EMAIL}.`;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY manquante : message non envoyé.");
    return { status: "error", message: fallback, values: result.data };
  }

  const { name, email, projectType, message } = result.data;
  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL ?? CONTACT_EMAIL],
        reply_to: email,
        subject: `Portfolio — ${projectType} — ${name.replace(/[\r\n]+/g, " ")}`,
        // Texte brut uniquement : aucun HTML venant du visiteur n'est interprété.
        text: `Nom : ${name}\nEmail : ${email}\nType de projet : ${projectType}\n\n${message}`,
      }),
    });
    if (!response.ok) {
      console.error(`[contact] Resend a répondu ${response.status} : ${await response.text()}`);
      return { status: "error", message: fallback, values: result.data };
    }
  } catch (error) {
    console.error("[contact] Échec de l'appel à Resend :", error);
    return { status: "error", message: fallback, values: result.data };
  }

  return { status: "success" };
}
