# Prévisualisation, liaison GitHub ↔ Netlify et déploiement

> **État au 7/12/2026** : la liaison GitHub → Netlify est **rétablie**. `main` (commit `3cca196`) a été publié en production. La publication automatique est active et les Deploy Previews sont activées pour toutes les PR vers `main`.

## Fonctionnement définitif

| Événement | Effet Netlify |
|---|---|
| Ouverture ou mise à jour d'une **pull request vers `main`** | **Deploy Preview** automatique (`deploy-preview-<n>--<site>.netlify.app`), sans impact sur appsgard.com |
| **Push ou merge sur `main`** | **Publication automatique en production** sur appsgard.com |

Conséquence : **ne rien pousser ni fusionner sur `main` sans validation de la Deploy Preview**. La refonte (PR [#3](https://github.com/Appsgard/AppsgardWebsite/pull/3)) reste en brouillon jusqu'à votre accord.

Les sections 1 et 2 ci-dessous documentent la remise en service (historique).

## 1. Diagnostic : conséquences du transfert du dépôt

| Fait constaté | Conséquence |
|---|---|
| Le dépôt a été transféré du compte personnel `Leidvor` vers l'organisation `Appsgard`. | GitHub redirige les anciennes URL, mais l'**installation de l'application GitHub « Netlify »** est rattachée au compte qui l'a faite (`Leidvor`) : elle ne couvre pas les dépôts de l'organisation `Appsgard`. |
| Production figée au commit `1619ed7` (30/05/2026). Les fusions des PR #1 et #2 (12/06) n'ont jamais été déployées. | Netlify ne reçoit plus les événements `push` du dépôt. |
| Aucun « Deploy Preview » ni statut Netlify sur les PR #1, #2 et #3. | Même cause : Netlify n'a plus accès au dépôt. |
| Le badge Netlify affiche « success ». | C'est le statut du **dernier** déploiement (30/05). Il ne prouve pas que l'intégration fonctionne. |

**Conclusion** : autoriser Netlify sur l'organisation `Appsgard`, puis relier le site au dépôt sous son nouveau nom.

> ⚠️ **Piège** : dès que le dépôt est relié, Netlify peut lancer un **build de production de `main`**, qui contient les modifications SEO du 12 juin jamais publiées. **Verrouillez la publication avant de relier** (étape 2.1) : rien ne changera sur appsgard.com tant que vous ne l'aurez pas décidé.

## 2. Vos actions, dans l'ordre

### 2.1 Netlify : verrouiller la production (30 s)

app.netlify.com → votre site → **Deploys** → **Lock to stop auto publishing**.
Les builds continuent, mais la version en ligne reste celle du 30/05 jusqu'à une publication manuelle.

### 2.2 GitHub : autoriser Netlify sur l'organisation (2 min, propriétaire de l'organisation)

1. Ouvrir https://github.com/apps/netlify/installations/new.
2. Choisir **Appsgard**, l'organisation et non le compte personnel.
3. *Only select repositories* → `AppsgardWebsite` → **Install**.
4. Si une approbation est demandée, la valider dans *github.com/organizations/Appsgard/settings/installations*.

### 2.3 Netlify : relier le dépôt (2 min)

1. Votre site → **Site configuration → Build & deploy → Continuous deployment**.
2. Dans *Repository* → **Manage repository → Link to a different repository** → GitHub.
3. Choisir **Appsgard/AppsgardWebsite**.
4. Vérifier :

| Paramètre | Valeur attendue |
|---|---|
| Production branch | `main` |
| Base directory | *(vide)* |
| Build command | `npm run build` (également dans `netlify.toml`, qui prime) |
| Publish directory | `dist` |
| Deploy Previews | **Any pull request against your production branch** |
| Branch deploys | *Deploy only the production branch* |

Node 22 est imposé par `netlify.toml`. Aucune variable d'environnement n'est nécessaire.

### 2.4 Vérifier sans toucher à la production

1. Sur la PR #3 doit apparaître un statut Netlify avec l'URL `https://deploy-preview-3--<votre-site>.netlify.app`. Sinon, prévenez-moi : un nouveau commit sur la branche déclenchera la preview.
2. **Cette URL est la prévisualisation finale** :
   - consultable dans n'importe quel navigateur, y compris sur mobile ;
   - identique à la future production : URL propres, en-têtes de sécurité, redirections, 404.
3. Le build de `main` déclenché par la liaison apparaît comme « not published » (verrou) : c'est normal.

## 3. Prévisualisation disponible dès maintenant

En attendant la liaison, une copie de la refonte est publiée comme **artefact Claude privé**, visible par vous seul et ouvrable sur mobile : *Appsgard — prévisualisation de la refonte*.

Elle est générée par `node scripts/preview-relative.mjs`, avec des chemins relatifs et `noindex`. Elle sert à relire le contenu et le rendu. Limites, que la Deploy Preview n'aura pas :

- les URL se terminent par `.html` ;
- l'appel à l'API GitHub (numéro de la dernière version de SquadMaster) est bloqué ;
- les en-têtes (CSP) et redirections Netlify ne s'appliquent pas.

## 4. Mise en production (uniquement après votre validation de la Deploy Preview)

1. Passer la PR #3 en « Ready for review », puis la **fusionner dans `main`**.
2. Netlify construit `main`. Le site étant verrouillé, rien n'est publié automatiquement.
3. *Deploys* → ce build → **Publish deploy**, puis **Unlock** pour réactiver la publication automatique.
4. Contrôles :
   - `/` et `/en/` ;
   - `/squadmaster` (titre et description inchangés) et `/squadmaster.html` (200) ;
   - `/sitemap.xml` et `/robots.txt` ;
   - redirections 301 de `/privacy`, `/legal` et `/about`.
5. Google Search Console (propriété déjà vérifiée, **rien à modifier dans le DNS**) :
   - *Sitemaps* → resoumettre `sitemap.xml` ;
   - *Inspection d'URL* → demander l'indexation de `/`, `/squadmaster` et `/lebanc`.

**Retour arrière** : *Deploys* → déploiement précédent → **Publish deploy**. C'est instantané et gratuit.

**Coût** : l'offre gratuite couvre ce site statique (environ 2,5 Mo, aucune fonction serveur). Si votre compte est sur l'offre à crédits, chaque déploiement de production en consomme : vérifiez *Team → Billing → Usage* après la première semaine. Aucun module payant n'est utilisé (Forms, Functions, Analytics, Identity).

## 5. appsgard.fr → appsgard.com (301 permanente, HTTPS, gratuit)

### État actuel (DNS public, 7/12/2026)

| Enregistrement | appsgard.fr | appsgard.com |
|---|---|---|
| NS | dns100.ovh.net, ns100.ovh.net | idem |
| A (apex) | `213.186.33.5` (OVH) | `75.2.60.5` (Netlify) |
| www | A `213.186.33.5` | → Netlify |
| MX | mx1/mx2/mx3.mail.ovh.net | idem |
| TXT | `v=spf1 include:mx.ovh.com -all`, `1\|www.appsgard.fr` (marqueur de redirection OVH) | SPF, 3 × `google-site-verification`, `1\|www.appsgard.com` |

Aujourd'hui, `http://appsgard.fr` renvoie un **302** (temporaire) vers la page OVH « Site en construction ». `https://appsgard.fr` n'a **pas de certificat valide**.

Une redirection OVH ne fournit pas HTTPS. La solution gratuite avec HTTPS est l'**alias de domaine Netlify** : Netlify sert les alias en 301 vers le domaine principal et émet un certificat Let's Encrypt gratuit.

### Vos actions

1. **Netlify** → *Domain management* → **Add domain alias** → `appsgard.fr`, puis `www.appsgard.fr`.
2. **OVH** → *Domaines* → `appsgard.fr` :
   - onglet **Redirection** : supprimer la redirection OVH si elle est listée (cela retire l'A `213.186.33.5` et le TXT `1|www.appsgard.fr`) ;
   - onglet **Zone DNS** : `appsgard.fr.` **A** → `75.2.60.5`, ou la valeur affichée par Netlify ;
   - onglet **Zone DNS** : supprimer l'A de `www`, puis créer `www.appsgard.fr.` **CNAME** → `<votre-site>.netlify.app.`
3. **Ne pas toucher** :
   - les enregistrements **MX** et **SPF** ;
   - les DKIM éventuels ;
   - toute la zone **appsgard.com**, dont les `google-site-verification`.
4. Après propagation (de quelques minutes à 24 h) : Netlify → *HTTPS* → **Verify DNS configuration** → certificat émis.
5. Contrôle. Résultat attendu : `301` vers `https://appsgard.com/squadmaster`.

   ```bash
   curl -sI https://appsgard.fr/squadmaster
   ```

Je n'ai fait aucune de ces modifications DNS, conformément à la consigne.

## 6. Prévisualiser localement

```bash
npm test          # build + contrôles automatiques
npm run serve     # http://localhost:8080 (reproduit Netlify : URL propres, 404, CSP, redirections)
```
