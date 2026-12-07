// Copie de dist/ avec des chemins relatifs, pour une prévisualisation hors Netlify
// (artefact privé, ouverture par fichier). Ne sert jamais à la production.
//   node scripts/preview-relative.mjs [sortie=preview/site]
import { readdir, readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, relative, dirname, posix } from "node:path";

const DIST = "dist";
const OUT = process.argv[2] || "preview/site";

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

function target(path) {
  if (path === "/" || path.endsWith("/")) return path + "index.html";
  if (posix.extname(path)) return path;
  if (existsSync(join(DIST, path + ".html"))) return path + ".html";
  if (existsSync(join(DIST, path, "index.html"))) return path + "/index.html";
  return path;
}

function rel(fromFile, url) {
  const m = url.match(/^([^?#]*)([?#].*)?$/);
  const t = target(m[1]).slice(1);
  let r = posix.relative(posix.dirname(fromFile), t) || posix.basename(t);
  return r + (m[2] || "");
}

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });
await cp(DIST, OUT, { recursive: true, filter: (src) => !/[\\/](_headers|sitemap\.xml|robots\.txt|og|Logo_v4\.png|Banniere_v1\.png)$/.test(src) });
for (const f of await walk(OUT)) {
  const file = relative(OUT, f).split("\\").join("/");
  if (f.endsWith(".html")) {
    let s = await readFile(f, "utf8");
    s = s.replace(/(\s(?:href|src|content)=")(\/(?!\/)[^"]*)"/g, (all, a, u) => (a.includes("content") ? all : `${a}${rel(file, u)}"`));
    s = s.replace(/(\ssrcset=")([^"]*)"/g, (_, a, v) => a + v.split(",").map((part) => part.trim().replace(/^(\/\S+)/, (u) => rel(file, u))).join(", ") + '"');
    s = s.replace("<head>", '<head>\n<meta name="robots" content="noindex" />\n<meta name="claude:search" content="Prévisualisation privée de la refonte du site vitrine Appsgard, éditeur de logiciels et d\'applications. Pages bilingues français et anglais sur les produits LeBanc, LeParvis, Lorkan et SquadMaster, dans une identité noir et or." />');
    await writeFile(f, s);
  } else if (f.endsWith(".css")) {
    let s = await readFile(f, "utf8");
    s = s.replace(/url\((["']?)(\/[^)"']+)\1\)/g, (_, q, u) => `url(${q}${rel(file, u)}${q})`);
    await writeFile(f, s);
  }
}
console.log(`✓ Prévisualisation relative dans ${OUT}/`);
