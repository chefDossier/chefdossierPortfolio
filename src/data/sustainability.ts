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
  { path: "/", label: "Accueil", ko: 213, requests: 17, co2g: 0.023 },
  { path: "/projects", label: "Projets", ko: 272, requests: 20, co2g: 0.029 },
  { path: "/projects/yutys", label: "Fiche projet (Yutys)", ko: 246, requests: 17, co2g: 0.026 },
  { path: "/expertise", label: "Expertise", ko: 213, requests: 16, co2g: 0.023 },
  { path: "/about", label: "À propos", ko: 223, requests: 17, co2g: 0.024 },
  { path: "/contact", label: "Contact", ko: 213, requests: 17, co2g: 0.023 },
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
  prefetchKo: 26,
  /** Répartition moyenne d'une page (Ko). */
  breakdown: { javascript: 165, police: 29, html: 10, css: 7, images: "0 à 60" },
} as const;

/** Scores Lighthouse (PageSpeed Insights, mobile). null tant qu'ils n'ont pas été relevés. */
export const LIGHTHOUSE: { performance: number; accessibility: number; bestPractices: number; seo: number } | null = {
  performance: 100,
  accessibility: 95,
  bestPractices: 100,
  seo: 100,
}; // PageSpeed Insights, mobile, page d'accueil, 2026-12-16

export type Practice = { title: string; detail: string };

export const PRACTICES: readonly Practice[] = [
  { title: "Pages générées à l'avance", detail: "Toutes les pages sont pré-rendues au build : aucun calcul serveur à chaque visite, seulement des fichiers statiques servis depuis un CDN." },
  { title: "Une seule police, auto-hébergée", detail: "Geist, servie depuis le site lui-même (aucune requête vers Google Fonts). Une seconde police inutilisée a été supprimée : −23 Ko par visite (52 → 29 Ko)." },
  { title: "Images légères", detail: "Captures en WebP (40 à 80 Ko), redimensionnées automatiquement à la taille d'affichage et chargées seulement quand elles deviennent visibles." },
  { title: "Zéro traceur", detail: "Aucun outil d'analyse, aucun cookie, aucun script publicitaire, aucune vidéo, aucun service tiers chargé dans la page." },
  { title: "Rendu sobre", detail: "Pas de flou ni d'animation infinie (coûteux pour le processeur graphique), transitions limitées aux couleurs, et respect du réglage système « réduire les animations »." },
  { title: "Code sans superflu", detail: "Quatre dépendances seulement en production, CSS sans code mort (8,2 → 7,4 Ko), formulaire de contact sans bibliothèque d'envoi." },
];

export const LIMITS: readonly string[] = [
  "Le JavaScript du framework (Next.js et React, environ 165 Ko) représente plus des deux tiers du poids de chaque page. Le réduire davantage demanderait de changer de technologie.",
  "L'hébergeur (Vercel) n'est pas reconnu comme alimenté par des énergies renouvelables par la Green Web Foundation : l'estimation utilise donc l'intensité carbone moyenne du réseau électrique.",
  "Les liens visibles préchargent les pages correspondantes (environ 26 Ko au total) pour une navigation instantanée : un compromis assumé entre sobriété et confort.",
];

export const METHOD =
  "Chrome sans cache, écran 1440 × 900, chargement de chaque page en production jusqu'à 2 secondes sans activité réseau, octets réellement transférés (compressés), médiane de 3 passages. Émissions estimées par Website Carbon (modèle Sustainable Web Design), pour un hébergement non vert.";
