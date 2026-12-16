// Configuration globale du site : source unique pour l'URL, le nom et la description.
// En local ou sur une préprod, NEXT_PUBLIC_SITE_URL permet de remplacer l'URL de production.

export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://chefdossier-portfolio.vercel.app",
  /** Nom court, affiché partout sur le site et en suffixe des titres. */
  name: "Mounir",
  /** Nom complet : utilisé pour le référencement (titre d'accueil, description, JSON-LD). */
  fullName: "Mountessou Nsangou Mounir",
  jobTitle: "Développeur Full Stack",
  title: "Mountessou Nsangou Mounir — Développeur Full Stack",
  description:
    "Mountessou Nsangou Mounir, développeur full-stack Next.js, React et Django. Applications web complètes et sites livrés pour des entreprises, écoles et ONG.",
  locale: "fr_FR",
} as const;
