// Recette visuelle : captures mobile / tablette / bureau + erreurs console et violations CSP.
//   node qa/screenshots.cjs [baseUrl] [outDir]
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const base = process.argv[2] || "http://localhost:8080";
const out = process.argv[3] || path.join(__dirname, "reports", "screens");
const pages = process.env.PAGES ? process.env.PAGES.split(",") : [
  "/", "/en/", "/produits", "/lebanc", "/leparvis", "/lorkan", "/squadmaster", "/en/squadmaster",
  "/a-propos", "/contact", "/support", "/mentions-legales", "/confidentialite", "/nope",
];
const viewports = { mobile: { width: 390, height: 844 }, tablet: { width: 820, height: 1180 }, desktop: { width: 1440, height: 900 } };

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  let problems = 0;
  for (const [vpName, vp] of Object.entries(viewports)) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, reducedMotion: "reduce" });
    for (const p of pages) {
      const page = await ctx.newPage();
      const errors = [];
      page.on("console", (m) => m.type() === "error" && !(p === "/nope" && m.text().includes("404")) && errors.push(m.text())); // /nope : 404 attendue
      page.on("pageerror", (e) => errors.push(e.message));
      await page.route("https://api.github.com/**", (r) => r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ tag_name: "v2.0.0", assets: [{ name: "SquadMaster-v2.0.0-win-x64.zip", browser_download_url: "https://github.com/Leidvor/SquadMaster/releases/download/v2.0.0/SquadMaster-v2.0.0-win-x64.zip" }] }) }));
      await page.goto(base + p, { waitUntil: "networkidle" });
      // Fait défiler la page pour charger les images différées (loading="lazy") avant la capture pleine page
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
        window.scrollTo(0, 0);
      });
      await page.waitForLoadState("networkidle");
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      const name = (p === "/" ? "home" : p.replace(/\//g, "_").replace(/^_|_$/g, "")) + `-${vpName}.png`;
      await page.screenshot({ path: path.join(out, name), fullPage: true });
      if (errors.length || overflow > 0) {
        problems++;
        console.log(`✗ ${vpName} ${p}: overflow=${overflow}px errors=${JSON.stringify(errors)}`);
      }
      await page.close();
    }
    await ctx.close();
  }
  await browser.close();
  console.log(problems ? `${problems} problème(s)` : "✓ aucune erreur console, aucun débordement horizontal");
  process.exit(problems ? 1 : 0);
})();
