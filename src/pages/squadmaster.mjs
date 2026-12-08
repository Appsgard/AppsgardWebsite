// Page SquadMaster.
// ⚠️ Référencement : la version française reprend À L'IDENTIQUE le titre, la description,
// l'URL canonique, les balises Open Graph / Twitter, les données structurées et les textes
// de la page historique (commit 3cca196). Toute modification doit être faite en connaissance
// de cause — `npm run check` vérifie ces invariants.
// Licence GPL-3.0 publiée le 8/12/2026 (v2.0.1) : « open source » est de nouveau affiché.
import { html, raw } from "../lib/html.mjs";
import { t, ui } from "../lib/i18n.mjs";
import { asset } from "../lib/assets.mjs";
import { productById, products } from "../data/products.mjs";
import { href } from "../data/routes.mjs";
import { icon } from "../components/icons.mjs";
import { breadcrumb, breadcrumbLd } from "../components/layout.mjs";
import { statusBadge, productCard, sectionHead, callout } from "../components/blocks.mjs";
import { decor, squadmasterShot } from "../components/visuals.mjs";

const FEATURE_ICONS = ["layers", "users", "sparkle", "lifebuoy"];

const GH = "https://github.com/Leidvor/SquadMaster";
const DISCORD = "https://discord.gg/9C4y6Tyuex";

export const SEO_FR = {
  title: "SquadMaster - Organizer Dofus Unity et outil multicompte | Appsgard",
  description:
    "SquadMaster est un organizer Dofus Unity open source pour Windows : fenêtres, raccourcis, équipes et invitations, alternative à Dofus Organizer et nAiO.",
  social:
    "SquadMaster est un organizer Dofus Unity open source pour Windows : gestion des fenêtres, raccourcis globaux, équipes, personnages et invitations de groupe. Une alternative moderne à Dofus Organizer et nAiO Organizer.",
  canonical: "https://appsgard.com/squadmaster",
  image: "https://appsgard.com/Logo_v4.png",
};

export const JSONLD_FR = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "SquadMaster",
  alternateName: ["Squad Master", "SquadMasters", "Organizer Dofus", "Dofus Organizer alternative", "nAiO Organizer alternative"],
  description:
    "SquadMaster est un organizer Dofus Unity open source pour Windows, pensé pour le multicompte : gestion des fenêtres, raccourcis globaux, personnages, équipes et invitations de groupe.",
  applicationCategory: "GameApplication",
  operatingSystem: "Windows 10, Windows 11",
  isAccessibleForFree: true,
  author: { "@type": "Organization", name: "Appsgard", url: "https://appsgard.com" },
  publisher: { "@type": "Organization", name: "Appsgard", url: "https://appsgard.com" },
  url: "https://appsgard.com/squadmaster",
  downloadUrl: "https://github.com/Leidvor/SquadMaster/releases",
  programmingLanguage: "Visual Basic .NET",
  runtimePlatform: ".NET 8",
};

const SEO_EN = {
  title: "SquadMaster - Dofus Unity organizer and multi-account tool | Appsgard",
  description:
    "SquadMaster is a free, open-source Dofus Unity organizer for Windows: windows, hotkeys, teams and invitations, an alternative to Dofus Organizer and nAiO.",
  social:
    "SquadMaster is a free, open-source Dofus Unity organizer for Windows: window management, global hotkeys, teams, characters and group invitations. A modern alternative to Dofus Organizer and nAiO Organizer.",
};

const C = {
  fr: {
    lead: html`SquadMaster est un organizer Dofus Unity open source pour <strong>Windows</strong>, pensé
          pour les joueurs multicompte. Il permet de gérer les fenêtres, les personnages, les équipes,
          les <strong>raccourcis globaux</strong> et les invitations de groupe. C’est une alternative
          moderne à Dofus Organizer et nAiO Organizer, développée par Appsgard.`,
    lead2: html`Repérez les clients Unity, désignez un chef de groupe, envoyez des invitations
          (<code>/invite</code>) et pilotez vos fenêtres — même lorsque l’interface est réduite dans
          la zone de notification.`,
    latest: "Dernière version",
    downloadText: html`— exécutable Windows 64 bits (<strong>self-contained</strong>, runtime .NET inclus),
            publié sur GitHub Releases.`,
    download: "Télécharger",
    allReleases: "Toutes les releases",
    source: "Code source",
    prereq: html`<strong>Prérequis :</strong> Windows 10 ou 11 (64 bits). L’exe de release est prêt à
          l’emploi (aucun SDK requis pour l’installer). Pour compiler le dépôt vous-même :
          ${raw('<a href="https://dotnet.microsoft.com/download/dotnet/8.0" rel="noopener noreferrer" target="_blank">SDK .NET 8</a>')}
          avec la charge de travail développement Desktop (WPF). Au premier lancement, un antivirus
          peut être plus curieux avec ce type de binaire self-contained — comportement fréquent.`,
    shotAlt: "Fenêtre principale de SquadMaster : détection des fenêtres Dofus Unity, tableau des personnages, équipes, raccourcis et chef de groupe",
    shotCaption: "Fenêtre principale de SquadMaster (thème sombre).",
    whatTitle: "À quoi ça sert ?",
    whatText: `SquadMaster automatise ce qui est répétitif en multicompte Dofus Unity : gestion des
          fenêtres, focus, chat, raccourcis et invitations de groupe.`,
    features: [
      ["Gestion des fenêtres", html`Détection des clients Dofus Unity, extraction du nom de personnage depuis le titre de
              fenêtre, tableau trié (chef en tête, puis initiative).`],
      ["Invitations de groupe", html`Le personnage « chef » envoie les <code>/invite Nom</code> dans le jeu, avec des
              temporisations et des <strong>profils de vitesse</strong> pour s’adapter à votre machine.`],
      ["Raccourcis & équipes", html`Touches globales (afficher l’app, rafraîchir, ré-inviter, précédent/suivant par
              <strong>Team 1</strong> / <strong>Team 2</strong>) et raccourci par personnage pour
              activer une fenêtre.`],
      ["Configuration & support", html`Paramètres dans <code>%AppData%\\SquadMaster\\</code>, import optionnel des touches depuis
              <code>dofus.json</code>, journaux et paquet support (ZIP) en cas de souci.`],
    ],
    startTitle: "Premier lancement",
    startText: "Résumé du flux recommandé — l’application intègre aussi une aide détaillée.",
    steps: [
      html`Lancez <strong>Dofus</strong> (une fenêtre par personnage) et connectez les personnages.`,
      html`Ouvrez <strong>SquadMaster</strong>, cliquez <strong>Rafraîchir</strong> : les lignes
            apparaissent avec les noms détectés.`,
      html`Cochez <strong>Chef de groupe</strong> sur le personnage qui doit envoyer les invitations
            dans le chat.`,
      html`Cochez <strong>Sélection</strong> sur les personnages à inviter (en général tous sauf le
            chef).`,
      html`Utilisez <strong>Inviter</strong> (ou le raccourci global configuré). En cas d’échec
            partiel, essayez un profil de vitesse plus <em>lent</em> ou vérifiez la touche d’ouverture
            du chat (import Dofus).`,
    ],
    altTitle: "Une alternative moderne à Dofus Organizer et nAiO Organizer",
    altText: html`Beaucoup de joueurs Dofus multicompte ont utilisé ou recherchent encore Dofus Organizer,
            nAiO ou nAiO Organizer pour gérer leurs fenêtres, raccourcis et personnages.
            SquadMaster répond au même besoin pour <strong>Dofus Unity</strong>, avec une application
            Windows récente, open source et pensée pour les usages actuels du multicompte.`,
    disclaimer: `SquadMaster n’est pas affilié à Ankama, Dofus Organizer ou nAiO. Il s’agit d’un outil
            indépendant développé par Appsgard.`,
    faqTitle: "Questions fréquentes",
    faq: [
      ["SquadMaster est-il un Dofus Organizer ?", `Non. SquadMaster est un outil indépendant pour Dofus Unity. Il aide à gérer les
              fenêtres, les raccourcis, les personnages, les équipes et les invitations en
              multicompte — une alternative moderne, pas un remplaçant officiel de Dofus Organizer.`],
      ["SquadMaster remplace-t-il nAiO Organizer ?", `SquadMaster peut répondre aux mêmes usages courants (fenêtres, raccourcis, personnages,
              équipes) sur Dofus Unity. C’est une alternative récente et open source, sans lien avec
              nAiO ou nAiO Organizer.`],
      ["SquadMaster fonctionne-t-il avec Dofus Unity ?", `Oui. SquadMaster détecte les clients Dofus Unity ouverts sur Windows et s’appuie sur le
              titre des fenêtres pour identifier les personnages connectés.`],
      ["SquadMaster est-il gratuit ?", `Oui. SquadMaster est open source et gratuit. Le code source et les releases sont
              disponibles sur GitHub. Il est distribué sous licence GPL-3.0.`],
      ["SquadMaster est-il lié à Ankama ?", `Non. SquadMaster n’est pas affilié à Ankama. C’est un outil indépendant développé par
              Appsgard pour faciliter le multicompte sur Dofus Unity.`],
    ],
    closeTitle: "Fermeture de l’application",
    closeText: html`Pour garder les raccourcis globaux actifs, préférez masquer SquadMaster dans la
          <strong>zone de notification</strong> plutôt que de quitter complètement.`,
    closeProse: `Les raccourcis sont enregistrés via l’API Windows : ils ne fonctionnent que tant que le
          processus tourne. Référez-vous à la boîte de dialogue de comportement à la fermeture dans
          l’app pour choisir masquer ou quitter.`,
    help: "Besoin d'aide ?",
    helpText: html`Signalez un problème sur ${raw(`<a href="${GH}/issues" rel="noopener noreferrer" target="_blank">GitHub</a>`)} ou rejoignez la communauté sur ${raw(`<a href="${DISCORD}" rel="noopener noreferrer" target="_blank">Discord</a>`)}. Pensez à joindre le paquet support généré par l’application.`,
  },
  en: {
    lead: html`SquadMaster is a free, open-source Dofus Unity organizer for <strong>Windows</strong>, built for
          multi-account players. It manages windows, characters, teams, <strong>global hotkeys</strong>
          and group invitations. It is a modern alternative to Dofus Organizer and nAiO Organizer,
          developed by Appsgard.`,
    lead2: html`Detect Unity clients, pick a group leader, send invitations (<code>/invite</code>) and
          control your windows — even when the interface is minimised to the notification area.`,
    latest: "Latest version",
    downloadText: html`— 64-bit Windows executable (<strong>self-contained</strong>, .NET runtime included),
            published on GitHub Releases.`,
    download: "Download",
    allReleases: "All releases",
    source: "Source code",
    prereq: html`<strong>Requirements:</strong> Windows 10 or 11 (64-bit). The release executable is ready to
          use (no SDK needed to install it). To build the repository yourself:
          ${raw('<a href="https://dotnet.microsoft.com/download/dotnet/8.0" rel="noopener noreferrer" target="_blank">.NET 8 SDK</a>')}
          with the Desktop development (WPF) workload. On first launch, an antivirus may take a closer
          look at this kind of self-contained binary — this is common.`,
    shotAlt: "SquadMaster main window: Dofus Unity window detection, character table, teams, hotkeys and group leader",
    shotCaption: "SquadMaster main window (dark theme, French interface).",
    whatTitle: "What does it do?",
    whatText: `SquadMaster automates the repetitive parts of Dofus Unity multi-account play: window
          management, focus, chat, hotkeys and group invitations.`,
    features: [
      ["Window management", html`Detects Dofus Unity clients, reads the character name from the window title and
              sorts the table (leader first, then initiative).`],
      ["Group invitations", html`The “leader” character sends <code>/invite Name</code> in game, with delays and
              <strong>speed profiles</strong> to suit your computer.`],
      ["Hotkeys & teams", html`Global keys (show the app, refresh, re-invite, previous/next for
              <strong>Team 1</strong> / <strong>Team 2</strong>) and a per-character hotkey to
              activate a window.`],
      ["Settings & support", html`Settings stored in <code>%AppData%\\SquadMaster\\</code>, optional key import from
              <code>dofus.json</code>, logs and a support bundle (ZIP) if something goes wrong.`],
    ],
    startTitle: "First launch",
    startText: "A summary of the recommended flow — the app also includes detailed built-in help.",
    steps: [
      html`Launch <strong>Dofus</strong> (one window per character) and log your characters in.`,
      html`Open <strong>SquadMaster</strong> and click <strong>Refresh</strong>: rows appear with the
            detected names.`,
      html`Tick <strong>Group leader</strong> on the character that should send the invitations in
            the chat.`,
      html`Tick <strong>Selection</strong> on the characters to invite (usually everyone except the
            leader).`,
      html`Use <strong>Invite</strong> (or the configured global hotkey). If some invitations fail,
            try a <em>slower</em> speed profile or check the chat-opening key (Dofus import).`,
    ],
    altTitle: "A modern alternative to Dofus Organizer and nAiO Organizer",
    altText: html`Many multi-account Dofus players have used, or are still looking for, Dofus Organizer,
            nAiO or nAiO Organizer to manage their windows, hotkeys and characters. SquadMaster
            meets the same need for <strong>Dofus Unity</strong>, with a recent, free and open-source Windows
            app designed for today's multi-account play.`,
    disclaimer: `SquadMaster is not affiliated with Ankama, Dofus Organizer or nAiO. It is an independent
            tool developed by Appsgard.`,
    faqTitle: "Frequently asked questions",
    faq: [
      ["Is SquadMaster a Dofus Organizer?", `No. SquadMaster is an independent tool for Dofus Unity. It helps manage windows,
              hotkeys, characters, teams and invitations when multi-boxing — a modern alternative,
              not an official replacement for Dofus Organizer.`],
      ["Does SquadMaster replace nAiO Organizer?", `SquadMaster covers the same everyday needs (windows, hotkeys, characters, teams) on
              Dofus Unity. It is a recent, free and open-source alternative, unrelated to nAiO or nAiO
              Organizer.`],
      ["Does SquadMaster work with Dofus Unity?", `Yes. SquadMaster detects Dofus Unity clients running on Windows and uses window
              titles to identify the logged-in characters.`],
      ["Is SquadMaster free?", `Yes. SquadMaster is free and open source. The source code and releases are available
              on GitHub. It is distributed under the GPL-3.0 licence.`],
      ["Is SquadMaster linked to Ankama?", `No. SquadMaster is not affiliated with Ankama. It is an independent tool developed by
              Appsgard to make Dofus Unity multi-account play easier.`],
    ],
    closeTitle: "Closing the app",
    closeText: html`To keep global hotkeys active, hide SquadMaster in the <strong>notification area</strong>
          rather than quitting it completely.`,
    closeProse: `Hotkeys are registered through the Windows API: they only work while the process is
          running. Use the close-behaviour dialog in the app to choose between hiding and quitting.`,
    help: "Need help?",
    helpText: html`Report an issue on ${raw(`<a href="${GH}/issues" rel="noopener noreferrer" target="_blank">GitHub</a>`)} or join the community on ${raw(`<a href="${DISCORD}" rel="noopener noreferrer" target="_blank">Discord</a>`)}. Remember to attach the support bundle generated by the app.`,
  },
};

export function page(lang) {
  const p = productById.squadmaster;
  const c = C[lang];
  const crumbs = [
    { label: t(ui.products, lang), href: href("products", lang) },
    { label: "SquadMaster", href: p.routes[lang] },
  ];
  const ext = (url, label) => html`<a href="${url}" rel="noopener noreferrer" target="_blank">${label}<span class="visually-hidden"> ${t(ui.newTab, lang)}</span></a>`;

  const content = html`
    <header class="product-hero" data-theme="squadmaster">
      ${decor({ circuits: ["a"] })}
      <div class="wrap">
        ${breadcrumb(lang, crumbs)}
        <div class="product-hero__grid product-hero__grid--balanced">
          <div>
            <div class="mark-row">
              <picture>
                <source type="image/webp" srcset="${asset("img/squadmaster-icon-128.webp")} 128w, ${asset("img/squadmaster-icon-256.webp")} 256w" sizes="72px" />
                <img class="mark" src="${asset("img/squadmaster-icon-256.png")}" width="72" height="72" alt="${lang === "fr" ? "Logo SquadMaster" : "SquadMaster logo"}" />
              </picture>
              ${statusBadge(p.status, lang)}
            </div>
            <p class="eyebrow">${t(p.tagline, lang)}</p>
            <h1 class="display">SquadMaster</h1>
            <p class="lead">${c.lead}</p>
            <p>${c.lead2}</p>
          </div>
          <div class="product-hero__visual">
            <figure class="stack">
              ${squadmasterShot(lang, { eager: true })}
              <figcaption class="figure-caption figure-caption--bare">${c.shotCaption}</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </header>

    <div data-theme="squadmaster">
      <section class="section section--tight">
        <div class="wrap">
          <div class="download-bar reveal">
            <p>
              <strong>${c.latest}</strong>
              <span id="release-tag"></span>
              ${c.downloadText}
            </p>
            <a id="btn-download" class="btn btn--product btn--lg" href="${GH}/releases/latest" rel="noopener noreferrer" target="_blank" data-label="${c.download}">${icon("download")} ${c.download}</a>
          </div>
          <ul class="link-list meta-links">
            <li>${ext(`${GH}/releases`, html`${icon("external")} ${c.allReleases}`)}</li>
            <li>${ext(GH, html`${icon("github")} ${c.source}`)}</li>
            <li>${ext(DISCORD, html`${icon("message")} Discord`)}</li>
          </ul>
          ${callout(c.prereq, { iconName: "info" })}
        </div>
      </section>

      <section class="section" aria-labelledby="what-title">
        <div class="wrap">
          ${sectionHead({ eyebrow: t({ fr: "Fonctionnalités", en: "Features" }, lang), title: c.whatTitle, text: c.whatText, layout: "split", id: "what-title" })}
          <div class="grid grid--4">
            ${c.features.map(
              ([title, text], i) => html`<div class="card card--feature reveal reveal--d${i + 1}">
                <div class="icon-tile">${icon(FEATURE_ICONS[i])}</div>
                <h3>${title}</h3>
                <p>${text}</p>
              </div>`
            )}
          </div>
        </div>
      </section>

      <section class="section section--band" aria-labelledby="start-title">
        <div class="wrap split">
          <div>
            ${sectionHead({ eyebrow: t({ fr: "Démarrage", en: "Getting started" }, lang), title: c.startTitle, text: c.startText, id: "start-title" })}
          </div>
          <ol class="steps reveal">
            ${c.steps.map((s) => html`<li>${s}</li>`)}
          </ol>
        </div>
      </section>

      <section class="section" aria-labelledby="alt-title">
        <div class="wrap split">
          <div class="reveal">
            <p class="eyebrow">${t({ fr: "Alternative", en: "Alternative" }, lang)}</p>
            <h2 id="alt-title">${c.altTitle}</h2>
            <div class="prose">
              <p>${c.altText}</p>
            </div>
            ${callout(html`<p>${c.disclaimer}</p>`, { variant: "legal", iconName: "scale" })}
          </div>
          <div class="reveal reveal--d1">
            <h2 id="faq-title" class="h3">${c.faqTitle}</h2>
            <div class="faq">
              ${c.faq.map(([q, a]) => html`<details class="faq__item"><summary>${q}</summary><p>${a}</p></details>`)}
            </div>
          </div>
        </div>
      </section>

      <section class="section section--tight" aria-labelledby="close-title">
        <div class="wrap">
          <div class="card card--accent close-card reveal">
            <div>
              <h2 id="close-title" class="h3">${c.closeTitle}</h2>
              <p class="lead">${c.closeText}</p>
              <p>${c.closeProse}</p>
            </div>
            ${callout(html`<p><strong>${c.help}</strong> ${c.helpText}</p>`, { iconName: "lifebuoy" })}
          </div>
        </div>
      </section>
    </div>

    <section class="section" aria-labelledby="others-title">
      <div class="wrap">
        ${sectionHead({ eyebrow: t({ fr: "Catalogue", en: "Catalogue" }, lang), title: t({ fr: "Découvrir aussi", en: "Discover also" }, lang), id: "others-title" })}
        <div class="grid grid--3">${products.filter((o) => o.id !== "squadmaster").map((o, i) => productCard(o, lang, { delay: i + 1 }))}</div>
      </div>
    </section>
  `;

  const isFr = lang === "fr";
  return {
    key: "squadmaster",
    section: "products",
    lang,
    route: p.routes[lang],
    alternates: p.routes,
    updated: p.updated,
    title: isFr ? SEO_FR.title : SEO_EN.title,
    description: isFr ? SEO_FR.description : SEO_EN.description,
    ogDescription: isFr ? SEO_FR.social : SEO_EN.social,
    image: SEO_FR.image,
    jsonld: [
      isFr
        ? JSONLD_FR
        : {
            ...JSONLD_FR,
            description:
              "SquadMaster is a free, open-source Dofus Unity organizer for Windows, built for multi-account play: window management, global hotkeys, characters, teams and group invitations.",
            url: "https://appsgard.com/en/squadmaster",
            inLanguage: "en",
          },
      breadcrumbLd(lang, crumbs),
    ],
    scripts: [asset("js/squadmaster.js")],
    content,
  };
}
