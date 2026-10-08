import { useState } from 'react';
import './learn-overview.css';

import content from './learn-content.json';
const { articles, cases } = content;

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
  return <main className="learn-overview"><div className="lr-wrap">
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

export default function LearnOverview() {
  return <Library kind="all" />;
}
