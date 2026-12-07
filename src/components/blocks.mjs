// Blocs réutilisables du design system (voir docs/DESIGN-SYSTEM.md).
import { html, raw } from "../lib/html.mjs";
import { t, ui } from "../lib/i18n.mjs";
import { icon } from "./icons.mjs";
import { productMark } from "./marks.mjs";
import { breadcrumb } from "./layout.mjs";
import { decor, productMedia } from "./visuals.mjs";

const delayClass = (i) => (i ? ` reveal--d${Math.min(i, 4)}` : "");

/** En-tête de section : sur-titre runique, titre, texte. layout: "stack" | "center" | "split" */
export function sectionHead({ eyebrow, title, text, layout = "stack", level = 2, id }) {
  const H = `h${level}`;
  return html`<div class="section-head${layout !== "stack" ? ` section-head--${layout}` : ""} reveal">
    <div>
      ${eyebrow ? html`<p class="eyebrow">${eyebrow}</p>` : ""}
      ${raw(`<${H}${id ? ` id="${id}"` : ""}>`)}${title}${raw(`</${H}>`)}
    </div>
    ${text ? html`<p class="section-head__text">${text}</p>` : ""}
  </div>`;
}

/** Badge de statut : available | beta | development | research | neutral */
export function badge(kind, label) {
  return html`<span class="badge badge--${kind}">${label}</span>`;
}

export function statusBadge(status, lang) {
  return badge(status.kind, t(status.label ?? status.title, lang));
}

/** Carte produit : visuel représentatif + identité + statut ; carte entière cliquable. */
export function productCard(p, lang, { headingLevel = 3, delay = 0 } = {}) {
  const H = `h${headingLevel}`;
  const mediaClass = { lorkan: " card__media--brain", leparvis: " card__media--plate" }[p.id] ?? "";
  return html`<article class="card card--product card--interactive reveal${delayClass(delay)}" data-theme="${p.theme}">
    <div class="card__media${mediaClass}">${productMedia(p, lang)}</div>
    <div class="card__body">
      <div class="card__top">
        <div class="mark-row">${productMark(p, 40)}<p class="card__kicker">${t(p.category, lang)}</p></div>
        ${statusBadge(p.status, lang)}
      </div>
      ${raw(`<${H}>`)}<a class="card__link" href="${p.routes[lang]}">${p.name}</a>${raw(`</${H}>`)}
      <p class="card__tagline">${t(p.tagline, lang)}</p>
      <p>${t(p.summary, lang)}</p>
      <p class="card__footer"><span class="link-arrow" aria-hidden="true">${t(ui.discover, lang)}</span></p>
    </div>
  </article>`;
}

/** Grille de cartes « fonctionnalité » (pictogramme + titre + texte). */
export function featureGrid(items, lang, { columns = 3, headingLevel = 3, variant = "card" } = {}) {
  const H = `h${headingLevel}`;
  const cls = variant === "quiet" ? "card card--quiet card--feature" : "card card--feature";
  return html`<div class="grid grid--${columns}">
    ${items.map(
      (f, i) => html`<div class="${cls} reveal${delayClass((i % columns) + 1)}">
        ${f.icon ? html`<div class="icon-tile">${icon(f.icon)}</div>` : ""}
        ${raw(`<${H}>`)}${t(f.title, lang)}${raw(`</${H}>`)}
        <p>${t(f.text, lang)}</p>
      </div>`
    )}
  </div>`;
}

/** Encadré : info (défaut) | warning | legal */
export function callout(content, { variant = "info", iconName = "info", role = null } = {}) {
  return html`<div class="callout${variant !== "info" ? ` callout--${variant}` : ""}"${raw(role ? ` role="${role}"` : "")}>
    ${icon(iconName)}
    <div>${content}</div>
  </div>`;
}

/** @deprecated alias conservé pour les pages : préférer callout(). */
export const notice = (content, opts = {}) => callout(content, opts);

/** En-tête de page intérieure, avec décor de circuit. */
export function pageHero({ lang, eyebrow, title, lead, crumbs = [], aside = null }) {
  return html`<header class="page-hero">
    ${decor({ circuits: ["a"] })}
    <div class="wrap${aside ? " page-hero__grid" : ""}">
      <div>
        ${crumbs.length ? breadcrumb(lang, crumbs) : ""}
        ${eyebrow ? html`<p class="eyebrow">${eyebrow}</p>` : ""}
        <h1>${title}</h1>
        ${lead ? html`<p class="lead">${lead}</p>` : ""}
      </div>
      ${aside ?? ""}
    </div>
  </header>`;
}

/** Panneau d'appel à l'action final. */
export function cta({ eyebrow, title, text, actions }) {
  return html`<section class="section">
    <div class="wrap">
      <div class="cta-panel reveal">
        <div class="beam" aria-hidden="true"></div>
        <div>
          ${eyebrow ? html`<p class="eyebrow">${eyebrow}</p>` : ""}
          <h2>${title}</h2>
          <p>${text}</p>
        </div>
        <div class="btn-row">${actions}</div>
      </div>
    </div>
  </section>`;
}

/** Lien externe : nouvel onglet signalé aux lecteurs d'écran. */
export function extLink(url, label, lang, { className = "", newTab = true } = {}) {
  return html`<a${raw(className ? ` class="${className}"` : "")} href="${url}" rel="noopener"${raw(newTab ? ' target="_blank"' : "")}>${label}${newTab ? html`<span class="visually-hidden"> ${t(ui.newTab, lang)}</span>` : ""}</a>`;
}

export function mailto(email, subject) {
  return subject ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : `mailto:${email}`;
}

/** Carte d'un produit avec liens (assistance, contact). */
export function productMarkCard({ p, text, links }, lang, i = 0) {
  return html`<div class="card card--accent reveal${delayClass((i % 2) + 1)}" data-theme="${p.theme}">
    <div class="mark-row">${productMark(p, 44)}<h3 class="mark-row__name">${p.name}</h3></div>
    <p class="card__text">${t(text, lang)}</p>
    ${links.length ? html`<ul class="link-list">${links.map((l) => html`<li>${l}</li>`)}</ul>` : ""}
  </div>`;
}
