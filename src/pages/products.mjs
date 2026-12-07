import { html } from "../lib/html.mjs";
import { t, ui } from "../lib/i18n.mjs";
import { site } from "../data/site.mjs";
import { products } from "../data/products.mjs";
import { href, routes } from "../data/routes.mjs";
import { icon } from "../components/icons.mjs";
import { breadcrumbLd } from "../components/layout.mjs";
import { pageHero, productCard, cta, sectionHead, notice } from "../components/blocks.mjs";

const c = {
  title: { fr: "Produits — LeBanc, LeParvis, Lorkan, SquadMaster | Appsgard", en: "Products — LeBanc, LeParvis, Lorkan, SquadMaster | Appsgard" },
  description: {
    fr: "Les produits édités par Appsgard : LeBanc pour les clubs sportifs, LeParvis pour les collectivités, Lorkan pour l'orchestration intelligente et SquadMaster.",
    en: "Products published by Appsgard: LeBanc for sports clubs, LeParvis for local authorities, Lorkan for intelligent orchestration and SquadMaster.",
  },
  eyebrow: { fr: "Catalogue", en: "Portfolio" },
  h1: { fr: "Nos produits", en: "Our products" },
  lead: {
    fr: "Appsgard édite des produits numériques à destination du sport amateur, des collectivités, des passionnés de technologie et des communautés de joueurs. Chaque produit dispose de sa propre identité et, lorsqu'il est disponible, de son propre site.",
    en: "Appsgard publishes digital products for grassroots sport, local authorities, technology enthusiasts and gaming communities. Each product has its own identity and, once available, its own website.",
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

export function page(lang) {
  const crumbs = [{ label: t(c.h1, lang), href: href("products", lang) }];
  const content = html`
    ${pageHero({ lang, eyebrow: t(c.eyebrow, lang), title: t(c.h1, lang), lead: t(c.lead, lang), crumbs })}
    <section class="section">
      <div class="wrap">
        <div class="grid grid--2">
          ${products.map((p, i) => productCard(p, lang, { headingLevel: 2, delay: (i % 2) + 1 }))}
        </div>
      </div>
    </section>
    <section class="section" aria-labelledby="status-title">
      <div class="wrap wrap--narrow">
        ${sectionHead({ title: t(c.statusTitle, lang), text: t(c.statusText, lang), id: "status-title" })}
        ${notice(html`<ul>
          ${c.legend.map(([kind, text]) => html`<li><span class="status status--${kind}">${t(c.statusLabels[kind], lang)}</span> ${t(text, lang)}</li>`)}
        </ul>`)}
      </div>
    </section>
    ${cta({
      title: t({ fr: "Une idée de collaboration ?", en: "An idea for working together?" }, lang),
      text: t({ fr: "Clubs, collectivités et partenaires : parlons de vos besoins.", en: "Clubs, local authorities and partners: let's talk about your needs." }, lang),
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
