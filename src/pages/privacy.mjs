// Politique de confidentialité du site appsgard.com (RGPD — art. 13).
// Chaque produit (ex. LeBanc) dispose de sa propre politique sur son site dédié.
import { html } from "../lib/html.mjs";
import { t, ui } from "../lib/i18n.mjs";
import { site } from "../data/site.mjs";
import { href, routes } from "../data/routes.mjs";
import { breadcrumbLd } from "../components/layout.mjs";
import { pageHero, callout, extLink } from "../components/blocks.mjs";

const dateFmt = (iso, lang) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric" });

const S = {
  fr: {
    title: "Politique de confidentialité — Appsgard",
    description: "Politique de confidentialité du site appsgard.com : données traitées, finalités, durées de conservation, destinataires et droits RGPD.",
    h1: "Politique de confidentialité",
    lead: "Ce site a été conçu pour collecter le moins de données possible : pas de cookie, pas de mesure d'audience, pas de publicité.",
    updated: "Dernière mise à jour :",
    toc: "Sommaire",
  },
  en: {
    title: "Privacy policy — Appsgard",
    description: "Privacy policy for appsgard.com: data processed, purposes, retention periods, recipients and GDPR rights.",
    h1: "Privacy policy",
    lead: "This website is designed to collect as little data as possible: no cookies, no audience measurement, no advertising.",
    updated: "Last updated:",
    toc: "Contents",
  },
};

function sections(lang) {
  const fr = lang === "fr";
  const pending = site.company.status === "pending";
  const privacyMail = html`<a href="mailto:${site.emails.privacy}">${site.emails.privacy}</a>`;
  return [
    {
      id: "responsable",
      title: fr ? "Responsable du traitement" : "Data controller",
      body: html`<p>${
        pending
          ? fr
            ? `Tant que la société Appsgard n'est pas immatriculée, le responsable du traitement est ${site.company.currentPublisher}, fondateur du projet Appsgard, joignable à ${site.emails.privacy}. La SASU Appsgard deviendra responsable du traitement à compter de son immatriculation ; cette politique sera alors mise à jour.`
            : `Until the Appsgard company is registered, the data controller is ${site.company.currentPublisher}, founder of the Appsgard project, who can be reached at ${site.emails.privacy}. The Appsgard SASU will become the data controller once registered; this policy will be updated accordingly.`
          : fr
            ? `Le responsable du traitement est ${site.company.legalName}, dont les coordonnées figurent dans les mentions légales.`
            : `The data controller is ${site.company.legalName}, whose details are given in the legal notice.`
      }</p>
      <p>${fr ? "Pour toute question relative à vos données :" : "For any question about your data:"} ${privacyMail}.</p>`,
    },
    {
      id: "perimetre",
      title: fr ? "Périmètre" : "Scope",
      body: html`<p>${
        fr
          ? "Cette politique concerne uniquement le site appsgard.com. Les produits Appsgard disposant de leur propre service (par exemple LeBanc) publient leur propre politique de confidentialité :"
          : "This policy only covers the appsgard.com website. Appsgard products that run their own service (for example LeBanc) publish their own privacy policy:"
      } ${extLink("https://lebanc.app/privacy", fr ? "politique de confidentialité de LeBanc" : "LeBanc privacy policy", lang)}.</p>`,
    },
    {
      id: "donnees",
      title: fr ? "Données traitées, finalités et bases légales" : "Data processed, purposes and legal bases",
      body: html`
        <h3>${fr ? "a) Journaux techniques d'hébergement" : "a) Hosting technical logs"}</h3>
        <p>${
          fr
            ? "Lors de chaque visite, l'hébergeur Netlify traite automatiquement des données techniques (adresse IP, date et heure, page demandée, navigateur) afin de délivrer les pages, d'assurer la sécurité du service et de prévenir les abus. Base légale : intérêt légitime (art. 6.1.f du RGPD) à fournir un site sûr et disponible. Ces journaux sont conservés pour une durée limitée par l'hébergeur."
            : "On each visit, the host Netlify automatically processes technical data (IP address, date and time, requested page, browser) to deliver pages, keep the service secure and prevent abuse. Legal basis: legitimate interest (Art. 6(1)(f) GDPR) in providing a secure and available website. These logs are kept for a limited period by the host."
        }</p>
        <h3>${fr ? "b) Messages que vous nous adressez" : "b) Messages you send us"}</h3>
        <p>${
          fr
            ? "Si vous nous écrivez, nous traitons votre adresse e-mail, votre nom s'il est indiqué et le contenu de votre message, uniquement pour vous répondre et assurer le suivi de votre demande. Base légale : intérêt légitime à répondre aux sollicitations ou, le cas échéant, mesures précontractuelles. Durée : trois ans à compter du dernier échange, sauf obligation légale contraire."
            : "If you write to us, we process your email address, your name if provided and the content of your message, solely to reply and follow up on your request. Legal basis: legitimate interest in answering enquiries or, where applicable, pre-contractual measures. Retention: three years from the last exchange, unless the law requires otherwise."
        }</p>
        <p>${
          fr
            ? "Nos réponses sont envoyées par l'intermédiaire de Brevo. Elles contiennent une petite image invisible et des liens de suivi qui nous indiquent si, et quand, le message a été ouvert ou un lien cliqué. Cette information sert uniquement au suivi de votre demande. Vous pouvez l'empêcher en bloquant l'affichage automatique des images dans votre messagerie, ou nous demander de ne pas l'utiliser à votre égard en écrivant à"
            : "Our replies are sent through Brevo. They contain a small invisible image and tracking links that tell us whether, and when, the message was opened or a link was clicked. This information is used solely to follow up on your request. You can prevent it by blocking automatic image loading in your email client, or ask us not to use it for you by writing to"
        } ${privacyMail}.</p>
        <h3>${fr ? "c) Page SquadMaster" : "c) SquadMaster page"}</h3>
        <p>${
          fr
            ? "Pour afficher la dernière version de SquadMaster, votre navigateur interroge directement l'API publique de GitHub (api.github.com), qui reçoit à cette occasion votre adresse IP et les informations techniques de votre navigateur. Aucune autre donnée n'est transmise. Base légale : intérêt légitime à proposer un lien de téléchargement à jour."
            : "To display the latest SquadMaster version, your browser directly queries GitHub's public API (api.github.com), which then receives your IP address and your browser's technical information. No other data is sent. Legal basis: legitimate interest in providing an up-to-date download link."
        } ${extLink("https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement", fr ? "Déclaration de confidentialité de GitHub" : "GitHub privacy statement", lang)}.</p>`,
    },
    {
      id: "cookies",
      title: fr ? "Cookies et traceurs" : "Cookies and trackers",
      body: html`<p>${
        fr
          ? "Ce site ne dépose aucun cookie et n'utilise aucun traceur, outil de mesure d'audience, pixel publicitaire ou bouton de réseau social. Les polices de caractères sont hébergées sur nos propres serveurs : aucune requête n'est envoyée à un service de polices tiers. Aucun bandeau de consentement n'est donc nécessaire."
          : "This website sets no cookies and uses no trackers, audience measurement tools, advertising pixels or social media buttons. Typefaces are hosted on our own servers: no request is sent to any third-party font service. No consent banner is therefore required."
      }</p>`,
    },
    {
      id: "destinataires",
      title: fr ? "Destinataires et sous-traitants" : "Recipients and processors",
      body: html`<p>${fr ? "Vos données ne sont ni vendues ni louées. Elles ne sont accessibles qu'à Appsgard et aux prestataires techniques strictement nécessaires :" : "Your data is never sold or rented. It is only accessible to Appsgard and to strictly necessary technical providers:"}</p>
        <ul>
          <li>${fr ? "Netlify, Inc. (hébergement du site, États-Unis) ;" : "Netlify, Inc. (website hosting, United States);"}</li>
          <li>${fr ? "OVHcloud (nom de domaine et acheminement des e-mails, France) ;" : "OVHcloud (domain name and email routing, France);"}</li>
          <li>${fr ? "Google (messagerie recevant les e-mails adressés à Appsgard) ;" : "Google (mailbox receiving emails sent to Appsgard);"}</li>
          <li>${fr ? "Brevo (Sendinblue SAS, envoi des réponses d'Appsgard par e-mail et suivi de leur ouverture, France) ;" : "Brevo (Sendinblue SAS, sending Appsgard's email replies and tracking their opening, France);"}</li>
          <li>${fr ? "GitHub, Inc. (uniquement sur la page SquadMaster, voir ci-dessus)." : "GitHub, Inc. (only on the SquadMaster page, see above)."}</li>
        </ul>`,
    },
    {
      id: "transferts",
      title: fr ? "Transferts hors de l'Union européenne" : "Transfers outside the European Union",
      body: html`<p>${
        fr
          ? "Certains prestataires sont établis aux États-Unis. Les transferts correspondants sont encadrés par les garanties prévues par le RGPD, notamment le cadre de protection des données UE–États-Unis (Data Privacy Framework) pour les entreprises certifiées ou les clauses contractuelles types de la Commission européenne."
          : "Some providers are based in the United States. Such transfers are covered by the safeguards provided by the GDPR, in particular the EU–U.S. Data Privacy Framework for certified companies or the European Commission's standard contractual clauses."
      }</p>`,
    },
    {
      id: "droits",
      title: fr ? "Vos droits" : "Your rights",
      body: html`<p>${
        fr
          ? "Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité de vos données, ainsi que du droit de définir des directives relatives à leur sort après votre décès. Pour les exercer, écrivez à"
          : "Under the GDPR and the French Data Protection Act, you have the right to access, rectify, erase, restrict, object to and port your data, as well as the right to set instructions regarding its fate after your death. To exercise these rights, write to"
      } ${privacyMail}. ${fr ? "Nous répondons dans un délai d'un mois." : "We reply within one month."}</p>
      <p>${
        fr
          ? "Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire une réclamation auprès de la CNIL (Commission nationale de l'informatique et des libertés), 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07 —"
          : "If you believe your rights are not being respected, you may lodge a complaint with the CNIL (French data protection authority), 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, France —"
      } ${extLink("https://www.cnil.fr", "www.cnil.fr", lang)}.</p>`,
    },
    {
      id: "securite",
      title: fr ? "Sécurité" : "Security",
      body: html`<p>${
        fr
          ? "Le site est servi exclusivement en HTTPS, avec une politique de sécurité du contenu stricte. Il ne comporte ni formulaire, ni compte utilisateur, ni base de données."
          : "The website is served exclusively over HTTPS with a strict content security policy. It has no forms, no user accounts and no database."
      }</p>`,
    },
    {
      id: "modifications",
      title: fr ? "Modifications" : "Changes",
      body: html`<p>${
        fr
          ? "Cette politique peut évoluer, notamment lors de l'immatriculation d'Appsgard. La date de dernière mise à jour figure en haut de page."
          : "This policy may change, in particular when Appsgard is registered. The date of the latest update is shown at the top of the page."
      }</p>`,
    },
  ];
}

export function page(lang) {
  const s = S[lang];
  const crumbs = [{ label: t(ui.privacy, lang), href: href("privacy", lang) }];
  const list = sections(lang);
  const content = html`
    ${pageHero({ lang, eyebrow: t(ui.information, lang), title: s.h1, lead: s.lead, crumbs })}
    <section class="section">
      <div class="wrap doc-layout">
        <nav class="toc" aria-labelledby="toc-title">
          <h2 id="toc-title">${s.toc}</h2>
          <ol>${list.map((sec, i) => html`<li><a href="#${sec.id}">${i + 1}. ${sec.title}</a></li>`)}</ol>
        </nav>
        <div class="prose">
          <p class="small">${s.updated} ${dateFmt(site.legalUpdated, lang)}</p>
          ${callout(html`<p>${lang === "fr" ? "En résumé : aucun cookie, aucune mesure d'audience, aucune revente de données. Seuls les journaux techniques de l'hébergeur et les e-mails que vous nous envoyez sont traités." : "In short: no cookies, no audience measurement, no data resale. Only the host's technical logs and the emails you send us are processed."}</p>`, { iconName: "shield" })}
          ${list.map((sec, i) => html`<h2 id="${sec.id}">${i + 1}. ${sec.title}</h2>${sec.body}`)}
        </div>
      </div>
    </section>
  `;
  return {
    key: "privacy",
    lang,
    route: routes.privacy[lang],
    alternates: routes.privacy,
    updated: site.legalUpdated,
    title: s.title,
    description: s.description,
    jsonld: [breadcrumbLd(lang, crumbs)],
    content,
  };
}
