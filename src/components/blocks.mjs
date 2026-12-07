import { html, raw } from "../lib/html.mjs";
import { t, ui } from "../lib/i18n.mjs";
import { icon } from "./icons.mjs";
import { productMark } from "./marks.mjs";
import { breadcrumb } from "./layout.mjs";

export function sectionHead({ eyebrow, title, text, center = false, level = 2, id }) {
  const h = level === 2 ? html`<h2${raw(id ? ` id="${id}"` : "")}>${title}</h2>` : html`<h3>${title}</h3>`;
  return html`<div class="section-head${center ? " section-head--center" : ""} reveal">
    ${eyebrow ? html`<p class="eyebrow">${eyebrow}</p>` : ""}
    ${h}
    ${text ? html`<p>${text}</p>` : ""}
  </div>`;
}

export function statusBadge(status, lang) {
  return html`<span class="status status--${status.kind}">${t(status.label ?? status.title, lang)}</span>`;
}

/** Carte produit thémée (toute la carte est cliquable via un lien étiré). */
export function productCard(p, lang, { headingLevel = 3, delay = 0 } = {}) {
  const H = `h${headingLevel}`;
  return html`<article class="product-card reveal${delay ? ` reveal--d${delay}` : ""}${p.light ? " on-light" : ""}" data-theme="${p.theme}">
    <div class="product-card__top">
      ${productMark(p)}
      ${statusBadge(p.status, lang)}
    </div>
    ${raw(`<${H}>`)}${p.name}${raw(`</${H}>`)}
    <p class="product-card__tagline">${t(p.tagline, lang)}</p>
    <p>${t(p.summary, lang)}</p>
    <p class="product-card__cta"><a class="link-arrow" href="${p.routes[lang]}">${t(ui.discover, lang)} <span class="visually-hidden">${p.name}</span></a></p>
  </article>`;
}

export function featureGrid(items, lang, { columns = 3, headingLevel = 3 } = {}) {
  return html`<div class="grid grid--${columns}">
    ${items.map(
      (f, i) => html`<div class="feature reveal reveal--d${(i % 3) + 1}">
        ${f.icon ? html`<div class="feature__icon">${icon(f.icon)}</div>` : ""}
        ${raw(`<h${headingLevel}>`)}${t(f.title, lang)}${raw(`</h${headingLevel}>`)}
        <p>${t(f.text, lang)}</p>
      </div>`
    )}
  </div>`;
}

export function notice(content, { iconName = "info", role = null } = {}) {
  return html`<div class="notice"${raw(role ? ` role="${role}"` : "")}>
    ${icon(iconName)}
    <div>${content}</div>
  </div>`;
}

export function pageHero({ lang, eyebrow, title, lead, crumbs = [] }) {
  return html`<header class="page-hero">
    <div class="wrap">
      ${crumbs.length ? breadcrumb(lang, crumbs) : ""}
      ${eyebrow ? html`<p class="eyebrow">${eyebrow}</p>` : ""}
      <h1>${title}</h1>
      ${lead ? html`<p class="lead">${lead}</p>` : ""}
    </div>
  </header>`;
}

export function cta({ title, text, actions }) {
  return html`<section class="section">
    <div class="wrap">
      <div class="cta reveal">
        <h2>${title}</h2>
        <p>${text}</p>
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

/** Carte d'assistance d'un produit : marque, nom, texte et liens. */
export function productMarkCard({ p, text, links }, lang, i = 0) {
  return html`<div class="card support-card reveal reveal--d${(i % 2) + 1}">
    <div class="support-card__head">${productMark(p, 44)}<h3>${p.name}</h3></div>
    <p>${t(text, lang)}</p>
    ${links.length ? html`<ul class="support-card__links">${links.map((l) => html`<li>${l}</li>`)}</ul>` : ""}
  </div>`;
}
