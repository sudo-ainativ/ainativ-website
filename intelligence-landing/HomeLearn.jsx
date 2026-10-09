import './home-learn.css';

// Hairline illustrations in the Ascent plate style: white slabs, grey edges, ink for the focus.
// A slab is a rounded rect drawn twice: once offset for its thickness, once on top.
function Slab({ x, y, w, h, r = 12, depth = 5, ink = false, className = '', children }) {
  return <g className={className}>
    <rect className={`hl-slab-edge${ink ? ' is-ink' : ''}`} x={x} y={y + depth} width={w} height={h} rx={r} />
    <rect className={`hl-slab${ink ? ' is-ink' : ''}`} x={x} y={y} width={w} height={h} rx={r} />
    {children}
  </g>;
}

function BlogIllustration() {
  return <svg className="home-learn-art" viewBox="0 0 400 340" aria-hidden="true">
    <g className="hl-sheet hl-sheet-back"><Slab x={118} y={42} w={190} h={236} /></g>
    <g className="hl-sheet hl-sheet-mid"><Slab x={104} y={50} w={190} h={236} /></g>
    <g className="hl-sheet hl-sheet-front">
      <Slab x={96} y={58} w={208} h={246} ink>
        <rect className="hl-chip" x={116} y={80} width={70} height={20} rx={10} />
        <text className="hl-label" x={151} y={94}>Insight</text>
        <path className="hl-ink-line" d="M116 128H272M116 146H226" />
        <path className="hl-text-line" d="M116 174H284M116 188H270M116 202H280M116 216H236" />
        <rect className="hl-figure" x={116} y={234} width={168} height={50} rx={6} />
        <path className="hl-figure-line" d="M126 272C150 270 160 248 182 252S214 266 234 254S264 244 274 246" pathLength="1" />
      </Slab>
    </g>
  </svg>;
}

function CaseIllustration() {
  const steps = [['Intake', 78], ['Review', 168], ['Approve', 258]];
  return <svg className="home-learn-art" viewBox="0 0 400 340" aria-hidden="true">
    <Slab x={56} y={40} w={288} h={150} r={14}>
      <text className="hl-label hl-label-start" x={76} y={68}>Workflow · Finance operations</text>
      <path className="hl-connector" d="M142 124H168M232 124H258" />
      <path className="hl-pulse" d="M110 124H290" pathLength="1" />
      {steps.map(([label, x], i) => <Slab key={label} x={x} y={96} w={64} h={56} r={10} depth={3} ink={i === 1}>
        <text className={`hl-label${i === 1 ? ' is-ink' : ''}`} x={x + 32} y={128}>{label}</text>
      </Slab>)}
      <text className="hl-label hl-label-start hl-muted" x={76} y={176}>AI applied at review</text>
    </Slab>
    <path className="hl-connector" d="M200 196V222" />
    {[['Baseline', 56, false], ['Measured', 208, true]].map(([label, x, ink]) => <Slab key={label} x={x} y={222} w={136} h={82} r={12} ink={ink}>
      <text className={`hl-label hl-label-start${ink ? ' is-ink' : ''}`} x={x + 18} y={248}>{label}</text>
      <path className="hl-text-line" d={`M${x + 18} 270H${x + 118}M${x + 18} 284H${x + 92}`} />
    </Slab>)}
  </svg>;
}

const workflows = [
  { href: '/learn/blog', title: 'Blogs', Art: BlogIllustration },
  { href: '/learn/case-studies', title: 'Case studies', Art: CaseIllustration },
];

export default function HomeLearn({ overview = false }) {
  const Heading = overview ? 'h1' : 'h2';
  return <section className="section home-learn" id="cases" aria-labelledby="home-learn-title">
    <div className="container">
      <div className="home-learn-heading reveal">
        <Heading id="home-learn-title">learn more</Heading>
      </div>
      <div className="home-learn-grid">{workflows.map(({ href, title, Art }) => <article className="home-learn-card reveal" key={href}>
        <a className="home-learn-image" href={href} aria-label={`Explore ${title}`}>
          <Art />
          <div className="home-learn-content">
            <h3>{title}<span aria-hidden="true">↗</span></h3>
          </div>
        </a>
      </article>)}</div>
    </div>
  </section>;
}
