// Gabarit générique de page produit, entièrement piloté par src/data/products.mjs.
import { html } from "../lib/html.mjs";
import { t, ui } from "../lib/i18n.mjs";
import { site } from "../data/site.mjs";
import { products } from "../data/products.mjs";
import { href } from "../data/routes.mjs";
import { icon } from "../components/icons.mjs";
import { breadcrumb, breadcrumbLd } from "../components/layout.mjs";
import { productVisual } from "../components/marks.mjs";
import { deviceMockup } from "../components/device.mjs";
import { sectionHead, statusBadge, featureGrid, notice, productCard, extLink, mailto } from "../components/blocks.mjs";

const L = {
  audience: { fr: "Pour qui ?", en: "Who is it for?" },
  availability: { fr: "Disponibilité", en: "Availability" },
  availabilityTitle: { fr: "Où utiliser LeBanc aujourd'hui", en: "Where to use LeBanc today" },
  resources: { fr: "Ressources", en: "Resources" },
  publisher: { fr: "Édité par Appsgard", en: "Published by Appsgard" },
  others: { fr: "Découvrir aussi", en: "Discover also" },
  contactUs: { fr: "Nous écrire", en: "Write to us" },
  status: { fr: "Statut", en: "Status" },
};

function hero(p, lang) {
  const crumbs = [
    { label: t(ui.products, lang), href: href("products", lang) },
    { label: p.name, href: p.routes[lang] },
  ];
  const visual = p.id === "lebanc" ? html`<div class="product-hero__visual spotlight-device">${deviceMockup(lang)}</div>` : html`<div class="product-hero__visual">${productVisual(p)}</div>`;
  const actions = [];
  if (p.site) {
    actions.push(extLink(p.site.url, html`${t(ui.visitSite, lang)} ${p.site.label} ${icon("external")}`, lang, { className: "btn btn--product" }));
  }
  if (p.cta) {
    actions.push(html`<a class="btn ${p.site ? "btn--product-ghost" : "btn--product"}" href="${mailto(site.emails.contact, t(p.cta.subject, lang))}">${icon("mail")} ${t(L.contactUs, lang)}</a>`);
  }
  return {
    crumbs,
    markup: html`<header class="product-hero${p.light ? " on-light" : ""}" data-theme="${p.theme}">
      <div class="wrap">
        ${breadcrumb(lang, crumbs)}
        <div class="product-hero__grid">
          <div>
            <p>${statusBadge(p.status, lang)}</p>
            <h1>${p.name}</h1>
            <p class="product-hero__tagline">${t(p.tagline, lang)}</p>
            <p class="lead">${t(p.intro, lang)}</p>
            ${actions.length ? html`<div class="btn-row">${actions}</div>` : ""}
          </div>
          ${visual}
        </div>
      </div>
    </header>`,
  };
}

export function page(p, lang) {
  const { crumbs, markup } = hero(p, lang);
  const others = products.filter((o) => o.id !== p.id);

  const content = html`
    ${markup}

    ${p.notice
      ? html`<section class="section section--tight">
          <div class="wrap wrap--narrow">${notice(html`<p><strong>${t(L.status, lang)} : ${t(p.status.label, lang)}.</strong> ${t(p.notice, lang)}</p>`)}</div>
        </section>`
      : ""}

    ${p.audiences
      ? html`<section class="section" data-theme="${p.theme}" aria-labelledby="audience-title">
          <div class="wrap">
            ${sectionHead({ eyebrow: t(L.audience, lang), title: t(p.audiencesTitle, lang), id: "audience-title" })}
            ${featureGrid(p.audiences, lang, { columns: 4 })}
          </div>
        </section>`
      : ""}

    <section class="section" data-theme="${p.theme}" aria-labelledby="features-title">
      <div class="wrap">
        ${sectionHead({ title: t(p.featuresTitle, lang), text: p.featuresNote ? t(p.featuresNote, lang) : null, id: "features-title" })}
        ${featureGrid(p.features, lang, { columns: p.features.length === 4 ? 2 : 3 })}
      </div>
    </section>

    ${p.availability
      ? html`<section class="section" data-theme="${p.theme}" aria-labelledby="availability-title">
          <div class="wrap">
            ${sectionHead({ eyebrow: t(L.availability, lang), title: t(L.availabilityTitle, lang), id: "availability-title" })}
            <div class="grid grid--2">
              ${p.availability.map(
                (a) => html`<div class="card reveal">
                  <p>${statusBadge({ kind: a.kind, label: { fr: a.kind === "beta" ? "Bêta" : "En préparation", en: a.kind === "beta" ? "Beta" : "In preparation" } }, lang)}</p>
                  <h3>${t(a.title, lang)}</h3>
                  <p>${t(a.text, lang)}</p>
                </div>`
              )}
            </div>
          </div>
        </section>`
      : ""}

    ${p.links
      ? html`<section class="section" aria-labelledby="resources-title">
          <div class="wrap">
            ${sectionHead({ eyebrow: t(L.publisher, lang), title: t(L.resources, lang), id: "resources-title" })}
            <ul class="grid grid--4 checklist-links">
              ${p.links.map((l) => html`<li class="card">${extLink(l.url, html`${t(l.label, lang)} ${icon("external")}`, lang, { className: "link-arrow" })}</li>`)}
            </ul>
          </div>
        </section>`
      : ""}

    ${p.cta
      ? html`<section class="section">
          <div class="wrap">
            <div class="cta reveal">
              <h2>${t(p.cta.title, lang)}</h2>
              <p>${t(p.cta.text, lang)}</p>
              <div class="btn-row"><a class="btn btn--primary" href="${mailto(site.emails.contact, t(p.cta.subject, lang))}">${icon("mail")} ${site.emails.contact}</a></div>
            </div>
          </div>
        </section>`
      : ""}

    <section class="section" aria-labelledby="others-title">
      <div class="wrap">
        ${sectionHead({ title: t(L.others, lang), id: "others-title" })}
        <div class="grid grid--3">${others.map((o, i) => productCard(o, lang, { delay: (i % 3) + 1 }))}</div>
      </div>
    </section>
  `;

  const jsonld = [breadcrumbLd(lang, crumbs)];
  if (p.id === "lebanc") {
    jsonld.push({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "LeBanc",
      url: "https://lebanc.app",
      description: t(p.summary, lang),
      applicationCategory: "SportsApplication",
      operatingSystem: "Web",
      inLanguage: ["fr", "en"],
      publisher: { "@type": "Organization", name: site.name, url: site.url },
    });
  }

  return {
    key: p.id,
    section: "products",
    lang,
    route: p.routes[lang],
    alternates: p.routes,
    updated: p.updated,
    title: t(p.seo.title, lang),
    description: t(p.seo.description, lang),
    image: p.seo.image,
    imageAlt: p.seo.image ? `${p.name} — ${t(p.tagline, lang)}` : undefined,
    jsonld,
    content,
  };
}
