// « Cerveau » de Lorkan : composants publics et rôle en une ligne (source : README de Leidvor/lorkan-core).
// Volontairement absent : machines, fournisseurs, modèles, identifiants, ports, déploiement.
// Nexus et Council : rôle seul, sans matériel, modèle ni nombre d'appels.
export const brain = [
  { id: "odin", name: "Odin", x: 305, y: 150, core: true, role: { fr: "Évalue la demande et construit le plan.", en: "Assesses the request and builds the plan." } },
  { id: "skadi", name: "Skadi", x: 225, y: 98, role: { fr: "Choisit où chaque tâche s'exécute.", en: "Chooses where each task runs." } },
  { id: "sleipnir", name: "Sleipnir", x: 372, y: 86, role: { fr: "Fait avancer le graphe des tâches.", en: "Drives the task graph forward." } },
  { id: "heimdall", name: "Heimdall", x: 452, y: 132, role: { fr: "Garde la confidentialité : rien ne sort sans autorisation.", en: "Guards privacy: nothing leaves without authorisation." } },
  { id: "brokkr", name: "Brokkr", x: 430, y: 196, role: { fr: "Exécute dans des espaces isolés.", en: "Runs work in isolated workspaces." } },
  { id: "forseti", name: "Forseti", x: 448, y: 268, role: { fr: "Juge la qualité sur des preuves, pas sur des promesses.", en: "Judges quality on evidence, not on claims." } },
  { id: "gjallarhorn", name: "Gjallarhorn", x: 389, y: 322, role: { fr: "Prévient quand il se passe quelque chose.", en: "Sends notifications when something happens." } },
  { id: "munin", name: "Munin", x: 262, y: 252, role: { fr: "Mémoire, avec l'origine de chaque souvenir.", en: "Memory, with the source of each memory." } },
  { id: "mani", name: "Máni", x: 168, y: 160, role: { fr: "Retient quand une tâche doit se déclencher.", en: "Remembers when a task should fire." } },
  { id: "council", name: "Council", x: 232, y: 176, role: { fr: "Fait délibérer plusieurs voix sur les décisions difficiles.", en: "Has several voices deliberate on hard decisions." } },
  { id: "nexus", name: "Nexus", x: 186, y: 224, role: { fr: "Puissance de calcul locale d'appoint, utilisée avec accord.", en: "Extra local computing power, used with consent." } },
  { id: "bifrost", name: "Bifröst", x: 552, y: 72, outside: true, role: { fr: "Le seul pont vers l'extérieur, fermé par défaut.", en: "The only bridge to the outside, closed by default." } },
];

export const brainLinks = [
  ["odin", "skadi"], ["odin", "sleipnir"], ["odin", "heimdall"], ["odin", "brokkr"], ["odin", "forseti"],
  ["odin", "gjallarhorn"], ["odin", "munin"], ["odin", "mani"],
  ["skadi", "sleipnir"], ["sleipnir", "brokkr"], ["brokkr", "forseti"], ["skadi", "heimdall"], ["mani", "munin"], ["odin", "council"], ["skadi", "nexus"],
];
