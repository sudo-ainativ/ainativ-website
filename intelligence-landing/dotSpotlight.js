// Each paper dot warms up and cools down independently, leaving a soft wake.
export function initDotSpotlight() {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const surfaces = [...document.querySelectorAll('.light')].map((surface) => {
    const layer = document.createElement('canvas');
    layer.className = 'dot-spotlight';
    layer.setAttribute('aria-hidden', 'true');
    surface.append(layer);
    return { surface, layer, context: layer.getContext('2d'), energy: new Map() };
  });
  let pointer = null, follow = null, frame = 0, last = 0;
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
    let active = false;
    surfaces.forEach(({ surface, layer, context, energy }) => {
      const rect = surface.getBoundingClientRect();
      const top = Math.max(0, -rect.top), height = Math.max(0, Math.min(rect.height - top, innerHeight));
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const width = rect.width;
      if (layer.width !== Math.round(width * dpr) || layer.height !== Math.round(height * dpr)) {
        layer.width = Math.round(width * dpr); layer.height = Math.round(height * dpr);
      }
      layer.style.top = `${top}px`;
      layer.style.width = `${width}px`; layer.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);
      const inside = pointer && pointer.y >= rect.top && pointer.y <= rect.bottom;
      const x0 = follow ? follow.x - rect.left : -1000;
      const y0 = follow ? follow.y - rect.top : -1000;
      for (let row = Math.max(0, Math.floor(top / 22)); row * 22 + 11 < top + height; row++) {
        for (let col = 0; col * 22 + 11 < width; col++) {
          const x = col * 22 + 11, y = row * 22 + 11, key = `${col}:${row}`;
          const distance = Math.hypot(x - x0, y - y0);
          const target = inside ? Math.exp(-(distance * distance) / (2 * 95 * 95)) : 0;
          const previous = energy.get(key) || 0;
          const value = previous + (target - previous) * (motion.matches ? 1 : 1 - Math.exp(-dt / (target > previous ? 380 : 1100)));
          if (value < 0.003) { energy.delete(key); continue; }
          energy.set(key, value); active = true;
          context.beginPath();
          context.fillStyle = `rgba(66, 131, 211, ${value * 0.7})`;
          context.shadowColor = `rgba(76, 146, 237, ${value * 0.45})`;
          context.shadowBlur = value * 9;
          context.arc(x, y - top, 1 + value * 1.3, 0, Math.PI * 2);
          context.fill();
        }
      }
    });
    if (active || pointer) frame = requestAnimationFrame(paint);
    else { last = 0; follow = null; }
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
  const move = (event) => {
    if (event.pointerType === 'touch') return;
    pointer = { x: event.clientX, y: event.clientY }; schedule();
  };
  const leave = () => { pointer = null; schedule(); };
  window.addEventListener('pointermove', move, { passive: true });
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('blur', leave);
  document.documentElement.addEventListener('pointerleave', leave);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('pointermove', move);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    window.removeEventListener('blur', leave);
    document.documentElement.removeEventListener('pointerleave', leave);
    surfaces.forEach(({ layer }) => layer.remove());
  };
}
