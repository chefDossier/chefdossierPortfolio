# DESIGN_BRIEF — Portfolio de Mounir (chefdossier-portfolio)

État des lieux complet du site au 16 décembre 2026, rédigé pour le designer UI qui prépare le redesign.
Le designer ne voit pas le code : tout ce qui suit décrit le site tel qu'il est réellement (textes copiés à l'identique, valeurs exactes).

- Site en ligne : https://chefdossier-portfolio.vercel.app
- Langue : **français uniquement** (`<html lang="fr">`), vouvoiement dans les textes.
- Propriétaire : Mountessou Nsangou **Mounir**, développeur full-stack (Next.js / React / Django), basé à Douala (Cameroun).

---

## 0. Règles de contenu à respecter absolument (décisions du propriétaire)

Le redesign ne doit **pas** introduire de contenu faux ou exclu :

- **Formation** : s'arrête à la **Licence Pro Génie Logiciel** (JFN Institute, 2024-2025). **Aucun Master**, ne jamais en mentionner.
- **RÈGLE ABSOLUE — employeur actuel** : son nom ne doit apparaître **nulle part**, en aucun cas (pages, données, métadonnées, textes proposés, maquettes). Le poste s'affiche seulement « 2026 — Présent · Full Stack Developer », sans nom d'entreprise.
- **Yutys** est un projet de **Yiafri**, pas un produit personnel de Mounir : écrire « l'application que je développe », jamais « mon produit » ni « créateur de Yutys ».
- **Positionnement de marque** : « Développeur full-stack · Entrepreneur » (« entrepreneur » est voulu).
- **Positionnement** : développeur **full-stack Next.js / React / Django** d'abord. L'IA et le Green IT sont des orientations, pas des expertises prouvées : ne pas afficher de compétences IA (deep learning, modèles prédictifs…) comme acquises.
- **Projets exclus**, à ne jamais montrer : Helep, Nexora et tout dashboard d'administration, Fiest, Monya Industrie, Jet Hotel, Ads Aura, Alpixn.
- **Aucun chiffre inventé** : pas de faux témoignages, pas de faux compteurs (« 50 clients satisfaits »…), pas de métriques de projet non fournies.
- **Références du CV** : jamais leurs numéros de téléphone sur le site.
- **Positionnement écoconception** : le site affiche publiquement son poids (≈ 230 Ko/page) et son empreinte (≈ 0,025 g CO₂e/visite, note A+). **Le redesign doit rester léger** (voir §7), sinon ces chiffres publiés deviennent faux.

---

## 1. Stack technique

| Élément | Détail |
|---|---|
| Framework | **Next.js 16.2.1**, App Router (dossier `src/app`), Turbopack |
| UI | **React 19.2.4**, Server Components par défaut |
| Langage | **TypeScript 5** en mode `strict` |
| CSS | **Tailwind CSS v4** via `@tailwindcss/postcss`. Configuration « CSS-first » dans `src/app/globals.css` (bloc `@theme`) : **il n'y a pas de `tailwind.config.js`**. Aucun CSS module, aucun styled-components |
| Animations | **Aucune librairie d'animation** (ni Framer Motion, ni GSAP). Uniquement des transitions CSS Tailwind (voir §6) |
| Icônes | **react-icons 5.6** : jeux Feather (`react-icons/fi`, trait fin 2 px, style « outline ») pour presque tout ; Font Awesome 6 (`react-icons/fa6`) pour TikTok, Facebook et X |
| Police | **Geist** (sans-serif) via `next/font/google`, auto-hébergée par Next (aucune requête à Google), sous-ensemble latin, variable CSS `--font-geist-sans` |
| Images | `next/image` (redimensionnement + WebP/AVIF automatiques, chargement paresseux). Seul domaine distant autorisé : `images.unsplash.com` (non utilisé actuellement) |
| Images de partage | Générées par du code (`opengraph-image.tsx`, rendu `next/og` au build), 1200 × 630 px |
| Formulaire | Server Action Next.js + API REST de **Resend** (envoi d'email), sans SDK |
| Gestionnaire de paquets | pnpm 12 |
| Dépendances de production | 4 seulement : `next`, `react`, `react-dom`, `react-icons` |

**Déploiement** : hébergé sur **Vercel**. Chaque push sur la branche `main` du dépôt GitHub `chefDossier/chefdossierPortfolio` déclenche un déploiement automatique. Une CI GitHub Actions lance l'installation, le lint et le build à chaque push. Toutes les pages sont **pré-générées statiquement au build** (aucun rendu serveur à la visite, sauf l'envoi du formulaire). Variable d'environnement nécessaire : `RESEND_API_KEY` (formulaire).

---

## 2. Pages et navigation

### 2.1 Routes

| Route | Rôle | Titre de l'onglet |
|---|---|---|
| `/` | Accueil : message d'accueil + 3 cartes vers les sections + carte contact | Mountessou Nsangou Mounir — Développeur Full Stack |
| `/projects` | Liste des projets : 1 application phare + 7 sites clients | Projets — Mounir |
| `/projects/[slug]` | Fiche détaillée d'un projet (8 fiches générées : `yutys`, `be-bright`, `divine-care`, `she-thrives`, `sidess`, `world-changers`, `greencycle`, `yiafri`) | « [Nom] — Projets — Mounir » |
| `/expertise` | Les 3 domaines d'expertise avec liens vers les projets qui les prouvent + méthode de travail | Expertise — Mounir |
| `/about` | À propos : mission, portrait, compétences, parcours | À propos — Mounir |
| `/contact` | Formulaire de contact + coordonnées directes | Contact — Mounir |
| `/ce-site` | « Comment ce site est construit » : mesures d'écoconception (poids, CO₂e, scores Lighthouse) | Comment ce site est construit — Mounir |
| `/sitemap.xml`, `/robots.txt` | Techniques (référencement) | — |
| Page 404 | **Non personnalisée** (page par défaut de Next.js, texte anglais « 404 This page could not be found. ») | — |

### 2.2 Structure globale (identique sur toutes les pages)

Ordre vertical, dans le layout racine :

1. **En-tête** (`Navigation`), collant en haut (`sticky`).
2. **Contenu de la page**.
3. **Pied de page** (`Footer`).

Particularité technique importante : le `<body>` ne défile pas (`overflow: hidden`). **C'est le `<main>` qui défile**, sur toute la hauteur de l'écran moins l'en-tête (conteneur `h-[100dvh]` en flex colonne). Le pied de page est à l'intérieur de ce `<main>`.

### 2.3 En-tête (toutes les pages)

- Barre **blanche** pleine largeur (`#FFFFFF`), bordure basse `#F3F4F6` (gray-100). Contraste fort avec le reste du site, entièrement noir.
- Contenu centré, largeur max 1280 px, padding 24 px horizontal, 12 px vertical.
- **À gauche** : logo, lien vers `/`. Carré noir 32 × 32 px, coins arrondis 8 px, contenant l'image `/logo.png` en 25 × 25 px (une étoile / astérisque multicolore à branches fines sur fond noir), suivi du mot **« Mounir »** (10 px, graisse 900, majuscules, interlettrage large, noir).
- **À droite** : bouton **hamburger** seul (icône `FiMenu` 18 px, noir), libellé accessible « Ouvrir le menu ». **Pas de liens visibles dans l'en-tête, même sur grand écran.**

### 2.4 Menu (panneau plein écran)

- S'ouvre au clic sur le hamburger : panneau **noir plein écran** qui glisse depuis la droite (`translate-x`, 500 ms, ease-in-out). Se ferme par le bouton X, la touche Échap, ou en cliquant un lien.
- En haut : « Menu » (10 px, graisse 900, majuscules, interlettrage 0,5em, blanc 40 %) à gauche ; bouton X (icône 24 px, blanc, fond rond au survol) à droite, libellé « Fermer le menu ».
- Liens, en colonne, très grands (36 px sur mobile, 60 px dès 768 px, graisse 900), **chacun dans la couleur de sa section** :
  - « Projets » → `/projects`, vert `#00FF66`
  - « Expertise » → `/expertise`, rouge `#FF0033`
  - « À Propos » → `/about`, or `#FFD700`
  - « Contact » → `/contact`, bleu `#0066FF`
  - Survol : opacité 70 %.
- **Il n'y a pas de lien « Accueil »** (on revient à l'accueil par le logo) ni de lien vers `/ce-site` dans le menu.
- En bas : icônes des 8 réseaux (20 px, blanc 60 %, blanc au survol), voir §2.6.

### 2.5 Pied de page (toutes les pages)

Fond noir, bordure haute `#1F1F1F`, padding vertical 80 px, largeur max 1280 px.

1. **Bandeau d'appel** (séparé par une bordure basse `#1F1F1F`) :
   - Titre « **Let’s Build.** » (en anglais ; 36 px mobile / 60 px desktop, graisse 900, majuscules, blanc ; retour à la ligne après « Let’s » sur desktop).
   - Bouton pilule blanc (fond blanc 80 %, blanc plein au survol, texte noir 11 px majuscules) : « **Discutons de votre projet** » + flèche → `/contact`.
2. **Bloc identité + réseaux** (2 colonnes dès 768 px) :
   - Portrait rond 64 px (`/me.webp`, noir et blanc, couleur au survol), bordure `#333`.
   - « **Mounir** » (18 px, graisse 900, majuscules, blanc) et dessous « **Software Engineering** » (10 px, majuscules, gris `#444`, très peu lisible).
   - À droite : les 8 icônes de réseaux (20 px, gris `#333` très sombre, blanc au survol).
3. **Barre du bas** (bordure haute `#1F1F1F`) :
   - « © 2026 Mounir. Tous droits réservés. » (10 px, majuscules, blanc 40 %) — l'année est automatique.
   - Lien vers `/ce-site` : pastille ronde verte 8 px `#10B981` + « **Site écoconçu · ≈ 0,025 g CO₂e par visite** » (10 px, majuscules, blanc 40 %, vert au survol).

### 2.6 Réseaux sociaux (même liste dans le menu et le pied de page, dans cet ordre)

| Nom | Lien | Icône |
|---|---|---|
| LinkedIn | https://www.linkedin.com/in/mo-mounir-70a836300 | `FiLinkedin` |
| GitHub | https://github.com/chefDossier | `FiGithub` |
| Instagram | https://www.instagram.com/momounirchefdoss | `FiInstagram` |
| X | https://x.com/MounirKx | `FaXTwitter` |
| WhatsApp | https://wa.me/237692854104 | `FiMessageCircle` (bulle) |
| TikTok | https://www.tiktok.com/@lifedesigne | `FaTiktok` |
| Facebook | https://www.facebook.com/mounir.chefdossier | `FaFacebook` |
| Email | mailto:mmounirmohamed22@gmail.com | `FiMail` |

Les liens externes s'ouvrent dans un nouvel onglet.

### 2.7 Liens internes principaux

- Tous les boutons d'appel à l'action du site mènent à **`/contact`** (aucun `mailto:` direct, sauf l'icône Email des réseaux et l'adresse affichée sur la page Contact).
- Accueil → cartes vers `/about`, `/projects`, `/expertise`, `/contact`.
- Projets → chaque carte → `/projects/[slug]` ; chaque fiche → lien retour `/projects`.
- Expertise → liens « Voir en pratique » vers des fiches projets.
- `/ce-site` → chaque ligne du tableau renvoie à la page mesurée.

---

## 3. Contenu de chaque page (ordre d'affichage, textes réels)

> Gabarit récurrent des pages intérieures (Projets, Expertise, À propos, Contact, Ce site) : un **en-tête centré** avec, sur la même ligne, un **losange** (carré 64 × 64 px pivoté à 45°, plein, dans la couleur de la section, avec à l'intérieur un « chevron » noir : deux bordures noires de 2 px formant un angle) et le titre H1, puis une grande phrase d'accroche dont la fin est colorée, puis parfois une petite ligne en majuscules grises. Ensuite des sections séparées par des filets horizontaux de la couleur de la section à 10 % d'opacité, et un **bloc d'appel final** centré (phrase + bouton contour).

### 3.1 Accueil `/`

Contenu **écrit en dur** dans `src/app/page.tsx`. Fond noir. Conteneur max 1280 px.

**En-tête (centré ; sur desktop le losange bleu est à droite du texte, sur mobile en dessous)**
- H1 : « **Bienvenue.** » (60 px, graisse 900, blanc)
- Paragraphe (gris `#888`, 18-20 px, léger) : « Découvrez mes projets en cours et mon approche de » puis, à la ligne, en très grand (32 à 64 px selon la largeur, léger, blanc 90 %) : « l’ingénierie **logicielle** » (« logicielle » en bleu `#0066FF`).
- Losange bleu `#0066FF` (64 px, chevron noir).

**Grille de 4 cartes** (1 colonne mobile, 2 dès 768 px, 3 dès 1024 px ; filet `#1F1F1F` au-dessus). Les 3 premières cartes : fond `#111111`, bordure `#1F1F1F`, **coins très arrondis (32 px)**, padding 32 px. Au survol : bordure bleue 50 % et halo bleu. Contenu de chaque carte : icône bleue 40 px en haut à gauche, numéro en haut à droite (10 px, gris `#444`), titre (30 px gras blanc), texte (14 px gris `#888`), 2 étiquettes (9 px gras majuscules, fond `#1A1A1A`, bordure `#262626`, coins 8 px, texte `#666`, bleu au survol de la carte), filet, lien « **Explorer** → » (11 px majuscules, bleu au survol).

| N° | Icône | Titre | Texte | Étiquettes | Lien |
|---|---|---|---|---|---|
| 01 | `FiCode` (chevrons `</>`) | À propos | « Développeur full-stack : du design de l'interface à l'API, jusqu'à la mise en production. » | SOFTWARE · ENGINEERING | `/about` |
| 02 | `FiActivity` (ligne de pouls) | Projets | « Applications complètes et sites livrés pour des entreprises, écoles et ONG. » | APPLICATIONS · CLIENTS | `/projects` |
| 03 | `FiZap` (éclair) | Expertise | « Applications full-stack, sites sur mesure, qualité et mise en production. » | FULL-STACK · PERFORMANCE | `/expertise` |

4e carte, **entièrement cliquable** vers `/contact` : fond bleu plein `#0066FF` (`#0052CC` au survol), coins 32 px, hauteur min 280 px, centrée : icône bulle `FiMessageCircle` 40 px blanche, « **Parlons projet** » (24 px gras), « Disponible pour de nouvelles collaborations. » (14 px, blanc 70 %). Sur desktop, cette carte se retrouve seule sur une 2e ligne (grille de 3).

> Il n'y a sur l'accueil **ni photo, ni nom complet, ni proposition de valeur claire, ni aperçu de projet**.

### 3.2 Projets `/projects`

Contenu des projets : fichier de données `src/data/projects.ts`. Textes de page écrits en dur. Couleur de section : **vert `#00FF66`**.

**En-tête** : losange vert + H1 « **Projets** » ; accroche « Réalisations **sélectionnées.** » (« sélectionnées. » en vert) ; ligne grise majuscules : « **1 application · 7 sites clients** » (calculée automatiquement).

**Section 1 — titre « Application phare. »** (titre 48 px ; il devient « Applications. » s'il y en a plusieurs)
- Intro (bordure gauche verte) : « Un produit complet, de l'architecture à la mise en production : authentification, paiements, temps réel, tests et intégration continue. »
- Comme il n'y a qu'une application, elle s'affiche en **grande carte pleine largeur** : capture à gauche (7/12, remplit toute la hauteur), texte à droite (5/12). Texte : secteur (vert, 10 px majuscules) + badge pilule « **En ligne** » ; nom (48 px) ; **description complète** ; **toutes** les technos en étiquettes ; « **Voir l’étude de cas** ↗ ». Toute la carte est cliquable.

**Section 2 — titre « Réalisations clients. »**
- Intro : « Des sites conçus et livrés pour des entreprises, écoles et ONG, la plupart en production aujourd'hui. »
- Grille de cartes (1 / 2 / 3 colonnes). Carte : bordure verte 10 % (50 % au survol), **coins droits**, capture en haut (ratio 16:10, cadrée en haut, opacité 80 % → 100 % et zoom 1,02 au survol), puis « 0X. [secteur] » + badge « En ligne » si le site a un lien, nom (30 px), accroche (14 px), **4 premières technos** en étiquettes, « **Voir le projet** ↗ ». Toute la carte est cliquable.

**Bloc final** : « Un projet de site ou d’application ? Parlons-en. » + bouton contour vert « **Démarrer une collaboration** → » (`/contact`).

### 3.3 Les 8 projets (données complètes, `src/data/projects.ts`)

Toutes les captures sont des **captures d'écran de la page d'accueil** de chaque site, en **WebP 1440 × 900 px** (ratio 16:10), dans `public/projects/`.

**1. Yutys** — catégorie *Application* — `/projects/yutys`
- Secteur : « Food-tech · Marketplace »
- Accroche : « Plateforme internationale de repas faits maison, multi-devises. »
- Description : « Yutys met en relation des cuisiniers amateurs (Payu), des clients (Yu) et des livreurs (Deliver). Les cuisiniers publient leurs plats, les clients commandent et paient via un portefeuille intégré, et les livreurs prennent en charge les livraisons, le tout avec une dimension sociale (abonnés, amis, notifications en temps réel). »
- Mon rôle : « Conception et développement full-stack : frontend Next.js et API Django REST. »
- Points clés : « Trois rôles métier (client, vendeur, livreur) avec parcours dédiés » · « Architecture frontend en domaines (Clean Architecture) : entités, ports, règles et cas d'usage isolés de React » · « Interface bilingue français / anglais (next-intl) » · « Portefeuille, commandes, livraisons, notations et notifications temps réel (WebSocket) » · « Qualité outillée : TypeScript strict, tests Vitest et pytest, CI GitHub Actions (lint, typecheck, tests, build) » · « Backend Django REST découpé en 9 applications, conteneurisé avec Docker »
- Stack : Next.js 16, TypeScript, TanStack Query, Zustand, Zod, Django REST, PostgreSQL, Channels, Celery, Redis, Docker
- Lien : https://yutysfrontend.vercel.app — pas de lien vers le code (dépôt privé)
- Image : `/projects/yutys.webp` — interface sombre, titre « Des repas faits maison, partout dans le monde. » avec dégradé orange/vert, carte orange à droite.

**2. Be Bright Bilingual Academy** — *Réalisation client* — `/projects/be-bright`
- Client : Be Bright Bilingual Academy · Secteur : « Éducation »
- Accroche : « Le site officiel d'une école bilingue. »
- Description : « Site institutionnel présentant l'école, ses services et son équipe, avec les informations d'admission et de frais de scolarité, un blog, une galerie et un annuaire des élèves (yearbook). »
- Mon rôle : « Conception et développement du site. »
- Points clés : « Pages admissions et frais de scolarité » · « Blog et galerie » · « Yearbook des promotions »
- Stack : Next.js, TypeScript, Tailwind CSS, Framer Motion
- Lien : https://www.bebrightbilingualacademy.com
- Image : `/projects/be-bright.webp` — bandeau photo d'un couloir d'école, voile bleu nuit, titre blanc et rouge, boutons rouges.

**3. Divine Care Foundation** — *Réalisation client* — `/projects/divine-care`
- Client : Divine Care Foundation · Secteur : « ONG · Humanitaire »
- Accroche : « Le site d'une fondation humanitaire, pensé pour mobiliser. »
- Description : « Site présentant la fondation, ses actions et son impact, avec un hub d'actualités, un parcours d'engagement pour les bénévoles et une page de dons. »
- Mon rôle : « Conception et développement du site. »
- Points clés : « Page de dons » · « Hub d'actualités » · « Formulaires de contact par email » · « Chiffres d'impact animés »
- Stack : Next.js, TypeScript, Tailwind CSS, Framer Motion, EmailJS
- Lien : https://www.divinecarefoundation.org
- Image : `/projects/divine-care.webp` — photo (soignante et mère avec bébé) sous voile vert, titre blanc centré, bouton vert anis.

**4. SHE thrives International** — *Réalisation client* — `/projects/she-thrives`
- Client : SHE thrives International · Secteur : « ONG · Autonomisation des femmes »
- Accroche : « Empowering Women. Building Nations. »
- Description : « Site bilingue d'une organisation dédiée à l'autonomisation des femmes, présentant ses missions et ses événements. »
- Mon rôle : « Conception et développement du site. »
- Points clés : « Site bilingue (i18next) » · « Page événements » · « Formulaires validés »
- Stack : React, Vite, React Router, i18next, Tailwind CSS
- Lien : https://shethriveinternational.org
- Image : `/projects/she-thrives.webp` — fond violet, titre serif blanc et rose, compteurs 500+ / 100+ / 3+.

**5. Sidess Luxury Shop** — *Réalisation client* — `/projects/sidess`
- Client : Sidess Luxury Shop · Secteur : « E-commerce · Parfumerie »
- Accroche : « Haute parfumerie et fragrances de luxe. »
- Description : « Vitrine d'une maison de parfumerie de luxe présentant ses collections de parfums et d'extraits, avec une prise de contact par email. »
- Mon rôle : « Conception et développement du site. »
- Points clés : « Direction artistique luxe » · « Animations soignées » · « Contact par email »
- Stack : Next.js, TypeScript, Tailwind CSS, Framer Motion, EmailJS
- Lien : https://slideluxuryshop.vercel.app (l'adresse dit « slide », le nom de la marque est bien « Sidess »)
- Image : `/projects/sidess.webp` — fond crème, grand titre serif noir « The imprint of an invisible emotion. », flacon de parfum doré sur fond noir à droite.

**6. World Changers & Co** — *Réalisation client* — `/projects/world-changers`
- Client : World Changers & Co Sarl · Secteur : « Services · Placement de personnel »
- Accroche : « Formation et placement de personnel domestique qualifié à Douala. »
- Description : « Site d'une entreprise de formation et de placement de personnel domestique, également active dans l'import/export, avec un parcours de demande de profil et de recrutement. »
- Mon rôle : « Conception et développement du site. »
- Points clés : « Parcours de demande de profil » · « Pages recrutement et placement » · « Charte de confiance »
- Stack : Next.js, TypeScript, Tailwind CSS, Framer Motion
- Lien : https://world-changers.vercel.app
- Image : `/projects/world-changers.webp` — fond blanc cassé, grand titre serif noir avec « de confiance. » en vert italique, photo d'une femme avec tablette.

**7. GreenCycle Cameroon** — *Réalisation client* — `/projects/greencycle`
- Client : GreenCycle Cameroon Ltd · Secteur : « Économie circulaire · Recyclage »
- Accroche : « Transformer les déchets en produits de valeur. »
- Description : « Site d'une entreprise camerounaise de recyclage et d'économie circulaire, présentant ses services, son impact environnemental et un espace dédié aux investisseurs. »
- Mon rôle : « Conception et développement du site. »
- Points clés : « Page impact environnemental » · « Espace investisseurs »
- Stack : Next.js, TypeScript, Tailwind CSS
- Lien : **aucun** (pas de badge « En ligne », pas de bouton « Voir le site »)
- Image : `/projects/greencycle.webp` — fond blanc cassé, titre vert foncé « Transforming Waste Into Opportunity », panneau « Our Core Impact ». Capture fournie plus large que 16:10 : **complétée par des bandes de la couleur du fond en haut et en bas**.

**8. Yiafri** — *Réalisation client* — `/projects/yiafri`
- Client : Yiafri · Secteur : « Agence digitale »
- Accroche : « Agence de développement logiciel et d'innovation numérique. »
- Description : « Site vitrine d'une agence de développement logiciel présentant ses services et ses produits. »
- Mon rôle : « Conception et développement du site. »
- Points clés : « Présentation des services et des produits » · « Animations Framer Motion »
- Stack : Next.js, TypeScript, Tailwind CSS, Framer Motion
- Lien : **aucun**
- Image : `/projects/yiafri.webp` — fond blanc, titre noir « Unleashing the Boundless Power of Creativity » (dégradé orange/vert), composition de formes géométriques colorées. **Également complétée par des bandes blanches** en haut et en bas.

> Aucun projet n'a de lien vers son code source (`repoUrl` vide partout) : le bouton « Code source » prévu dans la fiche ne s'affiche donc jamais.

### 3.4 Fiche projet `/projects/[slug]`

Même gabarit pour les 8 projets, couleur verte `#00FF66`. Pas de losange sur cette page.

1. Lien retour « ← **Tous les projets** » (11 px majuscules, blanc 50 %, vert au survol).
2. **En-tête aligné à gauche** :
   - Sur-titre vert (10 px majuscules) : « **Application** · [secteur] » ou « **Réalisation client** · [secteur] »
   - H1 : nom du projet (très grand : 48 à 96 px selon la largeur, gras)
   - Accroche (20 px, léger, blanc 70 %)
   - Si client : « Réalisé pour **[client]** » (14 px)
   - Si lien : bouton plein vert, texte noir, « **Voir le site** ↗ » (nouvel onglet ; blanc au survol)
3. **Capture** pleine largeur (max 1232 px), ratio 16:10, bordure verte 20 %, chargée en priorité.
4. **Contenu** sur 2 colonnes (7/12 + 5/12) :
   - Gauche : « **Le projet** » (sur-titre vert) + description (18 px) ; « **Points clés** » + liste, chaque point avec une bordure gauche verte.
   - Droite : encadré « **Mon rôle** » + texte ; encadré « **Stack** » + toutes les technos en étiquettes.
5. **Bloc final** : « Besoin d'un projet similaire ? » + bouton contour vert « **Discutons-en** → » (`/contact`).

### 3.5 Expertise `/expertise`

Contenu écrit en dur dans `src/app/expertise/page.tsx` (les liens de preuve pointent vers les projets). Couleur : **rouge `#FF0033`**.

**En-tête** : losange rouge + H1 « **Expertise** » ; accroche « Du besoin à la **mise en ligne.** » ; ligne grise : « DÉVELOPPEMENT FULL-STACK NEXT.JS · REACT · DJANGO ».

**3 sections alternées** (texte 7/12 + carré 5/12 ; le carré passe à gauche une fois sur deux ; la 2e section a un fond rouge à 2 %). Le carré est un **grand carré vide** (bordure rouge 20 %, fond rouge 5 %) avec **une seule icône rouge de 80 px au centre**. Chaque section : numéro rouge, titre (48 px), texte avec bordure gauche rouge, technos en étiquettes rouges, puis « **VOIR EN PRATIQUE** » + liens vers projets (avec flèche).

| N° | Titre | Texte | Technos | Icône du carré | Voir en pratique |
|---|---|---|---|---|---|
| 01 | Applications web full-stack | « Des applications complètes, du frontend à l'API : authentification, rôles utilisateurs, paiements et portefeuille, notifications en temps réel, interface multilingue. » | Next.js, React, TypeScript, Django REST, PostgreSQL | `FiLayers` (piles) | Yutys |
| 02 | Sites pour entreprises et organisations | « Des sites rapides, responsives et soignés pour des entreprises, écoles et ONG : présentation de l'activité, formulaires de contact, dons, blog, contenus bilingues. » | Next.js, React, TypeScript, Tailwind CSS, Framer Motion | `FiMonitor` (écran) | Be Bright Bilingual Academy, Divine Care Foundation, SHE thrives International, World Changers & Co |
| 03 | Qualité et mise en production | « Un code fiable et maintenable : typage strict, validation des données, tests automatisés, intégration continue, conteneurisation et déploiement. » | TypeScript strict, Zod, Vitest, pytest, GitHub Actions, Docker | `FiShield` (bouclier) | Yutys |

**Section « Ma méthode »** (titre centré 30 px), 3 cases en ligne (bordure rouge 10 %) :
- 01 — **Comprendre le besoin** — « Objectifs, utilisateurs et contraintes avant la première ligne de code. »
- 02 — **Développer par itérations** — « Des livraisons régulières pour valider chaque étape avec vous. »
- 03 — **Tester et mettre en ligne** — « Vérifications, déploiement et suivi après la mise en production. »

**Bloc final** : « Un site ou une application à construire ? Parlons de votre projet. » + bouton contour rouge « **Démarrer une collaboration** → ».

### 3.6 À propos `/about`

Contenu écrit en dur dans `src/app/about/page.tsx`. Couleur : **or `#FFD700`**.

**En-tête** : losange or + H1 « **À Propos** » ; sous-titre (H2) « L’Équilibre ***Technique.*** » (« Technique. » en or, **italique, police serif du système** — aucune police serif n'est chargée) ; ligne grise : « ENGINEERING THE FUTURE » (en anglais).

**Section « Mission. »** (2 colonnes) :
- Gauche : H2 « **Mission.** » (48 px) + citation en italique avec bordure gauche or : « « Ma mission est de prouver que l’intelligence artificielle la plus puissante peut aussi être la plus sobre. » » (ce texte parle d'IA, en décalage avec le positionnement full-stack).
- Droite : **portrait** `/me.webp` dans un cadre carré **incliné de 3°** (bordure or 20 %, fond or 5 %), photo en **noir et blanc**, couleur au survol. La photo (277 × 500 px, recadrée serré sur le visage, casquette et main sur la tempe) est **provisoire et de faible résolution** : un vrai portrait professionnel est attendu.

**Compétences** : 3 cartes (bordure or 10 % → 50 % au survol), icône or 80 px, titre « 0X. [catégorie] » (10 px majuscules or), liste grise :
- 01. **Frontend & Mobile** (icône `FiCode`) : React & Next.js · TypeScript · Tailwind CSS · Flutter & React Native
- 02. **Backend & API** (icône `FiCpu`) : Django & Django REST · Laravel · Node.js · API REST & temps réel
- 03. **Données & Qualité** (icône `FiZap`) : PostgreSQL & MySQL · Tests (Vitest, pytest) · CI/CD GitHub Actions · Docker

**Parcours** (liste verticale ; période à gauche 3/12 en or majuscules, titre 24 px léger + texte à droite) :
| Période | Titre | Texte |
|---|---|---|
| 2026 — PRÉSENT | Full Stack Developer | Conception et développement d'applications web et mobiles full-stack. |
| 2024 — 2025 | Licence Pro Génie Logiciel — JFN Institute | Approfondissement en architecture logicielle et développement d'applications. |
| 2024 — 2025 | Stagiaire développeur — Estuaire Emploi, Douala | Réalisation d'une plateforme de BTP et d'un site web. |
| 2023 | Stagiaire informaticien — Avenir Voyage, Bafoussam | Développement d'une plateforme de gestion des réservations. |
| 2022 — 2024 | BTS Génie Logiciel — ISG / ISSAD Douala | Fondamentaux du développement logiciel et des bases de données. |

(Expérience et formation sont mélangées dans la même liste, sans distinction visuelle.)

**Bloc final** : « Construisons ensemble une » / « ***ingénierie responsable.*** » (italique serif, or) + bouton contour or « **Démarrer un projet** → ».

> Le bouton « Télécharger CV » a été retiré volontairement (en attente d'un CV PDF sans les numéros des références).

### 3.7 Contact `/contact`

Page dans `src/app/contact/page.tsx`, formulaire dans `src/components/contact/ContactForm.tsx`. Couleur : **bleu `#0066FF`**.

**En-tête** : losange bleu + H1 « **Contact** » ; accroche « Parlons de votre **projet.** ».

**Corps** (2 colonnes dès 1024 px : formulaire 7/12, encadrés 5/12) :
- **Formulaire** — voir §6.3.
- **Encadré 1** : icône horloge bleue, « **DÉLAI DE RÉPONSE** », « Je réponds en général sous 48 heures, avec une première estimation. »
- **Encadré 2** : « **VOUS PRÉFÉREZ ÉCRIRE DIRECTEMENT ?** », puis lien email (icône enveloppe) « mmounirmohamed22@gmail.com » et lien « WhatsApp » (icône bulle, nouvel onglet).

Pas de bloc final sur cette page.

### 3.8 Ce site `/ce-site`

Page dans `src/app/ce-site/page.tsx`, chiffres dans `src/data/sustainability.ts`. Couleur : **émeraude `#10B981`**.

**En-tête** : losange émeraude + H1 « **Ce site** » ; accroche « Sobre par **conception.** » ; paragraphe : « Je défends un numérique plus léger. Ce portfolio en est la démonstration : voici ce qu'il pèse, ce qu'il émet, et comment il a été construit. »

**Chiffres clés** — sur-titre « MESURÉ EN PRODUCTION LE 16 DÉCEMBRE 2026 », 4 cartes (grand chiffre 48 px blanc, libellé émeraude majuscules, note grise) :
- « **230 Ko** » — par page en moyenne — « La moyenne du web dépasse 2 Mo. »
- « **≈ 0,025 g** » — de CO₂e par visite — « Soit environ 25 g pour 1 000 visites. »
- « **A+** » — note Website Carbon — « Plus léger que 96 % des pages testées. »
- « **0** » — traceur ou cookie — « Aucun outil d'analyse ni service tiers. »
- Puis 4 scores Lighthouse mobile (chiffre émeraude + libellé) : **100** Performance, **95** Accessibilité, **100** Bonnes pratiques, **100** SEO.

**« Page par page. »** — tableau (Page / Poids / Requêtes / CO₂e par visite) :
| Page | Poids | Requêtes | CO₂e |
|---|---|---|---|
| Accueil | 213 Ko | 17 | 0,023 g |
| Projets | 272 Ko | 20 | 0,029 g |
| Fiche projet (Yutys) | 246 Ko | 17 | 0,026 g |
| Expertise | 213 Ko | 16 | 0,023 g |
| À propos | 223 Ko | 17 | 0,024 g |
| Contact | 213 Ko | 17 | 0,023 g |

Note dessous : « Répartition moyenne d'une page : JavaScript 165 Ko, police 29 Ko, HTML 10 Ko, CSS 7 Ko, images 0 à 60 Ko. Le préchargement des pages liées ajoute environ 26 Ko. »

**« Ce que j'ai fait. »** — 6 blocs (titre gras + texte, bordure gauche émeraude), en 3 colonnes :
- **Pages générées à l'avance** — « Toutes les pages sont pré-rendues au build : aucun calcul serveur à chaque visite, seulement des fichiers statiques servis depuis un CDN. »
- **Une seule police, auto-hébergée** — « Geist, servie depuis le site lui-même (aucune requête vers Google Fonts). Une seconde police inutilisée a été supprimée : −23 Ko par visite (52 → 29 Ko). »
- **Images légères** — « Captures en WebP (40 à 80 Ko), redimensionnées automatiquement à la taille d'affichage et chargées seulement quand elles deviennent visibles. »
- **Zéro traceur** — « Aucun outil d'analyse, aucun cookie, aucun script publicitaire, aucune vidéo, aucun service tiers chargé dans la page. »
- **Rendu sobre** — « Pas de flou ni d'animation infinie (coûteux pour le processeur graphique), transitions limitées aux couleurs, et respect du réglage système « réduire les animations ». »
- **Code sans superflu** — « Quatre dépendances seulement en production, CSS sans code mort (8,2 → 7,4 Ko), formulaire de contact sans bibliothèque d'envoi. »

**« Ce qui reste à améliorer. »** — 3 paragraphes précédés d'un tiret :
- « Le JavaScript du framework (Next.js et React, environ 165 Ko) représente plus des deux tiers du poids de chaque page. Le réduire davantage demanderait de changer de technologie. »
- « L'hébergeur (Vercel) n'est pas reconnu comme alimenté par des énergies renouvelables par la Green Web Foundation : l'estimation utilise donc l'intensité carbone moyenne du réseau électrique. »
- « Les liens visibles préchargent les pages correspondantes (environ 26 Ko au total) pour une navigation instantanée : un compromis assumé entre sobriété et confort. »
- Puis un bloc dépliable « **MÉTHODE DE MESURE** » : « Chrome sans cache, écran 1440 × 900, chargement de chaque page en production jusqu'à 2 secondes sans activité réseau, octets réellement transférés (compressés), médiane de 3 passages. Émissions estimées par Website Carbon (modèle Sustainable Web Design), pour un hébergement non vert. »

**Bloc final** : « Vous voulez un site rapide, léger et durable ? » + bouton contour émeraude « **Parlons-en** → ».

### 3.9 Images de partage (aperçu LinkedIn / WhatsApp, générées par code)

- **Par défaut** (toutes les pages sauf fiches projets) : fond noir, losange bleu `#0066FF` + « PORTFOLIO » (gris, majuscules espacées), « **Mounir.** » très grand, « Développeur Full Stack » en bleu, filet, en bas « Next.js · React · Django » à gauche et « chefdossier-portfolio.vercel.app » à droite.
- **Par projet** : même composition en vert `#00FF66` : sur-titre « RÉALISATION CLIENT · ONG · HUMANITAIRE » (exemple), nom du projet, accroche, en bas « Mounir — Développeur Full Stack » et les 3 premières technos.
- Police : police par défaut de `next/og` (pas Geist), une seule graisse.

### 3.10 Provenance du contenu (récapitulatif)

| Contenu | Source |
|---|---|
| Projets (8) | `src/data/projects.ts` (tableau TypeScript typé) |
| Réseaux sociaux, email | `src/data/socials.ts` |
| Chiffres d'écoconception, pratiques, limites | `src/data/sustainability.ts` |
| Nom, titre, description du site, URL | `src/config/site.ts` |
| Types de projet du formulaire, limites, messages d'erreur | `src/lib/contact.ts` |
| Textes de l'accueil, À propos (compétences, parcours), Expertise (domaines, méthode), Contact, intros des sections | **écrits en dur dans les fichiers de page** |
| Images | `public/` (fichiers statiques) |

Aucun CMS, aucun fichier JSON ou Markdown.

### 3.11 Fichiers image présents (`public/`)

| Fichier | Taille | Usage |
|---|---|---|
| `/logo.png` | 64 × 60 px, 6,5 Ko, fond transparent | Logo de l'en-tête (étoile multicolore) |
| `/me.webp` | 277 × 500 px, 15 Ko | Portrait : page À propos (grand) et pied de page (rond 64 px). Provisoire, basse résolution |
| `/projects/*.webp` | 1440 × 900 px, 40 à 62 Ko chacune | Captures des 8 projets |
| `src/app/favicon.ico` | 250 Ko | Favicon (par défaut, non retravaillé, très lourd) |

Aucune illustration, aucun SVG décoratif, aucune vidéo. Les seuls éléments graphiques sont les losanges (en CSS) et les icônes Feather.

---

## 4. Système visuel actuel

### 4.1 Où c'est défini

- `src/app/globals.css` : variables `:root` et bloc `@theme inline` (Tailwind v4). Ne définit que le fond, le texte, la police et la barre de défilement.
- **Tout le reste est écrit directement en classes Tailwind dans chaque composant**, avec des valeurs hexadécimales en dur (`text-[#00FF66]`, `bg-[#111111]`…). Il n'y a **pas de tokens** de couleur d'accent, d'espacement ou de typographie : chaque page répète ses valeurs.

### 4.2 Thème

- **Un seul thème, sombre.** Pas de thème clair, pas de bascule, pas de prise en compte de `prefers-color-scheme`.
- Seule exception : la barre d'en-tête, **blanche**.

### 4.3 Couleurs (valeurs exactes)

**Base**
| Rôle | Valeur |
|---|---|
| Fond du `body` (`--background`) | `#050505` |
| Fond des pages (`bg-black`) | `#000000` |
| Texte principal (`--foreground`) | `#F9FAFB` |
| Fond des cartes de l'accueil | `#111111` |
| Fond des étiquettes de l'accueil | `#1A1A1A` |
| Filets / bordures neutres | `#1F1F1F`, `#262626`, `#333333` |
| En-tête | `#FFFFFF`, bordure `#F3F4F6` |

**Gris de texte** : `#888888` (paragraphes accueil), `#666666` (étiquettes accueil), `#444444` (numéros, sous-titre du pied de page), `#333333` (icônes du pied de page) ; et blanc avec opacité : 90 %, 80 %, 70 %, 60 %, 50 %, 40 %, 30 %.

**Une couleur d'accent par section** (utilisée pleine, et à 2 %, 5 %, 10 %, 20 %, 30 %, 40 %, 50 %, 60 %, 70 % d'opacité pour fonds, bordures et étiquettes) :
| Section | Couleur |
|---|---|
| Accueil, Contact | bleu `#0066FF` (survol de la carte contact : `#0052CC`) |
| Projets, fiches projets | vert néon `#00FF66` |
| Expertise | rouge `#FF0033` |
| À propos | or `#FFD700` |
| Ce site (écoconception) | émeraude `#10B981` |
| Messages d'erreur du formulaire | rose `#FF4D6D` |

La couleur de sélection de texte suit l'accent de la page (20 à 30 % d'opacité).

### 4.4 Typographie

- **Police unique : Geist** (sans-serif géométrique moderne), avec repli `ui-sans-serif, system-ui`. Lissage antialiasé.
- **Exception** : 2 mots en **italique serif** sur la page À propos (`font-serif` = police serif *du système*, donc rendu différent selon l'appareil : Times, Georgia…).
- Graisses utilisées : 300 (light), 400, 700 (bold), 900 (black).
- Tailles (Tailwind) :

| Usage | Taille |
|---|---|
| Titre de fiche projet | `clamp(3rem, 8vw, 6rem)` = 48 à 96 px |
| Accroches d'en-tête | `clamp(2rem, 5vw, 4rem)` = 32 à 64 px, light, interlettrage serré |
| H1 de page | 60 px (`text-6xl`) ; 48 px sur mobile pour « Ce site » |
| Titres de section | 48 px (`text-5xl`), 36 px (`text-4xl`), 30 px (`text-3xl`) |
| Titres de carte | 30 px, 24 px |
| Texte courant | 18 px (`text-lg`), 16 px, 14 px (`text-sm`) |
| Micro-libellés (sur-titres, étiquettes, boutons) | **9, 10, 11, 12 px**, gras, MAJUSCULES, interlettrage très large (0,2 à 0,5em) |

- Interlettrage : `tracking-tighter` (−0,05em) sur les grands titres ; `tracking-widest` / `[0.2em]` / `[0.3em]` / `[0.5em]` sur les micro-libellés.

### 4.5 Espacements et mise en page

- Conteneur : largeur max **1280 px** (`max-w-7xl`), centré, marges latérales **24 px**. Contenus plus étroits : 1024 px (`max-w-5xl`), 896 px (`4xl`), 672 px (`2xl`).
- En-têtes de page : 128 px en haut, 96 px en bas.
- Sections : **96 px** de padding vertical, séparées par un filet de 1 px.
- Blocs d'appel finaux : 160 px (ou 128 px) de padding vertical.
- Grilles : 12 colonnes sur desktop (découpage 7/5 récurrent), espacements de 24, 32 et 64 px.
- Cartes : padding 32 px (40 px pour les compétences, 48 px pour la grande carte projet).

### 4.6 Arrondis (incohérents)

| Élément | Arrondi |
|---|---|
| Cartes de l'accueil | **32 px** (`rounded-[2rem]`) |
| Toutes les autres cartes, encadrés, boutons contour, champs | **0** (angles droits) |
| Étiquettes de technos | 2 px (`rounded-sm`) ; 8 px sur l'accueil |
| Logo, bouton hamburger | 8 px |
| Badge « En ligne », bouton du pied de page, portrait du pied de page, bouton fermer du menu | pilule / rond |

### 4.7 Ombres et effets

- **Une seule ombre** : halo bleu au survol des cartes de l'accueil, `0 0 30px -10px rgba(0,102,255,0.3)`.
- Pas de dégradés, pas de flou (supprimés volontairement pour la sobriété), pas de textures, pas d'illustrations.
- Photos en noir et blanc par défaut (portrait), couleur au survol.

---

## 5. Composants

### 5.1 Composants React réutilisables (fichiers dédiés)

| Composant | Fichier | Rôle / variantes |
|---|---|---|
| `Navigation` | `src/components/navigation/Navigation.tsx` | En-tête blanc + panneau de menu plein écran. Seul composant interactif côté navigateur (état ouvert/fermé). |
| `Footer` | `src/components/navigation/Footer.tsx` | Pied de page (bandeau « Let’s Build. », identité, réseaux, copyright, badge écoconception). |
| `ContactForm` | `src/components/contact/ContactForm.tsx` | Formulaire de contact. Contient deux sous-composants internes : `Field` (libellé + champ + message d'erreur) et `SubmitButton` (état normal / « Envoi en cours… »). 3 états d'affichage : formulaire, formulaire avec erreurs, message de succès. |

### 5.2 Composants internes à une page

| Composant | Page | Variantes |
|---|---|---|
| `ProjectCard` | `/projects` | Carte de grille : avec/sans capture, avec/sans badge « En ligne » |
| `FeaturedProjectCard` | `/projects` | Grande carte horizontale (utilisée quand une section n'a qu'un projet) |
| `ProjectSection` | `/projects` | Titre + intro + grille (ou carte phare) |

### 5.3 Motifs répétés mais **non factorisés** (recopiés dans chaque page)

- **En-tête de page à losange** (losange + H1 + accroche colorée + ligne grise) : 5 copies (Projets, Expertise, À propos, Contact, Ce site) qui ne diffèrent que par la couleur et les textes. L'accueil a sa propre variante.
- **Bloc d'appel final** (phrase + bouton contour coloré, texte et fond s'inversent au survol) : 5 copies.
- **Boutons** :
  - *Contour* (bordure 1 px couleur d'accent, texte 12 px majuscules interlettré, padding 24 × 48 px ; au survol fond plein couleur + texte noir) — tous les CTA de fin de page.
  - *Plein* (fond couleur, texte noir ou blanc, 11 px majuscules) — « Voir le site », « Envoyer le message ».
  - *Pilule blanche* — pied de page.
  - *Lien texte avec flèche* (11 px majuscules) — « Explorer », « Voir le projet », « Tous les projets ».
- **Étiquette de techno** (bordure couleur 20 %, texte couleur 60-70 %, 9-10 px majuscules).
- **Sur-titre** (10 px, gras, majuscules, interlettrage 0,3em, couleur d'accent).
- **Paragraphe à bordure gauche** colorée de 2 px.
- **Encadré à bordure fine** (bordure couleur 10 %, padding 32 px).
- **Carte statistique** et **tableau** (page Ce site uniquement).

---

## 6. Comportement

### 6.1 Responsive

Points de rupture Tailwind utilisés : **640 px** (`sm`, rarement), **768 px** (`md`), **1024 px** (`lg`). Approche mobile-first.

| Zone | Mobile (< 768 px) | Tablette (768-1023 px) | Desktop (≥ 1024 px) |
|---|---|---|---|
| En-tête | Identique partout : logo + hamburger | idem | idem (pas de liens visibles) |
| Menu | Liens 36 px | Liens 60 px, padding 48 px | idem |
| Accueil – en-tête | Texte puis losange **en dessous** | Losange **à droite** | idem |
| Accueil – cartes | 1 colonne | 2 colonnes | 3 colonnes (carte contact seule sur la 2e ligne) |
| H1 des pages | **60 px fixe** (pas de réduction, risque de débordement sur petits écrans) | 60 px | 60 px |
| Projets – carte phare | Capture au-dessus, texte dessous | idem | Capture à gauche (7/12), texte à droite (5/12) |
| Projets – grille | 1 colonne | 2 colonnes | 3 colonnes |
| Fiche projet | 1 colonne (encadrés « Mon rôle »/« Stack » sous le texte) | idem | 2 colonnes 7/5 |
| Expertise | Texte puis carré icône, l'un sous l'autre ; « Ma méthode » en 1 colonne | « Ma méthode » en 3 colonnes | Sections en 2 colonnes alternées |
| À propos | Mission puis portrait ; compétences en 1 colonne ; parcours : période au-dessus du titre | Compétences en 3 colonnes ; parcours période à gauche | Mission/portrait côte à côte |
| Contact | Formulaire puis encadrés ; Nom et Email l'un sous l'autre | Nom/Email côte à côte | Formulaire 7/12 + encadrés 5/12 |
| Ce site | Chiffres en 1 colonne ; tableau défilable horizontalement | 2 colonnes | 4 colonnes ; pratiques en 3 colonnes |
| Pied de page | Tout empilé et centré | 2 colonnes (identité / réseaux) | idem |

Unité de hauteur `100dvh` (s'adapte aux barres d'adresse mobiles).

### 6.2 Animations et interactions existantes

Toutes en CSS (transitions Tailwind), **aucune animation au défilement, aucune animation d'entrée, aucune animation continue** :
- Menu : glissement depuis la droite, 500 ms.
- Survols : changements de couleur (liens, boutons, bordures), 150 à 300 ms.
- Captures de projets : opacité 80 % → 100 % et zoom ×1,02, 500 ms.
- Portraits : noir et blanc → couleur, 500-700 ms.
- Cartes de l'accueil : bordure bleue + halo, 300 ms.
- Préférence système « réduire les animations » : toutes les durées sont ramenées à ~0.
- Navigation entre pages : instantanée (les pages liées sont préchargées en arrière-plan quand leur lien est visible).
- Accessibilité : menu fermable avec Échap, libellés sur les boutons-icônes, focus visible par défaut du navigateur (pas de style de focus personnalisé).

### 6.3 Formulaire de contact

**Champs** (fond blanc 3 %, bordure blanc 15 %, bordure bleue au focus, bordure rouge si erreur ; libellés 10 px majuscules au-dessus) :
| Libellé | Type | Règles |
|---|---|---|
| Nom | texte | obligatoire, 100 caractères max |
| Email | email | obligatoire, format valide, 200 max |
| Type de projet | liste déroulante : « Choisissez… » (désactivé) puis « Site vitrine », « Application web », « Refonte d'un site existant », « Autre » | obligatoire |
| Votre projet | zone de texte 7 lignes, placeholder « Objectifs, fonctionnalités attendues, délais… » | 10 à 5 000 caractères |

Bouton : « **Envoyer le message** » + icône avion en papier (fond bleu, blanc au survol) ; pendant l'envoi : « **Envoi en cours…** », désactivé.

**À l'envoi** (côté serveur) :
1. Anti-spam invisible : un champ piège caché et un délai minimal de 3 secondes. Un robot reçoit une fausse confirmation.
2. Validation. Si erreur : bandeau rouge en haut « **Certains champs sont à corriger.** » + message sous chaque champ fautif, **les saisies sont conservées**. Messages : « Indiquez votre nom. », « Indiquez votre adresse email. », « Cette adresse email ne semble pas valide. », « Choisissez un type de projet. », « Décrivez votre projet en 10 caractères minimum. », « 5000 caractères maximum. », « 100 caractères maximum. »
3. Envoi d'un email texte à Mounir via Resend (objet « Portfolio — [type] — [nom] », réponse directe possible au visiteur).
4. **Succès** : le formulaire est remplacé par un encadré bleu : icône coche, « **Message envoyé.** », « Merci ! Je vous réponds en général sous 48 heures. »
5. **Échec technique** : bandeau « Le formulaire est momentanément indisponible. Écrivez-moi directement à mmounirmohamed22@gmail.com. »

Le formulaire fonctionne aussi sans JavaScript.

---

## 7. Contraintes et points faibles

### 7.1 Contraintes techniques (ce qui est difficile ou coûteux à changer)

1. **Budget de poids (contrainte n° 1).** Le site publie ses propres mesures (≈ 230 Ko/page, A+, 0,025 g CO₂e). Toute maquette doit pouvoir s'implémenter **sans alourdir sensiblement** :
   - **Illustrations SVG** : oui, idéal, à condition qu'elles soient **légères** (quelques Ko chacune, formes simples, pas de SVG exporté d'un logiciel avec des milliers de points) et réutilisées.
   - **Animations** : privilégier des **animations CSS** (transform/opacity, courtes, déclenchées une fois). Une librairie comme Framer Motion ajouterait environ 30 à 50 Ko de JavaScript par page (+15 à 20 %) : à éviter ou à justifier. Pas d'animation en boucle infinie, pas de parallaxe lourde, pas de flou (`backdrop-blur`), pas de vidéo, pas de Lottie lourd.
   - **Polices** : une seule famille (Geist) aujourd'hui. Ajouter une police (par exemple une serif d'affichage) coûte environ 20 à 40 Ko : possible mais à limiter à **une** police supplémentaire, avec peu de graisses.
   - **Images** : WebP, dimensions raisonnables. Les visuels « mis en scène » (mockups d'écran, navigateur, téléphone) doivent idéalement être des **cadres en CSS/SVG autour des captures existantes**, plutôt que de nouvelles images lourdes.
   - Tout changement notable impose de re-mesurer et de mettre à jour la page `/ce-site`.
2. **Le défilement se fait dans `<main>`, pas dans la fenêtre.** Les effets liés au défilement de la page (barre de progression, apparition au scroll) devront observer ce conteneur. Faisable, mais à prévoir. Modifier cette structure est possible si le designer le justifie.
3. **Pages statiques et composants serveur.** Toute interactivité (animation déclenchée au scroll, carrousel, bascule de thème…) demande d'ajouter du JavaScript côté navigateur : à garder minimal et ciblé.
4. **Captures de projets** : ce sont des captures d'écran fixes, au format 16:10. Deux d'entre elles (GreenCycle, Yiafri) ont des bandes ajoutées. Il n'existe pas d'autres visuels des projets (pas de maquettes, pas de logos clients séparés, pas de captures mobiles). En produire de nouveaux est possible (captures automatiques des sites en ligne), mais pas pour GreenCycle et Yiafri (pas en ligne).
5. **Portrait** : la seule photo disponible est de faible qualité (voir §3.6). Le design ne doit pas reposer sur une grande photo tant qu'un vrai portrait n'est pas fourni, ou bien prévoir un emplacement que l'on remplira plus tard.
6. **Contenu en français seulement.** Pas de système de traduction en place.
7. **Données des projets** : le modèle actuel (§3.3) contient secteur, accroche, description, rôle, points clés, stack, lien, une capture. Tout nouveau champ dans les maquettes (année, durée, résultats chiffrés, couleur de marque du client, témoignage…) devra être **fourni par Mounir** : ne pas inventer.

### 7.2 Points faibles actuels — design

1. **Aucune identité de marque cohérente** : 5 couleurs d'accent saturées (bleu, vert néon, rouge, or, émeraude), une par page. Le site change de personnalité à chaque clic et aucune couleur ne « représente » Mounir.
2. **Accueil sans accroche** : « Bienvenue. » + phrase générique. Pas de nom complet, pas de photo, pas de proposition de valeur (qui, pour qui, quel résultat), pas de projet mis en avant au-dessus de la ligne de flottaison. Les 3 cartes ne font que répéter le menu.
3. **Gabarits répétitifs et plats** : toutes les pages intérieures ont le même en-tête centré losange + titre, puis des blocs bordés à angles droits. Aucune illustration, aucun visuel autre que les captures et des icônes isolées.
4. **Carrés vides** sur la page Expertise : 3 grands carrés contenant chacun une seule icône de 80 px — beaucoup d'espace pour peu de sens. Idem pour les grandes icônes des compétences (À propos).
5. **Captures de projets peu mises en valeur** : simples rectangles bord à bord, sans cadre d'appareil, sans mise en scène, sans hiérarchie entre projets clients.
6. **En-tête blanc** sur un site entièrement noir : rupture visuelle forte, et **pas de liens de navigation visibles** même sur grand écran (tout passe par le hamburger).
7. **Incohérences** : arrondis 32 px sur l'accueil mais angles droits partout ailleurs ; serif italique système sur À propos uniquement ; textes en anglais isolés (« Let’s Build. », « Engineering the future », « Software Engineering ») dans un site français ; citation « Mission » centrée sur l'IA alors que le site se positionne full-stack.
8. **Lisibilité** : très nombreux micro-libellés en 9-11 px, majuscules, interlettrage très large ; gris très sombres sur noir (`#333`, `#444`, `#666`) au contraste insuffisant (cause probable du score d'accessibilité de 95/100). Pas de style de focus clavier personnalisé.
9. **Titres H1 de 60 px fixes** sur mobile, sans adaptation.
10. **Parcours** : expériences et diplômes mélangés dans une même liste sans distinction.
11. **Pas de page 404 personnalisée**, favicon par défaut (et lourd : 250 Ko).
12. **Pas de preuve sociale** (témoignages, logos clients) : il n'en existe pas encore ; à prévoir en emplacement optionnel uniquement.

### 7.3 Points faibles actuels — performance

Le site est déjà très performant (Lighthouse mobile **100 / 95 / 100 / 100**, ≈ 230 Ko par page). Points restants :
- Le JavaScript du framework (~165 Ko) est incompressible sans changer de technologie : c'est la limite basse.
- `favicon.ico` de 250 Ko (servi une fois, mis en cache) : à remplacer par un favicon léger (SVG ou PNG de quelques Ko), idéalement dérivé du nouveau logo.
- Le préchargement des pages liées (~26 Ko par page) est un compromis assumé.
- Hébergeur non reconnu comme « vert ».

---

## 8. Ce que l'implémentation attend des maquettes

Pour une implémentation fidèle et rapide, idéalement :
- **Tokens** : palette (une couleur de marque principale + neutres + éventuels accents secondaires), échelle typographique (tailles, graisses, interlignes, pour mobile et desktop), espacements, arrondis, ombres. Ils seront centralisés dans `globals.css` (`@theme`), ce qui corrigera au passage l'absence actuelle de tokens.
- **Chaque page** en version mobile (~375 px) et desktop (~1440 px), avec les états de survol/focus des éléments interactifs.
- **Composants** décrits une fois (en-tête, menu, pied de page, boutons, cartes projet, étiquettes, champs de formulaire et leurs états erreur/succès).
- **SVG** fournis en code (ou décrits précisément) et optimisés.
- **Animations** décrites avec déclencheur, propriété animée, durée et courbe, en restant dans les contraintes du §7.1.
- Les **textes** peuvent être réécrits, mais en respectant le §0 (aucun contenu faux ou exclu) ; les signaler clairement comme proposition de nouveau texte.
