// Contrôles WCAG 2.2 que axe-core ne couvre pas (ou partiellement) :
//   2.4.11 Focus non masqué (en-tête collant), 2.5.8 Taille des cibles (24×24 px),
//   3.2.6 Aide cohérente (liens Contact/Support au même endroit), 1.4.10 Redistribution (320 px).
//   node wcag22.cjs [baseUrl]
const { chromium } = require("playwright");

const base = process.argv[2] || "http://localhost:8080";
const pages = ["/", "/en/", "/produits", "/lebanc", "/leparvis", "/lorkan", "/squadmaster", "/en/squadmaster", "/a-propos", "/contact", "/support", "/mentions-legales", "/confidentialite", "/404"];

(async () => {
  const browser = await chromium.launch();
  let errors = 0;
  const fail = (m) => { errors++; console.log("✗ " + m); };
  const helpSignatures = new Set();

  for (const vp of [{ width: 320, height: 640 }, { width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    const ctx = await browser.newContext({ viewport: vp, reducedMotion: "reduce" });
    for (const p of pages) {
      const page = await ctx.newPage();
      await page.goto(base + p, { waitUntil: "networkidle" });

      // 1.4.10 — pas de défilement horizontal
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (overflow > 0) fail(`[${vp.width}] ${p} 1.4.10 débordement horizontal de ${overflow}px`);

      // 2.5.8 — cibles d'au moins 24×24 px (hors liens dans un texte : exception « inline »)
      const small = await page.evaluate(() => {
        const out = [];
        for (const el of document.querySelectorAll("a[href], button, summary, input, select, textarea")) {
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          if (!r.width || !r.height || cs.visibility === "hidden") continue;
          const inline = cs.display === "inline" && el.closest("p, li, dd, td, figcaption, .prose, .callout");
          if (inline) continue;
          if (r.width < 24 || r.height < 24) out.push(`${el.tagName.toLowerCase()} « ${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 40)} » ${Math.round(r.width)}×${Math.round(r.height)}`);
        }
        return out;
      });
      for (const s of small) fail(`[${vp.width}] ${p} 2.5.8 cible trop petite : ${s}`);

      // 2.4.11 — chaque élément focalisé reste au moins partiellement visible sous l'en-tête collant
      const steps = await page.evaluate(() => document.querySelectorAll("a[href], button, summary, input, [tabindex='0']").length);
      for (let i = 0; i < Math.min(steps, 80); i++) {
        await page.keyboard.press("Tab");
        const r = await page.evaluate(() => {
          const el = document.activeElement;
          if (!el || el === document.body) return null;
          if (el.closest(".site-header")) return { skip: true };
          const b = el.getBoundingClientRect();
          // Masqué si aucun point (centre, coins) de l'élément n'est au premier plan.
          const pts = [...el.getClientRects()].flatMap((f) => [[f.left + f.width / 2, f.top + f.height / 2], [f.left + 2, f.top + 2], [f.right - 2, f.bottom - 2]]);
          const visible = pts.some(([x, y]) => { const hit = document.elementFromPoint(x, y); return hit && (hit === el || el.contains(hit)); });
          const inView = b.bottom > 0 && b.top < innerHeight;
          return { hidden: inView && !visible, text: (el.textContent || "").trim().slice(0, 40) };
        });
        if (!r || r.skip) continue;
        if (r.hidden) fail(`[${vp.width}] ${p} 2.4.11 focus masqué par l'en-tête : « ${r.text} »`);
      }

      // 3.2.6 — mécanismes d'aide (Contact, Support) présents et dans le même ordre
      const sig = await page.evaluate(() => [...document.querySelectorAll("footer a")].map((a) => a.getAttribute("href")).filter((h) => /contact|support/.test(h)).join(" "));
      if (!/contact/.test(sig) || !/support/.test(sig)) fail(`[${vp.width}] ${p} 3.2.6 liens d'aide absents du pied de page`);
      if (!p.startsWith("/en/")) helpSignatures.add(sig);
      await page.close();
    }
    await ctx.close();
  }
  if (helpSignatures.size > 1) fail(`3.2.6 ordre des liens d'aide incohérent : ${[...helpSignatures].join(" | ")}`);
  await browser.close();
  console.log(errors ? `${errors} problème(s)` : `✓ WCAG 2.2 (2.4.11, 2.5.8, 3.2.6, 1.4.10) : aucun problème sur ${pages.length} pages × 3 formats`);
  process.exit(errors ? 1 : 0);
})();
