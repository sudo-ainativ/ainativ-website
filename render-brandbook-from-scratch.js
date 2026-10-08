const PDFDocument = require('/home/gokul/.tmp/opencode/pdf-renderer/node_modules/pdfkit/js/pdfkit.js');
const fs = require('fs');

const out = '/home/gokul/ai-nativ/AInatiV-Brand-Book.pdf';
const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 0, bottom: 0, left: 0, right: 0 },
  bufferPages: true,
  info: {
    Title: 'AInatiV Brand Book',
    Author: 'AInatiV',
    Subject: 'Brand identity, voice, and visual system'
  }
});
doc.pipe(fs.createWriteStream(out));

const W = doc.page.width;
const H = doc.page.height;
const L = 48;
const R = W - 48;
const CW = R - L;
const C = {
  navy: '#07111F',
  ink: '#182233',
  muted: '#5B6878',
  paper: '#F2F6FA',
  white: '#FFFFFF',
  blue: '#1257FF',
  green: '#0B754C',
  teal: '#075B4C',
  line: '#D6DFE8',
  pale: '#E7EEF8',
  rust: '#A85A4A',
  gold: '#C39542'
};
const sans = 'Helvetica';
const bold = 'Helvetica-Bold';
const italic = 'Times-Italic';
const mono = 'Courier';

function rect(x, y, w, h, fill, stroke, lw) {
  doc.save();
  if (fill) doc.fillColor(fill).rect(x, y, w, h).fill();
  if (stroke) doc.lineWidth(lw || 1).strokeColor(stroke).rect(x, y, w, h).stroke();
  doc.restore();
}
function ln(x1, y1, x2, y2, c, lw) {
  doc.save().strokeColor(c || C.line).lineWidth(lw || 1).moveTo(x1, y1).lineTo(x2, y2).stroke().restore();
}
function t(v, x, y, o) {
  o = o || {};
  doc.font(o.font || sans).fontSize(o.size || 10).fillColor(o.color || C.ink)
    .text(v, x, y, { width: o.w || CW, lineGap: o.lg || 2, align: o.align || 'left', characterSpacing: o.cs || 0 });
  return doc.y;
}
function kicker(v, x, y, color) {
  t(String(v).toUpperCase(), x, y, { font: mono, size: 7.5, color: color || C.teal, cs: 1.1, w: 280 });
}
function hdr(n, name, dark) {
  kicker(String(n).padStart(2, '0') + '  /  ' + name, L, 40, dark ? C.blue : C.teal);
  t('AInatiV', R - 90, 37, { font: bold, size: 10, color: dark ? C.white : C.navy, w: 90, align: 'right' });
}
function ftr(n, dark) {
  ln(L, H - 40, R, H - 40, dark ? '#24364A' : C.line, 0.7);
  kicker('AInatiV brand book', L, H - 30, dark ? C.blue : C.muted);
  t(String(n).padStart(2, '0'), R - 24, H - 32, { font: mono, size: 8, color: dark ? C.white : C.ink, w: 24, align: 'right' });
}
function title(v, y, color) {
  return t(v, L, y || 86, { font: bold, size: 28, color: color || C.navy, w: CW, lg: -1, cs: -0.4 });
}
function body(v, x, y, w, size, color) {
  return t(v, x, y, { size: size || 10.5, color: color || C.ink, w: w, lg: 3.2 });
}
function bullet(v, x, y, w, color) {
  rect(x, y + 4, 5, 5, color || C.blue);
  return body(v, x + 14, y, w - 14, 9.2, color || C.ink) + 6;
}
function page(n, name, bg, dark) {
  doc.addPage();
  rect(0, 0, W, H, bg || C.white);
  hdr(n, name, dark);
}

function feather(x, y, s, fill) {
  doc.save();
  doc.translate(x, y).scale(s);
  doc.fillColor(fill || C.blue);
  doc.moveTo(0, 28).bezierCurveTo(6, 4, 18, -2, 28, 8).bezierCurveTo(22, 6, 14, 12, 10, 28).fill();
  doc.moveTo(8, 26).bezierCurveTo(16, 8, 26, 6, 32, 16).bezierCurveTo(24, 12, 16, 18, 12, 30).fill();
  doc.moveTo(4, 22).bezierCurveTo(10, 10, 20, 6, 26, 14).bezierCurveTo(18, 12, 12, 18, 8, 28).fill();
  doc.restore();
}

// COVER
rect(0, 0, W, H, C.navy);
rect(0, 0, 8, H, C.blue);
kicker('Brand book  ·  internal  ·  2026', L, 48, C.blue);
t('AInatiV', L, 200, { font: bold, size: 52, color: C.white, cs: -1.4, w: 400 });
t('From AI Ideas To Value', L, 268, { font: italic, size: 22, color: C.blue, w: 400 });
body('The official identity system: mark, colour, type, voice, imagery, and the rules that keep the brand truthful.', L, 330, 320, 12, '#B8C7D4');
feather(430, 470, 4.2, C.blue);
ln(L, H - 52, R, H - 52, '#24364A');
kicker('Use-case intelligence  ·  investment decisions', L, H - 40, C.blue);

// 01 CONTENTS
page(1, 'Contents', C.paper);
title('How to use this book.');
body('This is the source of truth for how AInatiV looks, writes, and behaves. Use it to design, write, and brief agencies. Do not invent a second palette, a second spelling, or a second promise.', L, 168, 430, 11, C.muted);
const toc = [
  ['02', 'Positioning', 'What we are, and what we are not'],
  ['03', 'Audience', 'Who the brand must convince'],
  ['04', 'Architecture', 'AInatiV and Ascent'],
  ['05', 'Logo', 'Feather, wordmark, lockups'],
  ['06', 'Logo rules', 'Clear space, colour, misuse'],
  ['07', 'Colour', 'Approved palette and meaning'],
  ['08', 'Typography', 'Voice in type'],
  ['09', 'Voice', 'How we speak'],
  ['10', 'Imagery', 'People, light, evidence'],
  ['11', 'Graphic language', 'Paths, states, diagrams'],
  ['12', 'Ascent visuals', 'Illustrative outputs, not fake SaaS'],
  ['13', 'Motion', 'Three systems only'],
  ['14', 'Applications', 'Seven pages, one world'],
  ['15', 'Credibility', 'Claims we never invent']
];
toc.forEach((row, i) => {
  const y = 250 + i * 28;
  t(row[0], L, y, { font: mono, size: 9, color: C.blue, w: 36 });
  t(row[1], L + 44, y - 1, { font: bold, size: 12, color: C.navy, w: 160 });
  t(row[2], L + 210, y, { size: 10, color: C.muted, w: 280 });
});
ftr(1);

// 02 POSITIONING
page(2, 'Positioning');
title('AI use-case intelligence today.\nThe AI investment decision, next.');
body('AInatiV helps enterprises decide which AI opportunities deserve investment, then take the right ones into governed implementation. The flagship entry is Ascent: a structured assessment that produces a prioritised portfolio with evidence, economics, readiness and ownership.', L, 188, 460, 11.5, C.muted);
ln(L, 280, R, 280);
t('Decide what to build.\nProve what it returned.', L, 304, { font: italic, size: 26, color: C.navy, w: 420, lg: 2 });
const pos = [
  ['We are', 'A senior advisory firm with a defined method. India-first enterprise buyers. Assessment first, then delivery.'],
  ['We are not', 'A catalogue of generic AI services. A SaaS platform that does not exist. A cost-arbitrage India story.'],
  ['The problem', 'Not ideas. Decisions. Boards cannot defend which AI investments are actually working.'],
  ['The promise', 'Faster, defensible decisions — not faster builds for the wrong use case.']
];
pos.forEach((p, i) => {
  const x = L + (i % 2) * 255;
  const y = 400 + Math.floor(i / 2) * 140;
  kicker(p[0], x, y);
  body(p[1], x, y + 22, 230, 10.5, C.ink);
});
ftr(2);

// 03 AUDIENCE
page(3, 'Audience');
title('One site. A buying group.');
body('Enterprise websites must survive screening, arm internal advocates, and help a complex group decide. Write so a transformation lead can send a page to a CFO, risk lead or MD without rewriting the argument.', L, 160, 450, 11, C.muted);
const aud = [
  ['CEO / COO / BU', 'Where to invest. What to stop.'],
  ['CIO / CTO / CDO', 'Portfolio, feasibility, sequence.'],
  ['CFO / finance', 'Economics, assumptions, cost of delay.'],
  ['Risk / legal / security', 'Ownership, evidence, supplier facts.'],
  ['Functional owners', 'Workflow, adoption, human review.']
];
aud.forEach((a, i) => {
  const y = 250 + i * 70;
  rect(L, y, CW, 58, i % 2 ? C.paper : C.white, C.line);
  t(a[0], L + 18, y + 12, { font: bold, size: 13, color: C.navy, w: 200 });
  t(a[1], L + 230, y + 14, { size: 11, color: C.muted, w: 250 });
});
ftr(3);

// 04 ARCHITECTURE
page(4, 'Architecture');
title('Two names. One system.');
rect(L, 170, CW, 150, C.navy);
kicker('Company', L + 24, 188, C.blue);
t('AInatiV', L + 24, 214, { font: bold, size: 32, color: C.white, w: 300, cs: -0.8 });
body('The firm. The method. The people who own the work.', L + 24, 260, 360, 11, '#B8C7D4');
rect(L, 340, CW, 150, C.paper, C.line);
kicker('Flagship offer', L + 24, 358);
t('Ascent', L + 24, 384, { font: bold, size: 32, color: C.navy, w: 300, cs: -0.8 });
body('Guided assessment: context → evaluation → prioritised portfolio with pursue / validate / hold.', L + 24, 430, 400, 11, C.muted);
kicker('Never', L, 530, C.rust);
bullet('Spell the company AI Native, AI-Nativ, or AI NatiV in public lockups. Approved spelling is AInatiV.', L, 558, 430);
bullet('Present Ascent as a finished public SaaS platform. It is a guided assessment powered by the method.', L, 600, 430);
bullet('Borrow Fox IT proof without dual-approved, attributed wording.', L, 642, 430);
ftr(4);

// 05 LOGO
page(5, 'Logo');
title('Feather + wordmark.');
body('The feather is the recognisable symbol. The wordmark is AInatiV, always with that capitalisation. Together they form the primary lockup. The feather may stand alone for favicons, app icons and social avatars.', L, 158, 450, 11, C.muted);
rect(L, 230, CW, 200, C.paper);
feather(L + 36, 278, 3.4, C.blue);
t('AInatiV', L + 180, 300, { font: bold, size: 42, color: C.navy, w: 280, cs: -1.2 });
t('From AI Ideas To Value', L + 182, 356, { font: mono, size: 9, color: C.teal, cs: 0.3, w: 280 });
kicker('Primary lockup  ·  colour on cool white', L + 36, 400);
rect(L, 450, 246, 120, C.navy);
feather(L + 22, 478, 1.8, C.white);
t('AInatiV', L + 88, 492, { font: bold, size: 22, color: C.white, w: 140, cs: -0.6 });
kicker('Dark field  ·  light mark', L + 22, 540, C.blue);
rect(L + 264, 450, 235, 120, C.white, C.line);
feather(L + 286, 478, 1.8, C.blue);
t('AInatiV', L + 352, 492, { font: bold, size: 22, color: C.blue, w: 130, cs: -0.6 });
kicker('Web  ·  electric blue', L + 286, 540);
ftr(5);

// 06 LOGO RULES
page(6, 'Logo rules');
title('Protect the mark.');
const rules = [
  ['Clear space', 'Keep at least 10% of the feather height clear on every side. Never crowd the mark with type or edges.'],
  ['On light', 'Use the colour mark. Electric blue feather. Dark wordmark. Cool white or paper ground.'],
  ['On dark', 'Use the light version. White feather and wordmark on navy. Do not place colour-on-colour.'],
  ['Minimum size', 'Wordmark remains readable. Feather-only icons for 16–64 px. Never pixelate or compress.'],
  ['Never', 'Do not stretch, rotate, recolour, add shadows, outlines, gradients, or place on low-contrast fields.'],
  ['Never', 'Do not replace the feather with a generic AI glyph, brain, or sparkle. Do not lock up competitor colours.']
];
rules.forEach((r, i) => {
  const y = 160 + i * 80;
  kicker((i + 1).toString().padStart(2, '0'), L, y, r[0] === 'Never' ? C.rust : C.teal);
  t(r[0], L + 40, y - 2, { font: bold, size: 14, color: C.navy, w: 140 });
  body(r[1], L + 190, y - 2, 270, 10.5, C.muted);
});
ftr(6);

// 07 COLOUR
page(7, 'Colour');
title('A signal system.');
body('Electric blue is intelligence. Forest green is value and growth. Deep teal is trust and operations. Navy is conviction. Cool white is the reading surface.', L, 158, 450, 11, C.muted);
const sw = [
  [C.blue, 'Electric blue', '#1257FF', 'Intelligence, links, emphasis'],
  [C.green, 'Forest green', '#0B754C', 'Value, growth, pursue'],
  [C.teal, 'Deep teal', '#075B4C', 'Trust, operations, stages'],
  [C.navy, 'Dark navy', '#07111F', 'Heroes, closing, chrome'],
  [C.paper, 'Cool white', '#F2F6FA', 'Reading surfaces'],
  [C.ink, 'Ink', '#182233', 'Body copy']
];
sw.forEach((s, i) => {
  const x = L + (i % 3) * 168;
  const y = 240 + Math.floor(i / 3) * 200;
  rect(x, y, 156, 110, s[0], s[0] === C.paper ? C.line : null);
  t(s[1], x, y + 124, { font: bold, size: 11, color: C.navy, w: 156 });
  t(s[2], x, y + 142, { font: mono, size: 9, color: C.muted, w: 156 });
  t(s[3], x, y + 160, { size: 9, color: C.muted, w: 156 });
});
ftr(7);

// 08 TYPE
page(8, 'Typography', C.paper);
title('Clear first. Editorial second.');
kicker('Primary  ·  grotesk sans', L, 168);
t('Decide what to build.', L, 190, { font: bold, size: 34, color: C.navy, w: CW, cs: -1 });
kicker('Editorial  ·  restrained serif', L, 270);
t('Prove what it returned.', L, 292, { font: italic, size: 32, color: C.navy, w: CW });
kicker('Evidence  ·  mono', L, 370);
t('PURSUE  /  VALIDATE  /  HOLD', L, 392, { font: mono, size: 13, color: C.teal, w: CW, cs: 0.6 });
ln(L, 440, R, 440);
const typeRows = [
  ['H1', '28–49 pt', 'One per page. Tight tracking. Direct commercial language.'],
  ['H2', '22–31 pt', 'Section titles. Navy. Generous space above.'],
  ['Body', '10.5–17 pt', '1.55–1.68 line height. Ink on paper. White on navy.'],
  ['Label', '7.5–9 pt mono', 'Stages, evidence, decision states. Sparse.']
];
typeRows.forEach((r, i) => {
  const y = 462 + i * 48;
  t(r[0], L, y, { font: bold, size: 12, color: C.navy, w: 70 });
  t(r[1], L + 80, y, { font: mono, size: 9, color: C.teal, w: 110 });
  t(r[2], L + 200, y, { size: 10, color: C.muted, w: 290 });
});
ftr(8);

// 09 VOICE
page(9, 'Voice');
title('Senior. Direct. Precise.');
body('UK/Indian English. Global consulting quality with local relevance. India is the market, not a cost slogan. Separate observed results, estimates, illustrative examples and hypotheses.', L, 158, 450, 11, C.muted);
rect(L, 240, 246, 200, C.navy);
kicker('Say', L + 20, 258, C.blue);
body('Which AI opportunities deserve investment?', L + 20, 290, 206, 13, C.white);
body('We make the decision faster — and right.', L + 20, 350, 206, 13, C.white);
rect(L + 264, 240, 235, 200, C.paper, C.line);
kicker('Never say', L + 284, 258, C.rust);
body('Unlock limitless AI potential. Revolutionise. 10x. Future-proof. Guaranteed ROI.', L + 284, 290, 196, 13, C.rust);
kicker('Voice tests', L, 470);
bullet('Would a CFO forward this without rewriting it?', L, 500, 430);
bullet('Is every number sourced, labelled illustrative, or removed?', L, 536, 430);
bullet('Does the sentence name an owner, an evidence gap, or a next decision?', L, 572, 430);
ftr(9);

// 10 IMAGERY
page(10, 'Imagery');
title('People at work.\nLight as evidence.');
body('Lead with real enterprise settings. Indian workplaces and leaders at the same production quality as global imagery — no cliché. Subtle analytical overlays: evidence, readiness, value. The UX deck’s luminous human/particle treatment may be used sparingly as texture or reveal, never as decoration that hides the claim.', L, 188, 450, 11, C.muted);
rect(L, 320, 246, 220, C.navy);
feather(L + 90, 370, 3.2, C.blue);
kicker('Commissioned hero', L + 20, 500, C.blue);
rect(L + 264, 320, 235, 100, C.paper, C.line);
kicker('Do', L + 284, 338);
body('One hero scene. Derivatives for assessment, implementation, governance. Real team on About.', L + 284, 362, 196, 10, C.ink);
rect(L + 264, 430, 235, 110, C.white, C.line);
kicker('Do not', L + 284, 448, C.rust);
body('AI brains. Floating dashboards. Unrelated stock. Competitor screenshots as public assets.', L + 284, 472, 196, 10, C.rust);
ftr(10);

// 11 GRAPHIC LANGUAGE
page(11, 'Graphic language');
title('The organisation\ncomes into focus.');
body('Fine paths. Evidence markers. Layered workflow planes. Decision states. Subtle grids. Artwork becomes more precise as the reader learns more. One explanatory visual per major feature.', L, 188, 430, 11, C.muted);
const pts = [[L + 40, 420], [L + 140, 340], [L + 260, 390], [L + 360, 310], [L + 430, 430]];
pts.forEach((p, i) => {
  if (i) ln(pts[i - 1][0], pts[i - 1][1], p[0], p[1], C.blue, 1.2);
  doc.save().fillColor(i === 4 ? C.green : C.blue).circle(p[0], p[1], 5).fill().restore();
});
kicker('Evidence', pts[0][0] - 10, pts[0][1] + 16);
kicker('Readiness', pts[2][0] - 10, pts[2][1] + 16);
kicker('Value', pts[4][0] - 20, pts[4][1] + 16, C.green);
rect(L, 500, CW, 120, C.paper, C.line);
kicker('Decision states  ·  never colour-only', L + 20, 520);
t('Pursue', L + 20, 552, { font: bold, size: 16, color: C.green, w: 140 });
t('Validate', L + 180, 552, { font: bold, size: 16, color: C.gold, w: 140 });
t('Hold', L + 360, 552, { font: bold, size: 16, color: C.rust, w: 140 });
body('Always pair colour with a reason, an owner and a next action.', L + 20, 582, 420, 10, C.muted);
ftr(11);

// 12 ASCENT
page(12, 'Ascent visuals', C.navy, true);
title('Show the method.\nDo not fake a platform.', 86, C.white);
body('Build illustrative consulting deliverables from the real method. Label them “Illustrative Ascent output” until anonymised client material is approved.', L, 168, 440, 11, '#B8C7D4');
const kit = [
  'Opportunity portfolio',
  'Use-case dossier',
  'Evidence panel',
  'Economics view — never a guaranteed return',
  'Readiness map',
  'Decision roadmap'
];
kit.forEach((k, i) => {
  const y = 250 + i * 52;
  t(String(i + 1).padStart(2, '0'), L, y, { font: mono, size: 10, color: C.blue, w: 36 });
  t(k, L + 44, y - 2, { font: bold, size: 14, color: C.white, w: 400 });
});
ftr(12, true);

// 13 MOTION
page(13, 'Motion');
title('Three systems. Then stop.');
const mot = [
  ['01  Cinematic resolve', 'Home', 'Scattered evidence resolves into pursue / validate / hold in 6–8 seconds, then a stable frame. Readable without waiting.'],
  ['02  Pinned chapters', 'Ascent', 'One visual stays pinned while context, evidence, economics and decision advance. Stacked on mobile.'],
  ['03  Governance reveal', 'Trust', 'Ownership, evidence and review cards rise into place. Every card exists without motion.']
];
mot.forEach((m, i) => {
  const y = 170 + i * 150;
  kicker(m[1], L, y);
  t(m[0], L, y + 20, { font: bold, size: 18, color: C.navy, w: CW });
  body(m[2], L, y + 52, 430, 11, C.muted);
  ln(L, y + 120, R, y + 120);
});
body('prefers-reduced-motion. Transform/opacity. No layout shift. No autoplay sound. All information in HTML without animation.', L, 640, 430, 10, C.muted);
ftr(13);

// 14 APPLICATIONS
page(14, 'Applications');
title('Seven pages. One world.');
const pages = [
  ['Home', 'Earn the shortlist. Cinematic open, light evidence, navy close.'],
  ['Ascent', 'Most concrete page. Large labelled sample outputs.'],
  ['Implementation', 'Light. Workflow, prototype, human review.'],
  ['Governance & Trust', 'Service vs our own controls. No fake badges.'],
  ['Use Cases', 'Recognisable workflows. Illustrative until proof.'],
  ['About', 'Real people. Editorial. No values tiles.'],
  ['Contact', 'Quiet form. Name, work email, company, role, decision.']
];
pages.forEach((p, i) => {
  const y = 168 + i * 62;
  t(String(i + 1).padStart(2, '0'), L, y + 6, { font: mono, size: 10, color: C.blue, w: 36 });
  t(p[0], L + 44, y, { font: bold, size: 16, color: C.navy, w: 180 });
  t(p[1], L + 230, y + 2, { size: 11, color: C.muted, w: 270 });
  ln(L, y + 42, R, y + 42);
});
ftr(14);

// 15 CREDIBILITY
page(15, 'Credibility', C.navy, true);
title('Truth is part of\nthe identity.', 86, C.white);
const cred = [
  'No invented logos, results, certifications or platform screens.',
  'No ISO 42001 implied as a certification we hold.',
  'Governance service ≠ AInatiV’s own security facts.',
  'Analyst figures stay attributed. AInatiV arithmetic is labelled as such.',
  'Fox IT heritage only with dual-approved attributed wording.',
  'Motion never hides the claim. Mobile never shrinks a desktop animation.'
];
cred.forEach((c, i) => {
  const y = 200 + i * 58;
  t(String(i + 1).padStart(2, '0'), L, y, { font: mono, size: 10, color: C.blue, w: 36 });
  t(c, L + 44, y - 2, { size: 13, color: C.white, w: 410, lg: 3 });
});
t('From AI Ideas To Value.', L, H - 110, { font: italic, size: 22, color: C.blue, w: 400 });
ftr(15, true);

doc.end();
console.log(out);
