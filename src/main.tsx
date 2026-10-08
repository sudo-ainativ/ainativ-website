import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import './hero.css';

const colors = [
  { name: 'Midnight navy', hex: '#07111F', role: 'Primary dark ground', group: 'Foundation' },
  { name: 'Deep blue', hex: '#0A182C', role: 'Dark gradient endpoint', group: 'Foundation' },
  { name: 'Ink', hex: '#182233', role: 'Primary text', group: 'Foundation' },
  { name: 'Muted slate', hex: '#5B6878', role: 'Secondary text', group: 'Foundation' },
  { name: 'Paper', hex: '#F2F6FA', role: 'Light page ground', group: 'Foundation' },
  { name: 'White', hex: '#FFFFFF', role: 'Cards and reversed type', group: 'Foundation' },
  { name: 'Electric blue', hex: '#1257FF', role: 'Primary accent', group: 'Accents' },
  { name: 'Blue highlight', hex: '#7BA0FF', role: 'Highlight on dark', group: 'Accents' },
  { name: 'Forest green', hex: '#075B4C', role: 'Secondary accent', group: 'Accents' },
  { name: 'Pale blue', hex: '#E7EEF8', role: 'Soft blue surface', group: 'Accents' },
  { name: 'Gold', hex: '#C39542', role: 'Warm accent', group: 'Accents' },
  { name: 'Rust', hex: '#A85A4A', role: 'Warm contrast accent', group: 'Accents' },
  { name: 'Border', hex: '#D6DFE8', role: 'Rules and borders', group: 'Accents' },
];

const gradients = [
  { name: '01 / Cover light', kind: 'Exact deck gradient', css: 'radial-gradient(ellipse 80% 70% at 88% 78%, rgba(18,87,255,.28), transparent 60%), linear-gradient(180deg, #07111F 0%, #0A182C 100%)', colors: ['#07111F', '#0A182C', '#1257FF'], detail: 'Page 01 · radial blue over navy', className: 'gradient-composite', tag: 'IN DECK' },
  { name: '02 / Blue → green', kind: 'Palette blend', css: 'linear-gradient(120deg, #1257FF 0%, #075B4C 100%)', colors: ['#1257FF', '#075B4C'], detail: 'Electric blue into forest green', className: 'gradient-blue-green', tag: 'PALETTE STUDY' },
  { name: '03 / Blue spectrum', kind: 'Palette blend', css: 'linear-gradient(115deg, #07111F 0%, #1257FF 54%, #7BA0FF 100%)', colors: ['#07111F', '#1257FF', '#7BA0FF'], detail: 'Navy through electric blue', className: 'gradient-blue-spectrum', tag: 'PALETTE STUDY' },
  { name: '04 / Green → gold', kind: 'Palette blend', css: 'linear-gradient(120deg, #075B4C 0%, #9FE8D4 56%, #C39542 100%)', colors: ['#075B4C', '#9FE8D4', '#C39542'], detail: 'Forest green, mint, warm gold', className: 'gradient-green-gold', tag: 'PALETTE STUDY' },
  { name: '05 / Ink + blue glow', kind: 'Palette blend', css: 'radial-gradient(ellipse at 78% 24%, rgba(18,87,255,.9), transparent 48%), linear-gradient(145deg, #07111F 0%, #182233 100%)', colors: ['#07111F', '#182233', '#1257FF'], detail: 'Radial cobalt over ink', className: 'gradient-ink-glow', tag: 'PALETTE STUDY' },
  { name: '06 / Blue → rust', kind: 'Palette blend', css: 'linear-gradient(125deg, #1257FF 0%, #A85A4A 100%)', colors: ['#1257FF', '#A85A4A'], detail: 'Cobalt against warm rust', className: 'gradient-blue-rust', tag: 'PALETTE STUDY' },
  { name: '07 / Green atmosphere', kind: 'Palette blend', css: 'radial-gradient(ellipse at 24% 90%, rgba(21,181,143,.92), transparent 53%), linear-gradient(150deg, #07111F 0%, #075B4C 100%)', colors: ['#07111F', '#075B4C', '#9FE8D4'], detail: 'Mint glow in a forest field', className: 'gradient-green-glow', tag: 'PALETTE STUDY' },
  { name: '08 / Blue + gold', kind: 'Palette blend', css: 'linear-gradient(118deg, #07111F 0%, #1257FF 58%, #C39542 100%)', colors: ['#07111F', '#1257FF', '#C39542'], detail: 'Navy, vivid blue, gold finish', className: 'gradient-blue-gold', tag: 'PALETTE STUDY' },
];

const surfaces = [
  { name: 'White', hex: '#FFFFFF', className: 'surface-white', note: 'Default spread background' },
  { name: 'Midnight navy', hex: '#07111F', className: 'surface-navy', note: 'Dark chapter background' },
  { name: 'Paper', hex: '#F2F6FA', className: 'surface-paper', note: 'Light chapter background' },
  { name: 'Electric blue', hex: '#1257FF', className: 'surface-blue', note: 'Blue chapter background' },
  { name: 'Forest green', hex: '#075B4C', className: 'surface-green', note: 'Green chapter background' },
];

function App() {
  const [copied, setCopied] = useState('');
  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      window.setTimeout(() => setCopied(''), 1400);
    } catch { setCopied(''); }
  }

  return <main className="palette-page">
    <header className="palette-nav"><a className="wordmark" href="#top"><span className="wordmark-icon">A</span> AI NatiV <span className="nav-separator">/</span> Design library</a><span className="edition">VISUAL SYSTEM <span>·</span> DECK REFERENCE</span></header>
    <section className="palette-hero" id="top">
      <div className="hero-copy"><p className="overline"><span className="status-dot"/> COLOR STUDY <span className="overline-slash">/</span> 01—26</p><h1>Color has<br/><em>more range.</em></h1><p className="hero-description">The deck's real backgrounds, alongside bold gradient explorations built from its own palette. Compare the whole spectrum, not just the swatches.</p>
        <div className="hero-stats"><div><strong>08</strong><span>GRADIENT STUDIES</span></div><i/><div><strong>05</strong><span>DECK SURFACES</span></div><i/><div><strong>13</strong><span>COLOR TOKENS</span></div></div>
      </div>
      <div className="hero-art" aria-label="Layered navy, blue and green gradient preview"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-glow"/><span className="art-label art-label-top">01 / DARK FIELD</span><span className="art-label art-label-bottom">BLUE · NAVY · DEPTH</span><span className="art-index">A<span>.</span></span></div>
    </section>
    <nav className="section-nav"><span>INDEX</span><a href="#gradients">01 &nbsp; Gradients</a><a href="#colors">02 &nbsp; Color tokens</a><a href="#source">03 &nbsp; Source notes</a><span className="nav-line"/></nav>
    <section className="content-section" id="gradients"><div className="section-heading"><div><p className="overline">01 <span className="overline-slash">/</span> DECK + PALETTE</p><h2>Not just dark.<br/><em>All the color.</em></h2></div><p className="section-aside">First: the exact cover treatment. The other recipes are clearly labeled studies made from the deck's own colors. Click any panel to copy its CSS.</p></div>
      <div className="gradient-grid">{gradients.map((gradient, index) => <button className="gradient-card" key={gradient.name} onClick={() => copy(gradient.css)} aria-label={`Copy ${gradient.name} CSS gradient`}><div className={`gradient-preview ${gradient.className}`}><span className="preview-index">{gradient.tag} <i>·</i> {String(index + 1).padStart(2, '0')}</span><span className="preview-copy">{index === 0 ? <>From AI ideas<br/><i>to value.</i></> : index === 1 ? <>Intelligence<br/><i>in motion.</i></> : index === 2 ? <>Signal into<br/><i>direction.</i></> : index === 3 ? <>Grounded<br/><i>in growth.</i></> : index === 4 ? <>Find the<br/><i>signal.</i></> : index === 5 ? <>Warmth meets<br/><i>precision.</i></> : index === 6 ? <>Clarity<br/><i>emerges.</i></> : <>Ideas into<br/><i>value.</i></>}</span><span className="preview-mark">A<span>.</span></span></div><div className="gradient-meta"><div><span className="card-kicker">{gradient.kind} <b>·</b> {gradient.detail}</span><h3>{gradient.name.replace(/^\d+ \/ /, '')}</h3></div><span className="copy-control">{copied === gradient.css ? 'COPIED' : 'COPY CSS'} <span>↗</span></span></div><code>{gradient.css}</code></button>)}</div>
      <div className="surface-section"><div className="surface-heading"><div><p className="overline">THE DECK ITSELF <span className="overline-slash">/</span> BACKGROUND GROUNDS</p><h3>Five real surfaces. <em>No guesswork.</em></h3></div><p>Used across spreads and full-bleed color chapters.</p></div><div className="surface-grid">{surfaces.map(surface => <button className="surface-card" key={surface.hex} onClick={() => copy(surface.hex)}><span className={`surface-preview ${surface.className}`}><span>{surface.name}</span><b>{copied === surface.hex ? 'COPIED' : surface.hex}</b></span><span className="surface-note">{surface.note}</span></button>)}</div></div>
    </section>
    <section className="content-section color-section" id="colors"><div className="section-heading"><div><p className="overline">02 <span className="overline-slash">/</span> COLOR INVENTORY</p><h2>The palette, <em>unpacked.</em></h2></div><p className="section-aside">Click a swatch or hex value to copy. Core surfaces first, then the colors that bring them to life.</p></div>
      {['Foundation', 'Accents'].map(group => <div className="color-group" key={group}><div className="group-heading"><h3>{group}</h3><span>{colors.filter(color => color.group === group).length.toString().padStart(2, '0')} COLORS</span></div><div className="color-grid">{colors.filter(color => color.group === group).map(color => <button className="color-card" key={color.hex} onClick={() => copy(color.hex)}><span className="color-swatch" style={{ backgroundColor: color.hex }}/><span className="color-info"><span className="color-name">{color.name}</span><span className="color-role">{color.role}</span><span className="color-hex">{copied === color.hex ? 'COPIED' : color.hex} <span>↗</span></span></span></button>)}</div></div>)}
    </section>
    <section className="closing-note" id="source"><div className="closing-mark">A<span>.</span></div><div><p className="overline">SOURCE <span className="overline-slash">/</span> DECK EXTRACT</p><h2>Made to be <em>used.</em></h2><p>The first gradient is transcribed from the source cover. The remaining gradients are labeled palette studies, not gradients found in the deck source. The five background swatches are the deck's actual page-ground colors.</p></div><a href="/brand-book.pdf" target="_blank" rel="noreferrer">OPEN SOURCE BOOK <span>↗</span></a></section>
    <footer className="palette-footer"><span>AINATIV <b>·</b> COLOR REFERENCE</span><span>BUILT FROM THE DECK <b>·</b> 2026</span></footer>
  </main>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
