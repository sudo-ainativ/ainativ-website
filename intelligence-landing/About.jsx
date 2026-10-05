import { useEffect, useRef, useState } from 'react';
import './about.css';

// Add only verified, publication-ready team information here.
const teamMembers = [];

const contrasts = [
  { failure: 'Technology before context.', detail: 'A tool is chosen before the work is understood.', principle: 0 },
  { failure: 'Confidence without evidence.', detail: 'A compelling demonstration stands in for a business case.', principle: 1 },
  { failure: 'A handover without an owner.', detail: 'A recommendation leaves the room, but responsibility does not.', principle: 2 },
];

const principles = [
  { id: 'context', title: 'Context before technology', heading: 'Understand the work before changing it.', body: 'The starting point is a conversation with the people who know the workflow: where judgement matters, where effort goes and what makes the difficult cases difficult. AI is one possible intervention, not the premise of the discussion.', question: 'What needs to change, and for whom?', support: 'A useful brief names the workflow, the constraint and the decision to be made.' },
  { id: 'evidence', title: 'Evidence before conviction', heading: 'A recommendation should show its working.', body: 'Distinguish what is known from what is inferred. Examine sources, limitations and the assumptions carrying the business case. Where evidence is weak, a focused test can be more useful than a confident answer.', question: 'What evidence would change our minds?', support: 'Keep sources and open questions alongside the recommendation, not in a separate conversation.' },
  { id: 'ownership', title: 'Ownership before momentum', heading: 'Progress needs someone able to decide.', body: 'Before moving forward, discuss decision rights, operational responsibility and the people who need to be involved. A promising idea is not ready for delivery simply because a prototype is possible.', question: 'Who owns the next decision?', support: 'Make the next action, its owner and the reason for the review explicit.' },
  { id: 'value', title: 'Value before volume', heading: 'More AI is not the measure of success.', body: 'Look for a worthwhile change in the work, not a growing count of pilots. Compare the current baseline with the full cost of assistance, including checking, exceptions, adoption and ongoing oversight. A simpler non-AI change deserves the same consideration.', question: 'Is the improvement worth the change?', support: 'Define value in operational terms and revisit the case against what is actually observed.' },
  { id: 'judgement', title: 'Judgement throughout', heading: 'Keep room to challenge the next move.', body: 'Governance belongs inside the work. Discuss where human review is needed, how uncertainty should be handled and when to pause. Pursue, validate and hold are all legitimate decisions when the reasoning supports them.', question: 'What would make us pause or reconsider?', support: 'Agree review points and boundaries before enthusiasm becomes a commitment.' },
];

const workingPrinciples = [
  ['Senior attention', 'Discuss where experienced judgement is needed: framing the problem, challenging the case and reviewing consequential decisions.'],
  ['Compact working teams', 'Shape the proposed team around the problem and the expertise it needs. Agree responsibilities and involvement as part of the scope.'],
  ['Direct decisions', 'Bring questions to the people able to resolve them. Make space for clear answers, constructive challenge and a recorded next step.'],
];

export default function About() {
  const principleRefs = useRef([]);
  const progressRef = useRef(null);
  const [activePrinciple, setActivePrinciple] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = Math.min(window.innerHeight * 0.35, 280);
      const bounds = principleRefs.current.map((section) => section.getBoundingClientRect());
      let current = 0;
      bounds.forEach((rect, index) => { if (rect.top <= marker) current = index; });
      setActivePrinciple(current);
      const first = bounds[0];
      const last = bounds[bounds.length - 1];
      if (first && last && progressRef.current) {
        const progress = Math.max(0, Math.min(1, (marker - first.top) / Math.max(1, last.top - first.top)));
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  const navigatePrinciple = (event, index) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const section = principleRefs.current[index];
    section.focus({ preventScroll: true });
    section.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    window.history.replaceState(window.history.state, '', `#about-principle-${principles[index].id}`);
  };

  return <main className="about-page" id="about-top">
    <section className="about-wrap about-hero" aria-labelledby="about-title">
      <div>
        <p className="about-label about-blue">AInatiV / About</p>
        <h1 id="about-title">The people behind<br /><em>the decisions.</em></h1>
        <p className="about-lede">Better AI decisions begin with human judgement. With people willing to ask the difficult question, examine the evidence and take responsibility for the next move.</p>
        <a className="about-text-link" href="#about-principles">What guides the work <span aria-hidden="true">&#8595;</span></a>
      </div>
      <aside className="about-brief" aria-labelledby="about-brief-title">
        <div className="about-brief-bar about-label"><span>AInatiV / Working brief</span><span>Our thesis</span></div>
        <h2 id="about-brief-title">A decision is only as useful as what <em>stands behind it.</em></h2>
        <dl>
          <div><dt><span>01</span> Evidence</dt><dd>A reason you can examine.</dd></div>
          <div><dt><span>02</span> Ownership</dt><dd>A responsibility made explicit.</dd></div>
          <div><dt><span>03</span> Value</dt><dd>A change worth making.</dd></div>
        </dl>
        <p className="about-brief-note">The technology is part of the answer.<br />It is not a substitute for the thinking.</p>
      </aside>
    </section>

    <section className="about-contrast-band" aria-labelledby="about-contrast-title">
      <div className="about-wrap about-section">
        <div className="about-heading"><div><p className="about-label about-blue">01 / Why this approach</p><h2 id="about-contrast-title">Close the gap between<br />an idea and <em>a decision.</em></h2></div><p>AI work can lose its way long before delivery. Our response is to keep the problem, the evidence and the responsibility connected.</p></div>
        <div className="about-contrast-head about-label" aria-hidden="true"><span>Where work goes wrong</span><span>How we approach it</span></div>
        <ol className="about-contrasts">{contrasts.map((item, index) => <li key={item.failure}>
          <div className="about-failure"><span className="about-label">0{index + 1} / The failure</span><h3>{item.failure}</h3><p>{item.detail}</p></div>
          <span className="about-connector" aria-hidden="true">&#8594;</span>
          <div className="about-response"><span className="about-label">The response / Principle 0{item.principle + 1}</span><h3><a href={`#about-principle-${principles[item.principle].id}`} onClick={(event) => navigatePrinciple(event, item.principle)}>{principles[item.principle].title} <span aria-hidden="true">&#8595;</span></a></h3></div>
        </li>)}</ol>
      </div>
    </section>

    <section className="about-wrap about-section" id="about-principles" aria-labelledby="about-principles-title">
      <div className="about-heading"><div><p className="about-label about-blue">02 / Our principles</p><h2 id="about-principles-title">Five principles.<br /><em>One way of thinking.</em></h2></div><p>Not a formula that replaces judgement. A set of questions to return to as the work becomes more complex.</p></div>
      <div className="about-principles-layout">
        <div className="about-principles-sticky">
          <nav className="about-principle-nav" aria-label="Working principles">
            <p className="about-label">What guides a decision</p>
            <ol>{principles.map((principle, index) => <li key={principle.id}><a href={`#about-principle-${principle.id}`} aria-current={activePrinciple === index ? 'location' : undefined} onClick={(event) => navigatePrinciple(event, index)}><span className="about-label">0{index + 1}</span>{principle.title}<span className="about-nav-arrow" aria-hidden="true">&#8599;</span></a></li>)}</ol>
            <div className="about-progress" aria-hidden="true"><span ref={progressRef} /></div>
            <p className="about-label about-progress-caption">Principle 0{activePrinciple + 1} / 05</p>
          </nav>
          <p className="about-nav-note">The questions stay connected.<br />The answers depend on your context.</p>
        </div>
        <div>{principles.map((principle, index) => <article key={principle.id} id={`about-principle-${principle.id}`} ref={(element) => { principleRefs.current[index] = element; }} tabIndex={-1} aria-labelledby={`about-principle-heading-${principle.id}`} className={`about-principle${activePrinciple === index ? ' is-active' : ''}`}>
          <p className="about-label about-blue">0{index + 1} / {principle.title}</p>
          <h3 id={`about-principle-heading-${principle.id}`}>{principle.heading}</h3>
          <p>{principle.body}</p>
          <div className="about-question"><p className="about-label">The question to keep asking</p><p>{principle.question}</p></div>
          <p className="about-support">{principle.support}</p>
        </article>)}</div>
      </div>
    </section>

    <section className="about-team-band" id="about-people" aria-labelledby="about-people-title">
      <div className="about-wrap about-section">
        <div className="about-heading"><div><p className="about-label about-blue">03 / People &amp; responsibility</p><h2 id="about-people-title">Meet the people<br />responsible for the work.</h2></div><p>We can discuss relevant experience, the judgement the work calls for and how responsibility could be shared.</p></div>
        {teamMembers.length > 0 && <div className="about-team-grid">{teamMembers.map((member) => <article key={member.name}><h3>{member.name}</h3><p className="about-label">{member.role}</p><p>{member.bio}</p></article>)}</div>}
        <div className="about-working-intro"><p className="about-label">How we would work together</p><p>Working principles to discuss when shaping an engagement.</p></div>
        <div className="about-working-grid">{workingPrinciples.map(([title, body], index) => <article key={title}><span className="about-label">0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
      </div>
    </section>

    <section className="about-wrap about-section about-close" aria-labelledby="about-close-title">
      <p className="about-label about-blue">AInatiV / Start a conversation</p>
      <div><h2 id="about-close-title">A useful first meeting starts<br />with <em>a real question.</em></h2><div><p>Bring the decision, the uncertainty or the problem you are trying to resolve. There is no need to arrive with a finished brief.</p><a className="about-cta" href="/contact">Meet the team <span aria-hidden="true">&#8599;</span></a></div></div>
    </section>
  </main>;
}
