import { useEffect, useRef, useState } from 'react';
import { mountLayers } from './fourALayers.js';
import { initVideoDissolve } from './videoDissolve.js';
import usePageEffects from './usePageEffects.js';
import Implementation from './Implementation.jsx';
import Ascent from './Ascent.jsx';
import Learn from './Learn.jsx';
import About from './About.jsx';
import Contact from './Contact.jsx';
import Governance from './Governance.jsx';
import navbarLogo from './assets/ainativ-navbar-upload-transparent.png';
import footerLogo from './assets/ainativ-footer-stacked-charcoal.png';
import openaiPartnerBadge from './assets/openai-select-partner.png';
import featherMark from './assets/ainativ-feather.svg';
import cinematicVideo from './assets/bg-cinematic-blue.mp4';
import signalVideo from './assets/bg-signal-blue.mp4';
import './styles.css';

// Every panel entry is a real destination: [label, href].
const navigationMenus = [
  { label: 'Ascent', description: 'Find the AI opportunities worth pursuing.', groups: [
    ['Ascent', [
      ['Overview', '/ascent'],
      ['Platform pillars', '/ascent#asc-problem-title'],
      ['The Ascent Blueprint', '/ascent#ascent-blueprint'],
      ['FUND, PROVE and Non-fund', '/ascent#asc-outcomes-title'],
      ['Example opportunities', '/ascent#asc-examples-title'],
      ['Connected systems', '/ascent#asc-systems-title'],
      ['VERTEX readiness and cost', '/ascent#asc-vertex-title'],
    ]],
  ] },
  { label: 'Implementation', description: 'Take one workflow from current state to governed delivery.', groups: [
    ['Implementation', [
      ['Overview', '/implementation'],
      ['Before delivery starts', '/implementation#imp-ready-title'],
      ['Implementing what you fund', '/implementation#implementation-funded'],
      ['Four-stage delivery path', '/implementation#implementation-stages'],
      ['Example workflow', '/implementation#imp-example-title'],
      ['Delivery roles', '/implementation#imp-roles-title'],
      ['Value measurement', '/implementation#imp-measure-title'],
    ]],
  ] },
  { label: 'Learn', description: 'Explore perspectives and practical applications.', groups: [
    ['Learn', [
      ['Overview', '/learn'],
      ['Blog', '/learn/blog'],
      ['Case studies', '/learn/case-studies'],
    ]],
  ], cards: [
    ['Start with the decision. Not the technology.', '/learn/blog/start-with-the-decision'],
    ['A good assessment shows its working.', '/learn/blog/build-an-assessment-that-can-be-challenged'],
  ] },
  { label: 'Governance & Trust', description: 'Accountability, evidence and reviewable decisions.', groups: [
    ['Governance & Trust', [
      ['Overview', '/governance'],
      ['Governance for client initiatives', '/governance#gov-model-title'],
      ['Responsibility matrix', '/governance#gov-roles-title'],
      ['Example initiative register', '/governance#gov-register-title'],
      ['Information handling', '/governance#gov-information-title'],
      ['Procurement questions', '/governance#gov-procurement-title'],
    ]],
  ] },
  { label: 'About', description: 'Get to know AInatiV and our approach.', groups: [
    ['About', [
      ['Overview', '/about'],
      ['Our thesis', '/about#about-contrast-title'],
      ['Operating principles', '/about#about-principles'],
      ['People and expertise', '/about#about-people'],
    ]],
  ] },
  { label: 'Contact', description: 'Start with the decision you need to make.', groups: [
    ['Contact', [
      ['Discuss a priority', '/contact'],
      ['Discuss governance', '/contact?intent=governance'],
      ['Ask a procurement question', '/contact?intent=procurement'],
    ]],
  ] },
];

function NavVisual({ caption }) {
  return <div className="nav-visual" aria-hidden="true"><img src={featherMark} alt="" />{caption && <p>{caption}</p>}</div>;
}

function MenuPanel({ menu, onNavigate }) {
  return <div className="nav-panel-inner" onClick={(event) => { if (event.target.closest('a')) onNavigate(); }}>
    {menu.groups.map(([label, links]) => <div className="nav-group" key={label}>
      <div className="nav-group-label">{label}</div>
      <ul>{links.map(([text, href]) => <li key={href}><a href={href}>{text}</a></li>)}</ul>
    </div>)}
    {menu.cards
      ? <div className="nav-feature nav-feature-cards">{menu.cards.map(([title, href]) => <a className="nav-card" key={href} href={href}><NavVisual /><span>{title}</span></a>)}</div>
      : <div className="nav-feature"><NavVisual caption={menu.description} /></div>}
  </div>;
}

function MobilePanel({ onNavigate }) {
  return <div className="nav-mobile" onClick={(event) => { if (event.target.closest('a')) onNavigate(); }}>
    {navigationMenus.map((menu) => <details key={menu.label}>
      <summary>{menu.label}</summary>
      {menu.groups.flatMap(([, links]) => links).map(([text, href]) => <a key={href} href={href}>{text}</a>)}
    </details>)}
    <a className="nav-mobile-cta" href="/contact">Discuss a priority</a>
  </div>;
}

// Hover or click a trigger to open its panel. It stays open until a click
// outside, Escape, or focus leaving the header, as in the prototype.
function Header() {
  const [active, setActive] = useState(null);
  const triggerRef = useRef(null);
  const hoverOpened = useRef(false);
  const focusFirstLink = useRef(false);
  const panelRef = useRef(null);
  const home = window.location.pathname === '/' ? '' : '/';
  const close = () => setActive(null);
  const open = (key, trigger) => { triggerRef.current = trigger; setActive(key); };

  useEffect(() => {
    if (active === null) return undefined;
    if (focusFirstLink.current) { focusFirstLink.current = false; panelRef.current?.querySelector('a')?.focus(); }
    const onKeyDown = (event) => { if (event.key === 'Escape') { close(); triggerRef.current?.focus(); } };
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', close);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', close);
    };
  }, [active]);

  // Past the hero video, hide the bar while scrolling down; show it on any scroll up.
  const [hidden, setHidden] = useState(false);
  const activeRef = useRef(active);
  activeRef.current = active;
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const hero = document.querySelector('.hero-scroll');
      const threshold = hero ? hero.getBoundingClientRect().bottom + y : 400;
      const delta = y - lastY;
      if (activeRef.current !== null || y < threshold) setHidden(false);
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);
      if (Math.abs(delta) > 6) lastY = y;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, []);

  const menu = typeof active === 'number' ? navigationMenus[active] : null;

  return <>
    <div className="nav-backdrop" hidden={active === null} onClick={close}></div>
    <header className={`header${menu ? ' is-open' : ''}${hidden ? ' is-hidden' : ''}`} onFocus={() => setHidden(false)} onBlur={(event) => { const header = event.currentTarget; setTimeout(() => { if (!header.contains(document.activeElement)) close(); }, 0); }}>
      <div className="nav-row">
        <a className="nav-brand" href={`${home}#top`} aria-label="AInatiV home"><img src={navbarLogo} alt="AInatiV" /></a>
        <nav className="nav" aria-label="Primary">
          {navigationMenus.map((item, index) => <button className="nav-trigger" type="button" key={item.label} aria-expanded={active === index} aria-controls="nav-panel"
            onMouseEnter={(event) => { if (window.innerWidth > 900 && active !== index) { hoverOpened.current = true; open(index, event.currentTarget); } }}
            onClick={(event) => { if (active === index && !hoverOpened.current) close(); else open(index, event.currentTarget); hoverOpened.current = false; }}
            onKeyDown={(event) => { if (event.key === 'ArrowDown') { event.preventDefault(); if (active === index) panelRef.current?.querySelector('a')?.focus(); else { focusFirstLink.current = true; open(index, event.currentTarget); } } }}>{item.label}</button>)}
        </nav>
        <div className="nav-actions"><a className="nav-cta" href="/contact">Discuss a priority</a></div>
        <button className="nav-menu-button" type="button" aria-expanded={active === 'mobile'} aria-controls="nav-panel" onClick={(event) => (active === 'mobile' ? close() : open('mobile', event.currentTarget))}>Menu &#9776;</button>
      </div>
      <section className="nav-panel" id="nav-panel" ref={panelRef} aria-label="Navigation submenu" hidden={active === null}>
        {menu && <MenuPanel key={menu.label} menu={menu} onNavigate={close} />}
        {active === 'mobile' && <MobilePanel onNavigate={close} />}
      </section>
    </header>
  </>;
}

function Hero() {
  const revealRef = useRef(null);
  const dissolveRef = useRef(null);

  useEffect(() => initVideoDissolve(dissolveRef.current, revealRef.current, revealRef.current.closest('.hero-scroll')?.nextElementSibling), []);

  return <div className="hero-scroll" id="top">
    <section className="hero-section">
      <div className="bg" aria-hidden="true"><video className="bg-video" autoPlay muted loop playsInline preload="auto"><source src={cinematicVideo} type="video/mp4" data-variant="cinematic" /></video></div>
      <div className="page">
        <div className="header-spacer"></div>
        <div className="hero">
          <h1 className="headline anim"><span className="line l1">From AI Ideas</span><span className="line l2">To Value</span></h1>
          <p className="subhead anim" style={{ '--d': '.3s' }}>Identify the right opportunities, test the business case and take selected use cases into governed implementation.</p>
          <div className="cta-row anim" style={{ '--d': '.4s' }}><a className="cta" href="#product">Explore Ascent</a><a className="cta-ghost" href="#contact">Discuss an AI priority <i aria-hidden="true">&#8599;</i></a></div>
        </div>
      </div>
    </section>
    <section className="video-reveal" aria-label="AInatiV in motion" ref={revealRef}>
      <div className="video-reveal-frame">
        <video className="video-reveal-media" autoPlay muted loop playsInline preload="metadata" aria-hidden="true"><source src={signalVideo} type="video/mp4" /></video>
      </div>
      <canvas className="video-dissolve" ref={dissolveRef} aria-hidden="true"></canvas>
    </section>
  </div>;
}

// The 4A stages, A0 to A4. Timings follow the published engagements; prices are never shown.
const fourA = [
  { code: 'A0', name: 'Awareness', focus: 'Executive fluency', lede: 'Leadership builds clarity and a shared language for AI before anything is committed.',
    points: ['Leadership clarity on what AI can and cannot change', 'A shared vocabulary across business, technology and risk', 'Agreement on where to look first'],
    when: 'Where leadership starts' },
  { code: 'A1', name: 'Assessment', focus: 'Ascent', lede: 'Discover what is true and what it is worth, with the evidence behind every opportunity.',
    points: ['Business context captured asynchronously, without workshops', 'An evidence-graded, prioritised portfolio', 'A call on each opportunity: FUND, PROVE or Non-fund'],
    when: 'Discovery · 5 days' },
  { code: 'A2', name: 'Alignment', focus: 'Prioritisation', lede: 'Agree the portfolio with the people who own the decisions, and form the AI pods.',
    points: ['A prioritisation workshop with decision owners', 'AI pods formed around the selected opportunities', 'Owners, baselines and success measures agreed'],
    when: 'Discovery to Prototype · 2 weeks' },
  { code: 'A3', name: 'Activation', focus: 'Workflow sprint', lede: 'Test one workflow through a working MVP before scaling anything.',
    points: ['A workflow sprint by forward-deployed engineers', 'A working MVP tested with the people who do the work', 'Human review and exception routes designed in'],
    when: 'Discovery to Prototype · 2 weeks' },
  { code: 'A4', name: 'Amplification', focus: 'Scaled delivery', lede: 'Scale delivery and track realised value against the original case.',
    points: ['Engineer-led build into production', 'Adoption and governance built into the rollout', 'Realised value tracked in the Value Ledger'],
    when: 'Discovery to Production · 5–7 months' },
];

// Pinned while its track scrolls past, one stage per 60% of a screen. Scrolling is always
// native; when it stops between two stages, the section glides on to the next one in the
// direction of travel.
function Framework() {
  const trackRef = useRef(null);
  const figureRef = useRef(null);
  const [active, setActive] = useState(0);
  const last = fourA.length - 1;
  const layersRef = useRef(null);
  // While a glide is under way, the stage it is heading to; the stages it passes are not shown.
  const glideRef = useRef(null);

  // The track's scroll range, and the distance between two stages.
  const metrics = () => {
    const track = trackRef.current;
    const top = track.getBoundingClientRect().top + window.scrollY;
    return { top, step: (track.offsetHeight - window.innerHeight) / last };
  };
  const goTo = (index) => {
    const { top, step } = metrics();
    clearTimeout(glideRef.current?.timer);
    glideRef.current = { index, timer: setTimeout(() => { glideRef.current = null; }, 1500) };
    setActive(index);
    layersRef.current?.setActive(index);
    window.scrollTo({ top: top + step * index, behavior: 'smooth' });
  };

  useEffect(() => {
    const figure = mountLayers(figureRef.current, fourA.map((stage) => stage.name.toUpperCase()), { onPick: goTo });
    layersRef.current = figure;
    // Taking over the scroll mid-glide hands control back to the scroll position.
    const release = () => { clearTimeout(glideRef.current?.timer); glideRef.current = null; };
    const position = () => { const { top, step } = metrics(); return (window.scrollY - top) / step; };
    let lastY = window.scrollY, direction = 0, settle = 0;

    const update = () => {
      const y = window.scrollY;
      if (y !== lastY) direction = Math.sign(y - lastY);
      lastY = y;
      const pos = position();
      clearTimeout(settle);
      const glide = glideRef.current;
      if (glide) {
        if (Math.abs(pos - glide.index) > 0.01) return;
        release();
      }
      const index = Math.min(last, Math.max(0, Math.round(pos)));
      setActive(index);
      figure.setActive(index);
      settle = setTimeout(() => {
        const at = position();
        if (at <= 0.01 || at >= last - 0.01) return;
        const base = Math.floor(at), part = at - base;
        if (part < 0.01 || part > 0.99) return;
        // Any real movement past a stage carries on to the next one; a nudge settles back.
        const target = direction > 0 ? (part > 0.06 ? base + 1 : base) : (part < 0.94 ? base : base + 1);
        goTo(target);
      }, 180);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('wheel', release, { passive: true });
    window.addEventListener('touchstart', release, { passive: true });
    window.addEventListener('keydown', release);
    return () => {
      clearTimeout(settle);
      release();
      window.removeEventListener('wheel', release);
      window.removeEventListener('touchstart', release);
      window.removeEventListener('keydown', release);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      figure.destroy();
    };
  }, []);

  const stage = fourA[active];
  return <section className="fw" id="framework" aria-labelledby="fw-title">
    <div className="fw-track" ref={trackRef}>
      <div className="fw-sticky">
        <div className="fw-copy">
          <p className="fw-label">The 4A framework</p>
          <h2 className="fw-title" id="fw-title">One path. Five stages.</h2>
          <ol className="fw-steps" aria-label="The five stages of the 4A framework">
            {fourA.map((item, index) => <li key={item.code}>
              <button type="button" aria-current={index === active ? 'step' : undefined} onClick={() => goTo(index)}><span>{item.code}</span>{item.name}</button>
            </li>)}
          </ol>
          <div className="fw-panel" key={stage.code} aria-live="polite">
            <p className="fw-panel-meta"><span>{stage.code} / {stage.focus}</span><span>{stage.when}</span></p>
            <h3>{stage.name}</h3>
            <p className="fw-panel-lede">{stage.lede}</p>
            <ul>{stage.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </div>
          <p className="fw-assurance"><span>Assurance</span>AI governance and ISO/IEC 42001 readiness run across every stage.</p>
        </div>
        <div className="fw-figure">
          <span className="fw-tag">4A / layers</span>
          <span className="fw-tag fw-tag-read">{stage.code.toLowerCase()} {stage.name.toLowerCase()}</span>
          <div className="fw-stage" ref={figureRef} role="img" aria-label={`The 4A framework as five stacked layers, Awareness on top and Amplification at the base. ${stage.name} is lifted out.`}></div>
        </div>
      </div>
    </div>
  </section>;
}

// Ascent schematic: four evidence sources converge on the feather, three calls leave it,
// and a return loop carries delivered results back into the evidence.
const flowSources = ['Leadership intent', 'Interviews', 'Connected systems', 'Documents'];
const flowCalls = [['FUND', 'fund', 'Ready to build'], ['PROVE', 'prove', 'Close a gap first'], ['Non-fund', 'hold', 'Wait, with a reason']];

function AscentPlatform() {
  const cx = 500, cy = 200;
  const srcY = [80, 160, 240, 320];
  const callY = [110, 200, 290];
  const inPaths = srcY.map((y) => `M262 ${y} C 350 ${y}, 360 ${cy}, ${cx - 92} ${cy}`);
  const outPaths = callY.map((y) => `M${cx + 92} ${cy} C 650 ${cy}, 660 ${y}, 742 ${y}`);
  const loop = 'M850 316 C 850 392, 720 404, 500 404 C 280 404, 150 392, 150 344';
  return <figure className="ascent-flow reveal" aria-labelledby="ascent-flow-title">
    <figcaption className="af-caption"><span className="af-label">Fig. 01 / How Ascent works</span><span id="ascent-flow-title">Evidence in. Decisions out. Proof after the build.</span></figcaption>
    <svg className="af-diagram" viewBox="0 0 1000 430" role="img" aria-label="Leadership intent, interviews, connected systems and documents feed Ascent, which produces FUND, PROVE or Non-fund calls. Delivered results return as evidence.">
      <defs>
        <marker id="af-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 9 5 1 9" fill="none" stroke="currentColor" strokeWidth="1.6" /></marker>
      </defs>

      {srcY.map((y, i) => <g key={flowSources[i]} className="af-source">
        <text x="40" y={y + 5} className="af-index">0{i + 1}</text>
        <text x="72" y={y + 5} className="af-source-name">{flowSources[i]}</text>
        <line x1="40" x2="254" y1={y + 18} y2={y + 18} className="af-rule" />
        <rect x="256" y={y - 4} width="8" height="8" className="af-node" />
      </g>)}

      {inPaths.map((d) => <path key={d} d={d} className="af-wire" />)}
      {inPaths.map((d, i) => <path key={`s-${d}`} d={d} className="af-signal" pathLength="100" style={{ '--d': `${i * 0.45}s` }} />)}
      {outPaths.map((d, i) => <path key={d} d={d} className={`af-wire af-wire-${flowCalls[i][1]}`} />)}
      {outPaths.map((d, i) => <path key={`s-${d}`} d={d} className={`af-signal af-signal-${flowCalls[i][1]}`} pathLength="100" style={{ '--d': `${1.6 + i * 0.5}s` }} />)}

      <g className="af-core">
        <circle cx={cx} cy={cy} r="128" className="af-ring-outer" />
        <circle cx={cx} cy={cy} r="110" className="af-ticks" pathLength="360" />
        <circle cx={cx} cy={cy} r="110" className="af-ticks af-ticks-major" pathLength="360" />
        <circle cx={cx} cy={cy} r="92" className="af-plate" />
        <image href={featherMark} x={cx - 50} y={cy - 50} width="100" height="100" className="af-feather" />
        <text x={cx} y={cy - 140} className="af-ring-label" textAnchor="middle">Discover</text>
        <text x={cx} y={cy + 150} className="af-ring-label" textAnchor="middle">Decide</text>
      </g>

      {callY.map((y, i) => { const [name, tone, reason] = flowCalls[i]; return <g key={name} className={`af-call af-call-${tone}`} style={{ '--i': i }}>
        <rect x="742" y={y - 6} width="12" height="12" className="af-call-mark" />
        <text x="766" y={y + 5} className="af-call-name">{name}</text>
        <text x="766" y={y + 26} className="af-call-reason">{reason}</text>
        <line x1="742" x2="960" y1={y + 40} y2={y + 40} className="af-rule" />
      </g>; })}

      <path d={loop} className="af-loop" markerEnd="url(#af-arrow)" />
      <path d={loop} className="af-signal af-signal-loop" pathLength="100" />
      <rect x="352" y="394" width="296" height="20" className="af-loop-plate" />
      <text x="500" y="408" className="af-loop-label" textAnchor="middle">Deliver &amp; prove: results return as evidence</text>
    </svg>

    <ol className="af-mobile" aria-hidden="true">
      <li className="af-m-group">{flowSources.map((name, i) => <span key={name}><b>0{i + 1}</b>{name}</span>)}</li>
      <li className="af-m-core"><img src={featherMark} alt="" /></li>
      <li className="af-m-group">{flowCalls.map(([name, tone, reason]) => <span key={name} className={`af-m-${tone}`}><b>{name}</b>{reason}</span>)}</li>
      <li className="af-m-loop">Deliver &amp; prove: results return as evidence</li>
    </ol>
  </figure>;
}

const footerColumns = [
  ['Explore', [['Ascent', '/ascent'], ['Implementation', '/implementation'], ['4A framework', '/#framework']]],
  ['Learn', [['Blog', '/learn/blog'], ['Case studies', '/learn/case-studies']]],
  ['Company', [['About', '/about'], ['Governance & Trust', '/governance']]],
  ['Connect', [['Discuss a priority', '/contact'], ['Discuss governance', '/contact?intent=governance'], ['Procurement questions', '/contact?intent=procurement']]],
];

function Footer() {
  return <footer className="footer"><div className="footer-inner">
    <a className="footer-brand" href="/#top" aria-label="AInatiV home"><img src={footerLogo} alt="AInatiV" /></a>
    {footerColumns.map(([label, links]) => <nav className="footer-col" key={label} aria-label={label}>
      <h4>{label}</h4>
      <ul>{links.map(([text, href]) => <li key={href}><a href={href}>{text}</a></li>)}</ul>
    </nav>)}
    <img className="footer-partner" src={openaiPartnerBadge} alt="OpenAI Select Partner" width="150" height="71" />
    <ul className="footer-legal">
      <li><a href="/governance#gov-information-title">Information handling</a></li>
      <li><a href="/contact#contact-details">Enquiry details</a></li>
    </ul>
  </div></footer>;
}

export default function App() {
  usePageEffects();
  const implementationPage = window.location.pathname.replace(/\/$/, '') === '/implementation';
  const ascentPage = window.location.pathname.replace(/\/$/, '') === '/ascent';
  const learnPage = /^\/learn(?:\/|$)/.test(window.location.pathname);
  const aboutPage = window.location.pathname.replace(/\/$/, '') === '/about';
  const contactPage = window.location.pathname.replace(/\/$/, '') === '/contact';
  const governancePage = window.location.pathname.replace(/\/$/, '') === '/governance';

  useEffect(() => {
    document.title = governancePage ? 'Governance & Trust | AInatiV' : implementationPage ? 'Implementation | AInatiV' : ascentPage ? 'Ascent | AInatiV' : learnPage ? 'Learn | AInatiV' : aboutPage ? 'About | AInatiV' : contactPage ? 'Contact | AInatiV' : 'AInatiV | From AI Ideas To Value';
  }, [implementationPage, ascentPage, learnPage, aboutPage, contactPage, governancePage]);

  if (governancePage) return <><Header /><Governance /><Footer /></>;
  if (aboutPage) return <><Header /><About /><Footer /></>;
  if (contactPage) return <><Header /><Contact /><Footer /></>;
  if (learnPage) return <><Header /><Learn pathname={window.location.pathname} /><Footer /></>;
  if (ascentPage) return <><Header /><Ascent /><Footer /></>;
  if (implementationPage) return <><Header /><Implementation /><Footer /></>;

  return <>
    <Header />
    <main>
      <Hero />
      <div className="light">
        <section className="section" id="product"><div className="container">
          <div className="section-head reveal"><span className="kicker">Ascent</span><h2 className="section-title">More AI ideas are not the answer. Better decisions are.</h2><p className="section-lede">Ascent turns business context, potential use cases and available evidence into a prioritised portfolio. Review the assumptions, economics, readiness and ownership behind each next move.</p></div>
          <AscentPlatform />
          <div className="features">
            <article className="feature reveal"><span className="feature-glyph">01</span><h3>Opportunity portfolio</h3><p>See the candidate opportunities and the decision each needs.</p></article>
            <article className="feature reveal"><span className="feature-glyph">02</span><h3>Evidence panel</h3><p>Make sources, assumptions and validation gaps visible.</p></article>
            <article className="feature reveal"><span className="feature-glyph">03</span><h3>Economics view</h3><p>Examine baseline, benefit hypothesis and delivery cost.</p></article>
            <article className="feature reveal"><span className="feature-glyph">04</span><h3>Decision roadmap</h3><p>Agree what to pursue, validate next or hold.</p></article>
          </div>
        </div></section>
        <Framework />
        <section className="section" id="delivery"><div className="container split">
          <div className="reveal"><span className="kicker">Implementation</span><h2 className="section-title">Take selected use cases into delivery.</h2><p className="section-lede">Align a business owner, define the baseline and test the workflow. Make the production decision with adoption, oversight and value measurement built into the plan.</p><ol className="steps"><li><span className="step-num">01</span><div><h3>Scope</h3><p>Agree owner, inputs and success measures.</p></div></li><li><span className="step-num">02</span><div><h3>Prototype &amp; evaluate</h3><p>Test the assisted step and human review.</p></div></li><li><span className="step-num">03</span><div><h3>Integrate &amp; govern</h3><p>Make boundaries, access and exceptions explicit.</p></div></li><li><span className="step-num">04</span><div><h3>Adopt &amp; measure</h3><p>Compare observed outcomes to the original case.</p></div></li></ol></div>
          <div className="code reveal" aria-label="Example workflow assessment"><div className="code-bar"><span></span><span></span><span></span><em>Typical workflow</em></div><pre><span className="c-c">// A decision before a deployment</span>{'\n'}<span className="c-k">Current work</span>{'     \u2192 Map the baseline\n'}<span className="c-k">AI-supported step</span>{' \u2192 Test the intervention\n'}<span className="c-k">Human review</span>{'     \u2192 Assign decision rights\n'}<span className="c-k">Evidence</span>{'         \u2192 Measure what changed\n\n'}<span className="c-s">Next move:</span> Pursue / Validate / Hold</pre></div>
        </div></section>
        <section className="section section-alt" id="cases"><div className="container">
          <div className="section-head section-head-row reveal"><div><span className="kicker">Learn</span><h2 className="section-title">Start with the work that matters.</h2><p className="section-lede">These opportunity patterns highlight common workflow questions rather than client outcomes. Use them to explore potential opportunities, then validate the evidence, ownership and business case in your organisation.</p></div></div>
          <div className="cases"><article className="case reveal"><span className="case-tag">Opportunity pattern / Financial services</span><h3 className="case-metric">Document review</h3><p className="case-label">Where does reviewer effort go?</p><p className="case-body">Examine source quality, exception handling, human sign-off and the baseline required to test the case.</p></article><article className="case reveal"><span className="case-tag">Opportunity pattern / Operations</span><h3 className="case-metric">Finance exceptions</h3><p className="case-label">Where does triage slow down?</p><p className="case-body">Explore classification, supporting records, data access and human decision rights before a pilot.</p></article><article className="case reveal"><span className="case-tag">Opportunity pattern / Service</span><h3 className="case-metric">Knowledge retrieval</h3><p className="case-label">Can teams find the right answer?</p><p className="case-body">Review knowledge quality, source references, escalation and the measure of value.</p></article></div>
        </div></section>
        <section className="section" id="about"><div className="container narrow"><div className="section-head center reveal"><span className="kicker">People &amp; oversight</span><h2 className="section-title">Know what supports the recommendation.</h2><p className="section-lede">See the evidence, expose the assumptions and identify who owns the next decision.</p></div><div className="faq reveal"><details><summary>How does governance fit?</summary><p>Assurance crosses every stage of the 4A path. Ownership, evidence and review points should be defined as work progresses. Learn more on the <a href="#framework">4A framework</a>.</p></details></div></div></section>
        <section className="section" id="contact"><div className="container"><div className="cta-band reveal"><h2 className="cta-band-title">Bring us the AI decision you need to make.</h2><p>A new opportunity, a stalled pilot or a backlog that needs prioritising: start with the work your organisation is trying to change.</p></div></div></section>
      </div>
    </main>
    <Footer />
  </>;
}
