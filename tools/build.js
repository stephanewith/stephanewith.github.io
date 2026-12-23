/* Rebuilds everything on the site that repeats dashboard data:
 *   - the charts in the two write-ups (between <!-- chart:x --> markers)
 *   - the CSV downloads next to each dashboard
 * Run after a new Anthropic Economic Index release:  node tools/build.js
 * Share images are separate:  node tools/share-images.js
 * Every value drawn comes from the dashboards' own data. Titles and article text are
 * written by hand, so claim() below stops the build when the data no longer backs them. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const write = (p, s) => fs.writeFileSync(path.join(ROOT, p), s);

/* read the object literal that follows `marker` */
function grab(src, marker) {
  let i = src.indexOf("{", src.indexOf(marker)), depth = 0, quote = null, j = i;
  for (; j < src.length; j++) {
    const c = src[j];
    if (quote) { if (c === "\\") j++; else if (c === quote) quote = null; continue; }
    if (c === '"' || c === "'") quote = c;
    else if (c === "{") depth++;
    else if (c === "}" && !--depth) break;
  }
  return vm.runInNewContext("(" + src.slice(i, j + 1) + ")");
}
const apac = grab(read("apac-ai-marketing-dash/app.js"), "var DATA =");
const eu = grab(read("eu-ai-marketing-dash/index.html"), "const AEI_DATA =").countries;
const G = apac.countries.find((c) => c.id === "GLOBAL");
const AP = apac.countries.filter((c) => c.id !== "GLOBAL");

/* ---------- helpers ---------- */
const round = (v, d) => (Math.round((v + 1e-9) * 10 ** d) / 10 ** d).toFixed(d);
const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
const by = (k) => (a, b) => b[k] - a[k];
const fig = (id, title, sub, body) =>
  `<figure class="chart" id="${id}"><figcaption><b>${title}</b><span>${sub}</span></figcaption>\n${body}\n</figure>`;
const table = (head, rows) =>
  `<details><summary>See the numbers</summary><div class="scroll"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>` +
  rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join("")}</tr>`).join("") + "</tbody></table></div></details>";
const bars = (rows, max, ref, unit = "%") =>
  `<ul class="bars"${ref ? ` style="--ref:${round((ref / max) * 100, 1)}%"` : ""}>` +
  rows.map((r) => `<li${r.hi ? ' class="hi"' : ""}><span>${r.name}</span><span class="t" aria-hidden="true"><i style="--v:${round((r.v / max) * 100, 1)}%"></i></span><em>${round(r.v, 1)}${unit}</em></li>`).join("") + "</ul>";

/* scatter with a log x axis; labels are real text so they stay readable on phones */
function scatter({ pts, x, y, xTicks, yTicks, xDomain, yDomain, ref, xLabel, labels, aria }) {
  const px = (v) => ((Math.log(v) - Math.log(xDomain[0])) / (Math.log(xDomain[1]) - Math.log(xDomain[0]))) * 100;
  const py = (v) => ((v - yDomain[0]) / (yDomain[1] - yDomain[0])) * 100;
  return `<div class="plot" role="img" aria-label="${aria}">` +
    yTicks.map((t) => `<div class="gy" style="bottom:${round(py(t), 2)}%"><s>${t}%</s></div>`).join("") +
    xTicks.map((t) => `<div class="gx" style="left:${round(px(t), 2)}%"><s>${t}×</s></div>`).join("") +
    (ref ? `<div class="ref" style="bottom:${round(py(ref.v), 2)}%"><s>${ref.label}</s></div>` : "") +
    pts.map((p) => {
      const l = labels[p.key], left = px(p[x]);
      const tip = left > 78 ? ";--tip:-88%" : left < 22 ? ";--tip:-12%" : "";
      return `<span class="dot${l != null ? " hi" : ""}${l ? " " + l : ""}" style="left:${round(left, 2)}%;bottom:calc(${round(py(p[y]), 2)}% - 12px)${tip}" data-v="${p.name}: ${round(p[x], 2)}×, ${round(p[y], 1)}%">${l != null ? `<b>${p.name}</b>` : ""}</span>`;
    }).join("") + `<div class="xl">${xLabel}</div></div>`;
}

/* ---------- claims made in titles and text: fail loudly if a release breaks one ---------- */
function claim(text, ok) { if (!ok) { console.error("No longer true, rewrite before publishing: " + text); process.exitCode = 1; } }
const perPerson = (idx, share) => (idx * share) / G.mktgArtifact; /* marketing content per person, global = 1 */
const apacPP = (id) => { const c = AP.find((x) => x.id === id); return perPerson(c.usageIdx, c.mktgArtifact); };
const euC = eu.filter((c) => c.content != null);
const euPP = (c) => perPerson(c.usage_index, c.content);

/* ---------- Asia-Pacific write-up ---------- */
const charts = {};
{
  const byAdoption = AP.slice().sort(by("usageIdx")), byShare = AP.slice().sort(by("mktgArtifact"));
  claim("two of nine marketing roles are above the all-Claude automation share", apac.occupations.length === 9 && apac.occupations.filter((o) => o.automation > G.automation).length === 2);
  claim("Pakistan, Bangladesh and Nepal have the three highest marketing shares, all at 0.35x adoption or less", byShare.slice(0, 3).map((c) => c.id).join() === "PAK,BGD,NPL" && byShare.slice(0, 3).every((c) => c.usageIdx <= 0.35));
  claim("none of the six highest adopters passes the global marketing share", byAdoption.slice(0, 6).every((c) => c.mktgArtifact <= G.mktgArtifact));
  claim("Australia makes more than six times as much marketing content per person as Pakistan", apacPP("AUS") / apacPP("PAK") > 6);

  const rows = AP.slice().sort(by("contentMay"));
  charts["apac-content"] = fig("chart-content", "Content creation takes about a fifth to a third of Claude use in every market",
    `Content creation and copywriting, % of each market's conversations, October 2026. Dashed line: global average, ${round(G.contentMay, 1)}%.`,
    bars(rows.map((c) => ({ name: c.name, v: c.contentMay, hi: c.id === "IDN" || c.id === "TWN" })), 35, G.contentMay));

  const roles = apac.occupations.slice().sort(by("automation"));
  charts["apac-roles"] = fig("chart-roles", "Only two of nine marketing roles hand over more than average",
    `Share of conversations that are automation, by matched marketing role, October 2026. Worldwide data, not Asia-Pacific only. Dashed line: all Claude use, ${round(G.automation, 1)}%.`,
    bars(roles.map((r) => ({ name: (/^Market Research/.test(r.full) ? "Market research and marketing specialists" : r.name).replace("&", "&amp;"), v: r.automation, hi: r.automation > G.automation })), 65, G.automation).replace('style="', 'style="--name:11.5rem;'));

  const pts = AP.map((c) => ({ ...c, key: c.id }));
  charts["apac-adoption"] = fig("chart-adoption", "High adoption doesn't come with a high marketing share",
    "Each dot is a market. Up: more of its Claude use produces marketing or social content. Right: more use per person. October 2026.",
    scatter({ pts, x: "usageIdx", y: "mktgArtifact", xDomain: [0.11, 16], yDomain: [0, 5], xTicks: [0.25, 0.5, 1, 2, 4, 8], yTicks: [0, 1, 2, 3, 4, 5],
      ref: { v: G.mktgArtifact, label: `global ${round(G.mktgArtifact, 1)}%` }, xLabel: "Adoption index (1× = share of use matches share of working-age population, log scale)",
      labels: { PAK: "", BGD: "u", SGP: "", AUS: "", KOR: "d", NZL: "u", IND: "l", PHL: "u" },
      aria: `Scatter chart of ${AP.length} markets. ${byShare[0].name} has the highest marketing share at ${round(byShare[0].mktgArtifact, 1)}% with adoption of ${round(byShare[0].usageIdx, 2)} times. ${byAdoption.slice(0, 4).map((c) => c.name).join(", ")} have the highest adoption, with marketing shares at or below the global ${round(G.mktgArtifact, 1)}%.` }) +
    table(["Market", "Adoption", "Marketing share", "Per person"], byAdoption.map((c) => [c.name, round(c.usageIdx, 2) + "×", round(c.mktgArtifact, 2) + "%", round(perPerson(c.usageIdx, c.mktgArtifact), 1) + "×"])));

  const flip = byAdoption.slice(0, 4).concat(byShare.slice(0, 4)).map((c) => ({ name: c.name, v: perPerson(c.usageIdx, c.mktgArtifact), hi: byAdoption.indexOf(c) < 4 })).sort(by("v"));
  charts["apac-person"] = fig("chart-person", "Per person, the order flips",
    "Marketing content made with Claude per working-age person, global average = 1×. The four highest adopters and the four highest marketing shares, October 2026.",
    bars(flip, 6, 1, "×"));
}

/* ---------- Europe write-up ---------- */
{
  const avg = (k, set = eu) => mean(set.map((c) => c[k]).filter((v) => v != null));
  const mix = [["Email and messaging", "email"], ["Planning and strategy", "strategy"], ["Presentations", "slides"], ["Marketing content", "content"], ["Images and graphics", "image"], ["Creative writing", "creative"]]
    .map(([name, k]) => ({ name, v: avg(k), hi: k === "email" })).sort(by("v"));
  charts["eu-mix"] = fig("chart-mix", "Email leads the six outputs, by a distance",
    "Share of conversations by main output, simple average across European markets, October 2026.",
    bars(mix, 7).replace('class="bars"', 'class="bars" style="--name:9.6rem"'));

  const regions = ["Nordic", "Western", "Southern", "Central/Eastern"].map((r) => {
    const set = eu.filter((c) => c.cluster === r && c.content != null);
    return { name: r, n: set.length, plan: avg("strategy", set), make: avg("content", set) };
  });
  const w = (v) => round((v / 4.4) * 100, 1);
  charts["eu-regions"] = fig("chart-regions", "Planning's share barely moves. Marketing content's share does.",
    "Share of conversations by main output, simple average per region, October 2026.",
    `<div class="key"><span><i></i>Planning and strategy</span><span><i class="make"></i>Marketing content</span></div><ul class="pair">` +
    regions.map((r) => `<li>${r.name} <span style="color:var(--ink-soft)">(${r.n} markets)</span>` +
      `<div class="row"><span class="t" aria-hidden="true"><i style="--v:${w(r.plan)}%"></i></span><em aria-label="Planning ${round(r.plan, 1)}%">${round(r.plan, 1)}%</em></div>` +
      `<div class="row make"><span class="t" aria-hidden="true"><i style="--v:${w(r.make)}%"></i></span><em aria-label="Marketing content ${round(r.make, 1)}%">${round(r.make, 1)}%</em></div></li>`).join("") + "</ul>" +
    table(["Market", "Planning", "Content", "Per person"], euC.slice().sort(by("content")).map((c) => [c.name, round(c.strategy, 1) + "%", round(c.content, 1) + "%", round(euPP(c), 1) + "×"])));

  const pp = regions.map((r) => ({ name: r.name, v: avg("pp", euC.filter((c) => c.cluster === r.name).map((c) => ({ pp: euPP(c) }))), hi: r.name === "Western" || r.name === "Southern" })).sort(by("v"));
  charts["eu-person"] = fig("chart-person", "Per person, West and South make the most",
    "Marketing content made with Claude per working-age person, global average = 1×. Simple average per region, October 2026.",
    bars(pp, 4, 1, "×"));

  const rank = euC.slice().sort((a, b) => euPP(b) - euPP(a)).map((c) => c.code), v = Object.fromEntries(pp.map((p) => [p.name, p.v]));
  claim("email is first of the six outputs in every market", eu.every((c) => ["strategy", "slides", "content", "image", "creative"].every((k) => c[k] == null || c.email > c[k])));
  claim("email takes about three times the share of marketing content", Math.abs(avg("email") / avg("content") - 3) < 0.35);
  claim("planning averages 3.6 to 4.0% in every region", regions.every((r) => r.plan >= 3.55 && r.plan < 4.05));
  claim("West and South are ahead of the Nordics and Central/Eastern per person", Math.min(v.Western, v.Southern) > 1.3 * Math.max(v.Nordic, v["Central/Eastern"]));
  claim("Ukraine is 1st of 32 on share and 30th per person, behind Norway", euC.length === 32 && euC.slice().sort(by("content"))[0].code === "UKR" && rank.indexOf("UKR") === 29 && rank.indexOf("NOR") < 29);
  claim("email beats marketing content in 16 of 18 APAC markets", AP.filter((c) => c.emailArtifact > c.mktgArtifact).length === 16);

  charts["eu-adoption"] = fig("chart-adoption", "Markets with higher adoption tend to have a bigger email share",
    "Each dot is a market. Up: more of its Claude use is email and messaging. Right: more use per person. October 2026.",
    scatter({ pts: eu.map((c) => ({ ...c, key: c.code })), x: "usage_index", y: "email", xDomain: [0.7, 12], yDomain: [3, 10], xTicks: [1, 2, 3, 4, 5], yTicks: [3, 4, 5, 6, 7, 8, 9, 10],
      xLabel: "Adoption index (1× = share of use matches share of working-age population, log scale)",
      labels: { UKR: "", LUX: "", CHE: "u", FRA: "", MLT: "u", GBR: "l", DEU: "l", ISL: "d" },
      aria: (() => { const s = eu.slice().sort(by("usage_index")), a = s[s.length - 1], b = s[0]; return `Scatter chart of ${eu.length} markets. Email share tends to rise with adoption, from ${a.name} at ${round(a.usage_index, 2)} times and ${round(a.email, 1)}% to ${b.name} at ${round(b.usage_index, 2)} times and ${round(b.email, 1)}%.`; })() }) +
    table(["Market", "Adoption", "Email"], eu.slice().sort(by("usage_index")).map((c) => [c.name, round(c.usage_index, 2) + "×", round(c.email, 1) + "%"])));
}

for (const file of ["writing/ai-marketing-apac/index.html", "writing/ai-marketing-europe/index.html"]) {
  let html = read(file);
  html = html.replace(/<!-- chart:([\w-]+) -->[\s\S]*?<!-- \/chart -->/g, (m, id) => {
    if (!charts[id]) throw new Error("No chart called " + id);
    return `<!-- chart:${id} -->\n${charts[id]}\n<!-- /chart -->`;
  });
  write(file, html);
}

/* ---------- CSV downloads ---------- */
const csv = (head, rows) => [head, ...rows].map((r) => r.map((v) => (v == null ? "" : /[",]/.test(v) ? `"${v}"` : v)).join(",")).join("\n") + "\n";
write("apac-ai-marketing-dash/data.csv", csv(
  ["code", "market", "adoption_index_oct", "adoption_index_may", "share_of_global_usage_pct", "content_creation_pct_oct", "content_creation_pct_may", "marketing_content_output_pct_oct", "marketing_content_output_pct_may", "email_output_pct_oct", "email_output_pct_may", "work_pct_oct", "coursework_pct_oct", "automation_pct_oct", "marketing_content_per_person_global_1"],
  apac.countries.map((c) => [c.id, c.name, c.usageIdx, c.usageIdxApr, c.usagePct, c.contentMay, c.contentApr, c.mktgArtifact, (c.prev || {}).mktgArtifact, c.emailArtifact, (c.prev || {}).emailArtifact, c.work, c.coursework, c.automation, round(perPerson(c.usageIdx, c.mktgArtifact), 2)])));
write("eu-ai-marketing-dash/data.csv", csv(
  ["code", "market", "region", "adoption_index_oct", "adoption_index_may", "marketing_content_pct_oct", "marketing_content_pct_may", "planning_strategy_pct_oct", "content_to_planning_ratio_oct", "email_pct_oct", "presentations_pct_oct", "images_pct_oct", "creative_writing_pct_oct", "software_development_pct_oct", "automation_pct_oct", "work_pct_oct", "marketing_content_per_person_global_1"],
  eu.map((c) => [c.code, c.name, c.cluster, c.usage_index, c.usage_index_prev, c.content, c.content_apr, c.strategy, c.exec_ratio, c.email, c.slides, c.image, c.creative, c.software, c.auto, c.work, c.content == null ? null : round(euPP(c), 2)])));
console.log("Rebuilt", Object.keys(charts).length, "charts and 2 CSV files");
