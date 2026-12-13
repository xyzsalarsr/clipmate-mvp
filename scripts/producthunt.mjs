// Builds the Product Hunt gallery (1270x760 @2x) and thumbnail (240x240)
// from the running site. Usage:  npm run dev  (in another terminal), then
//   node scripts/producthunt.mjs [http://localhost:3000]
// Output: producthunt/*.png
import { chromium } from "playwright-core";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";

const SITE = process.argv[2] || "http://localhost:3000";
const OUT = join(process.cwd(), "producthunt");
const EDGE = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "/opt/pw-browsers/chromium",
].find((p) => existsSync(p));

const b64 = (buf) => buf.toString("base64");
const font = async (w) => b64(await readFile(join(process.cwd(), "assets/fonts", `Geist-${w}.ttf`)));
const logoSvg = await readFile(join(process.cwd(), "public/logo.svg"), "utf8");
const logo = `data:image/svg+xml;base64,${b64(Buffer.from(logoSvg))}`;
const [fR, fM, fS] = await Promise.all([font("Regular"), font("Medium"), font("SemiBold")]);

const baseCss = `
@font-face{font-family:G;src:url(data:font/ttf;base64,${fR});font-weight:400}
@font-face{font-family:G;src:url(data:font/ttf;base64,${fM});font-weight:500}
@font-face{font-family:G;src:url(data:font/ttf;base64,${fS});font-weight:600}
*{box-sizing:border-box;margin:0}
html,body{width:1270px;height:760px;overflow:hidden}
body{font-family:G,sans-serif;color:#0a1b33;position:relative;
  background:linear-gradient(160deg,#dfeaff 0%,#f3f7fe 55%,#ffe6d6 100%)}
.blob{position:absolute;border-radius:50%;filter:blur(70px)}
.b1{width:620px;height:620px;background:#a9cbff;top:-300px;left:-200px;opacity:.8}
.b2{width:560px;height:560px;background:#ffd2b8;bottom:-320px;right:-180px;opacity:.8}
.b3{width:380px;height:380px;background:#c8d9ff;top:180px;left:45%;opacity:.5}
.brand{display:flex;align-items:center;gap:10px;font-weight:600;font-size:24px;letter-spacing:-.03em}
.brand img{width:34px;height:34px}.dot{color:#2e7cf6}
.eyebrow{font-size:14px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#2e7cf6}
h1{font-weight:600;letter-spacing:-.045em;line-height:1.02}
.hl{color:#2e7cf6}
.muted{color:#62748c}
.window{position:absolute;left:50%;transform:translateX(-50%);width:1080px;border-radius:18px;overflow:hidden;
  background:#fff;box-shadow:0 30px 80px rgba(31,95,214,.25),0 0 0 1px rgba(255,255,255,.9)}
.bar{height:38px;display:flex;align-items:center;gap:8px;padding:0 16px;background:#f4f7fc;border-bottom:1px solid #e3ebf7}
.bar i{width:11px;height:11px;border-radius:50%;background:#d5deea}
.bar span{margin-left:18px;font-size:13px;color:#62748c;background:#fff;border-radius:7px;padding:4px 14px}
.window img.shot{display:block;width:100%}
`;

const page = (inner) => `<!doctype html><html><head><style>${baseCss}</style></head><body>
<div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>${inner}</body></html>`;

const framed = (eyebrow, title, shot, top = 210) =>
  page(`
  <div style="position:absolute;top:56px;left:0;right:0;text-align:center">
    <div class="eyebrow">${eyebrow}</div>
    <h1 style="font-size:54px;margin-top:14px">${title}</h1>
  </div>
  <div class="window" style="top:${top}px">
    <div class="bar"><i></i><i></i><i></i><span>clipmate.studio</span></div>
    <img class="shot" src="data:image/png;base64,${shot}">
  </div>`);

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: EDGE, headless: true });

// ---------- 1) screenshots of the real site ----------
const site = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
await site.goto(SITE, { waitUntil: "networkidle" });
await site.addStyleTag({
  content: `*,*::before,*::after{animation-play-state:paused!important;transition:none!important}
  html{scroll-behavior:auto!important}`,
});
await site.evaluate(async () => {
  await document.fonts.ready;
  const imgs = [...document.images];
  imgs.forEach((i) => (i.loading = "eager"));
  await Promise.all(imgs.map((i) => (i.complete && i.naturalWidth ? null : new Promise((r) => { i.onload = i.onerror = r; }))));
});
await site.waitForTimeout(800);

const shot = async (selector, opts = {}) => {
  const el = site.locator(selector).first();
  await el.scrollIntoViewIfNeeded();
  await site.waitForTimeout(400);
  return b64(await el.screenshot(opts));
};
const hideNav = (on) => site.evaluate((v) => (document.querySelector(".nav").style.visibility = v ? "hidden" : ""), on);

await site.evaluate(() => window.scrollTo(0, 0));
await site.waitForTimeout(400);
const heroShot = b64(await site.screenshot({ clip: { x: 0, y: 0, width: 1440, height: 900 } }));
await hideNav(true);
const heroCards = await shot(".hero-cards");
const bento = await shot("#audience + section .wrap");
const plans = await shot("#offer .plans");
const processShot = await shot("#process .process");
const founders = await shot("#founders .founders");
await site.close();

// ---------- 2) compose slides ----------
const slides = {
  "01-cover": page(`
    <div style="position:absolute;top:64px;left:0;right:0;display:flex;flex-direction:column;align-items:center;text-align:center">
      <div class="brand"><img src="${logo}"><span>clipmate<span class="dot">.</span></span></div>
      <h1 style="font-size:72px;margin-top:34px">Turn your podcast into clips<br>that <span class="hl">bring in leads.</span></h1>
      <p class="muted" style="font-size:24px;margin-top:22px">A real editor picks the moments your buyers care about. Shorts for YouTube, TikTok and Instagram.</p>
      <div style="display:flex;gap:12px;margin-top:30px">
        ${[["Pilot", "$24.99"], ["Growth", "$390/mo"], ["Scale", "$790/mo"]].map(([n, p], i) =>
          `<div style="padding:12px 22px;border-radius:999px;font-size:19px;font-weight:500;${i === 2 ? "background:#2e7cf6;color:#fff" : "background:rgba(255,255,255,.85);box-shadow:0 6px 20px rgba(31,95,214,.12)"}">${n} <b style="font-weight:600">${p}</b></div>`).join("")}
      </div>
    </div>
    <img src="data:image/png;base64,${heroCards}" style="position:absolute;left:50%;transform:translateX(-50%);top:520px;width:1100px;border-radius:22px">`),
  "02-hero": framed("Clipmate", 'One episode in. <span class="hl">Clips that sell out.</span>', heroShot),
  "03-plans": framed("Plans", 'Start with one clip. <span class="hl">Scale when it works.</span>', plans, 200),
  "04-editor": framed("Judgment, not volume", 'We find the moments <span class="hl">that sell.</span>', bento),
  "05-process": framed("How it works", 'Ready to post in <span class="hl">4 simple steps.</span>', processShot),
  "06-founders": framed("Made by creators", 'Made by creators. <span class="hl">For founders.</span>', founders, 300),
};

const comp = await browser.newPage({ viewport: { width: 1270, height: 760 }, deviceScaleFactor: 2 });
for (const [name, html] of Object.entries(slides)) {
  await comp.setContent(html, { waitUntil: "load" });
  await comp.evaluate(() => document.fonts.ready);
  await comp.screenshot({ path: join(OUT, `${name}.png`) });
  console.log("wrote", `producthunt/${name}.png`);
}

// ---------- 3) thumbnail 240x240 ----------
const thumb = await browser.newPage({ viewport: { width: 240, height: 240 }, deviceScaleFactor: 1 });
await thumb.setContent(`<html><body style="margin:0;width:240px;height:240px;background:transparent">
  <img src="${logo}" style="width:240px;height:240px;display:block"></body></html>`);
await thumb.screenshot({ path: join(OUT, "thumbnail-240.png"), omitBackground: true });
const thumbBig = await browser.newPage({ viewport: { width: 600, height: 600 }, deviceScaleFactor: 1 });
await thumbBig.setContent(`<html><body style="margin:0"><img src="${logo}" style="width:600px;height:600px;display:block"></body></html>`);
await thumbBig.screenshot({ path: join(OUT, "logo-600.png"), omitBackground: true });
console.log("wrote producthunt/thumbnail-240.png, producthunt/logo-600.png");

await browser.close();
await writeFile(join(OUT, "README.md"), `Product Hunt assets. Regenerate with: node scripts/producthunt.mjs\n`);
