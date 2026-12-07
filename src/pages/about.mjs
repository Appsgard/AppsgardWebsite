import { html } from "../lib/html.mjs";
import { t, ui } from "../lib/i18n.mjs";
import { site } from "../data/site.mjs";
import { href, routes } from "../data/routes.mjs";
import { icon } from "../components/icons.mjs";
import { breadcrumbLd } from "../components/layout.mjs";
import { pageHero, sectionHead, featureGrid, callout, cta } from "../components/blocks.mjs";
import { sanctum } from "../components/visuals.mjs";

const c = {
  title: { fr: "À propos d'Appsgard — éditeur de produits numériques", en: "About Appsgard — digital product publisher" },
  description: {
    fr: "Appsgard est un éditeur français indépendant de logiciels, d'applications et de plateformes numériques. Découvrez notre histoire, notre approche et nos engagements.",
    en: "Appsgard is an independent French publisher of software, applications and digital platforms. Discover our story, our approach and our commitments.",
  },
  eyebrow: { fr: "L'entreprise", en: "The company" },
  h1: { fr: "Un éditeur indépendant qui répond de ses produits", en: "An independent publisher that stands behind its products" },
  lead: {
    fr: "Pas de prestation à la demande : Appsgard construit ses propres logiciels, les publie sous son nom et les maintient aussi longtemps qu'ils sont utilisés.",
    en: "No contract work: Appsgard builds its own software, releases it under its own name and maintains it for as long as people use it.",
  },
  storyTitle: { fr: "Notre histoire", en: "Our story" },
  story: [
    {
      fr: "Appsgard est née d'une conviction : un bon logiciel se reconnaît à la confiance qu'il inspire, jour après jour. Le projet a commencé par des outils concrets, comme SquadMaster, une application Windows gratuite adoptée par une communauté de joueurs.",
      en: "Appsgard was born from a conviction: good software is recognised by the trust it earns, day after day. The project started with practical tools such as SquadMaster, a free Windows app adopted by a community of players.",
    },
    {
      fr: "Aujourd'hui, Appsgard se consacre à des produits plus ambitieux : LeBanc pour le sport amateur, LeParvis pour les collectivités et Lorkan, un projet interne de recherche et développement sur l'orchestration intelligente, non commercialisé à ce jour.",
      en: "Today, Appsgard focuses on more ambitious products: LeBanc for grassroots sport, LeParvis for local authorities and Lorkan, an internal research and development project on intelligent orchestration, not commercialised at this stage.",
    },
    {
      fr: "Notre nom fait écho à Asgard, la cité des dieux de la mythologie nordique. Notre devise, « Tech from the realm of the gods », exprime une ambition : forger des outils solides et soignés, dignes de confiance.",
      en: "Our name echoes Asgard, the realm of the gods in Norse mythology. Our motto, “Tech from the realm of the gods”, expresses an ambition: to forge solid, carefully crafted tools worthy of trust.",
    },
  ],
  approachTitle: { fr: "Notre manière de travailler", en: "How we work" },
  approach: [
    {
      icon: "compass",
      title: { fr: "Un besoin réel d'abord", en: "A real need first" },
      text: { fr: "Chaque produit part d'une situation vécue : un club qui s'organise par messages épars, une mairie qui peine à informer.", en: "Every product starts from a real situation: a club organising itself through scattered messages, a town hall struggling to inform." },
    },
    {
      icon: "leaf",
      title: { fr: "Sobriété", en: "Restraint" },
      text: { fr: "Des pages légères, aucun traceur publicitaire, et seulement les données nécessaires au service rendu.", en: "Lightweight pages, no advertising trackers, and only the data the service actually needs." },
    },
    {
      icon: "eye",
      title: { fr: "Statuts honnêtes", en: "Honest statuses" },
      text: { fr: "Bêta, en développement, R&D : nous affichons le vrai niveau de maturité, jamais une promesse.", en: "Beta, in development, R&D: we show the real level of maturity, never a promise." },
    },
    {
      icon: "lifebuoy",
      title: { fr: "Suivi dans la durée", en: "Long-term care" },
      text: { fr: "Corrections, mises à jour de sécurité et assistance continuent après la publication.", en: "Fixes, security updates and support continue after release." },
    },
  ],
  statusTitle: { fr: "Situation administrative", en: "Legal status" },
  statusPending: {
    fr: "Appsgard est aujourd'hui un projet d'entreprise porté par son fondateur. La société par actions simplifiée unipersonnelle (SASU) Appsgard est en cours de constitution et n'est pas encore immatriculée. Les informations d'immatriculation seront publiées dans les mentions légales dès leur obtention.",
    en: "Appsgard is currently a business project led by its founder. The French simplified joint-stock company with a single shareholder (SASU) Appsgard is being incorporated and is not yet registered. Registration details will be published in the legal notice as soon as they are available.",
  },
  statusRegistered: {
    fr: "Appsgard est une société par actions simplifiée unipersonnelle (SASU) de droit français. Ses informations légales figurent dans les mentions légales.",
    en: "Appsgard is a French simplified joint-stock company with a single shareholder (SASU). Its legal details are available in the legal notice.",
  },
};

export function page(lang) {
  const crumbs = [{ label: t(ui.about, lang), href: href("about", lang) }];
  const registered = site.company.status === "registered";
  const content = html`
    ${pageHero({ lang, eyebrow: t(c.eyebrow, lang), title: t(c.h1, lang), lead: t(c.lead, lang), crumbs })}

    <section class="section" aria-labelledby="story-title">
      <div class="wrap split split--even">
        <div class="prose reveal">
          <p class="eyebrow">${t({ fr: "Origines", en: "Origins" }, lang)}</p>
          <h2 id="story-title">${t(c.storyTitle, lang)}</h2>
          ${c.story.map((p) => html`<p>${t(p, lang)}</p>`)}
        </div>
        <div class="reveal reveal--d1">${sanctum(lang)}</div>
      </div>
    </section>

    <section class="section section--band" aria-labelledby="approach-title">
      <div class="wrap">
        ${sectionHead({ eyebrow: t({ fr: "Principes", en: "Principles" }, lang), title: t(c.approachTitle, lang), layout: "split", text: t({ fr: "Quatre règles simples guident chaque décision, du choix d'une fonctionnalité à la manière de l'annoncer.", en: "Four simple rules guide every decision, from choosing a feature to the way we announce it." }, lang), id: "approach-title" })}
        ${featureGrid(c.approach, lang, { columns: 4, variant: "quiet" })}
      </div>
    </section>

    <section class="section" aria-labelledby="status-title">
      <div class="wrap wrap--narrow">
        <p class="eyebrow">${t({ fr: "Cadre juridique", en: "Legal framework" }, lang)}</p>
        <h2 id="status-title">${t(c.statusTitle, lang)}</h2>
        ${callout(html`<p>${t(registered ? c.statusRegistered : c.statusPending, lang)}</p>
          <p><a href="${href("legal", lang)}">${t(ui.legal, lang)}</a></p>`, { variant: "legal", iconName: "scale" })}
      </div>
    </section>

    ${cta({
      eyebrow: t({ fr: "Échanger", en: "Get in touch" }, lang),
      title: t({ fr: "Envie d'échanger avec nous ?", en: "Would you like to talk to us?" }, lang),
      text: t({ fr: "Partenariats, presse, collectivités ou clubs : chaque message est lu par une personne.", en: "Partnerships, press, local authorities or clubs: every message is read by a person." }, lang),
      actions: html`<a class="btn btn--primary" href="${href("contact", lang)}">${icon("mail")} ${t(ui.contact, lang)}</a>
        <a class="btn btn--secondary" href="${href("products", lang)}">${t(ui.products, lang)}</a>`,
    })}
  `;
  return {
    key: "about",
    lang,
    route: routes.about[lang],
    alternates: routes.about,
    updated: "2026-12-07",
    title: t(c.title, lang),
    description: t(c.description, lang),
    jsonld: [breadcrumbLd(lang, crumbs)],
    content,
  };
}
