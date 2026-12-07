# Exigences Apple Developer et Google Play — état de préparation

> Ces exigences évoluent : revérifiez-les dans les aides officielles d'Apple et de Google au moment de l'inscription.

## Compte organisation

| Exigence | Apple Developer Program | Google Play Console | Statut du site |
|---|---|---|---|
| Entité juridique immatriculée | Oui (organisation) | Oui (compte organisation) | ⏳ Dépend de l'immatriculation |
| Numéro D-U-N-S | Obligatoire | Obligatoire pour les organisations | ⏳ Dépend de l'immatriculation |
| Site web public au domaine de l'organisation | Vérifié lors de l'inscription | Requis, **vérifié via Google Search Console** | ✅ appsgard.com — Search Console déjà vérifiée (non modifiée) |
| Nom de l'organisation visible sur le site | Recommandé (cohérence avec D-U-N-S) | Recommandé | ✅ « Appsgard » partout ; dénomination légale à compléter après Kbis |
| Adresse e-mail professionnelle au domaine | Recommandé | E-mail de contact développeur public | ✅ `contact@` / `support@` publiés ; `developer@` réservé aux consoles (non publié) |
| Mentions légales / identification de l'éditeur | — | — (exigé par le droit français) | ✅ Structure prête, bascule automatique après immatriculation |

**Cohérence :** le nom légal, l'adresse et le site déclarés à Dun & Bradstreet, Apple et Google doivent correspondre exactement à ceux du Kbis et des mentions légales.

## Par application (LeBanc)

| Exigence | Où | Statut |
|---|---|---|
| URL de politique de confidentialité | Fiche App Store / Play | ✅ `https://lebanc.app/privacy` (à relire au regard des applications mobiles : SDK, notifications push, PostHog…) |
| URL d'assistance | App Store (Support URL) | ✅ `https://lebanc.app/help` ou `https://appsgard.com/support` |
| URL marketing | App Store (facultatif) | ✅ `https://lebanc.app` ou `https://appsgard.com/lebanc` |
| Suppression de compte **dans l'app** + **page web dédiée** | Apple (5.1.1(v)) et Google (Data safety) | ❌ Absent de lebanc.app au 7/12/2026 — **bloquant pour la soumission**. Spécification : [`SUPPRESSION-COMPTE-LEBANC.md`](SUPPRESSION-COMPTE-LEBANC.md). La FAQ appsgard.com et l'adresse `privacy@` **ne suffisent pas** et ne doivent pas être déclarées comme URL de suppression. |
| E-mail de contact public | Google Play | ✅ `support@appsgard.com` |
| Adresse physique publique | Google Play (comptes qui monétisent / organisations) | ⏳ Adresse du siège après immatriculation (domiciliation recommandée) |
| Formulaire « Sécurité des données » / « App Privacy » | Consoles | ⏳ À remplir à partir de l'inventaire des données de LeBanc |
| Nom du développeur affiché | Stores | « Appsgard » (dénomination légale) |

## Règles appliquées sur le site

- **Aucun badge** « Télécharger sur l'App Store » / « Disponible sur Google Play » tant que les applications ne sont pas publiées. Le contrôle automatique `npm run check` échoue si ce type de mention apparaît.
- Statut affiché : « Bêta web · Applications mobiles en préparation ».
- **Le jour de la publication** : modifier l'entrée `lebanc` de `src/data/products.mjs` (statut, bloc `availability`), ajouter les badges officiels (fichiers fournis par Apple/Google, à placer dans `src/assets/img/`) et assouplir la règle correspondante dans `scripts/check.mjs`.
