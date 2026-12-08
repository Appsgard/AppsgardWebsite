# SquadMaster — étude de licence

> Étude seulement : **aucune licence n'a été ajoutée**, ni au dépôt `Leidvor/SquadMaster` ni au site. Ce n'est pas un avis juridique.
>
> **Décision du 7/12/2026 :** le site ne présente plus SquadMaster comme « open source » (remplacé par « gratuit », mots-clés de référencement inchangés) tant que la licence et la question des portraits Ankama ne sont pas réglées. `npm run check` interdit désormais l'expression sur tout le site et documente les 4 substitutions appliquées au texte historique (`LICENCE_SUBSTITUTIONS` dans `scripts/check.mjs`). Le README du dépôt GitHub `Leidvor/SquadMaster` emploie encore le terme : à corriger de votre côté si vous le souhaitez.

## État constaté (dépôt public, commit `93a78e1` du 30/05/2026, release `v2.0.0`)

| Élément | Constat |
|---|---|
| Fichier `LICENSE` | **Absent.** Sans licence, le code est juridiquement « tous droits réservés » : on peut le lire, mais pas le réutiliser, le modifier ni le redistribuer. Le qualificatif « open source » de la page et du README n'est donc pas encore exact juridiquement. |
| Titulaire des droits | Code écrit par le fondateur ; dépôt sur le compte personnel `Leidvor`. `AssemblyCompany("Appsgard")`, `AssemblyCopyright("Copyright © 2026")` sans titulaire nommé. |
| Technologie | VB.NET, WPF et WinForms, .NET 8 (`net8.0-windows`) |
| Dépendance NuGet | `MahApps.Metro.IconPacks.Material` 6.2.1, sous **licence MIT**. Les icônes Material Design sont sous Apache-2.0. Compatible avec toutes les options ci-dessous, à condition de conserver les mentions. |
| Runtime .NET (inclus dans l'exe self-contained) | Licence MIT. Redistribution autorisée. |
| **`SquadMaster/Assets/faces/`** | **637 portraits de classes Dofus** téléchargés depuis `static.souff.fr` par `tools/Sync-FaceAssets.ps1`. Ce sont des **œuvres d'Ankama**, protégées par le droit d'auteur, qui ne vous appartiennent pas. |
| Marques | « Dofus » est une marque d'Ankama. L'usage descriptif (« pour Dofus Unity ») est admis ; il ne faut ni logo Ankama ni laisser croire à un partenariat. |

> **Décision du 8/12/2026 : GPL-3.0, portraits conservés et exclus de la licence** (« visuels propriété d'Ankama Games », option 2 ci-dessous, risque assumé : tolérance d'Ankama, retrait possible sur demande ; l'application fonctionne sans eux). Mise en œuvre sur la branche `licence-gpl-sans-portraits` de `Leidvor/SquadMaster` (commit `e8a8c2e`). Une demande d'autorisation écrite à Ankama reste la seule garantie. **Fusionnée et publiée le 8/12/2026** (releases v2.0.1 et v2.0.2, licence GPL-3.0 détectée par GitHub). Le site affiche de nouveau « open source » ; la règle et les substitutions de `scripts/check.mjs` ont été retirées.

## Points bloquants avant toute licence

1. **Portraits Ankama.** Une licence libre sur le dépôt laisserait croire que ces images sont réutilisables, ce qui est faux. Options :
   - **(recommandé)** retirer `Assets/faces/` du dépôt et des releases, et laisser l'utilisateur les récupérer localement (le script existe déjà) ou afficher des initiales ou des icônes neutres ;
   - ou les conserver en les **excluant explicitement** de la licence (fichier `NOTICE` : « Les portraits de personnages sont la propriété d'Ankama ; ils ne sont pas couverts par la licence de ce dépôt »). Le risque juridique reste plus élevé.
2. **Conditions d'utilisation de Dofus.** Ankama encadre les logiciels tiers. SquadMaster envoie automatiquement des séquences de touches (`/invite Nom` + Entrée) et gère les fenêtres. Vérifiez la position actuelle d'Ankama sur les outils de ce type (« organizers ») avant d'en élargir la diffusion. Ce point ne dépend pas de la licence, mais le site et le README doivent rester prudents.
3. **Titulaire.** Choisissez qui détient les droits : vous à titre personnel, ou la future SASU par cession ou apport. La mention de copyright de la licence et d'`AssemblyInfo` devra être cohérente avec ce choix (par exemple « Copyright © 2026 Lucas Gourmelon »).

## Options

| Licence | Effet | Pour SquadMaster |
|---|---|---|
| **MIT** | Très permissive : tout est permis, y compris un fork fermé ou une revente, à condition de garder la mention de copyright | Diffusion maximale, gestion minimale. Un tiers pourrait revendre une version fermée. |
| **Apache-2.0** | Permissive, avec clause de brevets et fichier NOTICE | Peu d'intérêt ici (pas de brevets), plus lourde. |
| **GPL-3.0** | Copyleft fort : toute version redistribuée doit rester open source sous GPL | Empêche les forks fermés ou revendus et garde les améliorations publiques. Compatible avec les dépendances MIT et Apache. |
| **MPL-2.0** | Copyleft par fichier | Compromis, rarement utilisé dans l'écosystème .NET desktop. |
| Aucune (statu quo) | Source visible, mais tous droits réservés | Incohérent avec la mention « open source » de la page. |

**Recommandation** : **GPL-3.0** si l'objectif est que SquadMaster reste un outil communautaire gratuit sans revente fermée ; **MIT** si l'objectif est la diffusion la plus large possible. Dans les deux cas, réglez d'abord le point 1 (portraits).

## Mise en œuvre (après votre décision, dans le dépôt SquadMaster)

1. Régler les portraits (point 1).
2. Ajouter `LICENSE` (texte officiel intégral) et éventuellement `NOTICE` / `THIRD-PARTY-NOTICES.md` (MahApps IconPacks MIT, icônes Material Apache-2.0, runtime .NET MIT, mention Ankama/Dofus).
3. Renseigner le titulaire dans `AssemblyInfo.vb`.
4. Ajouter une section « Licence » au README.
5. Sur appsgard.com, aucune modification n'est nécessaire pour préserver le référencement. La page dit déjà que la réutilisation est régie par les conditions du dépôt. On pourra ensuite mentionner la licence choisie dans la FAQ.
