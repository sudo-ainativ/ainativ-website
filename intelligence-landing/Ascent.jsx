import { useEffect, useRef, useState } from 'react';
import { Terminal } from '@lucasmarkes/hairline/react';
import './ascent.css';

const chapters = [
  {
    title: 'Context', heading: 'Start with the change the enterprise needs.',
    body: 'Agree the goals for this cycle: cost, speed, quality, risk, customer experience or capacity for growth. Define the workflows, teams and systems in scope, so every candidate is judged against your priorities rather than a generic idea of AI value.',
    questions: ['Which outcomes matter this cycle?', 'Which workflows and teams are in scope?', 'Who owns the work and the systems it touches?'],
    output: 'Explicit intent, workflow boundaries and accountable owners.',
    nodes: ['Business goals', 'Workflow scope', 'System owners', 'Shared context'],
    route: 'Intent + operating reality', note: 'The enterprise sets the frame for the investment.',
  },
  {
    title: 'Evidence', heading: 'Listen to the people. Check the record.',
    body: 'Role-aware interviews capture how work runs, where judgement begins and what breaks. Connected systems corroborate volume, cycle time, exceptions and handoffs; policies, procedures and sample records fill the gaps. Candidates emerge from specific steps, not a generic use-case library.',
    questions: ['How often does the task occur, and how long does it take?', 'Where do people, documents and systems agree?', 'Which disagreement or missing baseline needs resolving?'],
    output: 'Traceable candidates with sources, evidence strength and visible gaps.',
    nodes: ['Role-aware interviews', 'System records', 'Documents & samples', 'Evidence strength'],
    route: 'People + documents + systems', note: 'Disagreement is useful evidence, not something to smooth over.',
  },
  {
    title: 'Decision', heading: 'A ranked portfolio. A reason for every call.',
    body: 'Compare value, readiness and total cost of ownership through VERTEX, in one record that Finance, Risk and Operations can challenge together.',
    questions: ['Does the value justify the full cost of ownership?', 'Are data, controls and measurement ready?', 'What evidence would change the call?'],
    output: 'FUND, PROVE and Non-fund calls, each traceable to its evidence.',
    nodes: ['Value + readiness', 'FUND', 'PROVE', 'Non-fund'],
    route: 'One record / three honest calls', note: 'A strong score with weak evidence is still a weak decision.',
  },
  {
    title: 'Delivery and proof', heading: 'The funded case stays attached to the build.',
    body: 'AInatiV helps implement FUND priorities with your engineers and operators. The baseline, readiness conditions, ownership costs and success measures travel into delivery. Compare live results with the case that won funding, not a new, more flattering story.',
    questions: ['Are quality, adoption and value meeting the funded case?', 'What has changed in cost or operating conditions?', 'Should leadership improve, expand, pause or retire?'],
    output: 'Live proof and updated decisions as new evidence, policies or system access change the case.',
    nodes: ['Funded baseline', 'Co-build & release', 'Measure results', 'Review the decision'],
    route: 'Funded case + live results', note: 'Four connected layers, not four products or a one-off report.',
  },
];

const portfolio = [
  ['Invoice exceptions', 'FUND', 'If a reliable baseline, repeat patterns and an AP owner are confirmed.'],
  ['Service-desk triage', 'PROVE', 'Test routing accuracy on a labelled sample before scaling capital.'],
  ['Customer assistant', 'Non-fund', 'Wait until resolution outcomes can show whether answers help.'],
];

const opportunityGroups = [
  { title: 'Everyday operations', items: [
    { title: 'Invoice exception handling', call: 'FUND',
      rationale: 'Suppose AP interviews and finance records confirm recurring matching exceptions, structured data and tracked resolution outcomes. With an AP lead owning the result, routine resolutions could be drafted while judgement cases go to a specialist.',
      next: 'Fund only with those conditions confirmed; compare handling time and rework with the discovery baseline.',
      evidence: [['Measured', 'System baseline to verify: weekly exception volume and handling time in the finance system.'], ['Sample', 'Proposed: the share of exceptions following repeat patterns.'], ['Estimated', 'Directional specialist hours freed on routine cases, unproven until live.']] },
    { title: 'Service-desk ticket triage', call: 'PROVE',
      rationale: 'Suppose analysts report misrouting and service-management records suggest frequent reassignment, but categories are inconsistent. The gap is whether routing or poor ticket data drives the problem.',
      next: 'Label recent tickets with the service-desk lead, test the correct destination, then reconsider FUND against an agreed accuracy bar.',
      evidence: [['Measured', 'System baseline to verify: reassignment rate in service management.'], ['Sample', 'Proposed: routing accuracy on tickets labelled with the lead.'], ['Estimated', 'Directional resolution-time gain only if accuracy meets the agreed bar.']] },
    { title: 'Customer-facing assistant', call: 'Non-fund', condition: 'Wait for resolution outcomes',
      rationale: 'Suppose contact volume makes the idea attractive, but no record shows which answers resolved an issue. Deflection alone could conceal repeat contacts rather than demonstrate help.',
      next: 'Capture resolution outcomes for the top contact reasons before returning the opportunity to the portfolio.',
      evidence: [['Measured', 'System baseline to verify: contact volume by reason.'], ['Estimated', 'Deflection benefit remains unsized until resolution outcomes exist.'], ['Missing measure', 'Which answers actually resolved the issue.']] },
    { title: 'Contract clause review', call: 'Non-fund', condition: 'Blocked until governance is clear',
      rationale: 'Suppose routine clause checks could save reviewer time, but the documents contain personal and commercially sensitive information. If the lawful basis for this use is unconfirmed, permission is the blocker, not enthusiasm for the value.',
      next: 'Name the legal or governance owner and confirm permitted use before a scoped pilot can proceed.',
      evidence: [['Estimated', 'Directional reviewer hours on routine checks, to be tested in a lawful, scoped pilot.'], ['Estimated', 'Potential ownership cost avoided by not funding a build governance could later pause.']] },
  ] },
  { title: 'Complex operations', items: [
    { title: 'Banking operations: Letter-of-credit discrepancy resolution', call: 'FUND',
      stakeholders: 'Trade operations, relationship managers, compliance and customers waiting on document sets.',
      rationale: 'Consider drafting routine LC discrepancy responses for missing endorsements, amount mismatches or late presentation. If trade records confirm recurring patterns, structured fields, logged outcomes and a clear lawful basis, a trade-ops owner could support FUND while credit judgement stays with specialists.',
      next: 'Draft routine resolutions and escalate judgement cases. Compare handling time and reopen rate with the discovery baseline.',
      evidence: [['Measured', 'System baseline to verify: trade-system cycle time and reopen rate over the discovery window.'], ['Sample', 'Proposed: specialist handling time on dominant discrepancy patterns.'], ['Estimated', 'Directional ownership cost avoided versus bespoke rules that still leave judgement cases manual.']] },
    { title: 'Manufacturing quality: Non-conformance / CAPA first-draft assist', call: 'FUND',
      stakeholders: 'Plant quality, production supervisors, supplier quality and the plant manager responsible for first-pass yield.',
      rationale: 'Consider first drafts of non-conformance reports and corrective and preventive action records for recurring defect codes. If QMS, MES and closed records confirm stable cause-and-containment patterns, a quality head could own release criteria with mandatory human sign-off.',
      next: 'Assist first-draft writing; prove cycle time and reopen rate. Faster containment is not a claim of fewer quality escapes.',
      evidence: [['Measured', 'System baseline to verify: NCR/CAPA volume by defect code and draft-to-approval cycle time.'], ['Sample', 'Proposed: share of defect codes with reusable containment patterns.'], ['Estimated', 'Directional writing hours freed, dependent on plant mix. Risk reduction remains unproven until measured after go-live.']] },
    { title: 'Telecom care: Repeat-contact triage and journey reassignment', call: 'PROVE',
      stakeholders: 'Contact-centre operations, journey owners, network and billing back offices, and the CX lead.',
      rationale: 'Suppose agents describe contacts bouncing between billing, network and device journeys. If CRM records show reassignment and repeat contacts but inconsistent disposition codes, routing value is plausible rather than fundable.',
      next: 'Label a defined sample with the care lead and test journey assignment. Reconsider FUND or wait on the accuracy evidence.',
      evidence: [['Measured', 'System baseline to verify: care-platform reassignment and repeat-contact rates over an agreed window.'], ['Sample', 'Proposed: correctly labelled destinations on recent tickets.'], ['Estimated', 'Directional cycle-time and handle-time relief only if triage accuracy clears the agreed bar.']] },
    { title: 'Enterprise procurement: Three-way match exception resolution', call: 'Non-fund', condition: 'Wait for resolution-outcome capture',
      stakeholders: 'Procurement operations, accounts payable, category managers and the CFO overseeing working capital.',
      rationale: 'Consider proposed fixes for PO, receipt and invoice mismatches. Suppose ERP and procurement records show volume and ageing, but not which fix cleared an exception without duplicate payment, credit notes or rework. There is no honest proof path yet.',
      next: 'Capture the fix that cleared each top exception reason, then revisit funding with a reliable outcome measure.',
      evidence: [['Measured', 'System baseline to verify: exception volume and ageing in ERP and procurement.'], ['Estimated', 'Directional cycle-time and working-capital benefit; no currency sizing until outcomes exist.'], ['Missing measure', 'Resolution-outcome capture, including whether the fix created rework.']] },
    { title: 'Healthcare administration: Prior-authorization packet assembly', call: 'Non-fund', condition: 'Blocked until governance is clear',
      stakeholders: 'Revenue-cycle and utilization management, clinical operations, compliance and patients awaiting authorization.',
      rationale: 'Consider assembling payer-specific packets from clinical and administrative records. Even if repetitive work suggests value, protected health and identity fields require a confirmed lawful basis, minimum-necessary scope and human-review design.',
      next: 'Name the compliance owner and resolve scope with legal. Reopen as PROVE or FUND only when permission and review conditions are clear.',
      evidence: [['Estimated', 'Directional staff hours and authorization cycle-time relief, qualitative until a scoped pilot is lawful.'], ['Estimated', 'Potential ownership cost avoided by not building ahead of governance, audit or data-location requirements.']] },
  ] },
];

const systems = [
  ['CRM & customer platforms', 'Salesforce (Sales / Service), Dynamics 365, HubSpot, Salesforce Marketing Cloud, Zendesk.'],
  ['ITSM & service management', 'ServiceNow ITSM, ServiceNow HRSD / CSM, Jira Service Management, Freshservice, BMC Helix.'],
  ['ERP & finance', 'SAP S/4HANA, Oracle Fusion Cloud ERP, NetSuite, Workday Financials, Infor CloudSuite, IFS Cloud, Epicor Kinetic, Sage.'],
  ['HR & workforce', 'Workday HCM, SAP SuccessFactors, Oracle Fusion HCM, UKG, Dayforce, ADP, BambooHR.'],
  ['Collaboration & productivity', 'Microsoft 365, Microsoft Teams, Slack, Google Workspace, Confluence, Zoom, Box, Dropbox Business.'],
  ['Identity', 'Okta, Microsoft Entra ID.'],
  ['Data & analytics', 'Snowflake, Databricks, Power BI / Fabric, Tableau, AWS Redshift, BigQuery, MongoDB Atlas.'],
  ['DevOps & engineering', 'Jira Software, GitHub, GitLab, Azure DevOps.'],
  ['Marketing technology', 'Adobe Experience Cloud / Marketo.'],
  ['Security (inventory lens)', 'CrowdStrike, Palo Alto, Splunk. Typically an inventory / presence signal through identity platforms, rather than deep-mined in discovery.'],
];

const outputs = [
  ['Ranked portfolio', 'FUND, PROVE and Non-fund calls compared in one ranked view.'],
  ['Evidence strength', 'Sources, assumptions and gaps beside each recommendation, with the next step to strengthen it.'],
  ['Readiness & TCO', 'Readiness conditions and one-year / three-year ownership costs.'],
  ['PROVE steps', 'Small, measured actions with a defined question and a decision checkpoint.'],
  ['Non-fund record', 'What was set aside, why, and the conditions that would change the answer.'],
];

const faqs = [
  ['Do we need an existing AI backlog?', 'No. Start with leadership priorities and the people who know the work. An existing backlog and previous pilots are useful inputs, not prerequisites.'],
  ['Is Ascent an integration hub or enterprise search?', 'Neither. Connections provide evidence for investment decisions, not a new search layer.'],
  ['What if evidence is incomplete?', 'The gap stays visible on the record. A material gap leads to PROVE rather than a forced call.'],
  ['Who needs to take part?', 'Sponsors and functional owners establish intent and explain the work. Technology, data, Finance, Risk, security, legal and procurement contribute the conditions a funded decision must satisfy. Timing and working sessions are agreed around scope and availability.'],
  ['Does FUND automatically approve production?', 'No. FUND supports moving into implementation with agreed scope, access, acceptance criteria and responsibilities. Required controls and human oversight remain part of delivery.'],
];

function BlueprintDiagram({ index }) {
  const chapter = chapters[index];
  const branching = index === 2;
  const positions = branching ? [[220, 60], [85, 235], [220, 235], [355, 235]] : [[105, 60], [335, 60], [105, 235], [335, 235]];
  const paths = branching ? ['M220 83 V140 H85 V212', 'M220 83 V212', 'M220 83 V140 H355 V212'] : ['M105 83 V145 H335 V212', 'M335 83 V212', 'M105 212 V175 H335'];
  return <figure className={`asc-diagram asc-diagram-${index}`}>
    <figcaption><span className="asc-label">Blueprint / 0{index + 1}</span><span>{chapter.route}</span></figcaption>
    <svg viewBox="0 0 440 295" role="img" aria-label={`${chapter.title}: ${chapter.nodes.join(branching ? ', ' : ' to ')}`}>
      <path className="asc-diagram-guide" d="M30 145 H410 M220 20 V275" />
      {paths.map((path, i) => <path key={path} d={path} className={`asc-diagram-route asc-route-${i}`} />)}
      {chapter.nodes.map((node, i) => <g key={node} className={`asc-node asc-node-${i}`} transform={`translate(${positions[i][0]}, ${positions[i][1]})`}>
        <rect x={branching ? -59 : -92} y="-23" width={branching ? 118 : 184} height="46" />
        <text textAnchor="middle" dominantBaseline="middle">{node}</text>
        <circle cy="23" r="3" />
      </g>)}
      <text className="asc-diagram-mark" x="232" y="153">{branching ? 'DECIDE' : 'CONNECT'}</text>
    </svg>
    <p>{chapter.note}</p>
  </figure>;
}

export default function Ascent() {
  const blueprintRef = useRef(null);
  const chapterRefs = useRef([]);
  const progressRef = useRef(null);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = Math.min(window.innerHeight * 0.38, 320);
      const sections = chapterRefs.current;
      let current = 0;
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= marker) current = index;
      });
      setActiveChapter(current);
      const first = sections[0]?.getBoundingClientRect();
      const last = sections[sections.length - 1]?.getBoundingClientRect();
      if (first && last && progressRef.current) {
        const progress = Math.max(0, Math.min(1, (marker - first.top) / Math.max(1, last.bottom - first.top)));
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    // The observer gates continuous measurements to the Blueprint's viewport neighbourhood.
    const observer = new IntersectionObserver(([entry]) => {
      window.removeEventListener('scroll', schedule);
      if (entry.isIntersecting) window.addEventListener('scroll', schedule, { passive: true });
      schedule();
    }, { rootMargin: '200px 0px' });
    observer.observe(blueprintRef.current);
    window.addEventListener('resize', schedule);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  const navigateChapter = (event, index) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const chapter = chapterRefs.current[index];
    chapter.focus({ preventScroll: true });
    chapter.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#ascent-chapter-${index + 1}`);
  };

  return <main className="ascent-page" id="ascent-top">
    <section className="asc-hero asc-wrap" aria-labelledby="asc-title">
      <div className="asc-hero-copy">
        <p className="asc-label asc-blue">AInatiV / Ascent</p>
        <h1 id="asc-title">Ascent — <em>AI use-case intelligence</em></h1>
        <p className="asc-lede">Decide what AI to build. Prove what it returned. Help implement what you fund.</p>
        <a className="asc-text-link" href="/contact?intent=ascent">Discuss Ascent <span aria-hidden="true">&#8599;</span></a>
      </div>
      <figure className="asc-portfolio">
        <figcaption className="asc-document-bar"><span>AInatiV / Ascent</span><span>Example portfolio readout</span></figcaption>
        <div className="asc-portfolio-heading"><p className="asc-label">One shared decision record</p><h2>Fewer bets.<br />Stronger reasons.</h2></div>
        <div className="asc-portfolio-rows">{portfolio.map(([title, decision, reason], i) => <div key={title}><span className="asc-label">0{i + 1}</span><div><h3>{title}</h3><p>{reason}</p></div><span className={`asc-status asc-${decision.toLowerCase()}`}>{decision}</span></div>)}</div>
      </figure>
    </section>

    <section className="asc-navy asc-problem" aria-labelledby="asc-problem-title"><div className="asc-wrap asc-section">
      <div className="asc-heading"><div><p className="asc-label">01 / One platform, three pillars</p><h2 id="asc-problem-title">Ideas are abundant.<br />Defensible decisions are not.</h2></div><p>Pilots start on enthusiasm, Finance gets incomparable assumptions, Risk arrives late and workflow owners cannot confirm the baseline. Ascent connects interviews, systems and leadership intent into decisions the whole buying group can stand behind.</p></div>
      <ol className="asc-gaps asc-pillars">{[
        ['Discover', 'Capture people, process and system evidence. Find candidates in actual handoffs, exceptions and repetitive judgements.', 'What work would this change?'],
        ['Decide', 'Rank FUND, PROVE and Non-fund calls with evidence strength, ownership, readiness and full ownership costs.', 'What justifies the investment?'],
        ['Deliver & prove', 'Co-build funded priorities and keep the approved baseline visible through release and review.', 'What changed, and what comes next?'],
      ].map(([title, text, question], i) => <li key={title}><span className="asc-gap-point">0{i + 1}</span><h3>{title}</h3><p>{text}</p><p className="asc-gap-question">{question}</p></li>)}</ol>
    </div></section>

    <section className="asc-wrap asc-section asc-blueprint" id="ascent-blueprint" aria-labelledby="asc-blueprint-title">
      <div className="asc-heading"><div><p className="asc-label asc-blue">02 / The Ascent Blueprint</p><h2 id="asc-blueprint-title">Four layers.<br />One connected record.</h2></div><p>Follow a recommendation back to the conversation, document or system record behind it, then forward into delivery.</p></div>
      <div className="asc-blueprint-layout" ref={blueprintRef}>
        <nav className="asc-chapter-nav" aria-label="Ascent Blueprint chapters"><p className="asc-label">Platform layers</p><ol>{chapters.map((chapter, index) => <li key={chapter.title}><a href={`#ascent-chapter-${index + 1}`} aria-current={activeChapter === index ? 'step' : undefined} onClick={(event) => navigateChapter(event, index)}><span>0{index + 1}</span>{chapter.title}</a></li>)}</ol><div className="asc-reading-track" aria-hidden="true"><span ref={progressRef} /></div><p className="asc-chapter-count asc-label">Layer 0{activeChapter + 1} / 04</p></nav>
        <div className="asc-chapters">{chapters.map((chapter, index) => <article key={chapter.title} ref={(element) => { chapterRefs.current[index] = element; }} id={`ascent-chapter-${index + 1}`} tabIndex={-1} className={`asc-chapter${activeChapter === index ? ' is-active' : ''}`} aria-labelledby={`asc-chapter-title-${index}`}>
          <p className="asc-label asc-blue">0{index + 1} / {chapter.title}</p><h3 id={`asc-chapter-title-${index}`}>{chapter.heading}</h3><p>{chapter.body}</p><ul>{chapter.questions.map((question) => <li key={question}>{question}</li>)}</ul><div className="asc-chapter-output"><p className="asc-label">On the shared record</p><p>{chapter.output}</p></div><div className="asc-mobile-diagram"><BlueprintDiagram index={index} /></div>
        </article>)}</div>
        <div className="asc-pinned-diagram"><BlueprintDiagram index={activeChapter} /></div>
      </div>
    </section>

    <section className="asc-navy" aria-labelledby="asc-outcomes-title"><div className="asc-wrap asc-section">
      <div className="asc-heading"><div><p className="asc-label">03 / Clear calls</p><h2 id="asc-outcomes-title">Fund the case.<br />Not the enthusiasm.</h2></div><p>Every call has a reason, an owner and a next step. These are decisions, not maturity levels.</p></div>
      <div className="asc-outcomes">{[
        ['FUND', 'Ready to build.', 'Value and evidence are strong enough. Usable data, an accountable owner, measurable success and understood ownership costs support delivery.', 'Move into implementation with AInatiV and your team, carrying the approved conditions forward.'],
        ['PROVE', 'Promising, with a gap to close.', 'Volume, data quality or measurement is not yet supported strongly enough to scale capital.', 'Define the smallest measured step: a record sample, a bounded pilot or confirmation from a system owner. Then make the call again.'],
        ['Non-fund', 'Wait or decline, with a reason.', 'No owner, insufficient value, an unmeasurable result or data that cannot lawfully be used can prevent funding.', 'Name the blocker and who can resolve it, rather than recycling the same idea each budget cycle.'],
      ].map(([title, meaning, reason, action]) => <article key={title} className={`asc-outcome asc-outcome-${title.toLowerCase()}`}><h3>{title}</h3><p className="asc-outcome-meaning">{meaning}</p><dl><div><dt>Reason</dt><dd>{reason}</dd></div><div><dt>Action</dt><dd>{action}</dd></div></dl></article>)}</div>
    </div></section>

    <section className="asc-dossier-band" aria-labelledby="asc-examples-title"><div className="asc-wrap asc-section">
      <div className="asc-heading"><div><p className="asc-label asc-blue">04 / Decision logic in practice</p><h2 id="asc-examples-title">The opportunity.<br /><em>The reason for the call.</em></h2></div><p>The following scenarios demonstrate decision logic, not client results. Evidence labels describe the type of evidence each scenario would use.</p></div>
      {opportunityGroups.map((group) => <div className="asc-example-group" key={group.title}><h3>{group.title}</h3><div className="asc-examples">{group.items.map((item) => <details key={item.title} className="asc-example"><summary><span className="asc-example-heading"><span className="asc-label">Example opportunity</span><span>{item.title}</span></span><span className={`asc-status asc-${item.call.toLowerCase()}`}>{item.call}</span></summary><div className="asc-example-body"><div>{item.condition && <p className="asc-example-condition">{item.condition}</p>}{item.stakeholders && <p><strong>Who it affects:</strong> {item.stakeholders}</p>}<p>{item.rationale}</p><p><strong>Next step:</strong> {item.next}</p></div><dl className="asc-evidence">{item.evidence.map(([label, text], i) => <div key={`${label}-${i}`}><dt>{label}</dt><dd>{text}</dd></div>)}</dl></div></details>)}</div></div>)}
    </div></section>

    <section className="asc-wrap asc-section" aria-labelledby="asc-systems-title">
      <div className="asc-heading"><div><p className="asc-label asc-blue">05 / Connected systems</p><h2 id="asc-systems-title">Evidence.<br />Not a new estate.</h2></div><p>Interviews explain what people experience. Systems show what the record supports: volume, frequency, cycle time, handoffs, exceptions, rework and data condition. Together they establish baselines a funded case can be measured against.</p></div>
      <figure className="asc-terminal-figure" aria-labelledby="asc-terminal-title"><div className="asc-document-bar"><h3 id="asc-terminal-title">From connected context to decision evidence</h3><span>AInatiV / Ascent</span></div><div className="asc-terminal-slot"><Terminal theme="light" intensity={0.3} label="Interactive line drawing of a terminal record. Move over the rows to explore the drawing; this is not a live Ascent interface." /></div><figcaption>Differences between interviews and system records stay visible and are resolved before capital is committed.</figcaption></figure>
      <p className="asc-section-intro">Ascent is built to connect to the systems below as read-only evidence, with connections agreed for each engagement. This is a capability catalogue, not a partnership or endorsement list. Source systems remain under enterprise ownership and control; additional systems in these classes can be scoped where needed.</p>
      <dl className="asc-system-list">{systems.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
    </section>

    <section className="asc-outputs-band" aria-labelledby="asc-vertex-title"><div className="asc-wrap asc-section">
      <div className="asc-heading"><div><p className="asc-label asc-blue">06 / VERTEX</p><h2 id="asc-vertex-title">Ready to ship?<br />Worth owning?</h2></div><p>VERTEX brings readiness, total cost of ownership and the factors behind a call into plain view. Strong value cannot compensate for an unclear legal basis or no way to measure success.</p></div>
      <div className="asc-vertex-grid"><div><h3>Six readiness questions</h3><ol className="asc-readiness">{['Does the data exist, and can the solution reach it?', 'Is there enough of it, with enough history?', 'Is it accurate and complete enough to rely on?', 'Is it in a form a solution can use, or only in heads and inboxes?', 'Is the enterprise allowed to use it for this purpose?', 'Can anyone measure whether the AI worked?'].map((question) => <li key={question}>{question}</li>)}</ol><p className="asc-section-intro">Readiness is only as strong as its weakest condition. Blockers have names and owners; they are not buried in an average.</p></div><div className="asc-assessment"><p className="asc-label">Total cost of ownership</p><h3>1-year / 3-year</h3><p>See build and data preparation, security work, cloud and run costs, monitoring, human review of exceptions, and ongoing model and prompt upkeep. The full cost of change, not just the launch quarter.</p><dl className="asc-cost-labels"><div><dt>Measured</dt><dd>Supported by verified records.</dd></div><div><dt>Sample</dt><dd>Based on a defined subset, with limits visible.</dd></div><div><dt>Estimated</dt><dd>Assumptions and directional sizing, open to challenge.</dd></div></dl><p className="asc-assessment-note">Unknown figures stay open. No invented precision to complete a cost line.</p></div></div>
    </div></section>

    <section className="asc-wrap" aria-label="Implementation">
      <p className="asc-timing"><span className="asc-label">After a FUND call</span><a className="asc-text-link" href="/implementation#implementation-funded">How we implement what you fund <span aria-hidden="true">&#8599;</span></a></p>
    </section>

    <section className="asc-outputs-band" aria-labelledby="asc-output-title"><div className="asc-wrap asc-section">
      <div className="asc-heading"><div><p className="asc-label asc-blue">07 / Leadership outputs</p><h2 id="asc-output-title">One portfolio.<br />One shared argument.</h2></div><p>A record leadership can read, challenge and act on together, from the first funding decision to proof after release.</p></div>
      <div className="asc-map asc-map-reverse"><div className="asc-output-document asc-navy"><div className="asc-document-bar"><span>AInatiV</span><span>Shared decision record</span></div><p className="asc-label">Ascent / Use-case intelligence</p><h3>The next move,<br />with its working.</h3><p>Opportunity portfolio<br />Evidence and ownership costs<br />Readiness and delivery proof</p><div className="asc-output-decisions"><span>FUND</span><span>PROVE</span><span>Non-fund</span></div></div><div className="asc-map-junction" aria-hidden="true"><span /></div><dl className="asc-map-list">{outputs.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl></div>
      <div className="asc-stakeholders"><h3>What each leader gets</h3><dl className="asc-system-list">{[
        ['CEO, COO & business-unit leaders', 'Investment choices tied to the goals for this cycle.'],
        ['CIO, CTO, CDO & Heads of AI', 'One governed portfolio instead of scattered pilots.'],
        ['CFO & Finance', 'Honest evidence labels and a baseline for funded work.'],
        ['Risk, security & legal', 'Data permission and governance checked before funding.'],
        ['Functional owners', 'Opportunities drawn from their work, shaped with their teams and measured in terms they recognise.'],
      ].map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl></div>
    </div></section>

    <section className="asc-wrap asc-section asc-faq-section" aria-labelledby="asc-faq-title"><div><p className="asc-label asc-blue">08 / Fit &amp; practical questions</p><h2 id="asc-faq-title">Which AI, where,<br />and did it work?</h2><p className="asc-section-intro">For enterprises with competing AI initiatives, pilots that have not scaled or a need for a defensible view before committing capital. Built for CIOs, Heads of AI and transformation leads, and the Finance, Risk, procurement and functional leaders around them.</p></div><div className="faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>

    <section className="asc-navy asc-final" aria-labelledby="asc-final-title"><div className="asc-wrap asc-section"><div className="asc-document-bar"><span>AInatiV / Ascent</span><span>The next decision</span></div><div className="asc-final-layout"><div><p className="asc-label">Discover / Decide / Deliver &amp; prove</p><h2 id="asc-final-title">Fund fewer bets.<br />Know why.<br />Prove what returned.</h2></div><div><p>Bring your priorities, workflows and open questions. Build a portfolio your leaders can stand behind.</p><a className="asc-cta" href="/contact?intent=ascent">Discuss Ascent<span aria-hidden="true">&#8599;</span></a></div></div></div></section>
  </main>;
}
