/* Shared dashboard shell: nav + Motion reveals. Reads <body data-region>
   ("apac" | "eu") and data-article (path to the write-up). */
(function () {
  var body = document.body;
  var region = body.getAttribute("data-region");
  var article = body.getAttribute("data-article");
  var nav = document.createElement("nav");
  nav.className = "dk-nav";
  nav.setAttribute("aria-label", "Site");
  nav.innerHTML =
    '<a class="dk-skip" href="#dash-main">Skip to the dashboard</a>' +
    '<a class="dk-home" href="/"><span aria-hidden="true">&larr;</span><b>Stef With</b></a>' +
    '<span class="dk-switch" role="group" aria-label="Region">' +
    '<a href="/apac-ai-marketing-dash/"' + (region === "apac" ? ' aria-current="page"' : "") + ">APAC</a>" +
    '<a href="/eu-ai-marketing-dash/"' + (region === "eu" ? ' aria-current="page"' : "") + ">Europe</a>" +
    "</span>" +
    '<span class="dk-right">' +
    '<button type="button" class="dk-copy"><span class="lbl">Copy link</span><span class="dk-sr" aria-live="polite"></span></button>' +
    (article ? '<a class="dk-read" href="' + article + '"><span class="long">Read the findings</span><span class="short">Findings</span><span class="arr" aria-hidden="true">&rarr;</span></a>' : "") +
    "</span>";
  body.insertBefore(nav, body.firstChild);

  /* Copy link: copies the current URL, which keeps the open tab and market (#markets/JPN).
     Adapted from UI Stacks "Copy button" (MIT, (c) Meya Lab Studio). */
  /* Skip link: move focus without touching the hash, which holds the open tab */
  nav.querySelector(".dk-skip").addEventListener("click", function (e) {
    var main = document.getElementById("dash-main");
    if (!main) return;
    e.preventDefault();
    main.setAttribute("tabindex", "-1");
    main.style.outline = "none";
    main.focus({ preventScroll: true });
    main.scrollIntoView({ block: "start" });
  });

  /* Common questions: shown from the page's own FAQ markup, so the two can't drift apart */
  (function () {
    var src = document.querySelector('script[type="application/ld+json"]'), faq;
    try { faq = JSON.parse(src.textContent)["@graph"].filter(function (n) { return n["@type"] === "FAQPage"; })[0]; } catch (e) {}
    if (!faq) return;
    var sec = document.createElement("section");
    sec.className = "dk-faq";
    sec.setAttribute("aria-label", "Common questions");
    var t = document.createElement("h2");
    t.textContent = "Common questions";
    sec.appendChild(t);
    faq.mainEntity.forEach(function (q) {
      var d = document.createElement("details"), s = document.createElement("summary"), p = document.createElement("p");
      s.textContent = q.name;
      p.textContent = q.acceptedAnswer.text;
      d.appendChild(s); d.appendChild(p); sec.appendChild(d);
    });
    var root = document.getElementById("root");
    root.parentNode.insertBefore(sec, root.nextSibling);
  })();

  var copyBtn = nav.querySelector(".dk-copy"), lbl = copyBtn.querySelector(".lbl"), live = copyBtn.querySelector(".dk-sr"), t;
  function done(ok) {
    lbl.textContent = ok ? "Copied" : "Couldn\u2019t copy";
    copyBtn.classList.toggle("is-done", ok);
    live.textContent = ok ? "Link copied" : "";
    clearTimeout(t);
    t = setTimeout(function () { lbl.textContent = "Copy link"; copyBtn.classList.remove("is-done"); live.textContent = ""; }, 2000);
  }
  copyBtn.addEventListener("click", function () {
    var url = location.href;
    var fallback = function () {
      var ta = document.createElement("textarea");
      ta.value = url; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta); done(ok);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(function () { done(true); }, fallback);
    else fallback();
  });

  var M = window.Motion;
  if (!M) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ease = [0.23, 1, 0.32, 1];
  var seen = new WeakSet();
  var selector = ".dash-card, .card, .dk-reveal";

  function reveal(el, i) {
    if (seen.has(el)) return;
    seen.add(el);
    el.style.opacity = "0";
    M.inView(
      el,
      function () {
        if (reduce) {
          M.animate(el, { opacity: [0, 1] }, { duration: 0.3 });
          return;
        }
        M.animate(el, { opacity: [0, 1], y: [18, 0] }, { duration: 0.7, ease: ease, delay: Math.min(i, 6) * 0.05 });
      },
      { margin: "0px 0px -8% 0px" }
    );
  }
  /* Recharts gives every scatter point role="img" but no name: add one */
  function nameDots() {
    var dots = document.querySelectorAll('.recharts-scatter-symbol[role="img"]:not([aria-label])');
    for (var i = 0; i < dots.length; i++) {
      var src = dots[i].querySelector("[data-label]");
      if (src) dots[i].setAttribute("aria-label", src.getAttribute("data-label"));
      else if (dots[i].querySelector('[role="button"]')) dots[i].setAttribute("role", "presentation");
    }
  }
  function scan() {
    nameDots();
    var els = document.querySelectorAll(selector);
    var n = 0;
    for (var i = 0; i < els.length; i++) if (!seen.has(els[i])) reveal(els[i], n++);
  }
  var pending = false;
  new MutationObserver(function () {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; scan(); });
  }).observe(document.getElementById("root") || body, { childList: true, subtree: true });
  scan();
})();
