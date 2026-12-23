/* Rebuilds the images that are pictures of the site itself:
 *   - share previews (og-image.png, assets/og/*.png and one per dashboard)
 *   - the vault and dashboard pictures on the home page (assets/work/vault.webp, dash-*.webp)
 * Run after tools/build.js, with the site served locally:
 *   python3 -m http.server 8102 &   then   node tools/share-images.js http://localhost:8102
 * Needs Playwright and Chrome (PLAYWRIGHT and CHROME can point to them), and cwebp or ffmpeg for WebP. */
"use strict";
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const { chromium } = require(process.env.PLAYWRIGHT || "playwright");
const BASE = process.argv[2] || "http://localhost:8102", ROOT = path.join(__dirname, "..") + path.sep;
const b64 = (p) => fs.readFileSync(ROOT + p).toString("base64");

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  const grab = async (url, sel, css) => {
    await page.goto(BASE + url); await page.waitForTimeout(1500);
    if (css) await page.addStyleTag({ content: css });
    const el = page.locator(sel).first();
    await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(700);
    return el.screenshot();
  };
  await page.setViewportSize({ width: 860, height: 900 });
  const apacTile = await grab("/apac-ai-marketing-dash/", ".recharts-responsive-container");
  await page.setViewportSize({ width: 1280, height: 900 });
  const uri = (buf) => "data:image/png;base64," + buf.toString("base64");
  const bare = ".chart{border:0!important;background:#05060a!important;padding:14px!important}.chart figcaption,.chart details,.plot .xl{display:none}.wrap{max-width:600px!important}";
  const shots = {
    apac: await grab("/writing/ai-marketing-apac/", "#chart-person", bare + ".bars{gap:17px!important}.bars li{font-size:19px!important;--name:9rem!important}.bars .t{height:22px!important}"),
    eu: await grab("/writing/ai-marketing-europe/", "#chart-regions", bare + ".pair{gap:1.5rem!important}.pair li,.pair em,.key{font-size:18px!important}.pair .t{height:20px!important}"),
    dapac: await grab("/apac-ai-marketing-dash/", ".recharts-responsive-container"),
    deu: await grab("/eu-ai-marketing-dash/", ".mapcanvas svg", ".mapcanvas [data-code]{stroke:#05060a!important;stroke-width:.6px!important}"),
  };
  const font = b64("assets/fonts/space-grotesk-latin-wght-normal.woff2");
  const out = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const card = async (file, title, sub, img, o = {}) => {
    await out.setContent(`<!doctype html><style>@font-face{font-family:SG;src:url(data:font/woff2;base64,${font});font-weight:300 700}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:${o.bg || "#05060a"};color:#f4f6ff;font-family:SG;position:relative;overflow:hidden}
.l{position:absolute;left:72px;top:72px;bottom:64px;width:${o.width || 500}px;display:flex;flex-direction:column}
h1{font-size:${o.size || 58}px;line-height:1.05;letter-spacing:-.03em;font-weight:700}h1 em{font-style:normal;white-space:nowrap;background:linear-gradient(90deg,#38e8ff,#c15bff);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
p{font-size:27px;line-height:1.35;color:#aab1c9;margin-top:26px}.f{margin-top:auto;font-size:24px;font-weight:500}.f span{color:#aab1c9;font-weight:400}
img{position:absolute;${o.img}}</style><div class="l"><h1>${title}</h1><p>${sub}</p><div class="f">${o.foot || "Stef With <span>stephanewith.com</span>"}</div></div><img src="${img}">`);
    await out.evaluate(() => document.fonts.ready); await out.waitForTimeout(300);
    await out.screenshot({ path: ROOT + file });
  };
  const photo = "right:0;top:0;height:630px;width:600px;object-fit:none;object-position:50% 0%;-webkit-mask-image:linear-gradient(90deg,transparent,#000 30%)";
  const poster = (f) => "data:image/jpeg;base64," + b64("assets/video/" + f);
  await card("og-image.png", "Stef With", "Principal Solutions Engineer at Salesforce in Sydney. I build things that probably don\u2019t need building.", poster("stef-intro-poster.jpg"), { width: 560, size: 104, img: photo, foot: "stephanewith.com" });
  await card("assets/og/home-fr.png", "Stef With", "Principal Solutions Engineer chez Salesforce \u00e0 Sydney. La nuit, je cr\u00e9e des trucs dont on n\u2019a sans doute pas besoin.", poster("stef-intro-fr-poster.jpg"), { width: 560, size: 104, img: photo, foot: "stephanewith.com/fr" });
  await card("assets/og/writing-apac.png", "How AI is used for marketing work in <em>Asia-Pacific</em>", "Three findings, 18 markets. A high marketing share isn\u2019t the same as more content.", uri(shots.apac), { img: "right:36px;top:96px;width:560px" });
  await card("assets/og/writing-europe.png", "How AI is used for marketing work in <em>Europe</em>", "Three findings, 33 markets. Planning\u2019s share barely moves. Marketing content\u2019s does.", uri(shots.eu), { img: "right:36px;top:66px;width:560px" });
  await card("apac-ai-marketing-dash/og-image.png", "Marketing and AI in <em>APAC</em>", "Interactive dashboard: 18 markets, nine marketing roles, October 2026 data.", uri(shots.dapac), { width: 1056, img: "left:72px;top:222px;width:1056px;border-radius:14px", foot: " " });
  await card("eu-ai-marketing-dash/og-image.png", "How <em>Europe</em> markets with Claude", "Interactive dashboard: 33 markets on a map, a ranking and head to head. October 2026 data.", uri(shots.deu), { width: 520, size: 70, img: "right:0;top:-60px;width:600px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 18%)" });

  /* home page pictures */
  const tile = await browser.newPage({ viewport: { width: 520, height: 280 }, deviceScaleFactor: 2 });
  for (const [name, img, css] of [["dash-apac", apacTile, "left:8px;top:14px;width:530px"], ["dash-eu", shots.deu, "left:50%;top:-104px;width:400px;transform:translateX(-50%);-webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent)"]]) {
    await tile.setContent(`<style>body{margin:0;width:520px;height:280px;background:#0d1018;overflow:hidden;position:relative}img{position:absolute;${css}}</style><img src="${uri(img)}">`);
    await tile.waitForTimeout(200);
    const tmp = path.join(require("os").tmpdir(), name + ".png");
    await tile.screenshot({ path: tmp });
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", tmp, "-quality", "82", ROOT + "assets/work/" + name + ".webp"]);
  }
  /* the vault, drawn by its own page with the controls hidden */
  const vault = async (w, h, file) => {
    await page.setViewportSize({ width: w, height: h });
    await page.goto(BASE + "/agent-attack-vault/");
    await page.addStyleTag({ content: "#app{grid-template:minmax(0,1fr)/minmax(0,1fr)!important;height:100vh!important;min-height:0!important}#stage{grid-area:1/1!important}#app header,#panel,#pull,#back,.tag{display:none!important}" });
    await page.waitForTimeout(4000);
    const buf = await page.screenshot();
    if (!file) return buf;
    const tmp = path.join(require("os").tmpdir(), "vault.png");
    fs.writeFileSync(tmp, buf);
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", tmp, "-quality", "84", ROOT + file]);
  };
  await vault(600, 360, "assets/work/vault.webp");
  await card("agent-attack-vault/og-image.png", "How AI agents break in, and how you stop them", "Pull a 3D vault apart,<br>layer by layer.", uri(await vault(760, 630)), { width: 440, size: 60, bg: "#1c1e1f", img: "right:0;top:0;width:760px;height:630px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%)" });
  await browser.close();
  console.log("Rebuilt 7 share images and 3 home page pictures");
})();
