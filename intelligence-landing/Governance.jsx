import { useEffect, useRef, useState } from 'react';
import './governance.css';
import { mountCabinet } from './hairlineCabinet.js';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const layers = [
  { name: 'Initiative', tone: 'blue', value: 'Workflow review', title: 'Start with a bounded initiative.', copy: 'Build an inventory of AI initiatives around the work they might change. Record the purpose, scope and assumptions so that each idea can be examined on its own merits.', detail: 'A proposed AI-assisted workflow review. The benefit hypothesis is less preparation effort, with human judgement retained.', question: 'What work would change, and what stays outside the scope?' },
  { name: 'Owner', tone: 'green', value: 'Operations', title: 'Give the work an accountable owner.', copy: 'Identify the business owner and the people who contribute technical, security and legal judgement. Agree who can resolve a gap and who has authority to make the next decision.', detail: 'Operations is the proposed accountable function. A named owner and decision authority would need to be confirmed.', question: 'Who owns the outcome and can act on the findings?' },
  { name: 'Evidence', tone: 'blue', value: 'Partial', title: 'Make the basis for a decision visible.', copy: 'Bring the baseline, evaluation criteria and user feedback alongside the initiative. Distinguish evidence from assumptions and record what is still missing.', detail: 'The example evidence is partial: baseline measures, acceptance criteria and representative user feedback need validation.', question: 'What do we know, and what would change the recommendation?' },
  { name: 'Review', tone: 'green', value: 'Review required', title: 'Bring the right judgement to the review.', copy: 'Set review points around the questions that matter. Business, technology, security and legal or risk contributors examine the evidence within their remit, rather than treating review as a single tick box.', detail: 'Business and security review are required in this example. No completed review or approval is implied.', question: 'Which questions must be resolved before moving forward?' },
  { name: 'Decision', tone: 'navy', value: 'Validate', title: 'Record a reasoned next move.', copy: 'Connect the recommendation to its evidence, remaining gaps and decision owner. Pursue, validate or hold should lead to a clear next action, not an unexplained status.', detail: 'Example recommendation: Validate. Next, confirm inputs with Operations before considering a bounded evaluation.', question: 'What is the next action, who owns it and why?' },
];

const responsibilities = [
  ['Business', 'Own the workflow, benefit hypothesis and operational outcome.', ['lead', 'input', 'input', 'input']],
  ['Technology', 'Assess feasibility, dependencies and technical evidence.', ['input', 'lead', 'input', 'none']],
  ['Security', 'Examine data use, exposure and security requirements.', ['none', 'input', 'lead', 'input']],
  ['Legal / risk', 'Identify applicable obligations and challenge risk assumptions.', ['none', 'input', 'lead', 'input']],
  ['Leadership', 'Resolve trade-offs and authorise the next commitment.', ['input', 'none', 'input', 'lead']],
];
const meanings = { lead: 'Leads within remit', input: 'Contributes', none: 'No standing role proposed' };
const questions = [
  ['What information would the engagement need?', 'Which inputs are necessary for the agreed scope? Could an initial discussion use non-sensitive descriptions or representative examples instead?'],
  ['How would information be transferred and stored?', 'What transfer methods, storage locations and contractual requirements would need to be agreed before material is shared?'],
  ['Who would need access, and for what purpose?', 'Which roles, third parties or services would need to be considered? What access restrictions and approvals would your organisation require?'],
  ['What retention and deletion requirements would apply?', 'What retention periods, return or deletion expectations and supporting evidence would your organisation require at the end of the engagement?'],
];

function RecordCabinet({ active, cabinetRef, poseRef }) {
  const stageRef = useRef(null);
  useEffect(() => {
    const { f, k } = poseRef.current;
    const cabinet = mountCabinet(stageRef.current, f, k);
    cabinetRef.current = cabinet;
    return () => { cabinetRef.current = null; cabinet.destroy(); };
  }, [cabinetRef, poseRef]);
  return <div ref={stageRef} className="gov-cabinet" role="img" aria-label={`Five-drawer record cabinet. Drawer ${active + 1}, ${layers[active].name}, is open.`} />;
}

export default function Governance() {
  const chapterRefs = useRef([]);
  const cabinetRef = useRef(null);
  const poseRef = useRef({ f: -1, k: -1 });
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = window.innerWidth <= 720 ? 320 : Math.min(window.innerHeight * 0.4, 320);
      const lead = Math.max(180, window.innerHeight * 0.45);
      const tops = chapterRefs.current.map((chapter) => chapter.getBoundingClientRect().top);
      let next = 0;
      tops.forEach((top, index) => { if (top <= marker + 1) next = index; });
      setActive(next);

      // Drawer i is fully open while chapter i is read; i + 1 starts to open as its chapter nears the marker.
      let f;
      if (tops[0] > marker) f = clamp((marker - tops[0]) / lead, -1, 0);
      else if (next < layers.length - 1) f = next + clamp(1 - (tops[next + 1] - marker) / lead, 0, 1);
      else f = layers.length - 1;
      const k = f < -0.5 ? -1 : Math.round(f);
      poseRef.current = { f, k };
      cabinetRef.current?.set(f, k);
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

  const goToLayer = (event, index) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const chapter = chapterRefs.current[index];
    chapter.focus({ preventScroll: true });
    chapter.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    window.history.replaceState(window.history.state, '', `#gov-layer-${index}`);
  };

  return <main className="governance-page" id="governance-top">
    <section className="gov-wrap gov-hero" aria-labelledby="gov-title">
      <div><p className="gov-label gov-blue">AInatiV / Governance</p><h1 id="gov-title">Make AI initiatives reviewable, owned and ready for a decision.</h1><p className="gov-lede">AInatiV helps structure an initiative inventory, clarify roles and review points, and connect evidence to the next decision.</p><a className="gov-button" href="/contact?intent=governance">Discuss governance <span aria-hidden="true">&#8599;</span></a></div>
      <figure className="gov-mini"><figcaption className="gov-label">The control register / Service model</figcaption><p className="gov-mini-title">One initiative.<br /><em>A connected record.</em></p><ol>{layers.map((layer, index) => <li key={layer.name} className={`gov-${layer.tone}`}><span className="gov-label">0{index + 1}</span><span>{layer.name}</span><small>{['Define the work', 'Assign accountability', 'Show the basis', 'Apply judgement', 'Agree the next move'][index]}</small></li>)}</ol><p className="gov-note">A working structure for your initiatives.<br />Not a software product or an assurance claim.</p></figure>
    </section>

    <section className="gov-wrap gov-section" aria-labelledby="gov-model-title">
      <div className="gov-heading"><div><p className="gov-label">01 / The connected record</p><h2 id="gov-model-title">Build the context.<br />Layer by layer.</h2></div><p>Follow one illustrative initiative through five connected layers. This is a service model, not a live register or a client record.</p></div>
      <div className="gov-story">
        <aside className="gov-diagram" aria-label="Governance layers">
          <div className="gov-diagram-top gov-label"><span>Illustrative / Workflow review</span><span>0{active + 1} / 05</span></div>
          <div className="gov-diagram-body">
            <RecordCabinet active={active} cabinetRef={cabinetRef} poseRef={poseRef} />
            <nav className="gov-layer-nav" aria-label="Record layers"><ol>{layers.map((layer, index) => <li key={layer.name}><a href={`#gov-layer-${index}`} aria-current={active === index ? 'step' : undefined} onClick={(event) => goToLayer(event, index)}><span className="gov-label">0{index + 1}</span><span>{layer.name}<small>{layer.value}</small></span></a></li>)}</ol></nav>
          </div>
          <p className="gov-note">Scroll to follow the record, or select a layer.</p>
        </aside>
        <div className="gov-chapters">{layers.map((layer, index) => <article key={layer.name} id={`gov-layer-${index}`} ref={(node) => { chapterRefs.current[index] = node; }} tabIndex={-1} className={`gov-chapter gov-${layer.tone}${active === index ? ' is-active' : ''}`}><p className="gov-label">0{index + 1} / {layer.name}</p><h3>{layer.title}</h3><p>{layer.copy}</p><div className="gov-example"><p className="gov-label">In this example</p><p>{layer.detail}</p></div><p className="gov-chapter-question">{layer.question}</p></article>)}</div>
      </div>
    </section>

    <section className="gov-wrap gov-section gov-ruled" aria-labelledby="gov-roles-title">
      <div className="gov-heading"><div><p className="gov-label">02 / Responsibility</p><h2 id="gov-roles-title">Shared input.<br />Explicit accountability.</h2></div><p>An example allocation to discuss, not a universal approval chain. Agree named owners, decision rights and escalation routes for your scope.</p></div>
      <div className="gov-table-scroll" role="region" aria-label="Example responsibility matrix" tabIndex={0}><table className="gov-table gov-matrix"><caption>Example responsibility matrix. A lead acts within its remit; multiple review leads do not replace a named decision owner.</caption><thead><tr><th scope="col">Role / Responsibility</th>{['Scope', 'Evidence', 'Review', 'Decision'].map((label) => <th key={label} scope="col">{label}</th>)}</tr></thead><tbody>{responsibilities.map(([role, description, cells]) => <tr key={role}><th scope="row">{role}<span>{description}</span></th>{cells.map((meaning, index) => <td key={index}><span className={`gov-dot gov-dot-${meaning}`} aria-hidden="true" /><span className="gov-sr-only">{meanings[meaning]}</span></td>)}</tr>)}</tbody></table></div>
      <ul className="gov-legend">{Object.entries(meanings).map(([key, text]) => <li key={key}><span className={`gov-dot gov-dot-${key}`} aria-hidden="true" />{text}</li>)}</ul>
    </section>

    <section className="gov-register-band" aria-labelledby="gov-register-title"><div className="gov-wrap gov-section">
      <div className="gov-heading"><div><p className="gov-label">03 / A usable output</p><h2 id="gov-register-title">Example initiative register</h2></div><p>The workflow review above, captured as a single register entry.</p></div>
      <div className="gov-table-scroll" role="region" aria-label="Example initiative register" tabIndex={0}><table className="gov-table gov-register"><caption>Validate is an example recommendation, not authorisation to proceed.</caption><thead><tr>{['Initiative', 'Owner', 'Evidence', 'Review', 'Next move', 'Detail'].map((label) => <th key={label} scope="col">{label}</th>)}</tr></thead><tbody><tr><th scope="row" className="gov-blue">Workflow review</th><td className="gov-green">Operations</td><td className="gov-amber">Partial</td><td className="gov-green">Review required</td><td>Validate</td><td><button className="gov-expand" type="button" aria-expanded={expanded} aria-controls="gov-register-detail" onClick={() => setExpanded((value) => !value)}>{expanded ? 'Hide detail' : 'View detail'}<span aria-hidden="true">{expanded ? '\u2212' : '+'}</span><span className="gov-sr-only"> for example workflow review</span></button></td></tr><tr id="gov-register-detail" hidden={!expanded}><td colSpan={6}><div className="gov-record-detail"><p className="gov-label">Supporting context</p><dl><div><dt>Owner</dt><dd>Operations; confirm a named accountable person and decision authority.</dd></div><div><dt>Evidence</dt><dd>Partial. Validate the workflow baseline, evaluation criteria and representative user feedback.</dd></div><div><dt>Review</dt><dd>Business and security review required; questions and findings would inform the recommendation.</dd></div><div><dt>Next move</dt><dd>Validate. Next action: confirm inputs with Operations before defining a bounded evaluation.</dd></div></dl></div></td></tr></tbody></table></div>
    </div></section>

    <section className="gov-wrap gov-section" aria-labelledby="gov-readiness-title"><div className="gov-heading"><div><p className="gov-label">04 / Readiness</p><h2 id="gov-readiness-title">A gap needs a next action.</h2></div><p>Make uncertainty workable. Connect each open question to an action, a proposed owner and the evidence needed for review.</p></div><div className="gov-readiness"><div className="gov-readiness-intro"><p className="gov-label">Structural example</p><h3>Not ready is useful<br />when you know why.</h3><p>These are proposed actions for the same illustrative workflow review, not completed controls.</p></div><div className="gov-table-scroll" role="region" aria-label="Example readiness actions" tabIndex={0}><table className="gov-table"><caption>Example readiness plan. Owners and evidence requirements would be agreed during scoping.</caption><thead><tr>{['Gap', 'Action', 'Owner', 'Evidence'].map((label) => <th key={label} scope="col">{label}</th>)}</tr></thead><tbody><tr><th scope="row" className="gov-amber">Baseline unvalidated</th><td>Confirm current effort and rework.</td><td className="gov-green">Operations</td><td className="gov-blue">Representative baseline sample</td></tr><tr><th scope="row" className="gov-amber">Criteria undefined</th><td>Agree quality thresholds and stop conditions.</td><td className="gov-green">Business + technology</td><td className="gov-blue">Evaluation criteria</td></tr><tr><th scope="row" className="gov-amber">Input boundaries unclear</th><td>Review required inputs and restrictions.</td><td className="gov-green">Operations + security</td><td className="gov-blue">Input inventory and review findings</td></tr></tbody></table></div></div></section>

    <section className="gov-wrap gov-section gov-ruled" aria-labelledby="gov-ascent-title"><div className="gov-heading"><div><p className="gov-label">Governance in Ascent decisions</p><h2 id="gov-ascent-title">Governance inside<br />the decision.</h2></div><p>Evidence is scoped to the engagement, and permitted use is part of every readiness call.</p></div><div className="gov-heading"><p>Country and regional data-location and deployment requirements are addressed during scoping.</p><p>Where lawful use is unclear, a use case does not move forward until it is resolved. Human oversight is designed around judgement, risk and regulatory needs.</p></div></section>

    <section className="gov-information" aria-labelledby="gov-information-title"><div className="gov-wrap gov-section"><div className="gov-heading"><div><p className="gov-label">A separate conversation / Client information</p><h2 id="gov-information-title">How AInatiV handles client information</h2></div><div><p>Discuss information-handling requirements before sharing sensitive material.</p><p className="gov-boundary">The service model above does not describe AInatiV’s internal controls.</p></div></div><p className="gov-questions-label gov-label">Questions to discuss, not statements of internal practice</p><div className="gov-questions">{questions.map(([question, copy]) => <details key={question}><summary>{question}</summary><p>{copy}</p></details>)}</div></div></section>

    <section className="gov-wrap gov-section gov-procurement" aria-labelledby="gov-procurement-title"><div><p className="gov-label">For procurement and review teams</p><h2 id="gov-procurement-title">Request the information relevant to your review</h2><p>Tell us what your review needs to establish. Discuss the applicable requirements and what information can be provided for the proposed engagement.</p><a className="gov-text-link" href="/contact?intent=procurement">Ask a procurement question. <span aria-hidden="true">&#8599;</span></a></div><div><p className="gov-label">Topics to request</p><ul className="gov-request-topics"><li>Engagement scope and responsibilities</li><li>Information-handling requirements</li><li>Security and risk review questions</li><li>Contractual and supplier review requirements</li><li>Evidence relevant to your assessment</li></ul></div></section>

    <section className="gov-wrap gov-section gov-contact gov-ruled" aria-labelledby="gov-contact-title"><div><p className="gov-label">Scope the governance work</p><h2 id="gov-contact-title">Start with the decision<br />you need to make.</h2><p>Discuss your initiative inventory, ownership gaps and review needs. Agree a useful scope for the work.</p></div><a className="gov-button" href="/contact?intent=governance">Discuss governance <span aria-hidden="true">&#8599;</span></a></section>
  </main>;
}
