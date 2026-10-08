// The 4A framework as an exploded stack of hairline slabs, after the Hairline "layers"
// figure (@lucasmarkes/hairline, MIT). A0 sits on top, A4 at the bottom. The shown stage
// lifts out with the bright stroke and the slabs above it part, staggered outwards from
// it. Hovering a slab shows it; clicking picks it. Drawn in a 400 × 320 viewBox; z is up.

const NS = 'http://www.w3.org/2000/svg';
const r2 = (n) => Math.round(n * 100) / 100;
const rad = (d) => (d * Math.PI) / 180;
const poly = (pts) => 'M' + pts.map((p) => r2(p[0]) + ' ' + r2(p[1])).join('L') + 'Z';
const open = (pts) => (pts.length < 2 ? '' : 'M' + pts.map((p) => r2(p[0]) + ' ' + r2(p[1])).join('L'));
const seg = (a, b) => `M${r2(a[0])} ${r2(a[1])}L${r2(b[0])} ${r2(b[1])}`;

function mk(tag, attrs, parent) {
  const el = document.createElementNS(NS, tag);
  for (const key in attrs) el.setAttribute(key, String(attrs[key]));
  parent?.appendChild(el);
  return el;
}

function camera(azDeg, k, S) {
  const c = Math.cos(rad(azDeg)), s = Math.sin(rad(azDeg)), zf = Math.sqrt(1 - k * k);
  const C = { ox: 0, oy: 0 };
  const P = (x, y, z) => {
    const X = x * c - y * s, Y = x * s + y * c;
    return [C.ox + S * X, C.oy + S * (Y * k - z * zf)];
  };
  // Centre the box of the given world points on (cx, cy).
  C.fit = (pts, cx, cy) => {
    C.ox = 0; C.oy = 0;
    let a = 1e9, b = -1e9, d = 1e9, e = -1e9;
    for (const p of pts) { const q = P(...p); a = Math.min(a, q[0]); b = Math.max(b, q[0]); d = Math.min(d, q[1]); e = Math.max(e, q[1]); }
    C.ox = cx - (a + b) / 2; C.oy = cy - (d + e) / 2;
  };
  C.P = P;
  // The world [x, y] under a viewBox point, on the plane at height z.
  C.unproj = (sx, sy, z) => {
    const X = (sx - C.ox) / S, Y = ((sy - C.oy) / S + z * zf) / k;
    return [X * c + Y * s, -X * s + Y * c];
  };
  C.front = (q) => q.nu * s + q.nv * c >= -1e-6;
  return C;
}

function rrect(u0, v0, u1, v1, r, n) {
  const out = [];
  for (const [cu, cv, a0] of [[u1 - r, v1 - r, 0], [u0 + r, v1 - r, 90], [u0 + r, v0 + r, 180], [u1 - r, v0 + r, 270]])
    for (let k = 0; k <= n; k++) {
      const a = rad(a0 + (90 * k) / n), ca = Math.cos(a), sa = Math.sin(a);
      out.push({ u: cu + r * ca, v: cv + r * sa, nu: ca, nv: sa });
    }
  return out;
}

function hull(input) {
  const pts = input.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const x = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const p of pts) { while (lo.length > 1 && x(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = pts.length - 1; i >= 0; i--) { const p = pts[i]; while (up.length > 1 && x(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  lo.pop(); up.pop();
  return lo.concat(up);
}

// The one cyclic run of ring samples that face the camera.
function run(ring, keep) {
  const n = ring.length;
  let s = -1;
  for (let i = 0; i < n; i++) if (keep(ring[i]) && !keep(ring[(i + n - 1) % n])) { s = i; break; }
  if (s < 0) return keep(ring[0]) ? ring.slice() : [];
  const out = [];
  for (let k = 0; k < n && keep(ring[(s + k) % n]); k++) out.push(ring[(s + k) % n]);
  return out;
}

// Single-stroke capitals on a 4 × 6 grid, strokes split by ";".
const FONT = {
  D: '0,0 0,6 2,6 4,4.5 4,1.5 2,0 0,0', X: '0,0 4,6;4,0 0,6',
  A: '0,6 2,0 4,6;.9,3.6 3.1,3.6', C: '4,1 3,0 1,0 0,1 0,5 1,6 3,6 4,5', E: '4,0 0,0 0,6 4,6;0,3 3,3',
  F: '4,0 0,0 0,6;0,3 3,3', G: '4,1 3,0 1,0 0,1 0,5 1,6 3,6 4,5 4,3 2,3', I: '0,0 4,0;2,0 2,6;0,6 4,6',
  L: '0,0 0,6 4,6', M: '0,6 0,0 2,3 4,0 4,6', N: '0,6 0,0 4,6 4,0', O: '1,0 3,0 4,1 4,5 3,6 1,6 0,5 0,1 1,0',
  P: '0,6 0,0 3,0 4,1 4,2 3,3 0,3', R: '0,6 0,0 3,0 4,1 4,2 3,3 0,3;2,3 4,6',
  S: '4,1 3,0 1,0 0,1 0,2 1,3 3,3 4,4 4,5 3,6 1,6 0,5', T: '0,0 4,0;2,0 2,6', V: '0,0 2,6 4,0', W: '0,0 1,6 2,3 3,6 4,0',
};

const N = 5, L = 100, R = 18, TH = 5, CB = 1.6, STEP = 45, SPREAD = 26;
const CW = 6, GW = 1.1, GH = 1.25, TY = 11.5;
const zr = (i) => 18 * i + 0.8 * i * i;
const GX = 0.293 * R, GL = [GX, L - GX], GR = [L - GX, GX];
const EASE = (t) => { // cubic-bezier(.32, .72, 0, 1), solved for x
  let lo = 0, hi = 1, u = t;
  const bx = (v) => 3 * (1 - v) * (1 - v) * v * 0.32 + 3 * (1 - v) * v * v * 0 + v * v * v;
  const by = (v) => 3 * (1 - v) * (1 - v) * v * 0.72 + 3 * (1 - v) * v * v * 1 + v * v * v;
  for (let i = 0; i < 22; i++) { if (bx(u) < t) lo = u; else hi = u; u = (lo + hi) / 2; }
  return by(u);
};

// A name as polylines of world [x, y] on the slab's top plane, centred along its front edge.
function spell(name) {
  const x0 = L / 2 - (name.length * CW - (CW - 4 * GW)) / 2, out = [];
  [...name].forEach((ch, k) => (FONT[ch] || '').split(';').filter(Boolean).forEach((s) => {
    out.push(s.split(' ').map((p) => { const [u, v] = p.split(',').map(Number); return [x0 + k * CW + u * GW, L - TY + v * GH]; }));
  }));
  return out;
}

// names are in stage order; stage 0 is drawn as the top slab. onPick(stage) is called on a click.
export function mountLayers(host, names, { onPick, hoverEnabled = true } = {}) {
  const svg = mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, host);
  const C = camera(45, 0.5, 1.5);
  const top = zr(N - 1) + SPREAD + TH;
  C.fit([[0, 0, 0], [L, 0, 0], [0, L, 0], [L, L, 0], [0, 0, top], [L, L, top]], 200, 160);
  const P = C.P;
  const ring = rrect(0, 0, L, L, R, 14), inner = rrect(CB, CB, L - CB, L - CB, R - CB, 14);
  const ringAt = (rg, z) => rg.map((q) => P(q.u, q.v, z));

  // Bottom to top: each guide is painted after the slab below it and before the slab above.
  const g = mk('g', {}, svg), slabs = [], guides = [];
  for (let i = 0; i < N; i++) {
    if (i) guides.push({ el: mk('path', { class: 'nf dash' }, g), key: '' });
    const gr = mk('g', {}, g);
    slabs.push({
      sil: mk('path', { class: 'sil' }, gr), cr: mk('path', { class: 'nf lo' }, gr),
      name: mk('path', { class: 'nf sil' }, gr), word: spell(names[N - 1 - i]),
      from: 0, to: 0, t0: -1e9, drawn: NaN,
    });
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const value = (s, now) => {
    const p = Math.min(1, Math.max(0, (now - s.t0) / 700));
    return s.from + (s.to - s.from) * (reduced.matches ? 1 : EASE(p));
  };

  let raf = 0, act = -1, active = 0, hover = -1;
  const tick = (now) => {
    raf = 0;
    let moving = false;
    const zs = slabs.map((s, i) => { if (!reduced.matches && now < s.t0 + 700) moving = true; return zr(i) + value(s, now); });
    slabs.forEach((s, i) => {
      if (zs[i] === s.drawn) return;
      s.drawn = zs[i];
      s.sil.setAttribute('d', poly(hull(ringAt(ring, zs[i] + TH).concat(ringAt(ring, zs[i])))));
      s.cr.setAttribute('d', open(ringAt(run(inner, C.front), zs[i] + TH)));
      s.name.setAttribute('d', s.word.map((w) => open(w.map(([x, y]) => P(x, y, zs[i] + TH)))).join(''));
    });
    guides.forEach((gd, i) => {
      const a = zs[i] + TH, b = zs[i + 1], key = a + ',' + b;
      if (key === gd.key) return;
      gd.key = key;
      gd.el.setAttribute('d', seg(P(GL[0], GL[1], a), P(GL[0], GL[1], b)) + seg(P(GR[0], GR[1], a), P(GR[0], GR[1], b)));
    });
    if (moving) raf = requestAnimationFrame(tick);
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };

  // Lifts slab a out of the stack. The stagger spreads outwards from it.
  function show(a) {
    if (a === act) return;
    const now = performance.now(), from = act < 0 ? a : act;
    act = a;
    slabs.forEach((s, i) => {
      const to = i < a ? 0 : i === a ? SPREAD * 0.45 : SPREAD;
      if (s.to === to) return;
      s.from = value(s, now); s.to = to; s.t0 = now + Math.abs(i - from) * STEP;
    });
    slabs.forEach((s, i) => { s.sil.classList.toggle('hi', i === a); s.name.classList.toggle('hi', i === a); });
    wake();
  }
  const refresh = () => show(hover >= 0 ? hover : N - 1 - active);

  // The slab under a viewBox point, topmost first, tested where the slabs are drawn now: the
  // parted stack exposes each front edge, so every name can be pointed at.
  const inside = (q) => q[0] > -3 && q[0] < L + 3 && q[1] > -3 && q[1] < L + 3;
  const hit = (x, y) => {
    for (let i = N - 1; i >= 0; i--) {
      const z = Number.isNaN(slabs[i].drawn) ? zr(i) : slabs[i].drawn;
      if (inside(C.unproj(x, y, z + TH)) || inside(C.unproj(x, y, z))) return i;
    }
    return -1;
  };
  const at = (event) => {
    const r = host.getBoundingClientRect();
    return hit(((event.clientX - r.left) / r.width) * 400, ((event.clientY - r.top) / r.height) * 320);
  };
  const onMove = (event) => {
    if (event.pointerType !== 'mouse') return;
    if (!hoverEnabled) { host.style.cursor = 'pointer'; return; }
    const i = at(event);
    host.style.cursor = i >= 0 ? 'pointer' : '';
    if (i !== hover) { hover = i; refresh(); }
  };
  const onLeave = () => { hover = -1; host.style.cursor = ''; refresh(); };
  const onClick = (event) => { const i = at(event); if (i >= 0) onPick?.(N - 1 - i); };
  host.addEventListener('pointermove', onMove);
  host.addEventListener('pointerleave', onLeave);
  host.addEventListener('click', onClick);

  tick(performance.now());
  return {
    // The stage the page is on; a hovered slab is shown over it until the pointer leaves.
    setActive: (stage) => { active = stage; refresh(); },
    destroy: () => {
      cancelAnimationFrame(raf);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('click', onClick);
      svg.remove();
    },
  };
}
