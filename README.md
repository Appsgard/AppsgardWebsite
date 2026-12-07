[![Netlify Status](https://api.netlify.com/api/v1/badges/8641037c-f463-4721-8744-03e93f26bb90/deploy-status)](https://app.netlify.com/projects/appsgard/deploys)

# Appsgard — site officiel

> *Tech from the realm of the gods*

Vitrine d'**Appsgard**, éditeur français de logiciels, d'applications et de plateformes numériques : LeBanc, LeParvis, Lorkan et SquadMaster.

🌐 https://appsgard.com · 🇬🇧 https://appsgard.com/en/

![Aperçu de la page d'accueil](./screenshot.png)

## En bref

- Site **statique**, bilingue **FR / EN**, généré par un script Node.js **sans aucune dépendance**.
- Hébergé sur **Netlify** (offre existante), déployé depuis `main`.
- Aucun cookie, aucun traceur, aucun backend, polices auto-hébergées.
- URL historiques conservées (`/`, `/squadmaster`, `/squadmaster.html`, `/Logo_v4.png`…).

## Commandes

```bash
npm run build   # génère dist/
npm run check   # contrôles : liens, SEO, hreflang, CSP, invariants SquadMaster, contenus interdits
npm test        # build + check
npm run serve   # prévisualisation sur http://localhost:8080 (comportement Netlify)
node scripts/preview-relative.mjs  # copie à chemins relatifs (prévisualisation hors Netlify)
```

Node ≥ 20. Aucun `npm install` nécessaire pour le site.

## Structure

```
src/
  data/        site.mjs (coordonnées, statut juridique) · products.mjs (catalogue) · routes.mjs
  components/  layout (head, en-tête, pied de page) · blocks (cartes, sections…) · icons · marks · device
  pages/       une page = un module qui produit FR et EN
  assets/      css/ (tokens, base, composants) · js/ · fonts/ (OFL) · img/
public/        fichiers copiés tels quels (robots.txt, favicons, og/, Logo_v4.png…)
scripts/       build.mjs · check.mjs · serve.mjs
tools/         génération des images (images.py, og.cjs) — à lancer manuellement
qa/            recette : captures, axe-core, Lighthouse (dépendances isolées, non déployées)
tests/         pages historiques de référence (SEO SquadMaster)
docs/          audit, recette, déploiement, juridique, stores, coûts
```

## Ajouter un produit

1. Ajouter une entrée dans `src/data/products.mjs` (nom, routes FR/EN, statut réel, textes FR/EN, SEO).
2. Ajouter son thème `[data-theme="…"]` dans `src/assets/css/tokens.css`.
3. Ajouter sa marque dans `src/components/marks.mjs` (logo officiel ou SVG).
4. `npm test`.

La carte d'accueil, la page Produits, la page produit, le pied de page, l'assistance, le sitemap et les balises hreflang sont générés automatiquement.

## Règles éditoriales

- Ne jamais présenter comme disponible une fonctionnalité non livrée.
- Aucun badge App Store / Google Play avant publication effective (bloqué par `npm run check`).
- Adresses publiques uniquement : `contact@`, `support@`, `privacy@appsgard.com`.
- Informations juridiques : voir `docs/JURIDIQUE-A-COMPLETER.md` (bascule automatique après immatriculation).
- Page SquadMaster : titre, description, canonical, Open Graph et JSON-LD figés (vérifiés par `npm run check`).

## Documentation

- [Audit de l'existant](docs/AUDIT.md)
- [Design system](docs/DESIGN-SYSTEM.md)
- [Recette](docs/RECETTE.md)
- [Prévisualisation et déploiement](docs/DEPLOIEMENT.md)
- [Éléments juridiques à compléter](docs/JURIDIQUE-A-COMPLETER.md)
- [Exigences Apple / Google](docs/STORES-APPLE-GOOGLE.md)
- [Bilan des coûts](docs/COUTS.md)
- [LeBanc : suppression de compte (Apple / Google)](docs/SUPPRESSION-COMPTE-LEBANC.md)
- [LeParvis : intégration de l'identité officielle](docs/LEPARVIS-IDENTITE.md)
- [SquadMaster : étude de licence](docs/LICENCE-SQUADMASTER.md)

## Licence

© 2026 Lucas Gourmelon (projet Appsgard, SASU en cours de constitution) — tous droits réservés. Polices DM Sans, Outfit et Cinzel sous licence SIL Open Font License 1.1 (`src/assets/fonts/`).
