import { html } from "../lib/html.mjs";
import { t, ui } from "../lib/i18n.mjs";
import { site } from "../data/site.mjs";
import { products } from "../data/products.mjs";
import { href, routes } from "../data/routes.mjs";
import { icon } from "../components/icons.mjs";
import { breadcrumbLd } from "../components/layout.mjs";
import { pageHero, cta, sectionHead, statusBadge, badge, extLink } from "../components/blocks.mjs";
import { productMark } from "../components/marks.mjs";
import { productMedia } from "../components/visuals.mjs";
import { labProjects } from "../data/lab.mjs";
import { asset } from "../lib/assets.mjs";

const c = {
  title: { fr: "Produits — LeBanc, LeParvis, Lorkan, SquadMaster | Appsgard", en: "Products — LeBanc, LeParvis, Lorkan, SquadMaster | Appsgard" },
  description: {
    fr: "Les produits édités par Appsgard : LeBanc pour les clubs sportifs, LeParvis pour les collectivités, Lorkan (R&D interne) et SquadMaster.",
    en: "Products published by Appsgard: LeBanc for sports clubs, LeParvis for local authorities, Lorkan (internal R&D) and SquadMaster.",
  },
  eyebrow: { fr: "Catalogue", en: "Catalogue" },
  h1: { fr: "Nos produits", en: "Our products" },
  lead: {
    fr: "Sport amateur, collectivités, joueurs sur Windows, recherche en orchestration : chaque produit Appsgard répond à un besoin précis et garde son identité propre.",
    en: "Grassroots sport, local authorities, Windows gamers, orchestration research: each Appsgard product meets a specific need and keeps its own identity.",
  },
  labEyebrow: { fr: "L'atelier", en: "The workshop" },
  labTitle: { fr: "Projets d'atelier", en: "Workshop projects" },
  labText: {
    fr: "À côté des produits, des projets plus personnels nous servent de terrain d'essai : 3D temps réel, applications mobiles, outils pour joueurs. Ils ne sont pas commercialisés.",
    en: "Alongside our products, more personal projects serve as a proving ground: real-time 3D, mobile apps, tools for gamers. They are not sold.",
  },
  statusTitle: { fr: "Où en est chaque produit ?", en: "Where does each product stand?" },
  statusText: {
    fr: "Nous indiquons toujours le niveau de maturité réel de nos produits : une fonctionnalité n'est présentée comme disponible que lorsqu'elle l'est effectivement.",
    en: "We always state the real maturity of our products: a feature is only presented as available once it actually is.",
  },
  legend: [
    ["available", { fr: "utilisable dès aujourd'hui.", en: "usable today." }],
    ["beta", { fr: "accessible, encore en cours de finalisation.", en: "accessible, still being finalised." }],
    ["development", { fr: "en cours de conception, pas encore disponible.", en: "being designed, not yet available." }],
    ["research", { fr: "projet exploratoire interne.", en: "internal exploratory project." }],
  ],
  statusLabels: {
    available: { fr: "Disponible", en: "Available" },
    beta: { fr: "Bêta", en: "Beta" },
    development: { fr: "En développement", en: "In development" },
    research: { fr: "Recherche & développement", en: "Research & development" },
  },
};

function labBody(l, lang) {
  return html`<div class="lab-card__top">
      <div class="icon-tile">${icon(l.icon)}</div>
      ${badge(l.status.kind, t(l.status.label, lang))}
    </div>
    <p class="card__kicker">${t(l.kicker, lang)}</p>
    <h3 id="lab-${l.id}">${t(l.name, lang)}</h3>
    <p class="card__text">${t(l.text, lang)}</p>
    ${l.note ? html`<p class="lab-card__note">${t(l.note, lang)}</p>` : ""}
    <div class="lab-card__foot">
      <ul class="lab-tags" role="list" aria-label="${t({ fr: "Technologies", en: "Technologies" }, lang)}">
        ${l.tech.map((x) => html`<li>${x}</li>`)}
      </ul>
      ${l.url ? extLink(l.url, html`${icon("external")} ${t(l.urlLabel, lang)}`, lang, { className: "btn btn--secondary lab-card__cta" }) : ""}
      ${l.link ? html`<a class="link-arrow" href="${href(l.link.route, lang)}">${t(l.link.label, lang)} ${icon("arrow")}</a>` : ""}
    </div>`;
}

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export function page(lang) {
  const crumbs = [{ label: t(c.h1, lang), href: href("products", lang) }];
  const content = html`
    ${pageHero({ lang, eyebrow: t(c.eyebrow, lang), title: t(c.h1, lang), lead: t(c.lead, lang), crumbs })}
    <section class="section">
      <div class="wrap">
        <div class="product-rows">
          ${products.map(
            (p, i) => html`<article class="card card--interactive product-row reveal" data-theme="${p.theme}" aria-labelledby="row-${p.id}">
              <div class="product-row__body">
                <div class="card__top">
                  <div class="mark-row">${productMark(p, 52)}<p class="card__kicker">${t(p.category, lang)}</p></div>
                  ${statusBadge(p.status, lang)}
                </div>
                <h2 id="row-${p.id}"><a class="card__link" href="${p.routes[lang]}">${p.name}</a></h2>
                <p class="card__tagline">${t(p.tagline, lang)}</p>
                <p>${t(p.summary, lang)}</p>
                <p class="card__footer"><span class="link-arrow" aria-hidden="true">${t(ui.discover, lang)} ${p.name} ${icon("arrow")}</span></p>
              </div>
              <div class="product-row__media">${productMedia(p, lang, { context: "row" })}</div>
            </article>`
          )}
        </div>
      </div>
    </section>
    <section class="section" aria-labelledby="lab-title">
      <div class="wrap">
        ${sectionHead({ eyebrow: t(c.labEyebrow, lang), title: t(c.labTitle, lang), text: t(c.labText, lang), layout: "split", id: "lab-title" })}
        ${labProjects.filter((l) => l.media).map((l) => html`<article class="card lab-feature reveal" aria-labelledby="lab-${l.id}">
          <div class="lab-feature__media">
            <img src="${asset(l.media.src)}" srcset="${l.media.srcset.map(([f, w]) => `${asset(f)} ${w}w`).join(", ")}" sizes="(min-width: 1000px) 620px, 92vw" width="${l.media.width}" height="${l.media.height}" alt="${t(l.media.alt, lang)}" loading="lazy" decoding="async" />
          </div>
          <div class="lab-feature__body">${labBody(l, lang, "h3")}</div>
        </article>`)}
        <ul class="grid grid--2 lab-grid" role="list">
          ${labProjects.filter((l) => !l.media).map(
            (l, i) => html`<li class="card card--quiet lab-card reveal reveal--d${i + 1}">${labBody(l, lang, "h3")}</li>`
          )}
        </ul>
      </div>
    </section>
    <section class="section section--band" aria-labelledby="status-title">
      <div class="wrap">
        ${sectionHead({ eyebrow: t({ fr: "Transparence", en: "Transparency" }, lang), title: t(c.statusTitle, lang), text: t(c.statusText, lang), layout: "split", id: "status-title" })}
        <ul class="status-legend">
          ${c.legend.map(([kind, text], i) => html`<li class="reveal reveal--d${i + 1}">${badge(kind, t(c.statusLabels[kind], lang))}<p>${cap(t(text, lang))}</p></li>`)}
        </ul>
      </div>
    </section>
    ${cta({
      eyebrow: t({ fr: "Collaborer", en: "Work together" }, lang),
      title: t({ fr: "Un besoin proche de l'un de nos produits ?", en: "A need close to one of our products?" }, lang),
      text: t({ fr: "Clubs, collectivités et partenaires : décrivez-nous votre contexte, nous vous dirons honnêtement si nous pouvons vous aider.", en: "Clubs, local authorities and partners: tell us about your context and we'll tell you honestly whether we can help." }, lang),
      actions: html`<a class="btn btn--primary" href="${href("contact", lang)}">${icon("mail")} ${t(ui.contact, lang)}</a>`,
    })}
  `;
  return {
    key: "products",
    lang,
    route: routes.products[lang],
    alternates: routes.products,
    updated: "2026-12-07",
    title: t(c.title, lang),
    description: t(c.description, lang),
    jsonld: [
      breadcrumbLd(lang, crumbs),
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: t(c.h1, lang),
        itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: site.url + p.routes[lang] })),
      },
    ],
    content,
  };
}
