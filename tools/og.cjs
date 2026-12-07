// Génère les images Open Graph 1200×630 (à lancer manuellement, résultat versionné dans public/og/).
//   node tools/og.cjs
const { chromium } = require(process.env.PW || "playwright");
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
  "appsgard-en": `
  <style>${base}
  body{background:radial-gradient(700px 420px at 75% 40%,rgba(229,184,75,.22),transparent 70%),#08090d;color:#efeae0}
  .em{width:330px;height:330px;flex:none}
  h1{font-family:Cinzel;font-weight:600;letter-spacing:.12em;font-size:84px;color:#f0cd72}
  .tag{color:#bdb6a8;font-size:30px;font-family:DM}
  .slogan{margin-top:34px;font-family:Cinzel;letter-spacing:.22em;font-size:21px;color:#e5b84b}
  .line{height:1px;width:420px;margin-top:30px;background:linear-gradient(90deg,#e5b84b,transparent)}
  </style>
  <img class="em" src="${img("emblem-512.png")}">
  <div><h1>APPSGARD</h1><div class="line"></div><p class="tag">Publisher of software, applications<br>and digital platforms</p><p class="slogan">TECH FROM THE REALM OF THE GODS</p></div>`,
  lorkan: `
  <style>${base}
  body{background:radial-gradient(640px 420px at 28% 50%,rgba(36,86,160,.35),transparent 70%),#031226;color:#f2ede3}
  .tag{color:#c4bdaf}
  .by{color:#e6b345}
  .st{display:inline-block;margin-top:30px;padding:8px 18px;border:2px solid #e6b345;border-radius:99px;font-weight:700;font-size:20px;color:#f0cd72}
  </style>
  ${fs.readFileSync(path.join(root, "tools/sources/lorkan-logo.svg"), "utf8").replace('role="img" aria-label="LORKAN"', 'width="260" height="260" style="flex:none;box-shadow:0 20px 60px rgba(0,0,0,.6);border-radius:48px"')}
  <div><h1>Lorkan</h1><p class="tag">L'orchestration intelligente,<br>du local au cloud</p><span class="st">R&amp;D interne · Non commercialisé</span></div>
  <div class="by"><img src="${img("emblem-128.png")}">APPSGARD</div>`,
  "lorkan-en": `
  <style>${base}
  body{background:radial-gradient(640px 420px at 28% 50%,rgba(36,86,160,.35),transparent 70%),#031226;color:#f2ede3}
  .tag{color:#c4bdaf}
  .by{color:#e6b345}
  .st{display:inline-block;margin-top:30px;padding:8px 18px;border:2px solid #e6b345;border-radius:99px;font-weight:700;font-size:20px;color:#f0cd72}
  </style>
  ${fs.readFileSync(path.join(root, "tools/sources/lorkan-logo.svg"), "utf8").replace('role="img" aria-label="LORKAN"', 'width="260" height="260" style="flex:none;box-shadow:0 20px 60px rgba(0,0,0,.6);border-radius:48px"')}
  <div><h1>Lorkan</h1><p class="tag">Intelligent orchestration,<br>from local to cloud</p><span class="st">Internal R&amp;D · Not commercialised</span></div>
  <div class="by"><img src="${img("emblem-128.png")}">APPSGARD</div>`,
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  fs.mkdirSync(path.join(root, "public/og"), { recursive: true });
  for (const [name, body] of Object.entries(cards).filter(([n]) => !process.env.ONLY || process.env.ONLY.split(",").includes(n))) {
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
