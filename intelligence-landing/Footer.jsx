import footerLogo from './assets/ainativ-footer-on-dark.png';

const columns = [
  ['Explore', [['Ascent', '/ascent'], ['Implementation', '/implementation'], ['4A framework', '/#framework']]],
  ['Learn', [['Blog', '/learn/blog'], ['Case studies', '/learn/case-studies']]],
  ['Company', [['About', '/about'], ['Governance & Trust', '/governance']]],
  ['Connect', [['Contact', '/contact']]],
];

export default function Footer() {
  return <footer className="footer"><div className="footer-inner">
    <a className="footer-brand" href="/#top" aria-label="AI natiV home"><img src={footerLogo} alt="AI natiV" /></a>
    {columns.map(([label, links]) => <nav className="footer-col" key={label} aria-label={label}>
      <h4>{label}</h4>
      <ul>{links.map(([text, href]) => <li key={href}><a href={href}>{text}</a></li>)}</ul>
    </nav>)}
    <ul className="footer-legal">
      <li><a href="/governance#gov-information-title">Information handling</a></li>
      <li><a href="/contact#contact-details">Enquiry details</a></li>
    </ul>
  </div></footer>;
}
