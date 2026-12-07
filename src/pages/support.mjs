import { html } from "../lib/html.mjs";
import { t, ui } from "../lib/i18n.mjs";
import { site } from "../data/site.mjs";
import { productById } from "../data/products.mjs";
import { href, routes } from "../data/routes.mjs";
import { icon } from "../components/icons.mjs";
import { breadcrumbLd } from "../components/layout.mjs";
import { pageHero, sectionHead, productMarkCard, extLink, mailto, callout } from "../components/blocks.mjs";

const c = {
  title: { fr: "Assistance — aide sur les produits Appsgard", en: "Support — help with Appsgard products" },
  description: {
    fr: "Assistance Appsgard : centre d'aide LeBanc, support SquadMaster, suppression de compte, signalement de vulnérabilité et contact du support.",
    en: "Appsgard support: LeBanc help centre, SquadMaster support, account deletion, vulnerability reporting and support contact.",
  },
  eyebrow: { fr: "Aide", en: "Help" },
  h1: { fr: "Assistance", en: "Support" },
  lead: {
    fr: "Chaque produit a ses propres canaux d'aide. Si votre question reste sans réponse, l'assistance Appsgard est joignable par e-mail.",
    en: "Each product has its own help channels. If your question remains unanswered, Appsgard support is available by email.",
  },
  byProduct: { fr: "Aide par produit", en: "Help by product" },
  faqTitle: { fr: "Questions fréquentes", en: "Frequently asked questions" },
  faq: [
    {
      id: "applications-mobiles",
      q: { fr: "Les applications LeBanc sont-elles disponibles sur l'App Store et Google Play ?", en: "Are the LeBanc apps available on the App Store and Google Play?" },
      a: {
        fr: "Pas encore. Les applications iOS et Android de LeBanc sont en préparation ; leur publication sera annoncée sur ce site et sur lebanc.app. En attendant, la version web est accessible en bêta sur lebanc.app.",
        en: "Not yet. The LeBanc iOS and Android apps are in preparation; their release will be announced on this website and on lebanc.app. In the meantime, the web app is available as a beta at lebanc.app.",
      },
    },
    {
      id: "suppression-compte",
      q: { fr: "Comment supprimer mon compte et mes données ?", en: "How do I delete my account and my data?" },
      a: {
        fr: html`<p>Pour LeBanc, la suppression de votre compte doit pouvoir se faire directement depuis l'application, et une page web dédiée, publiée par LeBanc, doit permettre de la demander sans réinstaller l'application. Ces parcours sont en cours de mise en place avant la publication sur les stores ; les modalités définitives, y compris les données conservées et leurs durées, figureront dans la <a href="https://lebanc.app/privacy" target="_blank" rel="noopener noreferrer">politique de confidentialité de LeBanc<span class="visually-hidden"> (nouvel onglet)</span></a>.</p>
<p>Dès aujourd'hui, et pour tout autre produit, vous pouvez demander la suppression de votre compte et de vos données en écrivant à <a href="${mailto(site.emails.privacy, "Suppression de compte")}">${site.emails.privacy}</a> depuis l'adresse associée à votre compte, en précisant le produit concerné. Cette adresse permet d'exercer vos droits ; elle ne remplace pas la suppression intégrée à l'application.</p>`,
        en: html`<p>For LeBanc, you should be able to delete your account directly from the app, and a dedicated web page, published by LeBanc, should let you request deletion without reinstalling the app. These journeys are being put in place before the store release; the final terms, including which data is kept and for how long, will be set out in <a href="https://lebanc.app/privacy" target="_blank" rel="noopener noreferrer">LeBanc's privacy policy<span class="visually-hidden"> (opens in a new tab)</span></a>.</p>
<p>Today, and for any other product, you can request the deletion of your account and data by writing to <a href="${mailto(site.emails.privacy, "Account deletion")}">${site.emails.privacy}</a> from the address linked to your account, stating the product concerned. This address lets you exercise your rights; it does not replace in-app deletion.</p>`,
      },
    },
    {
      id: "donnees",
      q: { fr: "Comment exercer mes droits sur mes données personnelles ?", en: "How can I exercise my personal data rights?" },
      a: {
        fr: html`Vous pouvez demander l'accès, la rectification, l'effacement ou la portabilité de vos données en écrivant à <a href="mailto:${site.emails.privacy}">${site.emails.privacy}</a>. Consultez aussi notre <a href="${routes.privacy.fr}">politique de confidentialité</a>.`,
        en: html`You can request access to, rectification, erasure or portability of your data by writing to <a href="mailto:${site.emails.privacy}">${site.emails.privacy}</a>. See also our <a href="${routes.privacy.en}">privacy policy</a>.`,
      },
    },
    {
      id: "securite",
      q: { fr: "J'ai découvert une faille de sécurité. Que faire ?", en: "I found a security vulnerability. What should I do?" },
      a: {
        fr: html`Merci de nous la signaler en privé à <a href="${mailto(site.emails.support, "Signalement de sécurité")}">${site.emails.support}</a>, avec une description et les étapes de reproduction, sans la divulguer publiquement avant correction. Notre fichier <a href="/.well-known/security.txt">security.txt</a> rappelle ces informations.`,
        en: html`Please report it privately to <a href="${mailto(site.emails.support, "Security report")}">${site.emails.support}</a>, with a description and reproduction steps, without disclosing it publicly before it is fixed. Our <a href="/.well-known/security.txt">security.txt</a> file contains this information.`,
      },
    },
  ],
};

function productSupport(lang) {
  const lebanc = productById.lebanc;
  const sm = productById.squadmaster;
  return [
    {
      p: lebanc,
      text: {
        fr: "Guides d'utilisation et réponses aux questions courantes dans le centre d'aide LeBanc.",
        en: "User guides and answers to common questions in the LeBanc help centre.",
      },
      links: [
        extLink("https://lebanc.app/help", html`${t({ fr: "Centre d'aide LeBanc", en: "LeBanc help centre" }, lang)} ${icon("external")}`, lang),
        html`<a href="${mailto(site.emails.support, "LeBanc — assistance")}">${site.emails.support}</a>`,
      ],
    },
    {
      p: sm,
      text: {
        fr: "Signalement de bugs sur GitHub, entraide sur Discord. Joignez le paquet support généré par l'application.",
        en: "Bug reports on GitHub, community help on Discord. Attach the support bundle generated by the app.",
      },
      links: [
        extLink("https://github.com/Leidvor/SquadMaster/issues", html`GitHub Issues ${icon("external")}`, lang),
        extLink("https://discord.gg/9C4y6Tyuex", html`Discord ${icon("external")}`, lang),
        html`<a href="${sm.routes[lang]}">${t({ fr: "Documentation SquadMaster", en: "SquadMaster documentation" }, lang)}</a>`,
      ],
    },
    {
      p: productById.leparvis,
      text: {
        fr: "LeParvis n'est pas encore disponible. Pour toute question, contactez-nous.",
        en: "LeParvis is not available yet. For any question, contact us.",
      },
      links: [html`<a href="${mailto(site.emails.contact, "LeParvis")}">${site.emails.contact}</a>`],
    },
    {
      p: productById.lorkan,
      text: {
        fr: "Lorkan est un projet interne de R&D, non commercialisé : il ne fait l'objet d'aucune assistance publique.",
        en: "Lorkan is an internal R&D project, not commercialised, and is not publicly supported.",
      },
      links: [],
    },
  ];
}

export function page(lang) {
  const crumbs = [{ label: t(ui.support, lang), href: href("support", lang) }];
  const content = html`
    ${pageHero({ lang, eyebrow: t(c.eyebrow, lang), title: t(c.h1, lang), lead: t(c.lead, lang), crumbs })}

    <section class="section" aria-labelledby="by-product">
      <div class="wrap">
        ${sectionHead({ eyebrow: t({ fr: "Produits", en: "Products" }, lang), title: t(c.byProduct, lang), id: "by-product" })}
        <div class="grid grid--2">
          ${productSupport(lang).map((s, i) => productMarkCard(s, lang, i))}
        </div>
      </div>
    </section>

    <section class="section section--band" aria-labelledby="faq-title">
      <div class="wrap split">
        <div>
          ${sectionHead({ eyebrow: t({ fr: "Questions", en: "Questions" }, lang), title: t(c.faqTitle, lang), id: "faq-title" })}
          <div class="reveal" aria-labelledby="general-support" role="region">
            <h3 class="h4" id="general-support">${t({ fr: "Contacter l'assistance", en: "Contact support" }, lang)}</h3>
            ${callout(
              html`<p>${t({ fr: "Écrivez-nous à", en: "Email us at" }, lang)} <a href="${mailto(site.emails.support, t({ fr: "Demande d'assistance", en: "Support request" }, lang))}"><strong>${site.emails.support}</strong></a>${t({ fr: " en précisant le produit, votre appareil et les étapes qui mènent au problème. Nous répondons en français et en anglais.", en: ", stating the product, your device and the steps leading to the problem. We reply in French and English." }, lang)}</p>`,
              { iconName: "lifebuoy" }
            )}
          </div>
        </div>
        <div class="faq reveal reveal--d1">
          ${c.faq.map((f) => html`<details class="faq__item" id="${f.id}"><summary>${t(f.q, lang)}</summary>${String(t(f.a, lang)).startsWith("<p>") ? t(f.a, lang) : html`<p>${t(f.a, lang)}</p>`}</details>`)}
        </div>
      </div>
    </section>
  `;
  return {
    key: "support",
    lang,
    route: routes.support[lang],
    alternates: routes.support,
    updated: "2026-12-07",
    title: t(c.title, lang),
    description: t(c.description, lang),
    jsonld: [breadcrumbLd(lang, crumbs)],
    content,
  };
}
