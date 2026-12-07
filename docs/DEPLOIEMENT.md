# Prévisualisation et déploiement

> Rien n'a été déployé en production. La refonte est sur la branche `lorkan/loving-cerf-rh9yo0`.

## 1. Prévisualiser localement

```bash
npm test          # build + contrôles automatiques
npm run serve     # http://localhost:8080 (reproduit Netlify : URL propres, 404, CSP)
```

Node ≥ 20, aucune installation (`npm install` inutile).

## 2. Prévisualiser sur Netlify (sans toucher à la production)

1. Ouvrir une pull request de la branche vers `main` sur GitHub.
2. Si le lien GitHub ↔ Netlify fonctionne, Netlify publie une **Deploy Preview** (`deploy-preview-N--<site>.netlify.app`) sans impact sur appsgard.com.
3. **Si aucune preview n'apparaît**, c'est la confirmation que l'intégration continue est cassée (production figée au 30 mai, voir `AUDIT.md`). Dans Netlify : *Site configuration → Build & deploy → Continuous deployment → Repository* : relier `Appsgard/AppsgardWebsite`, branche de production `main`. Autoriser l'application Netlify sur l'organisation GitHub `Appsgard` si demandé.

> ⚠️ Une fois le dépôt relié, **toute fusion dans `main` sera déployée en production**. Ne fusionnez qu'après validation de la preview.

## 3. Paramètres Netlify attendus

Ils sont portés par `netlify.toml` (prioritaires sur l'interface) :

| Paramètre | Valeur |
|---|---|
| Build command | `npm run build` |
| Publish directory | `dist` |
| Node | 22 (`NODE_VERSION`) |
| En-têtes | générés dans `dist/_headers` (CSP stricte, cache immuable des ressources fingerprintées) |

Si l'interface Netlify définit un *Base directory*, le laisser vide.

## 4. Mise en production (après votre accord)

1. Fusionner la PR dans `main`.
2. Vérifier le déploiement dans Netlify (*Deploys*), puis :
   - https://appsgard.com/ et https://appsgard.com/en/
   - https://appsgard.com/squadmaster (titre et description inchangés)
   - https://appsgard.com/squadmaster.html (toujours 200)
   - https://appsgard.com/sitemap.xml
3. Google Search Console (propriété déjà vérifiée, rien à modifier) : *Sitemaps* → resoumettre `sitemap.xml` ; *Inspection d'URL* → demander l'indexation de `/`, `/squadmaster`, `/lebanc`.

**Retour arrière** : Netlify → *Deploys* → sélectionner le déploiement précédent → *Publish deploy* (instantané, gratuit).

## 5. appsgard.fr (optionnel, gratuit, non effectué)

Aujourd'hui `appsgard.fr` affiche la page OVH « Site en construction ». Pour le rediriger vers appsgard.com :

1. Netlify → *Domain management* → *Add domain alias* : `appsgard.fr` et `www.appsgard.fr` (Netlify redirige les alias vers le domaine principal et fournit le certificat HTTPS).
2. Chez OVH, zone DNS de `appsgard.fr` : enregistrements indiqués par Netlify (A vers le load balancer Netlify, CNAME `www`).
3. **Ne pas toucher** aux enregistrements MX / SPF / TXT existants (e-mail et vérifications Google).

Cette étape modifie le DNS : elle n'a pas été réalisée, conformément à la consigne.
