import { html } from "../lib/html.mjs";
import { t } from "../lib/i18n.mjs";
import { asset } from "../lib/assets.mjs";
import { site } from "../data/site.mjs";
import { products, productById } from "../data/products.mjs";
import { href, routes } from "../data/routes.mjs";
import { icon } from "../components/icons.mjs";
import { productMark, lebancLogo } from "../components/marks.mjs";
import { decor, sanctum, lebancDuo } from "../components/visuals.mjs";
import { sectionHead, productCard, statusBadge, cta, extLink } from "../components/blocks.mjs";

const c = {
  // Titre d'onglet : le slogan historique de la marque est conservé.
  title: {
    fr: "Appsgard — Tech from the realm of the gods",
    en: "Appsgard — Tech from the realm of the gods",
  },
  description: {
    fr: "Appsgard, éditeur français de logiciels : LeBanc pour les clubs sportifs, LeParvis pour les collectivités, SquadMaster pour Windows et Lorkan en R&D.",
    en: "Appsgard, a French software publisher: LeBanc for sports clubs, LeParvis for local authorities, SquadMaster for Windows and Lorkan in R&D.",
  },
  eyebrow: { fr: "Éditeur de logiciels", en: "Software publisher" },
  h1: {
    fr: html`Nous forgeons des logiciels <span class="text-gold">utiles et durables</span>.`,
    en: html`We forge software that is <span class="text-gold">useful and built to last</span>.`,
  },
  lead: {
    fr: "Appsgard conçoit, publie et entretient ses propres produits : une plateforme pour les clubs sportifs, un projet pour les collectivités, une application Windows et un laboratoire d'orchestration intelligente.",
    en: "Appsgard designs, releases and maintains its own products: a platform for sports clubs, a project for local authorities, a Windows app and an intelligent-orchestration lab.",
  },
  ctaPrimary: { fr: "Voir nos produits", en: "See our products" },
  ctaSecondary: { fr: "Notre démarche", en: "How we work" },
  railLabel: { fr: "Les produits Appsgard", en: "Appsgard products" },

  forgeEyebrow: { fr: "La forge", en: "The forge" },
  forgeTitle: { fr: "Forger l'avenir des applications", en: "Forging the future of apps" },
  forgeText: {
    fr: "« Forging the future of apps » : notre devise depuis les débuts d'Appsgard. Un éditeur ne livre pas un projet puis s'en va : il garde la main sur ses produits, les fait évoluer avec leurs utilisateurs et répond de leur qualité.",
    en: "Our motto since Appsgard began. A publisher doesn't hand over a project and walk away: it owns its products, evolves them with their users and answers for their quality.",
  },
  pillars: [
    {
      icon: "hammer",
      title: { fr: "Nos propres produits", en: "Our own products" },
      text: { fr: "Pas de sous-traitance : chaque logiciel est conçu, publié et maintenu par Appsgard.", en: "No contract work: every product is designed, released and maintained by Appsgard." },
    },
    {
      icon: "shield",
      title: { fr: "Données respectées", en: "Data respected" },
      text: { fr: "Collecte limitée au nécessaire, pas de publicité ciblée, pas de revente.", en: "Only the data that is needed, no targeted advertising, no reselling." },
    },
    {
      icon: "accessibility",
      title: { fr: "Accessibles à tous", en: "Accessible to everyone" },
      text: { fr: "Interfaces lisibles et utilisables au clavier, sur mobile comme sur ordinateur.", en: "Readable interfaces that work with a keyboard, on mobile and desktop alike." },
    },
  ],

  catalogEyebrow: { fr: "Catalogue", en: "Catalogue" },
  catalogTitle: { fr: "Quatre produits, chacun avec sa mission", en: "Four products, each with its own mission" },
  catalogText: {
    fr: "Chaque produit garde son nom et son identité. Le statut indiqué est celui du jour : rien n'est présenté comme disponible avant de l'être.",
    en: "Each product keeps its own name and identity. The status shown is today's: nothing is presented as available before it is.",
  },
  featuredKicker: { fr: "Produit phare · Sport amateur", en: "Flagship · Grassroots sport" },
  featuredTitle: {
    fr: "Le club entier sur un même banc : dirigeants, entraîneurs, joueurs, parents… et le public.",
    en: "The whole club on one bench: officials, coaches, players, parents… and the public.",
  },
  featuredPoints: [
    { fr: "Calendrier des matchs et entraînements, disponibilités", en: "Match and training schedule, availability" },
    { fr: "Gestion du club : membres, équipes, rôles", en: "Club management: members, teams, roles" },
    { fr: "Messagerie, covoiturage et notifications", en: "Messaging, carpooling and notifications" },
  ],
  featuredMore: { fr: "Découvrir LeBanc", en: "Discover LeBanc" },
  featuredCaption: {
    fr: "Captures réelles du site public lebanc.app.",
    en: "Real screenshots of the public lebanc.app website.",
  },

  methodEyebrow: { fr: "Méthode", en: "Method" },
  methodTitle: { fr: "De l'idée au produit entretenu", en: "From idea to well-kept product" },
  method: [
    {
      title: { fr: "Comprendre", en: "Understand" },
      text: { fr: "Partir du terrain : les clubs, les mairies, les joueurs, et ce qui leur fait perdre du temps.", en: "Start in the field: clubs, town halls, players, and what wastes their time." },
    },
    {
      title: { fr: "Forger", en: "Forge" },
      text: { fr: "Construire le strict nécessaire, proprement, avec des technologies éprouvées.", en: "Build only what is needed, cleanly, with proven technology." },
    },
    {
      title: { fr: "Éprouver", en: "Prove" },
      text: { fr: "Ouvrir des bêtas, écouter, corriger. Annoncer une fonctionnalité seulement quand elle est livrée.", en: "Run betas, listen, fix. Announce a feature only once it has shipped." },
    },
    {
      title: { fr: "Entretenir", en: "Maintain" },
      text: { fr: "Mises à jour, sécurité, assistance : un produit publié reste sous notre responsabilité.", en: "Updates, security, support: a released product remains our responsibility." },
    },
  ],

  ctaEyebrow: { fr: "Échanger", en: "Get in touch" },
  ctaTitle: { fr: "Un club, une collectivité, une question ?", en: "A club, a local authority, a question?" },
  ctaText: {
    fr: "Écrivez-nous : vous serez lu et recevrez une réponse personnelle, pas un message automatique.",
    en: "Write to us: a real person will read your message and reply personally.",
  },
  ctaContact: { fr: "Nous écrire", en: "Write to us" },
  ctaSupport: { fr: "Assistance produits", en: "Product support" },
};

const RUNES = ["I", "II", "III", "IV"];

export function page(lang) {
  const lebanc = productById.lebanc;
  const others = products.filter((p) => !p.featured);

  const content = html`
    <section class="hero">
      ${decor({ circuits: ["a", "b"], draw: true })}
      <div class="wrap">
        <div class="hero__grid">
          <div>
            <p class="eyebrow reveal">${t(c.eyebrow, lang)}</p>
            <h1 class="display">${t(c.h1, lang)}</h1>
            <p class="lead">${t(c.lead, lang)}</p>
            <div class="btn-row reveal reveal--d3">
              <a class="btn btn--primary btn--lg" href="${href("products", lang)}">${t(c.ctaPrimary, lang)} ${icon("arrow")}</a>
              <a class="btn btn--secondary btn--lg" href="${href("about", lang)}">${t(c.ctaSecondary, lang)}</a>
            </div>
          </div>
          ${sanctum(lang)}
        </div>
        <nav aria-label="${t(c.railLabel, lang)}">
          <ul class="product-rail">
            ${products.map(
              (p, i) => html`<li class="reveal reveal--d${i + 1}" data-theme="${p.theme}">
                <a class="rail-item" href="${p.routes[lang]}">
                  ${productMark(p, 40)}
                  <span class="rail-item__text"><span class="rail-item__name">${p.name}</span><span class="rail-item__meta">${t(p.category, lang)}</span></span>
                  ${icon("arrow", { className: "rail-item__arrow" })}
                </a>
              </li>`
            )}
          </ul>
        </nav>
      </div>
    </section>

    <section class="section section--band" aria-labelledby="forge-title">
      <div class="wrap split split--even">
        <figure class="forge-figure reveal">
          <picture>
            <source type="image/webp" srcset="${asset("img/banner-768.webp")} 768w, ${asset("img/banner-1536.webp")} 1536w" sizes="(min-width: 1000px) 620px, 92vw" />
            <img src="${asset("img/banner-768.webp")}" width="768" height="512" alt="${t({ fr: "Bannière historique Appsgard : « Forging the future of apps », une forge numérique dorée", en: "Historic Appsgard banner: “Forging the future of apps”, a golden digital forge" }, lang)}" loading="lazy" decoding="async" />
          </picture>
        </figure>
        <div class="reveal reveal--d1">
          <p class="eyebrow">${t(c.forgeEyebrow, lang)}</p>
          <h2 id="forge-title">${t(c.forgeTitle, lang)}</h2>
          <p class="lead">${t(c.forgeText, lang)}</p>
          <ul class="pillars">
            ${c.pillars.map(
              (pl) => html`<li><span class="icon-tile">${icon(pl.icon)}</span><span><strong>${t(pl.title, lang)}</strong> ${t(pl.text, lang)}</span></li>`
            )}
          </ul>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="catalog-title">
      <div class="wrap">
        ${sectionHead({ eyebrow: t(c.catalogEyebrow, lang), title: t(c.catalogTitle, lang), text: t(c.catalogText, lang), layout: "split", id: "catalog-title" })}
        <div class="catalog">
          <article class="card card--accent feature-product reveal" data-theme="lebanc" aria-labelledby="lebanc-title">
            <div class="feature-product__body">
              <p class="card__kicker">${t(c.featuredKicker, lang)}</p>
              <div class="lebanc-wordmark">${lebancLogo({ width: 280, lang })}</div>
              <h3 id="lebanc-title">${t(c.featuredTitle, lang)}</h3>
              <p>${t(lebanc.summary, lang)}</p>
              <ul class="checklist">
                ${c.featuredPoints.map((pt) => html`<li>${t(pt, lang)}</li>`)}
              </ul>
              <p>${statusBadge(lebanc.status, lang)}</p>
              <div class="btn-row card__footer">
                <a class="btn btn--product" href="${href("lebanc", lang)}">${t(c.featuredMore, lang)} ${icon("arrow")}</a>
                ${extLink(lebanc.site.url, html`lebanc.app ${icon("external")}`, lang, { className: "btn btn--product-outline" })}
              </div>
            </div>
            <div class="feature-product__media">
              <figure class="stack">
                ${lebancDuo(lang)}
                <figcaption class="figure-caption figure-caption--bare">${t(c.featuredCaption, lang)}</figcaption>
              </figure>
            </div>
          </article>
          ${others.map((p, i) => productCard(p, lang, { delay: i + 1 }))}
        </div>
      </div>
    </section>

    <section class="section section--band" aria-labelledby="method-title">
      <div class="wrap">
        ${sectionHead({ eyebrow: t(c.methodEyebrow, lang), title: t(c.methodTitle, lang), id: "method-title" })}
        <ol class="method">
          ${c.method.map(
            (m, i) => html`<li class="reveal reveal--d${i + 1}">
              <span class="method__num" aria-hidden="true">${RUNES[i]}</span>
              <h3>${t(m.title, lang)}</h3>
              <p>${t(m.text, lang)}</p>
            </li>`
          )}
        </ol>
      </div>
    </section>

    ${cta({
      eyebrow: t(c.ctaEyebrow, lang),
      title: t(c.ctaTitle, lang),
      text: t(c.ctaText, lang),
      actions: html`<a class="btn btn--primary" href="${href("contact", lang)}">${icon("mail")} ${t(c.ctaContact, lang)}</a>
        <a class="btn btn--secondary" href="${href("support", lang)}">${t(c.ctaSupport, lang)}</a>`,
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
    image: lang === "en" ? "/og/appsgard-en.png" : "/og/appsgard.png",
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
