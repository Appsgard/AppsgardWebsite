#!/usr/bin/env node
// Serveur de prévisualisation local reproduisant le comportement de Netlify :
// URL sans extension (/squadmaster → squadmaster.html), /dossier/ → index.html,
// 404.html, en-têtes de dist/_headers (CSP comprise) et redirections de netlify.toml.
//   npm run build && npm run serve   →   http://localhost:8080
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const DIST = fileURLToPath(new URL("../dist/", import.meta.url));
const TOML = fileURLToPath(new URL("../netlify.toml", import.meta.url));
const PORT = Number(process.env.PORT || 8080);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

async function loadHeaders() {
  const rules = [];
  let current = null;
  const text = await readFile(join(DIST, "_headers"), "utf8").catch(() => "");
  for (const line of text.split("\n")) {
    if (!line.trim() || line.startsWith("#")) continue;
    if (!line.startsWith(" ")) {
      current = { pattern: line.trim(), headers: {} };
      rules.push(current);
    } else if (current) {
      const i = line.indexOf(":");
      current.headers[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
  }
  return rules;
}

async function loadRedirects() {
  const text = await readFile(TOML, "utf8").catch(() => "");
  const out = [];
  for (const block of text.split("[[redirects]]").slice(1)) {
    const from = block.match(/from\s*=\s*"([^"]+)"/)?.[1];
    const to = block.match(/to\s*=\s*"([^"]+)"/)?.[1];
    const status = Number(block.match(/status\s*=\s*(\d+)/)?.[1] ?? 301);
    if (from && to) out.push({ from, to, status });
  }
  return out;
}

const match = (pattern, path) =>
  pattern.endsWith("*") ? path.startsWith(pattern.slice(0, -1)) : pattern === path;

async function exists(p) {
  try {
    return (await stat(p)).isFile();
  } catch {
    return false;
  }
}

async function resolve(path) {
  const safe = normalize(decodeURIComponent(path)).replace(/^(\.\.[/\\])+/, "");
  const base = join(DIST, safe);
  if (!base.startsWith(DIST.slice(0, -1))) return null;
  if (safe.endsWith("/")) return (await exists(join(base, "index.html"))) ? join(base, "index.html") : null;
  if (await exists(base)) return base;
  if (await exists(`${base}.html`)) return `${base}.html`;
  return null;
}

const headerRules = await loadHeaders();
const redirects = await loadRedirects();

createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  let path = url.pathname;

  const extraHeaders = {};
  for (const rule of headerRules) if (match(rule.pattern, path)) Object.assign(extraHeaders, rule.headers);

  let file = await resolve(path);
  if (!file) {
    const r = redirects.find((r) => match(r.from, path));
    if (r) {
      const to = r.from.endsWith("*") ? r.to.replace(":splat", path.slice(r.from.length - 1)) : r.to;
      res.writeHead(r.status, { Location: to });
      return res.end();
    }
    // Netlify : /en → /en/ si le dossier possède un index
    if (!path.endsWith("/") && (await exists(join(DIST, path, "index.html")))) {
      res.writeHead(301, { Location: `${path}/` });
      return res.end();
    }
  }
  const status = file ? 200 : 404;
  if (!file) file = join(DIST, "404.html");
  const body = await readFile(file);
  res.writeHead(status, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream", ...extraHeaders });
  res.end(body);
}).listen(PORT, () => console.log(`Prévisualisation : http://localhost:${PORT}`));
