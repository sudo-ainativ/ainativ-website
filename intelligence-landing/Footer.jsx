import footerLogo from './assets/ainativ-footer-logo.png';

export default function Footer() {
  return <footer className="footer"><div className="footer-inner"><a className="footer-brand" href="/#top" aria-label="AInatiV home"><img src={footerLogo} alt="AInatiV" /></a><div className="footer-grid"><div className="footer-col"><h4>Explore</h4><a href="/#product">Ascent</a><a href="/#delivery">Implementation</a><a href="/#framework">4A framework</a></div><div className="footer-col"><h4>Learn</h4><a href="/#cases">Opportunity patterns</a></div><div className="footer-col"><h4>Company</h4><a href="/#about">About</a><a href="/governance">Governance</a></div><div className="footer-col"><h4>Connect</h4><a href="/contact">Contact</a></div></div><div className="footer-base"><div className="footer-legal"><span>AInatiV helps enterprises turn AI opportunities into informed decisions and governed implementation.</span></div></div></div></footer>;
}
