# Design system Appsgard — « Forge numérique » (v2)

Identité : noir et or, inspirée de l'emblème (l'arche) et de la bannière historique
« Forging the future of apps » (traces de circuit, faisceau de lumière). Sobre et
professionnelle : pas d'ornement médiéval, pas d'effet « jeu vidéo ».

## Fichiers

| Fichier | Rôle |
|---|---|
| `src/assets/css/tokens.css` | Couleurs, typographie, espacements, rayons, ombres, mouvement, thèmes produits |
| `src/assets/css/base.css` | Réinitialisation, typographie, mise en page (`.wrap`, `.section`, `.grid`, `.split`), utilitaires |
| `src/assets/css/components.css` | Composants réutilisables (numérotés 1 à 15) |
| `src/assets/css/sections.css` | Compositions de sections (héros, catalogue, méthode, CTA, pages produit…) |
| `src/assets/css/motion.css` | Animations, toutes neutralisées par `prefers-reduced-motion: reduce` |
| `src/components/blocks.mjs` | Gabarits HTML : `sectionHead`, `badge`, `productCard`, `featureGrid`, `callout`, `pageHero`, `cta`… |
| `src/components/visuals.mjs` | Décors (`circuit`, `decor`), emblème (`sanctum`), illustrations, captures réelles |

Les feuilles sont concaténées et minifiées par `scripts/build.mjs`. Aucun style inline n'est permis, pour respecter la CSP.

## Fondations

- **Couleurs** : fond `--bg #07080b`, surfaces `--surface`, `-2` et `-3`, encre `--ink` / `-2` / `-3` (contrastes AA vérifiés), gamme or `--gold-50…700`, `--grad-gold`.
- **Typographies** (auto-hébergées) :
  - Outfit pour les titres ;
  - DM Sans pour le texte ;
  - Cinzel pour les accents de marque uniquement (sur-titres, chiffres runiques, devise, logotype). Jamais pour un paragraphe.
- **Échelle** : `--fs-xs` à `--fs-display`, tailles fluides avec `clamp()`.
- **Mise en page** :
  - conteneur `--wrap: 1320px` (840px pour `--wrap-narrow`, réservé aux textes longs) ;
  - marges latérales `--gutter` fluides ;
  - rythme vertical `--section` (3,5 à 6rem) et `--section-tight`. Deux sections consécutives ne cumulent pas leur espacement.
- **En-tête** : fond opaque, donc aucune transparence au défilement. Au défilement, `main.js` ajoute `.is-scrolled`, qui affiche une ombre et un liseré doré.

## Thèmes produits

Chaque produit reste dans l'univers sombre Appsgard et n'apporte que son accent, via `[data-theme]`. Variables : `--p-accent`, `--p-fill`, `--p-on-fill`, `--p-tint`, `--p-line`, `--p-glow`.

| Produit | Accent | Source |
|---|---|---|
| Appsgard (défaut) | or | logo |
| LeBanc | vert `#79d3a4` / `#1f5a43` | charte de lebanc.app |
| LeParvis | or `#E1B75F` / `#C7902C`, bleu marine `#072237`, crème `#F6F3EB` | charte officielle (`Appsgard/LeParvis`, `branding/`) |
| Lorkan | or `#E6B345` sur bleu nuit `#031226` | logo officiel (`Leidvor/lorkan-core`, `app/web/brand/`) |
| SquadMaster | vert `#4fd59a` | icône de l'application |

## Composants et variantes

| Composant | Classe | Variantes |
|---|---|---|
| Bouton | `.btn` | `--primary` (or), `--secondary`, `--ghost`, `--product`, `--product-outline`, `--sm`, `--lg` |
| Lien | `.link-arrow`, `.link-list` | — |
| Badge de statut | `.badge` | `--available`, `--beta`, `--development`, `--research`, `--neutral` |
| Sur-titre | `.eyebrow` | trait + losange, en Cinzel |
| En-tête de section | `.section-head` | `--center`, `--split` (titre à gauche, texte à droite) |
| Carte | `.card` | `--interactive` (soulèvement, lien étiré `.card__link`), `--feature`, `--product`, `--accent`, `--quiet` |
| Pictogramme | `.icon-tile` | `--lg` |
| Marque produit | `.mark`, `.mark-row` | — |
| Encadré | `.callout` | info (défaut), `--warning`, `--legal` |
| Cadre de visuel | `.frame` | `__bar` (navigateur), `--phone`, `--window` ; composition `.duo` |
| Arche | `.arch` | `--art`, `--hero` |
| Décors | `.decor`, `.circuit` (`--draw`), `.beam`, `.glow`, `.rune-rule` | — |
| Listes | `.checklist`, `.steps`, `.faq` | — |
| Texte long | `.prose`, `.doc-layout`, `.toc` | — |
| Formulaires | `.field`, `.input`, `.select`, `.textarea`, `.checkbox` | prêts, pas encore utilisés (aucun formulaire : pas de traitement serveur) |

## Visuels : règles

- **LeBanc** : uniquement des **captures réelles** du site public lebanc.app (sources dans `tools/sources/`, conversion par `tools/images.py`). Les captures de l'application connectée restent à fournir.
- **SquadMaster** : capture réelle de la fenêtre principale.
- **LeParvis** : logo et icône officiels (PNG du dossier `branding/` du dépôt `Appsgard/LeParvis`), présentés sur une plaque crème (`.logo-plate`) conforme à la version claire validée. Les SVG du dépôt sont marqués « à valider » et ne sont pas utilisés. Mise à jour : `bash tools/sync-leparvis.sh && python3 tools/images.py leparvis`.
- **Lorkan** : logo officiel (copie de référence `tools/sources/lorkan-logo.svg`) dans l'en-tête de page. Les vignettes et la section « Le cerveau de Lorkan » utilisent l'illustration `lorkanBrain()` (`src/components/visuals.mjs`, données dans `src/data/lorkan-brain.mjs`) : noms des composants et rôle en une ligne, tirés du README de `Leidvor/lorkan-core` (Nexus et Council inclus, par leur seul rôle). Jamais de machine, fournisseur, modèle, identifiant, port ni état de déploiement.
- Toute maquette fictive est proscrite (l'ancien `device.mjs` a été supprimé).

## Mouvement

Les animations sont courtes et liées à la marque, et respectent `prefers-reduced-motion` :
- apparition au défilement (`.reveal`, décalages `--d1…d4`) ;
- traces de circuit dessinées une fois au chargement ;
- faisceau et lueur de l'emblème qui « respirent » lentement.

Le contenu reste visible sans JavaScript. Le texte du héros n'est pas animé, pour préserver le LCP.
