// Liquid dissolve from the hero video into the cream page, after sudosapient.dev:
// a full-section canvas painted cream below a noisy threshold that rises with scroll.
const VERTEX = `
attribute vec2 aPosition;
void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }
`;

const FRAGMENT = `
precision highp float;
uniform float uLevel;   // edge height above the section bottom, device px
uniform float uAmp;     // noise amplitude, device px
uniform float uScale;   // device px per noise cell
uniform float uTime;
uniform vec3 uColor;

float hash(vec2 p) {
  return fract(sin(dot(vec3(p, 1.0), vec3(37.1, 61.7, 12.4))) * 3758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f *= f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

float fbm(vec2 p) {
  return noise(p) * 0.5 + noise(p * 2.0) * 0.25 + noise(p * 4.0) * 0.125;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  float n = fbm(px / uScale + vec2(uTime * 0.035, uTime * 0.02));
  float edge = uLevel + (n - 0.4375) * uAmp;
  float alpha = 1.0 - smoothstep(-1.0, 1.0, px.y - edge);
  if (px.y < 3.0) alpha = 1.0; // the seam with the page below is always solid
  gl_FragColor = vec4(uColor * alpha, alpha);
}
`;

const CREAM = [245 / 255, 244 / 255, 240 / 255];

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

// `follower` is the section after the video; it rides up behind the liquid edge so there is
// no empty stretch of cream once the dissolve has covered the screen.
export function initVideoDissolve(canvas, section, follower) {
  const gl = canvas?.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
  const vertex = gl && compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = gl && compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  if (!vertex || !fragment) {
    section?.classList.add('is-dissolve-fallback');
    return () => section?.classList.remove('is-dissolve-fallback');
  }

  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'aPosition');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uniform = (name) => gl.getUniformLocation(program, name);
  const uLevel = uniform('uLevel');
  const uAmp = uniform('uAmp');
  const uScale = uniform('uScale');
  const uTime = uniform('uTime');
  gl.uniform3fv(uniform('uColor'), CREAM);

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let dpr = 1;
  let frame = 0;
  let visible = false;
  const start = performance.now();
  const workflow = section.querySelector('.aw-animation');
  let finishing = false, finishedAt = 0;
  let scrollIntent = 0, touchY = null;
  const accelerate = (distance) => {
    scrollIntent += Math.max(0, distance);
    const speed = Math.min(8, 2.5 + scrollIntent / Math.max(window.innerHeight * .25, 1));
    workflow?.contentWindow?.postMessage({ type: 'ascent-finish', speed }, location.origin);
  };
  // Hold before the liquid edge's scroll range until the iframe finishes.
  const lockPosition = () => section.getBoundingClientRect().bottom + window.scrollY - window.innerHeight * 1.5;
  const constrainScroll = () => {
    if (!workflow || motion.matches || finishedAt) return;
    const rect = section.getBoundingClientRect();
    const limit = lockPosition();
    if (rect.top < 0 && window.scrollY >= limit) {
      if (window.scrollY > limit) accelerate(window.scrollY - limit);
      window.scrollTo({ top: limit, behavior: 'instant' });
      workflow.contentWindow?.postMessage({ type: 'ascent-start' }, location.origin);
      workflow.contentWindow?.postMessage({ type: 'ascent-finish', speed: 2.5 }, location.origin);
    }
  };
  const wheel = (event) => {
    if (!workflow || motion.matches || finishedAt || event.deltaY <= 0) return;
    const rect = section.getBoundingClientRect();
    if (rect.top < 0 && window.scrollY + event.deltaY >= lockPosition()) {
      event.preventDefault();
      const distance = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);
      accelerate(distance);
      window.scrollTo({ top: lockPosition(), behavior: 'instant' });
      constrainScroll(); schedule();
    }
  };
  const touchStart = (event) => { touchY = event.touches[0]?.clientY ?? null; };
  const touchMove = (event) => {
    const y = event.touches[0]?.clientY;
    if (touchY === null || y === undefined) return;
    const delta = touchY - y; touchY = y;
    if (!workflow || motion.matches || finishedAt || delta <= 0 || window.scrollY < lockPosition() - 2) return;
    event.preventDefault(); accelerate(delta); schedule();
  };
  window.addEventListener('touchstart', touchStart, { passive: true });
  window.addEventListener('touchmove', touchMove, { passive: false });
  window.addEventListener('wheel', wheel, { passive: false });
  window.addEventListener('scroll', constrainScroll, { passive: true });
  const onWorkflowMessage = (event) => {
    if (event.origin !== location.origin || event.source !== workflow?.contentWindow || event.data?.type !== 'ascent-finished') return;
    if (finishedAt) return;
    finishedAt = performance.now();
    schedule();
  };
  window.addEventListener('message', onWorkflowMessage);

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const render = () => {
    frame = 0;
    const vh = window.innerHeight;
    const rect = section.getBoundingClientRect();
    // The cream starts from nothing at the bottom of the screen while the section's bottom is
    // still 35vh below it, then climbs faster than the scroll. By the time that bottom edge is
    // on screen the deepest valleys have passed it, so the seam with the page is always solid.
    const amp = 0.5 * vh;
    const below = rect.bottom - vh;
    const grown = Math.max(0, (0.35 * vh - below) * 1.6);
    // Edge heights are measured up from the section's bottom, so the screen's bottom sits at `below`.
    let level = below + grown - 0.4375 * amp;
    if (workflow && !motion.matches) {
      if (rect.top < vh * 0.85 && rect.bottom > 0) workflow.contentWindow?.postMessage({type: 'ascent-start'}, location.origin);
      const frameElement = section.querySelector('.video-reveal-frame');
      const pinTop = parseFloat(getComputedStyle(frameElement).top) || 104;
      const entryPadding = parseFloat(getComputedStyle(section).paddingTop) || 0;
      const pinnedScroll = Math.max(0, -rect.top + pinTop - entryPadding);
      // Allow a short normal-speed hold after the frame actually pins.
      const extraScroll = Math.max(0, pinnedScroll - vh * 0.3);
      if (extraScroll > 0 && !finishedAt) {
        finishing = true;
        workflow.contentWindow?.postMessage({type:'ascent-finish', speed: Math.min(2.5, 1 + extraScroll / (vh * 0.45))}, location.origin);
      }
      // Keep the transition spatial: completion opens the gate, scroll moves the edge.
      // Always cover the seam before the next section can enter the viewport.
      if (!finishedAt && rect.bottom > vh * 1.15) {
        level = Math.min(level, Math.max(0, below - amp));
      }
    }
    if (workflow) {
      section.style.setProperty('--workflow-dissolve-height', `${Math.max(0, level + amp * 0.4)}px`);
      const transitionProgress = Math.min(1, Math.max(0, grown / (vh * 1.4)));
      const blurProgress = transitionProgress * transitionProgress * (3 - 2 * transitionProgress);
      section.style.setProperty('--workflow-blur', `${motion.matches ? 0 : blurProgress * 12}px`);
    }
    if (follower) {
      // Overlap up to `overlap`, keeping the follower's straight top edge 24px under the
      // lowest point of the liquid edge so it never cuts across uncovered video.
      const overlap = Math.round(0.85 * vh);
      const valley = level - 0.4375 * amp;
      const lift = Math.min(overlap, Math.max(0, valley - 24));
      follower.style.marginTop = `${-overlap}px`;
      follower.style.transform = lift < overlap ? `translateY(${overlap - lift}px)` : '';
    }
    gl.uniform1f(uLevel, level * dpr);
    gl.uniform1f(uAmp, amp * dpr);
    gl.uniform1f(uScale, (vh / 7) * dpr);
    gl.uniform1f(uTime, motion.matches ? 0 : (performance.now() - start) / 1000);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (visible && !motion.matches) frame = requestAnimationFrame(render);
  };

  const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
  });
  observer.observe(section);

  const onResize = () => { resize(); schedule(); };
  resize();
  render();
  window.addEventListener('resize', onResize);
  window.addEventListener('scroll', schedule, { passive: true });

  return () => {
    observer.disconnect();
    window.removeEventListener('message', onWorkflowMessage);
    window.removeEventListener('wheel', wheel);
    window.removeEventListener('touchstart', touchStart);
    window.removeEventListener('touchmove', touchMove);
    window.removeEventListener('scroll', constrainScroll);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('scroll', schedule);
    cancelAnimationFrame(frame);
    section.style.removeProperty('--workflow-blur');
    section.style.removeProperty('--workflow-dissolve-height');
    if (follower) { follower.style.marginTop = ''; follower.style.transform = ''; }
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
  };
}
