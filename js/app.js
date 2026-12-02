/* ==========================================================================
   AsOne user guide — page engine.
   You normally never need to edit this file. Words are in content.js,
   pictures go in the images/ folder, looks are in css/style.css.
   ========================================================================== */
(function () {
  "use strict";

  var G = window.GUIDE;
  var SETTINGS = Object.assign({ showEmptySlots: true }, window.GUIDE_SETTINGS || {});
  var EXTS = ["png", "jpg", "jpeg", "webp"];
  var app = document.getElementById("app");
  var sidebar = document.getElementById("sidebar");
  var shell = document.getElementById("shell");

  /* ---------- small helpers ---------- */
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmt(s) {
    if (s == null) return "";
    var t = esc(s).split("{URL}").join(esc(G.site.urlLabel));
    t = t.replace(/\[([^\]]+)\]\((#[^)\s]+)\)/g, '<a href="$2">$1</a>');
    t = t.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    t = t.replace(/\*(.+?)\*/g, "<em>$1</em>");
    return t;
  }
  function plain(s) {
    return String(s == null ? "" : s).replace(/\*\*?/g, "").replace(/\[([^\]]+)\]\(#[^)]*\)/g, "$1");
  }
  function roleById(id) {
    for (var i = 0; i < G.roles.length; i++) if (G.roles[i].id === id) return G.roles[i];
    return null;
  }
  var ICON = {
    image: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-8 8"/></svg>',
    tip: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
    warn: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 20h20L12 3z"/><path d="M12 10v5M12 18h.01"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>',
    cross: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  /* ---------- screenshot slots ---------- */
  function shot(spec, opts) {
    if (!spec) return "";
    opts = opts || {};
    var cls = "shot" + (opts.small ? " shot-small" : "");
    return '<figure class="' + cls + '" data-f="' + esc(spec.f) + '" data-state="loading">' +
      '<div class="shot-frame">' +
      '<img alt="' + esc(plain(spec.c)) + '" hidden>' +
      '<div class="shot-empty">' + ICON.image +
      '<strong>Screenshot goes here</strong>' +
      '<span class="shot-what">' + esc(spec.c) + '</span>' +
      '<code>images/' + esc(spec.f) + '.png</code></div>' +
      '</div>' +
      '<figcaption>' + esc(spec.c) + '</figcaption></figure>';
  }

  var probeCache = {}; // f -> url | null
  function probe(f, cb) {
    if (f in probeCache) return cb(probeCache[f]);
    var i = 0;
    (function next() {
      if (i >= EXTS.length) { probeCache[f] = null; return cb(null); }
      var url = "images/" + f + "." + EXTS[i++];
      var img = new Image();
      img.onload = function () { probeCache[f] = url; cb(url); };
      img.onerror = next;
      img.src = url;
    })();
  }
  function hydrate(root) {
    var figs = root.querySelectorAll("figure.shot[data-state='loading']");
    Array.prototype.forEach.call(figs, function (fig) {
      probe(fig.getAttribute("data-f"), function (url) {
        var img = fig.querySelector("img");
        if (url) {
          img.src = url;
          img.hidden = false;
          fig.setAttribute("data-state", "ready");
          img.tabIndex = 0;
          img.setAttribute("role", "button");
          img.title = "Click to enlarge";
        } else {
          fig.setAttribute("data-state", SETTINGS.showEmptySlots ? "empty" : "hidden");
        }
      });
    });
  }

  /* ---------- lightbox ---------- */
  var lb = document.getElementById("lightbox");
  var lbImg = lb.querySelector("img");
  var lbCap = lb.querySelector("p");
  function openLb(src, cap) {
    lbImg.src = src; lbImg.alt = cap || ""; lbCap.textContent = cap || "";
    lb.hidden = false; document.body.classList.add("no-scroll");
    lb.querySelector("button").focus();
  }
  function closeLb() { lb.hidden = true; lbImg.removeAttribute("src"); document.body.classList.remove("no-scroll"); }
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.closest("button")) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (!lb.hidden) closeLb(); closeSearch(); }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("figure.shot img")) { e.preventDefault(); e.target.click(); }
  });
  app.addEventListener("click", function (e) {
    var img = e.target.closest && e.target.closest("figure.shot[data-state='ready'] img");
    if (img) { openLb(img.src, img.alt); return; }
    var li = e.target.closest && e.target.closest("ol.steps > li");
    if (li && !e.target.closest("a, figure, button")) li.classList.toggle("done");
  });

  /* ---------- pieces ---------- */
  function whereHtml(w) {
    if (!w) return "";
    var parts = w.split("→").map(function (p) { return '<span>' + fmt(p.trim()) + '</span>'; });
    return '<p class="where"><span class="where-label">Where to find it</span>' + parts.join('<i aria-hidden="true">›</i>') + '</p>';
  }
  function stepsHtml(steps) {
    return '<ol class="steps">' + steps.map(function (s) {
      if (typeof s === "string") return '<li><span class="st">' + fmt(s) + "</span></li>";
      return '<li><span class="st">' + fmt(s.t) + "</span>" + (s.shot ? shot(s.shot, { small: true }) : "") + "</li>";
    }).join("") + "</ol>";
  }
  function tableHtml(t) {
    if (!t) return "";
    return '<div class="table-wrap"><table class="plain"><thead><tr>' +
      t.head.map(function (h) { return "<th>" + fmt(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      t.rows.map(function (r) { return "<tr>" + r.map(function (c, i) { return (i === 0 ? '<th scope="row">' : "<td>") + fmt(c) + (i === 0 ? "</th>" : "</td>"); }).join("") + "</tr>"; }).join("") +
      "</tbody></table></div>";
  }
  function callouts(list, kind) {
    if (!list) return "";
    return list.map(function (t) {
      return '<div class="callout ' + kind + '">' + (kind === "warn" ? ICON.warn : ICON.tip) +
        '<div><b>' + (kind === "warn" ? "Be careful" : "Good to know") + '</b><p>' + fmt(t) + '</p></div></div>';
    }).join("");
  }
  function taskHtml(t) {
    return '<details class="task" open><summary><h3>' + fmt(t.title) + '</h3></summary><div class="task-body">' +
      (t.intro ? '<p class="lead-in">' + fmt(t.intro) + "</p>" : "") +
      (t.shot ? shot(t.shot) : "") +
      (t.steps ? stepsHtml(t.steps) : "") +
      tableHtml(t.table) +
      callouts(t.warns, "warn") + callouts(t.tips, "tip") +
      "</div></details>";
  }
  function flowHtml(sec) {
    if (!sec.flow) return "";
    return '<div class="flow" role="list">' + sec.flow.map(function (f, i) {
      return '<div class="flow-item" role="listitem"><span class="flow-n">' + (i + 1) + '</span>' + esc(f) + '</div>' +
        (i < sec.flow.length - 1 ? '<span class="flow-arrow" aria-hidden="true">' + ICON.arrow + '</span>' : "");
    }).join("") + '</div>' + (sec.flowNote ? '<p class="flow-note">' + fmt(sec.flowNote) + "</p>" : "");
  }
  function sectionHtml(sec, prefix) {
    return '<section class="guide-section" id="' + prefix + sec.id + '" data-nav="' + prefix + sec.id + '">' +
      "<h2>" + fmt(sec.title) + "</h2>" +
      whereHtml(sec.where) +
      (sec.intro ? '<p class="lead-in">' + fmt(sec.intro) + "</p>" : "") +
      (sec.shot ? shot(sec.shot) : "") +
      flowHtml(sec) +
      (sec.bullets ? '<ul class="bullets">' + sec.bullets.map(function (b) { return "<li>" + fmt(b) + "</li>"; }).join("") + "</ul>" : "") +
      (sec.tasks || []).map(taskHtml).join("") +
      callouts(sec.warns, "warn") + callouts(sec.tips, "tip") +
      "</section>";
  }

  /* ---------- pages ---------- */
  function homePage() {
    var cards = G.roles.map(function (r) {
      return '<a class="role-card" href="#/role/' + r.id + '">' +
        "<h3>" + esc(r.name) + "</h3><p>" + esc(r.tagline) + "</p>" +
        '<span class="role-go">Open my guide ' + ICON.arrow + "</span></a>";
    }).join("");
    return '<div class="hero"><div class="hero-in">' +
      '<p class="eyebrow">AsOne Logistics · User Guide</p>' +
      "<h1>Welcome. Let's get you started.</h1>" +
      '<p class="hero-sub">This guide shows you, step by step and with pictures, how to do your job in AsOne. <strong>No technical knowledge needed.</strong> Pick your job below, or search for what you want to do.</p>' +
      '<div class="hero-search"><label for="hero-q" class="sr-only">Search the guide</label>' +
      '<input id="hero-q" type="search" placeholder="What do you want to do?  e.g. receive a delivery" autocomplete="off">' +
      '<div class="hero-results" id="hero-results" hidden></div></div>' +
      "</div></div>" +
      '<div class="wrap">' +
      '<h2 class="center">1. Which one are you?</h2>' +
      '<p class="center muted">Choose the job that matches yours. You will only see the screens and steps that you actually use.</p>' +
      '<div class="role-grid">' + cards + "</div>" +
      '<h2 class="center spaced">2. New to AsOne? Read these first</h2>' +
      '<div class="start-grid">' +
      startCard("start/big", "The big picture", "How a uniform travels from Tailoring Center to school, in 6 steps.", "1") +
      startCard("start/sign-in", "Signing in", "Your first login and choosing a password.", "2") +
      startCard("start/menu", "The menu on the left", "What each menu item is for.", "3") +
      startCard("start/basics", "Things that work the same everywhere", "Buttons, filters, messages. Learn once, use everywhere.", "4") +
      startCard("start/words", "Words used in AsOne", "Plain-English meanings: SKU, posted, despatch and more.", "5") +
      startCard("start/help", "If something goes wrong", "What the red messages mean and what to do.", "6") +
      "</div>" +
      '<div class="callout info big"><div><b>Using this guide</b><p>Follow the numbered steps in order. <strong>Click a step to tick it off</strong> as you go. Click a picture to make it bigger. Anything in <strong>bold</strong> is a button or a box you will see on screen exactly as written.</p></div></div>' +
      "</div>";
  }
  function startCard(route, title, text, n) {
    return '<a class="start-card" href="#/' + route + '"><span class="start-n">' + n + "</span><div><h3>" + esc(title) + "</h3><p>" + esc(text) + "</p></div></a>";
  }

  function startPage() {
    var s = G.start, b = s.big;
    var big = '<section class="guide-section" id="big" data-nav="big"><h2>' + esc(b.title) + "</h2>" +
      '<p class="lead-in">' + fmt(b.intro) + "</p>" +
      '<div class="journey">' + b.steps.map(function (st) {
        return '<div class="journey-step"><span class="journey-n">' + st.n + "</span><div><h4>" + esc(st.t) + "</h4><p>" + fmt(st.d) + '</p><span class="chip">' + esc(st.who) + "</span></div></div>";
      }).join("") + "</div>" +
      '<p class="lead-in">' + fmt(b.side) + "</p>" +
      shot({ f: "shared/big-picture", c: "Optional: a picture or diagram of the whole journey (Tailoring Center → Warehouse → School)" }) +
      "</section>";

    var si = s.signin;
    var signin = '<section class="guide-section" id="sign-in" data-nav="sign-in"><h2>' + esc(si.title) + "</h2>" +
      '<p class="lead-in">' + fmt(si.intro) + "</p>" +
      '<div class="task-body flat">' + stepsHtml(si.steps) + callouts(si.tips, "tip") + "</div></section>";

    var m = s.menu;
    var menu = '<section class="guide-section" id="menu" data-nav="menu"><h2>' + esc(m.title) + "</h2>" +
      '<p class="lead-in">' + fmt(m.intro) + "</p>" + shot(m.shot) +
      '<div class="table-wrap"><table class="plain"><thead><tr><th>Menu group</th><th>What is inside</th></tr></thead><tbody>' +
      m.groups.map(function (g) { return '<tr><th scope="row">' + esc(g[0]) + "</th><td>" + esc(g[1]) + "</td></tr>"; }).join("") +
      "</tbody></table></div>" + callouts(m.tips, "tip") + "</section>";

    var ba = s.basics;
    var basics = '<section class="guide-section" id="basics" data-nav="basics"><h2>' + esc(ba.title) + "</h2>" +
      '<div class="basics-grid">' + ba.items.map(function (i) { return '<div class="basic"><h4>' + fmt(i[0]) + "</h4><p>" + fmt(i[1]) + "</p></div>"; }).join("") + "</div>" +
      callouts(ba.tips, "tip") + "</section>";

    var words = '<section class="guide-section" id="words" data-nav="words"><h2>Words used in AsOne</h2>' +
      '<p class="lead-in">Plain-English meanings for what you see on screen.</p>' +
      '<div class="table-wrap"><table class="plain words"><thead><tr><th>Word on screen</th><th>What it means</th></tr></thead><tbody>' +
      s.words.map(function (w) { return '<tr><th scope="row">' + esc(w[0]) + "</th><td>" + fmt(w[1]) + "</td></tr>"; }).join("") +
      "</tbody></table></div></section>";

    var help = '<section class="guide-section" id="help" data-nav="help"><h2>If something goes wrong</h2>' +
      '<p class="lead-in">A red message means the system refused to save and <strong>nothing was changed</strong>. Read it. It tells you what to do.</p>' +
      '<div class="table-wrap"><table class="plain"><thead><tr><th>What you see</th><th>What to do</th></tr></thead><tbody>' +
      s.trouble.map(function (t) { return '<tr><th scope="row">' + fmt(t[0]) + "</th><td>" + fmt(t[1]) + "</td></tr>"; }).join("") +
      '</tbody></table></div><div class="callout info"><div><b>Still stuck?</b><p>' + fmt(s.stuck) + "</p></div></div></section>";

    return '<div class="wrap page"><header class="page-head"><p class="eyebrow">Everyone</p><h1>Getting started</h1><p class="lead-in">Read this once. It applies to every job.</p></header>' +
      big + signin + menu + basics + words + help + nextRoles() + "</div>";
  }
  function nextRoles() {
    return '<div class="next-roles"><h2>Now open your own guide</h2><div class="chips">' +
      G.roles.map(function (r) { return '<a class="chip-link" href="#/role/' + r.id + '">' + esc(r.name) + "</a>"; }).join("") + "</div></div>";
  }

  function rolePage(r) {
    var head = '<header class="page-head role-head"><div>' +
      '<p class="eyebrow">Guide for</p><h1>' + esc(r.name) + '</h1><p class="lead-in">' + esc(r.tagline) + "</p></div></header>" +
      '<section class="guide-section" id="r-overview" data-nav="r-overview"><h2>Your job in AsOne</h2><p class="lead-in">' + fmt(r.who) + "</p>" +
      '<div class="cancan"><div class="can"><h3>' + ICON.check + " What you can do</h3><ul>" +
      r.can.map(function (c) { return "<li>" + fmt(c) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="cant"><h3>' + ICON.cross + " What you can't do</h3><ul>" +
      r.cant.map(function (c) { return "<li>" + fmt(c) + "</li>"; }).join("") + "</ul></div></div>" +
      '<div class="callout tip"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/></svg><div><b>Not seeing a button or menu item?</b><p>That is normal. If something below does not appear on your screen, your job does not use it. Nothing is wrong.</p></div></div>' +
      "</section>" +
      '<section class="guide-section" id="r-menu" data-nav="r-menu"><h2>Your menu</h2>' +
      '<p class="lead-in">These are the items you will see in the menu on the left.</p>' +
      shot({ f: r.id + "/menu", c: "The left-hand menu as " + r.name + " sees it, after signing in" }) +
      '<div class="table-wrap"><table class="plain"><thead><tr><th>Menu item</th><th>What it is for</th></tr></thead><tbody>' +
      r.menu.map(function (m) { return '<tr><th scope="row">' + esc(m[0]) + "</th><td>" + esc(m[1]) + "</td></tr>"; }).join("") +
      "</tbody></table></div></section>";
    var secs = r.sections.map(function (s) { return sectionHtml(s, "s-"); }).join("");
    var glance = '<section class="guide-section" id="r-glance" data-nav="r-glance"><h2>At a glance</h2><p class="lead-in">One table showing everything above.</p>' +
      '<div class="table-wrap"><table class="plain glance"><thead><tr><th>Screen</th><th>Can you see it?</th><th>Can you change things?</th><th>Notes</th></tr></thead><tbody>' +
      r.glance.map(function (g) { return "<tr>" + g.map(function (c, i) { return (i === 0 ? '<th scope="row">' : "<td>") + fmt(c) + (i === 0 ? "</th>" : "</td>"); }).join("") + "</tr>"; }).join("") +
      "</tbody></table></div></section>";
    var others = '<div class="next-roles"><h2>Working with someone in a different role?</h2><div class="chips">' +
      G.roles.filter(function (x) { return x.id !== r.id; }).map(function (x) { return '<a class="chip-link c-' + x.color + '" href="#/role/' + x.id + '">' + x.icon + " " + esc(x.name) + "</a>"; }).join("") +
      '<a class="chip-link" href="#/start">📘 Getting started</a></div></div>';
    return '<div class="wrap page">' + head + secs + glance + others + "</div>";
  }

  /* ---------- screenshot checklist ---------- */
  function collectSlots() {
    var map = {}, order = [];
    function add(sp, where) {
      if (!sp) return;
      if (!map[sp.f]) { map[sp.f] = { f: sp.f, c: sp.c, uses: [] }; order.push(sp.f); }
      if (map[sp.f].uses.indexOf(where) < 0) map[sp.f].uses.push(where);
    }
    function walkSection(sec, where) {
      add(sec.shot, where);
      (sec.tasks || []).forEach(function (t) {
        add(t.shot, where);
        (t.steps || []).forEach(function (s) { if (typeof s !== "string") add(s.shot, where); });
      });
    }
    var st = G.start;
    add({ f: "shared/big-picture", c: "Optional: a picture or diagram of the whole journey" }, "Getting started");
    st.signin.steps.forEach(function (s) { if (typeof s !== "string") add(s.shot, "Getting started"); });
    add(st.menu.shot, "Getting started");
    G.roles.forEach(function (r) {
      add({ f: r.id + "/menu", c: "The left-hand menu as " + r.name + " sees it" }, r.name);
      r.sections.forEach(function (s) { walkSection(s, r.name); });
    });
    return order.map(function (f) { return map[f]; });
  }
  function imagesPage() {
    var slots = collectSlots();
    var html = '<div class="wrap page"><header class="page-head"><p class="eyebrow">For whoever adds the pictures</p><h1>Screenshot checklist</h1>' +
      '<p class="lead-in">Every picture this guide wants is listed here. Take the screenshot, save it with the <strong>exact file name</strong> shown, and put it in the matching folder inside <code>images/</code>. Then refresh this page. The tick will turn green. <strong>PNG, JPG or WEBP all work.</strong></p></header>' +
      '<div class="progress" aria-live="polite"><div class="bar"><div class="bar-fill" id="bar-fill"></div></div><p id="bar-text">Checking…</p></div>' +
      '<div class="callout tip"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/></svg><div><b>Tips for good screenshots</b><p>Use a screen with realistic (not private) data. Crop to just the part of the window that matters. Keep every picture about the same width (1200 to 1600 pixels wide is ideal). Hide any real student names or phone numbers. Many screens appear in several guides and share one picture, so you take it only once.</p></div></div>' +
      '<div class="table-wrap"><table class="plain slots"><thead><tr><th>Status</th><th>Save the file as…</th><th>What to capture</th><th>Used in</th></tr></thead><tbody>' +
      slots.map(function (s) {
        return '<tr data-f="' + esc(s.f) + '"><td><span class="pill pending">Checking</span></td><td><code>images/' + esc(s.f) + '.png</code></td><td>' + esc(s.c) + "</td><td>" + esc(s.uses.join(", ")) + "</td></tr>";
      }).join("") + "</tbody></table></div></div>";
    return html;
  }
  function hydrateChecklist(root) {
    var rows = root.querySelectorAll("table.slots tbody tr");
    var total = rows.length, found = 0, done = 0;
    function update() {
      var pct = total ? Math.round(found / total * 100) : 0;
      var f = document.getElementById("bar-fill"), t = document.getElementById("bar-text");
      if (f) f.style.width = pct + "%";
      if (t) t.textContent = found + " of " + total + " pictures added" + (done < total ? " (checking…)" : "") + ".";
    }
    Array.prototype.forEach.call(rows, function (tr) {
      probe(tr.getAttribute("data-f"), function (url) {
        done++;
        var pill = tr.querySelector(".pill");
        if (url) { found++; pill.className = "pill ok"; pill.textContent = "Added"; }
        else { pill.className = "pill missing"; pill.textContent = "Missing"; }
        update();
      });
    });
    update();
  }

  /* ---------- sidebar ---------- */
  function sideLink(href, label, navId) {
    return '<a href="' + href + '" data-nav-link="' + navId + '">' + fmt(label) + "</a>";
  }
  function buildSidebar(route) {
    var html = "";
    if (route.name === "start") {
      html += '<p class="side-title">Getting started</p>';
      [["big", "The big picture"], ["sign-in", "Signing in"], ["menu", "The menu on the left"], ["basics", "Things that work the same everywhere"], ["words", "Words used in AsOne"], ["help", "If something goes wrong"]]
        .forEach(function (x) { html += sideLink("#/start/" + x[0], x[1], x[0]); });
    } else if (route.name === "role") {
      var r = roleById(route.id);
      html += '<p class="side-title">' + esc(r.name) + "</p>";
      html += sideLink("#/role/" + r.id + "/r-overview", "Your job in AsOne", "r-overview");
      html += sideLink("#/role/" + r.id + "/r-menu", "Your menu", "r-menu");
      html += '<p class="side-sub">Screens &amp; jobs</p>';
      r.sections.forEach(function (s) { html += sideLink("#/role/" + r.id + "/" + s.id, s.title, "s-" + s.id); });
      html += '<p class="side-sub">Reference</p>' + sideLink("#/role/" + r.id + "/r-glance", "At a glance", "r-glance");
    }
    sidebar.innerHTML = html;
  }
  var spy = null;
  function startSpy() {
    if (spy) spy.disconnect();
    var links = sidebar.querySelectorAll("a[data-nav-link]");
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    Array.prototype.forEach.call(links, function (a) { map[a.getAttribute("data-nav-link")] = a; });
    var current = null;
    spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var id = en.target.getAttribute("data-nav");
          if (current) current.classList.remove("active");
          current = map[id] || null;
          if (current) current.classList.add("active");
        }
      });
    }, { rootMargin: "-90px 0px -65% 0px", threshold: 0 });
    Array.prototype.forEach.call(app.querySelectorAll("[data-nav]"), function (el) { spy.observe(el); });
  }

  /* ---------- search ---------- */
  var index = [];
  function buildIndex() {
    function textOf(sec) {
      var bits = [sec.intro || "", (sec.bullets || []).join(" ")];
      (sec.tasks || []).forEach(function (t) {
        bits.push(t.title, t.intro || "");
        (t.steps || []).forEach(function (s) { bits.push(typeof s === "string" ? s : s.t); });
        (t.tips || []).forEach(function (x) { bits.push(x); });
        (t.warns || []).forEach(function (x) { bits.push(x); });
      });
      return plain(bits.join(" ")).toLowerCase();
    }
    G.roles.forEach(function (r) {
      r.sections.forEach(function (s) {
        index.push({
          title: plain(s.title), role: r.name, color: r.color, href: "#/role/" + r.id + "/" + s.id,
          tasks: (s.tasks || []).map(function (t) { return plain(t.title); }),
          hay: (plain(s.title) + " " + (s.tasks || []).map(function (t) { return plain(t.title); }).join(" ")).toLowerCase(),
          body: textOf(s)
        });
      });
    });
    var st = G.start;
    [["The big picture", "#/start/big", st.big.intro + " " + st.big.steps.map(function (x) { return x.t + " " + x.d; }).join(" ")],
     ["Signing in", "#/start/sign-in", st.signin.intro + " password email sign in log in login"],
     ["The menu on the left", "#/start/menu", st.menu.intro],
     ["Things that work the same everywhere", "#/start/basics", st.basics.items.map(function (x) { return x[0] + " " + x[1]; }).join(" ")],
     ["Words used in AsOne", "#/start/words", st.words.map(function (x) { return x[0] + " " + x[1]; }).join(" ")],
     ["If something goes wrong", "#/start/help", st.trouble.map(function (x) { return x[0] + " " + x[1]; }).join(" ") + " error problem help stuck"]
    ].forEach(function (x) {
      index.push({ title: x[0], role: "Getting started", color: "green", href: x[1], tasks: [], hay: x[0].toLowerCase(), body: plain(x[2]).toLowerCase() });
    });
  }
  function search(q) {
    q = q.trim().toLowerCase();
    if (q.length < 2) return [];
    var terms = q.split(/\s+/).filter(Boolean);
    var res = [];
    index.forEach(function (it) {
      var score = 0, ok = true;
      terms.forEach(function (t) {
        var s = 0;
        if (it.hay.indexOf(t) >= 0) s += 10;
        var m = it.body.split(t).length - 1;
        if (m) s += Math.min(m, 5);
        if (!s) ok = false;
        score += s;
      });
      if (ok) res.push({ it: it, score: score });
    });
    res.sort(function (a, b) { return b.score - a.score; });
    return res.slice(0, 8).map(function (r) { return r.it; });
  }
  function resultsHtml(list, q) {
    if (!list.length) return '<p class="no-res">Nothing found for “' + esc(q) + '”. Try a simpler word, like <em>receive</em>, <em>order</em> or <em>invoice</em>.</p>';
    return list.map(function (it) {
      return '<a class="res" href="' + it.href + '"><span class="res-role c-' + it.color + '">' + esc(it.role) + "</span><b>" + esc(it.title) + "</b>" +
        (it.tasks.length ? "<small>" + esc(it.tasks.slice(0, 3).join(" · ")) + "</small>" : "") + "</a>";
    }).join("");
  }
  var topInput = document.getElementById("q");
  var topResults = document.getElementById("results");
  function closeSearch() { topResults.hidden = true; var h = document.getElementById("hero-results"); if (h) h.hidden = true; }
  function wireSearch(input, box) {
    input.addEventListener("input", function () {
      var q = input.value;
      if (q.trim().length < 2) { box.hidden = true; return; }
      box.innerHTML = resultsHtml(search(q), q);
      box.hidden = false;
    });
    input.addEventListener("focus", function () { if (input.value.trim().length >= 2) box.hidden = false; });
    box.addEventListener("click", function (e) { if (e.target.closest("a")) { input.value = ""; box.hidden = true; } });
  }
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".search, .hero-search")) closeSearch();
  });

  /* ---------- router ---------- */
  function parse() {
    var h = (location.hash || "#/").replace(/^#\/?/, "");
    var p = h.split("/").filter(Boolean).map(decodeURIComponent);
    if (!p.length) return { name: "home" };
    if (p[0] === "start") return { name: "start", sec: p[1] };
    if (p[0] === "role" && roleById(p[1])) return { name: "role", id: p[1], sec: p[2] };
    if (p[0] === "images") return { name: "images" };
    return { name: "home" };
  }
  var lastKey = null;
  function render() {
    var route = parse();
    var key = route.name + ":" + (route.id || "");
    var same = key === lastKey;
    lastKey = key;
    if (!same) {
      var title = "AsOne User Guide";
      if (route.name === "home") { app.innerHTML = homePage(); shell.className = "shell no-side"; sidebar.innerHTML = ""; }
      else if (route.name === "start") { app.innerHTML = startPage(); shell.className = "shell"; buildSidebar(route); title = "Getting started · AsOne User Guide"; }
      else if (route.name === "role") { var r = roleById(route.id); app.innerHTML = rolePage(r); shell.className = "shell"; buildSidebar(route); title = r.name + " guide · AsOne User Guide"; }
      else if (route.name === "images") { app.innerHTML = imagesPage(); shell.className = "shell no-side"; sidebar.innerHTML = ""; title = "Screenshot checklist · AsOne User Guide"; }
      document.title = title;
      hydrate(app);
      if (route.name === "images") hydrateChecklist(app);
      startSpy();
      var hero = document.getElementById("hero-q");
      if (hero) wireSearch(hero, document.getElementById("hero-results"));
      document.body.classList.remove("side-open");
      document.body.classList.toggle("has-side", route.name === "start" || route.name === "role");
      document.querySelectorAll("[data-route]").forEach(function (a) {
        a.classList.toggle("current", a.getAttribute("data-route") === route.name || (a.getAttribute("data-route") === "role" && route.name === "role"));
      });
    }
    var target = route.sec ? document.getElementById((route.name === "role" && route.sec.indexOf("r-") !== 0 ? "s-" : "") + route.sec) : null;
    if (target) {
      target.scrollIntoView({ behavior: same ? "smooth" : "auto", block: "start" });
      target.classList.remove("flash"); void target.offsetWidth; target.classList.add("flash");
    } else if (!same) {
      window.scrollTo(0, 0);
    }
    document.body.classList.remove("side-open");
  }
  window.addEventListener("hashchange", render);

  /* ---------- header buttons ---------- */
  document.getElementById("print-btn").addEventListener("click", function () {
    document.querySelectorAll("details.task").forEach(function (d) { d.open = true; });
    window.print();
  });
  document.getElementById("side-btn").addEventListener("click", function () { document.body.classList.toggle("side-open"); });
  document.getElementById("side-scrim").addEventListener("click", function () { document.body.classList.remove("side-open"); });

  buildIndex();
  wireSearch(topInput, topResults);
  render();
})();
