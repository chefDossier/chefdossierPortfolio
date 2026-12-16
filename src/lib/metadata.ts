import type { Metadata } from "next";
import { SITE } from "@/config/site";

/** Coupe un texte au dernier mot entier avant `max` caractères (descriptions SEO : ~160 caractères). */
export function excerpt(text: string, max = 160): string {
  if (text.length <= max) return text;
  return `${text.slice(0, text.lastIndexOf(" ", max - 1)).replace(/[\s,;:.]+$/, "")}…`;
}

type PageMetadataInput = {
  /** Titre de la page, sans suffixe : le gabarit « %s — Mounir » du layout l'ajoute. */
  title: string;
  description: string;
  /** Chemin de la page, ex. "/projects". Sert d'URL canonique et d'URL Open Graph. */
  path: string;
};

/**
 * Métadonnées complètes d'une page.
 * Next.js remplace l'objet `openGraph` du parent au lieu de le fusionner :
 * on redonne donc ici tous les champs, pour qu'aucune page ne perde son aperçu de partage.
 * L'image d'aperçu vient des fichiers `opengraph-image.tsx`.
 */
export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const fullTitle = `${title} — ${SITE.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: SITE.locale,
      siteName: SITE.name,
      url: path,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
