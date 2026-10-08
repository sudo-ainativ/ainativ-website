const PDFDocument = require('/home/gokul/.tmp/opencode/pdf-renderer/node_modules/pdfkit/js/pdfkit.js');
const fs = require('fs');

const FONT = '/home/gokul/ai-nativ/brand-book/fonts';
const ASSET = '/home/gokul/ai-nativ/brand-book/assets';
const out = '/home/gokul/ai-nativ/AInatiV-Brand-Book.pdf';

const doc = new PDFDocument({
  size: [1190.55, 841.89],
  margins: { top: 0, bottom: 0, left: 0, right: 0 },
  bufferPages: true,
  info: {
    Title: 'AInatiV Brand Book',
    Author: 'AInatiV',
    Subject: 'Official identity system'
  }
});
doc.pipe(fs.createWriteStream(out));

doc.registerFont('MR', FONT + '/manrope-regular.ttf');
doc.registerFont('MM', FONT + '/manrope-medium.ttf');
doc.registerFont('MS', FONT + '/manrope-semibold.ttf');
doc.registerFont('MB', FONT + '/manrope-bold.ttf');
doc.registerFont('MX', FONT + '/manrope-extrabold.ttf');
doc.registerFont('NR', FONT + '/Newsreader-Variable.ttf');
doc.registerFont('NI', FONT + '/Newsreader-Italic.ttf');
doc.registerFont('DR', FONT + '/DMMono-Regular.ttf');
doc.registerFont('DM', FONT + '/DMMono-Medium.ttf');

const W = doc.page.width;
const H = doc.page.height;
const L = 56;
const R = W - 56;
const C = {
  navy: '#07111F',
  ink: '#182233',
  blue: '#1257FF',
  green: '#075B4C',
  paper: '#F2F6FA',
  white: '#FFFFFF',
  muted: '#5B6878',
  line: '#D6DFE8',
  gold: '#C39542',
  rust: '#A85A4A',
  pale: '#E7EEF8',
  ice: '#7BA0FF'
};

function fill(c) { doc.save().fillColor(c).rect(0, 0, W, H).fill().restore(); }
function rect(x, y, w, h, c, s, lw) {
  doc.save();
  if (c) doc.fillColor(c).rect(x, y, w, h).fill();
  if (s) doc.lineWidth(lw || 1).strokeColor(s).rect(x, y, w, h).stroke();
  doc.restore();
}
function ln(x1, y1, x2, y2, c, lw) {
  doc.save().strokeColor(c || C.line).lineWidth(lw || 1).moveTo(x1, y1).lineTo(x2, y2).stroke().restore();
}
function t(v, x, y, o) {
  o = o || {};
  doc.font(o.f || 'MR').fontSize(o.s || 11).fillColor(o.c || C.ink)
    .text(v, x, y, { width: o.w || 400, lineGap: o.lg || 2, align: o.a || 'left', characterSpacing: o.cs || 0 });
  return doc.y;
}
function kicker(v, x, y, c) {
  t(String(v).toUpperCase(), x, y, { f: 'DM', s: 8, c: c || C.blue, cs: 1.4, w: 420 });
}
function feather(x, y, s, fillCol) {
  doc.save();
  doc.translate(x, y).scale(s / 240);
  doc.fillColor(fillCol || C.blue);
  doc.moveTo(38, 248).bezierCurveTo(52, 168, 92, 86, 168, 28).bezierCurveTo(186, 16, 208, 12, 228, 18).bezierCurveTo(214, 42, 196, 62, 172, 86).bezierCurveTo(132, 122, 86, 176, 62, 248).bezierCurveTo(56, 262, 44, 268, 38, 248).fill();
  doc.fillColor(fillCol || C.blue).opacity(0.72);
  doc.moveTo(28, 232).bezierCurveTo(48, 154, 96, 78, 176, 28).bezierCurveTo(148, 72, 118, 118, 96, 168).bezierCurveTo(74, 214, 58, 248, 48, 268).bezierCurveTo(40, 256, 32, 246, 28, 232).fill();
  doc.opacity(0.46);
  doc.moveTo(52, 236).bezierCurveTo(70, 168, 112, 98, 178, 48).bezierCurveTo(154, 86, 128, 128, 108, 172).bezierCurveTo(90, 210, 76, 244, 68, 266).bezierCurveTo(58, 254, 52, 246, 52, 236).fill();
  doc.restore();
}
function wordmark(x, y, size, mode) {
  const ai = mode === 'dark' ? C.white : C.blue;
  const nati = mode === 'dark' ? C.white : C.ink;
  const v = mode === 'dark' ? C.white : C.blue;
  doc.font('MX').fontSize(size).fillColor(ai).text('AI', x, y, { continued: true, characterSpacing: -1.2 });
  doc.fillColor(nati).text('nati', { continued: true, characterSpacing: -1.2 });
  doc.fillColor(v).text('V', { characterSpacing: -1.2 });
}
function hdr(n, name, dark) {
  kicker(String(n).padStart(2, '0') + '  /  ' + name, L, 36, dark ? C.ice : C.blue);
  t('AInatiV', R - 110, 32, { f: 'MB', s: 12, c: dark ? C.white : C.navy, w: 110, a: 'right' });
}
function ftr(n, dark) {
  ln(L, H - 42, R, H - 42, dark ? 'rgba' : C.line, 0.7);
  if (dark) ln(L, H - 42, R, H - 42, '#24364A', 0.7);
  kicker('AInatiV brand book', L, H - 30, dark ? C.ice : C.muted);
  t(String(n).padStart(2, '0'), R - 28, H - 32, { f: 'DM', s: 9, c: dark ? C.white : C.ink, w: 28, a: 'right' });
}
function page(bg) {
  doc.addPage();
  fill(bg || C.white);
}

// COVER
fill(C.navy);
doc.save();
doc.circle(1020, 720, 420).fill('#0A1C38');
doc.restore();
kicker('Brand book  ·  01  ·  2026', L, 42, C.ice);
kicker('Internal  ·  working edition', R - 220, 42, C.ice);
doc.image(ASSET + '/ainativ-logo-on-dark.png', L, 88, { width: 330 });
t('From AI Ideas\nTo Value.', L, 220, { f: 'MX', s: 72, c: C.white, w: 720, lg: -8, cs: -1.8 });
t('The identity system for a senior enterprise advisory firm.', L, 400, { f: 'NI', s: 26, c: C.ice, w: 620, lg: 4 });
t('Mark, colour, type, voice, imagery and the rules that keep the brand truthful. Built from the official AInatiV brand kit.', L, H - 90, { f: 'MR', s: 13, c: '#9BB0C4', w: 480, lg: 4 });
doc.image(ASSET + '/ainativ-mark-full-color-transparent.png', 820, 280, { width: 300 });

// 01 CONTENTS
page(C.paper);
hdr(1, 'Contents');
t('How to use\nthis book.', L, 92, { f: 'MX', s: 48, c: C.navy, w: 480, lg: -4, cs: -1.1 });
t('This is the working source for how AInatiV looks, writes and behaves. Use it to align the team, then confirm open decisions before external release.', L, 230, { f: 'MR', s: 15, c: C.muted, w: 420, lg: 5 });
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
  ['12', 'Ascent visuals', 'Method, not fake SaaS'],
  ['13', 'Motion & pages', 'Three systems. Seven pages.'],
  ['14–18', 'Applications & truth', 'Motion, credibility and finished applications']
];
toc.forEach((row, i) => {
  const y = 92 + i * 48;
  kicker(row[0], 620, y);
  t(row[1], 680, y - 4, { f: 'MB', s: 16, c: C.navy, w: 220 });
  t(row[2], 900, y - 2, { f: 'MR', s: 12, c: C.muted, w: 230 });
  ln(620, y + 28, R, y + 28, C.line, 0.6);
});
ftr(1);

// 02 POSITIONING
page(C.white);
hdr(2, 'Positioning');
t('AI use-case intelligence today.\nThe investment decision, next.', L, 92, { f: 'MX', s: 40, c: C.navy, w: 900, lg: -2, cs: -0.8 });
t('AInatiV helps enterprises decide which AI opportunities deserve investment, then take the right ones into governed implementation. The flagship entry is Ascent: a structured assessment that produces a prioritised portfolio with evidence, economics, readiness and ownership.', L, 210, { f: 'MR', s: 16, c: C.muted, w: 780, lg: 5 });
t('Decide what to build. Prove what it returned.', L, 310, { f: 'NI', s: 32, c: C.navy, w: 800 });
const pos = [
  ['We are', 'A senior advisory firm with a defined method. India-first enterprise buyers. Assessment first, then delivery.'],
  ['We are not', 'A catalogue of generic AI services. A SaaS platform that does not exist. A cost-arbitrage India story.'],
  ['The problem', 'Not ideas. Decisions. Boards cannot defend which AI investments are actually working.'],
  ['The promise', 'Faster, defensible decisions — not faster builds for the wrong use case.']
];
pos.forEach((p, i) => {
  const x = L + (i % 4) * 270;
  kicker(p[0], x, 430);
  t(p[1], x, 458, { f: 'MR', s: 13, c: C.ink, w: 250, lg: 4 });
});
ftr(2);

// 03 AUDIENCE
page(C.paper);
hdr(3, 'Audience');
t('One site.\nA buying group.', L, 92, { f: 'MX', s: 46, c: C.navy, w: 480, lg: -4, cs: -1 });
t('Write so a transformation lead can send a page to a CFO, risk lead or MD without rewriting the argument. CEO / CIO / CTO first. India-first enterprise focus.', L, 240, { f: 'MR', s: 15, c: C.muted, w: 420, lg: 5 });
const aud = [
  ['CEO / COO / BU', 'Where to invest. What to stop.'],
  ['CIO / CTO / CDO', 'Portfolio, feasibility, sequence.'],
  ['CFO / finance', 'Economics, assumptions, cost of delay.'],
  ['Risk / legal / security', 'Ownership, evidence, supplier facts.'],
  ['Functional owners', 'Workflow, adoption, human review.']
];
aud.forEach((a, i) => {
  const y = 110 + i * 110;
  ln(620, y + 78, R, y + 78, C.line, 0.7);
  t(a[0], 620, y, { f: 'MB', s: 20, c: C.navy, w: 280 });
  t(a[1], 900, y + 4, { f: 'MR', s: 14, c: C.muted, w: 230 });
});
ftr(3);

// 04 ARCHITECTURE
page(C.white);
hdr(4, 'Architecture');
t('Two names.\nOne system.', L, 92, { f: 'MX', s: 46, c: C.navy, w: 500, lg: -4, cs: -1 });
rect(L, 240, 520, 430, C.navy);
kicker('Company', L + 36, 270, C.ice);
t('AInatiV', L + 36, 310, { f: 'MX', s: 48, c: C.white, w: 440, cs: -1.2 });
t('The firm. The method. The people who own the work. Never spelled AI Native, AI-Nativ, or AI NatiV in public lockups.', L + 36, 400, { f: 'MR', s: 15, c: '#B8C7D4', w: 440, lg: 5 });
rect(620, 240, 514, 430, C.paper, C.line);
kicker('Flagship offer', 656, 270);
t('Ascent', 656, 310, { f: 'MX', s: 48, c: C.navy, w: 440, cs: -1.2 });
t('Guided assessment: context → evaluation → a prioritised portfolio with pursue / validate / hold. Not a finished public SaaS platform.', 656, 400, { f: 'MR', s: 15, c: C.muted, w: 440, lg: 5 });
ftr(4);

// 05 LOGO
page(C.paper);
hdr(5, 'Logo');
t('Feather + wordmark.', L, 92, { f: 'MX', s: 44, c: C.navy, w: 700, cs: -1 });
t('The supplied logo exports establish the visual lockup as AInatiV. Use the supplied light and dark files without redrawing or altering them. Tagline: From AI Ideas To Value.', L, 160, { f: 'MR', s: 15, c: C.muted, w: 780, lg: 5 });
rect(L, 250, R - L, 430, C.white);
doc.image(ASSET + '/ainativ-logo-on-white.png', L + 60, 350, { width: 760 });
kicker('Primary lockup  ·  official Drive export', L + 252, 530);
ftr(5);

// 06 RULES
page(C.white);
hdr(6, 'Logo rules');
t('Protect the mark.', L, 92, { f: 'MX', s: 44, c: C.navy, w: 600, cs: -1 });
rect(L, 170, 340, 150, C.navy);
doc.image(ASSET + '/ainativ-logo-on-dark.png', L + 18, 205, { width: 300 });
kicker('Dark field', L + 28, 290, C.ice);
rect(L + 360, 170, 340, 150, C.white, C.line);
// Centre the 260 x 104 image exactly inside the middle 340 x 150 panel.
doc.image(ASSET + '/ainativ-logo-on-white.png', L + 400, 193, { fit: [260, 104], align: 'center', valign: 'center' });
kicker('Web / electric blue', L + 388, 290);
rect(L + 720, 170, 340, 150, C.paper, C.line);
doc.image(ASSET + '/ainativ-mark-full-color-transparent.png', L + 850, 192, { width: 100 });
kicker('Feather only', L + 748, 290);
const rules = [
  ['Clear space', 'Keep at least 10% of the feather height clear on every side.'],
  ['On light', 'Colour mark. Electric blue feather. Charcoal nati. Cool white ground.'],
  ['On dark', 'White feather and wordmark on navy. Do not place colour-on-colour.'],
  ['Never', 'Do not stretch, rotate, recolour, add shadows, outlines, or a generic AI glyph.']
];
rules.forEach((r, i) => {
  const x = L + (i % 4) * 270;
  kicker(r[0], x, 360, r[0] === 'Never' ? C.rust : C.green);
  t(r[1], x, 388, { f: 'MR', s: 13, c: C.ink, w: 250, lg: 4 });
});
ftr(6);

// 06A TAGLINE LOCKUP
page(C.paper);
hdr('06A', 'Tagline lockup');
t('A promise in one line.', L, 92, { f: 'MX', s: 42, c: C.navy, w: 680, cs: -1 });
t('The tagline completes the brand introduction. It explains the journey AInatiV helps enterprise leaders make, from possibility to a defensible business decision.', L, 175, { f: 'MR', s: 15, c: C.muted, w: 520, lg: 5 });
rect(650, 92, 484, 215, C.white);
doc.image(ASSET + '/ainativ-logo-on-white.png', 690, 145, { width: 370 });
kicker('From AI Ideas To Value', 690, 270, C.green);
const tagCards = [
  ['Use when', 'Introducing the brand, opening a presentation, closing a proposal or establishing the full identity.', C.navy],
  ['Hierarchy', 'The AInatiV wordmark leads. The tagline sits beneath it as a supporting statement, never as competing headline text.', C.white],
  ['Do not', 'Rewrite, punctuate, stretch, place it in every logo instance or use an unapproved alignment.', C.white]
];
tagCards.forEach((card, i) => {
  const x = L + i * 360;
  rect(x, 390, 330, 150, card[2], card[2] === C.white ? C.line : null);
  kicker(card[0], x + 24, 418, card[2] === C.navy ? C.ice : i === 2 ? C.rust : C.blue);
  t(card[1], x + 24, 455, { f: 'MR', s: 13, c: card[2] === C.navy ? C.white : C.ink, w: 280, lg: 4 });
});
kicker('Approved wording', L, 625);
t('From AI Ideas To Value', L, 657, { f: 'NI', s: 30, c: C.navy, w: 600 });
ftr('06A');

// 06B TAGLINE OPTIONS
page(C.navy);
hdr('06B', 'Tagline options', true);
t('Three approved alignments.', L, 88, { f: 'MX', s: 38, c: C.white, w: 720, cs: -0.8 });
t('Choose the alignment that best supports the composition. Do not manually rebuild or reposition the tagline within these lockups.', L, 160, { f: 'MR', s: 15, c: '#B8C7D4', w: 520, lg: 5 });
const tagOptions = [
  ['tagline-centered-dark.png', '01  /  Wordmark centred'],
  ['tagline-left-dark.png', '02  /  Wordmark left'],
  ['tagline-right-dark.png', '03  /  Wordmark right']
];
tagOptions.forEach((item, i) => {
  const x = L + i * 360;
  rect(x, 300, 330, 280, '#0A1728', '#24364A');
  doc.image(ASSET + '/' + item[0], x + 20, 355, { fit: [290, 150], align: 'center', valign: 'center' });
  kicker(item[1], x + 20, 535, C.ice);
});
ftr('06B', true);

// 06C APPLICATION PREVIEWS
page(C.paper);
hdr('06C', 'Application previews');
t('Light and dark applications.', L, 88, { f: 'MX', s: 38, c: C.navy, w: 720, cs: -0.8 });
t('Use the corresponding supplied export for the background. These examples show the full centred lockup and the right-aligned option.', L, 160, { f: 'MR', s: 15, c: C.muted, w: 550, lg: 5 });
rect(L, 275, 520, 300, C.white, C.line);
doc.image(ASSET + '/tagline-full-centered-light-preview.png', L + 25, 335, { fit: [470, 170], align: 'center', valign: 'center' });
kicker('Full logo centred  /  light', L + 25, 535);
rect(614, 275, 520, 300, C.navy);
doc.image(ASSET + '/tagline-full-centered-dark-preview.png', 639, 335, { fit: [470, 170], align: 'center', valign: 'center' });
kicker('Full logo centred  /  dark', 639, 535, C.ice);
kicker('Selection rule', L, 625);
t('Choose by composition and background, not personal preference.', L, 655, { f: 'MR', s: 13, c: C.ink, w: 450 });
doc.image(ASSET + '/tagline-right-light-preview.png', 820, 615, { fit: [300, 100], align: 'center', valign: 'center' });
ftr('06C');

// 07 COLOUR
page(C.white);
hdr(7, 'Colour');
t('A signal system.', L, 92, { f: 'MX', s: 44, c: C.navy, w: 700, cs: -1 });
t('Electric blue is intelligence. Forest green is value. Charcoal is trust. Navy is conviction. Cool white is the reading surface.', L, 160, { f: 'MR', s: 15, c: C.muted, w: 780, lg: 5 });
t('Source: AInatiV-Brand-Kit / README.md supplied in the client Google Drive folder.', L, 210, { f: 'DR', s: 8, c: C.muted, w: 780 });
const sw = [
  [C.blue, C.white, 'Electric blue', '#1257FF', 'Intelligence, links, emphasis', 340],
  [C.green, C.white, 'Forest green', '#075B4C', 'Value, growth, pursue', 200],
  [C.ink, C.white, 'Charcoal', '#182233', 'Trust, operations, ink', 200],
  [C.navy, C.white, 'Dark navy', '#07111F', 'Heroes, closing, chrome', 200],
  [C.paper, C.navy, 'Cool white', '#F2F6FA', 'Reading surfaces', 200]
];
let sx = L;
sw.forEach((s) => {
  rect(sx, 250, s[5], 460, s[0], s[0] === C.paper ? C.line : null);
  t(s[2], sx + 22, 560, { f: 'MB', s: 16, c: s[1], w: s[5] - 36 });
  t(s[3], sx + 22, 590, { f: 'DM', s: 11, c: s[1], w: s[5] - 36 });
  t(s[4], sx + 22, 630, { f: 'MR', s: 12, c: s[1], w: s[5] - 40 });
  sx += s[5];
});
ftr(7);

// 08 TYPE
page(C.paper);
hdr(8, 'Typography');
t('Clear first.\nEditorial second.', L, 92, { f: 'MX', s: 44, c: C.navy, w: 700, lg: -4, cs: -1 });
kicker('Primary  ·  Manrope', L, 250);
t('Decide what to build.', L, 280, { f: 'MX', s: 48, c: C.navy, w: 900, cs: -1.4 });
kicker('Editorial  ·  Newsreader', L, 380);
t('Prove what it returned.', L, 412, { f: 'NI', s: 46, c: C.navy, w: 900 });
kicker('Evidence  ·  DM Mono', L, 520);
t('PURSUE  /  VALIDATE  /  HOLD', L, 552, { f: 'DM', s: 18, c: C.green, w: 900, cs: 1.6 });
t('H1  42–72 pt tight tracking.  H2  22–32 pt.  Body  13–17 pt.  Labels  8 pt mono, sparse.', L, 640, { f: 'MR', s: 13, c: C.muted, w: 800 });
ftr(8);

// 09 VOICE
page(C.white);
hdr(9, 'Voice');
t('Senior. Direct. Precise.', L, 92, { f: 'MX', s: 44, c: C.navy, w: 800, cs: -1 });
t('UK/Indian English. Global consulting quality with local relevance. India is the market, not a cost slogan. Separate observed results, estimates, illustrative examples and hypotheses.', L, 170, { f: 'MR', s: 15, c: C.muted, w: 780, lg: 5 });
rect(L, 280, 520, 380, C.navy);
kicker('Say', L + 36, 310, C.ice);
t('Which AI opportunities deserve investment?', L + 36, 360, { f: 'MB', s: 24, c: C.white, w: 440, lg: 6 });
t('We make the decision faster — and right.', L + 36, 470, { f: 'MB', s: 24, c: C.white, w: 440, lg: 6 });
rect(620, 280, 514, 380, C.paper, C.line);
kicker('Never say', 656, 310, C.rust);
t('Unlock limitless AI potential. Revolutionise. 10x. Future-proof. Guaranteed ROI.', 656, 360, { f: 'MS', s: 22, c: C.rust, w: 440, lg: 8 });
ftr(9);

// 10 IMAGERY
page(C.navy);
hdr(10, 'Imagery', true);
t('People at work.\nLight as evidence.', L, 100, { f: 'MX', s: 44, c: C.white, w: 560, lg: -4, cs: -1 });
t('Lead with real enterprise settings. Indian workplaces and leaders at the same production quality as global imagery — no cliché. Subtle analytical overlays: evidence, readiness, value.', L, 250, { f: 'MR', s: 16, c: '#B8C7D4', w: 500, lg: 6 });
rect(680, 110, 454, 250, '#0C1C30', '#24364A');
kicker('Do', 708, 140, C.ice);
t('One commissioned hero. Derivatives for assessment, implementation, governance. Real team on About.', 708, 180, { f: 'MR', s: 15, c: C.white, w: 400, lg: 5 });
rect(680, 390, 454, 250, '#0C1C30', '#24364A');
kicker('Do not', 708, 420, '#E8A090');
t('AI brains. Floating dashboards. Unrelated stock. Competitor screenshots as public assets.', 708, 460, { f: 'MR', s: 15, c: C.white, w: 400, lg: 5 });
ftr(10, true);

// 11 GRAPHIC LANGUAGE
page(C.paper);
hdr(11, 'Graphic language');
t('The organisation\ncomes into focus.', L, 92, { f: 'MX', s: 42, c: C.navy, w: 560, lg: -4, cs: -1 });
t('Fine paths. Evidence markers. Layered workflow planes. Decision states. Subtle grids. One explanatory visual per major feature.', L, 230, { f: 'MR', s: 15, c: C.muted, w: 480, lg: 5 });
doc.save().strokeColor(C.blue).lineWidth(1.6)
  .moveTo(700, 280).bezierCurveTo(780, 280, 800, 140, 880, 140)
  .bezierCurveTo(960, 140, 1000, 220, 1060, 160)
  .bezierCurveTo(1100, 120, 1120, 100, 1140, 90).stroke().restore();
doc.save().fillColor(C.blue).circle(700, 280, 6).fill().circle(880, 140, 6).fill().circle(1060, 160, 6).fill().fillColor(C.green).circle(1140, 90, 7).fill().restore();
kicker('Evidence', 680, 310);
kicker('Readiness', 850, 110);
kicker('Value', 1100, 60, C.green);
rect(L, 500, 340, 200, C.white, C.line);
kicker('Pursue', L + 24, 528, C.green);
t('Ready to commit. Always with a reason, an owner and a next action.', L + 24, 564, { f: 'MR', s: 13, c: C.ink, w: 290, lg: 4 });
rect(L + 360, 500, 340, 200, C.white, C.line);
kicker('Validate', L + 384, 528, C.gold);
t('Evidence gap. Test before investment. Never colour-only.', L + 384, 564, { f: 'MR', s: 13, c: C.ink, w: 290, lg: 4 });
rect(L + 720, 500, 354, 200, C.white, C.line);
kicker('Hold', L + 744, 528, C.rust);
t('Not now. Readiness or economics do not support a move.', L + 744, 564, { f: 'MR', s: 13, c: C.ink, w: 300, lg: 4 });
ftr(11);

// 12 ASCENT
page(C.navy);
hdr(12, 'Ascent visuals', true);
t('Show the method.\nDo not fake a platform.', L, 100, { f: 'MX', s: 40, c: C.white, w: 560, lg: -3, cs: -0.9 });
t('Build illustrative consulting deliverables from the real method. Label them “Illustrative Ascent output” until anonymised client material is approved.', L, 240, { f: 'MR', s: 15, c: '#B8C7D4', w: 480, lg: 5 });
const kit = [
  'Opportunity portfolio',
  'Use-case dossier',
  'Evidence panel',
  'Economics view — never a guaranteed return',
  'Readiness map',
  'Decision roadmap'
];
kit.forEach((k, i) => {
  const y = 120 + i * 80;
  t(String(i + 1).padStart(2, '0'), 700, y, { f: 'DM', s: 12, c: C.ice, w: 50 });
  t(k, 770, y - 4, { f: 'MB', s: 20, c: C.white, w: 360 });
});
ftr(12, true);

// 13 MOTION + PAGES
page(C.white);
hdr(13, 'Motion & pages');
t('Three systems. Seven pages.', L, 92, { f: 'MX', s: 40, c: C.navy, w: 800, cs: -0.8 });
const mot = [
  ['01  Home', 'Cinematic resolve', 'Scattered evidence resolves into pursue / validate / hold in 6–8 seconds. Readable without waiting.'],
  ['02  Ascent', 'Pinned chapters', 'One visual stays pinned while context, evidence, economics and decision advance.'],
  ['03  Trust', 'Governance reveal', 'Ownership, evidence and review cards rise into place. Every card exists without motion.']
];
mot.forEach((m, i) => {
  const y = 180 + i * 150;
  kicker(m[0], L, y);
  t(m[1], L, y + 28, { f: 'MB', s: 22, c: C.navy, w: 480 });
  t(m[2], L, y + 64, { f: 'MR', s: 14, c: C.muted, w: 480, lg: 4 });
});
kicker('The seven pages', 700, 180);
const pages = [
  ['Home', 'Earn the shortlist'],
  ['Ascent', 'Most concrete page'],
  ['Implementation', 'Decision to operation'],
  ['Governance & Trust', 'No fake badges'],
  ['Use Cases', 'Illustrative until proof'],
  ['About', 'Real people'],
  ['Contact', 'Quiet, serious form']
];
pages.forEach((p, i) => {
  const y = 220 + i * 62;
  t(p[0], 700, y, { f: 'MB', s: 16, c: C.navy, w: 240 });
  t(p[1], 940, y + 2, { f: 'MR', s: 13, c: C.muted, w: 190 });
  ln(700, y + 40, R, y + 40, C.line, 0.6);
});
ftr(13);

// 14 CREDIBILITY
page(C.navy);
hdr(14, 'Credibility', true);
t('Truth is part of\nthe identity.', L, 110, { f: 'MX', s: 48, c: C.white, w: 700, lg: -4, cs: -1 });
const cred = [
  ['01', 'No invented logos, results, certifications or platform screens.'],
  ['02', 'No ISO 42001 implied as a certification we hold.'],
  ['03', 'Governance service is not AInatiV’s own security facts.'],
  ['04', 'Fox IT heritage only with dual-approved attributed wording.']
];
cred.forEach((c, i) => {
  const x = L + (i % 2) * 540;
  const y = 300 + Math.floor(i / 2) * 140;
  kicker(c[0], x, y, C.ice);
  t(c[1], x, y + 28, { f: 'MR', s: 18, c: C.white, w: 480, lg: 5 });
});
t('From AI Ideas To Value', L, H - 100, { f: 'NI', s: 28, c: C.ice, w: 600 });
ftr(14, true);

doc.end();
console.log(out);
