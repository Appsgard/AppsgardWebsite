// Audit Lighthouse (mobile, throttling simulé) — performance, accessibilité, bonnes pratiques, SEO.
//   node lighthouse.mjs [baseUrl]
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const base = process.argv[2] || "http://localhost:8080";
const pages = ["/", "/lebanc", "/squadmaster", "/en/", "/support"];
const chromePath = process.env.CHROME_PATH || require("playwright").chromium.executablePath();

const chrome = await chromeLauncher.launch({ chromePath, chromeFlags: ["--headless=new", "--no-sandbox"] });
const rows = [];
for (const p of pages) {
  const { lhr } = await lighthouse(base + p, { port: chrome.port, output: "json", logLevel: "error", onlyCategories: ["performance", "accessibility", "best-practices", "seo"] });
  const s = (k) => Math.round(lhr.categories[k].score * 100);
  rows.push({ page: p, perf: s("performance"), a11y: s("accessibility"), bp: s("best-practices"), seo: s("seo"), LCP: lhr.audits["largest-contentful-paint"].displayValue, CLS: lhr.audits["cumulative-layout-shift"].displayValue, TBT: lhr.audits["total-blocking-time"].displayValue, poids: lhr.audits["total-byte-weight"].displayValue });
  for (const [k, cat] of Object.entries(lhr.categories)) {
    if (k === "performance") continue;
    for (const ref of cat.auditRefs) {
      const a = lhr.audits[ref.id];
      if (ref.weight > 0 && a.score !== null && a.score < 1) console.log(`  ${p} [${k}] ${a.id}: ${a.title}`);
    }
  }
}
await chrome.kill();
console.table(rows);
