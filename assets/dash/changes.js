/* "What changed" cards for the AEI dashboards: a number that counts from the old
   value to the new one, a plain sentence, and a small month-by-month line.
   Count-up adapted from UI Stacks "Rolling number" (MIT, (c) Meya Lab Studio,
   https://uistacks.dev/license), ported from React+Motion to plain React + rAF.
   Usage: var Changes = window.AEIChanges(React); h(Changes, { items, months, ... }) */
(function () {
  var CSS =
    ".chg{margin:0 0 28px}.chg-head{max-width:720px;margin:0 0 16px}" +
    ".chg-eyebrow{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#38e8ff;margin:0 0 6px}" +
    ".chg-title{font-family:'Space Grotesk',system-ui,sans-serif;font-size:clamp(22px,3vw,30px);line-height:1.15;letter-spacing:-.015em;color:#f4f6ff;margin:0 0 8px;font-weight:600}" +
    ".chg-intro{color:#9aa2bf;font-size:15px;line-height:1.55;margin:0}" +
    ".chg-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(250px,100%),1fr));gap:12px}" +
    ".chg-card{background:#0d1018;border:1px solid rgba(255,255,255,.10);border-radius:14px;padding:18px 18px 14px;display:flex;flex-direction:column;gap:10px;min-width:0}" +
    ".chg-k{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#9aa2bf}" +
    ".chg-num{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px 10px}" +
    ".chg-val{font-family:'Space Grotesk',system-ui,sans-serif;font-weight:600;font-size:38px;line-height:1;letter-spacing:-.02em;color:#f4f6ff;font-variant-numeric:tabular-nums}" +
    ".chg-was{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:12px;color:#9aa2bf}" +
    ".chg-chip{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:12px;padding:2px 8px;border-radius:999px;white-space:nowrap}" +
    ".chg-up{background:rgba(56,232,255,.12);color:#38e8ff}.chg-down{background:rgba(193,91,255,.14);color:#d9a3ff}" +
    ".chg-s{color:#c9cee0;font-size:14px;line-height:1.5;margin:0}" +
    ".chg-svg{display:block;width:100%;height:auto;overflow:visible}" +
    ".chg-legend{display:flex;gap:12px;flex-wrap:wrap;font-family:'JetBrains Mono',ui-monospace,monospace;font-size:11px;color:#9aa2bf}" +
    ".chg-legend i{display:inline-block;width:10px;height:2px;vertical-align:middle;margin-right:5px}" +
    ".chg-note{margin:12px 0 0;color:#9aa2bf;font-size:12px;line-height:1.55;max-width:820px}" +
    ".chg-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}";

  function inject() {
    if (document.getElementById("chg-css")) return;
    var s = document.createElement("style");
    s.id = "chg-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function monthLabel(iso) { return MON[+iso.slice(5, 7) - 1]; }
  function ease(t) { return 1 - Math.pow(1 - t, 4); } // close to cubic-bezier(0.22,1,0.36,1)
  function fmt(v, dp) { return v.toFixed(dp); }

  window.AEIChanges = function (React) {
    var h = React.createElement;
    inject();
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* counts from `from` to `to` the first time the card scrolls into view */
    function Count(props) {
      var ref = React.useRef(null);
      var st = React.useState(reduce ? props.to : props.from);
      var shown = st[0], setShown = st[1];
      React.useEffect(function () {
        if (reduce || !ref.current || !("IntersectionObserver" in window)) { setShown(props.to); return; }
        var raf, io = new IntersectionObserver(function (es) {
          if (!es[0].isIntersecting) return;
          io.disconnect();
          var t0 = performance.now(), dur = 1100;
          var step = function (now) {
            var t = Math.min(1, (now - t0) / dur);
            setShown(props.from + (props.to - props.from) * ease(t));
            if (t < 1) raf = requestAnimationFrame(step);
          };
          raf = requestAnimationFrame(step);
        }, { threshold: 0.4 });
        io.observe(ref.current);
        return function () { io.disconnect(); cancelAnimationFrame(raf); };
      }, [props.from, props.to]);
      var final = fmt(props.to, props.dp) + props.unit;
      return h("span", { ref: ref, className: "chg-val" },
        h("span", { className: "chg-sr" }, final),
        h("span", { "aria-hidden": true }, fmt(shown, props.dp) + props.unit));
    }

    function Spark(props) {
      var W = 260, H = 70, P = 6, lines = props.lines, months = props.months;
      var all = [];
      lines.forEach(function (l) { l.values.forEach(function (v) { if (v != null) all.push(v); }); });
      var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
      var pad = (hi - lo) * 0.15 || 0.5; lo -= pad; hi += pad;
      var x = function (i) { return P + (i * (W - 2 * P)) / (months.length - 1); };
      var y = function (v) { return P + (1 - (v - lo) / (hi - lo)) * (H - 2 * P); };
      var kids = [];
      lines.forEach(function (l, li) {
        var pts = [];
        l.values.forEach(function (v, i) { if (v != null) pts.push(x(i).toFixed(1) + "," + y(v).toFixed(1)); });
        kids.push(h("polyline", { key: "l" + li, points: pts.join(" "), fill: "none", stroke: l.color, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" }));
        var last = l.values.length - 1;
        if (l.values[last] != null) kids.push(h("circle", { key: "d" + li, cx: x(last), cy: y(l.values[last]), r: 3.5, fill: l.color }));
        if (l.values[0] != null) kids.push(h("circle", { key: "s" + li, cx: x(0), cy: y(l.values[0]), r: 2.5, fill: "#05060a", stroke: l.color, strokeWidth: 1.5 }));
      });
      months.forEach(function (m, i) {
        kids.push(h("text", { key: "m" + i, x: x(i), y: H + 14, textAnchor: i === 0 ? "start" : i === months.length - 1 ? "end" : "middle",
          fill: "#6f7690", fontSize: 10, fontFamily: "'JetBrains Mono',monospace" }, monthLabel(m)));
      });
      return h("svg", { className: "chg-svg", viewBox: "0 -2 " + W + " " + (H + 18), role: "img", "aria-label": props.label }, kids);
    }

    function Card(props) {
      var it = props.item, d = it.to - it.from;
      var chip = (d > 0 ? "+" : "−") + fmt(Math.abs(d), it.dp) + (it.unit === "%" ? " pts" : it.unit);
      return h("article", { className: "chg-card" },
        h("div", { className: "chg-k" }, it.k),
        h("div", { className: "chg-num" },
          h(Count, { from: it.from, to: it.to, dp: it.dp, unit: it.unit }),
          h("span", { className: "chg-chip " + (d >= 0 ? "chg-up" : "chg-down") }, chip),
          h("span", { className: "chg-was" }, "was " + fmt(it.from, it.dp) + it.unit + " in " + monthLabel(props.months[0]))),
        h("p", { className: "chg-s" }, it.sentence),
        h(Spark, { lines: it.lines, months: props.months, label: it.k + ", month by month" }),
        it.lines.length > 1 && h("div", { className: "chg-legend" }, it.lines.map(function (l, i) {
          return h("span", { key: i }, h("i", { style: { background: l.color } }), l.name);
        })));
    }

    return function Changes(props) {
      return h("section", { className: "chg", "aria-labelledby": "chg-title" },
        h("div", { className: "chg-head" },
          h("p", { className: "chg-eyebrow" }, props.eyebrow),
          h("h2", { className: "chg-title", id: "chg-title" }, props.title),
          props.intro && h("p", { className: "chg-intro" }, props.intro)),
        h("div", { className: "chg-grid" }, props.items.map(function (it, i) {
          return h(Card, { key: i, item: it, months: props.months });
        })),
        props.children,
        props.note && h("p", { className: "chg-note" }, props.note));
    };
  };
})();

/* Count-up portion: MIT License, Copyright (c) Meya Lab Studio (UI Stacks).
   Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
   documentation files (the "Software"), to deal in the Software without restriction, including without limitation
   the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to
   permit persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright
   notice and this permission notice shall be included in all copies or substantial portions of the Software.
   THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED. */
