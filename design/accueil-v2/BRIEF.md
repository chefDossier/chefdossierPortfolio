# Accueil v2 — brief d'intégration

Maquettes de référence : `design/maquettes/Main.dc.html` (desktop 1440) et `design/maquettes/Mobile.dc.html` (390).
Ouvre-les dans un navigateur : ce sont des références visuelles, pas du code à copier. Ce brief ne touche **que la page d'accueil** (`src/app/page.tsx` et ses composants). Les autres pages ne changent pas.

Toutes les règles de `CLAUDE.md` restent valables : tokens dans `globals.css`, Server Components, `next/image` avec `sizes` en px, CSS uniquement pour les animations, `prefers-reduced-motion`, aucun texte < 13 px, `pnpm lint` + `pnpm build` avant chaque commit, branche dédiée.

---

## 0. Nouveaux tokens (`@theme` dans `globals.css`)

| Token | Valeur | Usage |
|---|---|---|
| `framboise-vif` | `#B0003C` | centre de la lueur des fonds framboise |
| `framboise-profond` | `#8E0033` | fond framboise principal |
| `framboise-nuit` | `#5E0022` | bords du fond framboise, dents de la frise |

Fond « plein framboise » (en-tête et dernière section) : un `radial-gradient` de `framboise-vif` vers `framboise-profond` puis `framboise-nuit`. À exposer comme classe `.fond-framboise` dans `@layer components` (avec la position de la lueur réglable par une variable CSS), pour ne pas répéter le dégradé.

Contrastes vérifiés : `biscuit` et `biscuit-clair` sur `framboise-profond` ≥ 6:1. Sur ces fonds, le texte est **biscuit / biscuit-clair**, jamais blanc pur ni framboise.

---

## 1. En-tête (héros)

- Section pleine largeur, `min-height` ≈ 860 px en desktop, fond `.fond-framboise` (lueur centrée vers 34 % / 62 %, derrière le portrait).
- **Portrait** : `public/me/portrait_couleur_detoure.webp` (916 × 900, fond transparent, 68 Ko). Posé directement sur le fond, **sans cadre ni arche**, aligné en bas de la section (il « sort » du bas), à gauche (`left` ≈ 9 vw), hauteur ≈ 88 % de la section, `max-height` 780 px.
  - Fondu du bord droit (l'épaule est coupée dans la photo) : `mask-image: linear-gradient(to right, #000 72%, transparent 98%)`.
  - `next/image` avec `priority`, `sizes` en px, `quality={75}`, alt : « Portrait de Mounir, la main contre la tempe, regard pensif ».
  - Remplace `portrait_framboise.jpg` dans le héros. **Ne pas supprimer** `portrait_framboise.jpg` : il sert au JSON-LD.
- **Navigation** sur ce fond : logo (losange + MOUNIR) en biscuit / biscuit-clair, liens en biscuit-clair dans la pilule `bg-[rgba(40,0,14,.28)]` (à tokeniser), bouton « Démarrer un projet » en biscuit avec texte noir.
- **Réseaux** (IN, GH, IG, WA) : colonne verticale à gauche, biscuit-clair.
- **Badge rond** (`RoundBadge`) : en bas à gauche, version **contour** (cercle biscuit 1,5 px, texte biscuit-clair, losange biscuit plein) — ajouter une variante `outline` au composant.
- **Bloc texte à droite**, aligné à droite, centré verticalement :
  1. Phrase en majuscules, Geist 500, 16 px, interlettrage 1,2 px, biscuit-clair, `max-width` 440 px : « Développeur full-stack et entrepreneur. Je transforme des idées en produits concrets, rapides et qui tiennent la route. »
  2. `<h1>` en Anton, biscuit, deux lignes alignées à droite : `MOUNTESSOU` puis `◇ MOUNIR` (losange en contour avant MOUNIR, purement décoratif, `aria-hidden`). Taille `clamp(96px, 10.5vw, 168px)`, interligne 0,98.
  3. Boutons : « Voir mes réalisations → » (biscuit, texte noir) et « Parlons de votre projet » (contour biscuit-clair).
- L'animation `.entree` existante s'applique au bloc texte.
- **Transition vers la section blanche** : une rangée de « dents » (triangles vers le bas) couleur `framboise-nuit` sur fond blanc, hauteur 22 px (16 px mobile). Nouvelle variante du composant `Frise` (`variant="dents"`), en CSS uniquement.
- Supprimer le texte en contour « BÂTIR » de l'accueil.

**Mobile** (voir `Mobile.dc.html`) : même fond ; en-tête (logo + bouton menu) ; portrait centré en haut sur ≈ 400 px de haut avec le badge en bas à droite ; puis phrase, nom (68 px), deux boutons pleine largeur, réseaux en ligne ; puis les dents.

## 2. 01 — Manifeste (fond blanc)

- Sur-titre à gauche, phrase en Anton `clamp(48px, 6.4vw, 96px)`, interligne 1 : « Je ne livre pas des sites. Je construis des outils **qui tiennent la route.** » (fin en framboise).
- Sous la phrase : un filet noir de 2 px, puis **trois colonnes** (grille `auto-fit, minmax(260px, 1fr)`), chacune avec un losange framboise + titre Anton 30 px + texte 17 px `texte-blanc-2` :
  - **Léger** — « Des pages qui s'ouvrent vite, même sur un réseau lent. Ce portfolio pèse environ {SUMMARY.avgKo} Ko par page. » (chiffre lu dans `data/sustainability.ts`, jamais en dur)
  - **Solide** — « Du code typé, testé et déployé proprement, pour qu'il tienne une fois en production. »
  - **Utile** — « Pensé pour les gens qui l'utilisent vraiment, du premier croquis à la mise en ligne. »

## 3. 02 — Yutys (fond noir)

- Grand « YUTYS » en contour (`OutlineText`) en fond, à droite, `clamp(200px, 30vw, 440px)`.
- Colonne texte : sur-titre rose, `<h2>` YUTYS `clamp(72px, 8vw, 128px)`, une phrase courte, puis **trois lignes** séparées par des filets (blanc 14 %) : « 03 · rôles : cuisinier, client, livreur, chacun avec son parcours », « ◆ Portefeuille intégré, commandes et livraisons », « ◆ Notifications en temps réel (WebSocket) » (chiffre / losange en biscuit). Puis les `TechPills` (keyStack du projet), le bouton « Lire l'étude de cas » et la mention « Réalisé par Yiafri » (champ `studio`).
- Colonne visuel : `BrowserFrame` incliné de −2°, `PhoneFrame` incliné de +4° (rend toujours rien sans capture), losange biscuit 46 px en bas à gauche. Inclinaisons en `transform` uniquement ; l'effet `.soulever` reste au survol.

## 4. 03 — Clients (fond blanc)

- `<h2>` sur trois lignes : « 7 sites livrés / pour des écoles, ONG / et entreprises. » — interligne **1,08** minimum (accents É).
- La grille de cartes devient une **liste éditoriale** (`HOME_CLIENT_SLUGS` inchangé) : chaque ligne est un lien vers la fiche, grille `64px | 1fr | 300px | 48px` (en mobile : numéro + titre, puis capture pleine largeur) :
  - numéro `01` en Anton framboise ; nom en Anton `clamp(34px, 3.4vw, 52px)` majuscules ; catégorie + pastille « En ligne » (`vert-etat`) ; description courte ;
  - capture 16:10 arrondie 14 px (`next/image`, `sizes` en px) ;
  - flèche dans un cercle contour noir 48 px.
  - Survol : le nom passe en framboise, le cercle se remplit en noir (flèche blanche). `transition-colors` uniquement.
  - Filets `#E9E4E1` entre les lignes (à tokeniser si absent).

## 5. Chiffres (bandeau biscuit)

- Mêmes 4 chiffres qu'aujourd'hui (toujours calculés depuis les données), en Anton `clamp(64px, 6vw, 88px)`, séparés par des filets verticaux `noir/18` (desktop seulement).

## 6. 04 — Appel final (fond framboise)

- Remplace le `CtaBanner` noir de l'accueil par une section `.fond-framboise` (lueur à 78 % / 40 %) : sur-titre biscuit-clair, « CONSTRUISONS / LA SUITE. » en Anton biscuit `clamp(72px, 11vw, 168px)`, boutons « Démarrer un projet → » (biscuit) et « Écrire sur WhatsApp » (contour, lien WhatsApp de `data/socials.ts`), `RoundBadge` variante contour à droite.
- Le pied de page reste noir, sous cette section.

---

## Vérifications avant le commit

1. `pnpm lint` et `pnpm build` passent.
2. Contrôle visuel à 360, 390, 768, 1440 et 1920 px : le portrait ne doit jamais passer sous le texte du nom de façon illisible (en dessous de 1024 px, passer à la disposition mobile).
3. `node scripts/measure-weight.mjs` : re-mesurer l'accueil (le portrait détouré pèse 68 Ko et remplace `portrait_framboise.jpg` dans le héros), puis mettre à jour `src/data/sustainability.ts`. Les chiffres affichés doivent rester vrais.
4. Navigation clavier : focus visible sur fond framboise (biscuit-clair, 3 px).
5. Mettre à jour `CLAUDE.md` §3 (nouveaux tokens, fond framboise, variantes `Frise` dents et `RoundBadge` contour).

Commits suggérés (Conventional Commits), sur une branche `feat/accueil-v2` :
`feat(design): add the deep framboise tokens and background` → `feat(home): full-bleed hero with the cut-out portrait` → `feat(home): manifesto principles, Yutys and editorial client list` → `feat(home): framboise closing section` → `chore(perf): re-measure the home page weight`.
