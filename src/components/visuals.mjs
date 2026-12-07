// Visuels de marque Appsgard : décors (traces de circuit, faisceau, lueur),
// emblème dans son arche, illustrations produit et captures réelles.
//
// Règles :
// - Les décors sont purement décoratifs (aria-hidden) et sans style inline (CSP).
// - LeBanc et SquadMaster : captures réelles de leurs interfaces publiques.
// - LeParvis : logo officiel (dépôt Appsgard/LeParvis), posé sur un plateau clair.
// - Lorkan : logo officiel ; aucune information d'architecture.
import { html, raw } from "../lib/html.mjs";
import { asset } from "../lib/assets.mjs";
import { t } from "../lib/i18n.mjs";
import { leparvisLogo } from "./marks.mjs";
import { brain, brainLinks } from "../data/lorkan-brain.mjs";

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
      return html`<div class="logo-plate">${leparvisLogo({ width: 320, lang, sizes: "(min-width: 760px) 320px, 70vw" })}</div>`;
    case "lorkan":
      return html`<div class="brain-plate">${lorkanBrain(lang, { id: `lb-${context}` })}</div>`;
    default:
      throw new Error(`Pas de visuel pour ${p.id}`);
  }
}

/* --------------------------------------------------------------------------
   Lorkan : illustration du « cerveau » (composants nommés, sans détail d'infrastructure)
   -------------------------------------------------------------------------- */

const BRAIN_OUTLINE =
  "M120 200C100 150 120 95 175 75C215 50 275 40 330 48C400 55 460 80 490 125C515 165 505 210 475 230C460 240 440 240 425 238C400 250 380 262 350 262C320 290 270 300 225 290C185 282 160 262 158 245C140 240 125 225 120 200Z";
const BRAIN_CEREBELLUM = "M425 238C470 234 498 254 488 280C478 302 432 302 410 287C398 276 404 254 425 238Z";
const BRAIN_STEM = "M372 266C378 296 380 322 374 356M404 272C400 300 400 326 406 356";
const BRAIN_FOLDS = [
  "M172 240C228 222 290 214 352 204",
  "M336 50C322 92 344 128 322 186",
  "M150 132C176 128 190 146 214 140",
  "M140 188C166 182 178 198 204 194",
  "M226 64C238 86 232 106 250 120",
  "M276 52C282 76 272 96 286 112",
  "M398 64C386 88 398 108 384 126",
  "M464 104C440 110 430 128 410 128",
  "M494 172C468 166 456 182 432 180",
  "M222 268C246 256 268 262 290 250",
  "M420 262C440 258 462 262 482 270",
  "M414 278C436 276 458 280 476 288",
];

/**
 * @param {"fr"|"en"} lang
 * @param {{ id?: string, labels?: boolean, className?: string }} opts
 */
export function lorkanBrain(lang, { id = "lb", labels = true, className = "" } = {}) {
  const byId = Object.fromEntries(brain.map((n) => [n.id, n]));
  const names = brain.map((n) => n.name).join(", ");
  const label = t(
    {
      fr: `Illustration du cerveau de Lorkan : Odin au centre, relié à ${names}. Bifröst, hors du cerveau, est le seul pont vers l'extérieur.`,
      en: `Illustration of Lorkan's brain: Odin at the centre, linked to ${names}. Bifröst, outside the brain, is the only bridge to the outside.`,
    },
    lang
  );
  const heimdall = byId.heimdall;
  const bifrost = byId.bifrost;
  return html`<svg class="brain${className ? ` ${className}` : ""}" viewBox="0 0 600 380" role="img" aria-label="${label}" focusable="false">
    <defs>
      <radialGradient id="${id}-glow" cx="50%" cy="46%" r="55%">
        <stop offset="0" stop-color="#e6b345" stop-opacity=".22" />
        <stop offset="1" stop-color="#e6b345" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="${id}-bridge" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stop-color="#e6b345" />
        <stop offset="1" stop-color="#7fb4e6" />
      </linearGradient>
    </defs>
    <rect width="600" height="380" fill="#031226" />
    <ellipse cx="310" cy="175" rx="250" ry="165" fill="url(#${id}-glow)" />
    <g fill="none" stroke="#e6b345" stroke-linecap="round">
      <path d="${BRAIN_OUTLINE}" stroke-width="2.5" stroke-opacity=".75" />
      <path d="${BRAIN_CEREBELLUM}" stroke-width="2.2" stroke-opacity=".6" />
      <path d="${BRAIN_STEM}" stroke-width="2.2" stroke-opacity=".6" />
      ${BRAIN_FOLDS.map((d, i) => html`<path d="${d}" stroke-width="${i < 2 ? 1.8 : 1.3}" stroke-opacity="${i < 2 ? 0.38 : 0.22}" />`)}
    </g>
    <g stroke="#e6b345" stroke-width="1.3" stroke-opacity=".55">
      ${brainLinks.map(([a, b]) => html`<line x1="${byId[a].x}" y1="${byId[a].y}" x2="${byId[b].x}" y2="${byId[b].y}" />`)}
    </g>
    <path d="M${heimdall.x} ${heimdall.y}Q${heimdall.x + 70} ${heimdall.y - 10} ${bifrost.x} ${bifrost.y}" fill="none" stroke="url(#${id}-bridge)" stroke-width="2" stroke-dasharray="5 6" />
    ${brain.map((n) =>
      n.core
        ? html`<g><circle cx="${n.x}" cy="${n.y}" r="26" fill="#e6b345" fill-opacity=".14" /><circle cx="${n.x}" cy="${n.y}" r="15" fill="#e6b345" /><circle cx="${n.x}" cy="${n.y}" r="6" fill="#031226" /></g>`
        : html`<g><circle cx="${n.x}" cy="${n.y}" r="9" fill="#031226" stroke="${n.outside ? "#7fb4e6" : "#e6b345"}" stroke-width="2.2" /><circle cx="${n.x}" cy="${n.y}" r="3.2" fill="${n.outside ? "#7fb4e6" : "#e6b345"}" /></g>`
    )}
    ${labels
      ? html`<g class="brain__labels" aria-hidden="true" fill="#f3e9cf" text-anchor="middle">
          ${brain.map(
            (n) => html`<text x="${n.x}" y="${n.core ? n.y + 46 : n.outside ? n.y - 17 : n.y + 27}" font-size="${n.core ? 17 : 13}" font-weight="${n.core ? 700 : 600}">${n.name}</text>`
          )}
        </g>`
      : ""}
  </svg>`;
}
