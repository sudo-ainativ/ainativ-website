import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import featherMark from './assets/ainativ-feather.svg';
import './ascent.css';

gsap.registerPlugin(ScrollTrigger, SplitText);

const PINNED = '(min-width: 861px) and (min-height: 740px) and (prefers-reduced-motion: no-preference)';
const headerHeight = () => document.querySelector('.header')?.offsetHeight || 88;
const METRICS = {
  cost: { now: 'Baseline', ai: 'Measured', unit: 'annual run cost' },
  time: { now: 'Baseline', ai: 'Measured', unit: 'cycle time' },
};

// Hero illustration. A shell types the command, then the opportunity graph builds and runs.
// Coordinates are in a 1520×760 stage that scales with the figure.
const LOOP_COMMAND = 'ascent assess --unit finance-ops';
const LOOP_GROUPS = [
  { label: 'Evidence', tiles: ['SOP', 'Map', 'Policy', 'Log'], y: 96, log: 'evidence · 5 documents' },
  { label: 'Data', tiles: ['CRM', 'ERP', 'HR'], y: 270, log: 'data · CRM, ERP and HR records' },
  { label: 'Conversations', tiles: ['Teams', 'Ops', 'Finance'], y: 444, log: 'conversations · team interviews' },
  { label: 'Context', tiles: ['Industry', 'Domain', 'Process'], y: 618, log: 'context · industry, domain, process' },
];
const LOOP_RANKED = [['Invoice exceptions', '88', 'Fund'], ['Ticket triage', '74', 'Prove'], ['Customer assistant', '41', 'Non-fund'], ['Sales handovers', '66', 'Prove']];
const HUB = { x: 690, y: 290, s: 150 };
const CARD = { x: 980, w: 310, h: 66, y0: 196, gap: 100 };
const GROUP = { x: 90, h: 82, tile: 56 };
const groupWidth = (n) => 28 + (n + 1) * (GROUP.tile + 12) + 30;
const cardY = (i) => CARD.y0 + i * CARD.gap;
const curve = (x1, y1, x2, y2) => { const m = (x2 - x1) * .55; return `M${x1} ${y1}C${x1 + m} ${y1} ${x2 - m} ${y2} ${x2} ${y2}`; };
const INPUT_PATHS = LOOP_GROUPS.map((g, i) => curve(GROUP.x + groupWidth(g.tiles.length), g.y + GROUP.h / 2, HUB.x, HUB.y + 40 + i * 23));
const OUTPUT_PATHS = LOOP_RANKED.map((_, i) => curve(HUB.x + HUB.s, HUB.y + 40 + i * 23, CARD.x, cardY(i) + CARD.h / 2));
const stagePos = (x, y, w) => ({ '--x': x, '--y': y, ...(w && { '--w': w }) });
const LOOP_START = { phase: 'idle', typed: 0, log: [], groups: 0, ranked: 0 };

function AscentLoop() {
  const ref = useRef(null);
  const [state, setState] = useState(LOOP_START);

  useEffect(() => {
    const finalLog = ['building opportunity graph', ...LOOP_GROUPS.map((g) => g.log), 'scoring value, readiness and cost', '4 opportunities ranked · 1 fund', 'VERTEX baseline set · invoice exceptions'];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setState({ phase: 'done', typed: LOOP_COMMAND.length, log: finalLog, groups: LOOP_GROUPS.length, ranked: LOOP_RANKED.length });
      return undefined;
    }
    let cancelled = false, visible = false, timer, wake;
    // Waits pause while the figure is off screen or the tab is hidden.
    const wait = async (ms) => {
      await new Promise((resolve) => { timer = setTimeout(resolve, ms); });
      while (!cancelled && (!visible || document.hidden)) await new Promise((resolve) => { wake = resolve; });
      if (cancelled) throw new Error('stopped');
    };
    const resume = () => wake?.();
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; resume(); });
    observer.observe(ref.current);
    document.addEventListener('visibilitychange', resume);
    const set = (patch) => setState((p) => ({ ...p, ...patch }));
    const log = (line) => setState((p) => ({ ...p, log: [...p.log, line] }));
    (async () => {
      for (;;) {
        setState(LOOP_START);
        await wait(700);
        set({ phase: 'shell' });
        await wait(700);
        for (let typed = 1; typed <= LOOP_COMMAND.length; typed += 1) { set({ typed }); await wait(45); }
        await wait(500);
        log('connecting sources…');
        await wait(700);
        log('building opportunity graph');
        await wait(800);
        set({ phase: 'build' });
        await wait(700);
        for (let groups = 1; groups <= LOOP_GROUPS.length; groups += 1) { set({ groups }); log(LOOP_GROUPS[groups - 1].log); await wait(650); }
        set({ phase: 'run' });
        log('scoring value, readiness and cost');
        await wait(2200);
        set({ phase: 'rank' });
        for (let ranked = 1; ranked <= LOOP_RANKED.length; ranked += 1) { set({ ranked }); await wait(420); }
        log('4 opportunities ranked · 1 fund');
        await wait(900);
        set({ phase: 'done' });
        log('VERTEX baseline set · invoice exceptions');
        await wait(5200);
        set({ phase: 'reset' });
        await wait(800);
      }
    })().catch(() => {});
    return () => { cancelled = true; clearTimeout(timer); resume(); observer.disconnect(); document.removeEventListener('visibilitychange', resume); };
  }, []);

  const { phase, typed, log, groups, ranked } = state;
  const built = ['run', 'rank', 'done'].includes(phase);
  return (
    <figure className="ap-loop" id="ascent-workflow">
      <div className={`ap-loop-stage is-${phase}`} ref={ref} role="img" aria-label="Illustration: a shell runs an Ascent assessment, which connects evidence, data, conversations and context, then ranks four opportunities as FUND, PROVE or Non-fund and sets a VERTEX baseline">
        <svg className="ap-loop-lines" viewBox="0 0 1520 760" aria-hidden="true">
          {INPUT_PATHS.map((d, i) => <g key={d} className={i < groups ? 'is-in' : ''}><path className="ap-loop-line" d={d} pathLength="1" /><path className="ap-loop-pulse" d={d} pathLength="1" style={{ '--delay': `${i * -.35}s` }} /></g>)}
          {OUTPUT_PATHS.map((d, i) => <g key={d} className={i < ranked ? 'is-in' : ''}><path className="ap-loop-line" d={d} pathLength="1" /><path className="ap-loop-pulse" d={d} pathLength="1" style={{ '--delay': `${i * -.35}s` }} /></g>)}
          <g className={phase === 'done' ? 'is-in' : ''}><path className="ap-loop-line" d={`M${CARD.x + CARD.w} ${cardY(0) + CARD.h / 2}H1306`} pathLength="1" /></g>
        </svg>
        {LOOP_GROUPS.map((g, i) => (
          <div className={`ap-loop-group${i < groups ? ' is-in' : ''}`} key={g.label} style={stagePos(GROUP.x, g.y, groupWidth(g.tiles.length))}>
            <span className="ap-loop-chip">{g.label}</span>
            {g.tiles.map((tile, t) => <span className="ap-loop-tile" key={tile} style={{ '--i': t }}>{tile}</span>)}
            <span className="ap-loop-tile ap-loop-more" style={{ '--i': g.tiles.length }}>+</span>
          </div>
        ))}
        <div className={`ap-loop-hub${groups ? ' is-in' : ''}${built ? ' is-busy' : ''}`} style={stagePos(HUB.x, HUB.y, HUB.s)}>
          <img src={featherMark} alt="" />
          <span>AI natiV · Ascent</span>
        </div>
        {LOOP_RANKED.map(([name, score, call], i) => (
          <div className={`ap-loop-card${i < ranked ? ' is-in' : ''}${phase === 'done' && i === 0 ? ' is-pick' : ''}`} key={name} style={stagePos(CARD.x, cardY(i), CARD.w)}>
            <span>{name}</span><span className="ap-loop-score">{score}</span><b data-call={call}>{call}</b>
          </div>
        ))}
        <div className={`ap-loop-vertex${phase === 'done' ? ' is-in' : ''}`} style={stagePos(1306, 170, 196)}>
          <b>VERTEX</b>
          <span>Readiness</span>Feasibility gates
          <span>Economics</span>Full cost &amp; value
          <span>Evidence</span>Assumptions &amp; gaps
        </div>
        <div className="ap-loop-shell" aria-hidden="true">
          <div className="ap-loop-shell-bar"><i /><i /><i /><span>ascent</span></div>
          <div className="ap-loop-shell-body">
            <span className="ap-loop-cmd"><b>$</b> {LOOP_COMMAND.slice(0, typed)}{phase === 'shell' && <i className="ap-loop-caret" />}</span>
            {log.map((line, i) => <span className="ap-loop-out" key={`${i}-${line}`}>› {line}</span>)}
            {phase !== 'shell' && phase !== 'idle' && phase !== 'done' && <i className="ap-loop-caret" />}
          </div>
        </div>
      </div>
      <figcaption className="ap-illustration-note">Illustrative Ascent output</figcaption>
    </figure>
  );
}

function Hero() {
  return (
    <section className="ap-hero ap-wrap" aria-labelledby="ap-hero-title">
      <div className="ap-hero-head">
        <div>
          <h1 id="ap-hero-title">Find the AI worth building. <em>Prove it worked.</em></h1>
        </div>
        <div className="ap-hero-aside">
          <p>Ascent connects to the tools you already use, gives every AI opportunity a clear call, and measures the result against your original business case.</p>
          <div className="ap-actions">
            <a className="ap-btn ap-btn-primary" href="/contact?intent=ascent">Explore Ascent with us <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></a>
            <a className="ap-text-link" href="#ascent-discover">See how it works <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg></a>
          </div>
        </div>
      </div>

      <AscentLoop />
    </section>
  );
}

function How() {
  const tlRef = useRef(null);
  useEffect(() => {
    const root = tlRef.current;
    let dead = false;
    root.classList.add('ap-tl-js');
    const mm = gsap.matchMedia();
    mm.add(PINNED, (ctx) => {
      const pin = root.querySelector('.ap-tl-pin');
      const track = root.querySelector('.ap-tl-track');
      const rail = root.querySelector('.ap-tl-steps');
      const steps = [...root.querySelectorAll('.ap-tl-step')];
      const intro = track.firstElementChild;
      const stepW = () => steps[1].offsetLeft - steps[0].offsetLeft;
      // a step is wider than what is left of the screen, so the next one starts off-screen
      const size = () => rail.style.setProperty('--step-w', Math.max(440, pin.clientWidth - (intro.offsetWidth + parseFloat(getComputedStyle(track).paddingLeft) + parseFloat(getComputedStyle(intro).marginRight)) + 48) + 'px');
      size();
      ScrollTrigger.addEventListener('refreshInit', size);

      const HOLD = 0.6, MOVE = 1.2, GAP = 0.8;
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root, start: () => 'top ' + headerHeight(), end: 'bottom bottom', scrub: 0.8, invalidateOnRefresh: true },
      });
      tl.set({}, {}, HOLD + 2 * (MOVE + GAP) + 0.3);

      steps.slice(1).forEach((step, k) => {
        const T = HOLD + k * (MOVE + GAP);
        const stem = step.querySelector('.ap-tl-stem');
        const dot = step.querySelector('.ap-tl-dot');
        const out = step.querySelector('.ap-tl-out');
        gsap.set(stem, { scaleY: 0 });
        gsap.set(dot, { scale: 0 });
        tl.to(track, { x: () => -stepW() * (k + 1), duration: MOVE, ease: 'power2.inOut' }, T)
          .to(rail, { '--rail': (k + 1) / 2, duration: MOVE * 0.65, ease: 'power1.inOut' }, T)
          .to(stem, { scaleY: 1, duration: 0.35, ease: 'power1.out' }, T + 0.6)
          .to(dot, { scale: 1, duration: 0.25, ease: 'back.out(2)' }, T + 0.9)
          .from(out, { opacity: 0, duration: 0.4 }, T + 1.3);

        const reveal = (el, at, stagger) => SplitText.create(el, {
          type: 'lines', mask: 'lines', autoSplit: true,
          onSplit: (self) => {
            const tween = gsap.from(self.lines, { yPercent: 110, stagger, duration: 0.6, ease: 'power2.out' });
            tl.add(tween, at);
            return tween;
          },
        });
        document.fonts.ready.then(() => {
          if (dead) return;
          ctx.add(() => {
            reveal(step.querySelector('.ap-tl-title'), T + 0.95, 0.1);
            reveal(step.querySelector('.ap-tl-desc'), T + 1.1, 0.08);
            reveal(step.querySelector('.ap-tl-out span'), T + 1.35, 0.08);
          });
        });
      });

      return () => { ScrollTrigger.removeEventListener('refreshInit', size); rail.style.removeProperty('--step-w'); };
    });
    return () => { dead = true; mm.revert(); root.classList.remove('ap-tl-js'); };
  }, []);
  return (
    <section className="ap-how" id="ascent-discover" aria-labelledby="ap-how-title">
      <div className="ap-tl" ref={tlRef}>
        <div className="ap-tl-pin">
          <div className="ap-tl-track">
            <div className="ap-tl-intro">
              <h2 id="ap-how-title">Three steps. <em>One thread of evidence.</em></h2>
              <p>Every recommendation traces back to what we saw in your tools, your documents and your teams.</p>
            </div>
            <ol className="ap-tl-steps">
              <li className="ap-tl-step ap-is-up">
                <span className="ap-tl-stem" aria-hidden="true"></span><span className="ap-tl-dot" aria-hidden="true"></span>
                <div className="ap-tl-copy">
                  <h3 className="ap-tl-title">Understand how the work really happens.</h3>
                  <p className="ap-tl-desc">We connect your CRM, ERP, HR and collaboration tools, speak with the people who do the work, and compare what they say with what the records show.</p>
                  <p className="ap-tl-out"><span>One shared picture of the work, with gaps and assumptions made visible.</span></p>
                </div>
              </li>
              <li className="ap-tl-step ap-is-down">
                <span className="ap-tl-stem" aria-hidden="true"></span><span className="ap-tl-dot" aria-hidden="true"></span>
                <div className="ap-tl-copy">
                  <h3 className="ap-tl-title">Get a clear call on every opportunity.</h3>
                  <p className="ap-tl-desc">We weigh value, evidence, readiness and the full cost of the change. Each opportunity gets a decision, an accountable owner and a reason your teams can challenge.</p>
                  <p className="ap-tl-out"><span>A ranked portfolio: FUND, PROVE or Non-fund.</span></p>
                </div>
              </li>
              <li className="ap-tl-step ap-is-up">
                <span className="ap-tl-stem" aria-hidden="true"></span><span className="ap-tl-dot" aria-hidden="true"></span>
                <div className="ap-tl-copy">
                  <h3 className="ap-tl-title">Show what changed, against the business case.</h3>
                  <p className="ap-tl-desc">We help build what you fund with your engineers and operators. VERTEX then measures the live workflow against where it started.</p>
                  <p className="ap-tl-out"><span>Results your leaders can read and stand behind.</span></p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function Decide() {
  const dcRef = useRef(null);
  useEffect(() => {
    const root = dcRef.current;
    root.classList.add('ap-dc-js');
    const mm = gsap.matchMedia();
    mm.add(PINNED, () => {
      const items = [...root.querySelectorAll('.ap-dc-item')];
      const navBtns = [...root.querySelectorAll('.ap-dc-nav button')];
      const hint = root.querySelector('.ap-dc-hint');
      const n = items.length, GAP = 2, TAIL = 0.3, total = (n - 1) * GAP + TAIL;
      const text = (i) => items[i].querySelector('.ap-dc-text');
      const ex = (i) => items[i].querySelector('.ap-ex');
      const arc = (i) => items[i].querySelector('.ap-donut-arc');

      items.forEach((item, i) => gsap.set(item, { zIndex: n - i }));
      items.slice(1).forEach((_, k) => gsap.set(text(k + 1), { autoAlpha: 0, yPercent: 3 }));
      gsap.set(navBtns[0], { '--on': 1 });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root, start: () => 'top ' + headerHeight(), end: 'bottom bottom', scrub: 0.8, invalidateOnRefresh: true,
          snap: { snapTo: items.map((_, i) => (i * GAP) / total), inertia: false, duration: { min: 0.2, max: 0.6 }, ease: 'power1.inOut', delay: 0.05 },
          onUpdate: (self) => {
            const current = Math.min(n - 1, Math.round((self.progress * total) / GAP));
            navBtns.forEach((b, i) => (i === current ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
          },
        },
      });
      tl.set({}, {}, total);
      tl.to(hint, { autoAlpha: 0, duration: 0.3 }, 0.1);

      for (let i = 1; i < n; i++) {
        const T = (i - 1) * GAP;
        tl.to(text(i - 1), { autoAlpha: 0, yPercent: -3, duration: 0.5, ease: 'power1.in' }, T)
          .to(ex(i - 1), { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'power2.inOut' }, T + 0.2)
          .to(text(i), { autoAlpha: 1, yPercent: 0, duration: 0.7, ease: 'power2.out' }, T + 0.55)
          .fromTo(arc(i), { strokeDasharray: '0 100' }, { strokeDasharray: `${arc(i).dataset.score} 100`, duration: 0.8, ease: 'power2.out' }, T + 0.7)
          .to(navBtns[i - 1], { '--on': 0, duration: 0.3 }, T + 0.3)
          .to(navBtns[i], { '--on': 1, duration: 0.3 }, T + 0.6);
      }

      const st = tl.scrollTrigger;
      const jump = (event) => {
        const i = navBtns.indexOf(event.currentTarget);
        window.scrollTo({ top: st.start + ((i * GAP) / total) * (st.end - st.start), behavior: 'smooth' });
      };
      navBtns.forEach((b) => b.addEventListener('click', jump));
      return () => {
        navBtns.forEach((b) => { b.removeEventListener('click', jump); b.removeAttribute('aria-current'); });
        navBtns[0].setAttribute('aria-current', 'true');
      };
    });
    return () => { mm.revert(); root.classList.remove('ap-dc-js'); };
  }, []);
  return (
    <section className="ap-calls ap-section" id="ascent-decide" aria-labelledby="ap-calls-title">
      <div className="ap-wrap ap-calls-head ap-reveal">
        <h2 id="ap-calls-title">Every opportunity gets <em>one clear call.</em></h2>
      </div>

      <div className="ap-dc" ref={dcRef}>
        <div className="ap-dc-pin">
          <div className="ap-wrap ap-dc-inner">
            <ol className="ap-dc-nav" aria-label="Decision outcomes">
              <li><button type="button" aria-current="true"><span className="ap-n">01</span>FUND</button></li>
              <li><button type="button"><span className="ap-n">02</span>PROVE</button></li>
              <li><button type="button"><span className="ap-n">03</span>Non-fund</button></li>
            </ol>

            <div className="ap-dc-stage">
              <article className="ap-dc-item ap-is-fund">
                <div className="ap-dc-text">
                  <div className="ap-call-top"><span className="ap-badge ap-badge-fund">FUND</span><span className="ap-call-sub">Ready to build</span></div>
                  <h3>Value and evidence support investment.</h3>
                  <p>Usable data, an accountable owner and measurable success are in place.</p>
                  <div className="ap-call-next"><p>We help build it with your engineers and operators, carrying the baseline and success measures into delivery.</p></div>
                </div>
                <div className="ap-ex">
                  <div className="ap-ex-head"><span className="ap-illustration-note">Illustrative Ascent output</span><span className="ap-eyebrow">Finance operations</span></div>
                  <div className="ap-ex-main"><div><strong>Invoice exceptions</strong><span className="ap-ex-sub">Opportunity score</span></div><figure className="ap-donut" role="img" aria-label="Score 88 out of 100"><svg viewBox="0 0 100 100" aria-hidden="true"><circle className="ap-donut-track" cx="50" cy="50" r="40" pathLength="100"/><circle className="ap-donut-arc" cx="50" cy="50" r="40" pathLength="100" data-score="88" style={{ strokeDasharray: '88 100' }}/></svg><b>88</b><small>/100</small></figure></div>
                  <dl className="ap-ex-sig">
                    <div><dt>Data<span className="ap-meter" aria-hidden="true"><i className="on"></i><i className="on"></i><i className="on"></i><i className="on"></i></span></dt><dd>Structured finance records</dd><dd className="ap-st ap-st-ok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>Supports</dd></div>
                    <div><dt>Pattern<span className="ap-meter" aria-hidden="true"><i className="on"></i><i className="on"></i><i className="on"></i><i className="on"></i></span></dt><dd>Repeat invoice exceptions</dd><dd className="ap-st ap-st-ok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>Supports</dd></div>
                    <div><dt>Owner<span className="ap-meter" aria-hidden="true"><i className="on"></i><i className="on"></i><i className="on"></i><i className="on"></i></span></dt><dd>Accountable AP owner</dd><dd className="ap-st ap-st-ok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>Supports</dd></div>
                    <div><dt>Hours freed<span className="ap-meter" aria-hidden="true"><i className="on"></i><i className="on"></i><i></i><i></i></span></dt><dd>Estimated until measured live</dd><dd className="ap-st ap-st-gap"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>Estimate</dd></div>
                  </dl>
                  <div className="ap-ex-why"><div className="ap-ex-why-top"><b>Why this call</b><span className="ap-badge ap-badge-fund">FUND</span></div><p>Structured finance records, repeat patterns and an AP owner support the call. Hours freed stay estimated until measured live.</p></div>
                </div>
              </article>

              <article className="ap-dc-item ap-is-prove">
                <div className="ap-dc-text">
                  <div className="ap-call-top"><span className="ap-badge ap-badge-prove">PROVE</span><span className="ap-call-sub">Close the gap first</span></div>
                  <h3>Promising, with one gap to close.</h3>
                  <p>The opportunity looks real, but a question remains about volume, data quality or how success is measured.</p>
                  <div className="ap-call-next"><p>We run the smallest measured test with your team, then reassess. FUND is not automatic.</p></div>
                </div>
                <div className="ap-ex">
                  <div className="ap-ex-head"><span className="ap-illustration-note">Illustrative Ascent output</span><span className="ap-eyebrow">IT operations</span></div>
                  <div className="ap-ex-main"><div><strong>Service-desk ticket triage</strong><span className="ap-ex-sub">Opportunity score</span></div><figure className="ap-donut" role="img" aria-label="Score 74 out of 100"><svg viewBox="0 0 100 100" aria-hidden="true"><circle className="ap-donut-track" cx="50" cy="50" r="40" pathLength="100"/><circle className="ap-donut-arc" cx="50" cy="50" r="40" pathLength="100" data-score="74" style={{ strokeDasharray: '74 100' }}/></svg><b>74</b><small>/100</small></figure></div>
                  <dl className="ap-ex-sig">
                    <div><dt>Reassignment<span className="ap-meter" aria-hidden="true"><i className="on"></i><i className="on"></i><i className="on"></i><i className="on"></i></span></dt><dd>Visible in the ticket data</dd><dd className="ap-st ap-st-ok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>Supports</dd></div>
                    <div><dt>Categories<span className="ap-meter" aria-hidden="true"><i className="on"></i><i className="on"></i><i></i><i></i></span></dt><dd>Inconsistent labels</dd><dd className="ap-st ap-st-gap"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>Gap</dd></div>
                    <div><dt>Next step<span className="ap-meter" aria-hidden="true"><i className="on"></i><i></i><i></i><i></i></span></dt><dd>Test routing on a labelled sample</dd><dd className="ap-st ap-st-next"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>Test</dd></div>
                    <div><dt>Then<span className="ap-meter" aria-hidden="true"><i className="on"></i><i></i><i></i><i></i></span></dt><dd>Reassess; FUND is not automatic</dd><dd className="ap-st ap-st-next"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>Pending</dd></div>
                  </dl>
                  <div className="ap-ex-why"><div className="ap-ex-why-top"><b>Why this call</b><span className="ap-badge ap-badge-prove">PROVE</span></div><p>Reassignment is visible, but inconsistent categories leave an evidence gap. We test routing on a labelled sample, then reassess.</p></div>
                </div>
              </article>

              <article className="ap-dc-item ap-is-hold">
                <div className="ap-dc-text">
                  <div className="ap-call-top"><span className="ap-badge ap-badge-hold">Non-fund</span><span className="ap-call-sub">Wait or decline</span></div>
                  <h3>Not this cycle, with a reason.</h3>
                  <p>Weak value, unclear data permission or missing ownership can block the case.</p>
                  <div className="ap-call-next"><p>We record the reason, name who can resolve it, and state what would change the decision.</p></div>
                </div>
                <div className="ap-ex">
                  <div className="ap-ex-head"><span className="ap-illustration-note">Illustrative Ascent output</span><span className="ap-eyebrow">Customer operations</span></div>
                  <div className="ap-ex-main"><div><strong>Customer-facing assistant</strong><span className="ap-ex-sub">Opportunity score</span></div><figure className="ap-donut" role="img" aria-label="Score 41 out of 100"><svg viewBox="0 0 100 100" aria-hidden="true"><circle className="ap-donut-track" cx="50" cy="50" r="40" pathLength="100"/><circle className="ap-donut-arc" cx="50" cy="50" r="40" pathLength="100" data-score="41" style={{ strokeDasharray: '41 100' }}/></svg><b>41</b><small>/100</small></figure></div>
                  <dl className="ap-ex-sig">
                    <div><dt>Contact volume<span className="ap-meter" aria-hidden="true"><i className="on"></i><i className="on"></i><i className="on"></i><i className="on"></i></span></dt><dd>Looks attractive</dd><dd className="ap-st ap-st-ok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>Supports</dd></div>
                    <div><dt>Resolution record<span className="ap-meter" aria-hidden="true"><i className="on"></i><i className="on"></i><i></i><i></i></span></dt><dd>Nothing records which answers resolve an issue</dd><dd className="ap-st ap-st-gap"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>Gap</dd></div>
                    <div><dt>Risk<span className="ap-meter" aria-hidden="true"><i className="on"></i><i className="on"></i><i></i><i></i></span></dt><dd>Deflection alone could hide repeat contacts</dd><dd className="ap-st ap-st-gap"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>Risk</dd></div>
                    <div><dt>Would change if<span className="ap-meter" aria-hidden="true"><i className="on"></i><i></i><i></i><i></i></span></dt><dd>Resolution outcomes are recorded</dd><dd className="ap-st ap-st-next"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>Condition</dd></div>
                  </dl>
                  <div className="ap-ex-why"><div className="ap-ex-why-top"><b>Why this call</b><span className="ap-badge ap-badge-hold">Non-fund</span></div><p>Contact volume looks attractive, but nothing records which answers actually resolve an issue. Deflection alone could hide repeat contacts.</p></div>
                </div>
              </article>
            </div>

            <p className="ap-dc-hint" aria-hidden="true">Scroll to see each call <svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Vertex() {
  const [metric, setMetric] = useState('cost');
  const [swapped, setSwapped] = useState(false);
  return (
    <section className="ap-vertex ap-section" id="ascent-vertex" aria-labelledby="ap-vertex-title">
      <div className="ap-wrap">
        <div className="ap-section-head ap-reveal">
          <div>
            <h2 id="ap-vertex-title" className="ap-h2-sm">VERTEX: a clear view <em>of what changed.</em></h2>
          </div>
          <p>VERTEX connects the investment case to the result. We check readiness, compare build and running costs, then measure the live workflow against its starting point.</p>
        </div>

        <p className="ap-illustration-note">Illustrative Ascent output — workflow comparison, with engagement-specific measurements to be established.</p>
        <div className="ap-vx-toggle ap-reveal" role="group" aria-label="Metric shown">
          {[['cost', 'Run cost'], ['time', 'Cycle time']].map(([key, label]) => <button key={key} type="button" aria-pressed={metric === key} onClick={() => { setMetric(key); setSwapped(true); }}>{label}</button>)}
        </div>

        <div className="ap-vx-grid ap-reveal">
          <article className="ap-vx-card">
            <div className="ap-vx-top"><span className="ap-vx-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01"/></svg></span><h3>Current workflow</h3></div>
            <div className="ap-vx-metric" aria-live="polite"><span className={swapped ? "ap-vx-num ap-is-swap" : "ap-vx-num"} key={metric}>{METRICS[metric].now}</span><span className="ap-vx-unit">{METRICS[metric].unit}</span></div>
            <p className="ap-vx-desc">Every exception needs attention.</p>
            <ol className="ap-vx-list">
              <li><i className="ap-vx-mark"><span>01</span></i>Invoice fails matching</li>
              <li><i className="ap-vx-mark"><span>02</span></i>Specialist investigates</li>
              <li><i className="ap-vx-mark"><span>03</span></i>Resolution written manually</li>
              <li><i className="ap-vx-mark"><span>04</span></i>Outcome recorded</li>
            </ol>
            <div className="ap-vx-foot"><p>The starting point every result is compared with.</p></div>
          </article>

          <article className="ap-vx-card ap-is-hl">
            <span className="ap-vx-badge">With Ascent</span>
            <div className="ap-vx-top"><span className="ap-vx-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0zM20 3v4M22 5h-4M4 17v2M5 18H3"/></svg></span><h3>AI-assisted workflow</h3></div>
            <div className="ap-vx-metric" aria-live="polite"><span className={swapped ? "ap-vx-num ap-is-swap" : "ap-vx-num"} key={metric}>{METRICS[metric].ai}</span><span className="ap-vx-unit">{METRICS[metric].unit}</span></div>
            <p className="ap-vx-desc">Routine work assisted. Judgement retained.</p>
            <ol className="ap-vx-list">
              <li><i className="ap-vx-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></i>Invoice fails matching</li>
              <li><i className="ap-vx-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></i>AI drafts routine resolution</li>
              <li><i className="ap-vx-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></i>Specialist reviews or handles exceptions</li>
              <li><i className="ap-vx-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></i>Outcome recorded and compared</li>
            </ol>
            <div className="ap-vx-foot">
              <p className="ap-vx-pay"><span>Build / payback</span><b>Assessed per engagement</b></p>
              <a className="ap-btn ap-btn-primary" href="/contact">Discuss a priority <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="ap-cta" id="ascent-contact" aria-labelledby="ap-cta-title">
      <div className="ap-wrap ap-cta-inner">
        <h2 id="ap-cta-title">Which AI. Where. <em>And was it worth it?</em></h2>
        <p>Bring your priorities, workflows and open questions. We build a portfolio your leaders can read, challenge and stand behind together.</p>
        <a className="ap-btn ap-btn-primary ap-btn-lg" href="/contact?intent=ascent">Discuss Ascent <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></a>
      </div>
    </section>
  );
}

export default function Ascent() {
  const mainRef = useRef(null);
  useEffect(() => {
    const header = document.querySelector('.header');
    const sync = () => {
      mainRef.current.style.setProperty('--header', `${headerHeight()}px`);
      ScrollTrigger.refresh();
    };
    sync();
    const observer = new ResizeObserver(sync);
    if (header) observer.observe(header);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const items = [...mainRef.current.querySelectorAll('.ap-reveal')];
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('ap-is-in'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('ap-is-in'); observer.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const target = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (!target) return undefined;
    const go = () => target.scrollIntoView({ behavior: 'instant' });
    go();
    if (document.readyState === 'complete') return undefined;
    window.addEventListener('load', go, { once: true });
    return () => window.removeEventListener('load', go);
  }, []);
  return <main className="ascent-page" id="ascent-top" ref={mainRef}>
    <Hero />
    <How />
    <Decide />
    <Vertex />
    <Cta />
  </main>;
}
