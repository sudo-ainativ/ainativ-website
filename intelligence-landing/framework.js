export function initializeFramework(section) {
  "use strict";

  if (!section) return;
  var canvas = section.querySelector(".framework-particles");
  var ctx = canvas.getContext("2d", { willReadFrequently: false });
  if (!ctx) return;
  var stages = Array.prototype.slice.call(section.querySelectorAll(".framework-stage"));
  var ticks = Array.prototype.slice.call(section.querySelectorAll(".framework-progress-points i"));
  var fill = section.querySelector(".framework-progress-fill");
  var code = section.querySelector(".framework-current-code");
  var name = section.querySelector(".framework-current-name");
  var activeCopy = section.querySelector(".framework-active-copy");
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var count = 768;
  var dots = [];
  var target = 0;
  var phase = 0;
  var active = -1;
  var raf = 0;
  var lastFrame = 0;

  // A shared parametric mesh morphs between five surfaces without random scatter.
  for (var i = 0; i < count; i++) {
    var lane = Math.floor(i / 64);
    var position = i % 64;
    var u = position / 64 * Math.PI * 2;
    var v = (lane + 0.5) / 12 * Math.PI;
    var band = (lane - 5.5) / 5.5;
    var ring = 0.27 + Math.cos(v * 2) * 0.095;
    var petal = 0.25 + 0.07 * Math.cos(u * 5) + band * 0.045;
    dots.push({
      role: lane,
      offset: position / 64,
      points: [
        [Math.sin(v) * Math.cos(u) * 0.36, Math.cos(v) * 0.36, Math.sin(v) * Math.sin(u) * 0.36],
        [(position / 63 - 0.5) * 0.7, band * 0.24, Math.sin(u * 1.5 + band) * 0.095],
        [Math.cos(u) * ring, Math.sin(v * 2) * 0.095, Math.sin(u) * ring],
        [(position / 63 - 0.5) * 0.72, Math.sin(u) * 0.19 + band * 0.045, Math.cos(u) * 0.13 + band * 0.025],
        [Math.cos(u) * petal, Math.sin(u) * petal, Math.sin(u * 5) * 0.055 + band * 0.09]
      ]
    });
  }

  function updateScroll() {
    if (reduced) return;
    var rect = section.getBoundingClientRect();
    var first = stages[0].getBoundingClientRect();
    var last = stages[stages.length - 1].getBoundingClientRect();
    var focus = innerHeight * (innerWidth <= 720 ? 0.57 : 0.58);
    target = Math.max(0, Math.min(4, (focus - first.top) / Math.max(1, last.top - first.top) * 4));
    if (!raf && rect.bottom > 0 && rect.top < innerHeight) raf = requestAnimationFrame(draw);
  }

  function draw(timestamp) {
    raf = 0;
    var now = timestamp || performance.now();
    var delta = lastFrame ? Math.min(now - lastFrame, 80) : 16;
    lastFrame = now;
    phase += (target - phase) * (reduced ? 1 : 1 - Math.exp(-delta / 110));
    if (Math.abs(target - phase) < 0.001) phase = target;
    var current = Math.round(phase);
    if (current !== active) {
      active = current;
      stages.forEach(function (stage, index) {
        stage.classList.toggle("is-active", index === current);
        if (index === current) stage.setAttribute("aria-current", "step");
        else stage.removeAttribute("aria-current");
      });
      ticks.forEach(function (tick, index) { tick.classList.toggle("is-active", index <= current); });
      code.textContent = "A" + current;
      name.textContent = stages[current].querySelector("h3").textContent;
      activeCopy.textContent = stages[current].querySelector("p").textContent;
    }
    fill.style.width = phase * 25 + "%";

    var size = canvas.getBoundingClientRect().width;
    if (!size) return;
    var dpr = Math.min(devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(size * dpr)) {
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    var base = Math.min(3, Math.floor(phase));
    var fraction = phase - base;
    var colors = [[86, 103, 121], [67, 88, 108], [24, 34, 51], [18, 87, 255], [7, 91, 76]];
    // Hold each complete shape briefly so scrolling does not leave it perpetually scattered.
    var t = Math.max(0, Math.min(1, (fraction - 0.18) / 0.64));
    t = t * t * (3 - 2 * t);
    var time = reduced ? 0 : now * 0.00018;
    var yaw = -0.32 + Math.sin(time) * 0.12;
    var pitch = 0.48;
    var projected = dots.map(function (dot) {
      var start = dot.points[base];
      var end = dot.points[base + 1];
      var x = start[0] + (end[0] - start[0]) * t;
      var y = start[1] + (end[1] - start[1]) * t;
      var z = start[2] + (end[2] - start[2]) * t;
      var rx = x * Math.cos(yaw) + z * Math.sin(yaw);
      var rz = z * Math.cos(yaw) - x * Math.sin(yaw);
      var ry = y * Math.cos(pitch) - rz * Math.sin(pitch);
      var depth = y * Math.sin(pitch) + rz * Math.cos(pitch);
      var perspective = 1 / (1 - depth * 0.45);
      return { dot: dot, x: 0.5 + rx * perspective, y: 0.5 + ry * perspective, depth: depth };
    });
    projected.sort(function (a, b) { return a.depth - b.depth; });
    projected.forEach(function (point) {
      var dot = point.dot;
      var depth = Math.max(0, Math.min(1, (point.depth + 0.4) / 0.8));
      var sweep = Math.pow(Math.max(0, Math.cos((dot.offset - time * 0.45) * Math.PI * 2)), 18);
      ctx.beginPath();
      ctx.arc(point.x * size, point.y * size, Math.max(0.45, size / 300) * (0.65 + depth * 0.8 + sweep * 0.18), 0, Math.PI * 2);
      var endColor = base === 3 ? (dot.role >= 8 ? colors[3] : dot.role < 3 ? colors[2] : colors[4]) : colors[base + 1];
      ctx.fillStyle = "rgb(" + colors[base].map(function (channel, c) {
        var color = channel + (endColor[c] - channel) * t;
        return Math.round(color + (colors[3][c] - color) * sweep * 0.3);
      }).join(",") + ")";
      ctx.globalAlpha = 0.25 + depth * 0.65;
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    var bounds = canvas.getBoundingClientRect();
    if (!reduced && !document.hidden && bounds.bottom > 0 && bounds.top < innerHeight) raf = requestAnimationFrame(draw);
  }

  draw();
  addEventListener("scroll", updateScroll, { passive: true });
  addEventListener("resize", updateScroll);
  document.addEventListener("visibilitychange", updateScroll);
  updateScroll();
  return function () {
    cancelAnimationFrame(raf);
    removeEventListener("scroll", updateScroll);
    removeEventListener("resize", updateScroll);
    document.removeEventListener("visibilitychange", updateScroll);
  };
}
