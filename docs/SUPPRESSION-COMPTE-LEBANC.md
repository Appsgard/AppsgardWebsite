# LeBanc — suppression de compte (exigences Apple et Google)

> Une adresse e-mail RGPD (`privacy@appsgard.com`) **ne suffit pas** à satisfaire les stores. Ce sujet doit être traité **dans LeBanc** (application et site lebanc.app), pas seulement sur appsgard.com.

## Constat (7/12/2026)

- Aucune page publique de suppression de compte sur lebanc.app : `/account-deletion`, `/delete-account` et `/suppression-compte` affichent la page « introuvable » de l'application.
- La politique de confidentialité de lebanc.app indique seulement que les données de compte sont « conservées pendant la durée de vie du compte, puis supprimées ou archivées selon les obligations légales et opérationnelles » : aucune procédure ni aucun délai précis.
- La présence d'une suppression dans l'application n'a pas pu être vérifiée d'ici (application derrière une connexion). **À confirmer par l'équipe LeBanc.**

## Exigences

### Apple — App Store Review Guideline 5.1.1(v)

- Une application qui permet de **créer un compte** doit permettre de **lancer la suppression du compte depuis l'application**.
- La fonction doit être facile à trouver, typiquement dans *Profil → Paramètres → Supprimer mon compte*.
- Il s'agit d'une **suppression** du compte et des données associées, pas d'une simple désactivation.
- Un lien vers un site web est accepté seulement s'il mène **directement** à la page de suppression, sans parcours détourné.
- Renvoyer vers un e-mail ou un service client **n'est pas suffisant**, sauf pour les secteurs très réglementés.
- Si l'application propose « Se connecter avec Apple », il faut aussi **révoquer les jetons** via l'API REST Sign in with Apple.
- Les délais de traitement et les données conservées pour obligation légale doivent être annoncés à l'utilisateur.

### Google Play — politique « User Data », suppression de compte

- **Dans l'application** : un parcours pour demander la suppression du compte, ou au minimum un lien vers la ressource web ci-dessous.
- **Ressource web** : une URL à déclarer dans la Play Console (formulaire *Data safety* / *Sécurité des données*). Elle doit :
  - fonctionner sans réinstaller l'application ;
  - mentionner le nom de l'application ou du développeur ;
  - rendre le parcours de suppression facile à trouver ;
  - indiquer les données supprimées, celles qui sont conservées et pendant combien de temps.
- La suppression du compte entraîne celle des **données associées**. Toute rétention (sécurité, fraude, obligations légales) doit être justifiée et annoncée.
- Une page qui se contente d'afficher une adresse e-mail est fréquemment refusée. Préférez un **formulaire** ou une page connectée qui déclenche réellement la demande.

## Spécification proposée pour LeBanc

### 1. Dans l'application (iOS, Android, web)

*Profil → Paramètres du compte → « Supprimer mon compte »*

1. **Écran d'information** :
   - ce qui sera supprimé : profil, appartenances aux équipes, disponibilités, messages personnels, préférences de notification ;
   - ce qui est conservé, avec la durée et le motif : par exemple factures ou journaux de sécurité ;
   - ce que deviennent les **données partagées** : messages d'équipe anonymisés (« Ancien membre ») plutôt que supprimés, si c'est le choix retenu ;
   - le cas des **mineurs**, dont le compte est géré par un parent.
2. **Cas du dirigeant de club** : si l'utilisateur est le seul administrateur d'un club, il doit d'abord transférer le rôle ou supprimer le club. Le parcours l'y guide et ne bloque jamais sans solution.
3. **Confirmation forte** : nouvelle authentification, ou code envoyé par e-mail, puis saisie de « SUPPRIMER ».
4. **Exécution** :
   - suppression immédiate, ou période de grâce courte annoncée (par exemple 30 jours, avec annulation possible) ;
   - e-mail de confirmation ;
   - déconnexion de tous les appareils ;
   - révocation des jetons Sign in with Apple et Google si ces connexions sont utilisées ;
   - désinscription des notifications push.
5. **Côté serveur** : tâche de purge (base, stockage de fichiers, sauvegardes à leur rotation, prestataires d'e-mail et d'analytics), avec journal d'audit minimal (date, identifiant haché).

### 2. Page web publique (exigence Google)

URL suggérée : `https://lebanc.app/suppression-compte`, avec la variante `/account-deletion`. Elle comprend :

- le titre « Supprimer votre compte LeBanc » et le nom de l'éditeur ;
- les étapes dans l'application ;
- une **demande sans l'application** :
  - soit un formulaire avec l'e-mail du compte et l'envoi d'un lien de confirmation à cette adresse, qui déclenche la même procédure ;
  - soit une connexion web suivie du bouton de suppression ;
- la liste des données supprimées et conservées, avec les durées ;
- le délai de traitement (sans dépasser un mois, RGPD art. 12) ;
- en dernier recours seulement, le contact `privacy@appsgard.com`.

### 3. Documents à aligner

- Politique de confidentialité de LeBanc : durées de conservation précises, procédure de suppression, lien vers la page ci-dessus.
- App Store Connect : la fonction de suppression doit être visible pendant la revue. Fournir un compte de test.
- Play Console : déclarer l'URL de la page web dans *Data safety → Suppression des données*.

## Ce qu'affiche appsgard.com

La FAQ `/support#suppression-compte` :

- indique que, pour LeBanc, la suppression doit se faire **dans l'application** et via une **page web dédiée publiée par LeBanc**, et que ces parcours sont en préparation avant la sortie sur les stores ;
- ne présente pas l'adresse `privacy@appsgard.com` comme équivalente : c'est un moyen d'exercer ses droits RGPD qui « ne remplace pas la suppression intégrée à l'application » ;
- **ne doit pas** être déclarée comme URL de suppression dans la Play Console.

Quand la page lebanc.app existera, il faudra mettre à jour la FAQ pour y renvoyer (`src/pages/support.mjs`).

Sources : [Apple — App Store Review Guidelines 5.1.1(v)](https://developer.apple.com/app-store/review/guidelines/#data-collection-and-storage), [Apple — Offering account deletion in your app](https://developer.apple.com/support/offering-account-deletion-in-your-app/), [Google Play — Understanding app account deletion requirements](https://support.google.com/googleplay/android-developer/answer/13327111).
