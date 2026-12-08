# Éléments juridiques à compléter

> Ce document n'est pas un avis juridique. Faites valider les mentions définitives par votre expert-comptable ou un conseil avant publication.

## Situation actuelle (avant immatriculation) — publiée par défaut

`src/data/site.mjs` → `company.status: "pending"`. Le site distingue strictement **aujourd'hui** et **la société à venir** :

| Rubrique | Contenu publié |
|---|---|
| Encadré | Appsgard est **le nom d'un projet d'entreprise**. La SASU n'est **pas encore immatriculée** : elle n'a pas d'existence juridique et ne dispose ni de SIREN, ni de RCS, ni de numéro de TVA. Jusqu'à l'immatriculation, le site est édité par le fondateur, à titre personnel. |
| Éditeur | Lucas Gourmelon, fondateur du projet Appsgard (personne physique) |
| Directeur de la publication | Lucas Gourmelon |
| Contact | contact@appsgard.com |
| Société à venir | forme envisagée (SASU) ; capital, siège, RCS/SIREN et TVA « publiés dès l'immatriculation » |
| Hébergeur | Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, États-Unis (vérifié le 7/12/2026) |
| Confidentialité | Responsable du traitement : Lucas Gourmelon jusqu'à l'immatriculation, puis la SASU |
| Pied de page | « © 2026 Appsgard — SASU en cours de constitution, non encore immatriculée » |

**Non publiés** : adresse, téléphone, numéros, informations provisoires. Le contrôle `npm run check` échoue si un numéro de téléphone, une adresse postale (hors CNIL et hébergeur) ou un identifiant juridique chiffré apparaît.

### Analyse : quelles mentions sont exigées aujourd'hui ?

Texte applicable : l'**article 1-1 de la LCEN** (loi n° 2004-575), qui reprend l'ancien article 6 III depuis la loi SREN du 21 mai 2024. La sanction est prévue à l'article 1-2 : jusqu'à 1 an d'emprisonnement et 75 000 € d'amende pour une personne physique. Une source de praticien annonce un **transfert de ces dispositions dans le Code de la consommation au 1er septembre 2026** (adaptation au DSA). Je n'ai pas pu le confirmer sur Légifrance. **Faites vérifier la référence en vigueur** : le contenu des obligations, lui, n'a pas changé.

1. **Éditeur personne physique « professionnel »** (art. 1-1, I, 1°) : **nom, prénoms, domicile et numéro de téléphone**, plus le numéro d'immatriculation s'il en a un, le **directeur de la publication** et l'hébergeur.
2. **Éditeur « à titre non professionnel »** (art. 1-1, II) : peut ne publier que l'**identité de l'hébergeur**, à condition de lui avoir communiqué son identité (c'est le cas : compte Netlify au nom du fondateur).

Lecture appliquée au site :
- Appsgard n'a pas d'activité commerciale immatriculée et ne vend rien sur appsgard.com. Le site présente toutefois des produits dans une **démarche entrepreneuriale**, et LeBanc est en bêta publique : un juge pourrait qualifier l'activité de **professionnelle**.
- Le **nom du directeur de la publication** n'est donc pas strictement exigé dans le régime non professionnel, mais il l'est dans le régime professionnel. Je l'ai **publié** (Lucas Gourmelon), conformément à votre décision : c'est l'option prudente, sans inconvénient, et elle se modifie sur une ligne (`currentPublisher` / `publicationDirector` dans `site.mjs`).
- ⚠️ **Écart résiduel** : dans le régime professionnel, la loi exige aussi **domicile et téléphone**, que vous n'avez pas validés. Trois options, à décider (de préférence avec votre conseil) :
  > **Décision du 8/12/2026 : publier une adresse et un numéro** (option 2). En attente des valeurs à publier.
  1. **Statu quo jusqu'à l'immatriculation** : nom publié, adresse et téléphone non publiés. Le risque est faible et la durée courte (au plus quelques semaines) ;
  2. publier une **adresse de correspondance** et un numéro que vous acceptez de rendre publics. Une domiciliation payante est exclue, faute de budget ;
  3. assumer le **régime non professionnel** jusqu'à l'immatriculation. Le nom resterait publié, ce qui est autorisé.
- Après immatriculation, l'adresse publiée sera celle du **siège**. Elle sera votre adresse personnelle si la SASU y est domiciliée : décision à prendre au moment des statuts.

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

- **Suppression de compte** (`/support#suppression-compte`) : la FAQ précise que, pour LeBanc, la suppression doit se faire **dans l'application** et via une **page web publiée par LeBanc**. L'adresse `privacy@` reste un moyen d'exercer ses droits RGPD (réponse sous un mois), **pas** une URL de suppression à déclarer aux stores. Voir [`SUPPRESSION-COMPTE-LEBANC.md`](SUPPRESSION-COMPTE-LEBANC.md).
- **Signalement de vulnérabilité** : `support@appsgard.com`, également dans `/.well-known/security.txt`. Le fichier expire après un an et se renouvelle à chaque build.
- **Droits RGPD** : réponse sous un mois à `privacy@appsgard.com`.

## Adresses de contact publiées (vérifiées le 7/12/2026)

Les adresses publiées sont `contact@`, `support@` et `privacy@appsgard.com`. Aucune adresse administrative n'est exposée : un contrôle automatique interdit `admin@`, `billing@`, `developer@` et les adresses personnelles.

DNS : MX OVH (mx1/mx2/mx3.mail.ovh.net) et SPF `v=spf1 include:mx.ovh.com -all`. Aucun enregistrement **DMARC**.

**Tests à faire par vous** (je n'envoie pas d'e-mails) :

1. Depuis une adresse extérieure, écrire à chacune des 3 adresses → vérifier la réception dans Gmail.
2. **Répondre** depuis Gmail avec l'identité `@appsgard.com`, puis ouvrir l'en-tête du message reçu (« Afficher l'original »). Le message doit afficher `SPF: PASS`.
   - Si Gmail envoie via ses propres serveurs, le SPF actuel (`-all`, OVH uniquement) **échoue**, et vos réponses risquent d'arriver en spam.
   - Correctif gratuit : dans Gmail, *Paramètres → Comptes → Envoyer des e-mails en tant que*, utiliser le **SMTP OVH** (`ssl0.ovh.net`, port 465) si vos adresses sont de vraies boîtes OVH.
   - Autre correctif : ajouter `include:_spf.google.com` au SPF. C'est une modification DNS, à décider par vous.
3. Facultatif et gratuit : ajouter un enregistrement DMARC en surveillance, `_dmarc.appsgard.com TXT "v=DMARC1; p=none"`. Modification DNS, non réalisée.

### Correctifs DNS décidés (8/12/2026) — à saisir chez OVH

Vous répondez depuis Gmail (« Envoyer en tant que ») : le SPF doit autoriser Google. Dans l'espace client OVH → Noms de domaine → appsgard.com → Zone DNS :

1. **Modifier** l'enregistrement TXT SPF existant (ne pas en créer un second : un domaine ne doit avoir qu'un seul SPF) :
   - avant : `v=spf1 include:mx.ovh.com -all`
   - après : `v=spf1 include:mx.ovh.com include:_spf.google.com -all`
2. **Ajouter** un TXT sur le sous-domaine `_dmarc` :
   - `v=DMARC1; p=none; adkim=r; aspf=r`
   - `p=none` = surveillance seulement : rien n'est bloqué. On pourra passer à `quarantine` après quelques semaines sans problème.
3. Ne rien toucher d'autre : MX, redirections et enregistrements `google-site-verification` restent tels quels.
4. Test après propagation (jusqu'à 24 h) : répondre depuis Gmail à une adresse externe, ouvrir « Afficher l'original », vérifier `SPF: PASS` et `DMARC: PASS`.

Coût : nul.

## Licence SquadMaster

Le dépôt n'a pas de fichier LICENSE et contient 637 portraits appartenant à Ankama. L'étude complète et la recommandation figurent dans [`LICENCE-SQUADMASTER.md`](LICENCE-SQUADMASTER.md). **Décision du 8/12/2026 : GPL-3.0.** Branche `licence-gpl-sans-portraits` du dépôt `Leidvor/SquadMaster` : LICENSE, THIRD-PARTY-NOTICES.md ; portraits conservés avec la mention « visuels propriété d'Ankama Games », exclus de la GPL. **Fusionné et publié** (v2.0.1 le 8/12/2026, puis v2.0.2). Le site affiche de nouveau « open source » et les mentions légales indiquent la GPL-3.0 et l'exclusion des portraits.
