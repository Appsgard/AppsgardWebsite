# Audit de l'existant — 7 décembre 2026

## Dépôt

| Élément | Constat |
|---|---|
| Dépôt | `Appsgard/AppsgardWebsite` (public), branche `main`, 30 commits depuis juillet 2025 |
| Technologie | HTML/CSS statique, 2 pages (`index.html`, `squadmaster.html`), 1 feuille de style |
| Dépendances | Google Fonts (DM Sans, Outfit) chargées depuis `fonts.googleapis.com` ; aucun outil de build |
| Ressources | `Logo_v4.png` (1024², 1,8 Mo), `Banniere_v1.png` (1536×1024, 3,1 Mo), `screenshot.png` (aperçu README) |
| SEO | `sitemap.xml`, `robots.txt`, canonical + Open Graph + JSON-LD `SoftwareApplication` sur SquadMaster |
| Contact affiché | `appsgard.tech@gmail.com` (ancienne adresse Gmail) |
| README | Obsolète (mentionne `style.css` intégré et un dépôt `appsgard-landing`) |

## Production (https://appsgard.com)

| Vérification | Résultat |
|---|---|
| Hébergeur | **Netlify** confirmé (en-têtes `server: Netlify`, `cache-status: Netlify Edge`) |
| HTTPS / HSTS | Oui (`max-age=31536000`) |
| `www.appsgard.com` | Redirection 301 vers `https://appsgard.com/` ✔ |
| `/squadmaster` et `/squadmaster.html` | 200 tous les deux (canonical vers `/squadmaster`) |
| Version en ligne | ⚠️ **Commit `1619ed7` du 30 mai 2026** — les PR #1 et #2 (SEO SquadMaster du 12 juin : FAQ, JSON-LD, nouveaux titres) sont fusionnées dans `main` mais **ne sont pas en ligne** |
| `README.md`, `screenshot.png` | Servis publiquement (tout le dépôt était publié) |
| Pages légales | Aucune (`/mentions-legales`, `/privacy` → 404) |
| Sécurité | Pas de CSP ni d'en-têtes de sécurité spécifiques |

**Hypothèse sur le déploiement bloqué :** le dépôt a été transféré du compte personnel vers l'organisation `Appsgard` (les PR #1/#2 proviennent de `Appsgard/...`). Le lien GitHub ↔ Netlify (webhook / application GitHub) n'a vraisemblablement pas suivi. À vérifier dans *Netlify → Site configuration → Build & deploy → Continuous deployment* avant toute mise en production (voir `DEPLOIEMENT.md`).

## Domaine secondaire

`appsgard.fr` → 302 vers `http://www.appsgard.fr` → page OVHcloud « Site en construction » (pas de HTTPS). Le domaine n'est pas raccordé au site. Aucune modification DNS n'a été faite ; une procédure gratuite est proposée dans `DEPLOIEMENT.md`.

## Produits

| Produit | Constat |
|---|---|
| LeBanc | `lebanc.app` en ligne (application Angular, hébergée hors Netlify), bêta web, version EN/FR, pages `/help`, `/privacy`, `/terms`, `/legal`. Charte : vert `#1B4D3A`, crème `#F6F3EB`, logo banc. |
| LeParvis | **Aucune charte ni site trouvés.** Attention : `leparvis.app` existe mais appartient à un **service tiers sans lien** (application paroissiale « Le Parvis »). Le site ne pointe jamais vers ce domaine (contrôle automatique). |
| Lorkan | Aucun site public (`lorkan.app` ne répond pas). |
| SquadMaster | Dépôt public `Leidvor/SquadMaster`, release `v2.0.0`, icône et captures disponibles dans le dépôt. |

## Décisions techniques

- **Conserver Netlify, GitHub et OVH** : aucun nouveau service.
- **Générateur statique maison en Node.js sans aucune dépendance** (`scripts/build.mjs`) : composants réutilisables, FR/EN, catalogue produits piloté par les données, aucun risque de chaîne d'approvisionnement npm, build en < 0,1 s.
- **Polices auto-hébergées** (licence OFL) : suppression de la dépendance Google Fonts (RGPD, performance).
- **Aucun backend, aucune base de données, aucun formulaire, aucun traceur.**
- **URL historiques conservées** (`/`, `/squadmaster`, `/squadmaster.html`, `/Logo_v4.png`, `/Banniere_v1.png`, `/robots.txt`, `/sitemap.xml`).
- Seuls `README.md` et `screenshot.png` (aperçu de l'ancien site, sans valeur de référencement) ne sont plus publiés ; ils restent dans le dépôt.
