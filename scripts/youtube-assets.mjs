// Renders the YouTube channel images into assets/youtube/:
//   banner-2560x1440.png (text kept inside the 1546x423 safe area)
//   avatar-800.png
// Usage: node scripts/youtube-assets.mjs
import { chromium } from "playwright-core";
import { readFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const OUT = join(ROOT, "assets", "youtube");
const EDGE = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
].find((p) => existsSync(p));

const b64 = (buf) => buf.toString("base64");
const font = async (w) => b64(await readFile(join(ROOT, "assets/fonts", `Geist-${w}.ttf`)));
const logo = `data:image/svg+xml;base64,${b64(await readFile(join(ROOT, "public/logo.svg")))}`;
const [fR, fS] = await Promise.all([font("Regular"), font("SemiBold")]);

const css = `
@font-face{font-family:G;src:url(data:font/ttf;base64,${fR});font-weight:400}
@font-face{font-family:G;src:url(data:font/ttf;base64,${fS});font-weight:600}
*{box-sizing:border-box;margin:0}
body{font-family:G,sans-serif;color:#0a1b33;position:relative;overflow:hidden}
.blob{position:absolute;border-radius:50%;filter:blur(120px)}
.hl{color:#2e7cf6}`;

const banner = `<!doctype html><html><head><style>${css}
html,body{width:2560px;height:1440px;background:linear-gradient(160deg,#dfeaff 0%,#f3f7fe 55%,#ffe6d6 100%)}
.safe{position:absolute;left:507px;top:508px;width:1546px;height:423px;display:flex;align-items:center;justify-content:space-between;gap:60px}
</style></head><body>
<div class="blob" style="width:1200px;height:1200px;background:#a9cbff;top:-500px;left:-300px;opacity:.8"></div>
<div class="blob" style="width:1100px;height:1100px;background:#ffd2b8;bottom:-500px;right:-300px;opacity:.8"></div>
<div class="safe">
  <div style="display:flex;align-items:center;gap:36px">
    <img src="${logo}" style="width:170px;height:170px">
    <div>
      <div style="font-size:84px;font-weight:600;letter-spacing:-.04em;line-height:1">Clipmate Studio</div>
      <div style="font-size:40px;color:#62748c;margin-top:18px">Podcast clips that bring in leads</div>
    </div>
  </div>
  <div style="text-align:right;font-size:36px;line-height:1.5;color:#0a1b33">
    <div>Human-edited shorts for</div>
    <div class="hl" style="font-weight:600">founders &amp; B2B podcasts</div>
    <div style="color:#62748c;font-size:30px;margin-top:8px">clipmate.studio</div>
  </div>
</div></body></html>`;

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: EDGE, headless: true });
const p1 = await browser.newPage({ viewport: { width: 2560, height: 1440 } });
await p1.setContent(banner, { waitUntil: "load" });
await p1.screenshot({ path: join(OUT, "banner-2560x1440.png") });
const p2 = await browser.newPage({ viewport: { width: 800, height: 800 } });
await p2.setContent(`<html><body style="margin:0;background:#fff"><img src="${logo}" style="width:800px;height:800px;display:block"></body></html>`);
await p2.screenshot({ path: join(OUT, "avatar-800.png") });
await browser.close();
console.log("wrote assets/youtube/banner-2560x1440.png, assets/youtube/avatar-800.png");
