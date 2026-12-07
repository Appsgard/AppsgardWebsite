import { html, raw } from "../lib/html.mjs";
import { asset } from "../lib/assets.mjs";

// Marques produits. LeBanc et SquadMaster utilisent leurs logos officiels ;
// Lorkan utilise son logo officiel (dépôt lorkan-core) ; LeParvis
// d'un pictogramme générique en attendant l'intégration de sa charte officielle.

// LeParvis : son identité visuelle officielle existe déjà mais ses fichiers
// n'ont pas encore été fournis. En attendant, on affiche un pictogramme
// générique aux couleurs d'Appsgard : ce n'est pas un logo LeParvis.
const leparvisSvg = (size) =>
  raw(`<svg class="mark mark--placeholder" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
  <rect x="1" y="1" width="62" height="62" rx="15" fill="#13161c" stroke="#e3b54b" stroke-opacity=".32" stroke-width="2"/>
  <g transform="translate(14 14) scale(1.5)" fill="none" stroke="#f0cd72" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 21h18M5 21V9.5L12 4l7 5.5V21"/><path d="M9.5 21v-5h5v5"/>
  </g>
</svg>`);

// Lorkan : logo officiel, repris tel quel de Leidvor/lorkan-core (app/web/brand/favicon.svg).
// Copie de référence : tools/sources/lorkan-logo.svg
const LORKAN_LOGO = `<rect width="512" height="512" rx="92.2" fill="#031226"/><g transform="translate(256.0 258.30) scale(0.48)"><path d="M361.97 128.18A384 384 0 0 1 102.62 370.03M-102.62 370.03A384 384 0 0 1 -361.97 128.18M-373.39 -89.64A384 384 0 0 1 -140.74 -357.28M140.74 -357.28A384 384 0 0 1 373.39 -89.64" fill="none" stroke="#E6B345" stroke-width="70" stroke-linecap="round"/><path d="M102 -425L-48 -307L-209 217L219 217L323 78L-19 78Z" fill="#FFFFFF"/></g>`;
export const lorkanSvg = (size, className = "mark mark--lorkan") =>
  raw(`<svg class="${className}" width="${size}" height="${size}" viewBox="0 0 512 512" aria-hidden="true" focusable="false">${LORKAN_LOGO}</svg>`);

/** Marque carrée (cartes produits). */
export function productMark(product, size = 56) {
  switch (product.id) {
    case "lebanc":
      return html`<img class="mark mark--lebanc" src="${asset("img/lebanc-icon-128.webp")}" width="${size}" height="${size}" alt="" loading="lazy" decoding="async" />`;
    case "leparvis":
      return leparvisSvg(size);
    case "lorkan":
      return lorkanSvg(size);
    case "squadmaster":
      return html`<img class="mark" src="${asset("img/squadmaster-icon-128.webp")}" width="${size}" height="${size}" alt="" loading="lazy" decoding="async" />`;
    default:
      throw new Error(`Pas de marque pour ${product.id}`);
  }
}

export function lebancLogo({ width = 360, eager = false, className = "", lang = "fr" } = {}) {
  const h = Math.round((width * 213) / 720);
  return html`<picture>
    <source type="image/webp" srcset="${asset("img/lebanc-logo-360.webp")} 360w, ${asset("img/lebanc-logo-720.webp")} 720w" sizes="${width}px" />
    <img class="${className}" src="${asset("img/lebanc-logo-360.png")}" width="${width}" height="${h}" alt="${lang === "fr" ? "Logo LeBanc — Tout le monde a sa place sur LeBanc" : "LeBanc logo — “Tout le monde a sa place sur LeBanc” (Everyone has their place on the bench)"}" ${raw(eager ? "" : 'loading="lazy"')} decoding="async" />
  </picture>`;
}
