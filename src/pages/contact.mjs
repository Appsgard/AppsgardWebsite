import { html } from "../lib/html.mjs";
import { t, ui } from "../lib/i18n.mjs";
import { site } from "../data/site.mjs";
import { href, routes } from "../data/routes.mjs";
import { icon } from "../components/icons.mjs";
import { breadcrumbLd } from "../components/layout.mjs";
import { pageHero, sectionHead, callout, mailto } from "../components/blocks.mjs";

const c = {
  title: { fr: "Contact — Appsgard", en: "Contact — Appsgard" },
  description: {
    fr: "Contactez Appsgard : demandes générales, partenariats, assistance sur nos produits ou questions relatives à vos données personnelles.",
    en: "Contact Appsgard: general enquiries, partnerships, product support or questions about your personal data.",
  },
  eyebrow: { fr: "Nous écrire", en: "Get in touch" },
  h1: { fr: "Contact", en: "Contact" },
  lead: {
    fr: "Trois adresses, trois sujets. Choisir la bonne permet à votre message d'arriver directement à la bonne personne.",
    en: "Three addresses, three topics. Picking the right one sends your message straight to the right person.",
  },
  cards: [
    {
      key: "contact",
      icon: "mail",
      title: { fr: "Contact général", en: "General enquiries" },
      text: {
        fr: "Questions sur Appsgard, partenariats, clubs, collectivités, presse.",
        en: "Questions about Appsgard, partnerships, clubs, local authorities, press.",
      },
      subject: { fr: "Demande de contact", en: "Contact request" },
    },
    {
      key: "support",
      icon: "lifebuoy",
      title: { fr: "Assistance produits", en: "Product support" },
      text: {
        fr: "Une difficulté avec LeBanc, SquadMaster ou un autre produit Appsgard.",
        en: "An issue with LeBanc, SquadMaster or another Appsgard product.",
      },
      subject: { fr: "Demande d'assistance", en: "Support request" },
    },
    {
      key: "privacy",
      icon: "lock",
      title: { fr: "Données personnelles", en: "Personal data" },
      text: {
        fr: "Exercice de vos droits (accès, rectification, suppression…) et questions RGPD.",
        en: "Exercising your rights (access, rectification, erasure…) and GDPR questions.",
      },
      subject: { fr: "Données personnelles", en: "Personal data" },
    },
  ],
  tipsTitle: { fr: "Pour une réponse plus rapide", en: "For a faster reply" },
  tips: [
    { fr: "précisez le produit concerné et, le cas échéant, sa version ;", en: "mention the product concerned and, where relevant, its version;" },
    { fr: "décrivez les étapes qui mènent au problème ;", en: "describe the steps that lead to the problem;" },
    { fr: "n'envoyez jamais de mot de passe ni de donnée bancaire par e-mail.", en: "never send passwords or payment details by email." },
  ],
};

export function page(lang) {
  const crumbs = [{ label: t(ui.contact, lang), href: href("contact", lang) }];
  const content = html`
    ${pageHero({ lang, eyebrow: t(c.eyebrow, lang), title: t(c.h1, lang), lead: t(c.lead, lang), crumbs })}
    <section class="section" aria-label="${t({ fr: "Adresses de contact", en: "Contact addresses" }, lang)}">
      <div class="wrap">
        <div class="grid grid--3">
          ${c.cards.map(
            (card, i) => html`<div class="card card--feature card--interactive reveal reveal--d${i + 1}">
              <div class="icon-tile icon-tile--lg">${icon(card.icon)}</div>
              <h2 class="h3">${t(card.title, lang)}</h2>
              <p>${t(card.text, lang)}</p>
              <p class="card__footer"><a class="card__link link-arrow" href="${mailto(site.emails[card.key], t(card.subject, lang))}">${site.emails[card.key]} ${icon("arrow")}</a></p>
            </div>`
          )}
        </div>
      </div>
    </section>
    <section class="section section--band" aria-labelledby="tips-title">
      <div class="wrap split split--even">
        ${sectionHead({ eyebrow: t({ fr: "Conseils", en: "Tips" }, lang), title: t(c.tipsTitle, lang), text: t({ fr: "Nous répondons en français et en anglais.", en: "We reply in French and English." }, lang), id: "tips-title" })}
        <div class="reveal reveal--d1">
          <ul class="checklist">${c.tips.map((tip) => html`<li>${t(tip, lang)}</li>`)}</ul>
          ${callout(html`<p>${t({ fr: "Pour une question d'utilisation, consultez d'abord la page", en: "For usage questions, first check the" }, lang)} <a href="${href("support", lang)}">${t(ui.support, lang)}</a>.</p>`, { iconName: "lifebuoy" })}
        </div>
      </div>
    </section>
  `;
  return {
    key: "contact",
    lang,
    route: routes.contact[lang],
    alternates: routes.contact,
    updated: "2026-12-07",
    title: t(c.title, lang),
    description: t(c.description, lang),
    jsonld: [
      breadcrumbLd(lang, crumbs),
      {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: t(c.title, lang),
        url: site.url + routes.contact[lang],
        about: { "@id": `${site.url}/#organization` },
      },
    ],
    content,
  };
}
