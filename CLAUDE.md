# CLAUDE.md — Mémoire du projet `chefdossier_portfolio`

Portfolio personnel de Mounir (ingénieur logiciel : IA, full-stack, Green IT).
Site vitrine statique, en **français**, sans backend ni base de données.

---

## 1. Stack technique

| Élément | Version / détail |
|---|---|
| Framework | **Next.js 16.5** (App Router, `src/app`) |
| UI | **React 19.3** — Server Components par défaut |
| Langage | **TypeScript 5**, mode `strict` |
| Styles | **Tailwind CSS v4** via `@tailwindcss/postcss` (config CSS-first dans `globals.css`, pas de `tailwind.config.js`) |
| Icônes | `react-icons` (`fi`, `fa`, `fa6`) — seule librairie d'icônes |
| Polices | Geist (texte) et Anton (titres, une graisse) via `next/font/google`, auto-hébergées |
| Lint | ESLint 9 (flat config) + `eslint-config-next` (core-web-vitals + typescript) |
| Gestionnaire de paquets | **pnpm** (`pnpm-lock.yaml`) — ne pas utiliser npm/yarn |
| Alias d'import | `@/*` → `./src/*` |

### Commandes
```bash
pnpm dev      # serveur de dev (http://localhost:3000)
pnpm build    # build de production — doit passer avant tout commit
pnpm lint     # ESLint — doit passer sans erreur
pnpm start    # sert le build
```
Il n'y a **pas de tests** pour l'instant. Vérification = `pnpm lint` + `pnpm build` + contrôle visuel.
La CI GitHub Actions (`.github/workflows/ci.yml`) lance `pnpm install --frozen-lockfile`, `pnpm lint` et `pnpm build` à chaque push et PR sur `main`. Actions épinglées par SHA de commit : garder ce principe lors des mises à jour.
**Dependabot** (`.github/dependabot.yml`) : PR de mises à jour npm chaque lundi 9 h (Douala) et GitHub Actions chaque mois, groupées (mineures/correctifs ; `next` + `eslint-config-next` ensemble ; `react` + `react-dom` + types ensemble), avec un délai de 7 jours après publication (30 jours pour une majeure). Versions majeures du framework et des outils ignorées : migration manuelle.

---

## 2. Structure

```
src/
  app/
    layout.tsx          # <html lang="fr">, polices Geist + Anton, <main> qui défile (Navigation + page + Footer), RevealObserver, JSON-LD
    globals.css         # Tokens « Le Bâtisseur » (@theme), base, classes du design system (@layer components)
    page.tsx            # Accueil (v2) : assemble les sections de components/sections/home
    projects/page.tsx   # Projets : application phare (carte noire) + grille des sites clients
    projects/[slug]/page.tsx · opengraph-image.tsx  # Fiche projet (gabarit unique) + image de partage par projet
    expertise/page.tsx  # 3 domaines avec illustrations SVG, « Ma méthode », appel final
    about/page.tsx      # À propos (en-tête clair) : portrait détouré, mission, compétences, expérience / formation
    contact/page.tsx · actions.ts  # Formulaire « phrase à compléter » + Server Action (API REST Resend, sans SDK)
    ce-site/page.tsx    # « Comment ce site est construit » : mesures, pratiques, limites, méthode
    not-found.tsx       # Page 404
    opengraph-image.tsx # Image de partage par défaut (1200×630, générée au build)
    icon.svg · apple-icon.png  # Favicon (monogramme) et icône iPhone
    sitemap.ts · robots.ts
  components/
    navigation/Navigation.tsx  # "use client" — barre en pilule ≥ 1024 px, menu plein écran en dessous ; LIGHT_PAGES = en-tête clair
    navigation/Footer.tsx      # Réseaux, © année · Douala, lien écoconception
    ui/                        # Composants du design system (voir §3)
    sections/home/             # Sections de l'accueil : HomeHero, HomeManifesto, HomeFeaturedApp, HomeClients, HomeStats, HomeClosing
    illustrations/ExpertiseIllustrations.tsx  # 3 SVG inline de la page Expertise
    contact/ContactForm.tsx    # "use client" : phrase à compléter, useActionState + startTransition, honeypot + délai
    og/OgParts.tsx             # Logo vectoriel et frise pour les images de partage
  data/
    projects.ts         # SOURCE UNIQUE des projets (shortName, keyStack, studio, client, image…)
    socials.ts          # SOURCE UNIQUE : réseaux (SOCIALS, avec abréviations IN/GH/IG/WA), CONTACT_EMAIL
    sustainability.ts   # Mesures affichées sur /ce-site et sur l'accueil (poids, CO2e, Lighthouse, pratiques, limites)
  config/site.ts        # URL du site, nom court / complet, titre, description
  lib/metadata.ts       # pageMetadata(), excerpt()
  lib/contact.ts        # Types, limites, PROJECT_TYPE_PHRASES, validateContact() (pur)
assets/brand/           # Fichiers sources du logo et du monogramme (SVG + PNG), non servis
scripts/measure-weight.mjs  # Mesure du poids des pages via Chrome → mettre à jour data/sustainability.ts
public/
  me/                   # portrait_couleur_detoure.webp (héros de l'accueil ≥ 1024 px, fond transparent) · portrait_framboise.jpg (héros de l'accueil < 1024 px dans l'arche, JSON-LD) · portrait_nb_detoure_web.webp (À propos, fond transparent)
  projects/             # Captures des projets : <slug>.webp, 1440×900 (référencées par `image` dans projects.ts)
```

### Particularités de layout
- Le `body` est en `overflow: hidden` ; **le scroll se fait dans `<main>`** (`custom-scroll`), qui contient aussi l'en-tête (il défile avec la page) et le pied de page. `<main>` est en `relative` : sur l'accueil, l'en-tête est en `absolute` par-dessus le héros framboise.
- Tout effet lié au défilement observe `<main>` (cf. `RevealObserver`), jamais `window`.

### Variables d'environnement
Documentées dans `.env.example` (seul fichier `.env*` commité). En production, à définir dans Vercel.
- `RESEND_API_KEY` : obligatoire pour que le formulaire de contact envoie les messages. Sans elle, le formulaire affiche un message de repli avec l'email.
- `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` : optionnels (destinataire / expéditeur).
- `NEXT_PUBLIC_SITE_URL` : optionnel, URL publique (par défaut l'URL Vercel).

Tous les boutons d'appel à l'action (« Démarrer un projet », « Discutons-en »…) mènent à `/contact`, pas à un `mailto:`.

---

## 3. Design system « Le Bâtisseur » (redesign 2026-12, branche `redesign`)

Références : `DESIGN_BRIEF.md` (état des lieux), `design/PROMPT_IMPLEMENTATION.md` (brief du designer), `design/maquettes/*.dc.html` (maquettes, à ouvrir dans un navigateur ; références visuelles, pas du code à copier).

- **Une seule identité** : plus de couleur par section. Fonds alternés noir / blanc, bandeaux biscuit, **frise de losanges framboise** à chaque passage noir → blanc.
- **Fond « plein framboise »** (accueil v2, 2026-12-19 : héros et appel final) : classe `.fond-framboise` (dégradé radial `framboise-vif` → `framboise-profond` → `framboise-nuit`). Position et taille de la lueur réglables par `--lueur-pos` / `--lueur-taille` (ex. `[--lueur-pos:34%_62%]`). La classe règle aussi le texte en biscuit-clair et le focus. Passage framboise → blanc : `<Frise variant="teeth" />` (dents `framboise-nuit`, 22 px, 16 px en mobile).
- **Tokens** : tous dans `src/app/globals.css` (bloc `@theme`) → utilitaires `bg-noir`, `text-framboise`, `border-blanc/20`… **Jamais de couleur hexadécimale en dur dans un composant** (sauf survols ponctuels documentés).
  - `noir #0E0D0D` (fond), `noir-2 #1E1B1B` (cartes sur noir), `noir-3 #171515` (barre des cadres), `noir-4 #2A2626` (fond d'image sur noir), `blanc #FFFFFF`
  - `framboise #CD0043` (marque : boutons, grands titres, frise), `rose #FF8AAE` (petits libellés sur noir), `biscuit #FBCB9A`, `biscuit-clair #FCE7D2`, `vert-etat #2F6B2F` (badge « En ligne » sur blanc)
  - Fonds framboise : `framboise-vif #B0003C` (centre de la lueur), `framboise-profond #8E0033` (fond), `framboise-nuit #5E0022` (bords, dents, disque du badge contour), `framboise-ombre #28000E` (pilule de navigation `/28`, bouton menu `/30`)
  - `filet-clair` (alias de `texte-noir-2`) : filets entre les lignes sur fond blanc
  - Textes secondaires : `texte-noir-2 #E9E4E1`, `texte-noir-3 #B5ADA8` (sur noir) ; `texte-blanc-2 #5B4D47` (sur blanc/biscuit)
- **Contrastes** : texte toujours blanc sur framboise ; framboise en texte autorisée sur blanc, et sur noir seulement ≥ 24 px ; en petit sur noir → rose ; sur biscuit → noir ; **sur fond framboise → biscuit / biscuit-clair uniquement** (≥ 6:1), jamais blanc ni framboise. **Aucun texte < 13 px.**
- **Polices** : Geist (texte, interface) ; **Anton** (`font-display`, une graisse, ~12 Ko) pour titres, nom, chiffres, toujours en MAJUSCULES via la classe `.titre-display` (interligne ≥ 0,95 à cause des accents).
- **Formes** : boutons et étiquettes en pilule ; cartes 24-28 px ; images 16 px ; cadres de navigateur 14-16 px ; portrait en arche.
- **Composants partagés** (`src/components/ui/`) : `Logo` (`tone` default / biscuit), `Frise` (`variant` diamonds / teeth), `OutlineText` (grand texte en contour décoratif), `RoundBadge` (`variant` filled / outline : cercle biscuit sur framboise-nuit, pour les fonds framboise), `BrowserFrame`, `PhoneFrame` (ne rend rien sans capture), `ButtonLink` (primary / light / outline / dark / biscuit / outline-biscuit, ces deux derniers sur fond framboise), `TechPill(s)`, `Eyebrow` (sur-titre ; ton `biscuit` sur fond framboise), `DiamondList`, `CtaBanner`, `RevealObserver` (seul composant d'animation au scroll, monté dans le layout).
- **En-tête** (`Navigation`) : défile avec la page (il est dans `<main>`), fond noir sauf pages listées dans `LIGHT_PAGES` (fond blanc) et l'accueil (thème `framboise` : transparent, posé sur le héros, logo et liens biscuit). Thèmes regroupés dans l'objet `THEMES`. Barre en pilule ≥ 1024 px, bouton rond + menu plein écran en dessous.
- **Animations** : CSS uniquement, jouées une fois, aucune librairie. Classes `.entree` (nom du héros), `.soulever` (survol cartes/cadres), `.badge-tourne`, et `data-reveal` (apparition au scroll, gérée par `RevealObserver` avec `<main>` comme racine). Pas de boucle, pas de flou, pas de parallaxe. Tout est neutralisé par `prefers-reduced-motion`.
- **Focus clavier** : `outline 3px` rose sur fond noir, framboise sur fond clair (ajouter la classe `surface-claire` aux sections blanches ou biscuit), biscuit-clair sur fond framboise (automatique avec `.fond-framboise`).
- **Couches CSS** : les classes du design system sont dans `@layer components` pour que les utilitaires Tailwind puissent les surcharger. Pas de CSS mort.

---

## 4. Contexte sécurité — IMPORTANT

Le dépôt a été **nettoyé après une infection par malware** (commit initial : *"Security: Initial clean commit after malware removal"*). Ce type d'attaque cible souvent les fichiers de config JS exécutés au build (`postcss.config.mjs`, `next.config.ts`, `eslint.config.mjs`) et des scripts `postinstall`.

Règles impératives :
- **Surveiller les fichiers de config** : tout code inattendu (`require`, `eval`, `Function(`, `child_process`, `fetch` vers un domaine inconnu, chaînes encodées base64/hex, lignes très longues) dans un fichier de config = alerte, le signaler immédiatement.
- Vestiges nettoyés le 2026-12-16 : `createRequire` inutilisé dans `postcss.config.mjs`, et entrée `api.js` dans `.gitignore` (qui aurait masqué un fichier malveillant). Si un `api.js` réapparaît, c'est une alerte.
- Avant d'ajouter une dépendance : vérifier le nom exact (typosquatting), la popularité, le mainteneur, et l'absence de script `postinstall` suspect.
- **Délai de publication** : `minimumReleaseAge: 10080` dans `pnpm-workspace.yaml` → pnpm refuse toute version publiée il y a moins de 7 jours (même principe que le `cooldown` de Dependabot). Une PR (même de sécurité) dont le lockfile contient une version trop récente fait échouer l'installation : attendre qu'elle ait 7 jours, puis relancer la CI. Ne pas réduire ce délai ni ajouter d'exclusion sans raison écrite.
- Scripts d'installation des dépendances : déclarés dans `pnpm-workspace.yaml` (`allowBuilds`), **refusés par défaut**. pnpm 12 fait échouer l'installation (et la CI) si un nouveau paquet en a un non déclaré : l'ajouter à `false`, et ne passer à `true` que si le paquet ne fonctionne pas sans, après avoir lu le script.
- **PR Dependabot** : jamais de fusion automatique. Avant de fusionner : CI verte, lire le changelog, vérifier qu'aucun nouveau paquet n'apparaît dans le lockfile sans raison, et refuser tout nouveau script d'installation (`allowBuilds`). Ne pas raccourcir le `cooldown`.
- Ne jamais committer de secrets ; les `.env*` sont ignorés.
- Le store pnpm local (`.pnpm-store*/`, ex. `.pnpm-storev11/`) ne doit **jamais** être committé : il est dans `.gitignore`, ne pas retirer cette règle.

---

## 5. Dette technique connue (à corriger au fil de l'eau)

| Fichier | Problème |
|---|---|
| `data/sustainability.ts` | `LIGHTHOUSE = null` depuis le redesign : relancer PageSpeed Insights (mobile) sur la version en ligne et renseigner les 4 scores. |
| `data/sustainability.ts` | Poids de l'accueil v2 (293 Ko) estimé le 2026-12-19 : écart mesuré en local appliqué aux valeurs de production. Remesurer toutes les pages en production après déploiement (`scripts/measure-weight.mjs`). |
| `PhoneFrame` | prévu pour une capture mobile de Yutys, masqué tant qu'elle n'existe pas. Pas de capture prévue pour l'instant (décision du 2026-12-19) : laisser le cadre masqué, sans mention « à venir ». |
| Global | Pas de CV PDF (en attente d'une version **sans les numéros des références**). |

---

## 6. Principes et bonnes pratiques à suivre

### 6.1 Principes généraux
- **KISS** : la solution la plus simple qui fonctionne. C'est un site vitrine — pas de state manager, pas de backend, pas d'abstraction prématurée.
- **DRY** : une information = une seule source. Les données répétées (liens sociaux, email, couleurs, navigation) vivent dans `src/lib/` ou `src/data/` et sont importées.
- **YAGNI** : ne pas ajouter de fonctionnalité/dépendance « au cas où ».
- **Responsabilité unique** : un composant = un rôle. Au-delà de ~150 lignes ou d'un bloc JSX répété, extraire un composant.
- **Séparation données / présentation** : les contenus (projets, compétences, timeline, expertises) sont des tableaux typés en dehors du JSX ; le JSX ne fait que les rendre.
- **Boy-scout rule** : laisser chaque fichier touché un peu plus propre (cf. section 5), sans élargir le périmètre de la tâche.

### 6.2 Next.js / React
- **Server Components par défaut.** `"use client"` uniquement si nécessaire (état, effets, événements) et sur le plus petit composant possible.
- Toujours `next/image` pour les images (avec `alt` descriptif, `sizes` si `fill`, `priority` seulement pour l'image above-the-fold).
- `next/link` pour la navigation interne ; `<a href target="_blank" rel="noopener noreferrer">` pour les liens externes.
- Chaque page exporte `metadata = pageMetadata({ title, description, path })` (ou `generateMetadata` qui la renvoie). Ne jamais écrire un objet `openGraph` à la main dans une page : Next.js remplace celui du parent au lieu de le fusionner. Le titre est sans suffixe (le layout ajoute « — Mounir »).
- Clés de liste stables (`key={item.id}`), jamais l'index si la liste peut changer.
- Pas de logique métier dans les pages : les pages assemblent des composants.

### 6.3 TypeScript
- `strict` reste activé. **Interdit : `any`**, `@ts-ignore`, assertions `as` non justifiées.
- Typer les données : `type Project = { id: string; title: string; ... }` et tableaux `as const` / `satisfies` quand pertinent.
- Props de composants typées via `type Props = {...}`.
- Imports via l'alias `@/` plutôt que des chemins relatifs profonds.

### 6.4 Styles (Tailwind v4)
- Utiliser les tokens de `globals.css` (`@theme`) plutôt que des valeurs hex en dur répétées. Toute nouvelle couleur d'accent devient une variable de thème.
- Pas de CSS inline (`style={{}}`) sauf valeur réellement dynamique.
- Mobile-first : classes de base pour mobile, puis `md:` / `lg:`.
- Écriture canonique Tailwind v4 dès qu'un équivalent exact existe : échelle d'espacement de 4 px (`gap-5.5` et non `gap-[22px]`, `max-w-205` et non `max-w-[820px]`), opacité `/12` et non `/[0.12]`, `z-100`, `aspect-16/10`. Valeurs arbitraires gardées seulement sans équivalent (tailles de texte, arrondis, interlignes, `%`, `em`, `clamp()`).
- Ordre des classes cohérent (layout → spacing → typo → couleurs → états/transitions).
- Pas de classes de debug (`bg-red-500`, `test-debug`) dans un commit.

### 6.5 Accessibilité (a11y)
- HTML sémantique : un seul `<h1>` par page, hiérarchie de titres respectée, `<nav>`, `<main>`, `<section>`, `<article>`.
- Tout bouton/lien icône-seule a un `aria-label`.
- Contraste suffisant (WCAG AA) — attention aux gris `#333`/`#444` sur fond noir.
- Navigation clavier fonctionnelle (focus visible, menu fermable avec `Échap`).
- Respecter `prefers-reduced-motion` pour les animations.

### 6.6 Performance & Green IT (cohérent avec le positionnement du portfolio)
- Images optimisées (WebP/AVIF, dimensions adaptées), éviter `quality={100}`.
- Minimiser le JavaScript client ; pas de librairie lourde pour un besoin trivial.
- Une seule librairie d'icônes (`react-icons`) : ne pas en ajouter une autre.
- Toute évolution notable (nouvelle dépendance, nouvelle image lourde, nouvelle police) : re-mesurer avec `scripts/measure-weight.mjs` et mettre à jour `src/data/sustainability.ts` (les chiffres de /ce-site doivent rester vrais).
- Animations en `transform`/`opacity` uniquement ; transitions ciblées (`transition-colors`, `transition-[filter]`), jamais `transition-all`.
- Pas de `backdrop-blur` ni de flou lourd (coûteux au rendu, surtout sur un en-tête fixe).
- Deux polices seulement (Geist + Anton, via `next/font`, auto-hébergées, Anton en une seule graisse) : n'en ajouter aucune autre.
- **Images** : une image différente selon l'écran (héros de l'accueil) → `<picture>` + `getImageProps` de `next/image`, pour qu'une seule soit téléchargée.
- **Images** : toujours `next/image` avec un `sizes` en **pixels** (pas en `vw`), sinon Next ignore les tailles intermédiaires 480/576 px de `next.config.ts` et sert du 640 px. `quality={60}` pour les captures et portraits (qualités autorisées : 60 et 75).
- **Accents en Anton** : les capitales accentuées (É, À, Ê…) montent très haut. Un titre Anton sur plusieurs lignes dont une ligne peut commencer par une capitale accentuée doit avoir un interligne ≥ 1,1 (ou une marge `mt-[0.14em]` sur la ligne concernée).

### 6.7 Sécurité
- Voir section 4. En plus : pas de `dangerouslySetInnerHTML`, sauf l'unique exception du JSON-LD « Person » dans `layout.tsx` (JSON statique, `<` échappé) ; domaines d'images distants listés explicitement dans `next.config.ts`.

### 6.8 Contenu & langue
- Interface **en français** (`lang="fr"`), ton professionnel. Code (noms de variables, composants) **en anglais**, commentaires en français acceptés.
- Vérifier l'orthographe et les apostrophes typographiques dans le JSX (échapper ou utiliser `’`).

### 6.9 Git & workflow
- Avant chaque commit : `pnpm lint` et `pnpm build` passent.
- Commits petits et atomiques, messages au format **Conventional Commits** : `feat:`, `fix:`, `refactor:`, `style:`, `chore:`, `docs:`.
- Travailler sur une branche dédiée pour toute fonctionnalité ; `main` reste déployable.
- Ne jamais committer `node_modules`, `.next`, `.pnpm-store*`, `.env*`.

---

## 7. Décisions de contenu (validées par Mounir le 2026-12-16)

- **Formation** : s'arrête à la **Licence Pro génie logiciel** (JFN Institute, 2024-2025). **Aucun Master** : ne jamais mentionner « Master IA ».
- **RÈGLE ABSOLUE — employeur actuel** : ne jamais mentionner le nom de l'employeur actuel, nulle part (pages, données, métadonnées, docs, maquettes, messages de commit). Le parcours affiche seulement « 2026 — Présent · Full Stack Developer », sans nom d'entreprise.
- **Yutys** : projet de **Yiafri**, pas un produit personnel de Mounir. Dire « l'application que je développe », jamais « mon produit » ni « créateur de Yutys ». La fiche affiche « Réalisé par Yiafri » (champ `studio`).
- **Yiafri** est l'entreprise de Mounir, en préparation : rester **discret**, ne jamais ajouter de détails sur Yiafri (activité, clients, chiffres, projets) au-delà de ce qui est déjà publié.
- **Positionnement de marque** : « Développeur full-stack · Entrepreneur » (le mot « entrepreneur » est voulu).
- **Positionnement** : développeur **full-stack Next.js / Django** en premier ; IA et Green IT comme orientation, pas comme expertise principale sans projet pour le prouver.
- **Projets à montrer** : be-bright, divine_care, green_cycle, parfume_Store, et tous les autres projets personnels (yutys, shethrives-global, world-changers, yiafri).
- **Projets à NE JAMAIS montrer** : **Fiest**, **Monya Industrie**, **Jet Hotel** (retirés le 2026-12-16), **Ads Aura** et **Alpixn**.
- **Exercices d'école** (projetjava, projetcplus) : non mis en avant.
- **Références du CV** : jamais leurs numéros sur le site → « Références sur demande ».
- **WhatsApp** officiel : 692854104 (confirmé par le CV).
- **Redesign « Le Bâtisseur » (2026-12-16)** : tous les textes du redesign sont **validés** par Mounir (brief + textes ajoutés à l'implémentation). Le poids de l'accueil (+33 Ko par rapport à l'ancien design, pour un budget de +30 Ko) est **accepté** : ne pas retirer d'image de l'accueil pour regagner ces 3 Ko.

---

## 8. Conventions de nommage

- Composants : `PascalCase.tsx` (un composant par fichier, export par défaut).
- Dossiers de routes : `kebab-case` en minuscules.
- Données : `src/data/<sujet>.ts` (ex. `projects.ts`, `socials.ts`).
- Utilitaires : `src/lib/<nom>.ts` en `camelCase`.
- Composants UI réutilisables : `src/components/ui/` ; sections de page : `src/components/sections/`.
