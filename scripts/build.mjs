#!/usr/bin/env node
// Build du site Appsgard — Node ≥ 20, aucune dépendance.
//   npm run build  →  dist/
import { createHash } from "node:crypto";
import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

import { registerAsset, asset } from "../src/lib/assets.mjs";
import { LANGS } from "../src/lib/i18n.mjs";
import { site, assertCompanyConfig } from "../src/data/site.mjs";
import { products } from "../src/data/products.mjs";
import { routeToFile } from "../src/data/routes.mjs";
import { layout, BOOT_SCRIPT } from "../src/components/layout.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "src");
const DIST = join(ROOT, "dist");
const PUBLIC = join(ROOT, "public");

const hash = (buf, n = 10) => createHash("sha256").update(buf).digest("hex").slice(0, n);
const sha256b64 = (s) => createHash("sha256").update(s).digest("base64");

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

async function write(path, content) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, content);
}

/** Copie une ressource avec empreinte de contenu dans son nom (cache immuable). */
async function fingerprint(file, logical) {
  const buf = await readFile(file);
  const ext = extname(logical);
  const hashed = `/assets/${logical.slice(0, -ext.length)}.${hash(buf)}${ext}`;
  await write(join(DIST, hashed), buf);
  registerAsset(logical, hashed);
}

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,>])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
}

async function buildAssets() {
  const assetsDir = join(SRC, "assets");
  for (const file of await walk(assetsDir)) {
    const logical = relative(assetsDir, file).split("\\").join("/");
    if (logical.startsWith("css/")) continue;
    if (logical.endsWith(".txt")) {
      await write(join(DIST, "assets", logical), await readFile(file));
      continue;
    }
    await fingerprint(file, logical);
  }
  // CSS : concaténation ordonnée, réécriture des URL vers les fichiers fingerprintés, minification.
  const parts = ["tokens.css", "base.css", "components.css", "sections.css", "motion.css"];
  let css = "";
  for (const p of parts) css += (await readFile(join(assetsDir, "css", p), "utf8")) + "\n";
  css = css.replace(/url\("\/assets\/([^"]+)"\)/g, (_, logical) => `url("${asset(logical)}")`);
  css = minifyCss(css);
  const hashed = `/assets/css/site.${hash(css)}.css`;
  await write(join(DIST, hashed), css);
  registerAsset("css/site.css", hashed);
}

async function loadPages() {
  const pages = [];
  const modules = ["home", "products", "about", "support", "contact", "legal", "privacy", "squadmaster"];
  for (const name of modules) {
    const mod = await import(`../src/pages/${name}.mjs`);
    for (const lang of LANGS) pages.push(mod.page(lang));
  }
  const productPage = await import("../src/pages/product.mjs");
  for (const p of products.filter((p) => !p.custom)) {
    for (const lang of LANGS) pages.push(productPage.page(p, lang));
  }
  const notFound = await import("../src/pages/not-found.mjs");
  pages.push(notFound.page("fr"));
  return pages;
}

function sitemap(pages) {
  const indexable = pages.filter((p) => !p.noindex);
  const urls = indexable.map((p) => {
    const alts = p.alternates
      ? ["fr", "en"]
          .map((l) => `\n    <xhtml:link rel="alternate" hreflang="${l}" href="${site.url}${p.alternates[l]}"/>`)
          .join("") + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${site.url}${p.alternates.fr}"/>`
      : "";
    return `  <url>
    <loc>${site.url}${p.route}</loc>${p.updated ? `\n    <lastmod>${p.updated}</lastmod>` : ""}${alts}
  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
}

function headers() {
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'sha256-${sha256b64(BOOT_SCRIPT)}'`,
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self' https://api.github.com",
    "manifest-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "upgrade-insecure-requests",
  ].join("; ");
  return `# Généré par scripts/build.mjs — ne pas modifier à la main.
/*
  Content-Security-Policy: ${csp}
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=(), interest-cohort=()
  Cross-Origin-Opener-Policy: same-origin

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/og/*
  Cache-Control: public, max-age=604800

/.well-known/security.txt
  Content-Type: text/plain; charset=utf-8
`;
}

function manifest() {
  return JSON.stringify(
    {
      name: site.name,
      short_name: site.name,
      description: "Appsgard — Tech from the realm of the gods",
      start_url: "/",
      scope: "/",
      display: "browser",
      background_color: "#08090d",
      theme_color: site.themeColor,
      lang: "fr",
      icons: [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
        { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      ],
    },
    null,
    2
  );
}

function securityTxt() {
  const expires = new Date();
  expires.setUTCFullYear(expires.getUTCFullYear() + 1);
  return `Contact: mailto:${site.emails.support}
Expires: ${expires.toISOString().slice(0, 10)}T00:00:00.000Z
Preferred-Languages: fr, en
Canonical: ${site.url}/.well-known/security.txt
`;
}

async function main() {
  const t0 = Date.now();
  assertCompanyConfig();
  await rm(DIST, { recursive: true, force: true });
  await mkdir(DIST, { recursive: true });
  await cp(PUBLIC, DIST, { recursive: true });
  await buildAssets();

  const pages = await loadPages();
  const seen = new Set();
  for (const page of pages) {
    const file = page.file ?? routeToFile(page.route);
    if (seen.has(file)) throw new Error(`Page en double : ${file}`);
    seen.add(file);
    await write(join(DIST, file), layout(page));
  }

  await write(join(DIST, "sitemap.xml"), sitemap(pages));
  await write(join(DIST, "_headers"), headers());
  await write(join(DIST, "site.webmanifest"), manifest());
  await write(join(DIST, ".well-known", "security.txt"), securityTxt());

  console.log(`✓ ${pages.length} pages générées dans dist/ en ${Date.now() - t0} ms`);
}

main().catch((err) => {
  console.error("✗ Échec du build :", err);
  process.exit(1);
});
