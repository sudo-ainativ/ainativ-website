import { useState } from 'react';
import './implementation.css';

const stages = [
  {
    title: 'Scope',
    heading: 'Define the change before building it.',
    description: 'Map the finance exception review process with the people who do the work. Choose a bounded intervention and agree what must remain under human control.',
    activities: ['Identify eligible exceptions and exclusions.', 'Establish the current effort, quality and cost baseline.', 'Agree evaluation criteria and authority to proceed.'],
    output: 'A workflow brief, baseline plan and agreed acceptance criteria.',
    decision: 'Is the problem specific, owned and testable?',
  },
  {
    title: 'Prototype and evaluate',
    heading: 'Test the assistance, not just the technology.',
    description: 'Use approved, representative finance exceptions to test classification, evidence retrieval and draft recommendations alongside experienced reviewers.',
    activities: ['Include difficult, incomplete and out-of-scope cases.', 'Assess source accuracy, missed issues and reviewer corrections.', 'Test escalation and fallback before any live use.'],
    output: 'An evaluated prototype, a failure analysis and a revised business case.',
    decision: 'Does the evidence justify a controlled integration?',
  },
  {
    title: 'Integrate and govern',
    heading: 'Make the boundaries operational.',
    description: 'Connect approved records and the review queue within your technical environment. Build access controls, traceability and human sign-off into the workflow.',
    activities: ['Apply least-privilege access and data retention rules.', 'Record sources, recommendations and reviewer decisions.', 'Agree monitoring, incident ownership and a manual fallback.'],
    output: 'A controlled workflow, operating runbook and release decision.',
    decision: 'Are the controls and support arrangements ready for use?',
  },
  {
    title: 'Adopt and measure',
    heading: 'Find out what changes in real work.',
    description: 'Introduce the assisted review to an agreed user group. Support adoption and compare observed outcomes with the original finance exception baseline.',
    activities: ['Train reviewers on limitations and escalation routes.', 'Track effort, quality, use and total operating cost.', 'Review evidence with the owner at agreed checkpoints.'],
    output: 'An outcome review and a documented scale, adjust or stop decision.',
    decision: 'Is the workflow delivering worthwhile, sustainable value?',
  },
];

const prerequisites = [
  ['An accountable owner', 'A finance process owner who can commit time, resolve trade-offs and own the outcome.'],
  ['A credible baseline', 'A view of current review effort, queue times, rework and operating cost. Gaps become part of the scoping work.'],
  ['Usable inputs', 'Approved access to representative exceptions, supporting records and the policies reviewers apply.'],
  ['Clear decision rights', 'Named people who can approve a recommendation, handle an escalation and authorise a release.'],
  ['Agreed success criteria', 'A testable benefit hypothesis, quality safeguards and explicit conditions for continuing or stopping.'],
];

const roles = [
  ['Client owner', 'Owns the business outcome', 'Sets priorities, approves scope and makes the scale, adjust or stop decision.'],
  ['AInatiV lead', 'Connects the work', 'Coordinates delivery, maintains the evidence and brings decisions to the right people.'],
  ['Technical team', 'Owns the integration', 'Builds and supports connections, access controls, monitoring and recovery.'],
  ['Risk / security', 'Defines the guardrails', 'Reviews data use, control requirements and the evidence needed for release.'],
  ['Frontline users', 'Test the operational reality', 'Evaluate recommendations, surface failure modes and shape training and adoption.'],
];

export default function Implementation() {
  const [activeStage, setActiveStage] = useState(0);
  const stage = stages[activeStage];

  return (
    <main className="implementation-page" id="implementation-top">
      <section className="imp-hero imp-wrap" aria-labelledby="imp-title">
        <p className="imp-label">AInatiV / Implementation</p>
        <div className="imp-hero-heading">
          <h1 id="imp-title">Change the workflow.<br /><em>Prove the value.</em></h1>
          <div className="imp-hero-intro">
            <p>Take a selected AI opportunity into everyday work. A clear owner, a bounded intervention and evidence at every decision.</p>
            <a className="imp-text-link" href="#implementation-stages">Explore the delivery approach <span aria-hidden="true">&#8595;</span></a>
          </div>
        </div>
        <figure className="imp-before-after">
          <figcaption><span className="imp-label">One workflow, rethought</span><span>Illustrative example / Finance exception review</span></figcaption>
          <div className="imp-workflow-row">
            <span className="imp-label">Current</span>
            <p>Find the records</p><span className="imp-arrow" aria-hidden="true">&#8594;</span>
            <p>Reconstruct the issue</p><span className="imp-arrow" aria-hidden="true">&#8594;</span>
            <p>Review and resolve</p>
          </div>
          <div className="imp-workflow-row imp-assisted">
            <span className="imp-label">AI-assisted</span>
            <p>Assemble source evidence <small>Approved records only</small></p><span className="imp-arrow" aria-hidden="true">&#8594;</span>
            <p>Draft a recommendation <small>Sources and uncertainty visible</small></p><span className="imp-arrow" aria-hidden="true">&#8594;</span>
            <p className="imp-human">Human review and decision <small>Authority stays with finance</small></p>
          </div>
          <p className="imp-figure-note">The intervention changes how a case is prepared. It does not transfer accountability to AI.</p>
        </figure>
      </section>

      <section className="imp-section imp-wrap imp-prerequisites" aria-labelledby="imp-ready-title">
        <div>
          <p className="imp-label">01 / Before we begin</p>
          <h2 id="imp-ready-title">A sound starting point.<br />Not a leap of faith.</h2>
          <p className="imp-lede">Start with an opportunity worth testing. Make the conditions for delivery explicit before committing to a build.</p>
          <p className="imp-margin-note">Not everything needs to be ready.<br />The gaps do need to be known.</p>
        </div>
        <dl className="imp-readiness-list">
          {prerequisites.map(([title, description], index) => (
            <div key={title}><dt><span className="imp-index">0{index + 1}</span>{title}</dt><dd>{description}</dd></div>
          ))}
        </dl>
      </section>

      <section className="imp-section imp-wrap" id="implementation-funded" aria-labelledby="imp-funded-title">
        <div className="imp-section-heading">
          <div><p className="imp-label">From an Ascent FUND call</p><h2 id="imp-funded-title">We help implement<br />what you fund.</h2></div>
          <p>A decision is only as good as what happens next. AInatiV co-builds with your engineers, operators and owners, so the people who will run the solution are part of building it.</p>
        </div>
        <p className="imp-funded-prove"><span className="imp-label">For FUND</span>The case travels with the build. The baseline, readiness conditions, cost of ownership and success measures agreed at FUND become the implementation brief.</p>
        <p className="imp-funded-prove"><span className="imp-label">For PROVE</span>The same discipline at smaller scale: a defined question, a short measured step and a clear answer that either moves the case to FUND or sets it aside with a reason.</p>
      </section>

      <section className="imp-stages-band" id="implementation-stages" aria-labelledby="imp-stages-title">
        <div className="imp-wrap imp-section">
          <div className="imp-section-heading">
            <div><p className="imp-label">02 / The delivery approach</p><h2 id="imp-stages-title">Four stages.<br />Evidence before the next step.</h2></div>
            <p>Each stage produces something useful and a decision. Progress is earned, not assumed.</p>
          </div>
          <div className="imp-stage-selector" role="group" aria-label="Explore delivery stages">
            {stages.map((item, index) => (
              <button key={item.title} type="button" aria-pressed={activeStage === index} aria-controls="imp-stage-detail" onClick={() => setActiveStage(index)}>
                <span className="imp-label">0{index + 1}</span><span>{item.title}</span><span className="imp-stage-indicator" aria-hidden="true">{activeStage === index ? '\u2212' : '+'}</span>
              </button>
            ))}
          </div>
          <div className="imp-stage-detail" id="imp-stage-detail" aria-live="polite" aria-atomic="true">
            <div className="imp-stage-narrative"><p className="imp-label">Stage 0{activeStage + 1} / {stage.title}</p><h3>{stage.heading}</h3><p>{stage.description}</p></div>
            <div className="imp-stage-evidence"><ul>{stage.activities.map((activity) => <li key={activity}>{activity}</li>)}</ul><p className="imp-output"><span className="imp-label">What you leave with</span>{stage.output}</p></div>
            <p className="imp-decision"><span className="imp-label"><span aria-hidden="true">&#9670;</span> Decision gate</span>{stage.decision}</p>
          </div>
        </div>
      </section>

      <section className="imp-section imp-wrap" aria-labelledby="imp-example-title">
        <div className="imp-section-heading">
          <div><p className="imp-label">03 / In the workflow</p><h2 id="imp-example-title">Finance exception review.<br />From intake to a recorded decision.</h2></div>
          <p>An illustrative design, not a client case study or a claim of results. The exact boundaries would be agreed with your finance team.</p>
        </div>
        <figure className="imp-flow" aria-labelledby="imp-flow-caption">
          <figcaption id="imp-flow-caption"><span className="imp-label">Example operating flow</span><span className="imp-flow-key">Blue: assistance <span>Amber: human decision</span></span></figcaption>
          <ol className="imp-flow-spine">
            <li><span className="imp-index">01</span><div><h3>Receive the exception</h3><p>A case enters the existing finance review queue with its transaction reference.</p></div><span className="imp-flow-owner">Existing process</span></li>
            <li><span className="imp-index">02</span><div><h3>Check the inputs</h3><p>Check access, required records and whether the case is within the agreed scope.</p><aside className="imp-exception"><strong>If incomplete or out of scope</strong><span aria-hidden="true">&#8627;</span> Route to manual triage. Request missing evidence or assign a specialist before reconsidering assistance.</aside></div><span className="imp-flow-owner">Rules and controls</span></li>
            <li className="imp-flow-ai"><span className="imp-index">03</span><div><h3>Prepare the review</h3><p>AI assembles permitted source records, suggests a classification and drafts a recommendation with references.</p><aside className="imp-exception"><strong>If evidence conflicts or the service fails</strong><span aria-hidden="true">&#8627;</span> Do not advance a recommendation. Send the case and available records to the manual review queue.</aside></div><span className="imp-flow-owner">AI-assisted step</span></li>
            <li className="imp-flow-review"><span className="imp-index" aria-hidden="true">&#9670;</span><div><h3>A finance reviewer decides</h3><p>The reviewer checks the sources and rationale. AI cannot approve a payment or post a ledger change.</p><div className="imp-review-paths"><div><strong>Accept or amend</strong><p>An authorised person takes the permitted action and records the rationale.</p></div><div><strong>Reject or escalate</strong><p>Return for investigation or refer to the named specialist. Keep the case open until an authorised decision.</p></div></div></div><span className="imp-flow-owner">Human decision</span></li>
            <li><span className="imp-index">05</span><div><h3>Record and learn</h3><p>Capture the final action, source references, reviewer changes and elapsed effort. Review recurring issues before changing the workflow.</p></div><span className="imp-flow-owner">Audit and measurement</span></li>
          </ol>
          <p className="imp-flow-rule">Manual review remains available at every step. Changes to the assisted workflow require evaluation and approval before release.</p>
        </figure>
      </section>

      <section className="imp-section imp-wrap imp-roles" aria-labelledby="imp-roles-title">
        <div className="imp-section-heading"><div><p className="imp-label">04 / People and accountability</p><h2 id="imp-roles-title">A delivery team.<br />Clear decision rights.</h2></div><p>Agree named responsibilities and escalation routes at the start.</p></div>
        <div className="imp-role-list">{roles.map(([name, remit, description], index) => <article key={name}><span className="imp-index">0{index + 1}</span><h3>{name}</h3><p className="imp-role-remit">{remit}</p><p>{description}</p></article>)}</div>
      </section>

      <section className="imp-measure-band" aria-labelledby="imp-measure-title">
        <div className="imp-wrap imp-section">
          <div className="imp-section-heading"><div><p className="imp-label">05 / Evidence of value</p><h2 id="imp-measure-title">Expected is a hypothesis.<br /><em>Observed is the test.</em></h2></div><p>For finance exception review, measure the whole workflow, including human effort and the cost of controls. No benefit is assumed in advance.</p></div>
          <div className="imp-measure-table-wrap" role="region" aria-label="Measurement framework" tabIndex={0}>
            <table className="imp-measure-table"><caption>Example measurement plan. Targets, sampling and review dates are agreed during scoping; observed results are collected during delivery.</caption><thead><tr><th scope="col">Measure</th><th scope="col">Expected change to test</th><th scope="col">Observed evidence to collect</th></tr></thead><tbody>
              <tr><th scope="row">Effort and flow</th><td>Less time preparing a review, without moving work elsewhere.</td><td>Preparation and review time, queue age and rework against comparable baseline cases.</td></tr>
              <tr><th scope="row">Decision quality</th><td>More consistent, well-supported recommendations.</td><td>Source accuracy, missed issues, reviewer corrections and escalation outcomes.</td></tr>
              <tr><th scope="row">Adoption and control</th><td>Useful assistance within agreed boundaries.</td><td>Eligible cases using assistance, bypass reasons, control failures and user feedback.</td></tr>
              <tr><th scope="row">Net value</th><td>A worthwhile benefit after the full cost of delivery.</td><td>Validated capacity released against integration, model, support and oversight costs.</td></tr>
            </tbody></table>
          </div>
          <div className="imp-outcomes"><p className="imp-label">The owner's next decision</p><div><h3>Scale</h3><p>Extend only when value, quality and operational readiness are supported by evidence.</p></div><div><h3>Adjust</h3><p>Change the scope or intervention when the case is promising but the evidence is incomplete.</p></div><div><h3>Stop</h3><p>Retain the existing process when benefits do not justify the cost or risk.</p></div></div>
        </div>
      </section>

      <section className="imp-section imp-wrap imp-contact" aria-labelledby="imp-contact-title">
        <div><p className="imp-label">06 / Start with the work</p><h2 id="imp-contact-title">One workflow.<br />A considered next step.</h2><p>Bring the opportunity, the process owner and what you know today. Together, we can define what is worth testing.</p></div>
        <a className="imp-contact-link" href="/#contact">Scope an implementation <span aria-hidden="true">&#8599;</span></a>
      </section>
    </main>
  );
}
