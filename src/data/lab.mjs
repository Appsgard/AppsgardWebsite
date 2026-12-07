// Projets d'atelier : projets personnels, non commercialisés, présentés à titre de vitrine.
// Sources : dépôts GitHub (README et code). Aucun lien vers un dépôt privé ; seules les démos publiques sont liées.
// Exclus volontairement : FilmHub (test technique réalisé pour un tiers), FarmerPTCGP (automatisation
// de jeu), lorkan-cursor-sandbox (Lorkan, interne) et les forks.
export const labProjects = [
  {
    id: "atelier-103",
    icon: "cube",
    name: { fr: "Atelier 103 Turbo 16", en: "Atelier 103 Turbo 16" },
    kicker: { fr: "3D temps réel · Web", en: "Real-time 3D · Web" },
    text: {
      fr: "Maquette 3D interactive d'un cyclomoteur des années 1980 : vues éclatées, moteur animé (bielle-manivelle, transmission) et dossiers de recherche qui distinguent les cotes établies des estimations.",
      en: "Interactive 3D model of a 1980s moped: exploded views, animated engine (crank, drive train) and research files that separate established dimensions from estimates.",
    },
    tech: ["Three.js", "WebGL", "JavaScript"],
    url: "https://atelier103.netlify.app/",
    urlLabel: { fr: "Explorer la maquette", en: "Explore the model" },
    status: { kind: "neutral", label: { fr: "Projet personnel", en: "Personal project" } },
    note: {
      fr: "Reconstitution d'amateur, non affiliée à Peugeot.",
      en: "Hobbyist reconstruction, not affiliated with Peugeot.",
    },
    // Capture réelle : rendu local de dist/ (tools/sources/atelier103-app.png → tools/images.py atelier103).
    media: {
      src: "img/atelier103-1200.webp",
      srcset: [["img/atelier103-640.webp", 640], ["img/atelier103-1200.webp", 1200]],
      width: 1200,
      height: 667,
      alt: { fr: "Capture de la maquette 3D de l'Atelier 103 : le cyclomoteur assemblé, vu de trois quarts", en: "Screenshot of the Atelier 103 3D model: the assembled moped in three-quarter view" },
    },
  },
  {
    id: "skullking",
    icon: "cards",
    name: { fr: "Score Skull King", en: "Skull King Score" },
    kicker: { fr: "Application Android", en: "Android app" },
    text: {
      fr: "Feuille de score pour le jeu de cartes Skull King : de 2 à 8 joueurs, paris et plis manche par manche, bonus, total en direct et historique des parties.",
      en: "Score sheet for the Skull King card game: 2 to 8 players, bids and tricks round by round, bonuses, running totals and game history.",
    },
    tech: ["Kotlin", "Android"],
    status: { kind: "neutral", label: { fr: "Projet personnel", en: "Personal project" } },
    note: {
      fr: "Projet non affilié à l'éditeur du jeu Skull King.",
      en: "Not affiliated with the publisher of Skull King.",
    },
  },
  {
    id: "squadmaster-v1",
    icon: "hammer",
    name: { fr: "SquadMaster, première version", en: "SquadMaster, first version" },
    kicker: { fr: "Outil Windows · 2025", en: "Windows tool · 2025" },
    text: {
      fr: "Le point de départ de SquadMaster : un utilitaire AutoHotkey avec une fenêtre unique, un raccourci par personnage et les invitations de groupe. Il a depuis laissé place à l'application Windows actuelle.",
      en: "Where SquadMaster began: an AutoHotkey utility with a single window, one shortcut per character and group invitations. It has since been replaced by the current Windows app.",
    },
    tech: ["AutoHotkey v2"],
    status: { kind: "neutral", label: { fr: "Remplacé", en: "Superseded" } },
    link: { route: "squadmaster", label: { fr: "Voir SquadMaster aujourd'hui", en: "See SquadMaster today" } },
  },
];
