// Audit d'accessibilité axe-core (WCAG 2.2 A/AA) sur toutes les pages, en mobile et bureau.
//   node a11y.cjs [baseUrl]
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const axeSource = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

const base = process.argv[2] || "http://localhost:8080";
const pages = ["/", "/en/", "/produits", "/en/products", "/lebanc", "/en/lebanc", "/leparvis", "/lorkan", "/squadmaster", "/en/squadmaster", "/a-propos", "/contact", "/support", "/en/support", "/mentions-legales", "/confidentialite", "/404"];

(async () => {
  const browser = await chromium.launch();
  let total = 0;
  for (const vp of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    const ctx = await browser.newContext({ viewport: vp, reducedMotion: "reduce", bypassCSP: true });
    for (const p of pages) {
      const page = await ctx.newPage();
      await page.goto(base + p, { waitUntil: "networkidle" });
      await page.addScriptTag({ content: axeSource });
      const res = await page.evaluate(() => axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] }));
      for (const v of res.violations) {
        total++;
        console.log(`✗ [${vp.width}] ${p} ${v.id} (${v.impact}) : ${v.help}`);
        for (const n of v.nodes.slice(0, 3)) console.log(`    ${n.target.join(" ")} — ${n.failureSummary.split("\n")[1] || ""}`);
      }
      await page.close();
    }
    await ctx.close();
  }
  await browser.close();
  console.log(total ? `${total} violation(s)` : `✓ axe-core : 0 violation WCAG 2.2 AA sur ${pages.length} pages × 2 formats`);
  process.exit(total ? 1 : 0);
})();
