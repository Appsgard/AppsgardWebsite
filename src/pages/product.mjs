// Gabarit générique de page produit, entièrement piloté par src/data/products.mjs.
import { html } from "../lib/html.mjs";
import { t, ui } from "../lib/i18n.mjs";
import { site } from "../data/site.mjs";
import { products } from "../data/products.mjs";
import { href } from "../data/routes.mjs";
import { icon } from "../components/icons.mjs";
import { breadcrumb, breadcrumbLd } from "../components/layout.mjs";
import { productMark, lorkanSvg, leparvisLogo } from "../components/marks.mjs";
import { brain } from "../data/lorkan-brain.mjs";
import { decor, lebancDuo, lebancFeaturesShot, lorkanBrain } from "../components/visuals.mjs";
import { sectionHead, statusBadge, badge, featureGrid, callout, productCard, extLink, mailto, cta } from "../components/blocks.mjs";

const L = {
  audience: { fr: "Pour qui ?", en: "Who is it for?" },
  availability: { fr: "Disponibilité", en: "Availability" },
  availabilityTitle: { fr: "Où utiliser LeBanc aujourd'hui", en: "Where to use LeBanc today" },
  resources: { fr: "Ressources", en: "Resources" },
  others: { fr: "Découvrir aussi", en: "Discover also" },
  contactUs: { fr: "Nous écrire", en: "Write to us" },
  status: { fr: "Statut", en: "Status" },
  features: { fr: "Fonctionnalités", en: "Features" },
  goals: { fr: "Objectifs", en: "Goals" },
  catalog: { fr: "Catalogue", en: "Catalogue" },
  beta: { fr: "Bêta", en: "Beta" },
  preparing: { fr: "En préparation", en: "In preparation" },
  realShots: { fr: "Captures réelles du site public lebanc.app.", en: "Real screenshots of the public lebanc.app website." },

};

function visual(p, lang) {
  switch (p.id) {
    case "lebanc":
      return html`<figure class="stack">
        ${lebancDuo(lang, { eager: true })}
        <figcaption class="figure-caption figure-caption--bare">${t(L.realShots, lang)}</figcaption>
      </figure>`;
    case "leparvis":
      return html`<div class="logo-plate logo-plate--hero">${leparvisLogo({ width: 480, eager: true, lang, sizes: "(min-width: 1000px) 480px, 80vw" })}</div>`;
    case "lorkan":
      return html`<div class="arch arch--art arch--logo arch--hero">${lorkanSvg(240, "art art--logo")}</div>`;
    default:
      return "";
  }
}

function hero(p, lang) {
  const crumbs = [
    { label: t(ui.products, lang), href: href("products", lang) },
    { label: p.name, href: p.routes[lang] },
  ];
  const actions = [];
  if (p.site) {
    actions.push(extLink(p.site.url, html`${t(ui.visitSite, lang)} ${p.site.label} ${icon("external")}`, lang, { className: "btn btn--product btn--lg" }));
  }
  if (p.cta) {
    actions.push(html`<a class="btn ${p.site ? "btn--product-outline" : "btn--product"} btn--lg" href="${mailto(site.emails.contact, t(p.cta.subject, lang))}">${icon("mail")} ${t(L.contactUs, lang)}</a>`);
  }
  const balanced = p.id !== "lebanc";
  return {
    crumbs,
    markup: html`<header class="product-hero" data-theme="${p.theme}">
      ${decor({ circuits: ["a"] })}
      <div class="wrap">
        ${breadcrumb(lang, crumbs)}
        <div class="product-hero__grid${balanced ? " product-hero__grid--balanced" : ""}">
          <div>
            <div class="mark-row">${productMark(p, 64)}${statusBadge(p.status, lang)}</div>
            <h1 class="display">${p.name}</h1>
            <p class="product-hero__tagline">${t(p.tagline, lang)}</p>
            <p class="lead">${t(p.intro, lang)}</p>
            ${actions.length ? html`<div class="btn-row">${actions}</div>` : ""}
          </div>
          <div class="product-hero__visual reveal reveal--d1">${visual(p, lang)}</div>
        </div>
      </div>
    </header>`,
  };
}

export function page(p, lang) {
  const { crumbs, markup } = hero(p, lang);
  const others = products.filter((o) => o.id !== p.id);
  const featureCols = p.features.length === 4 ? 4 : 3;

  const content = html`
    ${markup}

    <div data-theme="${p.theme}">
      ${p.notice
        ? html`<section class="section section--tight">
            <div class="wrap">${callout(html`<p><strong>${t(L.status, lang)}${lang === "fr" ? " :" : ":"} ${t(p.status.label, lang)}.</strong> ${t(p.notice, lang)}</p>`, { variant: p.status.kind === "research" ? "legal" : "info" })}</div>
          </section>`
        : ""}

      ${p.audiences
        ? html`<section class="section" aria-labelledby="audience-title">
            <div class="wrap">
              ${sectionHead({ eyebrow: t(L.audience, lang), title: t(p.audiencesTitle, lang), id: "audience-title" })}
              ${featureGrid(p.audiences, lang, { columns: p.audiences.length, variant: "quiet" })}
            </div>
          </section>`
        : ""}

      <section class="section${p.audiences ? " section--band" : ""}" aria-labelledby="features-title">
        <div class="wrap">
          ${sectionHead({
            eyebrow: t(p.id === "lebanc" ? L.features : L.goals, lang),
            title: t(p.featuresTitle, lang),
            text: p.featuresNote ? t(p.featuresNote, lang) : null,
            layout: "split",
            id: "features-title",
          })}
          ${p.id === "lebanc"
            ? html`<div class="split split--even showcase">
                ${featureGrid(p.features, lang, { columns: 2, variant: "quiet" })}
                <figure class="reveal reveal--d1">
                  ${lebancFeaturesShot(lang)}
                  <figcaption class="figure-caption figure-caption--bare">${t(L.realShots, lang)}</figcaption>
                </figure>
              </div>`
            : featureGrid(p.features, lang, { columns: featureCols })}
        </div>
      </section>

      ${p.id === "lorkan"
        ? html`<section class="section" aria-labelledby="brain-title">
            <div class="wrap">
              ${sectionHead({
                eyebrow: t({ fr: "Sous le capot", en: "Under the hood" }, lang),
                title: t({ fr: "Le cerveau de Lorkan", en: "Lorkan's brain" }, lang),
                text: t({ fr: "Chaque fonction est confiée à un composant au nom tiré de la mythologie nordique. Odin planifie, les autres exécutent, contrôlent et se souviennent.", en: "Each function is handled by a component named after Norse mythology. Odin plans; the others execute, check and remember." }, lang),
                layout: "split",
                id: "brain-title",
              })}
              <div class="brain-figure">
                <div class="brain-plate reveal">${lorkanBrain(lang, { id: "lb-page" })}</div>
                <ul class="brain-legend reveal reveal--d1" role="list">
                  ${brain.map((n) => html`<li><strong>${n.name}</strong><span>${t(n.role, lang)}</span></li>`)}
                </ul>
              </div>
            </div>
          </section>`
        : ""}

      ${p.availability
        ? html`<section class="section" aria-labelledby="availability-title">
            <div class="wrap">
              ${sectionHead({ eyebrow: t(L.availability, lang), title: t(L.availabilityTitle, lang), id: "availability-title" })}
              <div class="grid grid--2">
                ${p.availability.map(
                  (a, i) => html`<div class="card reveal reveal--d${i + 1}">
                    <div class="card__top">${badge(a.kind, t(a.kind === "beta" ? L.beta : L.preparing, lang))}</div>
                    <h3>${t(a.title, lang)}</h3>
                    <p>${t(a.text, lang)}</p>
                  </div>`
                )}
              </div>
              ${p.links
                ? html`<div class="resources reveal">
                    <h3 class="h4" id="resources-title">${t(L.resources, lang)} ${p.name}</h3>
                    <ul class="link-list">
                      ${p.links.map((l) => html`<li>${extLink(l.url, html`${icon("external")} ${t(l.label, lang)}`, lang)}</li>`)}
                    </ul>
                  </div>`
                : ""}
            </div>
          </section>`
        : ""}
    </div>

    ${p.cta
      ? cta({
          eyebrow: p.name,
          title: t(p.cta.title, lang),
          text: t(p.cta.text, lang),
          actions: html`<a class="btn btn--primary" href="${mailto(site.emails.contact, t(p.cta.subject, lang))}">${icon("mail")} ${site.emails.contact}</a>`,
        })
      : ""}

    <section class="section${p.cta ? "" : " section--band"}" aria-labelledby="others-title">
      <div class="wrap">
        ${sectionHead({ eyebrow: t(L.catalog, lang), title: t(L.others, lang), id: "others-title" })}
        <div class="grid grid--3">${others.map((o, i) => productCard(o, lang, { delay: i + 1 }))}</div>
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
    image: t(p.seo.image, lang),
    imageAlt: p.seo.image ? `${p.name} — ${t(p.tagline, lang)}` : undefined,
    jsonld,
    content,
  };
}
