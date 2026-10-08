// Highlight only the existing paper dots near a fine pointer.
export function initDotSpotlight() {
  const surfaces = [...document.querySelectorAll('.light')];
  const layers = surfaces.map((surface) => {
    const layer = document.createElement('span');
    layer.className = 'dot-spotlight';
    layer.setAttribute('aria-hidden', 'true');
    surface.append(layer);
    return { surface, layer };
  });
  let pointer = null, frame = 0;
  const paint = () => {
    frame = 0;
    layers.forEach(({ surface, layer }) => {
      const rect = surface.getBoundingClientRect();
      const inside = pointer && pointer.x >= rect.left && pointer.x <= rect.right && pointer.y >= rect.top && pointer.y <= rect.bottom;
      layer.style.opacity = inside ? '1' : '0';
      if (inside) {
        layer.style.setProperty('--dot-x', `${pointer.x - rect.left}px`);
        layer.style.setProperty('--dot-y', `${pointer.y - rect.top}px`);
      }
    });
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
  const move = (event) => {
    if (event.pointerType === 'touch') return;
    pointer = { x: event.clientX, y: event.clientY };
    schedule();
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
    layers.forEach(({ layer }) => layer.remove());
  };
}
