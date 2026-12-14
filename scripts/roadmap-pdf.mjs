// Renders docs/seo-roadmap.md into a styled right-to-left PDF: docs/seo-roadmap.pdf
// Usage: node scripts/roadmap-pdf.mjs
import { chromium } from "playwright-core";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const SRC = join(ROOT, "docs", "seo-roadmap.md");
const OUT = join(ROOT, "docs", "seo-roadmap.pdf");
const EDGE = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
].find((p) => existsSync(p));

const logo = `data:image/svg+xml;base64,${(await readFile(join(ROOT, "public/logo.svg"))).toString("base64")}`;
const md = (await readFile(SRC, "utf8")).replace(/\r\n/g, "\n");

// ---- Small Markdown converter for the subset this file uses ----
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function inline(s) {
  const codes = [];
  s = esc(s).replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
  s = s
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a dir="auto" href="$2">$1</a>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<span dir="ltr" class="file">$1</span>')
    .replace(/☐/g, '<span class="box"></span>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[i]}</code>`);
}

function convert(text) {
  const lines = text.split("\n");
  const out = [];
  let title = "";
  let para = [];
  const flush = () => {
    if (para.length) out.push(`<p>${inline(para.join(" "))}</p>`);
    para = [];
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("```")) {
      flush();
      const buf = [];
      while (++i < lines.length && !lines[i].startsWith("```")) buf.push(lines[i]);
      out.push(`<pre dir="ltr">${esc(buf.join("\n"))}</pre>`);
      continue;
    }
    const h = line.match(/^(#{1,4}) (.*)$/);
    if (h) {
      flush();
      if (h[1] === "#" && !title) { title = h[2]; continue; }
      const level = h[1].length;
      if (level === 2) {
        const m = h[2].match(/^([۰-۹0-9]+)\. (.*)$/);
        out.push(m
          ? `<h2><span class="num">${m[1]}</span><span>${inline(m[2])}</span></h2>`
          : `<h2><span>${inline(h[2])}</span></h2>`);
      } else out.push(`<h${level}>${inline(h[2])}</h${level}>`);
      continue;
    }
    if (line.startsWith("|")) {
      flush();
      const rows = [];
      while (i < lines.length && lines[i].startsWith("|")) rows.push(lines[i++]);
      i--;
      const cells = (r) => r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const [head, , ...body] = rows;
      out.push(
        `<table><thead><tr>${cells(head).map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>` +
          body.map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("") +
          "</tbody></table>",
      );
      continue;
    }
    if (/^(- |\d+\. )/.test(line)) {
      flush();
      const ordered = /^\d+\. /.test(line);
      const items = [];
      while (i < lines.length && (ordered ? /^\d+\. /.test(lines[i]) : lines[i].startsWith("- "))) {
        let t = lines[i++].replace(/^(- |\d+\. )/, "");
        let cls = "";
        if (t.startsWith("[ ] ")) { t = t.slice(4); cls = ' class="todo"'; }
        items.push(`<li${cls}>${inline(t)}</li>`);
      }
      i--;
      out.push(ordered ? `<ol>${items.join("")}</ol>` : `<ul>${items.join("")}</ul>`);
      continue;
    }
    if (line.trim() === "---") { flush(); continue; }
    if (!line.trim()) { flush(); continue; }
    para.push(line.trim());
  }
  flush();
  return { title, body: out.join("\n") };
}

const { title, body } = convert(md);
const today = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(new Date());

const html = `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;700;800&display=swap" rel="stylesheet">
<style>
:root{--blue:#2e7cf6;--ink:#0a1b33;--muted:#5b6b82;--line:#e3e9f2;--soft:#f3f7fe}
*{box-sizing:border-box}
@page{size:A4;margin:22mm 16mm 20mm}
@page :first{margin:0}
body{margin:0;font-family:Vazirmatn,Tahoma,sans-serif;color:var(--ink);font-size:10.5pt;line-height:1.85}
a{color:var(--blue);text-decoration:none}
strong{font-weight:700}

.cover{height:297mm;position:relative;overflow:hidden;padding:30mm 22mm;display:flex;flex-direction:column;justify-content:space-between;
  background:linear-gradient(150deg,#0b1f3f 0%,#123a7a 55%,#2e7cf6 100%);color:#fff;break-after:page}
.cover .blob{position:absolute;border-radius:50%;filter:blur(60px);opacity:.55}
.cover .b1{width:120mm;height:120mm;background:#5ea2ff;top:-30mm;left:-40mm}
.cover .b2{width:90mm;height:90mm;background:#8b5cf6;bottom:20mm;right:-30mm;opacity:.35}
.brand{display:flex;align-items:center;gap:10px;font-weight:700;font-size:15pt;direction:ltr;justify-content:flex-end;position:relative}
.brand img{width:34px;height:34px;background:#fff;border-radius:10px;padding:5px}
.cover h1{font-size:40pt;line-height:1.25;font-weight:800;margin:0 0 8mm;position:relative}
.cover h1 span{color:#9cc4ff}
.cover .sub{font-size:13pt;opacity:.85;max-width:140mm;position:relative}
.pills{display:flex;flex-wrap:wrap;gap:8px;margin-top:12mm;position:relative}
.pills span{border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:3px 14px;font-size:10pt;background:rgba(255,255,255,.08)}
.cover .foot{display:flex;justify-content:space-between;font-size:10pt;opacity:.75;position:relative}

h2{display:flex;align-items:center;gap:12px;font-size:17pt;font-weight:800;margin:0 0 6mm;padding-bottom:4mm;border-bottom:2px solid var(--line);break-after:avoid}
h2 .num{flex:none;width:34px;height:34px;border-radius:10px;background:var(--blue);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:14pt}
h2{break-before:page}
h3{font-size:12.5pt;font-weight:700;color:var(--blue);margin:7mm 0 2mm;break-after:avoid}
h4{font-size:11pt;margin:5mm 0 2mm;break-after:avoid}
p{margin:0 0 3mm}
ul,ol{margin:0 0 4mm;padding-inline-start:6mm}
li{margin-bottom:1.2mm}
ul li::marker{color:var(--blue)}
li.todo{list-style:none;margin-inline-start:-6mm}
li.todo::before{content:"";display:inline-block;vertical-align:-1px;width:10px;height:10px;border:1.6px solid var(--blue);border-radius:3px;margin-inline-end:8px}
.box{display:inline-block;width:11px;height:11px;border:1.6px solid var(--blue);border-radius:3px;vertical-align:middle}
code{font-family:Consolas,monospace;font-size:9pt;background:var(--soft);border:1px solid var(--line);border-radius:5px;padding:0 5px;direction:ltr;unicode-bidi:isolate}
.file{font-family:Consolas,monospace;font-size:9pt;color:var(--muted)}
pre{direction:ltr;text-align:left;font-family:Consolas,monospace;font-size:9pt;line-height:1.6;background:#0b1f3f;color:#e6efff;border-radius:12px;padding:5mm 6mm;white-space:pre-wrap;break-inside:avoid;margin:0 0 4mm}
table{width:100%;border-collapse:separate;border-spacing:0;margin:2mm 0 5mm;font-size:9.5pt;border:1px solid var(--line);border-radius:10px;overflow:hidden}
thead{display:table-header-group}
th{background:var(--soft);color:var(--blue);font-weight:700;text-align:start;padding:2.5mm 3mm;border-bottom:1px solid var(--line)}
td{padding:2.5mm 3mm;border-bottom:1px solid var(--line);vertical-align:top}
tr:last-child td{border-bottom:0}
tr{break-inside:avoid}
tbody tr:nth-child(even) td{background:#fafcff}
td a,th a{word-break:break-word}
.intro{background:var(--soft);border-inline-start:4px solid var(--blue);border-radius:10px;padding:5mm 6mm;margin-bottom:6mm}
</style></head><body>
<section class="cover">
  <div class="blob b1"></div><div class="blob b2"></div>
  <div class="brand"><img src="${logo}" alt=""><span>clipmate.studio</span></div>
  <div>
    <h1>نقشه‌ی راه <span>SEO</span><br>و دیده شدن در AI</h1>
    <p class="sub">از کارهای داخل سایت تا ردیت، یوتیوب، لینک‌سازی و پیشنهاد شدن در ChatGPT و Claude، با بودجه‌ی صفر.</p>
    <div class="pills"><span>پایه‌ی فنی</span><span>داخل سایت</span><span>ردیت و Quora</span><span>یوتیوب</span><span>لینک‌سازی</span><span>GEO</span><span>برنامه‌ی زمانی</span></div>
  </div>
  <div class="foot"><span>Clipmate Studio</span><span>${today}</span></div>
</section>
<main>${body.replace(/^((?:<p[^>]*>.*?<\/p>\n?)+)/s, '<div class="intro">$1</div>')}</main>
</body></html>`;

const browser = await chromium.launch({ executablePath: EDGE });
const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
await page.setContent(html, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
// PREVIEW=<dir> also saves PNG screenshots of the layout (for checking without a PDF viewer).
if (process.env.PREVIEW) {
  await page.emulateMedia({ media: "print" });
  await page.addStyleTag({ content: "main{padding:0 60px}" });
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0, i = 1; y < h && i <= 12; y += 1123, i++) {
    await page.screenshot({ path: join(process.env.PREVIEW, `shot-${i}.png`), fullPage: true, clip: { x: 0, y, width: 794, height: Math.min(1123, h - y) } });
  }
}
await page.pdf({
  path: OUT,
  format: "A4",
  printBackground: true,
  preferCSSPageSize: true,
  displayHeaderFooter: true,
  headerTemplate: "<span></span>",
  footerTemplate: `<div style="width:100%;font-size:8px;color:#8a97ab;padding:0 16mm;display:flex;justify-content:space-between;font-family:Tahoma,sans-serif">
    <span>clipmate.studio · SEO roadmap</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
});
await browser.close();
console.log("Wrote", OUT, "-", title);
