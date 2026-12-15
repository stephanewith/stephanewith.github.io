/* Shared UI for the AEI dashboards: Leaderboard (rank lists that re-order between
   two periods, with places-moved arrows) and Combobox (searchable picker).
   Both adapted from UI Stacks free components "Leaderboard" and "Combobox"
   (MIT, (c) Meya Lab Studio, https://uistacks.dev/license), ported from
   React+Tailwind+Motion to plain React with CSS transitions.
   Usage: var UI = window.AEIUI(React); h(UI.Leaderboard, {...}); h(UI.Combobox, {...}) */
(function () {
  var CSS =
    /* leaderboard */
    ".lb{background:#0d1018;border:1px solid rgba(255,255,255,.10);border-radius:14px;padding:18px;margin-top:12px}" +
    ".lb-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:12px}" +
    ".lb-t{font-family:'Space Grotesk',system-ui,sans-serif;font-weight:600;font-size:17px;color:#f4f6ff;margin:0}" +
    ".lb-d{color:#9aa2bf;font-size:13px;line-height:1.45;margin:3px 0 0;max-width:52ch}" +
    ".lb-seg{display:inline-flex;padding:3px;border-radius:999px;border:1px solid rgba(255,255,255,.10);background:rgba(255,255,255,.03)}" +
    ".lb-seg button{font:500 12px 'JetBrains Mono',ui-monospace,monospace;letter-spacing:.04em;color:#9aa2bf;background:none;border:0;border-radius:999px;padding:6px 12px;cursor:pointer;transition:background-color .2s cubic-bezier(.23,1,.32,1),color .2s cubic-bezier(.23,1,.32,1)}" +
    ".lb-seg button[aria-pressed=true]{background:#f4f6ff;color:#05060a}" +
    ".lb-seg button:focus-visible,.lb-more:focus-visible{outline:2px solid #38e8ff;outline-offset:2px}" +
    ".lb-scroll{max-width:760px;overflow:hidden;transition:max-height .4s cubic-bezier(.23,1,.32,1)}" +
    ".lb-list{position:relative;margin:0;padding:0;list-style:none}" +
    ".lb-row{position:absolute;left:0;right:0;height:40px;display:grid;grid-template-columns:30px 22px minmax(0,1fr) auto 56px;align-items:center;gap:10px;padding:0 6px;border-radius:9px;transition:transform .5s cubic-bezier(.23,1,.32,1)}" +
    ".lb-row:nth-child(odd){background:rgba(255,255,255,.018)}" +
    ".lb-rank{width:24px;height:24px;border-radius:999px;display:grid;place-items:center;font:600 12px 'JetBrains Mono',ui-monospace,monospace;color:#9aa2bf;background:rgba(255,255,255,.05)}" +
    ".lb-m1{background:#f4f6ff;color:#05060a}.lb-m2{background:#9aa2bf;color:#05060a}.lb-m3{background:#3a4054;color:#f4f6ff}" +
    ".lb-name{color:#f4f6ff;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".lb-score{font:500 14px 'JetBrains Mono',ui-monospace,monospace;color:#f4f6ff;font-variant-numeric:tabular-nums;text-align:right}" +
    ".lb-mv{font:500 12px 'JetBrains Mono',ui-monospace,monospace;text-align:right;white-space:nowrap}" +
    ".lb-up{color:#38e8ff}.lb-dn{color:#d9a3ff}.lb-eq{color:#5c6378}" +
    ".lb-more{margin-top:10px;font:500 12px 'JetBrains Mono',ui-monospace,monospace;color:#38e8ff;background:none;border:1px solid rgba(255,255,255,.10);border-radius:999px;padding:6px 12px;cursor:pointer}" +
    /* combobox */
    ".cbx{position:relative;min-width:0}" +
    ".cbx-l{display:block;font:500 11px 'JetBrains Mono',ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase;color:#9aa2bf;margin:0 0 6px}" +
    ".cbx-f{display:flex;align-items:center;gap:8px;height:40px;padding:0 10px;border:1px solid rgba(255,255,255,.14);border-radius:10px;background:#0d1018;transition:border-color .15s ease,box-shadow .15s ease}" +
    ".cbx-f:focus-within{border-color:#38e8ff;box-shadow:0 0 0 3px rgba(56,232,255,.15)}" +
    ".cbx-f input{flex:1;min-width:0;background:none;border:0;outline:0;color:#f4f6ff;font:500 14px 'Space Grotesk',system-ui,sans-serif}" +
    ".cbx-f input::placeholder{color:#6f7690}" +
    ".cbx-chev{border:0;background:none;color:#9aa2bf;cursor:pointer;padding:4px;display:grid;place-items:center;transition:transform .2s cubic-bezier(.23,1,.32,1)}" +
    ".cbx[data-open=true] .cbx-chev{transform:rotate(180deg)}" +
    ".cbx-menu{position:absolute;z-index:40;left:0;right:0;top:calc(100% + 6px);max-height:300px;overflow:auto;margin:0;padding:4px;list-style:none;background:#121624;border:1px solid rgba(255,255,255,.12);border-radius:12px;box-shadow:0 18px 40px -12px rgba(0,0,0,.6);transform-origin:top;animation:cbx-in .16s cubic-bezier(.23,1,.32,1)}" +
    ".cbx-menu[data-up]{top:auto;bottom:calc(100% + 6px);transform-origin:bottom}" +
    "@keyframes cbx-in{from{opacity:0;transform:scale(.97)}}" +
    "@media (prefers-reduced-motion:reduce){.cbx-menu{animation:none}.lb-row,.lb-scroll{transition:none}}" +
    ".cbx-o{display:flex;align-items:center;gap:9px;padding:8px 9px;border-radius:8px;color:#c9cee0;font-size:14px;cursor:pointer}" +
    ".cbx-o[aria-selected=true]{color:#f4f6ff}.cbx-o[data-active=true]{background:rgba(56,232,255,.10);color:#f4f6ff}" +
    ".cbx-o mark{background:none;color:#38e8ff;font-weight:600}" +
    ".cbx-o .meta{margin-left:auto;font:500 11px 'JetBrains Mono',ui-monospace,monospace;color:#6f7690}" +
    ".cbx-o .tick{width:14px;color:#38e8ff;flex-shrink:0}" +
    ".cbx-empty{padding:10px;color:#9aa2bf;font-size:13px}";

  function inject() {
    if (document.getElementById("aeiui-css")) return;
    var s = document.createElement("style");
    s.id = "aeiui-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  window.AEIUI = function (React) {
    var h = React.createElement;
    inject();
    var ROW = 40;

    /* periods: [{id,label,rows:[{id,name,score}]}]; arrows show places moved vs the next period in the list */
    function Leaderboard(p) {
      var st = React.useState(p.periods[0].id), cur = st[0], setCur = st[1];
      var more = React.useState(false), all = more[0], setAll = more[1];
      var rankOf = function (pid) {
        var per = p.periods.filter(function (x) { return x.id === pid; })[0];
        var sorted = per.rows.slice().sort(function (a, b) { return b.score - a.score; });
        var r = {}; sorted.forEach(function (row, i) { r[row.id] = { i: i, score: row.score }; });
        return r;
      };
      var now = rankOf(cur);
      var base = p.periods[0].id === cur && p.periods[1] ? rankOf(p.periods[1].id) : null;
      var rows = p.periods[0].rows;
      var limit = p.collapsed || 10;
      var visible = all ? rows.length : Math.min(limit, rows.length);
      return h("section", { className: "lb", "aria-label": p.title },
        h("div", { className: "lb-top" },
          h("div", null, h("h3", { className: "lb-t" }, p.title), p.description && h("p", { className: "lb-d" }, p.description)),
          p.periods.length > 1 && h("div", { className: "lb-seg", role: "group", "aria-label": "Period" }, p.periods.map(function (per) {
            return h("button", { key: per.id, type: "button", "aria-pressed": per.id === cur, onClick: function () { setCur(per.id); } }, per.label);
          }))),
        h("div", { className: "lb-scroll", style: { maxHeight: visible * ROW } },
          h("ol", { className: "lb-list", style: { height: rows.length * ROW } }, rows.map(function (row) {
            var r = now[row.id], mv = base && base[row.id] ? base[row.id].i - r.i : null;
            var mvEl = mv == null ? h("span", { className: "lb-mv" })
              : mv > 0 ? h("span", { className: "lb-mv lb-up", "aria-label": "up " + mv }, "▲" + mv)
              : mv < 0 ? h("span", { className: "lb-mv lb-dn", "aria-label": "down " + -mv }, "▼" + -mv)
              : h("span", { className: "lb-mv lb-eq", "aria-label": "no change" }, "–");
            return h("li", { key: row.id, className: "lb-row", style: { transform: "translateY(" + r.i * ROW + "px)" }, "aria-hidden": r.i >= visible ? true : undefined },
              h("span", { className: "lb-rank" + (r.i < 3 ? " lb-m" + (r.i + 1) : "") }, r.i + 1),
              row.icon || h("span"),
              h("span", { className: "lb-name" }, row.name),
              h("span", { className: "lb-score" }, p.format ? p.format(r.score) : r.score),
              mvEl);
          }))),
        rows.length > limit && h("button", { type: "button", className: "lb-more", "aria-expanded": all, onClick: function () { setAll(!all); } },
          all ? "Show top " + limit : "Show all " + rows.length));
    }

    function hl(text, q) {
      var at = q ? text.toLowerCase().indexOf(q) : -1;
      if (at < 0) return text;
      return [text.slice(0, at), h("mark", { key: "m" }, text.slice(at, at + q.length)), text.slice(at + q.length)];
    }

    /* options: [{value,label,meta,icon}] */
    function Combobox(p) {
      var id = "cbx" + React.useId().replace(/[:]/g, "");
      var o = React.useState(false), open = o[0], setOpen = o[1];
      var q = React.useState(""), query = q[0], setQuery = q[1];
      var a = React.useState(0), active = a[0], setActive = a[1];
      var input = React.useRef(null), menu = React.useRef(null), wrap = React.useRef(null);
      var sel = p.options.filter(function (x) { return x.value === p.value; })[0];
      var ql = query.trim().toLowerCase();
      var list = ql ? p.options.filter(function (x) { return (x.label + " " + (x.meta || "")).toLowerCase().indexOf(ql) >= 0; }) : p.options;
      var choose = function (opt) { p.onChange(opt.value); setOpen(false); setQuery(""); };
      React.useEffect(function () {
        if (!open) return;
        var i = Math.max(0, list.indexOf(sel)); setActive(i);
        var m = menu.current, f = wrap.current;
        if (m && f) {
          var r = f.getBoundingClientRect(), hh = m.offsetHeight + 6;
          if (r.bottom + hh > window.innerHeight - 8 && r.top - hh >= 8) m.setAttribute("data-up", ""); else m.removeAttribute("data-up");
        }
        var off = function (e) { if (wrap.current && !wrap.current.contains(e.target)) { setOpen(false); setQuery(""); } };
        document.addEventListener("pointerdown", off);
        return function () { document.removeEventListener("pointerdown", off); };
      }, [open]);
      React.useEffect(function () {
        var el = menu.current && menu.current.children[active];
        if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" });
      }, [active, open]);
      var key = function (e) {
        if (e.key === "ArrowDown") { e.preventDefault(); if (!open) setOpen(true); else setActive(Math.min(list.length - 1, active + 1)); }
        else if (e.key === "ArrowUp") { e.preventDefault(); setActive(Math.max(0, active - 1)); }
        else if (e.key === "Enter" && open && list[active]) { e.preventDefault(); choose(list[active]); }
        else if (e.key === "Escape") { setOpen(false); setQuery(""); }
      };
      return h("div", { className: "cbx", ref: wrap, "data-open": open, style: p.style },
        p.label && h("label", { className: "cbx-l", htmlFor: id }, p.label),
        h("div", { className: "cbx-f", onClick: function () { input.current && input.current.focus(); } },
          sel && sel.icon,
          h("input", { id: id, ref: input, role: "combobox", "aria-expanded": open, "aria-controls": id + "-l", "aria-autocomplete": "list",
            "aria-activedescendant": open && list[active] ? id + "-o" + active : undefined, autoComplete: "off", spellCheck: false,
            placeholder: sel ? sel.label : p.placeholder || "Search", value: open ? query : sel ? sel.label : "",
            onFocus: function () { setOpen(true); }, onChange: function (e) { setQuery(e.target.value); setActive(0); setOpen(true); }, onKeyDown: key }),
          h("button", { type: "button", className: "cbx-chev", tabIndex: -1, "aria-label": open ? "Close list" : "Open list",
            onClick: function (e) { e.stopPropagation(); setOpen(!open); if (!open && input.current) input.current.focus(); } },
            h("svg", { width: 14, height: 14, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, "aria-hidden": true }, h("path", { d: "m6 9 6 6 6-6" })))),
        open && h("ul", { className: "cbx-menu", id: id + "-l", role: "listbox", ref: menu },
          list.length ? list.map(function (opt, i) {
            return h("li", { key: opt.value, id: id + "-o" + i, role: "option", className: "cbx-o", "aria-selected": opt.value === p.value, "data-active": i === active,
              onPointerDown: function (e) { e.preventDefault(); }, onClick: function () { choose(opt); }, onMouseMove: function () { if (i !== active) setActive(i); } },
              h("span", { className: "tick", "aria-hidden": true }, opt.value === p.value ? "✓" : ""),
              opt.icon, h("span", null, hl(opt.label, ql)), opt.meta && h("span", { className: "meta" }, opt.meta));
          }) : h("li", { className: "cbx-empty", role: "presentation" }, "No market matches “" + query + "”")));
    }

    return { Leaderboard: Leaderboard, Combobox: Combobox };
  };
})();

/* MIT License, Copyright (c) Meya Lab Studio (UI Stacks).
   Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
   documentation files (the "Software"), to deal in the Software without restriction, including without limitation
   the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to
   permit persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright
   notice and this permission notice shall be included in all copies or substantial portions of the Software.
   THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED. */
