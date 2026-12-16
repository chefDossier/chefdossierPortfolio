# CLAUDE.md — Mémoire du projet `chefdossier_portfolio`

Portfolio personnel de Mounir (ingénieur logiciel : IA, full-stack, Green IT).
Site vitrine statique, en **français**, sans backend ni base de données.

---

## 1. Stack technique

| Élément | Version / détail |
|---|---|
| Framework | **Next.js 16.2** (App Router, `src/app`) |
| UI | **React 19.2** — Server Components par défaut |
| Langage | **TypeScript 5**, mode `strict` |
| Styles | **Tailwind CSS v4** via `@tailwindcss/postcss` (config CSS-first dans `globals.css`, pas de `tailwind.config.js`) |
| Icônes | `react-icons` (`fi`, `fa`, `fa6`) — seule librairie d'icônes |
| Polices | Geist / Geist Mono via `next/font/google` |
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

---

## 2. Structure

```
src/
  app/
    layout.tsx          # Layout racine : <html lang="fr">, Navigation + <main> scrollable + Footer
    globals.css         # Tailwind v4, variables CSS, @theme, classes utilitaires custom
    page.tsx            # Accueil : hero + 3 cartes (À propos / Projets / Expertise) + carte contact
    about/page.tsx      # À propos : mission, compétences, timeline, CTA — couleur #FFD700 (or)
    expertise/page.tsx  # Expertise : 3 domaines, processus, CTA — couleur #FF0033 (rouge)
    projects/page.tsx   # Projets : liste « Applications » + « Réalisations clients » — couleur #00FF66 (vert)
    projects/[slug]/page.tsx  # Fiche détaillée d'un projet (générée statiquement depuis src/data/projects.ts)
    projects/[slug]/opengraph-image.tsx  # Image d'aperçu de partage par projet (générée au build)
    opengraph-image.tsx # Image d'aperçu de partage par défaut (1200×630, générée au build)
    sitemap.ts · robots.ts  # sitemap.xml (pages + projets) et robots.txt
  components/
    navigation/Navigation.tsx  # "use client" — header blanc + menu plein écran noir
    navigation/Footer.tsx      # Footer : CTA "Let's Build", réseaux sociaux
  data/
    socials.ts          # SOURCE UNIQUE : liens sociaux (SOCIALS), CONTACT_EMAIL, CONTACT_MAILTO
    projects.ts         # SOURCE UNIQUE : projets (PROJECTS). Ajouter un projet = ajouter un objet ici
  config/site.ts        # SOURCE UNIQUE : URL du site (NEXT_PUBLIC_SITE_URL), nom, titre, description
  lib/metadata.ts       # pageMetadata() : métadonnées complètes d'une page ; excerpt() : description tronquée au mot
  data/sustainability.ts # Mesures d'écoconception affichées sur /ce-site (poids, requêtes, CO2e, pratiques, limites)
  app/ce-site/page.tsx  # « Comment ce site est construit » : chiffres mesurés, pratiques, limites, méthode
  lib/contact.ts        # Formulaire de contact : types, limites, validateContact() (pur, sans framework)
  app/contact/page.tsx · actions.ts  # Page /contact + Server Action sendContactMessage (envoi via l'API REST Resend, sans SDK)
  components/contact/ContactForm.tsx # "use client" : useActionState, envoi via startTransition (pas de reset), honeypot + délai anti-robot
scripts/measure-weight.mjs  # Mesure du poids des pages via Chrome (sans dépendance) → mettre à jour data/sustainability.ts
public/                 # logo.png (64 px), me.webp (portrait recadré, sans texte superposé)
  projects/             # Captures des projets : <slug>.webp, 1440×900, WebP qualité 80 (référencées par `image` dans projects.ts)
```

### Particularités de layout
- Le `body` est en `overflow: hidden` ; **le scroll se fait dans `<main>`** (`custom-scroll`). Tout nouveau contenu doit vivre dans ce conteneur.
- Header `sticky`, z-index 60 ; menu latéral z-index 100.

---

### Variables d'environnement
Documentées dans `.env.example` (seul fichier `.env*` commité). En production, à définir dans Vercel.
- `RESEND_API_KEY` : obligatoire pour que le formulaire de contact envoie les messages. Sans elle, le formulaire affiche un message de repli avec l'email.
- `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` : optionnels (destinataire / expéditeur).
- `NEXT_PUBLIC_SITE_URL` : optionnel, URL publique (par défaut l'URL Vercel).

Tous les boutons d'appel à l'action (« Démarrer un projet », « Discutons-en »…) mènent à `/contact`, pas à un `mailto:`.

---

## 3. Design system (identité visuelle)

- **Fond** : noir (`#000` / `--background: #050505`), texte clair (`--foreground: #f9fafb`).
- **Une couleur d'accent par section** — à respecter strictement :
  - Accueil : bleu `#0066FF`
  - Projets : vert `#00FF66`
  - Expertise : rouge `#FF0033`
  - À propos : or `#FFD700`
  - Contact : bleu `#0066FF` · Ce site (écoconception) : émeraude `#10B981`
- **Motif signature** : losange (carré `rotate-45` de la couleur d'accent avec un chevron noir) à côté du `<h1>` de chaque page.
- **Gabarit de page** : header centré (`pt-32 pb-24`) → sections séparées par `border-t border-[accent]/10` → grille `lg:grid-cols-12` (texte 7 / visuel 5, alternance gauche/droite) → CTA final `mailto:`.
- **Typographie** : titres `font-black`/`font-bold` + `tracking-tighter` ; micro-labels `text-[10px] uppercase tracking-[0.3em] font-bold`.
- `globals.css` ne contient que la base (couleurs, police Geist, défilement `.custom-scroll`) et la règle `prefers-reduced-motion`. Pas de CSS mort : supprimer toute classe custom qui n'est plus utilisée.

---

## 4. Contexte sécurité — IMPORTANT

Le dépôt a été **nettoyé après une infection par malware** (commit initial : *"Security: Initial clean commit after malware removal"*). Ce type d'attaque cible souvent les fichiers de config JS exécutés au build (`postcss.config.mjs`, `next.config.ts`, `eslint.config.mjs`) et des scripts `postinstall`.

Règles impératives :
- **Surveiller les fichiers de config** : tout code inattendu (`require`, `eval`, `Function(`, `child_process`, `fetch` vers un domaine inconnu, chaînes encodées base64/hex, lignes très longues) dans un fichier de config = alerte, le signaler immédiatement.
- Vestiges nettoyés le 2026-12-16 : `createRequire` inutilisé dans `postcss.config.mjs`, et entrée `api.js` dans `.gitignore` (qui aurait masqué un fichier malveillant). Si un `api.js` réapparaît, c'est une alerte.
- Avant d'ajouter une dépendance : vérifier le nom exact (typosquatting), la popularité, le mainteneur, et l'absence de script `postinstall` suspect.
- Scripts d'installation des dépendances : déclarés dans `pnpm-workspace.yaml` (`allowBuilds`), **refusés par défaut**. pnpm 12 fait échouer l'installation (et la CI) si un nouveau paquet en a un non déclaré : l'ajouter à `false`, et ne passer à `true` que si le paquet ne fonctionne pas sans, après avoir lu le script.
- Ne jamais committer de secrets ; les `.env*` sont ignorés.
- Le store pnpm local (`.pnpm-store*/`, ex. `.pnpm-storev11/`) ne doit **jamais** être committé : il est dans `.gitignore`, ne pas retirer cette règle.

---

## 5. Dette technique connue (à corriger au fil de l'eau)

| Fichier | Problème |
|---|---|
| `globals.css` | `@source "../src"` redondant |
| `app/about/page.tsx` | timeline en données inline dans le JSX ; citation « Mission » encore centrée sur l'IA |
| `public/me.webp` | photo provisoire (recadrage d'un post réseau social, basse résolution) → à remplacer par un vrai portrait pro. Bouton « Télécharger CV » retiré en attendant un CV PDF **sans les numéros des références** |
| Global | README = template par défaut ; design général à revoir (décision 2026-12-16) |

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
- Une seule police (Geist via `next/font`, auto-hébergée) : n'en charger aucune autre sans usage réel.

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
- **Mankis (2026)** : intitulé = **Full Stack developer** (pas « stagiaire », pas « Software Engineer Intern »).
- **Positionnement** : développeur **full-stack Next.js / Django** en premier ; IA et Green IT comme orientation, pas comme expertise principale sans projet pour le prouver.
- **Projets à montrer** : be-bright, divine_care, green_cycle, parfume_Store, et tous les autres projets personnels (yutys, shethrives-global, world-changers, yiafri).
- **Projets à NE JAMAIS montrer** : tout ce qui concerne **Helep**, **Nexora** (NEXORA, nexora-web, nexora_dashboard) et les **dashboards / panneaux d'admin** (ex. Helep_Admin_PanelV2). Ni **Fiest**, ni **Monya Industrie**, ni **Jet Hotel** (retirés le 2026-12-16), ni **Ads Aura**, ni **Alpixn**.
- **Exercices d'école** (projetjava, projetcplus) : non mis en avant.
- **Références du CV** : jamais leurs numéros sur le site → « Références sur demande ».
- **WhatsApp** officiel : 692854104 (confirmé par le CV).

---

## 8. Conventions de nommage

- Composants : `PascalCase.tsx` (un composant par fichier, export par défaut).
- Dossiers de routes : `kebab-case` en minuscules.
- Données : `src/data/<sujet>.ts` (ex. `projects.ts`, `socials.ts`).
- Utilitaires : `src/lib/<nom>.ts` en `camelCase`.
- Composants UI réutilisables : `src/components/ui/` ; sections de page : `src/components/sections/`.
