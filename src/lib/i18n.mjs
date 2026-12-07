// Langues du site. Le français est la langue par défaut (racine du site).
export const LANGS = ["fr", "en"];
export const DEFAULT_LANG = "fr";

export const LOCALES = { fr: "fr_FR", en: "en_US" };

/** Typographie française : espace insécable avant « : ; ? ! » et à l'intérieur des guillemets,
 *  pour qu'aucune ponctuation ne se retrouve seule en début de ligne. */
export function frTypo(str) {
  return str
    .replace(/ ([:;?!»])/g, "\u00a0$1")
    .replace(/« /g, "«\u00a0");
}

/** Sélectionne la traduction : t({ fr: "…", en: "…" }, "en"). Une chaîne simple est renvoyée telle quelle. */
export function t(value, lang) {
  if (value === null || value === undefined) return value;
  if (typeof value !== "object" || Array.isArray(value) || !("fr" in value)) return value;
  const v = value[lang];
  if (v === undefined) throw new Error(`Traduction manquante (${lang}) : ${JSON.stringify(value).slice(0, 120)}`);
  return lang === "fr" && typeof v === "string" ? frTypo(v) : v;
}

/** Interface commune (navigation, pied de page, libellés). */
export const ui = {
  skip: { fr: "Aller au contenu", en: "Skip to content" },
  menuOpen: { fr: "Ouvrir le menu", en: "Open menu" },
  menuClose: { fr: "Fermer le menu", en: "Close menu" },
  mainNav: { fr: "Navigation principale", en: "Main navigation" },
  breadcrumb: { fr: "Fil d'Ariane", en: "Breadcrumb" },
  home: { fr: "Accueil", en: "Home" },
  products: { fr: "Produits", en: "Products" },
  about: { fr: "À propos", en: "About" },
  support: { fr: "Assistance", en: "Support" },
  contact: { fr: "Contact", en: "Contact" },
  legal: { fr: "Mentions légales", en: "Legal notice" },
  privacy: { fr: "Confidentialité", en: "Privacy" },
  company: { fr: "Entreprise", en: "Company" },
  information: { fr: "Informations", en: "Information" },
  switchTo: { fr: "English version", en: "Version française" },
  switchShort: { fr: "EN", en: "FR" },
  learnMore: { fr: "En savoir plus", en: "Learn more" },
  discover: { fr: "Découvrir", en: "Discover" },
  visitSite: { fr: "Visiter le site", en: "Visit website" },
  newTab: { fr: "(nouvel onglet)", en: "(opens in a new tab)" },
  rights: { fr: "Tous droits réservés.", en: "All rights reserved." },
  footerAbout: {
    fr: "Éditeur français de logiciels. Nous concevons, publions et maintenons nos propres produits : LeBanc, LeParvis, SquadMaster, et Lorkan en R&D.",
    en: "French software publisher. We design, release and maintain our own products: LeBanc, LeParvis, SquadMaster, and Lorkan in R&D.",
  },
  noTracking: {
    fr: "Ce site n'utilise ni cookie ni traceur publicitaire.",
    en: "This website uses no cookies and no advertising trackers.",
  },
};
