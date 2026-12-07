import { html, raw } from "../lib/html.mjs";
import { asset } from "../lib/assets.mjs";

// Marques produits. LeBanc et SquadMaster utilisent leurs logos officiels ;
// LeParvis et Lorkan disposent de marques provisoires en SVG (à remplacer par
// les fichiers officiels lorsque leur charte sera finalisée).

const leparvisSvg = (size) =>
  raw(`<svg class="mark mark--leparvis" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
  <rect width="64" height="64" rx="16" fill="#24406b"/>
  <path d="M14 27 32 15l18 12" fill="none" stroke="#f3f1ec" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M19 30v13M27 30v13M37 30v13M45 30v13" stroke="#f3f1ec" stroke-width="3" stroke-linecap="round"/>
  <path d="M14 47h36M10 52h44" stroke="#a98a52" stroke-width="3" stroke-linecap="round"/>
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
