/* Beacon Schools: Home hero slideshow.
   Requires (in order): en.js, es.js, data.js, main.js, i18n/parts/home-hero.js, then this file.
   Slides come from window.BEACON.heroSlides (data.js). The first slide is also in
   index.html (<figure data-hero-slider>) so the page works without JavaScript.
   Crossfade every 5 s; pauses on hover, on focus, when off screen and with the
   pause button (WCAG 2.2.2). With reduced motion it does not autoplay. */
(function () {
  "use strict";

  var SLIDE_MS = 3500;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function ui() { return window.BeaconUI; }
  function t(key, vars) { return ui() ? ui().t(key, vars) : key; }
  function lang() { return ui() && ui().getLang ? ui().getLang() : "en"; }

  /* A slide text may be an i18n key or plain text; plain text can carry es: { alt, note }. */
  function slideText(slide, field) {
    var l = lang();
    if (l !== "en" && slide[l] && slide[l][field]) return slide[l][field];
    return slide[field] ? t(slide[field]) : "";
  }

  /* "Photo to come" plus the slot code (G-01...), same text as other photos. */
  function placeholder(fig) {
    return ui() && ui().placeholderText ? ui().placeholderText(fig) : t("ui.photoToCome");
  }

  function el(tag, cls, attrs) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    return node;
  }

  function buildMedia(slide, firstImg) {
    if (slide.video) {
      var video = el("video", "hero-slide__media", { muted: "", loop: "", playsinline: "", preload: "none", poster: slide.src || "" });
      video.muted = true;
      video.setAttribute("data-src", slide.video);
      return video;
    }
    if (firstImg) {
      firstImg.removeAttribute("onerror");
      firstImg.removeAttribute("data-i18n-attr");
      firstImg.classList.add("hero-slide__media");
      if (slide.src && firstImg.getAttribute("src") !== slide.src) firstImg.setAttribute("src", slide.src);
      return firstImg;
    }
    return el("img", "hero-slide__media", { "data-src": slide.src, width: "800", height: "1000", loading: "lazy", decoding: "async", alt: "" });
  }

  function buildSlide(slide, index, firstImg) {
    var fig = el("figure", "hero-slide", { role: "group", "aria-roledescription": "slide" });
    if (slide.code) fig.setAttribute("data-slot", slide.code);
    if (slide.school) fig.setAttribute("data-school", slide.school);
    var media = buildMedia(slide, index === 0 ? firstImg : null);
    if (slide.position) media.style.objectPosition = slide.position;
    fig.appendChild(media);
    /* Same school badge as every other photo (main.js photoBadge). */
    var badge = slide.school && ui() && ui().photoBadge ? ui().photoBadge(slide.school) : null;
    if (badge) fig.appendChild(badge);
    /* Photo notes are not shown on the site (Diego, 2026-12-14). */
    return fig;
  }

  function HeroSlider(figure, slides) {
    this.slides = slides;
    this.index = 0;
    this.userPaused = reduceMotion.matches;
    this.hovered = false;
    this.focused = false;
    this.onScreen = true;
    this.timer = null;
    this.build(figure);
    this.bind();
    this.renderText();
    this.show(0, true);
    this.sync();
  }

  HeroSlider.prototype.build = function (figure) {
    var self = this;
    var firstImg = figure.querySelector(":scope > img");
    var root = el("div", figure.className + " hero-slider", { role: "region", "aria-roledescription": "carousel" });
    root.setAttribute("data-slot", "hero");
    var track = el("div", "hero-slider__track", { "aria-live": "off" });
    this.figs = this.slides.map(function (slide, i) {
      var fig = buildSlide(slide, i, firstImg);
      track.appendChild(fig);
      return fig;
    });

    var controls = el("div", "hero-slider__controls");
    this.toggle = el("button", "hero-slider__toggle", { type: "button" });
    controls.appendChild(this.toggle);
    this.dotsWrap = el("div", "hero-slider__dots", { role: "group" });
    this.dots = this.slides.map(function (_, i) {
      var dot = el("button", "hero-slider__dot", { type: "button", "data-index": String(i) });
      self.dotsWrap.appendChild(dot);
      return dot;
    });
    if (this.slides.length > 1) {
      controls.appendChild(this.dotsWrap);
      root.appendChild(track);
      root.appendChild(controls);
    } else {
      root.appendChild(track);
    }
    this.root = root;
    this.track = track;
    figure.replaceWith(root);
  };

  HeroSlider.prototype.bind = function () {
    var self = this;
    this.toggle.addEventListener("click", function () {
      self.userPaused = !self.userPaused;
      self.sync();
    });
    this.dotsWrap.addEventListener("click", function (e) {
      var dot = e.target.closest(".hero-slider__dot");
      if (dot) self.show(Number(dot.getAttribute("data-index")));
    });
    this.dotsWrap.addEventListener("keydown", function (e) {
      var step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (e.key === "Home" || e.key === "End") step = e.key === "Home" ? -self.index : self.slides.length - 1 - self.index;
      if (!step) return;
      e.preventDefault();
      self.show((self.index + step + self.slides.length) % self.slides.length);
      self.dots[self.index].focus();
    });
    this.root.addEventListener("pointerenter", function () { self.hovered = true; self.sync(); });
    this.root.addEventListener("pointerleave", function () { self.hovered = false; self.sync(); });
    this.root.addEventListener("focusin", function () { self.focused = true; self.sync(); });
    this.root.addEventListener("focusout", function (e) {
      if (!self.root.contains(e.relatedTarget)) { self.focused = false; self.sync(); }
    });
    document.addEventListener("visibilitychange", function () { self.sync(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        self.onScreen = entries[0].isIntersecting;
        self.sync();
      }, { threshold: 0.25 }).observe(this.root);
    }
    document.addEventListener("beacon:lang", function () { self.renderText(); self.renderControls(); });
    this.figs.forEach(function (fig) {
      var media = fig.querySelector(".hero-slide__media");
      media.addEventListener("error", function () {
        fig.classList.add("is-missing");
        fig.setAttribute("data-placeholder", placeholder(fig));
      });
    });
    var firstMedia = this.figs[0].querySelector("img");
    if (firstMedia && firstMedia.complete && firstMedia.naturalWidth === 0) {
      this.figs[0].classList.add("is-missing");
      this.figs[0].setAttribute("data-placeholder", placeholder(this.figs[0]));
    }
    /* Warm up the second slide once the page has finished loading. */
    var warm = function () { self.load(1); };
    if (document.readyState === "complete") warm(); else window.addEventListener("load", warm);
  };

  HeroSlider.prototype.load = function (i) {
    var fig = this.figs[i];
    if (!fig) return;
    var media = fig.querySelector(".hero-slide__media");
    var src = media.getAttribute("data-src");
    if (!src) return;
    media.removeAttribute("data-src");
    media.setAttribute("src", src);
  };

  HeroSlider.prototype.isRunning = function () {
    return !this.userPaused && !this.hovered && !this.focused && this.onScreen && !document.hidden && this.slides.length > 1;
  };

  HeroSlider.prototype.sync = function () {
    var self = this;
    clearTimeout(this.timer);
    this.timer = null;
    var running = this.isRunning();
    if (running) {
      var ms = this.slides[this.index].duration || SLIDE_MS;
      this.timer = setTimeout(function () { self.show((self.index + 1) % self.slides.length); }, ms);
    }
    this.track.setAttribute("aria-live", running ? "off" : "polite");
    this.playVideo();
    this.renderControls();
  };

  HeroSlider.prototype.playVideo = function () {
    var self = this;
    this.figs.forEach(function (fig, i) {
      var video = fig.querySelector("video");
      if (!video) return;
      var shouldPlay = i === self.index && !self.userPaused && !reduceMotion.matches;
      if (shouldPlay) { self.load(i); var p = video.play(); if (p && p.catch) p.catch(function () {}); }
      else video.pause();
    });
  };

  HeroSlider.prototype.show = function (i, instant) {
    var prev = this.index;
    this.index = i;
    this.load(i);
    this.load((i + 1) % this.slides.length);
    this.figs.forEach(function (fig, k) {
      fig.classList.toggle("is-active", k === i);
      fig.classList.toggle("is-prev", !instant && k === prev && k !== i);
      fig.setAttribute("aria-hidden", String(k !== i));
    });
    if (!instant) this.sync();
  };

  HeroSlider.prototype.renderText = function () {
    var self = this;
    var total = this.slides.length;
    this.root.setAttribute("aria-label", t("home.hero.slider.label"));
    this.dotsWrap.setAttribute("aria-label", t("home.hero.slider.dots"));
    this.slides.forEach(function (slide, i) {
      var fig = self.figs[i];
      var vars = { n: i + 1, total: total };
      fig.setAttribute("aria-label", t("home.hero.slider.slide", vars));
      var media = fig.querySelector(".hero-slide__media");
      var alt = slideText(slide, "alt");
      if (media.tagName === "VIDEO") media.setAttribute("aria-label", alt);
      else media.setAttribute("alt", alt);
      var note = fig.querySelector(".hero-slide__note");
      if (note) note.textContent = slideText(slide, "note");
      if (fig.classList.contains("is-missing")) fig.setAttribute("data-placeholder", placeholder(fig));
      self.dots[i].setAttribute("aria-label", t("home.hero.slider.goTo", vars));
    });
  };

  HeroSlider.prototype.renderControls = function () {
    var self = this;
    var paused = this.userPaused;
    var label = t(paused ? "home.hero.slider.play" : "home.hero.slider.pause");
    var iconHTML = ui() ? ui().icon(paused ? "play" : "pause") : "";
    this.toggle.innerHTML = iconHTML + '<span class="visually-hidden">' + (ui() ? ui().esc(label) : label) + "</span>";
    this.root.classList.toggle("is-paused", paused);
    this.dots.forEach(function (dot, i) {
      if (i === self.index) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  };

  function init() {
    var figure = document.querySelector("[data-hero-slider]");
    var slides = (window.BEACON && window.BEACON.heroSlides) || [];
    if (!figure || !slides.length) return;
    new HeroSlider(figure, slides);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
