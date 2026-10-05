import { useState } from 'react';
import './learn.css';

const articles = [
  {
    slug: 'start-with-the-decision', category: 'AI decisions', title: 'Start with the decision. Not the technology.',
    summary: 'A useful AI opportunity begins with a specific change to work, and a reason to make it.',
    principle: 'Define the decision before choosing the intervention.',
    sections: [
      ['Name the work that needs to change', 'An ambition to use AI is not yet a problem statement. Begin with a recognisable piece of work: preparing a document review, investigating an invoice exception or locating an approved policy. Identify who does it, what triggers it and what a good decision looks like. This boundary makes an opportunity discussable without committing to a particular product. It also reveals whether the proposed change addresses the actual source of delay, rather than a visible but relatively unimportant task.'],
      ['Keep alternatives in the frame', 'Write down the current process and at least one non-AI alternative. Clearer instructions, a better search interface or a simple validation rule may solve the problem with less operating complexity. Compare these options against the same requirements. AI should earn its place through a useful capability, not through novelty. If the challenge is missing information, a fluent summary does not repair the underlying gap. If nobody owns the process, automation does not create accountability.'],
      ['Separate potential from confidence', 'A large possible benefit and strong supporting evidence are different things. Record both. Estimate eligible workload, current effort and the change you expect, then label each input as observed, inferred or unknown. Include checking, rework and ongoing support in the comparison. Time released is only useful if the organisation can redeploy it; it is not automatically a cash saving. Ask which uncertain assumption would most change the investment decision, and design the next test around that assumption.'],
      ['Make three routes legitimate', 'An opportunity can be pursued, validated or held. Pursue means the available evidence supports scoping a bounded next step, not that production use is approved. Validate means a specific uncertainty deserves a focused test. Hold means the conditions do not currently justify further commitment. Record why, who owns the choice and what would cause reconsideration. Treating every idea as a future implementation makes it difficult to stop weak proposals and diverts attention from stronger ones.'],
      ['Write a decision brief', 'Before a selection meeting, prepare a short brief containing the workflow boundary, proposed intervention, alternatives, evidence gaps and accountable owner. Add the decision being requested and the resources it commits. Invite the people who perform the work to challenge the assumptions, especially around exceptions. End the meeting with an action, an owner and a review condition. A clear decision to gather evidence can be more valuable than an impressive demonstration with no agreed next move.'],
    ],
    evidence: 'This is an authored decision framework, not a report of client experience. Benefit estimates require a representative baseline and an explicit cost model before they can support an investment decision.',
    caseSlug: 'document-review',
  },
  {
    slug: 'build-an-assessment-that-can-be-challenged', category: 'Assessment', title: 'A good assessment shows its working.',
    summary: 'How to build an evidence base that supports a decision, rather than merely a score.',
    principle: 'Make uncertainty visible enough to act on.',
    sections: [
      ['Begin with a comparable baseline', 'Before testing assistance, understand how the existing workflow performs. Measure preparation, review, waiting and rework separately. Define the eligible population and note what is excluded. A baseline built only from simple cases cannot support a claim about the entire workload. Where measurement is incomplete, document the limitation instead of filling the gap with a confident estimate. The purpose is a fair comparison, not an artificially precise starting number that conceals variation in the work.'],
      ['Choose evidence deliberately', 'Build a sample that reflects meaningful differences in the workload: document quality, case complexity, source availability and exception type. Include awkward cases and cases that should be rejected. Agree how sensitive information may be accessed and retained before collecting it. Keep development examples separate from evaluation examples so that tuning does not quietly become the test. A small exploratory sample can reveal failure modes, but it cannot establish reliable performance across every operating condition.'],
      ['Evaluate the whole intervention', 'A correct-looking output is not enough. Ask whether sources support the recommendation, whether important issues were missed and how much correction the reviewer needed. Record the time spent checking as well as generating the answer. Compare cases of similar complexity and document differences in reviewer experience. Include a non-AI comparator where practical. If assistance reduces preparation but increases verification, the total workflow may not improve. Evaluation should be capable of discovering that outcome, not just confirming an optimistic hypothesis.'],
      ['Keep economics open to challenge', 'Show the inputs behind the business case: eligible volume, baseline effort, assisted effort and the value of usable capacity. Include integration, model usage, licences, security, training and ongoing oversight. Use ranges where the evidence is uncertain. Test how the recommendation changes when volume is lower, review takes longer or operating costs increase. Avoid compressing value, confidence and readiness into a single unexplained number. A decision-maker needs to see which trade-off they are accepting and which dependency could invalidate it.'],
      ['Close with a testable next move', 'An assessment should end with a choice and its supporting rationale. For an uncertain opportunity, specify the question a test must answer, the evidence to collect and the person authorised to decide what follows. Agree quality safeguards and stopping conditions before evaluating the result. Record unresolved access or ownership issues as dependencies, not footnotes. The next step may be a bounded prototype, additional baseline work or a decision to hold. None of these is a substitute for a separate production approval.'],
    ],
    evidence: 'This note proposes an evaluation method. It contains no measured performance or client results. Sample design, acceptance thresholds and economic assumptions must be agreed for the particular workflow.',
    caseSlug: 'finance-exceptions',
  },
  {
    slug: 'put-governance-in-the-workflow', category: 'Governance', title: 'Put governance where the work happens.',
    summary: 'Human oversight becomes meaningful when authority, evidence and exception routes are designed together.',
    principle: 'A control must change what the workflow can do.',
    sections: [
      ['Define authority, not just oversight', 'Saying that a human remains in the loop does not explain what that person can see or decide. Specify which actions the system may prepare, which it may execute and which require explicit approval. Give the reviewer enough context, time and authority to reject the recommendation. In a finance workflow, for example, drafting an explanation is different from authorising a payment. Separate these permissions technically and operationally instead of relying on a reminder in the interface.'],
      ['Make evidence inspectable', 'Place source references next to the claims they support. Retain the relevant source version and distinguish retrieved material from generated interpretation. Reviewers should be able to identify an unsupported statement without reconstructing the entire system. Access controls must apply to retrieval and to the resulting answer; a useful response cannot justify disclosing restricted information. When an approved source is unavailable or conflicting, make that uncertainty visible. Do not allow a confident writing style to stand in for evidence.'],
      ['Design the exception route first', 'List the conditions that should stop the assisted path: missing inputs, conflicting records, access failures, unsupported questions and service outages. For each condition, define where the work goes, who receives it and what remains unresolved. Keep a manual route available and test it with realistic scenarios. Escalation is not a successful resolution by itself. The case needs an accountable owner, an understandable reason for referral and a way to record the eventual human decision.'],
      ['Keep a useful decision record', 'Capture the input references, relevant system version, proposed response, reviewer changes and final action. Agree a retention period that fits the information and the organisation\'s obligations. Collect only what is necessary, with access limited to appropriate roles. A log is useful when someone can investigate a failure or understand why a decision was made; collecting everything indefinitely creates different risks. Decide in advance who reviews recurring corrections and who can authorise a change to the assisted workflow.'],
      ['Treat release as a continuing responsibility', 'Before live use, establish acceptance criteria, support ownership, monitoring and a tested fallback. After release, examine changes in source material, workload and user behaviour. A previously adequate evaluation may no longer represent the work. Define when a change needs another test and who can pause the system. Governance should make these decisions easier to take, not bury them in a document. The practical question is whether people can detect a problem, contain it and restore an approved way of working.'],
    ],
    evidence: 'These are general operating principles, not legal advice, a compliance certification or evidence of a deployed system. Applicable obligations and control requirements need review in the organisation\'s own context.',
    caseSlug: 'knowledge-retrieval',
  },
];

const cases = [
  {
    slug: 'document-review', title: 'Document review', industry: 'Professional services', problem: 'Review preparation',
    summary: 'Prepare a source-linked review without transferring the judgement.',
    situation: 'Consider a professional services team reviewing a pack of documents against an agreed checklist. A reviewer must locate relevant passages, compare versions and explain exceptions before signing off. This example explores preparation assistance, not automated legal interpretation or approval.',
    challenge: 'A tidy summary can conceal an omitted clause or a poor scan. Documents may contradict one another, and the most recent upload may not be the authoritative version. The design must make missing evidence apparent instead of encouraging the reviewer to trust a complete-looking answer.',
    approach: 'Bound the initial exercise to one document family and an approved review checklist. Prepare a passage-level evidence map before generating a summary. Keep source documents available alongside each suggested finding and preserve the existing manual review procedure.',
    steps: [
      ['Inputs', 'Approved documents, version identifiers, the review checklist and access permissions. Check completeness and legibility before assistance begins.'],
      ['Assistance', 'Locate relevant passages and draft a checklist response. Attach page references and distinguish quoted evidence from interpretation. Do not infer that an absent passage proves a requirement is satisfied.'],
      ['Human review', 'An experienced reviewer checks the underlying passages, resolves interpretation and records amendments. Only an authorised reviewer can sign off the review.'],
      ['Exception decision', 'Unreadable pages, conflicting versions or unsupported findings return to manual review. The reviewer requests a better source or escalates to a specialist; the affected item stays unresolved.'],
    ],
    evidence: ['Preparation, checking and rework effort on comparable document packs.', 'Missed issues, incorrect references and reviewer corrections, including difficult scans.', 'Version conflicts, incomplete inputs and whether the manual route works as intended.'],
    next: 'Establish the authoritative document source, a representative sample and reviewer-agreed quality criteria. Then decide whether the evidence justifies a controlled prototype.',
    insight: 'start-with-the-decision',
  },
  {
    slug: 'finance-exceptions', title: 'Finance exceptions', industry: 'Finance operations', problem: 'Exception triage',
    summary: 'Assemble the evidence. Keep the financial decision with finance.',
    situation: 'Consider an accounts payable queue containing invoices that do not match the expected purchase or receipt records. A finance reviewer gathers supporting information, investigates the discrepancy and decides what action is permitted. This example focuses on preparing that investigation.',
    challenge: 'Similar-looking mismatches can have different causes. Missing receipts, duplicate invoices and currency differences require different evidence and authority. A plausible explanation is not sufficient grounds to release a payment, change a ledger or close an unresolved exception.',
    approach: 'Select a bounded exception type and document the existing decision rules. Assemble approved records into a review packet, then draft a proposed classification with source references. Keep approval and transaction execution outside the assisted step.',
    steps: [
      ['Inputs', 'An exception reference, invoice, purchase order, receipt records and current finance policy. Confirm permitted access and check that required records are present.'],
      ['Assistance', 'Compare the available records, highlight discrepancies and propose an explanation. Show the evidence for the classification and mark unresolved differences explicitly.'],
      ['Human review', 'An authorised finance reviewer verifies the records, accepts or amends the classification and chooses the permitted next action. AI cannot approve payment or post a ledger change.'],
      ['Exception decision', 'Conflicting records, suspected duplicates or missing authority go to the designated specialist. Service failure returns the packet to manual triage without closing the case.'],
    ],
    evidence: ['Preparation and review effort, queue age and rework by exception type.', 'Incorrect classifications, missed discrepancies and the reasons reviewers override suggestions.', 'Full operating costs, access-control tests and evidence that approval separation is enforced.'],
    next: 'Agree an accountable process owner, eligible exception types and the baseline collection plan. Establish acceptance thresholds and stopping conditions before a test. Use the resulting evidence to decide whether to integrate, revise the scope or stop.',
    insight: 'build-an-assessment-that-can-be-challenged',
  },
  {
    slug: 'knowledge-retrieval', title: 'Knowledge retrieval', industry: 'Internal operations', problem: 'Source discovery',
    summary: 'Find an approved answer, with its source and its boundaries.',
    situation: 'Consider an internal operations team answering questions about policies and procedures spread across several repositories. Staff need the current approved guidance, not a persuasive synthesis of everything the organisation has ever written. This example examines permission-aware retrieval and answer preparation.',
    challenge: 'Old guidance may be easier to find than its replacement. Access differs between users, and a question may cross several policy boundaries. Returning an answer without showing its basis can hide both outdated content and an inappropriate disclosure.',
    approach: 'Start with a small collection with named content owners and explicit review rules. Preserve source permissions during retrieval and answer generation. Prefer a referenced answer from approved material; when the sources cannot support one, provide a clear referral rather than a guess.',
    steps: [
      ['Inputs', 'Approved policy pages, effective versions, content owners and the requesting user\'s access rights. Exclude expired or unowned material from the initial collection.'],
      ['Assistance', 'Retrieve permitted passages and draft an answer with visible citations. Distinguish direct guidance from a summary and identify questions the retrieved material cannot resolve.'],
      ['Human review', 'The requesting employee checks the cited guidance before acting. Ambiguous or consequential interpretations go to the policy owner; the answer does not create new policy.'],
      ['Exception decision', 'Conflicting policies, missing evidence or denied access produce no substantive answer for the affected issue. Refer to the named owner without exposing restricted document titles or snippets.'],
    ],
    evidence: ['Answer support and citation accuracy on representative questions, including unanswerable ones.', 'Permission-boundary tests, outdated-source checks and attempts to redirect the system through source text.', 'Search and verification effort, referral quality and the work required to maintain the collection.'],
    next: 'Establish content ownership and permission enforcement before testing answer quality. Agree how outdated guidance is withdrawn and how referrals are resolved. Decide whether the source collection is ready for a bounded pilot; retrieval quality cannot compensate for ungoverned content.',
    insight: 'put-governance-in-the-workflow',
  },
];

const articleHref = (item) => `/learn/blog/${item.slug}`;
const caseHref = (item) => `/learn/case-studies/${item.slug}`;
const readingTime = (item) => Math.max(1, Math.ceil([item.principle, ...item.sections.flat(), item.evidence].join(' ').trim().split(/\s+/).length / 200));
const exampleNote = 'Explore workflow notes and decision patterns. Each example is a method demonstration, not a client result.';

function LibraryTabs({ current }) {
  return <nav className="lr-tabs" aria-label="Learn library">{[['All', '/learn'], ['Blog', '/learn/blog'], ['Case studies', '/learn/case-studies']].map(([label, href]) => <a key={href} href={href} aria-current={current === href ? 'page' : undefined}>{label}<span aria-hidden="true">{label === 'All' ? '06' : '03'}</span></a>)}</nav>;
}

function Filters({ label, values, value, onChange }) {
  return <div className="lr-filters" role="group" aria-label={label}><span className="lr-label">{label}</span>{values.map((option) => <button key={option} type="button" aria-pressed={value === option} onClick={() => onChange(option)}>{option}</button>)}</div>;
}

function DecisionDiagram() {
  return <figure className="lr-diagram"><figcaption className="lr-label"><span>Decision note / 01</span><span>Follow the evidence</span></figcaption><div className="lr-diagram-source">An AI opportunity</div><div className="lr-diagram-test"><span className="lr-label">Ask first</span><p>What would justify<br />the next move?</p></div><div className="lr-branches"><div><strong>Pursue</strong><span>Scope the change</span></div><div><strong>Validate</strong><span>Test an assumption</span></div><div><strong>Hold</strong><span>Record the reason</span></div></div><p className="lr-diagram-note">Three valid decisions. Not a maturity ladder.</p></figure>;
}

function ArticleRow({ item, index }) {
  return <article className="lr-article-row"><span className="lr-label lr-row-number">0{index + 1}</span><div><p className="lr-label">{item.category} / {readingTime(item)} min read</p><h3><a href={articleHref(item)}>{item.title}</a></h3><p>{item.summary}</p></div><a className="lr-row-arrow" href={articleHref(item)} aria-label={`Read ${item.title}`}><span aria-hidden="true">&#8599;</span></a></article>;
}

function CaseCard({ item, index }) {
  return <article className="lr-case-card"><div className="lr-case-top lr-label"><span>Example workflow</span><span>0{index + 1}</span></div><p className="lr-case-industry">{item.industry}</p><h3><a href={caseHref(item)}>{item.title}</a></h3><p>{item.summary}</p><div className="lr-mini-flow" aria-hidden="true"><span>Inputs</span><span>&#8594;</span><span>Assistance</span><span>&#8594;</span><span>Review</span></div><a className="lr-text-link" href={caseHref(item)}>Explore the dossier <span aria-hidden="true">&#8599;</span></a></article>;
}

function ContactCTA() {
  return <section className="lr-cta"><div><p className="lr-label">From reading to a reasoned next move</p><h2>Bring a question.<br /><em>Start with the work.</em></h2></div><div><p>Put these ideas in the context of your priorities, evidence and constraints.</p><a className="lr-text-link" href="/#contact">Discuss an AI priority <span aria-hidden="true">&#8599;</span></a></div></section>;
}

function Library({ kind }) {
  const [type, setType] = useState('All');
  const [category, setCategory] = useState('All');
  const [industry, setIndustry] = useState('All');
  const [problem, setProblem] = useState('All');
  const hub = kind === 'all';
  const showArticles = kind === 'blog' || (hub && type !== 'Case studies');
  const showCases = kind === 'cases' || (hub && type !== 'Blog');
  const visibleArticles = articles.filter((item) => category === 'All' || item.category === category);
  const visibleCases = cases.filter((item) => (industry === 'All' || item.industry === industry) && (problem === 'All' || item.problem === problem));
  return <main className="learn-page"><div className="lr-wrap">
    <section className="lr-hero"><div><p className="lr-label lr-blue">AInatiV / Learn{hub ? '' : kind === 'blog' ? ' / Blog' : ' / Case studies'}</p><h1>{hub ? <>Ideas, evidence and decisions for <em>applied AI.</em></> : kind === 'blog' ? <>Notes for<br /><em>clearer decisions.</em></> : <>Case studies</>}</h1><p className="lr-lede">{hub ? 'Perspectives to sharpen the question. Workflow examples to make the next step tangible.' : kind === 'blog' ? 'Authored perspectives on choosing, assessing and governing AI in real work.' : exampleNote}</p></div><aside className="lr-index"><p className="lr-label">Inside the library</p><a href="/learn/blog"><span>01 / Editorial notes</span><span>03</span></a><a href="/learn/case-studies"><span>02 / Example workflows</span><span>03</span></a><p>Read the reasoning.<br />Examine the boundaries.</p></aside></section>
    <LibraryTabs current={hub ? '/learn' : kind === 'blog' ? '/learn/blog' : '/learn/case-studies'} />
    {hub && <Filters label="Content type" values={['All', 'Blog', 'Case studies']} value={type} onChange={setType} />}
    {showArticles && <section className="lr-editorial" aria-labelledby="lr-notes-title">
      <div className="lr-section-heading"><div><p className="lr-label lr-blue">01 / Perspectives</p><h2 id="lr-notes-title">{hub ? 'A place to begin.' : 'The editorial notes.'}</h2></div><p>Useful questions before<br />consequential commitments.</p></div>
      {!hub && <Filters label="Category" values={['All', ...new Set(articles.map((item) => item.category))]} value={category} onChange={setCategory} />}
      <p className="lr-result-count lr-label" role="status">{visibleArticles.length} editorial {visibleArticles.length === 1 ? 'note' : 'notes'}</p>
      {visibleArticles.includes(articles[0]) && <article className="lr-feature"><DecisionDiagram /><div className="lr-feature-copy"><p className="lr-label lr-blue">Featured note / AI decisions</p><h3><a href={articleHref(articles[0])}>{articles[0].title}</a></h3><p>{articles[0].summary}</p><p className="lr-byline">AInatiV <span>/</span> {readingTime(articles[0])} min read</p><a className="lr-text-link" href={articleHref(articles[0])}>Read the note <span aria-hidden="true">&#8599;</span></a></div></article>}
      <div className="lr-article-list">{visibleArticles.filter((item) => item !== articles[0]).map((item) => <ArticleRow key={item.slug} item={item} index={articles.indexOf(item)} />)}</div>
    </section>}
    {showCases && <section className="lr-cases" aria-labelledby="lr-cases-title"><div className="lr-section-heading"><div><p className="lr-label lr-blue">02 / In the workflow</p><h2 id="lr-cases-title">{hub ? 'Make the method tangible.' : 'Explore the workflows.'}</h2></div>{hub && <p>{exampleNote}</p>}</div><Filters label="Industry" values={['All', ...new Set(cases.map((item) => item.industry))]} value={industry} onChange={setIndustry} /><Filters label="Problem" values={['All', ...new Set(cases.map((item) => item.problem))]} value={problem} onChange={setProblem} /><p className="lr-result-count lr-label" role="status">{visibleCases.length} example {visibleCases.length === 1 ? 'workflow' : 'workflows'}</p><div className="lr-case-grid">{visibleCases.map((item) => <CaseCard key={item.slug} item={item} index={cases.indexOf(item)} />)}</div>{visibleCases.length === 0 && <div className="lr-empty"><h3>No examples match this combination.</h3><p>Try a different industry or problem, or explore all three workflows.</p><button type="button" className="lr-text-link" onClick={() => { setIndustry('All'); setProblem('All'); }}>Reset workflow filters <span aria-hidden="true">&#8594;</span></button></div>}</section>}
    <ContactCTA />
  </div></main>;
}

function CaseStudyPage({ item }) {
  const priorities = ['Can the sources support the work?', 'Where must a person decide?', 'What would justify the next step?'];
  const disclosure = 'This is an illustrative workflow, not a client engagement. No achieved outcome is represented.';
  const minutes = Math.max(1, Math.ceil([item.title, item.summary, disclosure, ...priorities, item.situation, item.challenge, item.approach, ...item.steps.flat(), ...item.evidence, item.next].join(' ').trim().split(/\s+/).length / 200));
  const insight = articles.find((entry) => entry.slug === item.insight);
  return <main className="learn-page"><div className="lr-case-story">
    <article>
      <header className="lr-story-hero">
        <div className="lr-wrap">
          <nav className="lr-breadcrumb" aria-label="Breadcrumb"><a href="/learn">Learn</a><span aria-hidden="true">/</span><a href="/learn/case-studies">Case studies</a><span aria-hidden="true">/</span><span aria-current="page">{item.title}</span></nav>
          <div className="lr-story-intro"><div><p className="lr-label">Example workflow / {item.industry}</p><h1>{item.title}</h1><p className="lr-story-summary">{item.summary}</p><p className="lr-byline">AInatiV <span>/</span> {minutes} min read</p></div><aside><p className="lr-label">Disclosure</p><p>{disclosure}</p></aside></div>
        </div>
      </header>
      <nav className="lr-story-nav" aria-label="Workflow sections"><div className="lr-wrap">{[['challenge', 'The challenge'], ['approach', 'The approach'], ['evidence', 'Evidence to collect'], ['more', 'More workflows']].map(([id, label]) => <a key={id} href={`#case-${id}`}>{label}<span aria-hidden="true">&#8595;</span></a>)}</div></nav>
      <div className="lr-wrap">
        <figure className="lr-story-map" aria-labelledby="case-map-caption">
          <figcaption id="case-map-caption"><span className="lr-label">Workflow anatomy / {item.problem}</span><span>Assistance prepares.<br /><em>An authorised person decides.</em></span></figcaption>
          <ol>{item.steps.slice(0, 2).map(([title, text], index) => <li key={title}><span className="lr-label">0{index + 1} / {title}</span><p>{text}</p><span className="lr-map-arrow" aria-hidden="true">&#8594;</span></li>)}<li className="lr-map-review"><span className="lr-label">03 / Decision boundary</span><p>Human review</p><a href="#case-review">Review authority &amp; exceptions <span aria-hidden="true">&#8599;</span></a></li></ol>
        </figure>
        <section className="lr-story-priorities" aria-labelledby="case-priorities"><h2 id="case-priorities" className="lr-label">Key assessment questions</h2><ol>{priorities.map((question, index) => <li key={question}><span className="lr-label">0{index + 1}</span><p>{question}</p></li>)}</ol></section>
        <section className="lr-story-section" id="case-challenge"><div><p className="lr-label lr-blue">01 / The challenge</p><h2>Understand the work.<br /><em>Expose the risk.</em></h2></div><div className="lr-story-prose"><p>{item.situation}</p><p>{item.challenge}</p></div></section>
        <section className="lr-story-section" id="case-approach"><div><p className="lr-label lr-blue">02 / The approach</p><h2>Bound the assistance.<br /><em>Keep the judgement.</em></h2></div><div className="lr-story-prose"><p>{item.approach}</p></div></section>
        <figure className="lr-story-review" id="case-review" aria-labelledby="case-review-caption"><figcaption id="case-review-caption"><p className="lr-label">The human decision / Proposed operating design</p><h2>Review is not optional.</h2></figcaption><div className="lr-review-paths">{item.steps.slice(2).map(([title, text], index) => <div key={title}><p className="lr-label">{index === 0 ? 'Check the evidence / Decide or amend' : 'If unresolved / Leave the assisted path'}</p><h3>{title}</h3><p>{text}</p></div>)}</div></figure>
        <section className="lr-story-section lr-story-evidence" id="case-evidence"><div><p className="lr-label lr-blue">03 / Evidence to collect</p><h2>A decision needs evidence.<br /><em>Not an assumed payoff.</em></h2></div><div className="lr-story-prose"><ol className="lr-story-evidence-list">{item.evidence.map((text, index) => <li key={text}><span className="lr-label">0{index + 1}</span><p>{text}</p></li>)}</ol><div className="lr-story-next"><p className="lr-label">The next decision</p><h3>What to establish next.</h3><p>{item.next}</p></div></div></section>
      </div>
    <div className="lr-wrap lr-story-end"><section id="case-more" className="lr-story-more" aria-labelledby="case-more-title"><div className="lr-section-heading"><div><p className="lr-label lr-blue">04 / More workflows</p><h2 id="case-more-title">A different workflow.<br /><em>The same discipline.</em></h2></div><a className="lr-text-link" href="/learn/case-studies">All example workflows <span aria-hidden="true">&#8599;</span></a></div><div className="lr-case-grid">{cases.filter((entry) => entry !== item).map((entry) => <CaseCard key={entry.slug} item={entry} index={cases.indexOf(entry)} />)}</div></section><section className="lr-story-insight" aria-labelledby="case-insight-title"><h2 id="case-insight-title" className="lr-label">A relevant perspective</h2><ArticleRow item={insight} index={articles.indexOf(insight)} /></section><ContactCTA /></div>
    </article>
  </div></main>;
}

function ReadingPage({ item }) {
  const sections = item.sections.map(([title]) => title);
  const related = articles.filter((article) => article !== item);
  return <main className="learn-page"><div className="lr-wrap">
    <div className="lr-breadcrumb"><a href="/learn">Learn</a><span aria-hidden="true">/</span><a href="/learn/blog">Blog</a><span aria-hidden="true">/</span><span>{item.category}</span></div>
    <article><header className="lr-reading-header"><p className="lr-label lr-blue">{`Editorial note / ${item.category}`}</p><h1>{item.title}</h1><p className="lr-lede">{item.summary}</p><p className="lr-byline">By AInatiV <span>/</span> {readingTime(item)} min read</p></header>
      <div className="lr-reading-layout"><aside className="lr-contents"><p className="lr-label">In this note</p><ol>{sections.map((title, index) => <li key={title}><a href={`#learn-section-${index + 1}`}><span>0{index + 1}</span>{title}</a></li>)}</ol></aside>
        <div className="lr-reading-body"><blockquote className="lr-principle"><p className="lr-label">The central principle</p><p>{item.principle}</p></blockquote>{item.sections.map(([title, text], index) => <section id={`learn-section-${index + 1}`} key={title}><h2>{title}</h2><p>{text}</p></section>)}<aside className="lr-evidence-note"><p className="lr-label">Evidence note</p><p>{item.evidence}</p></aside><a className="lr-companion" href={`/learn/case-studies/${item.caseSlug}`}><span className="lr-label">Put the principle in context / Example workflow</span><span>{cases.find((entry) => entry.slug === item.caseSlug).title}<span aria-hidden="true">&#8599;</span></span></a>
        </div>
      </div>
    </article>
    <section className="lr-related" aria-labelledby="lr-related-title"><div className="lr-section-heading"><div><p className="lr-label">Continue the thinking</p><h2 id="lr-related-title">Related insights.</h2></div><a className="lr-text-link" href="/learn/blog">All editorial notes <span aria-hidden="true">&#8599;</span></a></div>{related.map((entry) => <ArticleRow key={entry.slug} item={entry} index={articles.indexOf(entry)} />)}</section><ContactCTA />
  </div></main>;
}

export default function Learn({ pathname = window.location.pathname }) {
  const path = pathname.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
  if (path === '/learn') return <Library key={path} kind="all" />;
  if (path === '/learn/blog') return <Library key={path} kind="blog" />;
  if (path === '/learn/case-studies') return <Library key={path} kind="cases" />;
  const article = articles.find((item) => articleHref(item) === path);
  if (article) return <ReadingPage key={path} item={article} />;
  const dossier = cases.find((item) => caseHref(item) === path);
  if (dossier) return <CaseStudyPage key={path} item={dossier} />;
  return <main className="learn-page"><div className="lr-wrap lr-not-found"><p className="lr-label lr-blue">Learn / Not found</p><h1>This page is not<br />in the library.</h1><p>Explore the editorial notes and example workflows instead.</p><a className="lr-text-link" href="/learn">Return to Learn <span aria-hidden="true">&#8599;</span></a></div></main>;
}
