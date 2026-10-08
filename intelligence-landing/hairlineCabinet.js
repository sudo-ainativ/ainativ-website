import HL from './hairlineKernel.js';

const {
  Cam, clamp, facing, fit, lerp, poly, prism, proj, put, rings, rrect, solid, spring, stepS,
  disposer, mk, place, register, inject, reducedMotion,
} = HL;

export const DRAWERS = 5;
const CX = 58, CW = 44, CD = 40, M = 3, GP = 2, DH = 14;
const PT = 2.4, HI = 1, WIDTH = 0.75, PULL = 30;
const REST = [0, 4.5, 1, 2.2, 0.6];
const zTop = (i, CH) => CH - M - i * (DH + GP);
const ease = (t) => t * t * (3 - 2 * t);

function carcass(P, front, g, N, CH) {
  const [ring, inner] = rings(CX, 0, CX + CW, CD, 4, 1.2);
  put(solid(g), prism(P, front, ring, inner, 0, CH));
  for (let i = 0; i < N; i++) {
    const o = rrect(CX + M - 0.8, zTop(i, CH) - DH - 0.8, CX + CW - M + 0.8, zTop(i, CH) + 0.8, 2, 4);
    mk('path', { d: poly(o.map((q) => P(q.u, CD, q.v))), class: 'nf lo' }, g);
  }
}

function drawer(P, front, parent, i, CH) {
  const g = mk('g', {}, parent);
  const xa = CX + M, xb = CX + CW - M, W = xb - xa;
  const z0 = zTop(i, CH) - DH;
  const tray = solid(g), plate = solid(g);
  const pt = (s, u, v) => P(xa + u, CD + PT + s, z0 + v);
  const dots = Array.from({ length: i + 1 }, () => mk('circle', { r: 0.8, class: 'dot m' }, g));
  const handle = mk('path', { class: 'nf' }, g);
  return {
    g, sil: plate.sil, dots,
    draw(s) {
      if (s > 3) {
        const [r, inn] = rings(xa + 1.5, CD, xb - 1.5, CD + s, 2, Math.min(1.2, s * 0.4));
        put(tray, prism(P, front, r, inn, z0 + 1.5, z0 + DH - 3.2));
      } else put(tray, { sil: '', crease: '' });
      const [pr, pi] = rings(xa, CD + s, xb, CD + PT + s, 1.6, 0.6);
      put(plate, prism(P, front, pr, pi, z0, z0 + DH));
      dots.forEach((el, k) => place(el, pt(s, 4.5 + k * 2.4, 10.4)));
      handle.setAttribute('d', poly(rrect(W / 2 - 6, 3, W / 2 + 6, 5.6, 1.2, 3).map((q) => pt(s, q.u, q.v))));
    },
  };
}

/**
 * Mounts the cabinet into `stage`. `set(f, k)` places it: f is the scroll
 * position in drawers (below 0 the cabinet rests, 0 is the first drawer fully
 * open, N - 1 the last), k the drawer drawn bright (-1 for none).
 * Pass drawerCount = 3 for the shorter cabinet; defaults to five drawers.
 */
export function mountCabinet(stage, f0 = -1, k0 = -1, drawerCount = DRAWERS) {
  const N = drawerCount, CH = 2 * M + N * DH + (N - 1) * GP;
  const bag = disposer();
  inject(document);
  stage.setAttribute('data-hairline', 'cabinet-scroll');
  const svg = mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, stage);

  const C = Cam(45, 0.5, 2.7);
  fit(C, [[CX, 0, CH], [CX + CW, 0, CH], [CX, CD, CH], [CX + CW, CD, 0], [CX + M, CD + PT + PULL, 3]], 200, 160);
  const P = proj(C), front = facing(C);

  const g = mk('g', {}, svg);
  carcass(P, front, g, N, CH);
  const gd = mk('g', {}, g);
  const items = [];
  for (let i = 0; i < N; i++) items.push(drawer(P, front, gd, i, CH));

  const sp = spring(clamp(f0, -1, N - 1));
  let lf = NaN, act = -2;

  const frame = (dt) => {
    const moving = stepS(sp, dt), f = sp.x;
    if (f !== lf) {
      lf = f;
      const r = clamp(-f, 0, 1), a = clamp(f, 0, N - 1) + 0.5;
      items.forEach((it, i) => {
        const o = ease(clamp(1 - Math.abs(a - (i + 0.5)) / WIDTH, 0, 1));
        it.draw(lerp(o * PULL, REST[i], r));
      });
    }
    return moving;
  };
  frame(0);
  const B = register(stage, frame);
  bag.add(B.unregister);

  const mark = (k) => {
    if (k === act) return;
    act = k;
    const m = k < 0 ? HI : k;
    if (k >= 0) gd.appendChild(items[k].g);
    items.forEach((it, i) => {
      it.sil.classList.toggle('hi', i === m);
      it.dots.forEach((el) => el.classList.toggle('m', i !== m));
    });
  };
  mark(k0);
  bag.add(() => svg.remove());

  return {
    set(f, k) {
      sp.t = clamp(f, -1, N - 1);
      mark(k);
      if (reducedMotion()) frame(0);
      B.wake();
    },
    destroy: bag.dispose,
  };
}
