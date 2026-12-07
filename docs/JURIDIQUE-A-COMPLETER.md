# Éléments juridiques à compléter

> Ce document n'est pas un avis juridique. Faites valider les mentions définitives par votre expert-comptable ou un conseil avant publication.

## Situation actuelle (publiée par défaut)

`src/data/site.mjs` → `company.status: "pending"`. Le site affiche alors :

- « Appsgard — société par actions simplifiée unipersonnelle (SASU) de droit français **en cours de constitution**, non encore immatriculée » ;
- capital, siège, RCS/SIREN, TVA : « publié dès l'immatriculation » ;
- éditeur : « Appsgard (société en cours de constitution), représentée par son fondateur » ;
- directeur de la publication : « Le fondateur d'Appsgard » ;
- hébergeur : Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, États-Unis (adresse vérifiée sur netlify.com le 7/12/2026).

Aucun numéro, aucune adresse personnelle, aucun nom n'est publié.

### ⚠️ Point à arbitrer avant la mise en production

L'article 6 III de la LCEN impose à un éditeur **professionnel** d'indiquer ses nom et prénom (personne physique) ou sa dénomination (personne morale) ainsi que le nom du **directeur de la publication**. Tant que la société n'existe pas, le fondateur est l'éditeur réel du site. Deux options :

1. **Publier le nom du fondateur** comme directeur de la publication (renseigner `company.publicationDirector`) — option la plus sûre juridiquement ;
2. Conserver la formulation actuelle jusqu'à l'immatriculation (quelques semaines), en acceptant un risque faible.

Le choix vous appartient ; rien n'est publié sans votre validation.

## Après immatriculation

1. Dans `src/data/site.mjs`, renseigner :

   | Champ | Exemple de format | Source |
   |---|---|---|
   | `legalName` | `Appsgard` | Extrait Kbis |
   | `shareCapital` | `1 000 €` | Statuts |
   | `siren` | `123 456 789` | Kbis / INPI |
   | `siret` | `123 456 789 00012` | Avis de situation INSEE |
   | `rcs` | `RCS Ville 123 456 789` | Kbis |
   | `vat` | `FR12 123456789` | Impots.gouv (si assujetti) |
   | `address` | Adresse du siège | **Validation explicite requise** (domiciliation recommandée plutôt que l'adresse personnelle) |
   | `publicationDirector` | Prénom Nom, Président | Statuts |
   | `registeredOn` | `2027-01-05` | Kbis |

2. Passer `status` à `"registered"` et mettre à jour `legalUpdated`.
3. `npm test` : le build **échoue** si un champ obligatoire manque (garde-fou `assertCompanyConfig`).
4. Les pages Mentions légales, Confidentialité, À propos et le pied de page basculent automatiquement sur la version « société immatriculée ».

Le numéro D-U-N-S n'est pas publié (inutile au public) ; le champ `duns` sert d'aide-mémoire.

## Confidentialité

- `/confidentialite` et `/en/privacy` couvrent **uniquement appsgard.com** (journaux Netlify, e-mails reçus via OVH → Gmail, appel à l'API GitHub sur la page SquadMaster). Aucun cookie, aucune mesure d'audience.
- Chaque application doit avoir **sa propre politique** : celle de LeBanc est sur `lebanc.app/privacy` (requise par Apple et Google pour la fiche de l'application).
- Les e-mails `@appsgard.com` étant redirigés vers Gmail, Google est déclaré comme destinataire. Si vous changez de messagerie, mettez à jour la section « Destinataires ».

## Engagements créés par le site (à honorer)

- **Suppression de compte** (`/support#suppression-compte`) : les demandes envoyées à `privacy@appsgard.com` doivent être traitées (délai légal : 1 mois). Cette page peut servir d'« URL de suppression de compte » dans Google Play Console si LeBanc ne propose pas de page dédiée.
- **Signalement de vulnérabilité** : `support@appsgard.com` (également dans `/.well-known/security.txt`, à renouveler avant sa date d'expiration — automatique à chaque build).
- **Droits RGPD** : réponse sous un mois à `privacy@appsgard.com`.

## Licence SquadMaster

Le dépôt `Leidvor/SquadMaster` est présenté comme open source mais **ne contient pas de fichier LICENSE**. Sans licence, le code est juridiquement « tous droits réservés ». Recommandation : ajouter une licence (MIT, GPL-3.0…) au dépôt. Le site se contente d'indiquer que « sa réutilisation est régie par les conditions indiquées dans son dépôt ».
