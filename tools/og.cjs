// Génère les images Open Graph 1200×630 (à lancer manuellement, résultat versionné dans public/og/).
//   node tools/og.cjs
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

const root = path.resolve(__dirname, "..");
const font = (f) => "file://" + path.join(root, "src/assets/fonts", f);
const img = (f) => "data:image/png;base64," + fs.readFileSync(path.join(root, "src/assets/img", f)).toString("base64");

const base = `
@font-face{font-family:Outfit;src:url(${font("outfit-latin-wght-normal.woff2")});font-weight:100 900}
@font-face{font-family:DM;src:url(${font("dm-sans-latin-wght-normal.woff2")});font-weight:100 1000}
@font-face{font-family:Cinzel;src:url(${font("cinzel-latin-600-normal.woff2")})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;font-family:DM;display:flex;align-items:center;padding:0 90px;gap:70px;position:relative}
h1{font-family:Outfit;font-weight:650;font-size:76px;letter-spacing:-.02em;line-height:1}
.tag{font-family:Outfit;font-weight:500;font-size:34px;margin-top:22px;line-height:1.2}
.by{position:absolute;left:90px;bottom:48px;font-family:Cinzel;letter-spacing:.2em;font-size:20px;display:flex;align-items:center;gap:14px}
.by img{width:40px;height:40px}
`;

const cards = {
  appsgard: `
  <style>${base}
  body{background:radial-gradient(700px 420px at 75% 40%,rgba(229,184,75,.22),transparent 70%),#08090d;color:#efeae0}
  .em{width:330px;height:330px;flex:none}
  h1{font-family:Cinzel;font-weight:600;letter-spacing:.12em;font-size:84px;color:#f0cd72}
  .tag{color:#bdb6a8;font-size:30px;font-family:DM}
  .slogan{margin-top:34px;font-family:Cinzel;letter-spacing:.22em;font-size:21px;color:#e5b84b}
  .line{height:1px;width:420px;margin-top:30px;background:linear-gradient(90deg,#e5b84b,transparent)}
  </style>
  <img class="em" src="${img("emblem-512.png")}">
  <div><h1>APPSGARD</h1><div class="line"></div><p class="tag">Éditeur de logiciels, d'applications<br>et de plateformes numériques</p><p class="slogan">TECH FROM THE REALM OF THE GODS</p></div>`,
  leparvis: `
  <style>${base}
  body{background:#f3f1ec;color:#1d2f4a}
  .tag{color:#45536a}
  .by{color:#24406b}
  .mk{flex:none}
  .st{display:inline-block;margin-top:30px;padding:8px 18px;border:2px solid #24406b;border-radius:99px;font-weight:700;font-size:20px;color:#24406b}
  </style>
  <svg class="mk" width="260" height="260" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#24406b"/><path d="M14 27 32 15l18 12" fill="none" stroke="#f3f1ec" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M19 30v13M27 30v13M37 30v13M45 30v13" stroke="#f3f1ec" stroke-width="3" stroke-linecap="round"/><path d="M14 47h36M10 52h44" stroke="#a98a52" stroke-width="3" stroke-linecap="round"/></svg>
  <div><h1>LeParvis</h1><p class="tag">Rapprocher les institutions<br>et les citoyens</p><span class="st">En développement</span></div>
  <div class="by"><img src="${img("emblem-128.png")}">APPSGARD</div>`,
  lorkan: `
  <style>${base}
  body{background:radial-gradient(600px 400px at 30% 50%,rgba(94,234,212,.16),transparent 70%),#0b1020;color:#e7ecf8}
  .tag{color:#a5b0c9}
  .by{color:#5eead4}
  .st{display:inline-block;margin-top:30px;padding:8px 18px;border:2px solid #8b7cf6;border-radius:99px;font-weight:700;font-size:20px;color:#c4b5fd}
  </style>
  <svg width="260" height="260" viewBox="0 0 64 64" style="flex:none"><rect width="64" height="64" rx="16" fill="#121a33"/><circle cx="32" cy="32" r="17" fill="none" stroke="#5eead4" stroke-opacity=".35" stroke-width="1.5"/><circle cx="32" cy="32" r="9" fill="none" stroke="#8b7cf6" stroke-width="2"/><circle cx="32" cy="32" r="3.5" fill="#5eead4"/><circle cx="32" cy="15" r="3.5" fill="#5eead4"/><circle cx="46.7" cy="40.5" r="3.5" fill="#8b7cf6"/><circle cx="17.3" cy="40.5" r="3.5" fill="#5eead4"/><path d="M32 18.5V28.5M43.7 38.7 35 33.8M20.3 38.7 29 33.8" stroke="#e7ecf8" stroke-opacity=".6" stroke-width="1.5"/></svg>
  <div><h1>Lorkan</h1><p class="tag">L'orchestration intelligente,<br>du local au cloud</p><span class="st">Recherche &amp; développement</span></div>
  <div class="by"><img src="${img("emblem-128.png")}">APPSGARD</div>`,
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  fs.mkdirSync(path.join(root, "public/og"), { recursive: true });
  for (const [name, body] of Object.entries(cards)) {
    const tmp = path.join(require("os").tmpdir(), `og-${name}.html`);
    fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8"></head><body>${body}</body></html>`);
    await page.goto("file://" + tmp, { waitUntil: "load" });
    await page.evaluate(async () => { await document.fonts.ready; return [...document.fonts].map((f) => f.status); });
    const out = path.join(root, "public/og", `${name}.png`);
    await page.screenshot({ path: out });
    console.log(out, fs.statSync(out).size);
  }
  await browser.close();
})();
