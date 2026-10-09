import HL from './hairlineKernel.js';

const {
  Cam, fit, prism, proj, facing, rings, rrect, seg,
  tdone, tset, tval, tween, disposer, mk, place, put, register, solid,
} = HL;

const G = 28, BH = 6, BZ = 50, PH = 10, LIFT = 8, GRIP = 20, REST = 5, YC = 15;
const XS = (i) => 14 + i * G;
const PLATES = ['Fund', 'Prove', 'Non-fund'];

// Seven input stations on a belt, then a three-plate stack that lifts apart when the portfolio is ranked.
export function mountAscentIso(stage, labels) {
  const bag = disposer();
  const N = labels.length, X1 = N * G, PX0 = X1 + 14, PX1 = X1 + 52;
  const svg = mk('svg', { viewBox: '0 0 1000 500', 'aria-hidden': 'true' }, stage);

  const C = Cam(28, 0.5, 3.5);
  fit(C, [[0, -17, 0], [PX1 + 40, -17, 0], [0, 38, 0], [PX1 + 40, 38, 0], [XS(0), -17, BZ + 5], [XS(N - 1), 30, BZ + 5]], 500, 232);
  const P = proj(C), front = facing(C);
  const g = mk('g', {}, svg);

  const belt = rrect(0, 0, X1 + 60, 30, 12, 14), beltIn = rrect(1.6, 1.6, X1 + 58.4, 28.4, 10.4, 14);

  for (let i = 0; i < N; i++) {
    const x = XS(i), [r, c] = rings(x - 5, -17, x + 5, -7, 3, 1);
    put(solid(g), prism(P, front, r, c, 0, BZ + 5));
  }
  put(solid(g), prism(P, front, belt, beltIn, 0, BH));
  mk('path', { d: Array.from({ length: N }, (_, k) => seg(P((k + 1) * G, 3, BH), P((k + 1) * G, 27, BH))).join(''), class: 'nf lo' }, g);

  const arms = labels.map((label, i) => {
    const x = XS(i), n = i + 1;
    const a = { x, n, d: tween(REST, 1100), l: tween(0, 1300), key: '', on: false, done: false };
    a.tl = solid(g); a.part = solid(g);
    a.dots = Array.from({ length: n }, () => mk('circle', { r: 0.8, class: 'dot m' }, g));
    a.tr = solid(g); a.bar = solid(g); a.rod = solid(g);
    a.rTL = rings(x - 10.2, 11, x - 7.8, 19, 1.1, 0.5); a.rTR = rings(x + 7.8, 11, x + 10.2, 19, 1.1, 0.5);
    a.rPart = rings(x - 7, 8.5, x + 7, 21.5, 3, 1);
    a.rBar = rings(x - 10.2, 13, x + 10.2, 17, 1.8, 0.7);
    a.rRod = rings(x - 2.4, 12.6, x + 2.4, 17.4, 1.6, 0.6);
    put(solid(g), prism(P, front, ...rings(x - 3.2, -14, x + 3.2, 18.6, 2.2, 0.9), BZ, BZ + 5));
    const [lx, ly] = P(x, 37, 0);
    a.text = mk('text', { x: lx, y: ly + 12, class: 'lbl' }, svg);
    a.text.textContent = label;
    return a;
  });

  const plates = PLATES.map((name, k) => {
    const p = { k, t: tween(0, 1000), key: '', el: solid(g), ring: rings(PX0, 3, PX1, 27, 5, 1.2) };
    p.text = mk('text', { class: 'lbl plt' }, svg);
    p.text.textContent = name;
    return p;
  });

  function draw(a, now) {
    const d = tval(a.d, now), l = tval(a.l, now), key = d + '|' + l;
    if (key === a.key) return;
    a.key = key;
    const zb = BZ - Math.max(d, 1.5), top = BH + PH + l;
    put(a.tl, prism(P, front, ...a.rTL, zb - 10, zb));
    put(a.tr, prism(P, front, ...a.rTR, zb - 10, zb));
    put(a.bar, prism(P, front, ...a.rBar, zb - 2.4, zb));
    put(a.rod, prism(P, front, ...a.rRod, zb, BZ));
    put(a.part, prism(P, front, ...a.rPart, BH + l, top));
    a.dots.forEach((el, k) => place(el, P(a.x + 4.6, YC + (k - (a.n - 1) / 2) * 1.9, top)));
  }
  function drawPlate(p, now) {
    const s = tval(p.t, now), key = String(s);
    if (key === p.key) return;
    p.key = key;
    const z0 = BH + p.k * (3.5 + s * 17);
    put(p.el, prism(P, front, ...p.ring, z0, z0 + 3));
    const [tx, ty] = P(PX1 + 2, 15, z0 + 1.5);
    p.text.setAttribute('x', String(tx + 10));
    p.text.setAttribute('y', String(ty + 4));
    p.text.style.opacity = String(Math.min(1, s * 1.6));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const a of arms) { draw(a, now); if (!tdone(a.d, now) || !tdone(a.l, now)) moving = true; }
    for (const p of plates) { drawPlate(p, now); if (!tdone(p.t, now)) moving = true; }
    return moving;
  });
  bag.add(B.unregister);

  // step -1: idle; 0..N-1: reading input i; N: ranking; N+1: portfolio ready
  function setStep(step) {
    const now = performance.now();
    arms.forEach((a, i) => {
      const live = step === i, done = step > i;
      tset(a.d, live ? GRIP : REST, now, 0);
      tset(a.l, live ? LIFT : 0, now, live ? 250 : 0);
      for (const s of [a.tl, a.tr, a.bar, a.rod]) s.sil.classList.toggle('hi', live);
      a.part.sil.classList.toggle('pend', !live && !done);
      a.dots.forEach((el) => el.setAttribute('class', 'dot' + (live ? '' : done ? ' m' : ' off')));
      a.text.classList.toggle('on', live);
      a.text.classList.toggle('dn', done);
    });
    plates.forEach((p) => {
      tset(p.t, step >= N ? 1 : 0, now, step >= N ? p.k * 140 : 0);
      p.el.sil.classList.toggle('hi', step > N && p.k === 0);
    });
    B.wake();
  }
  setStep(-1);

  bag.add(() => svg.remove());
  return { setStep, destroy: bag.dispose };
}
