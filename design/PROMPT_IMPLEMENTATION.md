# Redesign du portfolio : brief d'implémentation

Les maquettes du redesign sont dans `design/maquettes/`, un fichier HTML par page. Ouvre-les dans un navigateur pour les voir. Ce sont des **références visuelles**, pas du code à copier : elles sont en styles inline, et les balises `{{…}}`, `<sc-if>`, `<sc-for>` ou `data-picture-slot` ne servent qu'au prototype. Reproduis le rendu proprement dans l'architecture actuelle (Next.js, Tailwind v4, Server Components) en respectant DESIGN_BRIEF.md, en particulier le §0 (contenu) et le §7.1 (poids).

Commence par me proposer un plan (fichiers touchés, ordre des pages, estimation du poids ajouté) et attends ma validation. Ensuite, travaille page par page, avec un commit par page, et lance `pnpm lint` et `pnpm build` à chaque étape.

## 1. Direction : « Le Bâtisseur »

Le portfolio présente Mounir comme une marque et un entrepreneur, plus seulement comme un prestataire. Il y a une seule identité sur tout le site : les 5 couleurs d'accent par section disparaissent. Les sections alternent un fond noir et un fond blanc, avec des bandeaux biscuit pour la chaleur, et une frise de losanges framboise marque chaque passage du noir au blanc.

## 2. Tokens (à centraliser dans `globals.css`, bloc `@theme`)

| Token | Valeur | Usage |
|---|---|---|
| `--color-noir` | `#0E0D0D` | Fond principal ; texte sur blanc et sur biscuit |
| `--color-noir-2` | `#1E1B1B` | Cartes et surfaces sur noir |
| `--color-noir-3` | `#171515` | Barre des cadres de navigateur |
| `--color-noir-4` | `#2A2626` | Fond des emplacements d'image sur noir |
| `--color-blanc` | `#FFFFFF` | Fond alterné ; texte sur noir et sur framboise |
| `--color-framboise` | `#CD0043` | Couleur de marque : boutons (texte blanc), grands titres, frise, losanges |
| `--color-rose` | `#FF8AAE` | Petits libellés et sur-titres sur noir (la framboise n'y est pas assez contrastée en petit) |
| `--color-biscuit` | `#FBCB9A` | Bandeaux chauds (chiffres, mission), formes décoratives |
| `--color-biscuit-clair` | `#FCE7D2` | Fond des emplacements d'image sur blanc |
| `--color-texte-noir-2` | `#E9E4E1` | Texte secondaire sur noir |
| `--color-texte-noir-3` | `#B5ADA8` | Texte tertiaire sur noir |
| `--color-texte-blanc-2` | `#5B4D47` | Texte secondaire sur blanc et sur biscuit |

Règles : sur la framboise, le texte est toujours **blanc**. La framboise en texte est autorisée sur blanc (5,7:1), et seulement en grand (titres de 24 px et plus) sur noir. En petit sur noir, on utilise le rose. Sur le biscuit, le texte est noir. Aucun texte en dessous de 13 px.

**Polices** : Geist (inchangée) pour le texte et l'interface. On ajoute **Anton** (Google Fonts, une seule graisse 400, sous-ensemble latin, via `next/font/google` pour l'auto-hébergement) pour les titres, le nom et les chiffres, toujours en MAJUSCULES. Les titres Anton accentués ont besoin d'un `line-height` d'au moins 0.95, sinon les accents chevauchent la ligne du dessus.

**Échelle** (avec `clamp()`, plus de tailles fixes sur mobile) :

| Style | Desktop | Mobile |
|---|---|---|
| Nom du héros | 200 px | 104 px |
| Titre de page | 150-176 px | 72-88 px |
| Titre de section | 64-88 px | 40-48 px |
| Chapeau | 21-24 px | 17-19 px |
| Texte | 17-18 px | 16 px |
| Sur-titre | 14 px, Geist 700, interlettrage 3 px | 12 px |

**Formes** : boutons et étiquettes en pilule (`999px`) ; cartes 24-28 px ; emplacements d'image 16 px ; cadres de navigateur 14-16 px. Le portrait a une forme d'arche (`240px 240px 24px 24px` sur l'accueil).

## 3. Composants à créer

- **En-tête** : logo provisoire (losange framboise de 18 px pivoté à 45° + « MOUNIR » en Anton), puis une **barre de navigation en pilule visible dès 1024 px** (Projets, Expertise, À propos + bouton framboise « Démarrer un projet »). L'en-tête blanc disparaît : il prend la couleur du fond de la page. Sous 1024 px : un bouton hamburger rond qui ouvre un menu plein écran sur fond noir, avec les liens en Anton de 56 px.
- **Pied de page** : © année · Douala, Cameroun ; lien « Site écoconçu · ≈ 0,025 g CO₂e par visite » vers `/ce-site`, précédé d'un petit losange framboise.
- **Frise** : bande de 22 px de losanges framboise sur fond transparent, en CSS (4 `linear-gradient`, voir les maquettes). Elle est placée à chaque passage noir → blanc.
- **Badge rond** : SVG de 150 px, disque framboise, texte blanc « DÉVELOPPEUR · ENTREPRENEUR · DOUALA · » sur un cercle (`textPath` avec `textLength="336"`), losange blanc au centre. Il tourne de 180° au survol.
- **Cadre de navigateur** : en CSS autour des captures existantes (barre avec 3 points framboise, biscuit et blanc). Il existe aussi un **cadre de téléphone** pour la future capture mobile de Yutys : tant qu'elle n'existe pas, masque-le.
- **Boutons** : framboise avec texte blanc (principal), blanc avec texte noir (clair), contour (bordure blanche à 40 %). Ce sont des pilules de 16 × 26 px de padding, en Geist 600.
- **Étiquette techno** : pilule avec bordure à 22-25 %, en 13 px.
- **Puce losange** : carré framboise de 12 px pivoté, pour les listes (points clés).
- **Grand texte en contour** décoratif derrière les en-têtes (« BÂTIR », « 08 », « SAVOIR-FAIRE », « 404 ») : Anton, `color: transparent`, `-webkit-text-stroke: 1px` blanc à 10-12 %, `aria-hidden`.

## 4. Pages (voir chaque maquette)

- **Accueil** (`Main.dc.html`, plus `Mobile.dc.html` pour le mobile) : héros (réseaux verticaux IN/GH/IG/WA à gauche, portrait en arche avec le badge, nom, chapeau, 2 boutons) → frise → manifeste (blanc) → Yutys mis en avant (cadres, formes SVG flottantes) → 3 réalisations clients (blanc) → bandeau de chiffres réels (biscuit) → appel final « CONSTRUISONS LA SUITE. » et pied de page.
- **Projets** (`Projets.dc.html`) : en-tête avec « 08 » en contour → frise → Yutys en grande carte noire → grille des 7 sites clients (le badge « En ligne » apparaît seulement si le projet a un lien) → appel final.
- **Fiche projet** (`Fiche.dc.html`, gabarit unique pour les 8 projets) : retour, sur-titre, nom géant, accroche, bouton « Voir le site ↗ » (seulement si lien), grande capture cadrée → frise → « Le projet » + « Points clés » avec puces losanges ; à droite, « Mon rôle » (encart noir) et « Stack » → lien « Projet suivant » (le projet suivant dans `projects.ts`, en boucle).
- **Expertise** (`Expertise.dc.html`) : les carrés vides sont remplacés par **3 illustrations SVG** (couches empilées, navigateur, bouclier). Reprends-les telles quelles depuis la maquette, en SVG inline : elles pèsent moins de 1 Ko chacune. Puis « Ma méthode » en 3 cartes et l'appel final.
- **À propos** (`Apropos.dc.html`) : page sur fond blanc d'abord (titre, chapeau, portrait), puis la mission sur un bandeau biscuit, les compétences, puis une frise et l'**Expérience séparée de la Formation**, en deux colonnes sur fond noir.
- **Contact** (`Contact.dc.html`) : garde toute la logique actuelle (Server Action, validation, anti-spam, états). Change seulement l'habillage : le formulaire devient **une phrase à compléter** en grand (« Bonjour Mounir, je m'appelle [nom]. J'aimerais [type ▾]. Vous pouvez me répondre à [email]. »), avec des champs soulignés et un texte framboise, puis le champ « Mon projet en quelques mots » et un gros bouton « ENVOYER ». Mets l'état de succès en Anton (« MESSAGE REÇU. »). Chaque champ garde un `aria-label` et son message d'erreur sous la phrase.
- **404** (`Erreur404.dc.html`) : crée `app/not-found.tsx`.
- **Ce site** (`/ce-site`) : pas de maquette. Applique le même système : en-tête noir, chiffres en Anton, tableau sur blanc, frise.
- **Image de partage** (`opengraph-image`) : passe-la aux nouvelles couleurs (fond noir, « MOUNIR » en framboise, losange).

## 5. Textes

Les textes réels du site sont repris tels quels. Voici les **nouveaux textes proposés** : mets-les en place, mais liste-les dans ton récapitulatif pour que Mounir les valide :
- Héros : « Je transforme des idées en produits concrets, rapides et qui tiennent la route. Depuis Douala, pour ceux qui construisent l'Afrique de demain. »
- Sur-titre du héros : « DÉVELOPPEUR FULL-STACK · ENTREPRENEUR »
- Manifeste : « Je ne livre pas des sites. Je construis des outils qui tiennent la route. » + « Du premier croquis à la mise en production, je conçois des applications et des sites légers, solides et pensés pour leurs utilisateurs. Ce portfolio lui-même pèse environ 230 Ko par page. »
- À propos, titre : « Bâtisseur de produits numériques. » ; chapeau : « Développeur full-stack, je conçois des produits de bout en bout : l'interface, l'API, la base de données, jusqu'à la mise en production. Je travaille depuis Douala. »
- Mission (elle remplace la citation sur l'IA) : « Construire, depuis l'Afrique, des produits numériques utiles, sobres et faits pour durer. »
- Appels finaux : « Construisons la suite. », « Un projet en tête ? Parlons-en. », « Construisons ensemble. »
- 404 : « Cette page n'est pas encore construite. » + « Le lien est peut-être ancien, ou mal saisi. Les fondations, elles, sont toujours là. »

Supprime les textes en anglais isolés (« Let's Build. », « Engineering the future », « Software Engineering »). Les chiffres du bandeau doivent être les vrais : 8 projets, 230 Ko, A+, 100. Aucun autre chiffre.

## 6. Images

- **Portrait** : en attendant une photo professionnelle détourée, utilise `/me.webp` dans l'arche, avec `object-fit: cover`. Le design doit rester correct avec un simple fond `noir-2` si l'image est absente.
- **Captures** : utilise les WebP existants dans les cadres. Pas de nouvelles images lourdes.
- **Favicon** : remplace le `favicon.ico` de 250 Ko par un SVG de quelques octets (losange framboise sur fond noir), en attendant le nouveau logo.

## 7. Animations (CSS uniquement, jouées une seule fois, aucune librairie)

| Élément | Déclencheur | Propriété | Durée · courbe |
|---|---|---|---|
| Nom du héros | Chargement | opacity 0 → 1, translateY 40 px → 0 | 800 ms · cubic-bezier(.2,.8,.2,1) |
| Badge rond | Survol | rotate 0 → 180° | 900 ms · même courbe |
| Cartes projet, cadres | Survol | translateY 0 → −6 px | 300 ms · ease |
| Titres de section | Entrée dans l'écran (IntersectionObserver avec `main` comme `root`, puisque c'est lui qui défile) | opacity, translateY 24 px → 0 | 600 ms |
| Frise | Entrée dans l'écran | background-position décalée de 22 px → 0 | 700 ms · ease-out |

Tout est désactivé avec `prefers-reduced-motion`. Pas de boucle, pas de flou, pas de parallaxe. Un seul petit composant client partagé suffit pour l'apparition au scroll.

## 8. Accessibilité et performance

- Focus clavier visible partout : `outline: 3px solid` framboise sur fond blanc, rose sur fond noir, `outline-offset: 3px`.
- Contrastes : respecte les couples du §2. Le biscuit ne porte jamais de texte framboise en petit.
- Budget : **+30 Ko maximum par page** (Anton compris). À la fin, mesure à nouveau le poids de chaque page, mets à jour `src/data/sustainability.ts` et la page `/ce-site`, et donne-moi les chiffres avant/après.
