// Each paper dot warms up and cools down independently, leaving a soft wake.
export function initDotSpotlight() {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const transition = document.querySelector('.workflow-reveal');
  let transitionSurface;
  if (transition) {
    transitionSurface = document.createElement('div');
    transitionSurface.className = 'transition-dot-surface';
    transitionSurface.setAttribute('aria-hidden', 'true');
    transitionSurface.style.clipPath = getComputedStyle(transition, '::after').clipPath;
    transition.append(transitionSurface);
  }
  const surfaces = [...document.querySelectorAll('.light'), ...(transitionSurface ? [transitionSurface] : [])].map((surface) => {
    const layer = document.createElement('canvas');
    layer.className = 'dot-spotlight';
    layer.setAttribute('aria-hidden', 'true');
    surface.append(layer);
    return { surface, layer, context: layer.getContext('2d'), energy: new Map() };
  });
  let pointer = null, follow = null, frame = 0, last = 0;
  let boundsDirty = true, textBounds = [];
  const boundsObserver = new MutationObserver(() => { boundsDirty = true; schedule(); });
  boundsObserver.observe(document.querySelector('main') || document.body, { childList: true, subtree: true });
  const paint = (now) => {
    frame = 0;
    const dt = Math.min(50, now - (last || now - 16));
    last = now;
    if (pointer) {
      if (!follow) follow = { ...pointer };
      const drag = motion.matches ? 1 : 1 - Math.exp(-dt / 180);
      follow.x += (pointer.x - follow.x) * drag;
      follow.y += (pointer.y - follow.y) * drag;
    }
    // Text geometry only changes with layout/scroll or new content, not every
    // spring frame while the pointer is stationary.
    if (boundsDirty) {
      textBounds = [...document.querySelectorAll('h1, h2, h3, h4, p, .kicker, blockquote, figcaption, a, button, li')]
        .map((element) => element.getBoundingClientRect())
        .filter((bounds) => bounds.width && bounds.height && bounds.bottom > 0 && bounds.top < innerHeight);
      boundsDirty = false;
    }
    const surfaceBounds = surfaces.map(({ surface }) => surface.getBoundingClientRect());
    let active = false;
    surfaces.forEach(({ layer, context, energy }, surfaceIndex) => {
      const rect = surfaceBounds[surfaceIndex];
      const top = Math.max(0, -rect.top), height = Math.max(0, Math.min(rect.bottom, innerHeight) - Math.max(0, rect.top));
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const width = rect.width;
      if (layer.width !== Math.round(width * dpr) || layer.height !== Math.round(height * dpr)) {
        layer.width = Math.round(width * dpr); layer.height = Math.round(height * dpr);
      }
      layer.style.top = `${top}px`;
      layer.style.width = `${width}px`; layer.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);
      if (!height) { energy.clear(); return; }
      const inside = pointer && pointer.y >= rect.top && pointer.y <= rect.bottom;
      const x0 = follow ? follow.x - rect.left : -1000;
      const y0 = follow ? follow.y - rect.top : -1000;
      for (let row = Math.max(0, Math.floor(top / 22)); row * 22 + 11 < top + height; row++) {
        for (let col = 0; col * 22 + 11 < width; col++) {
          const x = col * 22 + 11, y = row * 22 + 11, key = `${col}:${row}`;
          const distance = Math.hypot(x - x0, y - y0);
          const target = inside ? Math.exp(-(distance * distance) / (2 * 95 * 95)) : 0;
          const state = energy.get(key) || { glow: 0, dx: 0, dy: 0, vx: 0, vy: 0 };
          const previous = state.glow;
          const value = previous + (target - previous) * (motion.matches ? 1 : 1 - Math.exp(-dt / (target > previous ? 380 : 1100)));
          const pull = motion.matches ? 0 : target * 0.085;
          const targetX = Math.max(-9, Math.min(9, (x0 - x) * pull));
          const targetY = Math.max(-9, Math.min(9, (y0 - y) * pull));
          // A damped spring gives each dot its own inertia and gentle return.
          const seconds = dt / 1000;
          const steps = Math.max(1, Math.ceil(dt / 16));
          for (let step = 0; step < steps; step++) {
            const h = seconds / steps;
            state.vx += ((targetX - state.dx) * 42 - state.vx * 10) * h;
            state.vy += ((targetY - state.dy) * 42 - state.vy * 10) * h;
            state.dx += state.vx * h;
            state.dy += state.vy * h;
          }
          if (motion.matches) state.dx = state.dy = state.vx = state.vy = 0;
          if (value < 0.003 && Math.hypot(state.dx, state.dy, state.vx, state.vy) < 0.03) { energy.delete(key); continue; }
          state.glow = value;
          energy.set(key, state);
          if (Math.abs(target - value) > .003 || Math.hypot(targetX - state.dx, targetY - state.dy, state.vx, state.vy) > .03) active = true;
          // Cover the stationary grid dot before painting its moving counterpart.
          context.shadowBlur = 0;
          context.beginPath();
          context.fillStyle = '#f5f4f0';
          context.arc(x, y - top, 2.3, 0, Math.PI * 2);
          context.fill();
          context.beginPath();
          context.fillStyle = '#d3dad6';
          context.arc(x + state.dx, y - top + state.dy, 1, 0, Math.PI * 2);
          context.fill();
          context.beginPath();
          context.fillStyle = `rgba(66, 131, 211, ${value * 0.7})`;
          context.shadowColor = `rgba(76, 146, 237, ${value * 0.45})`;
          context.shadowBlur = value * 9;
          context.arc(x + state.dx, y - top + state.dy, 1 + value * 1.3, 0, Math.PI * 2);
          context.fill();
        }
      }
      // Clear every text region after drawing so overlapping exclusions stay empty.
      for (const bounds of textBounds) {
        context.clearRect(bounds.left - rect.left - 8, bounds.top - rect.top - top - 8, bounds.width + 16, bounds.height + 16);
      }
    });
    if (active || pointer && follow && Math.hypot(pointer.x - follow.x, pointer.y - follow.y) > .1) frame = requestAnimationFrame(paint);
    else { last = 0; if (!pointer) follow = null; }
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
  const move = (event) => {
    if (event.pointerType === 'touch') return;
    pointer = { x: event.clientX, y: event.clientY }; schedule();
  };
  const leave = () => { pointer = null; schedule(); };
  window.addEventListener('pointermove', move, { passive: true });
  const layoutChanged = () => { boundsDirty = true; schedule(); };
  window.addEventListener('scroll', layoutChanged, { passive: true });
  window.addEventListener('resize', layoutChanged);
  window.addEventListener('blur', leave);
  document.documentElement.addEventListener('pointerleave', leave);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('pointermove', move);
    boundsObserver.disconnect();
    window.removeEventListener('scroll', layoutChanged);
    window.removeEventListener('resize', layoutChanged);
    window.removeEventListener('blur', leave);
    document.documentElement.removeEventListener('pointerleave', leave);
    surfaces.forEach(({ layer }) => layer.remove());
    transitionSurface?.remove();
  };
}
