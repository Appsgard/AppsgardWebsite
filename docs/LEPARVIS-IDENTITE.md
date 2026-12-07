# LeParvis — intégration de l'identité visuelle officielle

> Décision du 7/12/2026 : l'identité officielle de LeParvis existe déjà. Le site ne doit **pas** en créer une nouvelle ; il doit intégrer les ressources existantes.

## Ce qui a été fait

Les fichiers officiels n'ont été trouvés à aucun endroit accessible depuis cette session :
- les dépôts GitHub de l'organisation Appsgard ;
- vos artefacts Claude (recherche « parvis » vide) ;
- le dépôt du site.

En attendant, l'identité provisoire que j'avais dessinée a été **retirée** :

| Élément | Avant | Maintenant |
|---|---|---|
| Logo (cartes, en-tête de page) | Pictogramme sur mesure bleu marine/bronze | Pictogramme générique « bâtiment » aux couleurs d'Appsgard (`mark--placeholder`), qui n'est pas présenté comme un logo |
| Palette de la page `/leparvis` | Crème/bleu marine/bronze | Thème neutre noir et or d'Appsgard |
| Image de partage (`og/leparvis.png`) | Visuel dédié | Supprimée : l'image Appsgard par défaut est utilisée |

Les textes (objectifs, statut « en développement ») sont inchangés.

> ⚠️ Le domaine `leparvis.app` appartient à une application tierce sans rapport. Il est interdit sur le site (contrôle automatique dans `scripts/check.mjs`).

## Ce dont j'ai besoin

Déposez les fichiers dans `tools/sources/leparvis/` (ou indiquez-moi où les récupérer). Idéalement :

1. le logo en **SVG** (ou un PNG ≥ 1024 px, fond transparent), en version couleur et en version monochrome si elle existe ;
2. l'icône ou le symbole seul, au format carré ;
3. la **charte** : couleurs (hex), typographies (avec leur licence), règles d'usage et zones de protection ;
4. une image de partage, si elle existe déjà.

## Intégration (environ 30 minutes une fois les fichiers reçus)

1. Optimiser les images avec `tools/images.py` (WebP et PNG, 128/256/480 px) dans `src/assets/img/leparvis-*`.
2. Dans `src/components/marks.mjs`, remplacer `leparvisSvg` par l'image officielle, comme pour LeBanc et SquadMaster.
3. Dans `src/assets/css/tokens.css`, remplacer les valeurs de `[data-theme="leparvis"]` par celles de la charte. Si le fond est clair, remettre `light: true` dans `src/data/products.mjs`, puis vérifier les contrastes avec `node qa/a11y.cjs`.
4. Pour l'image de partage : ajouter un modèle dans `tools/og.cjs` à partir des éléments officiels, ou déposer l'image fournie dans `public/og/leparvis.png`. Ajouter ensuite `seo.image` dans `products.mjs`.
5. Lancer `npm test`, puis la recette (`docs/RECETTE.md`).
