const {
  Cam, fit, proj, facing, rings, prism, rrect, ringAt, hull, poly, open, seg,
  tween, tset, tval, tdone, disposer, mk, solid, put, pointer, register,
} = HL;

const N = 5;
const Z = [98, 78, 58, 38, 18];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let reach = value;
  const C = Cam(45, 0.5, 1.4);
  fit(C, [[0, 0, 0], [92, 72, 0], [0, 0, 128], [92, 72, 128], [0, 108, 115], [92, 108, 0]], 200, 178);
  const P = proj(C), front = facing(C);
  const g = mk('g', {}, svg);

  const [shell, seam] = rings(0, 0, 92, 72, 7, 1.6);
  put(solid(g), prism(P, front, shell, seam, 5, 128));
  // The front panel hides the body's lower edges before the drawers are painted.
  const face = rrect(8, 0, 84, 1, 2, 5);
  mk('path', { d: poly(face.map(q => P(q.u, 72, q.v * 113 + 10))), class: 'lo' }, g);

  const drawers = Z.map((z, i) => {
    const group = mk('g', {}, g);
    const top = mk('path', { class: 'lo' }, group);
    const frontPlate = mk('path', { class: 'sil' }, group);
    const crease = mk('path', { class: 'nf lo' }, group);
    const pull = mk('path', { class: 'nf' }, group);
    const rest = i === 2 ? 8 : i === 0 ? 3 : 0;
    return { z, top, frontPlate, crease, pull, x: tween(rest), rest, last: null };
  });

  function draw(d, distance) {
    if (d.last === distance) return;
    d.last = distance;
    const y = 73 + distance;
    const topRing = rrect(10, 58, 82, y, 2.6, 5);
    d.top.setAttribute('d', poly(ringAt(P, topRing, d.z + 17)));
    const rim = rrect(10, d.z, 82, d.z + 17, 2.5, 6);
    d.frontPlate.setAttribute('d', poly(rim.map(q => P(q.u, y, q.v))));
    const inner = rrect(12, d.z + 2, 80, d.z + 15, 1.5, 5);
    d.crease.setAttribute('d', open(inner.slice(0, 11).map(q => P(q.u, y + .1, q.v))));
    const handle = rrect(39, d.z + 7, 53, d.z + 10, 1.5, 6);
    d.pull.setAttribute('d', poly(handle.map(q => P(q.u, y + .2, q.v))));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    drawers.forEach(d => {
      draw(d, tval(d.x, now));
      if (!tdone(d.x, now)) moving = true;
    });
    return moving;
  });
  bag.add(B.unregister);

  let active = -1;
  let scrollIndex = -1;
  function select(index) {
    if (index === active) return;
    const from = index < 0 ? active : index;
    active = index;
    const now = performance.now();
    drawers.forEach((d, i) => {
      tset(d.x, i === index ? reach : d.rest, now, Math.abs(i - from) * 35);
      d.frontPlate.classList.toggle('hi', i === index || (index < 0 && i === 2));
    });
    read.textContent = index < 0 ? 'rest' : `drawer ${index + 1}`;
    B.wake();
  }

  // Hit test against the fixed resting positions, not the animated fronts.
  const centers = drawers.map(d => P(46, 73, d.z + 9));
  bag.add(pointer(stage, {
    move: ([x, y]) => {
      if (x < 65 || x > 340 || y < 15 || y > 310) return select(-1);
      let nearest = 0, distance = Infinity;
      centers.forEach((p, i) => {
        const gap = Math.hypot((x - p[0]) * .45, y - p[1]);
        if (gap < distance) { distance = gap; nearest = i; }
      });
      select(distance < 23 ? nearest : -1);
    },
    leave: () => select(scrollIndex),
  }));
  bag.on(window, 'message', event => {
    if (event.source !== window.parent) return;
    const index = event.data?.hairlineDrawer;
    if (!Number.isInteger(index) || index < 0 || index >= N) return;
    scrollIndex = index;
    select(index);
  });
  select(-1);
  bag.add(() => svg.replaceChildren());
  return { set: v => { reach = v; }, select, destroy: bag.dispose };
}

hairline({
  name: 'archive',
  means: 'Five drawers in a rounded archive cabinet. Point at a drawer to pull it open.',
  rules: [1, 4, 5, 8, 9, 10],
  range: [16, 38, 48],
  mount,
});
