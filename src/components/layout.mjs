import { html, raw } from "../lib/html.mjs";
import { asset } from "../lib/assets.mjs";
import { t, ui, LOCALES } from "../lib/i18n.mjs";
import { site } from "../data/site.mjs";
import { products } from "../data/products.mjs";
import { href } from "../data/routes.mjs";

// Script inline minimal (autorisé par son empreinte SHA-256 dans la CSP générée).
export const BOOT_SCRIPT = 'document.documentElement.classList.add("js")';

const abs = (path) => (path.startsWith("http") ? path : site.url + path);

function head(page) {
  const { lang } = page;
  const canonical = abs(page.canonical ?? page.route);
  const image = abs(page.image ?? (lang === "en" ? "/og/appsgard-en.png" : "/og/appsgard.png"));
  const ogTitle = page.ogTitle ?? page.title;
  const ogDescription = page.ogDescription ?? page.description;
  const twTitle = page.twitterTitle ?? ogTitle;
  const twDescription = page.twitterDescription ?? ogDescription;
  const alternates = page.alternates
    ? html`<link rel="alternate" hreflang="fr" href="${abs(page.alternates.fr)}" />
    <link rel="alternate" hreflang="en" href="${abs(page.alternates.en)}" />
    <link rel="alternate" hreflang="x-default" href="${abs(page.alternates.fr)}" />`
    : "";
  const jsonld = (page.jsonld ?? []).map(
    (obj) => raw(`<script type="application/ld+json">${JSON.stringify(obj, null, 2).replace(/</g, "\\u003c")}</script>\n    `)
  );

  return html`<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${page.title}</title>
    <meta name="description" content="${page.description}" />
    ${page.noindex ? raw('<meta name="robots" content="noindex" />') : ""}
    ${page.noindex ? "" : html`<link rel="canonical" href="${canonical}" />`}
    ${alternates}
    <meta property="og:type" content="${page.ogType ?? "website"}" />
    <meta property="og:site_name" content="${site.name}" />
    <meta property="og:title" content="${ogTitle}" />
    <meta property="og:description" content="${ogDescription}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${image}" />
    ${page.imageAlt ? html`<meta property="og:image:alt" content="${page.imageAlt}" />` : ""}
    <meta property="og:locale" content="${LOCALES[lang]}" />
    <meta property="og:locale:alternate" content="${LOCALES[lang === "fr" ? "en" : "fr"]}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${twTitle}" />
    <meta name="twitter:description" content="${twDescription}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="theme-color" content="${site.themeColor}" />
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="preload" href="${asset("fonts/dm-sans-latin-wght-normal.woff2")}" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="${asset("fonts/outfit-latin-wght-normal.woff2")}" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="${asset("css/site.css")}" />
    <script>${raw(BOOT_SCRIPT)}</script>
    ${jsonld}</head>`;
}

function header(page) {
  const { lang } = page;
  const other = lang === "fr" ? "en" : "fr";
  const nav = [
    ["products", ui.products],
    ["about", ui.about],
    ["support", ui.support],
    ["contact", ui.contact],
  ];
  return html`<header class="site-header">
      <div class="wrap site-header__inner">
        <a class="brand" href="${href("home", lang)}">
          <img src="${asset("img/emblem-128.webp")}" width="44" height="44" alt="" />
          <span class="brand__text"><span class="brand__name">${site.name}<span class="visually-hidden"> — ${t(ui.home, lang)}</span></span><span class="brand__tag" lang="en" aria-hidden="true">${site.slogan}</span></span>
        </a>
        <nav class="nav" aria-label="${t(ui.mainNav, lang)}">
          <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-panel"
            aria-label="${t(ui.menuOpen, lang)}" data-label-open="${t(ui.menuOpen, lang)}" data-label-close="${t(ui.menuClose, lang)}">
            <span class="nav-toggle__bars"></span>
          </button>
          <div class="nav__panel" id="nav-panel">
            <ul class="nav__list">
              ${nav.map(([key, label]) => {
                const current = page.key === key;
                const section = !current && page.section === key;
                return html`<li><a class="nav__link${section ? " nav__link--active" : ""}" href="${href(key, lang)}"${raw(current ? ' aria-current="page"' : "")}>${t(label, lang)}</a></li>`;
              })}
            </ul>
            ${page.alternates
              ? html`<a class="lang-switch" href="${page.alternates[other]}" hreflang="${other}" lang="${other}">
              <span aria-hidden="true">${t(ui.switchShort, lang)}</span><span class="visually-hidden">${t(ui.switchTo, lang)}</span>
            </a>`
              : ""}
          </div>
        </nav>
      </div>
    </header>`;
}

function footer(page) {
  const { lang } = page;
  const year = new Date().getFullYear();
  const pending = site.company.status === "pending";
  return html`<footer class="site-footer">
      <div class="wrap">
        <div class="site-footer__grid">
          <div class="site-footer__about">
            <a class="brand" href="${href("home", lang)}">
              <img src="${asset("img/emblem-128.webp")}" width="44" height="44" alt="" loading="lazy" />
              <span class="brand__text"><span class="brand__name">${site.name}<span class="visually-hidden"> — ${t(ui.home, lang)}</span></span></span>
            </a>
            <p>${t(ui.footerAbout, lang)}</p>
            <p class="site-footer__slogan" lang="en">${site.slogan}</p>
          </div>
          <div>
            <h2>${t(ui.products, lang)}</h2>
            <ul>
              ${products.map((p) => html`<li><a href="${p.routes[lang]}">${p.name}</a></li>`)}
            </ul>
          </div>
          <div>
            <h2>${t(ui.company, lang)}</h2>
            <ul>
              <li><a href="${href("about", lang)}">${t(ui.about, lang)}</a></li>
              <li><a href="${href("contact", lang)}">${t(ui.contact, lang)}</a></li>
              <li><a href="${href("support", lang)}">${t(ui.support, lang)}</a></li>
            </ul>
          </div>
          <div>
            <h2>${t(ui.information, lang)}</h2>
            <ul>
              <li><a href="${href("legal", lang)}">${t(ui.legal, lang)}</a></li>
              <li><a href="${href("privacy", lang)}">${t(ui.privacy, lang)}</a></li>
              <li><a href="mailto:${site.emails.contact}">${site.emails.contact}</a></li>
            </ul>
          </div>
        </div>
        <div class="site-footer__bottom">
          <p>© ${year} ${site.name}${pending ? t({ fr: " — SASU en cours de constitution, non encore immatriculée", en: " — SASU being incorporated, not yet registered" }, lang) : ""}. ${t(ui.rights, lang)}</p>
          <p>${t(ui.noTracking, lang)}</p>
        </div>
      </div>
    </footer>`;
}

export function breadcrumb(lang, items) {
  return html`<nav class="breadcrumb" aria-label="${t(ui.breadcrumb, lang)}">
    <ol>
      <li><a href="${href("home", lang)}">${t(ui.home, lang)}</a></li>
      ${items.map((it, i) =>
        i === items.length - 1
          ? html`<li><span aria-current="page">${it.label}</span></li>`
          : html`<li><a href="${it.href}">${it.label}</a></li>`
      )}
    </ol>
  </nav>`;
}

/** Données structurées BreadcrumbList correspondant au fil d'Ariane. */
export function breadcrumbLd(lang, items) {
  const all = [{ label: t(ui.home, lang), href: href("home", lang) }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      item: abs(it.href),
    })),
  };
}

export function layout(page) {
  const scripts = [asset("js/main.js"), ...(page.scripts ?? [])];
  return `<!DOCTYPE html>
<html lang="${page.lang}">
  ${head(page)}
  <body${page.bodyClass ? ` class="${page.bodyClass}"` : ""}>
    <a class="skip-link" href="#contenu">${t(ui.skip, page.lang)}</a>
    ${header(page)}
    <main id="contenu" tabindex="-1">
      ${page.content}
    </main>
    ${footer(page)}
    ${scripts.map((s) => `<script src="${s}" defer></script>`).join("\n    ")}
  </body>
</html>
`;
}
