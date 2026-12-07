# Recette — 7 décembre 2026

## Contrôles automatiques (`npm test`)

`scripts/check.mjs` sur les 23 pages générées : **0 erreur, 0 avertissement**.

- titre, description (70–165 car.), `lang`, un seul `h1`, canonical, `hreflang` FR/EN/x-default **réciproques** ;
- tous les liens internes, ancres, `src`/`srcset` et `og:image` résolus ;
- JSON-LD valide ; aucune image sans `alt` ; liens `_blank` avec `rel="noopener"` ;
- compatibilité CSP : aucun style ni script inline non autorisé ;
- **contenus interdits** : adresses admin@/billing@/developer@, Gmail, données personnelles, identifiants juridiques chiffrés, D-U-N-S, mentions de disponibilité sur les stores, traceurs, polices Google, lien vers le site homonyme `leparvis.app` ;
- seules `contact@`, `support@` et `privacy@appsgard.com` sont autorisées en `mailto:` ;
- sitemap : chaque URL existe, URL historiques présentes ; `robots.txt` inchangé.

## Préservation SquadMaster (référencement)

Comparaison automatique avec la page historique (`tests/fixtures/squadmaster-legacy.html`, commit `3cca196`) :

| Élément | Résultat |
|---|---|
| URL `/squadmaster` et `/squadmaster.html` | ✅ servies (200) |
| `<title>`, meta description | ✅ identiques |
| Canonical `https://appsgard.com/squadmaster` | ✅ identique |
| Open Graph / Twitter (titre, description, URL, image `Logo_v4.png`) | ✅ identiques |
| JSON-LD `SoftwareApplication` | ✅ strictement identique |
| Textes (présentation, fonctionnalités, premier lancement, alternative, FAQ, fermeture) | ✅ 45/45 fragments retrouvés |
| Liens Releases (latest + toutes), code source, Discord, SDK .NET 8 | ✅ présents |
| Bouton de téléchargement dynamique (API GitHub) | ✅ conservé (CSP : `connect-src api.github.com`) |
| Sitemap | ✅ `/squadmaster` présent |

Ajouts : version anglaise `/en/squadmaster` (hreflang), fil d'Ariane (+ BreadcrumbList), icône, capture de l'application, liens d'assistance. Les titres de fonctionnalités passent de `h4` à `h3` (hiérarchie corrigée).

> Note : la production actuelle sert encore l'ancienne version du 30 mai ; la mise en ligne publiera donc *aussi* les améliorations SEO des PR #1 et #2 jamais déployées.

## Responsive

Captures pleine page de 22 pages en 390 px (mobile), 820 px (tablette) et 1440 px (bureau) : **aucune erreur console, aucun débordement horizontal**. Menu mobile : ouverture/fermeture, `aria-expanded`, libellé dynamique, touche Échap. Site utilisable sans JavaScript (navigation visible, contenus non masqués).

## Accessibilité

axe-core 4.10, règles WCAG 2.0/2.1 A et AA + bonnes pratiques, 17 pages × 2 formats : **0 violation**.
Également : lien d'évitement, focus visible, contrastes vérifiés (y compris thèmes clairs LeBanc/LeParvis), `prefers-reduced-motion` respecté, liens externes annoncés « nouvel onglet », langue des passages anglais balisée.

## Performance (Lighthouse 12, mobile simulé, serveur local sans compression)

| Page | Perf. | Access. | Bonnes pratiques | SEO | LCP | CLS | TBT | Poids |
|---|---|---|---|---|---|---|---|---|
| `/` | 95 | 100 | 100 | 100 | 2,9 s | 0 | 0 ms | 325 Kio |
| `/lebanc` | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms | 165 Kio |
| `/squadmaster` | 98 | 100 | 100 | 100 | 2,4 s | 0 | 0 ms | 244 Kio |
| `/en/` | 95 | 100 | 100 | 100 | 2,9 s | 0 | 0 ms | 333 Kio |
| `/support` | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms | 161 Kio |

En production, la compression Brotli de Netlify réduira encore le poids du HTML, CSS et JS.

## Sécurité

CSP stricte (`default-src 'self'`, script inline unique autorisé par empreinte SHA-256), `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, HSTS (déjà fourni par Netlify), `/.well-known/security.txt`. Aucun formulaire, cookie ni backend.

## Liens externes

Tous testés le 7/12/2026 : lebanc.app (+ /help, /privacy, /terms, /legal), Discord, dotnet.microsoft.com, cnil.fr, netlify.com, docs.github.com → 200. Les URL github.com/Leidvor/SquadMaster n'étaient pas joignables depuis l'environnement de recette (filtrage réseau), mais le dépôt public a été vérifié par clone (release `v2.0.0`). À confirmer : l'onglet *Issues* du dépôt est bien activé (lien « GitHub Issues » de la page Assistance).

## Relancer la recette

```bash
npm test
npm run serve &
cd qa && npm install && cd ..
node qa/screenshots.cjs      # captures dans qa/reports/screens
node qa/a11y.cjs
node qa/lighthouse.mjs
```
