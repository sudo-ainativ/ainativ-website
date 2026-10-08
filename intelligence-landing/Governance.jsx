import { useEffect, useRef } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import './governance.css';
import Testimonials from '@/components/ui/testimonials-13';

const seals = [
  ['SOC 2', null, 'Security and availability', 'SERVICE ORGANISATION CONTROLS · TYPE II · ', 'var(--gov-blue)', 'Examination in progress'],
  ['GDPR', null, 'Data protection', 'GENERAL DATA PROTECTION REGULATION · EU · ', 'var(--gov-blue)', 'Compliance readiness underway'],
  ['ISO', '27001', 'Information security', 'INFORMATION SECURITY MANAGEMENT · ', 'var(--gov-green)', 'Certification in progress'],
  ['ISO', '42001', 'AI management systems', 'ARTIFICIAL INTELLIGENCE MANAGEMENT · ', 'var(--gov-green)', 'Certification in progress'],
  ['DPDP', '2023', 'India data protection', 'DIGITAL PERSONAL DATA PROTECTION · INDIA · ', 'var(--gov-blue)', 'Compliance readiness underway'],
  ['NIST', 'AI RMF', 'AI risk management', 'AI RISK MANAGEMENT FRAMEWORK · ', 'var(--gov-blue)', 'Framework alignment underway'],
  ['ISO', '27701', 'Privacy information', 'PRIVACY INFORMATION MANAGEMENT · ', 'var(--gov-green)', 'Certification in progress'],
  ['EU', 'AI ACT', 'AI regulation', 'ARTIFICIAL INTELLIGENCE ACT · EUROPEAN UNION · ', 'var(--gov-green)', 'Compliance readiness underway'],
];

function Seal({ index, code, sub, ring }) {
  const id = `gov-seal-ring-${index}`;
  return <svg className="gov-seal-svg" viewBox="0 0 120 120" aria-hidden="true">
    <defs><path id={id} d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0" /></defs>
    <circle cx="60" cy="60" r="57" className="gov-seal-outer" />
    <circle cx="60" cy="60" r="35" className="gov-seal-inner" />
    <text className="gov-seal-ring"><textPath href={`#${id}`} textLength="272">{ring}</textPath></text>
    <text className="gov-seal-code" x="60" y={sub ? 58 : 66} textAnchor="middle">{code}</text>
    {sub && <text className="gov-seal-sub" x="60" y="73" textAnchor="middle">{sub}</text>}
  </svg>;
}

function SealGroup({ copy }) {
  return <div className="gov-marquee-group" role={copy ? undefined : 'list'} aria-hidden={copy || undefined} inert={copy || undefined}>
    {seals.map(([code, sub, label, ring, color, detail], index) => {
      const name = sub ? `${code} ${sub}` : code;
      return <div className="gov-seal" key={name} role={copy ? undefined : 'listitem'} tabIndex={copy ? undefined : 0} style={{ '--seal-hue': color }}>
        <Seal index={copy ? index + seals.length : index} code={code} sub={sub} ring={ring} />
        <span className="gov-seal-name">{name}</span>
        <span className="gov-seal-label">{label}</span>
        <span className="gov-seal-status">In progress</span>
        <span className="gov-seal-detail">{detail}</span>
      </div>;
    })}
  </div>;
}

const questions = [
  ['What information would the engagement need?', 'Which inputs are necessary for the agreed scope? Could an initial discussion use non-sensitive descriptions or representative examples instead?'],
  ['How would information be transferred and stored?', 'What transfer methods, storage locations and contractual requirements would need to be agreed before material is shared?'],
  ['Who would need access, and for what purpose?', 'Which roles, third parties or services would need to be considered? What access restrictions and approvals would your organisation require?'],
  ['What retention and deletion requirements would apply?', 'What retention periods, return or deletion expectations and supporting evidence would your organisation require at the end of the engagement?'],
];

export default function Governance() {
  const mainRef = useRef(null);

  useEffect(() => {
    const main = mainRef.current;
    const items = [...main.querySelectorAll('.gov-reveal')];
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    main.classList.add('gov-motion');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('gov-in'); observer.unobserve(entry.target); }
    }), { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => observer.observe(el));
    return () => { observer.disconnect(); main.classList.remove('gov-motion'); };
  }, []);

  useEffect(() => {
    const target = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (!target) return undefined;
    const go = () => target.scrollIntoView({ behavior: 'instant' });
    go();
    if (document.readyState === 'complete') return undefined;
    window.addEventListener('load', go, { once: true });
    return () => window.removeEventListener('load', go);
  }, []);

  return <main className="governance-page" id="governance-top" ref={mainRef}>
    <section className="gov-wrap gov-hero" aria-labelledby="gov-title">
      <h1 id="gov-title">Make AI reviewable and owned.</h1>
    </section>

    <section className="gov-band" aria-labelledby="gov-approach-title"><article className="gov-wrap gov-section gov-prose gov-reveal">
      <h2 id="gov-approach-title">Our approach to governance and security</h2>
      <p>Clients trust us with sensitive information about how their organisation works, and we treat it as a custodian would. Before an engagement begins, we agree what we need, how it is transferred and stored, who can access it and how long it is kept. If your team needs something specific, such as a supplier security review, we start from what it needs to establish.</p>
      <h3>Standards we work to</h3>
      <p>We work to recognised standards and regulations, including SOC 2, ISO 27001, ISO 42001, GDPR and the EU AI Act. Our certifications are in progress.</p>
      <h3>People stay in the decision</h3>
      <p>Every recommendation carries its evidence, its permitted use and a named person who can act on it. People review and decide, and the work supports that judgement rather than replacing it.</p>
      <p>If you have a security, privacy or procurement question, raise it through our <a href="/contact?intent=procurement">contact page</a> and it will be passed to the right person.</p>
    </article></section>

    <section className="gov-compliance" aria-labelledby="gov-compliance-title"><div className="gov-wrap gov-section">
      <div className="gov-head-center gov-reveal"><h2 id="gov-compliance-title">Compliance and standards</h2></div>
      <div className="gov-marquee gov-reveal" aria-label="Compliance standards, certifications in progress">
        <div className="gov-marquee-track"><SealGroup /><SealGroup copy /></div>
      </div>
    </div></section>

    <section className="gov-band" aria-labelledby="gov-information-title"><div className="gov-wrap gov-section gov-split">
      <div className="gov-reveal">
        <h2 id="gov-information-title">How AInatiV handles client information</h2>
        <p>Discuss information-handling requirements before sharing sensitive material. For a supplier or security review, tell us what it needs to establish.</p>
        <a className="gov-link" href="/contact?intent=procurement">Ask a procurement question <ArrowUpRight aria-hidden="true" size={18} /></a>
      </div>
      <div className="gov-questions gov-reveal">{questions.map(([question, copy]) => <details key={question}><summary><span>{question}</span><Plus aria-hidden="true" size={20} strokeWidth={1.75} /></summary><p>{copy}</p></details>)}</div>
    </div></section>

    <section className="gov-wrap gov-section gov-testimonials" aria-labelledby="gov-testimonials-title">
      <div className="gov-head gov-reveal"><h2 id="gov-testimonials-title">What clients say</h2><p>How teams describe working with AInatiV on ownership, evidence and decisions.</p></div>
      <Testimonials className="gov-reveal" />
    </section>
  </main>;
}
