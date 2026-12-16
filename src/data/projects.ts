// Source unique des projets affichés sur le portfolio.
// Règle (CLAUDE.md §7) : ne jamais ajouter de projet lié à Helep, Nexora, à un dashboard d'administration, ni Fiest, ni Monya, ni Jet Hotel.

export type ProjectCategory = "app" | "client";

export type Project = {
  slug: string;
  name: string;
  /** Nom court pour les liens compacts (« Be Bright »). Par défaut : name. */
  shortName?: string;
  category: ProjectCategory;
  /** Client pour qui le projet a été réalisé (réalisations clients uniquement). */
  client?: string;
  /** Structure qui porte le projet (« Réalisé par … »), pour les projets qui ne sont pas des commandes clients. */
  studio?: string;
  sector: string;
  tagline: string;
  description: string;
  role: string;
  highlights: readonly string[];
  stack: readonly string[];
  /** Sélection courte de la stack, pour les cartes de mise en avant (sinon : 4 premières technos). */
  keyStack?: readonly string[];
  liveUrl?: string;
  repoUrl?: string;
  /** Capture d'écran 1440×900 en WebP, servie depuis public/ (ex. "/projects/yutys.webp"). */
  image?: string;
};

export const PROJECTS: readonly Project[] = [
  // ---------- Applications ----------
  {
    slug: "yutys",
    name: "Yutys",
    category: "app",
    studio: "Yiafri",
    sector: "Food-tech · Marketplace",
    tagline: "Plateforme internationale de repas faits maison, multi-devises.",
    description:
      "Yutys met en relation des cuisiniers amateurs (Payu), des clients (Yu) et des livreurs (Deliver). Les cuisiniers publient leurs plats, les clients commandent et paient via un portefeuille intégré, et les livreurs prennent en charge les livraisons, le tout avec une dimension sociale (abonnés, amis, notifications en temps réel).",
    role: "Conception et développement full-stack : frontend Next.js et API Django REST.",
    highlights: [
      "Trois rôles métier (client, vendeur, livreur) avec parcours dédiés",
      "Architecture frontend en domaines (Clean Architecture) : entités, ports, règles et cas d'usage isolés de React",
      "Interface bilingue français / anglais (next-intl)",
      "Portefeuille, commandes, livraisons, notations et notifications temps réel (WebSocket)",
      "Qualité outillée : TypeScript strict, tests Vitest et pytest, CI GitHub Actions (lint, typecheck, tests, build)",
      "Backend Django REST découpé en 9 applications, conteneurisé avec Docker",
    ],
    stack: ["Next.js 16", "TypeScript", "TanStack Query", "Zustand", "Zod", "Django REST", "PostgreSQL", "Channels", "Celery", "Redis", "Docker"],
    keyStack: ["Next.js 16", "Django REST", "PostgreSQL", "Channels", "Docker"],
    liveUrl: "https://yutysfrontend.vercel.app",
    image: "/projects/yutys.webp",
  },

  // ---------- Réalisations clients ----------
  {
    slug: "be-bright",
    name: "Be Bright Bilingual Academy",
    shortName: "Be Bright",
    category: "client",
    client: "Be Bright Bilingual Academy",
    sector: "Éducation",
    tagline: "Le site officiel d'une école bilingue.",
    description:
      "Site institutionnel présentant l'école, ses services et son équipe, avec les informations d'admission et de frais de scolarité, un blog, une galerie et un annuaire des élèves (yearbook).",
    role: "Conception et développement du site.",
    highlights: ["Pages admissions et frais de scolarité", "Blog et galerie", "Yearbook des promotions"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://www.bebrightbilingualacademy.com",
    image: "/projects/be-bright.webp",
  },
  {
    slug: "divine-care",
    name: "Divine Care Foundation",
    shortName: "Divine Care",
    category: "client",
    client: "Divine Care Foundation",
    sector: "ONG · Humanitaire",
    tagline: "Le site d'une fondation humanitaire, pensé pour mobiliser.",
    description:
      "Site présentant la fondation, ses actions et son impact, avec un hub d'actualités, un parcours d'engagement pour les bénévoles et une page de dons.",
    role: "Conception et développement du site.",
    highlights: ["Page de dons", "Hub d'actualités", "Formulaires de contact par email", "Chiffres d'impact animés"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "EmailJS"],
    liveUrl: "https://www.divinecarefoundation.org",
    image: "/projects/divine-care.webp",
  },
  {
    slug: "she-thrives",
    name: "SHE thrives International",
    shortName: "SHE thrives",
    category: "client",
    client: "SHE thrives International",
    sector: "ONG · Autonomisation des femmes",
    tagline: "Empowering Women. Building Nations.",
    description:
      "Site bilingue d'une organisation dédiée à l'autonomisation des femmes, présentant ses missions et ses événements.",
    role: "Conception et développement du site.",
    highlights: ["Site bilingue (i18next)", "Page événements", "Formulaires validés"],
    stack: ["React", "Vite", "React Router", "i18next", "Tailwind CSS"],
    liveUrl: "https://shethriveinternational.org",
    image: "/projects/she-thrives.webp",
  },
  {
    slug: "sidess",
    name: "Sidess Luxury Shop",
    shortName: "Sidess",
    category: "client",
    client: "Sidess Luxury Shop",
    sector: "E-commerce · Parfumerie",
    tagline: "Haute parfumerie et fragrances de luxe.",
    description:
      "Vitrine d'une maison de parfumerie de luxe présentant ses collections de parfums et d'extraits, avec une prise de contact par email.",
    role: "Conception et développement du site.",
    highlights: ["Direction artistique luxe", "Animations soignées", "Contact par email"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "EmailJS"],
    liveUrl: "https://slideluxuryshop.vercel.app",
    image: "/projects/sidess.webp",
  },
  {
    slug: "world-changers",
    name: "World Changers & Co",
    shortName: "World Changers",
    category: "client",
    client: "World Changers & Co Sarl",
    sector: "Services · Placement de personnel",
    tagline: "Formation et placement de personnel domestique qualifié à Douala.",
    description:
      "Site d'une entreprise de formation et de placement de personnel domestique, également active dans l'import/export, avec un parcours de demande de profil et de recrutement.",
    role: "Conception et développement du site.",
    highlights: ["Parcours de demande de profil", "Pages recrutement et placement", "Charte de confiance"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://world-changers.vercel.app",
    image: "/projects/world-changers.webp",
  },
  {
    slug: "greencycle",
    name: "GreenCycle Cameroon",
    shortName: "GreenCycle",
    category: "client",
    client: "GreenCycle Cameroon Ltd",
    sector: "Économie circulaire · Recyclage",
    tagline: "Transformer les déchets en produits de valeur.",
    description:
      "Site d'une entreprise camerounaise de recyclage et d'économie circulaire, présentant ses services, son impact environnemental et un espace dédié aux investisseurs.",
    role: "Conception et développement du site.",
    highlights: ["Page impact environnemental", "Espace investisseurs"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/projects/greencycle.webp",
  },
  {
    slug: "yiafri",
    name: "Yiafri",
    category: "client",
    client: "Yiafri",
    sector: "Agence digitale",
    tagline: "Agence de développement logiciel et d'innovation numérique.",
    description: "Site vitrine d'une agence de développement logiciel présentant ses services et ses produits.",
    role: "Conception et développement du site.",
    highlights: ["Présentation des services et des produits", "Animations Framer Motion"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/projects/yiafri.webp",
  },
];

/** Technos à afficher sur une carte de mise en avant. */
export const keyStackOf = (p: Project): readonly string[] => p.keyStack ?? p.stack.slice(0, 4);

/** Nom court du projet, pour les liens compacts. */
export const shortNameOf = (p: Project): string => p.shortName ?? p.name;

export const getProject = (slug: string): Project | undefined => PROJECTS.find((p) => p.slug === slug);

export const APP_PROJECTS = PROJECTS.filter((p) => p.category === "app");
export const CLIENT_PROJECTS = PROJECTS.filter((p) => p.category === "client");
