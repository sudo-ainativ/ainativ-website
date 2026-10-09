import footerLogo from './assets/ainativ-footer-dark-transparent.png';
import openaiPartnerBadge from './assets/openai-select-partner.png';

const columns = [
  ['Explore', [['Ascent', '/ascent'], ['Implementation', '/implementation'], ['4A framework', '/#framework']]],
  ['Learn', [['Blog', '/learn/blog'], ['Case studies', '/learn/case-studies']]],
  ['Company', [['Governance & Trust', '/governance']]],
  ['Connect', [['Discuss a priority', '/contact'], ['Discuss governance', '/contact?intent=governance'], ['Procurement questions', '/contact?intent=procurement']]],
];

export default function Footer({ rising = false }) {
  const words = (text) => rising ? text.split(' ').map((word, index) => <span className="footer-word-mask" key={index}><span className="footer-word" style={{ '--word': index }}>{word}</span>{' '}</span>) : text;
  return <footer className={`footer${rising ? ' footer-rising' : ''}`}><div className="footer-inner">
    <a className="footer-brand" href="/#top" aria-label="AI natiV home"><img src={footerLogo} alt="AI natiV" /></a>
    {columns.map(([label, links]) => <nav className="footer-col" key={label} aria-label={label}>
      <h4>{words(label)}</h4>
      <ul>{links.map(([text, href]) => <li key={href}><a href={href}>{words(text)}</a></li>)}</ul>
    </nav>)}
    <img className="footer-partner" src={openaiPartnerBadge} alt="OpenAI Select Partner" width="150" height="71" />
    <ul className="footer-legal">
      <li><a href="/governance#gov-information-title">Information handling</a></li>
      <li><a href="/contact#contact-details">Enquiry details</a></li>
    </ul>
  </div></footer>;
}
