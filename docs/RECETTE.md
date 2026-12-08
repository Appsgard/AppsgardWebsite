# Recette — 7 décembre 2026

## Itération 2 (refonte visuelle « Forge numérique »)

| Contrôle | Résultat |
|---|---|
| `npm test` (build + invariants SEO, liens, contenus interdits dont « open source ») | ✓ 23 pages, 0 erreur ; SquadMaster 44/44 fragments historiques |
| axe-core WCAG 2.2 AA (`qa/a11y.cjs`, 17 pages × 2 formats) | ✓ 0 violation |
| WCAG 2.2 spécifiques (`qa/wcag22.cjs` : 2.4.11, 2.5.8, 3.2.6, 1.4.10) | ✓ 14 pages × 3 formats |
| Captures 390 / 820 / 1440 px (`qa/screenshots.cjs`) | ✓ aucune erreur console, aucun débordement horizontal |
| Lighthouse mobile (local) | perf 93–98, accessibilité, bonnes pratiques et SEO 100, CLS 0 |

SquadMaster : la page reprend à l'identique les textes historiques, « open source » compris (licence GPL-3.0 publiée le 8/12/2026, v2.0.1).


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

## Accessibilité — WCAG 2.2 niveau AA

**axe-core 4.10** : règles WCAG 2.0, 2.1 et **2.2** A/AA (`wcag22aa`) et bonnes pratiques, sur 17 pages en 2 formats. Résultat : **0 violation** (`node qa/a11y.cjs`).

**Critères 2.2 non couverts (ou mal couverts) par axe**, vérifiés par `node qa/wcag22.cjs` sur 14 pages en 3 formats (320, 390 et 1440 px) :

| Critère | Méthode | Résultat |
|---|---|---|
| 2.4.11 Focus non masqué (AA) | Parcours au clavier (Tab) de tous les éléments focalisables ; on vérifie que chacun reste au premier plan, sans être recouvert par l'en-tête collant (`elementFromPoint` sur chaque fragment) | ✅ Grâce à `scroll-padding-top` calé sur la hauteur de l'en-tête |
| 2.5.8 Taille des cibles (AA) | Toute cible hors texte courant mesure au moins 24 × 24 px | ✅ Corrigé : liens « Toutes les releases / Code source / Discord » de SquadMaster portés à 44 px de haut |
| 3.2.6 Aide cohérente (A) | Liens Contact et Support présents dans le pied de page de chaque page, dans le même ordre | ✅ |
| 1.4.10 Redistribution | Aucun défilement horizontal à 320 px | ✅ |
| 3.3.7 Saisie redondante, 3.3.8 Authentification accessible | Le site n'a ni formulaire ni authentification | Sans objet |
| 2.4.12 et 2.4.13 | Niveau AAA | Hors périmètre |

Également vérifiés :
- lien d'évitement et focus visible (contour or de 3 px) ;
- contrastes, y compris le thème clair de LeBanc ;
- `prefers-reduced-motion` respecté ;
- liens externes annoncés « nouvel onglet » ;
- langue des passages anglais balisée.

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

## Liens externes (revérifiés le 7/12/2026)

Les 14 liens externes uniques du site répondent **200** :
- lebanc.app, avec /help, /privacy, /terms et /legal ;
- Discord ;
- dotnet.microsoft.com ;
- cnil.fr ;
- netlify.com ;
- docs.github.com.

Les 4 URL `github.com/Leidvor/SquadMaster` (dépôt, /issues, /releases, /releases/latest) renvoient 403 **depuis l'environnement de recette uniquement**, à cause du filtrage réseau. Le dépôt public a été vérifié par clone : commit `93a78e1`, release `v2.0.0`. À contrôler une fois depuis votre navigateur : l'onglet *Issues* doit être activé.

## Adresses de contact

DNS vérifié : MX OVH, SPF présent, pas de DMARC. Les tests d'envoi et de réponse sont à faire par vous ; voir `JURIDIQUE-A-COMPLETER.md`, section « Adresses de contact publiées ».

## Relancer la recette

```bash
npm test
npm run serve &
cd qa && npm install && cd ..
node qa/screenshots.cjs      # captures dans qa/reports/screens
node qa/a11y.cjs
node qa/wcag22.cjs
node qa/lighthouse.mjs
```
