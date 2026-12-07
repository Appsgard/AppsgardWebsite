// Mentions légales (art. 6 III de la loi n° 2004-575 du 21 juin 2004 — LCEN).
// Deux variantes selon site.company.status : "pending" (situation actuelle) ou "registered".
import { html } from "../lib/html.mjs";
import { t, ui } from "../lib/i18n.mjs";
import { site } from "../data/site.mjs";
import { href, routes } from "../data/routes.mjs";
import { breadcrumbLd } from "../components/layout.mjs";
import { pageHero, notice, extLink } from "../components/blocks.mjs";

const dateFmt = (iso, lang) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric" });

function publisher(lang) {
  const co = site.company;
  const pendingTag = html`<span class="pending">${t({ fr: "publié dès l'immatriculation", en: "published upon registration" }, lang)}</span>`;
  if (co.status === "registered") {
    return html`<dl>
      <dt>${t({ fr: "Dénomination sociale", en: "Company name" }, lang)}</dt><dd>${co.legalName}</dd>
      <dt>${t({ fr: "Forme juridique", en: "Legal form" }, lang)}</dt><dd>${t(co.legalForm, lang)}</dd>
      <dt>${t({ fr: "Capital social", en: "Share capital" }, lang)}</dt><dd>${co.shareCapital}</dd>
      <dt>${t({ fr: "Siège social", en: "Registered office" }, lang)}</dt><dd>${co.address}</dd>
      <dt>RCS</dt><dd>${co.rcs}</dd>
      <dt>SIREN</dt><dd>${co.siren}</dd>
      ${co.vat ? html`<dt>${t({ fr: "N° de TVA intracommunautaire", en: "EU VAT number" }, lang)}</dt><dd>${co.vat}</dd>` : ""}
      <dt>${t({ fr: "Contact", en: "Contact" }, lang)}</dt><dd><a href="mailto:${site.emails.contact}">${site.emails.contact}</a></dd>
      <dt>${t({ fr: "Directeur de la publication", en: "Publication director" }, lang)}</dt><dd>${co.publicationDirector}</dd>
    </dl>`;
  }
  return html`
    ${notice(
      html`<p>${t(
        {
          fr: "Appsgard est une société par actions simplifiée unipersonnelle (SASU) de droit français en cours de constitution. Elle n'est pas encore immatriculée au registre du commerce et des sociétés : elle ne dispose donc, à ce jour, ni de numéro SIREN, ni de numéro RCS, ni de numéro de TVA intracommunautaire.",
          en: "Appsgard is a French simplified joint-stock company with a single shareholder (SASU) currently being incorporated. It is not yet registered with the French Trade and Companies Register and therefore has, at this stage, no SIREN, RCS or EU VAT number.",
        },
        lang
      )}</p>`,
      { iconName: "info" }
    )}
    <dl>
      <dt>${t({ fr: "Éditeur", en: "Publisher" }, lang)}</dt>
      <dd>${t({ fr: "Appsgard (société en cours de constitution), représentée par son fondateur", en: "Appsgard (company being incorporated), represented by its founder" }, lang)}</dd>
      <dt>${t({ fr: "Forme juridique envisagée", en: "Intended legal form" }, lang)}</dt><dd>${t(site.company.legalForm, lang)}</dd>
      <dt>${t({ fr: "Capital social", en: "Share capital" }, lang)}</dt><dd>${pendingTag}</dd>
      <dt>${t({ fr: "Siège social", en: "Registered office" }, lang)}</dt><dd>${pendingTag}</dd>
      <dt>${t({ fr: "RCS / SIREN", en: "RCS / SIREN" }, lang)}</dt><dd>${pendingTag}</dd>
      <dt>${t({ fr: "N° de TVA intracommunautaire", en: "EU VAT number" }, lang)}</dt><dd>${pendingTag}</dd>
      <dt>${t({ fr: "Contact", en: "Contact" }, lang)}</dt><dd><a href="mailto:${site.emails.contact}">${site.emails.contact}</a></dd>
      <dt>${t({ fr: "Directeur de la publication", en: "Publication director" }, lang)}</dt>
      <dd>${site.company.publicationDirector ?? t({ fr: "Le fondateur d'Appsgard", en: "The founder of Appsgard" }, lang)}</dd>
    </dl>`;
}

export function page(lang) {
  const crumbs = [{ label: t(ui.legal, lang), href: href("legal", lang) }];
  const content = html`
    ${pageHero({
      lang,
      eyebrow: t(ui.information, lang),
      title: t(ui.legal, lang),
      lead: t({ fr: "Informations relatives à l'éditeur et à l'hébergeur du site appsgard.com.", en: "Information about the publisher and host of the appsgard.com website." }, lang),
      crumbs,
    })}
    <section class="section">
      <div class="wrap">
        <div class="prose">
          <p class="small">${t({ fr: "Dernière mise à jour :", en: "Last updated:" }, lang)} ${dateFmt(site.legalUpdated, lang)}</p>

          <h2>1. ${t({ fr: "Éditeur du site", en: "Website publisher" }, lang)}</h2>
          ${publisher(lang)}

          <h2>2. ${t({ fr: "Hébergement", en: "Hosting" }, lang)}</h2>
          <dl>
            <dt>${t({ fr: "Hébergeur", en: "Host" }, lang)}</dt><dd>${site.host.name}</dd>
            <dt>${t({ fr: "Adresse", en: "Address" }, lang)}</dt><dd>${t(site.host.address, lang)}</dd>
            <dt>${t({ fr: "Site web", en: "Website" }, lang)}</dt><dd>${extLink(site.host.url, "www.netlify.com", lang)}</dd>
          </dl>

          <h2>3. ${t({ fr: "Propriété intellectuelle", en: "Intellectual property" }, lang)}</h2>
          <p>${t(
            {
              fr: "La structure du site, ses textes, illustrations et éléments graphiques, ainsi que les noms et logos Appsgard, LeBanc, LeParvis, Lorkan et SquadMaster, sont protégés par le droit de la propriété intellectuelle. Toute reproduction ou représentation, totale ou partielle, sans autorisation préalable est interdite, sauf exceptions prévues par la loi.",
              en: "The structure of the website, its texts, illustrations and graphic elements, as well as the Appsgard, LeBanc, LeParvis, Lorkan and SquadMaster names and logos, are protected by intellectual property law. Any full or partial reproduction or representation without prior permission is prohibited, except as permitted by law.",
            },
            lang
          )}</p>
          <p>${t(
            {
              fr: "Le code source de SquadMaster est publié sur GitHub ; sa réutilisation est régie par les conditions indiquées dans son dépôt. Dofus et Ankama sont des marques de leurs propriétaires respectifs ; SquadMaster n'est ni affilié à Ankama ni approuvé par celle-ci.",
              en: "SquadMaster's source code is published on GitHub; its reuse is governed by the terms stated in its repository. Dofus and Ankama are trademarks of their respective owners; SquadMaster is neither affiliated with nor endorsed by Ankama.",
            },
            lang
          )}</p>

          <h2>4. ${t({ fr: "Liens vers d'autres sites", en: "Links to other websites" }, lang)}</h2>
          <p>${t(
            {
              fr: "Le site contient des liens vers des sites tiers (sites dédiés des produits, GitHub, Discord…). Appsgard n'exerce aucun contrôle sur les sites qui ne lui appartiennent pas et décline toute responsabilité quant à leur contenu.",
              en: "This website contains links to third-party websites (dedicated product websites, GitHub, Discord…). Appsgard has no control over websites it does not own and accepts no responsibility for their content.",
            },
            lang
          )}</p>

          <h2>5. ${t({ fr: "Données personnelles", en: "Personal data" }, lang)}</h2>
          <p>${t({ fr: "Le traitement des données personnelles est décrit dans la", en: "The processing of personal data is described in the" }, lang)} <a href="${href("privacy", lang)}">${t({ fr: "politique de confidentialité", en: "privacy policy" }, lang)}</a>. ${t({ fr: "Ce site ne dépose aucun cookie.", en: "This website sets no cookies." }, lang)}</p>

          <h2>6. ${t({ fr: "Crédits", en: "Credits" }, lang)}</h2>
          <p>${t(
            {
              fr: "Polices de caractères DM Sans, Outfit et Cinzel, distribuées sous licence SIL Open Font License 1.1 et hébergées sur ce site.",
              en: "DM Sans, Outfit and Cinzel typefaces, distributed under the SIL Open Font License 1.1 and hosted on this website.",
            },
            lang
          )}</p>

          <h2>7. ${t({ fr: "Droit applicable", en: "Governing law" }, lang)}</h2>
          <p>${t(
            {
              fr: "Les présentes mentions légales sont régies par le droit français. Pour toute question, écrivez à",
              en: "This legal notice is governed by French law. For any question, write to",
            },
            lang
          )} <a href="mailto:${site.emails.contact}">${site.emails.contact}</a>.</p>
        </div>
      </div>
    </section>
  `;
  return {
    key: "legal",
    lang,
    route: routes.legal[lang],
    alternates: routes.legal,
    updated: site.legalUpdated,
    title: t({ fr: "Mentions légales — Appsgard", en: "Legal notice — Appsgard" }, lang),
    description: t(
      {
        fr: "Mentions légales du site appsgard.com : éditeur, hébergeur, propriété intellectuelle et informations juridiques d'Appsgard.",
        en: "Legal notice for appsgard.com: publisher, host, intellectual property and Appsgard legal information.",
      },
      lang
    ),
    jsonld: [breadcrumbLd(lang, crumbs)],
    content,
  };
}
