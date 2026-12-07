import { html } from "../lib/html.mjs";
import { t } from "../lib/i18n.mjs";
import { asset } from "../lib/assets.mjs";
import { site } from "../data/site.mjs";
import { products, productById } from "../data/products.mjs";
import { href, routes } from "../data/routes.mjs";
import { icon } from "../components/icons.mjs";
import { lebancLogo } from "../components/marks.mjs";
import { deviceMockup } from "../components/device.mjs";
import { sectionHead, productCard, statusBadge, cta, extLink } from "../components/blocks.mjs";

const c = {
  title: {
    fr: "Appsgard — Éditeur de logiciels et de plateformes numériques",
    en: "Appsgard — Software and digital platform publisher",
  },
  description: {
    fr: "Appsgard conçoit et édite ses logiciels, applications et plateformes : LeBanc pour les clubs sportifs, LeParvis pour les collectivités, Lorkan et SquadMaster.",
    en: "Appsgard designs and publishes its own software, apps and platforms: LeBanc for sports clubs, LeParvis for local authorities, Lorkan and SquadMaster.",
  },
  eyebrow: { fr: "Éditeur de produits numériques", en: "Digital product publisher" },
  h1: {
    fr: html`Des produits numériques <em>utiles</em>, conçus pour durer.`,
    en: html`Useful digital products, <em>built to last</em>.`,
  },
  lead: {
    fr: "Appsgard conçoit, développe et maintient ses propres logiciels, applications et plateformes — pour les clubs sportifs, les collectivités et les communautés qui les utilisent au quotidien.",
    en: "Appsgard designs, builds and maintains its own software, applications and platforms — for the sports clubs, local authorities and communities who rely on them every day.",
  },
  ctaPrimary: { fr: "Découvrir LeBanc", en: "Discover LeBanc" },
  ctaSecondary: { fr: "Tous nos produits", en: "All our products" },
  meta: [
    { fr: "Éditeur indépendant", en: "Independent publisher" },
    { fr: "Conçu en France", en: "Designed in France" },
    { fr: "Respect de la vie privée", en: "Privacy first" },
  ],
  spotEyebrow: { fr: "Produit phare", en: "Flagship product" },
  spotTitle: {
    fr: "La plateforme des clubs sportifs, des entraîneurs, des joueurs et des parents.",
    en: "The platform for sports clubs, coaches, players and parents.",
  },
  spotPoints: [
    { fr: "Équipes, calendrier, matchs et entraînements au même endroit", en: "Teams, schedules, matches and training sessions in one place" },
    { fr: "Disponibilités, convocations et covoiturage simplifiés", en: "Simpler availability, call-ups and carpooling" },
    { fr: "Messagerie d'équipe et notifications utiles", en: "Team messaging and useful notifications" },
  ],
  spotMore: { fr: "En savoir plus sur LeBanc", en: "More about LeBanc" },
  productsEyebrow: { fr: "Nos produits", en: "Our products" },
  productsTitle: { fr: "Un éditeur, plusieurs produits, une même exigence", en: "One publisher, several products, the same standards" },
  productsText: {
    fr: "Chaque produit conserve sa propre identité et répond à un besoin précis. Tous partagent la même attention portée à la qualité, à la fiabilité et au respect des utilisateurs.",
    en: "Each product keeps its own identity and meets a specific need. All share the same care for quality, reliability and respect for their users.",
  },
  valuesEyebrow: { fr: "Notre approche", en: "Our approach" },
  valuesTitle: { fr: "Forgé avec soin, pensé pour le long terme", en: "Carefully forged, built for the long run" },
  values: [
    {
      title: { fr: "Utilité", en: "Usefulness" },
      text: { fr: "Partir d'usages réels et résoudre de vrais problèmes, sans complexité superflue.", en: "Start from real-world use and solve real problems, without needless complexity." },
    },
    {
      title: { fr: "Exigence", en: "Craft" },
      text: { fr: "Soigner chaque détail : performance, accessibilité, ergonomie et fiabilité.", en: "Care about every detail: performance, accessibility, usability and reliability." },
    },
    {
      title: { fr: "Confiance", en: "Trust" },
      text: { fr: "Protéger les données, limiter la collecte au nécessaire et rester transparents.", en: "Protect data, collect only what is necessary and stay transparent." },
    },
    {
      title: { fr: "Durabilité", en: "Longevity" },
      text: { fr: "Éditer nos propres produits et les maintenir dans la durée, avec sobriété.", en: "Publish our own products and maintain them over time, with restraint." },
    },
  ],
  ctaTitle: { fr: "Un projet, une question, un partenariat ?", en: "A project, a question, a partnership?" },
  ctaText: {
    fr: "Clubs, collectivités, partenaires ou utilisateurs : écrivez-nous, nous vous répondrons personnellement.",
    en: "Clubs, local authorities, partners or users: write to us and we will get back to you personally.",
  },
  ctaContact: { fr: "Nous contacter", en: "Contact us" },
  ctaSupport: { fr: "Obtenir de l'aide", en: "Get support" },
};

export function page(lang) {
  const lebanc = productById.lebanc;
  const others = products.filter((p) => !p.featured);

  const content = html`
    <section class="hero">
      <div class="wrap hero__grid">
        <div>
          <p class="eyebrow reveal">${t(c.eyebrow, lang)}</p>
          <h1 class="reveal reveal--d1">${t(c.h1, lang)}</h1>
          <p class="lead reveal reveal--d2">${t(c.lead, lang)}</p>
          <div class="btn-row reveal reveal--d3">
            <a class="btn btn--primary" href="${href("lebanc", lang)}">${t(c.ctaPrimary, lang)} ${icon("arrow")}</a>
            <a class="btn btn--ghost" href="${href("products", lang)}">${t(c.ctaSecondary, lang)}</a>
          </div>
          <ul class="hero__meta reveal reveal--d3">
            ${c.meta.map((m) => html`<li>${t(m, lang)}</li>`)}
          </ul>
        </div>
        <div class="emblem reveal reveal--d2">
          <picture>
            <source type="image/webp" srcset="${asset("img/emblem-256.webp")} 256w, ${asset("img/emblem-384.webp")} 384w, ${asset("img/emblem-512.webp")} 512w" sizes="224px" />
            <img src="${asset("img/emblem-256.png")}" width="224" height="224" alt="${t({ fr: "Emblème Appsgard", en: "Appsgard emblem" }, lang)}" fetchpriority="high" />
          </picture>
          <p class="emblem__caption" lang="en">${site.slogan}</p>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="spotlight-title">
      <div class="wrap">
        <div class="spotlight on-light reveal" data-theme="lebanc">
          <div>
            <p class="eyebrow">${t(c.spotEyebrow, lang)}</p>
            ${lebancLogo({ width: 320, className: "spotlight__logo" })}
            <h2 id="spotlight-title">${t(c.spotTitle, lang)}</h2>
            <p>${t(lebanc.summary, lang)}</p>
            <ul class="checklist">
              ${c.spotPoints.map((pt) => html`<li>${t(pt, lang)}</li>`)}
            </ul>
            <p>${statusBadge(lebanc.status, lang)}</p>
            <div class="btn-row">
              <a class="btn btn--product" href="${href("lebanc", lang)}">${t(c.spotMore, lang)}</a>
              ${extLink(lebanc.site.url, html`${t({ fr: "Visiter", en: "Visit" }, lang)} lebanc.app ${icon("external")}`, lang, { className: "btn btn--product-ghost" })}
            </div>
          </div>
          ${deviceMockup(lang)}
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="products-title">
      <div class="wrap">
        ${sectionHead({ eyebrow: t(c.productsEyebrow, lang), title: t(c.productsTitle, lang), text: t(c.productsText, lang), id: "products-title" })}
        <div class="grid grid--3">
          ${others.map((p, i) => productCard(p, lang, { delay: (i % 3) + 1 }))}
        </div>
      </div>
    </section>

    <section class="section section--band" aria-labelledby="values-title">
      <div class="wrap">
        ${sectionHead({ eyebrow: t(c.valuesEyebrow, lang), title: t(c.valuesTitle, lang), id: "values-title" })}
        <div class="values">
          ${c.values.map((v, i) => html`<div class="value reveal reveal--d${(i % 3) + 1}"><h3>${t(v.title, lang)}</h3><p>${t(v.text, lang)}</p></div>`)}
        </div>
      </div>
    </section>

    ${cta({
      title: t(c.ctaTitle, lang),
      text: t(c.ctaText, lang),
      actions: html`<a class="btn btn--primary" href="${href("contact", lang)}">${icon("mail")} ${t(c.ctaContact, lang)}</a>
        <a class="btn btn--ghost" href="${href("support", lang)}">${t(c.ctaSupport, lang)}</a>`,
    })}
  `;

  return {
    key: "home",
    lang,
    route: routes.home[lang],
    alternates: routes.home,
    updated: "2026-12-07",
    title: t(c.title, lang),
    description: t(c.description, lang),
    image: "/og/appsgard.png",
    imageAlt: "Appsgard — Tech from the realm of the gods",
    jsonld: [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        logo: `${site.url}/icon-512.png`,
        slogan: site.slogan,
        description: t(c.description, lang),
        email: site.emails.contact,
        contactPoint: [
          { "@type": "ContactPoint", contactType: "customer support", email: site.emails.support, availableLanguage: ["French", "English"] },
          { "@type": "ContactPoint", contactType: "privacy", email: site.emails.privacy, availableLanguage: ["French", "English"] },
        ],
        sameAs: ["https://github.com/Appsgard"],
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.name,
        url: site.url,
        inLanguage: ["fr", "en"],
        publisher: { "@id": `${site.url}/#organization` },
      },
    ],
    content,
  };
}
