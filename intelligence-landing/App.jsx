import { useEffect, useRef, useState } from 'react';
import { initializeFramework } from './framework.js';
import usePageEffects from './usePageEffects.js';
import Implementation from './Implementation.jsx';
import Ascent from './Ascent.jsx';
import Learn from './Learn.jsx';
import About from './About.jsx';
import Contact from './Contact.jsx';
import Governance from './Governance.jsx';
import navbarLogo from './assets/ainativ-navbar-upload-transparent.png';
import footerLogo from './assets/ainativ-footer-logo.png';
import featherMark from './assets/ainativ-feather.svg';
import cinematicVideo from './assets/bg-cinematic-blue.mp4';
import signalVideo from './assets/bg-signal-blue.mp4';
import './styles.css';

// Every submenu entry is a real destination: [label, href].
const navigationMenus = [
  { label: 'Ascent', href: '/ascent', description: 'Find the AI opportunities worth pursuing.', sections: [
    ['Platform pillars', '/ascent#asc-problem-title'],
    ['The Ascent Blueprint', '/ascent#ascent-blueprint'],
    ['FUND, PROVE and Non-fund', '/ascent#asc-outcomes-title'],
    ['Example opportunities', '/ascent#asc-examples-title'],
    ['Connected systems', '/ascent#asc-systems-title'],
    ['VERTEX readiness and cost', '/ascent#asc-vertex-title'],
  ] },
  { label: 'Implementation', href: '/implementation', description: 'Take one workflow from current state to governed delivery.', sections: [
    ['Before delivery starts', '/implementation#imp-ready-title'],
    ['Implementing what you fund', '/implementation#implementation-funded'],
    ['Four-stage delivery path', '/implementation#implementation-stages'],
    ['Example workflow', '/implementation#imp-example-title'],
    ['Delivery roles', '/implementation#imp-roles-title'],
    ['Value measurement', '/implementation#imp-measure-title'],
  ] },
  { label: 'Learn', href: '/learn', description: 'Explore perspectives and practical applications.', sections: [
    ['Blogs', '/learn/blog'],
    ['Case studies', '/learn/case-studies'],
  ] },
  { label: 'Governance & Trust', href: '/governance', description: 'Accountability, evidence and reviewable decisions.', sections: [
    ['Governance for client initiatives', '/governance#gov-model-title'],
    ['Responsibility matrix', '/governance#gov-roles-title'],
    ['Example initiative register', '/governance#gov-register-title'],
    ['Information handling', '/governance#gov-information-title'],
    ['Procurement questions', '/governance#gov-procurement-title'],
  ] },
  { label: 'About', href: '/about', description: 'Get to know AInatiV and our approach.', sections: [
    ['Our thesis', '/about#about-contrast-title'],
    ['Operating principles', '/about#about-principles'],
    ['People and expertise', '/about#about-people'],
  ] },
  { label: 'Contact', href: '/contact', description: 'Start with the decision you need to make.', sections: [
    ['Discuss a priority', '/contact'],
    ['Discuss governance', '/contact?intent=governance'],
    ['Ask a procurement question', '/contact?intent=procurement'],
  ] },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const home = window.location.pathname === '/' ? '' : '/';

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') { setMenuOpen(false); setActiveMenu(null); }
    };
    const onResize = () => {
      if (window.innerWidth > 1100) setMenuOpen(false);
      setActiveMenu(null);
    };
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  return <>
    <header className="header">
      <a className="nav-brand" href={`${home}#top`} aria-label="AInatiV home"><img className="nav-logo-dark" src={navbarLogo} alt="AInatiV" /><img className="nav-logo-light" src={navbarLogo} alt="" aria-hidden="true" /></a>
      <nav className="nav" aria-label="Primary" onMouseLeave={() => setActiveMenu(null)}>
        {navigationMenus.map((item, index) => <div className="nav-item" key={item.label} onMouseEnter={() => setActiveMenu(index)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActiveMenu(null); }}>
          <a className="nav-link" href={item.href} onFocus={() => setActiveMenu(index)}>{item.label}</a>
          <div className="nav-submenu" id={`nav-panel-${index}`} hidden={activeMenu !== index}>
            <div className="nav-submenu-inner"><div className="nav-submenu-heading"><span>{item.label}</span><p>{item.description}</p></div><ul className="nav-placeholder-sections">{item.sections.map(([section, href]) => <li key={section}><a href={href} onClick={() => setActiveMenu(null)}>{section}</a></li>)}</ul></div>
          </div>
        </div>)}
      </nav>
      <div className="nav-actions"><a className="nav-cta" href="/contact">Discuss a priority</a></div>
      <button className="burger" type="button" aria-controls="mobile-menu" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen((open) => !open)}><span></span><span></span><span></span></button>
    </header>
    <div className="menu-overlay" hidden={!menuOpen} onClick={() => setMenuOpen(false)}></div>
    <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile" hidden={!menuOpen} onClick={(event) => { if (event.target.closest('a')) setMenuOpen(false); }}>
      {navigationMenus.map((item, index) => <div key={item.label}>
        <button className="m-link mobile-menu-trigger" type="button" style={{ '--i': index }} aria-expanded={activeMenu === index} aria-controls={`mobile-panel-${index}`} onClick={() => setActiveMenu(activeMenu === index ? null : index)}>{item.label}</button>
        <ul className="mobile-placeholder-sections" id={`mobile-panel-${index}`} hidden={activeMenu !== index}>
          <li><a href={item.href}>Overview</a></li>
          {item.sections.map(([section, href]) => <li key={section}><a href={href}>{section}</a></li>)}
        </ul>
      </div>)}
      <a className="m-signin" href="/contact" style={{ '--i': 5 }}>Discuss a priority</a>
    </nav>
  </>;
}

function Hero() {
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
    <section className="video-reveal" aria-label="AInatiV in motion">
      <div className="video-reveal-frame">
        <video className="video-reveal-media" autoPlay muted loop playsInline preload="metadata" aria-hidden="true"><source src={signalVideo} type="video/mp4" /></video>
      </div>
    </section>
  </div>;
}

function Framework() {
  const sectionRef = useRef(null);

  useEffect(() => initializeFramework(sectionRef.current), []);

  return <section className="section section-alt" id="framework" ref={sectionRef}><div className="container">
    <div className="section-head reveal"><span className="kicker">The 4A framework</span><h2 className="section-title">One path. Five stages.</h2><p className="section-lede">Enter at the stage that fits your maturity. Most begin with Assessment: discover what is true, what it is worth and whether the next stage should be funded.</p></div>
    <div className="framework-journey">
      <div className="framework-display">
        <ol className="framework-stages" aria-label="The five stages of the 4A framework">
          <li className="framework-stage is-active" aria-current="step"><span className="framework-stage-code">A0</span><h3>Awareness</h3><p>Executive fluency builds a shared language for AI.</p></li>
          <li className="framework-stage"><span className="framework-stage-code">A1</span><h3>Assessment</h3><p>Ascent discovers and validates opportunities.</p></li>
          <li className="framework-stage"><span className="framework-stage-code">A2</span><h3>Alignment</h3><p>Prioritise a validated portfolio and form AI pods.</p></li>
          <li className="framework-stage"><span className="framework-stage-code">A3</span><h3>Activation</h3><p>Test a workflow through a working MVP.</p></li>
          <li className="framework-stage"><span className="framework-stage-code">A4</span><h3>Amplification</h3><p>Scale delivery and track realised value.</p></li>
        </ol>
        <div className="framework-visual" aria-hidden="true">
          <div className="framework-orbit"><canvas className="framework-particles" aria-hidden="true"></canvas></div>
          <div className="framework-visual-caption"><span className="framework-current-code">A0</span><span className="framework-current-name">Awareness</span></div>
          <div className="framework-progress"><span className="framework-progress-fill"></span><span className="framework-progress-points"><i></i><i></i><i></i><i></i><i></i></span></div>
        </div>
        <p className="framework-active-copy" aria-live="polite">Executive fluency builds a shared language for AI.</p>
      </div>
    </div>
  </div></section>;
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

function Footer() {
  return <footer className="footer"><div className="footer-inner"><a className="footer-brand" href="#top" aria-label="AInatiV home"><img src={footerLogo} alt="AInatiV" /></a><div className="footer-grid"><div className="footer-col"><h4>Explore</h4><a href="#product">Ascent</a><a href="#delivery">Implementation</a><a href="#framework">4A framework</a></div><div className="footer-col"><h4>Learn</h4><a href="#cases">Opportunity patterns</a></div><div className="footer-col"><h4>Company</h4><a href="#about">About</a><a href="/governance">Governance</a></div><div className="footer-col"><h4>Connect</h4><a href="/contact">Contact</a></div></div><div className="footer-base"><div className="footer-legal"><span>AInatiV helps enterprises turn AI opportunities into informed decisions and governed implementation.</span></div></div></div></footer>;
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

  if (governancePage) return <><Header /><Governance /></>;
  if (aboutPage) return <><Header /><About /></>;
  if (contactPage) return <><Header /><Contact /></>;
  if (learnPage) return <><Header /><Learn pathname={window.location.pathname} /></>;
  if (ascentPage) return <><Header /><Ascent /></>;
  if (implementationPage) return <><Header /><Implementation /></>;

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
