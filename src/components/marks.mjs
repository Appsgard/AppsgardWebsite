import { html, raw } from "../lib/html.mjs";
import { asset } from "../lib/assets.mjs";

// Marques produits. LeBanc et SquadMaster utilisent leurs logos officiels ;
// Lorkan (projet interne) dispose d'une marque provisoire en SVG ; LeParvis
// d'un pictogramme générique en attendant l'intégration de sa charte officielle.

// LeParvis : son identité visuelle officielle existe déjà mais ses fichiers
// n'ont pas encore été fournis. En attendant, on affiche un pictogramme
// générique aux couleurs d'Appsgard : ce n'est pas un logo LeParvis.
const leparvisSvg = (size) =>
  raw(`<svg class="mark mark--placeholder" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
  <rect x="1" y="1" width="62" height="62" rx="15" fill="#12141b" stroke="#e5b84b" stroke-opacity=".32" stroke-width="2"/>
  <g transform="translate(14 14) scale(1.5)" fill="none" stroke="#f0cd72" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 21h18M5 21V9.5L12 4l7 5.5V21"/><path d="M9.5 21v-5h5v5"/>
  </g>
</svg>`);

const lorkanSvg = (size) =>
  raw(`<svg class="mark mark--lorkan" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
  <rect width="64" height="64" rx="16" fill="#121a33"/>
  <circle cx="32" cy="32" r="17" fill="none" stroke="#5eead4" stroke-opacity=".35" stroke-width="1.5"/>
  <circle cx="32" cy="32" r="9" fill="none" stroke="#8b7cf6" stroke-width="2"/>
  <circle cx="32" cy="32" r="3.5" fill="#5eead4"/>
  <circle cx="32" cy="15" r="3.5" fill="#5eead4"/>
  <circle cx="46.7" cy="40.5" r="3.5" fill="#8b7cf6"/>
  <circle cx="17.3" cy="40.5" r="3.5" fill="#5eead4"/>
  <path d="M32 18.5V28.5M43.7 38.7 35 33.8M20.3 38.7 29 33.8" stroke="#e7ecf8" stroke-opacity=".6" stroke-width="1.5"/>
</svg>`);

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

/** Grand visuel pour l'en-tête des pages produit. */
export function productVisual(product) {
  switch (product.id) {
    case "leparvis":
      return html`<div class="product-hero__mark">${leparvisSvg(240)}</div>`;
    case "lorkan":
      return html`<div class="product-hero__mark">${lorkanSvg(240)}</div>`;
    default:
      return html`<div class="product-hero__mark">${productMark(product, 240)}</div>`;
  }
}

export function lebancLogo({ width = 360, eager = false, className = "" } = {}) {
  const h = Math.round((width * 213) / 720);
  return html`<picture>
    <source type="image/webp" srcset="${asset("img/lebanc-logo-360.webp")} 360w, ${asset("img/lebanc-logo-720.webp")} 720w" sizes="${width}px" />
    <img class="${className}" src="${asset("img/lebanc-logo-360.png")}" width="${width}" height="${h}" alt="LeBanc — Tout le monde a sa place sur LeBanc" ${raw(eager ? "" : 'loading="lazy"')} decoding="async" />
  </picture>`;
}
