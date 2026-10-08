import HL from './hairlineKernel.js';

/**
 * Armline: five gantry arms over a belt, one part under each. The arm under
 * the pointer drops its claw, grips the part and lifts it; the others draw
 * back up, staggered outwards from it. A part's station is the number of
 * dots on its lid. At rest one arm already holds its part. The slider is the
 * stagger, in ms.
 *
 * The pattern: discrete items. Tweens, a stagger by distance, a hit test on
 * the stations' resting screen positions, identity carried by dots.
 */
const {
  Cam, clamp, facing, fit, prism, proj, reflect, rings, rrect, seg,
  tdone, tset, tval, tween, disposer, mk, place, pointer, put, register, solid,
} = HL;

const N = 5, G = 28, X1 = N * G, YC = 15, BH = 6, BZ = 50, PH = 10, LIFT = 8, GRIP = 20;
const REST_D = [14, 5, GRIP, 9, 3], REST_L = [0, 0, LIFT, 0, 0], REST_A = 2;
const XS = (i) => 14 + i * G;

function mount({ stage, svg, read, onPick }, value) {
  const bag = disposer();
  let stag = value;
  let selected = 0;

  const C = Cam(45, 0.5, 2.2);
  fit(C, [[0, -17, 0], [X1, -17, 0], [0, 30, 0], [X1, 30, 0], [XS(0), -17, BZ + 5], [XS(N - 1), 30, BZ + 5], [XS(N - 1), YC, 0]], 200, 168);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const belt = rrect(0, 0, X1, 30, 12, 14), beltIn = rrect(1.6, 1.6, X1 - 1.6, 28.4, 10.4, 14);
  reflect(svg, g, P, front, belt, 0, 14);

  // the arms' columns stand behind the belt, so they are painted first
  for (let i = 0; i < N; i++) {
    const x = XS(i), [r, c] = rings(x - 5, -17, x + 5, -7, 3, 1);
    put(solid(g), prism(P, front, r, c, 0, BZ + 5));
  }
  put(solid(g), prism(P, front, belt, beltIn, 0, BH));
  mk("path", { d: [1, 2, 3, 4].map((k) => seg(P(k * G, 3, BH), P(k * G, 27, BH))).join(""), class: "nf lo" }, g);

  // each station, back to front: left tine, part, its dots, right tine, bar, rod, boom
  const arms = [];
  for (let i = 0; i < N; i++) {
    const x = XS(i), n = i + 1;
    const a = { x, n, d: tween(REST_D[i], 1200), l: tween(REST_L[i], 1400), key: "" };
    a.tl = solid(g); a.part = solid(g);
    a.dots = [];
    for (let k = 0; k < n; k++) a.dots.push(mk("circle", { r: 0.95, class: "dot m" }, g));
    a.tr = solid(g); a.bar = solid(g); a.rod = solid(g);
    a.rTL = rings(x - 10.2, 11, x - 7.8, 19, 1.1, 0.5); a.rTR = rings(x + 7.8, 11, x + 10.2, 19, 1.1, 0.5);
    a.rPart = rings(x - 7, 8.5, x + 7, 21.5, 3, 1);
    a.rBar = rings(x - 10.2, 13, x + 10.2, 17, 1.8, 0.7);
    a.rRod = rings(x - 2.4, 12.6, x + 2.4, 17.4, 1.6, 0.6);
    put(solid(g), prism(P, front, ...rings(x - 3.2, -14, x + 3.2, 18.6, 2.2, 0.9), BZ, BZ + 5));
    arms.push(a);
  }

  function draw(a, now) {
    const d = tval(a.d, now), l = tval(a.l, now), key = d + "|" + l;
    if (key === a.key) return;
    a.key = key;
    const zb = BZ - Math.max(d, 1.5), top = BH + PH + l;
    put(a.tl, prism(P, front, ...a.rTL, zb - 10, zb));
    put(a.tr, prism(P, front, ...a.rTR, zb - 10, zb));
    put(a.bar, prism(P, front, ...a.rBar, zb - 2.4, zb));
    put(a.rod, prism(P, front, ...a.rRod, zb, BZ));
    put(a.part, prism(P, front, ...a.rPart, BH + l, top));
    a.dots.forEach((el, k) => place(el, P(a.x + 4.6, YC + (k - (a.n - 1) / 2) * 2.3, top)));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const a of arms) { draw(a, now); if (!tdone(a.d, now) || !tdone(a.l, now)) moving = true; }
    return moving;
  });
  bag.add(B.unregister);

  // Hit: the station whose resting centre is nearest in screen x, inside its band. Neither moves.
  const sx = arms.map((a) => P(a.x, YC, 0)[0]);
  const yTop = P(XS(0), -14, BZ + 5)[1] - 6, yBot = P(XS(N - 1), 30, 0)[1] + 10;
  function hit([x, y]) {
    if (y < yTop || y > yBot) return -1;
    let b = 0;
    sx.forEach((s, i) => { if (Math.abs(x - s) < Math.abs(x - sx[b])) b = i; });
    return Math.abs(x - sx[b]) <= 24 ? b : -1;
  }

  let act = -2;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act < 0 ? REST_A : act;
    act = a;
    arms.forEach((m, i) => {
      const delay = Math.abs(i - from) * stag;
      const d = a < 0 ? REST_D[i] : i === a ? GRIP : REST_D[i] * clamp(0.35 * Math.abs(i - a), 0, 1);
      tset(m.d, d, now, delay);
      tset(m.l, a < 0 ? REST_L[i] : i === a ? LIFT : 0, now, delay + (i === a ? 300 : 0));
      const on = i === (a < 0 ? REST_A : a);
      for (const s of [m.tl, m.tr, m.bar, m.rod]) s.sil.classList.toggle("hi", on);
      m.dots.forEach((el) => el.setAttribute("class", "dot" + (on ? "" : " m")));
    });
    read.textContent = a < 0 ? "rest" : "arm " + (a + 1);
    B.wake();
  }
  setActive(selected);

  bag.add(pointer(stage, { move: (p) => { const index = hit(p); setActive(index < 0 ? selected : index); }, leave: () => setActive(selected) }));
  const pick = (event) => {
    const rect = stage.getBoundingClientRect();
    const index = hit([(event.clientX - rect.left) / rect.width * 400, (event.clientY - rect.top) / rect.height * 320]);
    if (index >= 0) onPick?.(index);
  };
  stage.addEventListener("click", pick);
  bag.add(() => stage.removeEventListener("click", pick));
  bag.add(() => svg.replaceChildren());

  return {
    setActive: (index) => { selected = index; setActive(index); },
    set: (v) => { stag = v; },
    destroy: bag.dispose,
  };
}

export function mountArmline(stage, { onPick } = {}) {
  stage.dataset.hairline = 'armline';
  const svg = mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, stage);
  return mount({ stage, svg, read: { textContent: '' }, onPick }, 90);
}
