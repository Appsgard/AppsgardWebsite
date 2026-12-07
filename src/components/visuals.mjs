// Visuels de marque Appsgard : décors (traces de circuit, faisceau, lueur),
// emblème dans son arche, illustrations produit et captures réelles.
//
// Règles :
// - Les décors sont purement décoratifs (aria-hidden) et sans style inline (CSP).
// - LeBanc et SquadMaster : captures réelles de leurs interfaces publiques.
// - LeParvis : illustration d'ambiance générique (PAS un logo ni une charte LeParvis).
// - Lorkan : illustration abstraite ; aucune information d'architecture réelle.
import { html, raw } from "../lib/html.mjs";
import { asset } from "../lib/assets.mjs";
import { t } from "../lib/i18n.mjs";

/* ------------------------------------------------------------------------
   Décors
   ------------------------------------------------------------------------ */

// Traces inspirées de la bannière historique « Forging the future of apps ».
const CIRCUIT_PATHS = [
  "M0 118H372l58 58h330l58-58h382",
  "M0 226H296l56 56h268",
  "M1200 300H904l-60 60H560l-60 60H196",
  "M1200 462H978l-58 58H700",
  "M642 0v84l58 58v84",
  "M180 600v-96l60-60h184",
  "M1040 0v60l-44 44v70",
];
const CIRCUIT_NODES = [
  [372, 118], [620, 282], [196, 420], [700, 520], [700, 226], [424, 444], [996, 174], [904, 300],
];

export function circuit({ className = "", draw = false } = {}) {
  const cls = `circuit${draw ? " circuit--draw" : ""}${className ? ` ${className}` : ""}`;
  return raw(`<svg class="${cls}" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${CIRCUIT_PATHS.map(
    (d) => `<path d="${d}" pathLength="1"/>`
  ).join("")}${CIRCUIT_NODES.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join("")}</svg>`);
}

/** Calque décoratif placé derrière une section (circuit + lueur, faisceau en option). */
export function decor({ circuits = ["a"], glow = true, beam = false, draw = false } = {}) {
  return html`<div class="decor" aria-hidden="true">
    ${glow ? raw('<div class="glow"></div>') : ""}
    ${circuits.map((v) => circuit({ className: `circuit--${v}`, draw }))}
    ${beam ? raw('<div class="beam"></div>') : ""}
  </div>`;
}

export function runeRule() {
  return raw(
    '<div class="rune-rule" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M7 1 13 7 7 13 1 7z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg></div>'
  );
}

/* ------------------------------------------------------------------------
   Emblème dans son arche (héros d'accueil)
   ------------------------------------------------------------------------ */

export function sanctum(lang) {
  return html`<div class="sanctum" aria-hidden="true">
    <div class="arch">
      <div class="beam"></div>
      <picture>
        <source type="image/webp" srcset="${asset("img/emblem-384.webp")} 384w, ${asset("img/emblem-512.webp")} 512w" sizes="(min-width: 980px) 300px, 60vw" />
        <img src="${asset("img/emblem-512.png")}" width="512" height="512" alt="" fetchpriority="high" decoding="async" />
      </picture>
    </div>
    <p class="sanctum__motto" lang="en">TECH FROM THE REALM OF THE GODS</p>
  </div>`;
}

/* ------------------------------------------------------------------------
   Illustrations produit (SVG au trait, couleur via currentColor / --p-accent)
   ------------------------------------------------------------------------ */

/** LeParvis — place publique devant un édifice. Illustration d'ambiance, non officielle. */
export function civicArt({ className = "" } = {}) {
  return raw(`<svg class="art art--civic${className ? ` ${className}` : ""}" viewBox="0 0 400 300" aria-hidden="true" focusable="false">
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
    <path class="art__soft" d="M40 250h320M70 274h260M100 296h200"/>
    <path class="art__soft" d="M200 210 120 296M200 210l80 86M200 210v86"/>
    <path d="M110 120h180L200 62z"/>
    <path d="M118 120v90M146 120v90M174 120v90M226 120v90M254 120v90M282 120v90"/>
    <path d="M104 210h192M96 222h208"/>
    <path d="M188 210v-46a12 12 0 0 1 24 0v46"/>
    <circle cx="200" cy="96" r="9"/>
  </g>
  <g class="art__accent" fill="currentColor">
    <circle cx="150" cy="262" r="4"/><circle cx="238" cy="270" r="4"/><circle cx="270" cy="256" r="4"/><circle cx="118" cy="282" r="4"/>
  </g>
  <g class="art__accent" fill="none" stroke="currentColor" stroke-width="1.5">
    <rect x="300" y="44" width="70" height="40" rx="10"/><path d="M314 84l-8 12 18-12M314 58h42M314 70h28"/>
  </g>
</svg>`);
}

/** Lorkan — orchestration abstraite : un noyau, des orbites, des capacités. */
export function orchestrationArt({ className = "" } = {}) {
  const nodes = [
    [200, 62], [318, 120], [318, 236], [200, 292], [82, 236], [82, 120],
  ];
  return raw(`<svg class="art art--nodes${className ? ` ${className}` : ""}" viewBox="0 0 400 350" aria-hidden="true" focusable="false">
  <g fill="none" stroke="currentColor" stroke-width="1.4">
    <circle class="art__soft" cx="200" cy="177" r="136"/>
    <circle class="art__soft" cx="200" cy="177" r="88" stroke-dasharray="3 7"/>
    <circle cx="200" cy="177" r="36"/>
    ${nodes.map(([x, y]) => `<path class="art__soft" d="M200 177 ${x} ${y}"/>`).join("")}
    <path class="art__soft" d="M200 62 318 120 318 236 200 292 82 236 82 120z"/>
  </g>
  <g class="art__accent" fill="currentColor">
    <circle cx="200" cy="177" r="12"/>
    ${nodes.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 7 : 9}"/>`).join("")}
  </g>
</svg>`);
}

/* ------------------------------------------------------------------------
   Captures réelles
   ------------------------------------------------------------------------ */

const LEBANC_ALT = {
  desktop: {
    fr: "Capture de la page d'accueil de lebanc.app sur ordinateur",
    en: "Screenshot of the lebanc.app home page on desktop",
  },
  mobile: {
    fr: "Capture de lebanc.app sur mobile",
    en: "Screenshot of lebanc.app on mobile",
  },
  features: {
    fr: "Capture de la présentation des fonctionnalités sur lebanc.app",
    en: "Screenshot of the features overview on lebanc.app",
  },
};

function browserFrame({ url, srcset, src, width, height, alt, sizes, eager = false }) {
  return html`<figure class="frame">
    <div class="frame__bar" aria-hidden="true"><i></i><i></i><i></i><span class="frame__url">${url}</span></div>
    <img src="${src}" srcset="${srcset}" sizes="${sizes}" width="${width}" height="${height}" alt="${alt}" ${raw(eager ? 'fetchpriority="high"' : 'loading="lazy"')} decoding="async" />
  </figure>`;
}

/** Capture bureau + capture mobile superposées (site public lebanc.app). */
export function lebancDuo(lang, { eager = false, sizes = "(min-width: 1000px) 640px, 92vw" } = {}) {
  return html`<div class="duo">
    ${browserFrame({
      url: "lebanc.app",
      src: asset("img/lebanc-capture-accueil-960.webp"),
      srcset: `${asset("img/lebanc-capture-accueil-640.webp")} 640w, ${asset("img/lebanc-capture-accueil-960.webp")} 960w, ${asset("img/lebanc-capture-accueil-1440.webp")} 1440w`,
      width: 960,
      height: 468,
      sizes,
      alt: t(LEBANC_ALT.desktop, lang),
      eager,
    })}
    <figure class="frame frame--phone">
      <img src="${asset("img/lebanc-capture-mobile-375.webp")}" srcset="${asset("img/lebanc-capture-mobile-375.webp")} 375w, ${asset("img/lebanc-capture-mobile-560.webp")} 560w" sizes="(min-width: 1000px) 170px, 30vw" width="375" height="812" alt="${t(LEBANC_ALT.mobile, lang)}" loading="lazy" decoding="async" />
    </figure>
  </div>`;
}

export function lebancFeaturesShot(lang) {
  return browserFrame({
    url: "lebanc.app",
    src: asset("img/lebanc-capture-fonctionnalites-960.webp"),
    srcset: `${asset("img/lebanc-capture-fonctionnalites-960.webp")} 960w, ${asset("img/lebanc-capture-fonctionnalites-1440.webp")} 1440w`,
    width: 960,
    height: 557,
    sizes: "(min-width: 1000px) 640px, 92vw",
    alt: t(LEBANC_ALT.features, lang),
  });
}

export function squadmasterShot(lang, { eager = false, sizes = "(min-width: 1000px) 620px, 92vw" } = {}) {
  return html`<figure class="frame frame--window">
    <img src="${asset("img/squadmaster-window-1238.webp")}" srcset="${asset("img/squadmaster-window-640.webp")} 640w, ${asset("img/squadmaster-window-1238.webp")} 1238w" sizes="${sizes}" width="1238" height="857" alt="${t({ fr: "Capture de la fenêtre principale de SquadMaster", en: "Screenshot of the SquadMaster main window" }, lang)}" ${raw(eager ? 'fetchpriority="high"' : 'loading="lazy"')} decoding="async" />
  </figure>`;
}

/** Visuel représentatif d'un produit (cartes et lignes produit). */
export function productMedia(p, lang, { context = "card" } = {}) {
  switch (p.id) {
    case "lebanc":
      return context === "card"
        ? html`<img src="${asset("img/lebanc-capture-accueil-640.webp")}" srcset="${asset("img/lebanc-capture-accueil-640.webp")} 640w, ${asset("img/lebanc-capture-accueil-960.webp")} 960w" sizes="(min-width: 1100px) 400px, (min-width: 760px) 46vw, 92vw" width="640" height="312" alt="${t(LEBANC_ALT.desktop, lang)}" loading="lazy" decoding="async" />`
        : lebancDuo(lang, { sizes: "(min-width: 960px) 520px, 92vw" });
    case "squadmaster":
      return context === "card"
        ? html`<img src="${asset("img/squadmaster-window-640.webp")}" width="640" height="443" alt="${t({ fr: "Capture de la fenêtre principale de SquadMaster", en: "Screenshot of the SquadMaster main window" }, lang)}" loading="lazy" decoding="async" />`
        : squadmasterShot(lang, { sizes: "(min-width: 960px) 520px, 92vw" });
    case "leparvis":
      return html`<div class="arch arch--art">${civicArt()}</div>`;
    case "lorkan":
      return html`<div class="arch arch--art">${orchestrationArt()}</div>`;
    default:
      throw new Error(`Pas de visuel pour ${p.id}`);
  }
}
