// Table des URL publiques (sans extension : Netlify sert /page depuis page.html).
// Les URL historiques (/, /squadmaster) sont conservées à l'identique.
import { products } from "./products.mjs";

export const routes = {
  home: { fr: "/", en: "/en/" },
  products: { fr: "/produits", en: "/en/products" },
  about: { fr: "/a-propos", en: "/en/about" },
  support: { fr: "/support", en: "/en/support" },
  contact: { fr: "/contact", en: "/en/contact" },
  legal: { fr: "/mentions-legales", en: "/en/legal-notice" },
  privacy: { fr: "/confidentialite", en: "/en/privacy" },
};

for (const p of products) routes[p.id] = p.routes;

export function href(key, lang) {
  const r = routes[key];
  if (!r) throw new Error(`Route inconnue : ${key}`);
  return r[lang];
}

/** Chemin de fichier généré pour une route : "/" → index.html, "/en/about" → en/about.html */
export function routeToFile(route) {
  if (route.endsWith("/")) return `${route.slice(1)}index.html`;
  return `${route.slice(1)}.html`;
}
