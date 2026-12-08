// Catalogue des produits Appsgard.
//
// Ajouter un produit = ajouter une entrée ici (+ un thème [data-theme] dans tokens.css
// et, si besoin, une marque dans components/marks.mjs). La carte d'accueil, la page
// « Produits », la page produit, le pied de page, le sitemap et les balises hreflang
// sont générés automatiquement.
//
// Règle éditoriale : ne jamais présenter comme disponible une fonctionnalité non livrée,
// ni afficher une disponibilité sur l'App Store / Google Play avant publication effective.

export const STATUS = {
  available: { fr: "Disponible", en: "Available" },
  beta: { fr: "Bêta", en: "Beta" },
  development: { fr: "En développement", en: "In development" },
  research: { fr: "R&D interne · Non commercialisé", en: "Internal R&D · Not commercialised" },
};

export const products = [
  {
    id: "lebanc",
    name: "LeBanc",
    theme: "lebanc",
    light: true,
    featured: true,
    routes: { fr: "/lebanc", en: "/en/lebanc" },
    updated: "2026-12-07",
    status: {
      kind: "beta",
      label: { fr: "Bêta web · Applications mobiles en préparation", en: "Web beta · Mobile apps in preparation" },
    },
    category: { fr: "Sport amateur", en: "Grassroots sport" },
    tagline: { fr: "Tout le monde a sa place sur LeBanc", en: "Everyone has their place on the bench" },
    summary: {
      fr: "La plateforme de gestion et de communication des clubs sportifs : équipes, calendrier, disponibilités, convocations et messagerie, réunis pour les dirigeants, les entraîneurs, les joueurs et les parents.",
      en: "The management and communication platform for sports clubs: teams, schedules, availability, call-ups and messaging, brought together for club officials, coaches, players and parents.",
    },
    site: { url: "https://lebanc.app", label: "lebanc.app" },
    seo: {
      title: {
        fr: "LeBanc — plateforme de gestion pour clubs sportifs | Appsgard",
        en: "LeBanc — management platform for sports clubs | Appsgard",
      },
      description: {
        fr: "LeBanc, édité par Appsgard, aide les clubs sportifs à organiser équipes, calendrier, disponibilités et échanges entre entraîneurs, joueurs et parents.",
        en: "LeBanc, published by Appsgard, helps sports clubs and associations organise teams, schedules, availability and communication between coaches, players and parents.",
      },
      image: "/og/lebanc.png",
    },
    intro: {
      fr: "LeBanc simplifie le quotidien des clubs et des associations sportives. Les dirigeants gèrent leurs équipes, les entraîneurs préparent matchs et entraînements, les joueurs et les parents savent où et quand être présents — sans jongler entre messageries, tableurs et appels. Et parce que le public fait aussi la vie du club, un rôle Public lui est dédié.",
      en: "LeBanc makes day-to-day life easier for sports clubs and associations. Officials manage their teams, coaches prepare matches and training sessions, and players and parents know where and when to show up — without juggling group chats, spreadsheets and phone calls. And because the public is part of club life too, a dedicated Public role is there for them.",
    },
    audiencesTitle: { fr: "Une place pour chacun", en: "A place for everyone" },
    audiences: [
      {
        icon: "building",
        title: { fr: "Clubs et associations", en: "Clubs and associations" },
        text: {
          fr: "Membres, équipes, rôles et demandes d'adhésion réunis au même endroit.",
          en: "Members, teams, roles and membership requests in one place.",
        },
      },
      {
        icon: "whistle",
        title: { fr: "Entraîneurs", en: "Coaches" },
        text: {
          fr: "Matchs, entraînements, disponibilités et convocations sous contrôle.",
          en: "Matches, training sessions, availability and call-ups under control.",
        },
      },
      {
        icon: "user",
        title: { fr: "Joueurs", en: "Players" },
        text: {
          fr: "Prochain rendez-vous, disponibilité en un geste, messages d'équipe.",
          en: "Next fixture, one-tap availability and team messages.",
        },
      },
      {
        icon: "heart",
        title: { fr: "Parents", en: "Parents" },
        text: {
          fr: "Les informations utiles pour accompagner les plus jeunes, covoiturage compris.",
          en: "The information needed to support younger players, carpooling included.",
        },
      },
      {
        icon: "flag",
        title: { fr: "Public", en: "Public" },
        text: {
          fr: "Suivre les clubs publics : matchs, résultats et annonces, même sans club.",
          en: "Follow public clubs: matches, results and announcements, even without a club.",
        },
      },
    ],
    featuresTitle: { fr: "Tout ce dont un club a besoin", en: "Everything a club needs" },
    featuresNote: {
      fr: "Fonctionnalités disponibles dans la version web en bêta.",
      en: "Features available in the web beta.",
    },
    features: [
      {
        icon: "calendar",
        title: { fr: "Calendrier et matchs", en: "Schedule and matches" },
        text: {
          fr: "Matchs, entraînements et disponibilités centralisés : chacun sait où il en est.",
          en: "Matches, training sessions and availability in one place, so everyone knows where they stand.",
        },
      },
      {
        icon: "users",
        title: { fr: "Gestion du club", en: "Club management" },
        text: {
          fr: "Membres, équipes, invitations, rôles et validation des demandes d'adhésion.",
          en: "Members, teams, invitations, roles and approval of membership requests.",
        },
      },
      {
        icon: "message",
        title: { fr: "Messagerie", en: "Messaging" },
        text: {
          fr: "Discussions privées et canaux d'équipe pour se coordonner avant chaque rendez-vous.",
          en: "Private chats and team channels to coordinate before every fixture.",
        },
      },
      {
        icon: "chart",
        title: { fr: "Tableau de bord", en: "Dashboard" },
        text: {
          fr: "Présences, résultats et activité du club pour les entraîneurs et les dirigeants.",
          en: "Attendance, results and club activity for coaches and officials.",
        },
      },
      {
        icon: "car",
        title: { fr: "Covoiturage", en: "Carpooling" },
        text: {
          fr: "Organisation des trajets pour les matchs à l'extérieur.",
          en: "Ride sharing organised for away games.",
        },
      },
      {
        icon: "bell",
        title: { fr: "Notifications", en: "Notifications" },
        text: {
          fr: "Convocations, réponses de disponibilité et nouveaux messages.",
          en: "Call-ups, availability replies and new messages.",
        },
      },
    ],
    availability: [
      {
        kind: "beta",
        title: { fr: "Version web", en: "Web app" },
        text: {
          fr: "Accessible en bêta sur lebanc.app.",
          en: "Available as a beta at lebanc.app.",
        },
      },
      {
        kind: "development",
        title: { fr: "Applications iOS et Android", en: "iOS and Android apps" },
        text: {
          fr: "En préparation. Leur publication sera annoncée ici et sur lebanc.app.",
          en: "In preparation. Their release will be announced here and on lebanc.app.",
        },
      },
    ],
    links: [
      { label: { fr: "Centre d'aide LeBanc", en: "LeBanc help centre" }, url: "https://lebanc.app/help" },
      { label: { fr: "Confidentialité LeBanc", en: "LeBanc privacy policy" }, url: "https://lebanc.app/privacy" },
      { label: { fr: "Conditions d'utilisation", en: "Terms of use" }, url: "https://lebanc.app/terms" },
      { label: { fr: "Mentions légales LeBanc", en: "LeBanc legal notice" }, url: "https://lebanc.app/legal" },
    ],
  },

  {
    id: "leparvis",
    name: "LeParvis",
    theme: "leparvis",
    routes: { fr: "/leparvis", en: "/en/leparvis" },
    updated: "2026-12-07",
    status: { kind: "development", label: STATUS.development },
    category: { fr: "Collectivités", en: "Local government" },
    tagline: { fr: "Tout le monde se retrouve sur LeParvis.", en: "Everyone comes together on LeParvis." },
    summary: {
      fr: "Une plateforme de vie locale pour les communes : informations pratiques, événements et actualités publiés par la mairie et les associations, accessibles à tous les habitants.",
      en: "A local-life platform for towns: practical information, events and news published by the town hall and local associations, open to every resident.",
    },
    seo: {
      title: {
        fr: "LeParvis — solution numérique pour les collectivités | Appsgard",
        en: "LeParvis — digital solution for local authorities | Appsgard",
      },
      description: {
        fr: "LeParvis, en développement chez Appsgard, vise à rapprocher mairies, collectivités et citoyens grâce à une solution numérique claire et accessible.",
        en: "LeParvis, in development at Appsgard, aims to bring town halls, local authorities and citizens closer through a clear, accessible digital solution.",
      },
      image: "/og/leparvis.png",
    },
    intro: {
      fr: "Le parvis est l'espace ouvert devant l'hôtel de ville : un lieu de passage, de rencontre et d'information. LeParvis transpose cette idée au numérique, pour que chaque habitant accède simplement à la vie de sa commune et que les services municipaux gagnent du temps.",
      en: "The parvis is the open square in front of the town hall: a place to pass through, meet and stay informed. LeParvis brings this idea online, so that every resident can easily follow local life and municipal teams can save time.",
    },
    notice: {
      fr: "LeParvis est en cours de conception et de développement. Les éléments ci-dessous décrivent nos objectifs ; ils ne constituent pas une liste de fonctionnalités disponibles.",
      en: "LeParvis is currently being designed and developed. The points below describe our goals; they are not a list of available features.",
    },
    featuresTitle: { fr: "Nos objectifs", en: "Our goals" },
    features: [
      {
        icon: "map",
        title: { fr: "Pour les habitants", en: "For residents" },
        text: {
          fr: "Trouver horaires, informations pratiques, événements et actualités, et choisir ses notifications, sans obligation de compte ni d'application.",
          en: "Find opening hours, practical information, events and news, and choose notifications, with no account or app required.",
        },
      },
      {
        icon: "megaphone",
        title: { fr: "Pour la mairie", en: "For the town hall" },
        text: {
          fr: "Permettre aux agents et aux élus habilités de publier et de tenir à jour une information vérifiée.",
          en: "Let authorised staff and elected officials publish and keep verified information up to date.",
        },
      },
      {
        icon: "users",
        title: { fr: "Pour les associations", en: "For local associations" },
        text: {
          fr: "Donner de la visibilité aux associations et à leurs événements, sous le contrôle de la commune.",
          en: "Give associations and their events visibility, under the town's control.",
        },
      },
      {
        icon: "accessibility",
        title: { fr: "Accessible et sobre", en: "Accessible and restrained" },
        text: {
          fr: "Langage clair, navigation au clavier, contrastes suffisants ; ni publicité ni revente de données.",
          en: "Plain language, keyboard navigation, sufficient contrast; no advertising and no data resale.",
        },
      },
    ],
    cta: {
      title: { fr: "Vous représentez une collectivité ?", en: "Do you represent a local authority?" },
      text: {
        fr: "Nous échangeons volontiers avec les élus et les agents pour construire LeParvis au plus près de leurs besoins.",
        en: "We are happy to talk with elected officials and staff to build LeParvis around their needs.",
      },
      subject: { fr: "LeParvis — échange collectivité", en: "LeParvis — local authority enquiry" },
    },
  },

  {
    id: "lorkan",
    name: "Lorkan",
    theme: "lorkan",
    routes: { fr: "/lorkan", en: "/en/lorkan" },
    updated: "2026-12-07",
    status: { kind: "research", label: STATUS.research },
    category: { fr: "Intelligence artificielle", en: "Artificial intelligence" },
    tagline: { fr: "L'orchestration intelligente, du local au cloud", en: "Intelligent orchestration, from local to cloud" },
    summary: {
      fr: "Projet interne de R&D, non commercialisé : une orchestration intelligente et autonome, capable de coordonner des capacités locales et cloud pour mener à bien des tâches complexes.",
      en: "Internal R&D project, not commercialised: intelligent, autonomous orchestration that coordinates local and cloud capabilities to carry out complex tasks.",
    },
    seo: {
      title: {
        fr: "Lorkan — orchestration intelligente locale et cloud | Appsgard",
        en: "Lorkan — intelligent local and cloud orchestration | Appsgard",
      },
      description: {
        fr: "Lorkan est un projet interne de recherche et développement d'Appsgard, non commercialisé : une orchestration intelligente combinant local et cloud.",
        en: "Lorkan is an internal Appsgard research and development project, not commercialised: intelligent orchestration combining local and cloud.",
      },
      image: { fr: "/og/lorkan.png", en: "/og/lorkan-en.png" },
    },
    intro: {
      fr: "Lorkan explore une question simple : comment confier des tâches complexes à un système autonome tout en gardant la maîtrise de ses données et de ses décisions ? Le projet coordonne des capacités d'intelligence artificielle exécutées localement ou dans le cloud, en choisissant la plus adaptée à chaque étape.",
      en: "Lorkan explores a simple question: how can complex tasks be handed to an autonomous system while keeping control of one's data and decisions? The project coordinates artificial intelligence capabilities running locally or in the cloud, choosing the most suitable one for each step.",
    },
    notice: {
      fr: "Lorkan est un projet interne de recherche et développement, non commercialisé actuellement. Il n'est ni vendu ni accessible au public, et aucune information technique détaillée n'est communiquée à ce stade.",
      en: "Lorkan is an internal research and development project and is not currently commercialised. It is neither sold nor publicly accessible, and no detailed technical information is shared at this stage.",
    },
    featuresTitle: { fr: "Les principes du projet", en: "Project principles" },
    features: [
      {
        icon: "layers",
        title: { fr: "Hybride local et cloud", en: "Hybrid local and cloud" },
        text: {
          fr: "Chaque tâche est confiée à la capacité la plus pertinente selon la confidentialité, le coût et la performance attendus.",
          en: "Each task goes to the most relevant capability, based on privacy, cost and expected performance.",
        },
      },
      {
        icon: "compass",
        title: { fr: "Autonomie encadrée", en: "Supervised autonomy" },
        text: {
          fr: "Le système avance seul sur les tâches courantes et sollicite l'humain pour les décisions sensibles.",
          en: "The system handles routine tasks on its own and involves a human for sensitive decisions.",
        },
      },
      {
        icon: "lock",
        title: { fr: "Confidentialité par conception", en: "Privacy by design" },
        text: {
          fr: "Les traitements sensibles ont vocation à rester au plus près de l'utilisateur.",
          en: "Sensitive processing is meant to stay as close to the user as possible.",
        },
      },
      {
        icon: "puzzle",
        title: { fr: "Architecture modulaire", en: "Modular by design" },
        text: {
          fr: "De nouvelles capacités peuvent être ajoutées comme des briques indépendantes.",
          en: "New capabilities can be added as independent building blocks.",
        },
      },
    ],
  },

  {
    id: "squadmaster",
    name: "SquadMaster",
    theme: "squadmaster",
    custom: true, // page dédiée : src/pages/squadmaster.mjs (référencement préservé)
    routes: { fr: "/squadmaster", en: "/en/squadmaster" },
    updated: "2026-12-07",
    status: { kind: "available", label: { fr: "Disponible · Gratuit · Open source", en: "Available · Free · Open source" } },
    category: { fr: "Application Windows", en: "Windows app" },
    tagline: { fr: "Organizer Dofus Unity pour le multicompte", en: "Dofus Unity organizer for multi-account play" },
    summary: {
      fr: "Application Windows gratuite et open source pour le multicompte Dofus Unity : gestion des fenêtres, raccourcis globaux, équipes, personnages et invitations de groupe.",
      en: "Free, open-source Windows app for Dofus Unity multi-account play: window management, global hotkeys, teams, characters and group invitations.",
    },
    site: { url: "https://github.com/Leidvor/SquadMaster", label: "GitHub" },
  },
];

export const productById = Object.fromEntries(products.map((p) => [p.id, p]));
