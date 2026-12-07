#!/usr/bin/env node
// Contrôles automatiques du site généré (dist/) — à lancer après `npm run build`.
// Échoue (code 1) à la moindre erreur bloquante.
import { readFile, readdir, stat } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { SEO_FR, JSONLD_FR } from "../src/pages/squadmaster.mjs";

const LICENCE_SUBSTITUTIONS = [
  ["Dofus Unity open source pour", "Dofus Unity gratuit pour"],
  ["récente, open source et pensée", "récente, gratuite et pensée"],
  ["récente et open source, sans lien", "récente et gratuite, sans lien"],
  ["SquadMaster est open source et gratuit.", "SquadMaster est gratuit."],
];

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const DIST = join(ROOT, "dist");
const errors = [];
const warnings = [];
const err = (file, msg) => errors.push(`${file}: ${msg}`);
const warn = (file, msg) => warnings.push(`${file}: ${msg}`);

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const exists = async (p) => {
  try {
    return (await stat(p)).isFile();
  } catch {
    return false;
  }
};

/** Résout une URL interne comme Netlify (sans extension, index de dossier). */
async function resolveUrl(pathname) {
  const p = decodeURIComponent(pathname);
  if (p.endsWith("/")) return (await exists(join(DIST, p, "index.html"))) ? join(DIST, p, "index.html") : null;
  if (await exists(join(DIST, p))) return join(DIST, p);
  if (await exists(join(DIST, `${p}.html`))) return join(DIST, `${p}.html`);
  return null;
}

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
const meta = (html, attr, name) => {
  const m = html.match(new RegExp(`<meta\\s+${attr}="${name}"\\s+content="([^"]*)"`));
  return m ? decode(m[1]).replace(/\\s+/g, " ").trim() : null;
};
const textOf = (html) =>
  decode(
    html
      .replace(/<script[\s\S]*?<\/script>/g, " ")
      .replace(/<span class="visually-hidden">[^<]*<\/span>/g, " ")
      .replace(/<[^>]+>/g, " ")
  )
    .replace(/·/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const FORBIDDEN = [
  [/admin@appsgard/i, "adresse administrative exposée"],
  [/billing@appsgard/i, "adresse de facturation exposée"],
  [/developer@appsgard/i, "adresse développeur exposée"],
  [/@gmail\.com/i, "adresse Gmail exposée"],
  [/appsgard\.tech/i, "ancienne adresse e-mail"],
  [/luk8896|hotmail/i, "donnée personnelle"],
  [/\b(SIRET|SIREN|RCS|TVA)\b[^<]{0,12}\d{3}/, "identifiant juridique chiffré (non encore attribué)"],
  [/D-U-N-S[^<]{0,12}\d/, "numéro D-U-N-S"],
  [/(télécharger|disponible) sur (l['’]App Store|Google Play)|download on the app store|get it on google play/i, "disponibilité sur les stores affichée"],
  [/lorem ipsum|TODO|FIXME|\[À COMPLÉTER\]/i, "texte provisoire"],
  [/fonts\.googleapis|fonts\.gstatic|google-analytics|googletagmanager/i, "dépendance ou traceur tiers"],
  [/open[\s-]source/i, "« open source » affiché (licence SquadMaster non clarifiée)"],
  [/leparvis\.app/i, "lien vers un site tiers homonyme (LeParvis)"],
  [/(?:\+33\s?|\b0)[1-9](?:[\s.-]?\d{2}){4}\b|tel:/i, "numéro de téléphone publié (validation explicite requise)"],
  [/\b\d{5}\s+(?!San Francisco|Paris Cedex)[A-Z][a-zé-]+|\b(?!3 place de Fontenoy)\d{1,4}(?:\s?(?:bis|ter))?,?\s+(?:rue|avenue|boulevard|allée|chemin|impasse|place)\b/i, "adresse postale publiée (validation explicite requise)"],
];

async function main() {
  const files = await walk(DIST);
  const htmlFiles = files.filter((f) => f.endsWith(".html"));
  const pages = new Map();
  for (const f of htmlFiles) pages.set(f, await readFile(f, "utf8"));

  for (const [file, html] of pages) {
    const rel = relative(DIST, file);
    const is404 = rel === "404.html";

    if (!/<html lang="(fr|en)">/.test(html)) err(rel, "attribut lang manquant");
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
    if (!title) err(rel, "title manquant");
    else if (decode(title).length > 70) warn(rel, `title long (${decode(title).length} car.)`);
    const desc = meta(html, "name", "description");
    if (!desc) err(rel, "meta description manquante");
    else if (!is404 && (desc.length > 165 || desc.length < 70)) warn(rel, `description de ${desc.length} car.`);
    const h1 = (html.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) err(rel, `${h1} balises h1`);

    if (!is404) {
      if (!/<link rel="canonical" href="https:\/\/appsgard\.com\//.test(html)) err(rel, "canonical manquante");
      const alts = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
      if (alts.length !== 3) err(rel, "balises hreflang incomplètes");
      for (const [, lang, href] of alts) {
        const target = await resolveUrl(new URL(href).pathname);
        if (!target) err(rel, `hreflang ${lang} → ${href} introuvable`);
        else if (lang !== "x-default") {
          const back = [...pages.get(target).matchAll(/<link rel="alternate" hreflang="[^"]+" href="([^"]+)"/g)].map((m) => m[1]);
          const canon = pages.get(file).match(/<link rel="canonical" href="([^"]+)"/)?.[1];
          if (canon && !back.includes(canon)) err(rel, `hreflang non réciproque avec ${relative(DIST, target)}`);
        }
      }
      const og = meta(html, "property", "og:image");
      if (og?.startsWith("https://appsgard.com/") && !(await resolveUrl(new URL(og).pathname))) err(rel, `og:image ${og} introuvable`);
    }

    // CSP : aucun style inline, aucun script inline hors amorce et JSON-LD
    if (/\sstyle="/.test(html)) err(rel, "attribut style inline (bloqué par la CSP)");
    for (const m of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>/g)) {
      if (!/application\/ld\+json/.test(m[1]) && !html.includes('<script>document.documentElement.classList.add("js")</script>'))
        err(rel, "script inline non autorisé");
    }
    const inlineScripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    if (inlineScripts.some((s) => s !== 'document.documentElement.classList.add("js")')) err(rel, "script inline inattendu");

    // JSON-LD valide
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try {
        JSON.parse(m[1]);
      } catch {
        err(rel, "JSON-LD invalide");
      }
    }

    // Images : attribut alt obligatoire
    for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt="/.test(m[0])) err(rel, `image sans alt : ${m[0].slice(0, 80)}`);

    // Liens externes en nouvel onglet : rel="noopener"
    for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) if (!/rel="[^"]*noopener/.test(m[0])) err(rel, "lien _blank sans noopener");

    // Contenus interdits
    for (const [re, label] of FORBIDDEN) if (re.test(html)) err(rel, label);

    // Liens et ressources internes
    for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const url = decode(m[1]);
      if (/^(https?:|mailto:|data:)/.test(url) || url.startsWith("#")) {
        if (url.startsWith("#") && url.length > 1 && !html.includes(`id="${url.slice(1)}"`)) err(rel, `ancre ${url} introuvable`);
        if (url.startsWith("mailto:") && !/^mailto:(contact|support|privacy)@appsgard\.com/.test(url)) err(rel, `adresse non publique : ${url}`);
        continue;
      }
      const u = new URL(url, `https://appsgard.com/${rel}`);
      const target = await resolveUrl(u.pathname);
      if (!target) err(rel, `lien cassé : ${url}`);
      else if (u.hash && target.endsWith(".html") && !pages.get(target)?.includes(`id="${u.hash.slice(1)}"`)) err(rel, `ancre ${url} introuvable`);
    }
    for (const m of html.matchAll(/\ssrcset="([^"]+)"/g)) {
      for (const part of m[1].split(",")) {
        const url = part.trim().split(/\s+/)[0];
        if (!(await resolveUrl(url))) err(rel, `srcset cassé : ${url}`);
      }
    }
  }

  // ---- Invariants SEO SquadMaster (page historique) ----
  const sm = pages.get(join(DIST, "squadmaster.html"));
  if (!sm) err("squadmaster.html", "page absente — URL /squadmaster perdue !");
  else {
    const checks = [
      ["title", sm.match(/<title>([^<]*)<\/title>/)?.[1] && decode(sm.match(/<title>([^<]*)<\/title>/)[1]), SEO_FR.title],
      ["description", meta(sm, "name", "description"), SEO_FR.description],
      ["canonical", sm.match(/<link rel="canonical" href="([^"]+)"/)?.[1], SEO_FR.canonical],
      ["og:title", meta(sm, "property", "og:title"), SEO_FR.title],
      ["og:description", meta(sm, "property", "og:description"), SEO_FR.social],
      ["og:url", meta(sm, "property", "og:url"), SEO_FR.canonical],
      ["og:image", meta(sm, "property", "og:image"), SEO_FR.image],
      ["og:locale", meta(sm, "property", "og:locale"), "fr_FR"],
      ["twitter:card", meta(sm, "name", "twitter:card"), "summary_large_image"],
      ["twitter:title", meta(sm, "name", "twitter:title"), SEO_FR.title],
      ["twitter:description", meta(sm, "name", "twitter:description"), SEO_FR.social],
      ["twitter:image", meta(sm, "name", "twitter:image"), SEO_FR.image],
    ];
    for (const [k, got, want] of checks) if (got !== want) err("squadmaster.html", `${k} modifié : « ${got} »`);

    const ld = [...sm.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    if (!ld.some((o) => JSON.stringify(o) === JSON.stringify(JSONLD_FR))) err("squadmaster.html", "données structurées SoftwareApplication modifiées");

    // Comparaison avec la page historique : identité des métadonnées et présence de tous les textes.
    // Seul écart volontaire avec la page historique : SquadMaster n'est plus présenté comme
    // « open source » tant que sa licence et les ressources tierces ne sont pas clarifiées
    // (décision du 7/12/2026, voir docs/LICENCE-SQUADMASTER.md). Les mots-clés de référencement
    // (organizer Dofus Unity, Dofus Organizer, nAiO, multicompte…) sont inchangés.
    let legacy = await readFile(join(ROOT, "tests/fixtures/squadmaster-legacy.html"), "utf8");
    for (const [from, to] of LICENCE_SUBSTITUTIONS) {
      if (!legacy.includes(from)) err("tests/fixtures", `substitution introuvable : ${from}`);
      legacy = legacy.split(from).join(to);
    }
    const legacyLd = JSON.parse(legacy.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    if (JSON.stringify(legacyLd) !== JSON.stringify(JSONLD_FR)) err("squadmaster.html", "JSON-LD différent de la version historique");
    for (const [attr, name] of [["name", "description"], ["property", "og:description"], ["property", "og:title"], ["name", "twitter:description"]]) {
      if (meta(legacy, attr, name) !== meta(sm, attr, name)) err("squadmaster.html", `${name} différent de la version historique`);
    }
    const legacyMain = legacy.slice(legacy.indexOf("<main>"), legacy.indexOf("</main>"));
    const newText = textOf(sm);
    const fragments = textOf(legacyMain)
      .split(/(?<=[.?!:])\s+/)
      .map((s) => s.replace(/^[—–\s]+/, "").trim())
      .filter((s) => s.length > 30);
    let missing = 0;
    for (const f of fragments) {
      if (!newText.includes(f)) {
        missing++;
        err("squadmaster.html", `texte historique absent : « ${f.slice(0, 90)}… »`);
      }
    }
    for (const link of [
      "https://github.com/Leidvor/SquadMaster/releases/latest",
      "https://github.com/Leidvor/SquadMaster/releases",
      "https://github.com/Leidvor/SquadMaster",
      "https://discord.gg/9C4y6Tyuex",
      "https://dotnet.microsoft.com/download/dotnet/8.0",
    ]) {
      if (!sm.includes(`href="${link}"`)) err("squadmaster.html", `lien historique absent : ${link}`);
    }
    if (!sm.includes('id="btn-download"') || !sm.includes('id="release-tag"')) err("squadmaster.html", "bouton de téléchargement dynamique absent");
    console.log(`  SquadMaster : ${fragments.length - missing}/${fragments.length} fragments de texte historiques retrouvés`);
  }

  // ---- Fichiers techniques ----
  const sitemap = await readFile(join(DIST, "sitemap.xml"), "utf8");
  for (const u of ["https://appsgard.com/</loc>", "https://appsgard.com/squadmaster</loc>"]) if (!sitemap.includes(u)) err("sitemap.xml", `URL historique absente : ${u}`);
  for (const m of sitemap.matchAll(/<loc>https:\/\/appsgard\.com([^<]*)<\/loc>/g)) if (!(await resolveUrl(m[1]))) err("sitemap.xml", `URL inexistante : ${m[1]}`);
  const robots = await readFile(join(DIST, "robots.txt"), "utf8");
  if (!robots.includes("Sitemap: https://appsgard.com/sitemap.xml") || /Disallow:\s*\/\s*$/m.test(robots)) err("robots.txt", "contenu inattendu");
  for (const f of ["Logo_v4.png", "Banniere_v1.png", "404.html", "_headers", "favicon.ico", "site.webmanifest", ".well-known/security.txt"]) {
    if (!(await exists(join(DIST, f)))) err(f, "fichier attendu absent");
  }

  for (const w of warnings) console.log(`  ⚠ ${w}`);
  if (errors.length) {
    for (const e of errors) console.log(`  ✗ ${e}`);
    console.log(`\n✗ ${errors.length} erreur(s), ${warnings.length} avertissement(s) sur ${pages.size} pages`);
    process.exit(1);
  }
  console.log(`✓ ${pages.size} pages vérifiées — 0 erreur, ${warnings.length} avertissement(s)`);
}

main();
