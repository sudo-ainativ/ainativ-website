(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Film grain (same feel as cinematic.html: ~1px, 24fps) ---------- */
  var canvas = document.querySelector(".grain");
  if (canvas && !reduce) {
    var ctx = canvas.getContext("2d");
    var W = 256, H = 256, frames = [], f = 0, last = 0;
    canvas.width = W; canvas.height = H;
    canvas.style.imageRendering = "pixelated";
    for (var n = 0; n < 6; n++) {
      var img = ctx.createImageData(W, H), d = img.data;
      for (var i = 0; i < d.length; i += 4) {
        var v = Math.random() * 255;
        d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255;
      }
      frames.push(img);
    }
    // tile the 256px noise across the screen at ~1 css px per grain
    var resize = function () {
      canvas.style.width = "100%"; canvas.style.height = "100%";
      canvas.width = Math.ceil(window.innerWidth); canvas.height = Math.ceil(window.innerHeight);
    };
    resize();
    window.addEventListener("resize", resize);
    var tick = function (t) {
      if (t - last > 1000 / 24) {
        last = t; f = (f + 1) % frames.length;
        for (var y = 0; y < canvas.height; y += H)
          for (var x = 0; x < canvas.width; x += W) ctx.putImageData(frames[f], x, y);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- Stat count-up ---------- */
  var easeOutCubic = function (t) { return 1 - Math.pow(1 - t, 3); };
  var stats = Array.prototype.slice.call(document.querySelectorAll(".stat-value"));
  var render = function (el, v) {
    el.textContent = v.toFixed(+el.dataset.decimals) + el.dataset.suffix;
  };
  var run = function () {
    stats.forEach(function (el, i) {
      var target = parseFloat(el.dataset.target);
      if (reduce) { render(el, target); return; }
      var dur = 1500 + i * 80, delay = 480 + i * 90, start = null;
      setTimeout(function () {
        var step = function (t) {
          if (start === null) start = t;
          var p = Math.min(1, (t - start) / dur);
          render(el, target * easeOutCubic(p));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }, delay);
    });
  };
  var footer = document.querySelector(".stats");
  if ("IntersectionObserver" in window && footer) {
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); run(); }
    }, { threshold: 0.25 });
    io.observe(footer);
  } else {
    run();
  }

  /* ---------- Scroll: navy hero -> white page (same rule as cinematic.html) ---------- */
  var hero = document.querySelector(".hero");
  var video = document.querySelector(".bg-video");
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var isLight = null;
  var updateTheme = function () {
    var light = hero.getBoundingClientRect().bottom < window.innerHeight * 0.45;
    if (light === isLight) return;
    isLight = light;
    document.body.classList.toggle("light", light);
    if (themeMeta) themeMeta.setAttribute("content", light ? "#ffffff" : "#07111f");
    // pause the hidden video once it has faded out, resume when coming back
    if (video) {
      if (light) setTimeout(function () { if (isLight) video.pause(); }, 750);
      else video.play().catch(function () {});
    }
  };
  updateTheme();
  window.addEventListener("scroll", updateTheme, { passive: true });
  window.addEventListener("resize", updateTheme);

  /* ---------- Section reveals ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); rio.unobserve(en.target); }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { rio.observe(el); });
  }

  /* ---------- Mobile menu ---------- */
  var body = document.body;
  var burger = document.querySelector(".burger");
  var menu = document.getElementById("mobile-menu");
  var overlay = document.querySelector(".menu-overlay");

  var setMenu = function (open) {
    body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.hidden = !open;
    overlay.hidden = !open;
  };

  burger.addEventListener("click", function () { setMenu(!body.classList.contains("menu-open")); });
  overlay.addEventListener("click", function () { setMenu(false); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && body.classList.contains("menu-open")) { setMenu(false); burger.focus(); }
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 720 && body.classList.contains("menu-open")) setMenu(false);
  });
})();
