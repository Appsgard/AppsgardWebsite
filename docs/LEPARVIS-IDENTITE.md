# LeParvis — identité visuelle officielle

> L'identité officielle se trouve dans le dépôt `Appsgard/LeParvis`, dossier `branding/` (référence validée : `reference/logo-valide.png`). Le site **n'invente rien** : il reprend ces ressources telles quelles.

## Ce qui est intégré

| Élément | Source | Sur le site |
|---|---|---|
| Logo complet (version claire) | `branding/` → `tools/sources/leparvis-full-light.png` | Page `/leparvis` (hero), carte du catalogue, ligne de `/produits`, sur une plaque crème `#F6F3EB` |
| Icône (symbole P) | `branding/` → `tools/sources/leparvis-icon-512.png` | Pastille produit (cartes, en-têtes) |
| Couleurs | `leparvis-tokens.css` | Thème `[data-theme="leparvis"]` : or `#E1B75F` (version sombre) / `#C7902C`, bleu marine `#072237` |
| Slogan | `branding/README.md` | « Tout le monde se retrouve sur LeParvis. » |
| Image de partage | `leparvis-og-image.png` | `public/og/leparvis.png` |

Le contenu (`src/data/products.mjs`) suit `PRODUCT.md` : plateforme de vie locale pour les communes (habitants, mairie, associations). Il est présenté comme une liste d'**objectifs**, avec le statut « En développement » : aucune fonctionnalité n'est annoncée comme disponible. Rien ne suggère une affiliation officielle avec l'État ou une collectivité.

Les SVG du dépôt sont des dérivés techniques marqués « à valider ». Le site utilise donc les PNG validés.

> ⚠️ Le domaine `leparvis.app` appartient à une application tierce sans rapport. Il est interdit sur le site (contrôle automatique dans `scripts/check.mjs`).

## Mettre à jour quand la charte évolue

Le dépôt LeParvis s'enrichit au fil du temps. Pour reprendre ses dernières ressources :

```bash
bash tools/sync-leparvis.sh          # récupère branding/ via gh api → tools/sources/
python3 tools/images.py leparvis     # régénère src/assets/img/leparvis-* et public/og/leparvis.png
npm test
```

Si les couleurs changent, reporter les nouvelles valeurs dans `src/assets/css/tokens.css` (`[data-theme="leparvis"]`), puis vérifier les contrastes avec `node qa/a11y.cjs`.
