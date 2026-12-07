# Bilan des coûts

**Aucun achat, aucun abonnement, aucun nouveau service n'a été souscrit ou ajouté.**

| Poste | Avant | Après | Coût supplémentaire |
|---|---|---|---|
| Hébergement | Netlify (offre actuelle) | Netlify (même site, même offre) | 0 € |
| Build | Aucun (publication directe) | `npm run build` sur Netlify : < 1 s de génération, Node fourni par Netlify | 0 € (quelques secondes de build par déploiement, très en deçà des quotas gratuits) |
| Domaines | appsgard.com / appsgard.fr chez OVHcloud | Inchangés | 0 € |
| DNS, redirections e-mail, Search Console | OVH / Google | **Non modifiés** | 0 € |
| Polices | Google Fonts (externe) | Auto-hébergées (licence OFL gratuite) | 0 € |
| Dépendances npm du site | Aucune | **Aucune** | 0 € |
| Outils de recette (`qa/`) | — | axe-core, Lighthouse (open source, locaux, non déployés) | 0 € |
| Formulaires, analytics, CDN, base de données | — | Aucun | 0 € |

## Points de vigilance

- **Quota Netlify** : selon votre formule (historique en minutes de build, ou nouvelle formule à crédits), chaque déploiement de production consomme un quota. Le site se génère en quelques secondes ; un usage normal (quelques déploiements par mois) reste dans l'offre gratuite. Évitez les dizaines de déploiements quotidiens.
- **Deploy previews / branch deploys** : inclus dans l'offre gratuite Netlify, mais consomment aussi des minutes/crédits de build.
- **appsgard.fr** : le raccorder comme alias de domaine sur Netlify est gratuit (voir `DEPLOIEMENT.md`) ; nécessite une modification DNS chez OVH, non effectuée.
- Les badges App Store / Google Play, le jour venu, sont gratuits.
