import { html } from "../lib/html.mjs";
import { t, ui } from "../lib/i18n.mjs";
import { asset } from "../lib/assets.mjs";
import { site } from "../data/site.mjs";
import { href, routes } from "../data/routes.mjs";
import { icon } from "../components/icons.mjs";
import { breadcrumbLd } from "../components/layout.mjs";
import { pageHero, sectionHead, featureGrid, notice, cta } from "../components/blocks.mjs";

const c = {
  title: { fr: "À propos d'Appsgard — éditeur de produits numériques", en: "About Appsgard — digital product publisher" },
  description: {
    fr: "Appsgard est un éditeur français indépendant de logiciels, d'applications et de plateformes numériques. Découvrez notre histoire, notre approche et nos engagements.",
    en: "Appsgard is an independent French publisher of software, applications and digital platforms. Discover our story, our approach and our commitments.",
  },
  eyebrow: { fr: "L'entreprise", en: "The company" },
  h1: { fr: "Un éditeur indépendant, une vision de long terme", en: "An independent publisher with a long-term view" },
  lead: {
    fr: "Appsgard conçoit, développe et édite ses propres produits numériques. Nous ne faisons pas de prestation à la demande : nous construisons des outils que nous maintenons dans la durée, au service de ceux qui les utilisent.",
    en: "Appsgard designs, builds and publishes its own digital products. We do not do contract work: we build tools that we maintain over time, for the people who use them.",
  },
  storyTitle: { fr: "Notre histoire", en: "Our story" },
  story: [
    {
      fr: "Appsgard est née d'une conviction : un bon logiciel se reconnaît à la confiance qu'il inspire, jour après jour. Le projet a commencé par des outils concrets, comme SquadMaster, une application Windows open source utilisée par une communauté de joueurs.",
      en: "Appsgard was born from a conviction: good software is recognised by the trust it earns, day after day. The project started with practical tools such as SquadMaster, an open-source Windows app used by a community of players.",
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
      icon: "hammer",
      title: { fr: "Des produits, pas des projets", en: "Products, not projects" },
      text: { fr: "Nous éditons nos propres logiciels et les faisons évoluer avec leurs utilisateurs.", en: "We publish our own software and improve it together with its users." },
    },
    {
      icon: "lock",
      title: { fr: "Données protégées", en: "Protected data" },
      text: { fr: "Collecte limitée au nécessaire, transparence et respect du RGPD dès la conception.", en: "Only necessary data, transparency and GDPR compliance by design." },
    },
    {
      icon: "accessibility",
      title: { fr: "Accessibles à tous", en: "Accessible to all" },
      text: { fr: "Des interfaces lisibles, utilisables au clavier et sur tous les écrans.", en: "Readable interfaces that work with a keyboard and on every screen." },
    },
    {
      icon: "leaf",
      title: { fr: "Sobriété numérique", en: "Digital sobriety" },
      text: { fr: "Des sites et applications légers, sans traceurs inutiles.", en: "Lightweight websites and apps, with no unnecessary trackers." },
    },
    {
      icon: "shield",
      title: { fr: "Fiabilité", en: "Reliability" },
      text: { fr: "Tests, sécurité et maintenance font partie du produit, pas d'une option.", en: "Testing, security and maintenance are part of the product, not an option." },
    },
    {
      icon: "sparkle",
      title: { fr: "Exigence du détail", en: "Attention to detail" },
      text: { fr: "Une expérience soignée, des animations utiles et une identité propre à chaque produit.", en: "A polished experience, meaningful motion and a distinct identity for each product." },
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
      <div class="wrap">
        <div class="grid grid--2">
          <div class="prose reveal">
            <h2 id="story-title">${t(c.storyTitle, lang)}</h2>
            ${c.story.map((p) => html`<p>${t(p, lang)}</p>`)}
          </div>
          <figure class="screenshot reveal reveal--d1">
            <picture>
              <source type="image/webp" srcset="${asset("img/banner-768.webp")} 768w, ${asset("img/banner-1536.webp")} 1536w" sizes="(min-width: 720px) 50vw, 100vw" />
              <img src="${asset("img/banner-768.webp")}" width="768" height="512" alt="${t({ fr: "Illustration Appsgard : une arche nordique dorée et un téléphone, avec la devise « Forging the future of apps »", en: "Appsgard illustration: a golden Norse arch and a phone, with the motto “Forging the future of apps”" }, lang)}" loading="lazy" decoding="async" />
            </picture>
          </figure>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="approach-title">
      <div class="wrap">
        ${sectionHead({ eyebrow: t({ fr: "Nos valeurs", en: "Our values" }, lang), title: t(c.approachTitle, lang), id: "approach-title" })}
        ${featureGrid(c.approach, lang, { columns: 3 })}
      </div>
    </section>

    <section class="section" aria-labelledby="status-title">
      <div class="wrap wrap--narrow">
        <h2 id="status-title">${t(c.statusTitle, lang)}</h2>
        ${notice(html`<p>${t(registered ? c.statusRegistered : c.statusPending, lang)}</p>
          <p><a href="${href("legal", lang)}">${t(ui.legal, lang)}</a></p>`, { iconName: "scale" })}
      </div>
    </section>

    ${cta({
      title: t({ fr: "Envie d'échanger avec nous ?", en: "Would you like to talk to us?" }, lang),
      text: t({ fr: "Partenariats, presse, collectivités ou clubs : nous lisons chaque message.", en: "Partnerships, press, local authorities or clubs: we read every message." }, lang),
      actions: html`<a class="btn btn--primary" href="${href("contact", lang)}">${icon("mail")} ${t(ui.contact, lang)}</a>
        <a class="btn btn--ghost" href="${href("products", lang)}">${t(ui.products, lang)}</a>`,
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
