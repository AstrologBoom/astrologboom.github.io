(function () {
  var LANGS = ["uk", "ru", "en"];
  var LOCALES = { uk: "uk-UA", ru: "ru-RU", en: "en-GB" };
  var GLYPHS = "\u2648\u2649\u264A\u264B\u264C\u264D\u264E\u264F\u2650\u2651\u2652\u2653";

  function $(s) { return document.querySelector(s); }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.textContent = html;
    return e;
  }

  // Колесо зодиака
  var wheel = $(".wheel");
  for (var i = 0; i < 12; i++) {
    var a = (i / 12) * 2 * Math.PI - Math.PI / 2;
    var g = el("i");
    g.style.left = (50 + Math.cos(a) * 40) + "%";
    g.style.top = (50 + Math.sin(a) * 40) + "%";
    var s = el("span", null, GLYPHS[i] + "\uFE0E");
    g.appendChild(s);
    wheel.appendChild(g);
  }

  function pickLang() {
    var saved = null;
    try { saved = localStorage.getItem("lang"); } catch (e) {}
    if (LANGS.indexOf(saved) >= 0) return saved;
    var n = (navigator.language || "uk").slice(0, 2).toLowerCase();
    return LANGS.indexOf(n) >= 0 ? n : "uk";
  }

  function render(lang) {
    var t = window.I18N[lang];
    document.documentElement.lang = lang;
    document.title = t.title;
    $('meta[name="description"]').setAttribute("content", t.desc);
    document.querySelectorAll("[data-i18n]").forEach(function (n) { n.textContent = t[n.dataset.i18n]; });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false");
    });

    var cards = $("#aboutCards"); cards.textContent = "";
    t.aboutCards.forEach(function (c) {
      var d = el("div", "card"); d.appendChild(el("h3", null, c[0])); d.appendChild(el("p", null, c[1])); cards.appendChild(d);
    });
    var steps = $("#chartSteps"); steps.textContent = "";
    t.chartSteps.forEach(function (c) {
      var li = el("li"), box = el("div");
      box.appendChild(el("h3", null, c[0])); box.appendChild(el("p", null, c[1]));
      li.appendChild(box); steps.appendChild(li);
    });
    var ot = $("#orderTypes"); ot.textContent = "";
    t.orderTypes.forEach(function (x) { ot.appendChild(el("li", null, x)); });
    var pv = $("#privItems"); pv.textContent = "";
    t.privItems.forEach(function (c) {
      var d = el("div", "card"); d.appendChild(el("h3", null, c[0])); d.appendChild(el("p", null, c[1])); pv.appendChild(d);
    });
    var m = $("#methodsList"); m.textContent = "";
    t.methods.forEach(function (c) {
      var d = el("div"); d.appendChild(el("dt", null, c[0])); d.appendChild(el("dd", null, c[1])); m.appendChild(d);
    });

    function fill(list, items) {
      list.textContent = "";
      if (!items.length) list.appendChild(el("p", "lead", t.newsEmpty));
      items.forEach(function (n) {
        var art = el("article"), tm = el("time", null, new Date(n.date + "T12:00:00").toLocaleDateString(LOCALES[lang], { day: "numeric", month: "long", year: "numeric" }));
        tm.setAttribute("datetime", n.date);
        var h = el("h3", null, n.title[lang]);
        if (n.test) h.appendChild(el("span", "tag", t.newsTest));
        art.appendChild(tm); art.appendChild(h);
        n.text[lang].split(/\n\s*\n/).forEach(function (para) { art.appendChild(el("p", null, para)); });
        list.appendChild(art);
      });
    }
    fill($("#newsList"), window.NEWS.slice(0, 2));
    fill($("#archiveList"), window.NEWS.slice(0, 20));

    var ob = $("#orderBtn"); if (ob && window.SITE_CONFIG) ob.href = window.SITE_CONFIG.bot;
    if (window.renderForm) window.renderForm(lang);

    var SOCIAL = ["https://t.me/AstrologBoom", null];
    [["#soc1", 0], ["#soc2", 1]].forEach(function (p) {
      var c = $(p[0]), url = SOCIAL[p[1]];
      c.textContent = "";
      c.classList.toggle("live", !!url);
      if (url) {
        var link = el("a", null, t.social[p[1]]);
        link.href = url; link.target = "_blank"; link.rel = "noopener";
        c.appendChild(link);
      } else {
        c.textContent = t.social[p[1]];
        c.appendChild(el("small", null, t.soon));
      }
    });
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      try { localStorage.setItem("lang", b.dataset.lang); } catch (e) {}
      render(b.dataset.lang);
    });
  });
  render(pickLang());

  // Режим «Архив новостей»: #archive показывает только архив, любой другой адрес — основную страницу
  function view() {
    var arch = location.hash === "#archive";
    document.querySelectorAll("main > section").forEach(function (s) {
      s.hidden = s.id === "archive" ? !arch : arch;
    });
    if (arch) window.scrollTo(0, 0);
    else if (location.hash.length > 1) {
      var target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
  }
  addEventListener("hashchange", view);
  view();

  // Звёзды
  var cv = $("#stars"), ctx = cv.getContext("2d"), stars = [], W, H;
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function size() {
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    stars = [];
    var n = Math.round(W * H / 5500);
    for (var i = 0; i < n; i++) stars.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.3 + .2, p: Math.random() * 6.28, s: Math.random() * .02 + .005 });
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    stars.forEach(function (s) {
      s.p += s.s;
      ctx.globalAlpha = still ? .7 : .35 + .5 * Math.abs(Math.sin(s.p));
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
    });
    if (!still) requestAnimationFrame(draw);
  }
  size(); draw();
  addEventListener("resize", function () { size(); if (still) draw(); });
})();
