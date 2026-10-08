import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Database, GitBranch, Layers } from 'lucide-react';
import FeaturesBlock from '@/components/ui/features-4';
import './ascent.css';

const decisions = [
  { name: 'FUND', tone: 'fund', title: 'Ready to build.', description: 'The value is clear enough, the evidence is strong enough and the conditions to ship are in place. Data can be used, someone owns the outcome, success can be measured and the cost of ownership is understood.', next: 'AI NatiV co-builds with your engineers and operators. The baseline, readiness conditions and success measures travel with the build.', example: 'Invoice exception handling', evidence: 'Finance records confirm repeat patterns, resolution outcomes and a reliable baseline. The AP lead owns the result.', action: 'Draft routine resolutions. Route judgement cases to a specialist. Measure handling time and rework.', icon: Check },
  { name: 'PROVE', tone: 'prove', title: 'Promising, with a gap to close.', description: 'The opportunity looks real, but something material is not yet known. Volume may be an estimate, data quality may be unchecked, or the measure of success may still need agreement.', next: 'Name the gap and run the smallest measured step to close it: a sample, a bounded pilot or confirmation from a system owner. Then make the call again.', example: 'Service-desk ticket triage', evidence: 'Reassignment is common, but inconsistent categories leave routing accuracy unproven.', action: 'Label a sample with the service-desk lead, test the correct destination, then reassess for FUND.', icon: GitBranch },
  { name: 'Non-fund', tone: 'hold', title: 'Wait or decline, with a reason.', description: 'The case does not support investment this cycle. Value may not justify ownership costs, data permission may be unresolved, or there may be no accountable owner or way to measure success.', next: 'Record the reason, name the owner of the blocker and state what would change the answer. Protect the budget without losing the learning.', example: 'Customer-facing assistant', evidence: 'Contact volume is visible, but there is no record of which answers actually resolved an issue.', action: 'Start capturing resolution outcomes. Revisit when there is a real way to prove whether the assistant helps.', icon: Layers },
];

const systems = [
  ['CRM & customer', 'Salesforce, Dynamics 365, HubSpot, Zendesk'],
  ['ERP & finance', 'SAP S/4HANA, Oracle Fusion, NetSuite'],
  ['HR & workforce', 'Workday, SuccessFactors, ADP'],
  ['Service & IT', 'ServiceNow, Jira Service Management'],
  ['Collaboration', 'Microsoft 365, Teams, Slack, Confluence'],
  ['Data & analytics', 'Snowflake, Databricks, Power BI'],
];

function LinkArrow({ href, children, primary = false }) {
  return <a className={primary ? 'ap-button' : 'ap-link'} href={href}>{children}<ArrowUpRight size={18} aria-hidden="true" /></a>;
}

export default function Ascent() {
  const [decision, setDecision] = useState(0);
  const current = decisions[decision];

  return <main className="ascent-page" id="ascent-top">
    <section className="ap-hero ap-wrap" aria-labelledby="ap-title">
      <div className="ap-hero-heading"><div><p className="ap-eyebrow"><span /> Ascent / AI use-case intelligence</p><h1 id="ap-title">AI worth building.<br /><em>Evidence you can trust.</em></h1></div><div className="ap-hero-aside"><p>We identify the right AI opportunities, help implement what you fund and show you what changed, measured against the original business case.</p><LinkArrow href="/contact?intent=ascent">Explore Ascent with us</LinkArrow></div></div>
      <figure className="ap-workflow"><figcaption><span className="ap-eyebrow">The Ascent workflow</span><span>Evidence in. Decisions out. Proof after the build.</span></figcaption>
        <iframe className="ap-hub-workflow" src="/ascent-workflow/hub.html" title="Ascent workflow: connected enterprise tools, ranked FUND and PROVE decisions, and VERTEX comparison" aria-describedby="ap-workflow-description" />
        <div className="ap-workflow-summary" id="ap-workflow-description"><p>CRM, ERP, HR and collaboration tools feed Ascent. Opportunities are ranked as FUND, PROVE or Non-fund. VERTEX compares the original workflow with the proposed change.</p><a className="ap-link" href="/ascent-workflow/hub.html" target="_blank" rel="noopener noreferrer">View full workflow <ArrowUpRight size={16} aria-hidden="true" /></a></div>
      </figure>
      <div className="ap-hero-bottom"><a href="#ascent-discover">See how Ascent works <ArrowDown size={17} aria-hidden="true" /></a><span>Discover &nbsp; / &nbsp; Decide &nbsp; / &nbsp; Deliver & prove</span></div>
    </section>

    <section className="ap-discover ap-section" id="ascent-discover" aria-labelledby="ap-discover-title"><div className="ap-wrap">
      <div className="ap-section-heading"><div><p className="ap-eyebrow">01 / Discover</p><h2 id="ap-discover-title">It starts with the work.<br /><em>Not the technology.</em></h2></div><p>Context and evidence, brought together. Ascent connects leadership intent, the people who do the work and the systems you already run into an understanding of your organisation.</p></div>
      <div className="ap-discover-layout"><div className="ap-evidence-map"><div className="ap-panel-label"><Database size={16} /><span>Your enterprise / connected as evidence</span></div><div className="ap-systems">{systems.map(([title, text]) => <div key={title}><span className="ap-system-dot" /><h3>{title}</h3><p>{text}</p></div>)}</div><div className="ap-evidence-join" aria-hidden="true"><span /><ArrowDown size={19} /><span /></div><div className="ap-evidence-record"><span className="ap-eyebrow">One evidence record</span><h3>How work really runs.</h3><div><span>Volume</span><span>Cycle time</span><span>Handoffs</span><span>Exceptions</span><span>Baselines</span></div></div><p className="ap-caption">Read-only evidence. Connections are agreed for each engagement. Your systems remain under your ownership and control.</p></div>
        <div className="ap-discover-copy"><ol>{[
          ['Set the context', 'Agree the goals for the cycle, the workflows in scope and the people accountable for them. Cost, speed, quality, risk or capacity: your priorities set the frame.'],
          ['Connect the operating reality', 'Role-aware interviews capture the work. CRM, ERP, HR and other systems corroborate volume, cycle time and exceptions. Policies, procedures and sample records fill the gaps.'],
          ['Make the evidence traceable', 'Where people, documents and systems agree, evidence is strong. Where they disagree, the gap stays visible. Candidates emerge from real steps and handoffs, not a generic use-case library.'],
        ].map(([title, text], i) => <li key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol><div className="ap-takeaway"><span className="ap-eyebrow">What comes out</span><p>A measured starting point. Traceable opportunities. An organisation Ascent understands before it recommends.</p></div></div>
      </div>
    </div></section>

    <section className="ap-decide ap-section" id="ascent-decide" aria-labelledby="ap-decide-title"><div className="ap-wrap">
      <div className="ap-section-heading"><div><p className="ap-eyebrow">02 / Decide</p><h2 id="ap-decide-title">Fewer bets.<br /><em>Stronger reasons.</em></h2></div><p>Opportunities become a ranked, owned portfolio. Each call carries evidence strength, readiness and cost-of-ownership context, so Finance, Risk and Operations can challenge the same story.</p></div>
      <div className="ap-decision-select" role="group" aria-label="Explore investment decisions">{decisions.map((item, i) => <button key={item.name} type="button" className={`ap-decision-button ap-${item.tone}${decision === i ? ' is-selected' : ''}`} aria-pressed={decision === i} aria-controls="ap-decision-detail" onClick={() => setDecision(i)}><item.icon size={19} aria-hidden="true" /><span>{item.name}</span><small>{['Ready to build', 'Close the evidence gap', 'Wait or decline'][i]}</small><ArrowDown size={17} aria-hidden="true" /></button>)}</div>
      <div className={`ap-decision-detail ap-selected-${current.tone}`} id="ap-decision-detail" aria-live="polite"><div><span className="ap-eyebrow">The investment call</span><h3>{current.title}</h3><p>{current.description}</p><div className="ap-next-action"><span className="ap-eyebrow">What happens next</span><p>{current.next}</p></div></div><article className="ap-decision-record"><div className="ap-panel-label"><span>Illustrative decision record</span><span className={`ap-badge ap-${current.tone}`}>{current.name}</span></div><h4>{current.example}</h4><dl><div><dt>Evidence behind the call</dt><dd>{current.evidence}</dd></div><div><dt>Next action</dt><dd>{current.action}</dd></div></dl></article></div>
      <p className="ap-decide-footnote">These are decisions, not maturity levels. PROVE is reassessed on new evidence, not automatically promoted to FUND. Production controls still apply.</p>
    </div></section>

    <section className="ap-vertex ap-section" id="ascent-vertex" aria-labelledby="ap-vertex-title"><div className="ap-wrap">
      <div className="ap-section-heading"><div><p className="ap-eyebrow">03 / VERTEX</p><h2 id="ap-vertex-title">The before. The after.<br /><em>The full cost of change.</em></h2></div><p>VERTEX brings readiness and total cost of ownership into every call. When funded work ships, the baseline stays attached, so leadership can compare the original workflow with what actually changed.</p></div>
      <div className="ap-comparison"><div className="ap-panel-label"><span>Invoice exceptions / illustrative workflow comparison</span><span>No achieved results represented</span></div><div className="ap-comparison-paths"><article><span className="ap-eyebrow">Before / original workflow</span><h3>Every exception needs attention.</h3><ol><li>Invoice fails matching</li><li>Specialist investigates</li><li>Resolution written manually</li><li>Outcome recorded</li></ol></article><article><span className="ap-eyebrow">After / proposed AI-assisted workflow</span><h3>Routine work assisted. Judgement retained.</h3><ol><li>Invoice fails matching</li><li>AI drafts routine resolution</li><li>Specialist reviews or handles exceptions</li><li>Outcome recorded and compared</li></ol></article></div>
        <div className="ap-comparison-metrics"><span>Compare against the baseline</span><strong>Handling time</strong><strong>Rework</strong><strong>Quality & adoption</strong><strong>Operating cost</strong></div>
      </div>
      <div className="ap-vertex-bottom"><div><span className="ap-eyebrow">Can this actually ship?</span><h3>Readiness is only as strong<br />as its weakest condition.</h3><ul className="ap-readiness">{['Data exists and is accessible', 'Enough volume and history', 'Accurate and complete records', 'A usable data format', 'Permission for this purpose', 'A measurable outcome'].map(text => <li key={text}><Check size={16} aria-hidden="true" />{text}</li>)}</ul><p className="ap-caption">Legal or measurement blockers are named and owned, never buried in an average.</p></div><div className="ap-cost-sheet"><div className="ap-panel-label"><span>Ownership, not just launch</span><span>1-year / 3-year</span></div><dl><div><dt>Original workflow</dt><dd>People time, handling effort, exceptions and rework.</dd></div><div><dt>Implementation</dt><dd>Build, data preparation, integration and security work.</dd></div><div><dt>Ongoing operation</dt><dd>Cloud, monitoring, human review, model and prompt upkeep.</dd></div></dl><p><b>Measured</b><b>Sample</b><b>Estimated</b></p><span className="ap-caption">Every cost line carries its evidence strength. Unknown figures stay open.</span></div></div>
      <div className="ap-vertex-close"><p><strong>The case travels with the build.</strong> AI NatiV helps implement FUND priorities with your teams. Review actual results, then improve, expand, pause or retire.</p><LinkArrow href="/implementation">Explore implementation</LinkArrow></div>
    </div></section>

    <FeaturesBlock />

    <section className="ap-cta ap-section" id="ascent-contact" aria-labelledby="ap-cta-title"><div className="ap-wrap"><p className="ap-eyebrow">05 / Start with Ascent</p><div className="ap-cta-layout"><h2 id="ap-cta-title">Which AI. Where.<br /><em>And was it worth it?</em></h2><div><p>Bring your priorities, workflows and open questions. We build a portfolio your leaders can read, challenge and stand behind together.</p><LinkArrow href="/contact?intent=ascent" primary>Discuss Ascent</LinkArrow><span className="ap-cta-note">We discover the opportunities and demonstrate the results.</span></div></div></div></section>
  </main>;
}
