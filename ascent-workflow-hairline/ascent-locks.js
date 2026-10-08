/**
 * Ascent locks: a flight of four canal locks stepping down, one per stage
 * (context, evidence, decision, delivery). The lock under the pointer
 * equalises with the one below it and its gate lowers; the other gates clamp
 * shut, staggered outwards from it. Each lock carries its number as dots on
 * its near wall. The slider is the stagger, in ms.
 *
 * The pattern: discrete items on tweens, with a hit test on each lock's own
 * rest water level, so a lock whose water moves cannot flip the choice.
 */
const {
  Cam, facing, fit, prism, proj, rings, seg, tdone, tset, tval, tween,
  disposer, mk, solid, put, place, pointer, register, unproj,
} = HL;

const NAMES = ["context", "evidence", "decision", "delivery"];
const LEN = [46, 42, 40, 36], WD = 26, GP = 8, GT = 2.4, BEAM = 9, OUT = 16;
const X0 = LEN.map((_, i) => LEN.slice(0, i).reduce((s, l) => s + l + GP, 0));
const XEND = X0[3] + LEN[3] + GP + OUT;
const ZR = [34, 27, 20, 13, 6]; // rest water levels; the last is the tailwater
const CLAMP = 2.5, STUB = 3;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  // fitted to the highest water with the beams out, so no pose leaves the frame
  const C = Cam(45, 0.5, 1.75);
  fit(C, [[0, 0, 0], [XEND, 0, 0], [0, WD + BEAM + 2, 0], [XEND, WD + BEAM + 2, 0], [0, 0, ZR[0] + 10], [XEND, WD, 0]], 200, 168);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const locks = [], gates = [];

  for (let i = 0; i < 4; i++) {
    const [ring, inner] = rings(X0[i], 0, X0[i] + LEN[i], WD, 5, 3);
    const s = solid(g), ripple = mk("path", { class: "nf lo" }, g);
    const dots = [];
    for (let k = 0; k <= i; k++) dots.push(mk("circle", { r: 1.2, class: "dot off" }, g));
    locks.push({ ring, inner, s, ripple, dots, z: tween(ZR[i]) });

    const gx = X0[i] + LEN[i] + (GP - GT) / 2;
    const [gr, gi] = rings(gx, -1.5, gx + GT, WD + 1.5, 1.2, 0.6);
    gates.push({ gx, gr, gi, s: solid(g), beam: mk("path", { class: "nf sil" }, g), o: tween(0), c: tween(0) });
  }

  // the tailwater channel below the last gate: it never moves
  const [oring, oinner] = rings(XEND - OUT, 0, XEND, WD, 4, 1.6);
  put(solid(g), prism(P, front, oring, oinner, 0, ZR[4]));

  function draw(now) {
    const lv = locks.map((l) => tval(l.z, now));
    lv.push(ZR[4]);
    locks.forEach((l, i) => {
      put(l.s, prism(P, front, l.ring, l.inner, 0, lv[i]));
      const x = X0[i], n = LEN[i];
      l.ripple.setAttribute("d", seg(P(x + n * 0.28, WD * 0.36, lv[i]), P(x + n * 0.6, WD * 0.36, lv[i])) + seg(P(x + n * 0.4, WD * 0.64, lv[i]), P(x + n * 0.72, WD * 0.64, lv[i])));
      l.dots.forEach((el, k) => place(el, P(x + n / 2 + (k - i / 2) * 4.4, WD, 4)));
    });
    gates.forEach((t, i) => {
      const top = Math.max(lv[i], lv[i + 1]) + 5 + tval(t.c, now), o = tval(t.o, now), zt = top + (STUB - top) * o;
      put(t.s, prism(P, front, t.gr, t.gi, 0, zt));
      t.beam.setAttribute("d", seg(P(t.gx + GT / 2, WD + 1.5, zt), P(t.gx + GT / 2, WD + 1.5 + BEAM, zt)));
    });
  }

  const B = register(stage, (_dt, now) => {
    draw(now);
    return [...locks, ...gates].some((e) => ["z", "o", "c"].some((k) => e[k] && !tdone(e[k], now)));
  });
  bag.add(B.unregister);

  /** The lock whose rest top the pointer is nearest the middle of; -1 outside the flight. */
  function hit([sx, sy]) {
    let best = -1, bs = 1;
    for (let i = 0; i < 4; i++) {
      const [x, y] = unproj(C, sx, sy, ZR[i]);
      const s = Math.max(Math.abs(x - (X0[i] + LEN[i] / 2)) / (LEN[i] / 2 + GP / 2), Math.abs(y - WD / 2) / (WD / 2 + 5));
      if (s <= bs) { bs = s; best = i; }
    }
    return best;
  }

  let act = -2;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    const mid = a < 0 ? 0 : a < 3 ? (ZR[a] + ZR[a + 1]) / 2 : ZR[4];
    locks.forEach((l, i) => {
      const d = Math.abs(i - from) * stag;
      tset(l.z, a >= 0 && (i === a || i === a + 1) ? mid : ZR[i], now, d);
      l.s.sil.classList.toggle("hi", i === (a < 0 ? 0 : a));
      l.dots.forEach((el) => { el.setAttribute("class", "dot " + (i === a ? "m" : "off")); });
    });
    gates.forEach((t, i) => {
      const d = Math.abs(i - from) * stag;
      tset(t.o, i === a ? 1 : 0, now, d);
      tset(t.c, a >= 0 && i !== a ? CLAMP : 0, now, d);
      t.s.sil.classList.toggle("hi", i === a);
      t.beam.classList.toggle("hi", i === a);
    });
    read.textContent = a < 0 ? "rest" : NAMES[a];
    B.wake();
  }

  draw(performance.now());
  setActive(-1);
  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { stag = v; },
    destroy: bag.dispose,
  };
}

hairline({
  name: "ascent-locks",
  means: "Four locks stepping down: the one under the pointer equalises with the next and opens its gate, the other gates clamp shut.",
  rules: [1, 2, 8, 10],
  range: [0, 60, 130],
  mount,
});
