import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import FeaturesBlock from '@/components/ui/features-4';
import { mountCabinet } from './hairlineCabinet';
import './ascent.css';

const discoverySteps = [
  { label: 'Context', title: 'Understand what matters.', text: 'We agree your business priorities, the workflows to explore and the people who own them. Your goals guide what we look for.', points: ['Your business goals', 'The workflows in scope', 'The people who know the work'] },
  { label: 'Evidence', title: 'See how the work happens.', text: 'We connect your CRM, ERP, HR and other tools, speak with your teams and review their documents to understand the work as it happens.', points: ['Records from your existing tools', 'Conversations with your teams', 'Policies, procedures and documents'] },
  { label: 'Shared understanding', title: 'Check the evidence.', text: 'We compare what your teams tell us with what the records show. Where they disagree, we investigate before recommending a change.', points: ['Cross-check people and records', 'Understand exceptions and handoffs', 'Make gaps and assumptions visible'] },
];

function LinkArrow({ href, children }) {
  return <a className="ap-button" href={href}>{children}<ArrowUpRight size={18} aria-hidden="true" /></a>;
}

export default function Ascent() {
  const cabinetStage = useRef(null);
  const storyRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  useEffect(() => {
    const target = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (!target) return undefined;
    const go = () => target.scrollIntoView({ behavior: 'instant' });
    go();
    if (document.readyState === 'complete') return undefined;
    window.addEventListener('load', go, { once: true });
    return () => window.removeEventListener('load', go);
  }, []);
  useEffect(() => {
    const cabinet = mountCabinet(cabinetStage.current, 0, 0, 3);
    let frame = 0;
    let previous = -1;
    const update = () => {
      frame = 0;
      const story = storyRef.current;
      const sticky = story.firstElementChild;
      const top = parseFloat(getComputedStyle(sticky).top) || 0;
      const travel = Math.max(1, story.offsetHeight - sticky.offsetHeight);
      const progress = Math.max(0, Math.min(1, (top - story.getBoundingClientRect().top) / travel));
      const next = Math.min(2, Math.floor(progress * 3));
      if (next !== previous) {
        previous = next;
        cabinet.set(next, next);
        setActiveStep(next);
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      cabinet.destroy();
    };
  }, []);
  const selectStep = (index) => {
    const story = storyRef.current;
    const sticky = story.firstElementChild;
    const top = parseFloat(getComputedStyle(sticky).top) || 0;
    const travel = story.offsetHeight - sticky.offsetHeight;
    window.scrollTo({ top: window.scrollY + story.getBoundingClientRect().top - top + travel * (index + 0.1) / 3, behavior: 'instant' });
  };
  const step = discoverySteps[activeStep];
  return <main className="ascent-page" id="ascent-top">
    <section className="ap-hero ap-wrap" aria-labelledby="ap-title">
      <div className="ap-hero-heading"><div><p className="ap-eyebrow"><span /> Ascent / AI use-case intelligence</p><h1 id="ap-title">AI worth building.<br /><em>Evidence you can trust.</em></h1></div><div className="ap-hero-aside"><p>We identify the right AI opportunities, help implement what you fund and show you what changed, measured against the original business case.</p><LinkArrow href="/contact?intent=ascent">Explore Ascent with us</LinkArrow></div></div>
      <figure className="ap-workflow" id="ascent-workflow"><figcaption><span className="ap-eyebrow">The Ascent workflow</span><span>Evidence in. Decisions out. Proof after the build.</span></figcaption>
        <iframe className="ap-hub-workflow" src="/ascent-workflow/hub.html" title="Ascent workflow: connected enterprise tools, ranked FUND and PROVE decisions, and VERTEX comparison" aria-describedby="ap-workflow-description" />
        <div className="ap-workflow-summary" id="ap-workflow-description"><p>CRM, ERP, HR and collaboration tools feed Ascent. Opportunities are ranked as FUND, PROVE or Non-fund. VERTEX compares the original workflow with the proposed change.</p></div>
      </figure>
    </section>

    <section className="ap-discover ap-section" id="ascent-discover" aria-labelledby="ap-discover-title"><div className="ap-wrap">
      <div className="ap-scroll-discovery" ref={storyRef}>
        <div className="ap-scroll-stage">
          <div className="ap-section-heading ap-pinned-heading"><div><p className="ap-eyebrow">01 / Discover</p><h2 id="ap-discover-title">First, understand<br /><em>how your business works.</em></h2></div><p>We connect your priorities, people and systems to understand the work before we recommend AI.</p></div>
          <div className="ap-scroll-scene">
          <div ref={cabinetStage} className="ap-discovery-cabinet" role="img" aria-label={`Three-drawer cabinet. Drawer ${activeStep + 1} is open: ${step.label}.`} />
          <div className="ap-scroll-card">
            <div className="ap-scroll-card-copy" key={activeStep} aria-live="polite" aria-atomic="true"><span className="ap-eyebrow">0{activeStep + 1} / {step.label}</span><h3>{step.title}</h3><p>{step.text}</p><ul>{step.points.map(point => <li key={point}>{point}</li>)}</ul></div>
            <div className="ap-scroll-controls" role="group" aria-label="Choose discovery step">{discoverySteps.map((item, index) => <button key={item.label} type="button" aria-label={`Step ${index + 1}: ${item.label}`} aria-pressed={activeStep === index} onClick={() => selectStep(index)}><span /></button>)}<span>Scroll to explore</span></div>
          </div>
          </div>
        </div>
      </div>
    </div></section>

    <FeaturesBlock />

    <section className="ap-vertex ap-section" id="ascent-vertex" aria-labelledby="ap-vertex-title"><div className="ap-wrap">
      <div className="ap-section-heading ap-vertex-heading"><div><p className="ap-eyebrow">03 / Measure the change</p><h2 id="ap-vertex-title">VERTEX</h2><p className="ap-vertex-subtitle">A clear view of what changes.</p></div><p>VERTEX connects the investment case to the result. We assess readiness, compare build and running costs, then measure the live workflow against where it started.</p></div>
      <div className="ap-comparison"><div className="ap-panel-label"><span>Invoice exceptions / illustrative workflow comparison</span><span>No achieved results represented</span></div><div className="ap-comparison-paths"><article><span className="ap-eyebrow">Before / original workflow</span><h3>Every exception needs attention.</h3><ol><li>Invoice fails matching</li><li>Specialist investigates</li><li>Resolution written manually</li><li>Outcome recorded</li></ol></article><article><span className="ap-eyebrow">After / proposed AI-assisted workflow</span><h3>Routine work assisted. Judgement retained.</h3><ol><li>Invoice fails matching</li><li>AI drafts routine resolution</li><li>Specialist reviews or handles exceptions</li><li>Outcome recorded and compared</li></ol></article></div>
        <div className="ap-comparison-metrics"><span>Compare against the baseline</span><strong>Handling time</strong><strong>Rework</strong><strong>Quality & adoption</strong><strong>Operating cost</strong></div>
      </div>
    </div></section>

    <section className="ap-cta ap-section" id="ascent-contact" aria-labelledby="ap-cta-title"><div className="ap-wrap"><p className="ap-eyebrow">04 / Start with Ascent</p><div className="ap-cta-layout"><h2 id="ap-cta-title">Which AI. Where.<br /><em>And was it worth it?</em></h2><div><p>Bring your priorities, workflows and open questions. We build a portfolio your leaders can read, challenge and stand behind together.</p><LinkArrow href="/contact?intent=ascent">Discuss Ascent</LinkArrow><span className="ap-cta-note">We discover the opportunities and demonstrate the results.</span></div></div></div></section>
  </main>;
}
