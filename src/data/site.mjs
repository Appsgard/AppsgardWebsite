// Configuration générale du site Appsgard.
//
// ⚠️ INFORMATIONS JURIDIQUES
// Tant que `company.status` vaut "pending", le site affiche la situation actuelle :
// société en cours de constitution, aucune donnée d'immatriculation.
// Après immatriculation : renseigner les champs ci-dessous, passer `status` à "registered",
// puis lancer `npm run build` (le build échoue si un champ obligatoire manque).
// Voir docs/JURIDIQUE-A-COMPLETER.md.

export const site = {
  name: "Appsgard",
  url: "https://appsgard.com",
  slogan: "Tech from the realm of the gods",
  themeColor: "#08090d",

  // Adresses publiques uniquement. Les adresses administratives
  // (admin@, billing@, developer@) ne doivent jamais apparaître sur le site.
  emails: {
    contact: "contact@appsgard.com",
    support: "support@appsgard.com",
    privacy: "privacy@appsgard.com",
  },

  company: {
    status: "pending", // "pending" | "registered"
    // Champs à renseigner après immatriculation (laisser null tant qu'ils ne sont pas officiels) :
    legalName: null, // ex. "Appsgard"
    legalForm: { fr: "Société par actions simplifiée unipersonnelle (SASU)", en: "French simplified joint-stock company with a single shareholder (SASU)" },
    shareCapital: null, // ex. "1 000 €"
    siren: null,
    siret: null,
    rcs: null, // ex. "RCS Ville 123 456 789"
    vat: null, // ex. "FR00 123456789"
    duns: null, // non publié sur le site (inutile au public), conservé pour mémoire
    address: null, // adresse du siège : NE PAS renseigner sans validation explicite
    // Avant immatriculation, la SASU n'existe pas juridiquement : l'éditeur du site est
    // la personne physique qui porte le projet. Nom validé par le fondateur le 7/12/2026.
    // Son adresse et son téléphone ne sont PAS publiés (voir docs/JURIDIQUE-A-COMPLETER.md).
    currentPublisher: "Lucas Gourmelon",
    publicationDirector: "Lucas Gourmelon", // directeur de la publication (puis représentant légal de la SASU)
    registeredOn: null, // date d'immatriculation, ex. "2027-01-05"
  },

  // Hébergeur du site (art. 6 LCEN)
  host: {
    name: "Netlify, Inc.",
    address: { fr: "101 2nd Street, San Francisco, CA 94105, États-Unis", en: "101 2nd Street, San Francisco, CA 94105, United States" },
    url: "https://www.netlify.com",
  },

  // Dernière mise à jour des documents juridiques
  legalUpdated: "2026-12-08",
};

/** Contrôle de cohérence : empêche de publier une version "immatriculée" incomplète. */
export function assertCompanyConfig() {
  const c = site.company;
  if (!["pending", "registered"].includes(c.status)) {
    throw new Error(`company.status invalide : ${c.status}`);
  }
  if (c.status === "registered") {
    const required = ["legalName", "shareCapital", "siren", "rcs", "address", "publicationDirector", "registeredOn"];
    const missing = required.filter((k) => !c[k]);
    if (missing.length) {
      throw new Error(`Société déclarée immatriculée mais champs manquants : ${missing.join(", ")}`);
    }
  }
}
