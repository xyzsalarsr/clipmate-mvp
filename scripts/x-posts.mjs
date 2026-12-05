// Renders the X (Twitter) launch images into producthunt/x/ (1600x900, 2x).
//   node scripts/x-posts.mjs
import { chromium } from "playwright-core";
import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import { siInstagram, siTiktok, siYoutube } from "simple-icons";

const ROOT = resolve(".");
const OUT = join(ROOT, "producthunt", "x");
mkdirSync(OUT, { recursive: true });
const f = (p) => pathToFileURL(join(ROOT, p)).href;

const EDGE = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
].find((p) => existsSync(p));

const icon = (si, size = 30) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true"><path d="${si.path}"/></svg>`;

const BASE = `
@font-face { font-family: Geist; src: url("${f("assets/fonts/Geist-Regular.ttf")}"); font-weight: 400; }
@font-face { font-family: Geist; src: url("${f("assets/fonts/Geist-Medium.ttf")}"); font-weight: 500; }
@font-face { font-family: Geist; src: url("${f("assets/fonts/Geist-SemiBold.ttf")}"); font-weight: 600; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 1600px; height: 900px; }
body { font-family: Geist, system-ui, sans-serif; color: #0a1b33; overflow: hidden; position: relative;
  background: radial-gradient(900px 600px at 0% 0%, #b9d6ff 0%, transparent 60%),
              radial-gradient(800px 600px at 100% 100%, #ffd9c4 0%, transparent 60%), #f3f7fe; }
.hl { color: #2e7cf6; }
.brand { display: flex; align-items: center; gap: 16px; font-size: 40px; font-weight: 600; letter-spacing: -1.2px; }
.brand img { width: 56px; height: 56px; }
.brand .dot { color: #2e7cf6; }
.pill { display: inline-flex; align-items: center; gap: 12px; background: rgba(255,255,255,.9); border-radius: 999px;
  padding: 10px 22px 10px 10px; font-size: 24px; font-weight: 500; box-shadow: 0 8px 24px rgba(31,95,214,.12); }
.pill b { background: #2e7cf6; color: #fff; border-radius: 999px; padding: 6px 14px; font-weight: 600; font-size: 20px; }
.card { background: #fff; border-radius: 28px; box-shadow: 0 30px 70px rgba(31,95,214,.18); border: 2px solid #fff; overflow: hidden; }
.muted { color: #5b6b85; }
.plat { display: flex; gap: 14px; }
.plat span { display: inline-flex; align-items: center; gap: 10px; background: #fff; border-radius: 999px; padding: 12px 20px;
  font-size: 22px; font-weight: 500; color: #33415c; box-shadow: 0 6px 18px rgba(31,95,214,.10); }
`;

const LOGO = `<div class="brand"><img src="${f("public/logo.svg")}" alt=""><span>clipmate<span class="dot">.</span></span></div>`;
const PLATS = `<div class="plat"><span>${icon(siYoutube, 26)} YouTube</span><span>${icon(siTiktok, 26)} TikTok</span><span>${icon(siInstagram, 26)} Instagram</span></div>`;

const pages = {
  // Post 1: launching tomorrow
  "1-launching-tomorrow": `
<div style="position:absolute;inset:0;padding:90px 110px;display:flex;flex-direction:column;justify-content:space-between">
  ${LOGO}
  <div>
    <div class="pill"><b>Tomorrow</b> Launching on Product Hunt</div>
    <h1 style="margin-top:34px;font-size:100px;line-height:1.0;letter-spacing:-4px;font-weight:600">Turn your podcast into<br>clips that <span class="hl">bring in leads.</span></h1>
    <p class="muted" style="margin-top:30px;font-size:32px">A real editor. 9:16 shorts. First clips in 3 business days.</p>
  </div>
  ${PLATS}
</div>`,

  // Post 2: the result, with the YouTube Studio screenshot
  "2-result-2-4m-views": `
<div style="position:absolute;inset:0;padding:80px 90px;display:grid;grid-template-columns:560px 1fr;gap:60px;align-items:center">
  <div style="display:flex;flex-direction:column;gap:34px">
    ${LOGO}
    <h1 style="font-size:76px;line-height:1.02;letter-spacing:-3px;font-weight:600">One moment.<br><span class="hl">One Short.</span></h1>
    <div style="display:flex;gap:18px">
      <div style="background:#2e7cf6;color:#fff;border-radius:22px;padding:22px 26px;flex:1"><div style="font-size:56px;font-weight:600;letter-spacing:-2px">2.4M</div><div style="font-size:20px;opacity:.9">views</div></div>
      <div style="background:#2e7cf6;color:#fff;border-radius:22px;padding:22px 26px;flex:1"><div style="font-size:56px;font-weight:600;letter-spacing:-2px">+1.7K</div><div style="font-size:20px;opacity:.9">subscribers</div></div>
    </div>
    <p class="muted" style="font-size:26px;line-height:1.4">Picked by a human editor from one long video.</p>
  </div>
  <div class="card" style="background:#0f0f0f"><img src="${f("public/work/motive-short-analytics.webp")}" style="display:block;width:100%"></div>
</div>`,

  // Post 3: behind the scenes, the night before
  "3-night-before-launch": `
<div style="position:absolute;inset:0;padding:90px 110px;display:grid;grid-template-columns:600px 1fr;gap:50px;align-items:center">
  <div style="display:flex;flex-direction:column;gap:34px">
    ${LOGO}
    <h1 style="font-size:84px;line-height:1.02;letter-spacing:-3.5px;font-weight:600">Last night<br><span class="hl">before launch.</span></h1>
    <div style="display:grid;gap:16px;font-size:30px;font-weight:500">
      ${["Site built", "Checkout set up", "Every line of copy written", "Launch images made"].map((t) => `<div style="display:flex;align-items:center;gap:16px"><span style="width:40px;height:40px;border-radius:50%;background:#2e7cf6;color:#fff;display:grid;place-items:center;font-size:24px">✓</span>${t}</div>`).join("")}
    </div>
  </div>
  <div style="position:relative;height:640px">
    <div class="card" style="position:absolute;width:640px;top:10px;left:40px;transform:rotate(-5deg)"><img src="${f("producthunt/03-plans.png")}" style="display:block;width:100%"></div>
    <div class="card" style="position:absolute;width:640px;top:250px;left:180px;transform:rotate(4deg)"><img src="${f("producthunt/02-hero.png")}" style="display:block;width:100%"></div>
  </div>
</div>`,

  // Launch post: live now
  "4-live-on-product-hunt": `
<div style="position:absolute;inset:0;padding:80px 90px;display:grid;grid-template-columns:640px 1fr;gap:50px;align-items:center">
  <div style="display:flex;flex-direction:column;gap:30px">
    ${LOGO}
    <div class="pill" style="align-self:flex-start"><b style="background:#ff6154">Live now</b> on Product Hunt</div>
    <h1 style="font-size:80px;line-height:1.02;letter-spacing:-3px;font-weight:600">Turn your podcast into clips that <span class="hl">bring in leads.</span></h1>
    <p class="muted" style="font-size:28px">Try one clip for <b style="color:#0a1b33">$49</b>. First clips in 3 business days.</p>
    <div style="font-size:28px;font-weight:600;color:#2e7cf6">clipmate.studio</div>
  </div>
  <div class="card"><img src="${f("producthunt/01-cover.png")}" style="display:block;width:100%"></div>
</div>`,
};

const browser = await chromium.launch({ executablePath: EDGE, headless: true });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 });
for (const [name, body] of Object.entries(pages)) {
  const file = join(OUT, `${name}.html`);
  writeFileSync(file, `<!doctype html><html><head><meta charset="utf-8"><style>${BASE}</style></head><body>${body}</body></html>`);
  await page.goto(pathToFileURL(file).href, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.screenshot({ path: join(OUT, `${name}.png`) });
  console.log("wrote", join(OUT, `${name}.png`));
}
await browser.close();
