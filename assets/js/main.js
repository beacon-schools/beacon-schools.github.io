/* Beacon Schools prototype: shared behavior.
   Requires (in order): assets/i18n/en.js, assets/i18n/es.js, assets/js/data.js, then this file.
   Works from file:// with no network. Public helpers on window.BeaconUI. */
(function () {
  "use strict";

  var DATA = window.BEACON || { schools: [], testimonials: [] };
  var I18N = window.I18N || { en: {} };
  var LANG_KEY = "beacon-lang";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var lang = "en";

  /* ---------- Storage (file:// can throw in some browsers) ---------- */
  function store(key, value) {
    try {
      if (value === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, value);
    } catch (err) { return null; }
    return null;
  }

  /* ---------- Icons (Lucide paths, inline) ---------- */
  var ICONS = {
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    externalLink: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    pause: '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>'
  };
  function icon(name, cls) {
    return '<svg class="icon ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICONS[name] || "") + "</svg>";
  }

  /* ---------- Text helpers ---------- */
  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function t(key, vars) {
    var table = I18N[lang] || {};
    var str = table[key];
    if (str == null) str = (I18N.en || {})[key];
    if (str == null) str = key;
    if (vars) Object.keys(vars).forEach(function (k) { str = str.split("{" + k + "}").join(vars[k]); });
    return str;
  }
  function schoolField(school, field) {
    if (lang !== "en" && school[lang] && school[lang][field] != null) return school[lang][field];
    return school[field];
  }
  function schoolById(id) {
    return DATA.schools.filter(function (s) { return s.id === id; })[0] || null;
  }
  function newTabHint() { return '<span class="visually-hidden"> ' + esc(t("ui.newTab")) + "</span>"; }

  /* ---------- i18n on static HTML ---------- */
  var originals = new WeakMap();
  function applyLanguage(next) {
    lang = I18N[next] ? next : "en";
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (!originals.has(el)) originals.set(el, { html: el.innerHTML });
      var key = el.getAttribute("data-i18n");
      var es = (I18N[lang] || {})[key];
      el.innerHTML = lang === "en" || es == null ? originals.get(el).html : es;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      var saved = originals.get(el) || {};
      if (!saved.attrs) { saved.attrs = {}; originals.set(el, saved); }
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        var attr = (parts[0] || "").trim();
        var key = (parts[1] || "").trim();
        if (!attr || !key) return;
        if (!(attr in saved.attrs)) saved.attrs[attr] = el.getAttribute(attr);
        var es = (I18N[lang] || {})[key];
        el.setAttribute(attr, lang === "en" || es == null ? saved.attrs[attr] : es);
      });
    });
    var titleKey = document.documentElement.getAttribute("data-i18n-title");
    if (titleKey) {
      if (!originals.has(document)) originals.set(document, { html: document.title });
      document.title = lang === "en" ? originals.get(document).html : t(titleKey);
    }
    document.querySelectorAll("[data-lang-set]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang-set") === lang));
    });
    store(LANG_KEY, lang);
    document.dispatchEvent(new CustomEvent("beacon:lang", { detail: { lang: lang } }));
  }

  function initLanguage() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-lang-set]");
      if (!btn) return;
      applyLanguage(btn.getAttribute("data-lang-set"));
    });
    var saved = store(LANG_KEY);
    applyLanguage(saved === "es" ? "es" : "en");
  }

  /* ---------- Header and mobile menu ---------- */
  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var toggle = header.querySelector(".nav-toggle");
    var nav = header.querySelector(".site-nav");
    if (!toggle || !nav) return;
    var setOpen = function (open, returnFocus) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      if (!open && returnFocus) toggle.focus();
    };
    toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) setOpen(false, true);
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("is-open") && !header.contains(e.target)) setOpen(false);
    });
    window.matchMedia("(min-width: 1100px)").addEventListener("change", function () { setOpen(false); });
  }

  /* ---------- Photo placeholders ---------- */
  /* Photo slots are named by code (data-slot="g-07", "acc-01"...): the file is
     assets/img/photos/<code>.jpg/.webp. The code shows on the "Photo to come" block. */
  var SLOT_CODE = /^(g|acc|es|ps)-\d+$/;
  function placeholderText(fig) {
    var code = fig.getAttribute("data-slot") || "";
    return t("ui.photoToCome") + (SLOT_CODE.test(code) ? " \u00b7 " + code.toUpperCase() : "");
  }
  function markMissing(img) {
    var fig = img.closest(".photo");
    if (!fig) return;
    fig.classList.add("is-missing");
    fig.setAttribute("data-placeholder", placeholderText(fig));
    img.hidden = true;
  }
  function initPhotos() {
    document.querySelectorAll(".photo > img").forEach(function (img) {
      if (img.complete && img.naturalWidth === 0) markMissing(img);
      img.addEventListener("error", function () { markMissing(img); });
    });
    document.addEventListener("beacon:lang", function () {
      document.querySelectorAll(".photo.is-missing").forEach(function (fig) {
        fig.setAttribute("data-placeholder", placeholderText(fig));
      });
    });
  }

  /* ---------- School badge on photos ----------
     Every school photo carries data-school="acc|es|ps" and gets a small white pill,
     bottom left: school logo, name and city (from BEACON.schools). The badge is
     aria-hidden: the image alt already names the school (EN and ES). Without JS
     there is no badge. The hero slideshow reuses photoBadge() for each slide. */
  function photoBadge(id) {
    var s = schoolById(id);
    if (!s) return null;
    var badge = document.createElement("span");
    badge.className = "photo-badge";
    badge.setAttribute("data-school", id);
    badge.setAttribute("aria-hidden", "true");
    badge.innerHTML =
      '<span class="photo-badge__logo"><img src="' + esc(s.logo.mark) + '" alt="" decoding="async"></span>' +
      '<span class="photo-badge__text"><strong class="photo-badge__name">' + esc(s.name) + "</strong>" +
      '<span class="photo-badge__city">' + esc(s.city) + "</span></span>";
    return badge;
  }
  function initBadges() {
    document.querySelectorAll(".photo[data-school]").forEach(function (fig) {
      if (fig.querySelector(".photo-badge")) return;
      var badge = photoBadge(fig.getAttribute("data-school"));
      if (badge) fig.appendChild(badge);
    });
  }

  /* ---------- Dialogs (native <dialog>, focus return, backdrop click) ---------- */
  var openers = new WeakMap();
  function openDialog(dialog, opener) {
    if (!dialog) return;
    openers.set(dialog, opener || document.activeElement);
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    var first = dialog.querySelector("[autofocus], h2[tabindex]") || dialog.querySelector("button, a[href]");
    if (first) first.focus();
  }
  function closeDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    else { dialog.removeAttribute("open"); restoreFocus(dialog); }
  }
  function restoreFocus(dialog) {
    var opener = openers.get(dialog);
    if (opener && typeof opener.focus === "function" && document.contains(opener)) opener.focus();
  }
  function wireDialog(dialog) {
    if (dialog.dataset.wired) return;
    dialog.dataset.wired = "1";
    dialog.addEventListener("close", function () { restoreFocus(dialog); });
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) closeDialog(dialog);
      if (e.target.closest("[data-dialog-close]")) closeDialog(dialog);
    });
  }
  function initDialogs() {
    document.querySelectorAll("dialog.dialog").forEach(wireDialog);
    document.addEventListener("click", function (e) {
      var opener = e.target.closest("[data-dialog-open]");
      if (!opener) return;
      e.preventDefault();
      var dialog = document.getElementById(opener.getAttribute("data-dialog-open"));
      if (dialog) { wireDialog(dialog); openDialog(dialog, opener); }
    });
  }

  /* Deep link: team.html#bio-tina opens that bio dialog on load */
  function openDialogFromHash() {
    var id = decodeURIComponent((location.hash || "").slice(1));
    if (!/^bio-/.test(id)) return;
    var dialog = document.getElementById(id);
    if (dialog && dialog.tagName === "DIALOG") { wireDialog(dialog); openDialog(dialog); }
  }

  /* ---------- Book a Tour chooser ---------- */
  var chooser = null;
  function chooserHTML() {
    var items = DATA.schools.map(function (s) {
      var label = t("chooser.cta", { school: s.name });
      return '<li><a class="chooser-option" data-school="' + s.id + '" href="' + esc(s.tourUrl) + '" target="_blank" rel="noopener">' +
        '<span class="chooser-option__top"><img src="' + esc(s.logo.horizontal) + '" alt="" width="220" height="40">' +
        '<span class="chooser-option__meta"><strong>' + esc(s.city) + "</strong>, " + esc(t("chooser.ages").toLowerCase()) + " " + esc(schoolField(s, "agesSummary").charAt(0).toLowerCase() + schoolField(s, "agesSummary").slice(1)) + "</span></span>" +
        '<span class="chooser-option__cta">' + esc(label) + icon("externalLink") + "</span>" + newTabHint() + "</a></li>";
    }).join("");
    return '<div class="dialog__header"><div><h2 id="tour-chooser-title" tabindex="-1">' + esc(t("chooser.title")) + "</h2><p>" + esc(t("chooser.intro")) + "</p></div>" +
      '<button type="button" class="dialog__close" data-dialog-close aria-label="' + esc(t("ui.close")) + '">' + icon("x") + "</button></div>" +
      '<div class="dialog__body"><ul class="chooser-options">' + items + '</ul><p class="chooser-help">' + t("chooser.help") + "</p></div>";
  }
  function initChooser() {
    if (!DATA.schools.length) return;
    chooser = document.createElement("dialog");
    chooser.className = "dialog";
    chooser.id = "tour-chooser";
    chooser.setAttribute("aria-labelledby", "tour-chooser-title");
    chooser.innerHTML = chooserHTML();
    document.body.appendChild(chooser);
    wireDialog(chooser);
    chooser.addEventListener("click", function (e) {
      if (e.target.closest(".chooser-option")) closeDialog(chooser);
    });
    document.addEventListener("click", function (e) {
      var opener = e.target.closest("[data-tour-chooser]");
      if (!opener) return;
      e.preventDefault();
      openDialog(chooser, opener);
    });
    document.addEventListener("beacon:lang", function () { chooser.innerHTML = chooserHTML(); });
  }

  /* ---------- Lighthouse map ---------- */
  var MAP_W = 1000, MAP_H = 600;
  var BEACON_ORIGIN = { x: 808, y: 267 }; // offshore, real coordinates in assets/img/map/build_map.py

  function pinTower() {
    return '<svg class="map-pin__tower" viewBox="0 0 34 54" aria-hidden="true" focusable="false">' +
      '<circle class="map-pin__glow" cx="17" cy="11" r="15"/>' +
      '<path d="M17 1 L26 8 H8 Z" fill="#FFFFFF"/>' +
      '<rect x="10" y="8" width="14" height="9" rx="1.5" fill="#FFFFFF"/>' +
      '<circle class="map-pin__lamp" cx="17" cy="12.5" r="3.2"/>' +
      '<path d="M11.5 19 H22.5 L25 50 H9 Z" fill="#FFFFFF"/>' +
      '<path d="M11.1 25 H22.9 L23.3 30 H10.7 Z M10.3 36 H23.7 L24.1 41 H9.9 Z" fill="var(--school)"/>' +
      '<path d="M5 51.5 Q11 48.5 17 51.5 T29 51.5" fill="none" stroke="#0B8F95" stroke-width="2.4" stroke-linecap="round"/>' +
      "</svg>";
  }

  function mapSVG(points) {
    var links = "";
    for (var i = 0; i < points.length; i++) {
      var a = points[i], b = points[(i + 1) % points.length];
      var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      var dx = b.x - a.x, dy = b.y - a.y;
      var cx = mx - dy * 0.12, cy = my + dx * 0.12;
      links += '<path class="beacon-map__link" pathLength="1" d="M' + a.x + " " + a.y + " Q" + cx.toFixed(1) + " " + cy.toFixed(1) + " " + b.x + " " + b.y + '"/>';
    }
    var o = BEACON_ORIGIN;
    return '<svg class="beacon-map__svg" viewBox="0 0 ' + MAP_W + " " + MAP_H + '" role="img" aria-labelledby="map-svg-title-{uid}">' +
      '<title id="map-svg-title-{uid}">' + esc(t("map.svgLabel")) + "</title>" +
      "<defs>" +
        '<radialGradient id="beam-grad-{uid}" gradientUnits="userSpaceOnUse" cx="' + o.x + '" cy="' + o.y + '" r="1000">' +
          '<stop offset="0" stop-color="#FFC72C" stop-opacity="0.75"/><stop offset="0.55" stop-color="#FFC72C" stop-opacity="0.18"/><stop offset="1" stop-color="#FFC72C" stop-opacity="0"/>' +
        "</radialGradient>" +
        '<radialGradient id="halo-{uid}" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFC72C" stop-opacity="0.55"/><stop offset="1" stop-color="#FFC72C" stop-opacity="0"/></radialGradient>' +
      "</defs>" +
      '<image class="beacon-map__base" href="assets/img/map/broward-basemap.webp" x="0" y="0" width="' + MAP_W + '" height="' + MAP_H + '" preserveAspectRatio="xMidYMid slice"/>' +
      '<rect class="beacon-map__tint" x="0" y="0" width="' + MAP_W + '" height="' + MAP_H + '"/>' +
      '<text class="beacon-map__label" transform="translate(985 560) rotate(-90)">' + esc(t("map.atlantic")) + "</text>" +
      '<g class="beacon-map__links">' + links + "</g>" +
      points.map(function (p, i) { return '<circle class="beacon-map__halo" data-halo-for="' + i + '" cx="' + p.x + '" cy="' + p.y + '" r="70" fill="url(#halo-{uid})"/>'; }).join("") +
      '<g class="beacon-map__beam"><path data-beam d="M' + o.x + " " + o.y + " L" + (o.x + 1100) + " " + (o.y - 70) + " L" + (o.x + 1100) + " " + (o.y + 70) + ' Z" fill="url(#beam-grad-{uid})" opacity="0"/></g>' +
      '<circle data-halo cx="' + o.x + '" cy="' + o.y + '" r="46" fill="url(#halo-{uid})" opacity="0.6"/>' +
      '<g transform="translate(' + (o.x - 11) + " " + (o.y - 30) + ')" aria-hidden="true">' +
        '<path d="M11 0 L19 6 H3 Z" fill="#FFFFFF"/><rect x="4" y="6" width="14" height="8" rx="1.5" fill="#FFFFFF"/><circle cx="11" cy="10" r="2.6" fill="#FFC72C"/>' +
        '<path d="M6 16 H16 L18.5 42 H3.5 Z" fill="#FFFFFF"/><path d="M5.6 22 H16.4 L16.8 27 H5.2 Z M4.9 32 H17.1 L17.5 37 H4.5 Z" fill="#0B2340"/>' +
      "</g>" +
      "</svg>";
  }

  function panelEmptyHTML() {
    var picks = DATA.schools.map(function (s) {
      return '<li><button type="button" class="map-panel__pick" data-pick="' + s.id + '" data-school="' + s.id + '"><span><strong>' + esc(s.name) + "</strong><span>" + esc(s.city) + "</span></span></button></li>";
    }).join("");
    return '<div class="map-panel__empty"><h3>' + esc(t("map.prompt.title")) + "</h3><p>" + esc(t("map.prompt.text")) + '</p><ul class="map-panel__picks">' + picks + "</ul></div>";
  }
  function panelSchoolHTML(s) {
    var facts = schoolField(s, "keyFacts") || [];
    var factIcons = ["check", "check", "check"];
    return '<div class="map-panel__content">' +
      '<img class="map-panel__logo" src="' + esc(s.logo.horizontal) + '" alt="" width="260" height="52" loading="lazy" decoding="async">' +
      '<div><h3 tabindex="-1">' + esc(s.name) + '</h3><p class="map-panel__city">' + esc(s.city) + ", FL</p></div>" +
      '<ul class="map-panel__facts">' +
        "<li>" + icon("users") + "<span><strong>" + esc(t("map.ages")) + ":</strong> " + esc(schoolField(s, "agesSummary")) + "</span></li>" +
        "<li>" + icon("clock") + "<span><strong>" + esc(t("map.hours")) + ":</strong> " + esc(schoolField(s, "hours")) + "</span></li>" +
        facts.map(function (f, i) { return "<li>" + icon(factIcons[i] || "check") + "<span>" + esc(f) + "</span></li>"; }).join("") +
      "</ul>" +
      '<div class="map-panel__actions">' +
        '<a class="btn btn--school btn--block" href="' + esc(s.tourUrl) + '" target="_blank" rel="noopener">' + esc(t("map.tour", { school: s.name })) + newTabHint() + "</a>" +
        '<a class="btn btn--school-outline btn--block" href="schools.html#' + s.id + '">' + esc(t("map.explore", { school: s.name })) + "</a>" +
      "</div></div>";
  }

  var mapCount = 0;
  function renderMap(root) {
    var uid = "m" + (++mapCount);
    var schools = DATA.schools;
    var points = schools.map(function (s) { return { x: s.mapPosition.x * MAP_W / 100, y: s.mapPosition.y * MAP_H / 100 }; });
    var state = { selected: null, played: false };
    var sheetQuery = window.matchMedia("(max-width: 1023px)");

    function build() {
      root.classList.add("beacon-map");
      root.innerHTML =
        '<div class="beacon-map__stage">' + mapSVG(points).split("{uid}").join(uid) +
          '<p class="beacon-map__credit">&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors</p>' +
          schools.map(function (s) {
            return '<button type="button" class="map-pin" data-school="' + s.id + '" aria-pressed="false" aria-controls="panel-' + uid + '"' +
              ' style="left:' + s.mapPosition.x + "%;top:" + s.mapPosition.y + '%">' + pinTower() +
              '<span class="map-pin__name">' + esc(s.shortName === s.name ? s.name : s.shortName) +
              '<span class="map-pin__city">' + esc(s.city) + '</span></span>' +
              '<span class="visually-hidden">' + esc(t("map.pinLabel", { school: s.name, city: s.city })) + "</span></button>";
          }).join("") +
        "</div>" +
        '<ul class="map-panel__picks map-picks-inline">' + DATA.schools.map(function (s) {
          return '<li><button type="button" class="map-panel__pick" data-school="' + s.id + '"><span><strong>' + esc(s.name) + "</strong><span>" + esc(s.city) + "</span></span></button></li>";
        }).join("") + "</ul>" +
        '<aside class="map-panel" id="panel-' + uid + '" aria-live="polite">' +
          '<button type="button" class="map-panel__close" aria-label="' + esc(t("map.closePanel")) + '">' + icon("x") + "</button>" +
          '<div class="map-panel__slot"></div>' +
        "</aside>";
      // Pin visible names are decorative duplicates of the visually hidden label.
      root.querySelectorAll(".map-pin__name").forEach(function (n) { n.setAttribute("aria-hidden", "true"); });
      if (!document.querySelector(".sheet-backdrop")) {
        var bd = document.createElement("div");
        bd.className = "sheet-backdrop";
        document.body.appendChild(bd);
      }
      layoutMode();
      renderPanel(false);
      if (state.io) { state.io.disconnect(); state.io = null; }
      if (state.played || reduceMotion.matches) finalState(); else armIntro();
    }

    function layoutMode() {
      var panel = root.querySelector(".map-panel");
      panel.classList.toggle("is-sheet", sheetQuery.matches);
      if (!sheetQuery.matches) { panel.classList.remove("is-open"); backdrop(false); }
    }
    function backdrop(open) {
      var bd = document.querySelector(".sheet-backdrop");
      if (bd) bd.classList.toggle("is-open", open);
    }

    function renderPanel(moveFocus) {
      var panel = root.querySelector(".map-panel");
      var slot = panel.querySelector(".map-panel__slot");
      var s = state.selected ? schoolById(state.selected) : null;
      if (s) panel.setAttribute("data-school", s.id); else panel.removeAttribute("data-school");
      slot.innerHTML = s ? panelSchoolHTML(s) : panelEmptyHTML();
      root.querySelectorAll(".map-pin").forEach(function (p) {
        p.setAttribute("aria-pressed", String(p.getAttribute("data-school") === state.selected));
      });
      if (s && panel.classList.contains("is-sheet")) {
        panel.classList.add("is-open");
        backdrop(true);
        if (moveFocus) panel.querySelector(".map-panel__close").focus();
      }
    }

    function closeSheet() {
      var panel = root.querySelector(".map-panel");
      if (!panel.classList.contains("is-open")) return;
      panel.classList.remove("is-open");
      backdrop(false);
      var pin = root.querySelector('.map-pin[data-school="' + state.selected + '"]');
      if (pin) pin.focus();
    }

    /* One orchestrated motion: the beam sweeps once, lights each school, draws the links, then rests. */
    function angleTo(p) { return Math.atan2(p.y - BEACON_ORIGIN.y, p.x - BEACON_ORIGIN.x) * 180 / Math.PI; }
    function norm(a) { return (a + 360) % 360; }
    function setLinks(progress) {
      root.querySelectorAll(".beacon-map__link").forEach(function (l) {
        l.style.strokeDasharray = progress >= 1 ? "" : "1";
        l.style.strokeDashoffset = progress >= 1 ? "" : String(1 - progress);
      });
    }
    function finalState() {
      state.played = true;
      root.querySelectorAll(".map-pin").forEach(function (p) { p.classList.add("is-lit"); });
      root.querySelectorAll(".beacon-map__halo").forEach(function (h) { h.classList.add("is-lit"); });
      var beam = root.querySelector("[data-beam]");
      if (beam) beam.setAttribute("opacity", "0");
      setLinks(1);
    }
    function armIntro() {
      setLinks(0);
      var stage = root.querySelector(".beacon-map__stage");
      if (!("IntersectionObserver" in window)) { finalState(); return; }
      var io = state.io = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        playIntro();
      }, { threshold: 0.45 });
      io.observe(stage);
    }
    function playIntro() {
      var beam = root.querySelector("[data-beam]");
      var pins = Array.prototype.slice.call(root.querySelectorAll(".map-pin"));
      var angles = points.map(function (p) { return norm(angleTo(p)); });
      var start = Math.max.apply(null, angles) + 22;
      var end = Math.min.apply(null, angles) - 18;
      var SWEEP = 2600, DRAW = 900, FADE = 500;
      var t0 = null;
      var ease = function (x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
      function frame(now) {
        if (state.played) return;
        if (t0 === null) t0 = now;
        var el = now - t0;
        if (el <= SWEEP) {
          var a = start + (end - start) * ease(el / SWEEP);
          beam.setAttribute("transform", "rotate(" + a.toFixed(2) + " " + BEACON_ORIGIN.x + " " + BEACON_ORIGIN.y + ")");
          beam.setAttribute("opacity", String(Math.min(1, el / 300)));
          angles.forEach(function (ang, i) {
            if (a > ang + 3) return;
            pins[i].classList.add("is-lit", "is-flaring"); // one flash as the beam passes
            var halo = root.querySelector('[data-halo-for="' + i + '"]');
            if (halo) halo.classList.add("is-lit");
          });
        } else if (el <= SWEEP + DRAW) {
          setLinks((el - SWEEP) / DRAW);
          beam.setAttribute("opacity", String(Math.max(0, 1 - (el - SWEEP) / FADE)));
        } else {
          finalState();
          return;
        }
        window.requestAnimationFrame(frame);
      }
      window.requestAnimationFrame(frame);
      // Safety net: background tabs throttle rAF; always land on the final state.
      window.setTimeout(function () { if (!state.played) finalState(); }, SWEEP + DRAW + 1500);
    }

    root.addEventListener("click", function (e) {
      var pin = e.target.closest(".map-pin, .map-panel__pick");
      if (pin) {
        state.selected = pin.getAttribute("data-school");
        var fromPick = pin.classList.contains("map-panel__pick");
        if (!state.played) finalState();
        renderPanel(e.detail === 0 || sheetQuery.matches);
        if (fromPick && !sheetQuery.matches) {
          var heading = root.querySelector(".map-panel h3[tabindex]");
          if (heading) heading.focus();
        }
        return;
      }
      if (e.target.closest(".map-panel__close")) closeSheet();
    });
    document.addEventListener("click", function (e) {
      if (e.target.classList && e.target.classList.contains("sheet-backdrop")) closeSheet();
    });
    // While the mobile sheet is open it behaves like a modal: Esc closes it and Tab stays inside.
    document.addEventListener("keydown", function (e) {
      var panel = root.querySelector(".map-panel");
      if (!panel || !panel.classList.contains("is-open")) return;
      if (e.key === "Escape") { closeSheet(); return; }
      if (e.key !== "Tab") return;
      var items = Array.prototype.slice.call(panel.querySelectorAll("button, a[href]"));
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (!panel.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    sheetQuery.addEventListener("change", function () { layoutMode(); renderPanel(false); });
    document.addEventListener("beacon:lang", build);
    build();
  }
  function initMaps() {
    document.querySelectorAll("[data-beacon-map]").forEach(renderMap);
  }

  /* ---------- Testimonials ribbon ---------- */
  var PER_SCHOOL = 3;
  function buildTestimonialList() {
    var bySchool = {};
    DATA.schools.forEach(function (s) { bySchool[s.id] = []; });
    (DATA.testimonials || []).forEach(function (item) {
      if (bySchool[item.school] && bySchool[item.school].length < PER_SCHOOL) bySchool[item.school].push(item);
    });
    DATA.schools.forEach(function (s) {
      while (bySchool[s.id].length < PER_SCHOOL) bySchool[s.id].push({ school: s.id, placeholder: true });
    });
    var list = [];
    for (var i = 0; i < PER_SCHOOL; i++) {
      DATA.schools.forEach(function (s) { list.push(bySchool[s.id][i]); });
    }
    return list;
  }
  function starsHTML(rating) {
    var n = Math.max(0, Math.min(5, Math.round(Number(rating) || 5)));
    var star = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.5l2.94 6.1 6.68.9-4.87 4.64 1.2 6.62L12 17.5l-5.95 3.26 1.2-6.62L2.38 9.5l6.68-.9z"/></svg>';
    var out = "";
    for (var i = 0; i < 5; i++) out += i < n ? star : star.replace("<svg ", '<svg class="is-off" ');
    return '<div class="quote-card__stars" role="img" aria-label="' + esc(t("ribbon.rating", { n: n })) + '">' + out + "</div>";
  }
  function quoteCardHTML(item) {
    var s = schoolById(item.school);
    if (!s) return "";
    var isPlaceholder = item.placeholder || !item.quote;
    var quote = isPlaceholder ? t("ribbon.placeholder") : item.quote;
    var caption = isPlaceholder
      ? '<span class="pending">PENDING: real parent review</span>'
      : esc(item.name) + (item.source ? ", " + esc(item.source) : "") + (item.pending ? ' <span class="pending">PENDING: approve review</span>' : "");
    return '<figure class="quote-card' + (isPlaceholder ? " quote-card--placeholder" : "") + '" data-school="' + s.id + '">' +
      '<div class="quote-card__school"><img src="' + esc(s.logo.mark || s.logo.horizontal) + '" alt="" height="40" loading="lazy" decoding="async"><span>' + esc(s.name) + "</span></div>" +
      (isPlaceholder ? "" : starsHTML(item.rating)) +
      "<blockquote><p>" + esc(quote) + "</p></blockquote>" +
      "<figcaption>" + caption + "</figcaption></figure>";
  }
  function renderRibbon(root) {
    var paused = false;
    function build() {
      var list = buildTestimonialList();
      var cards = list.map(quoteCardHTML).join("");
      var loop = !reduceMotion.matches;
      root.classList.add("ribbon");
      root.classList.toggle("is-paused", paused);
      root.querySelector(".ribbon__slot").innerHTML =
        '<div class="ribbon__viewport" tabindex="0" role="region" aria-label="' + esc(t("ribbon.listLabel")) + '">' +
          '<div class="ribbon__track" style="--ribbon-duration:' + list.length * 8 + 's">' +
            '<div class="ribbon__set">' + cards + "</div>" +
            (loop ? '<div class="ribbon__set" aria-hidden="true" inert>' + cards + "</div>" : "") +
          "</div></div>";
      var btn = root.querySelector(".ribbon__pause");
      if (btn) {
        btn.innerHTML = icon(paused ? "play" : "pause") + "<span>" + esc(t(paused ? "ribbon.play" : "ribbon.pause")) + "</span>";
        btn.removeAttribute("aria-pressed"); // the label itself says Pause or Play
      }
    }
    var btn = root.querySelector(".ribbon__pause");
    if (btn) btn.addEventListener("click", function () { paused = !paused; build(); });
    document.addEventListener("beacon:lang", build);
    reduceMotion.addEventListener("change", build);
    build();
  }
  function initRibbons() {
    document.querySelectorAll("[data-testimonials]").forEach(function (root) {
      if (!root.querySelector(".ribbon__slot")) {
        var slot = document.createElement("div");
        slot.className = "ribbon__slot";
        root.appendChild(slot);
      }
      renderRibbon(root);
    });
  }

  /* ---------- Soft reveal on scroll ----------
     Only blocks below the first screen, once each. Content stays visible without JS,
     with reduced motion, when printing and when reached with the keyboard.
     The class is removed at the end so no transform is left behind. Maps and reviews
     are skipped: they have their own motion (and the map panel is position: fixed). */
  function initReveal() {
    if (reduceMotion.matches || !("IntersectionObserver" in window)) return;
    if (document.body.matches(".page-faq, .page-privacy")) return; // reading pages stay still
    var blocks = [];
    document.querySelectorAll("main > section:not(:first-of-type) > .container").forEach(function (box) {
      Array.prototype.forEach.call(box.children, function (el) {
        if (el.matches("article.sp")) blocks.push.apply(blocks, el.children); else blocks.push(el);
      });
    });
    blocks = blocks.filter(function (el) {
      return !el.matches("[data-beacon-map], [data-testimonials], dialog") &&
        !el.querySelector("[data-beacon-map], [data-testimonials], dialog, iframe") &&
        el.getBoundingClientRect().top > window.innerHeight;
    });
    var done = function (el) { el.classList.remove("will-reveal", "is-revealing"); };
    var show = function (el) {
      io.unobserve(el);
      if (!el.classList.contains("will-reveal")) return;
      el.classList.add("is-revealing");
      window.setTimeout(function () { done(el); }, 600);
    };
    var alive = false;
    var io = new IntersectionObserver(function (entries) {
      alive = true;
      entries.forEach(function (e) { if (e.isIntersecting) show(e.target); });
    }, { rootMargin: "0px 0px -6% 0px" });
    blocks.forEach(function (el) {
      el.classList.add("will-reveal");
      el.addEventListener("focusin", function () { io.unobserve(el); done(el); }, { once: true });
      io.observe(el);
    });
    window.addEventListener("beforeprint", function () { blocks.forEach(done); });
    // Safety net: if the observer never answers, show everything.
    window.setTimeout(function () { if (!alive) blocks.forEach(done); }, 1500);
  }

  /* ---------- Boot ---------- */
  function init() {
    initHeader();
    initDialogs();
    openDialogFromHash();
    window.addEventListener("hashchange", openDialogFromHash);
    initChooser();
    initMaps();
    initRibbons();
    initLanguage();
    initPhotos();
    initBadges();
  }

  window.BeaconUI = { t: t, icon: icon, esc: esc, schoolById: schoolById, schoolField: schoolField, openDialog: openDialog, closeDialog: closeDialog, getLang: function () { return lang; }, photoBadge: photoBadge, placeholderText: placeholderText };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  window.addEventListener("load", initReveal);
})();
