// Mesures d'écoconception affichées sur /ce-site.
// Pour les mettre à jour : voir scripts/measure-weight.mjs (méthode décrite dans METHOD ci-dessous),
// puis recalculer le CO2e avec https://api.websitecarbon.com/data?bytes=<octets>&green=0

export const MEASURED_AT = "2026-12-16";

export type PageMeasure = {
  path: string;
  label: string;
  /** Poids transféré au premier chargement, cache vide, hors préchargement des autres pages (Ko). */
  ko: number;
  requests: number;
  /** Émissions estimées par visite (g CO2e, modèle Sustainable Web Design via Website Carbon). */
  co2g: number;
};

export const PAGES: readonly PageMeasure[] = [
  { path: "/", label: "Accueil", ko: 245, requests: 18, co2g: 0.026 },
  { path: "/projects", label: "Projets", ko: 291, requests: 23, co2g: 0.031 },
  { path: "/projects/yutys", label: "Fiche projet (Yutys)", ko: 245, requests: 17, co2g: 0.026 },
  { path: "/expertise", label: "Expertise", ko: 225, requests: 16, co2g: 0.024 },
  { path: "/about", label: "À propos", ko: 238, requests: 17, co2g: 0.025 },
  { path: "/contact", label: "Contact", ko: 223, requests: 16, co2g: 0.024 },
];

const avg = (values: number[]) => values.reduce((s, v) => s + v, 0) / values.length;

export const SUMMARY = {
  avgKo: Math.round(avg(PAGES.map((p) => p.ko))),
  avgRequests: Math.round(avg(PAGES.map((p) => p.requests))),
  avgCo2g: Math.round(avg(PAGES.map((p) => p.co2g)) * 1000) / 1000,
  /** Note et percentile renvoyés par Website Carbon pour ce poids de page. */
  rating: "A+",
  cleanerThanPercent: 96,
  /** Préchargement des pages liées (navigation instantanée), mesuré à part. */
  prefetchKo: 31,
  /** Répartition moyenne d'une page (Ko). */
  breakdown: { javascript: 164, police: 41, html: "9 à 14", css: 9, images: "0 à 65" },
} as const;

/**
 * Scores Lighthouse (PageSpeed Insights, mobile, page d'accueil). null tant qu'ils n'ont pas été relevés.
 * Remis à null au redesign « Le Bâtisseur » (2026-12-16) : les scores précédents (100/95/100/100) portaient sur l'ancien
 * design. À remesurer sur pagespeed.web.dev après la mise en production, puis à renseigner ici.
 */
export const LIGHTHOUSE: { performance: number; accessibility: number; bestPractices: number; seo: number } | null = null;

export type Practice = { title: string; detail: string };

export const PRACTICES: readonly Practice[] = [
  { title: "Pages générées à l'avance", detail: "Toutes les pages sont pré-rendues au build : aucun calcul serveur à chaque visite, seulement des fichiers statiques servis depuis un CDN." },
  { title: "Deux polices, auto-hébergées", detail: "Geist pour le texte, Anton pour les titres (une seule graisse, 12 Ko), servies depuis le site lui-même : aucune requête vers Google Fonts. Une ancienne police inutilisée a été supprimée." },
  { title: "Images à la bonne taille", detail: "Captures et portraits servis en WebP à leur taille d'affichage réelle (de 480 à 640 px), compressés pour le web et chargés seulement à l'approche de l'écran." },
  { title: "Zéro traceur", detail: "Aucun outil d'analyse, aucun cookie, aucun script publicitaire, aucune vidéo, aucun service tiers chargé dans la page." },
  { title: "Décor en code, pas en images", detail: "Logo, badge, illustrations, formes et frise de losanges sont dessinés en SVG ou en CSS : aucune image décorative à télécharger." },
  { title: "Animations sobres", detail: "Quelques animations CSS courtes, jouées une seule fois : pas de boucle, pas de flou, pas de librairie d'animation, et respect du réglage système « réduire les animations »." },
  { title: "Code sans superflu", detail: "Quatre dépendances seulement en production, CSS sans code mort, formulaire de contact sans bibliothèque d'envoi." },
];

export const LIMITS: readonly string[] = [
  "Le JavaScript du framework (Next.js et React, environ 164 Ko) représente environ les deux tiers du poids de chaque page. Le réduire davantage demanderait de changer de technologie.",
  "L'hébergeur (Vercel) n'est pas reconnu comme alimenté par des énergies renouvelables par la Green Web Foundation : l'estimation utilise donc l'intensité carbone moyenne du réseau électrique.",
  "Les liens visibles préchargent les pages correspondantes (environ 31 Ko au total) pour une navigation instantanée : un compromis assumé entre sobriété et confort.",
];

export const METHOD =
  "Chrome sans cache, écran 1440 × 900, chargement de chaque page du build de production jusqu'à 2 secondes sans activité réseau, octets réellement transférés (compressés), médiane de 3 passages. Émissions estimées par Website Carbon (modèle Sustainable Web Design), pour un hébergement non vert.";
