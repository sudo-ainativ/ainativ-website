const fs = require('fs');
const PDFDocument = require('/home/gokul/.tmp/opencode/pdf-renderer/node_modules/pdfkit/js/pdfkit.js');

const output = `${__dirname}/AInatiV-Client-Content-Request.pdf`;
const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 58, bottom: 62, left: 54, right: 54 },
  bufferPages: true,
  info: { Title: 'AInatiV | Website content, piece by piece', Author: 'AInatiV', Subject: 'Every piece of written content on the AInatiV website, with space for the client to write what it should say' },
});
doc.pipe(fs.createWriteStream(output));

const ink = '#182233', navy = '#07111F', blue = '#1257FF', muted = '#536276', faint = '#8A97A8', line = '#D5DEE8', tint = '#EEF3FB';
const L = 54, W = doc.page.width - 108, bottom = doc.page.height - 67;
const LABW = 104, CX = L + LABW + 8, CW = W - LABW - 8;

const room = (h) => { if (doc.y + h > bottom) doc.addPage(); };

let started = false;
function pageBand(code, name, url) {
  if (started) doc.addPage();
  started = true;
  doc.rect(0, 0, doc.page.width, 92).fill(navy);
  doc.font('Helvetica-Bold').fontSize(8.5).fillColor('#8FB0FF').text(`${code}  /  ${url}`, L, 26, { lineBreak: false });
  doc.font('Helvetica-Bold').fontSize(24).fillColor('#FFFFFF').text(name, L, 40, { lineBreak: false });
  doc.y = 114;
}

function sectionHeader(id, title, where) {
  room(100);
  doc.moveDown(0.2);
  const y = doc.y;
  doc.rect(L, y, W, 24).fill(tint);
  doc.font('Helvetica-Bold').fontSize(8).fillColor(blue).text(id, L + 8, y + 8, { lineBreak: false });
  doc.font('Helvetica-Bold').fontSize(11).fillColor(navy).text(title, L + 38, y + 6.5, { width: W - 190, lineBreak: false });
  doc.font('Helvetica').fontSize(7.8).fillColor(muted).text(where, L + W - 150, y + 8.5, { width: 142, align: 'right', lineBreak: false });
  doc.y = y + 34;
}

const clean = (t) => String(t).replace(/—/g, ' - ').replace(/–/g, '-').replace(/→/g, '->').replace(/−/g, '-').replace(/\s+/g, ' ').trim();

const GAP = 2;
function fieldRow(label) {
  const textWidth = W - 20;
  const textHeight = doc.font('Helvetica').fontSize(10).heightOfString(clean(label), { width: textWidth, lineGap: 2 });
  const rowHeight = Math.max(22, textHeight + 8);
  room(rowHeight + 2);
  const y = doc.y;
  doc.circle(L + 7, y + 6, 2).fill(blue);
  doc.font('Helvetica').fontSize(10).fillColor(ink).text(clean(label), L + 20, y, { width: textWidth, lineGap: 2 });
  doc.moveTo(L + 20, y + rowHeight - 6).lineTo(L + W, y + rowHeight - 6).lineWidth(0.5).strokeColor(line).stroke();
  doc.y = y + rowHeight;
}

function groupRow(label) {
  room(80);
  doc.moveDown(0.15);
  const y = doc.y;
  doc.rect(L, y, 2.5, 12).fill(blue);
  doc.font('Helvetica-Bold').fontSize(9).fillColor(navy).text(label, L + 9, y + 2, { width: W - 12, lineBreak: false });
  doc.y = y + 19;
}

const f = (label, text) => ({ k: 'f', label, text });
const g = (label) => ({ k: 'g', label });
const S = (title, where, ...items) => ({ title, where, items: items.flat(Infinity).filter(Boolean) });

function renderPage(code, name, url, sections) {
  pageBand(code, name, url);
  sections.forEach((s, i) => {
    sectionHeader(`${code}${i + 1}`, s.title, s.where);
    fieldRow(`What short label should appear above “${s.title}”? Example: “Implementation”, “03 / In the workflow” or “Our approach”. Write “none” if you do not want a label.`);
    s.items.forEach((r) => (r.k === 'g' ? groupRow(r.label) : fieldRow(r.label)));
    doc.y += 6;
  });
}
const rowCount = (secs) => secs.reduce((n, s) => n + s.items.filter((r) => r.k === 'f').length, 0);

const SRC = '/home/gokul/ai-nativ/intelligence-landing/';
function grab(file, name) {
  const lines = fs.readFileSync(SRC + file, 'utf8').split('\n');
  const re = new RegExp(`^const ${name}(?::[^=]+)? = `);
  const i = lines.findIndex((l) => re.test(l));
  if (i < 0) throw new Error(`missing ${name} in ${file}`);
  let body = lines[i].replace(re, '');
  if (!/;\s*$/.test(body)) {
    let j = i + 1;
    body += '\n';
    while (!/^[\]}];\s*$/.test(lines[j])) body += lines[j++] + '\n';
    body += lines[j];
  }
  body = body.replace(/;\s*$/, '');
  return new Function('Files', 'GitBranch', 'ScanSearch', 'FileCheck2', 'FlaskConical', 'PauseCircle', `return (${body});`)();
}
// ---------- SHARED + HOME ----------
const navigationMenus = [
  ['Ascent', 'Find the AI opportunities worth pursuing.', ['Platform pillars', 'The Ascent Blueprint', 'FUND, PROVE and Non-fund', 'Example opportunities', 'Connected systems', 'VERTEX readiness and cost']],
  ['Implementation', 'Take one workflow from current state to governed delivery.', ['Before delivery starts', 'Implementing what you fund', 'Four-stage delivery path', 'Example workflow', 'Delivery roles', 'Value measurement']],
  ['Learn', 'Explore perspectives and practical applications.', ['Blogs', 'Case studies']],
  ['Governance & Trust', 'Accountability, evidence and reviewable decisions.', ['Governance for client initiatives', 'Responsibility matrix', 'Example initiative register', 'Information handling', 'Procurement questions']],
  ['About', 'Get to know AInatiV and our approach.', ['Our thesis', 'Operating principles', 'People and expertise']],
  ['Contact', 'Start with the decision you need to make.', ['Discuss a priority', 'Discuss governance', 'Ask a procurement question']],
];

const shared = [
  S('Top navigation bar', 'Every page',
    navigationMenus.map(([label, desc, subs]) => [
      g(`Menu: ${label}`),
      f('Menu name', label),
      f('Menu description', desc),
       subs.map((s, i) => f(`Navigation menu “${label}”: link ${i + 1} name`, s)),
    ]),
    g('Menu extras'),
    f('Button (top right)', 'Discuss a priority'),
    f('Mobile menu: first link in each menu', 'Overview'),
  ),
  S('Footer', 'Every page',
    f('Footer column 1 heading', 'Explore'),
    f('Footer column 1 link 1', 'Ascent'),
    f('Footer column 1 link 2', 'Implementation'),
    f('Footer column 1 link 3', '4A framework'),
    f('Footer column 2 heading', 'Learn'),
    f('Footer column 2 link 1', 'Opportunity patterns'),
    f('Footer column 3 heading', 'Company'),
    f('Footer column 3 link 1', 'About'),
    f('Footer column 3 link 2', 'Governance'),
    f('Footer column 4 heading', 'Connect'),
    f('Footer column 4 link 1', 'Contact'),
    f('Footer line', 'AInatiV helps enterprises turn AI opportunities into informed decisions and governed implementation.'),
  ),
];

const flowSources = ['Leadership intent', 'Interviews', 'Connected systems', 'Documents'];
const flowCalls = [['FUND', 'Ready to build'], ['PROVE', 'Close a gap first'], ['Non-fund', 'Wait, with a reason']];

const home = [
  S('Hero', 'Top of the page',
    f('Page title (browser tab)', 'AInatiV | From AI Ideas To Value'),
    f('Heading', 'From AI Ideas To Value'),
    f('Sub-heading', 'Identify the right opportunities, test the business case and take selected use cases into governed implementation.'),
    f('Button 1', 'Explore Ascent'),
    f('Button 2', 'Discuss an AI priority'),
  ),
  S('Ascent introduction', 'Below the hero',
    f('Label above heading', 'Ascent'),
    f('Heading', 'More AI ideas are not the answer. Better decisions are.'),
    f('Sub-heading', 'Ascent turns business context, potential use cases and available evidence into a prioritised portfolio. Review the assumptions, economics, readiness and ownership behind each next move.'),
    g('Diagram: how Ascent works'),
    f('Diagram label', 'Fig. 01 / How Ascent works'),
    f('Diagram caption', 'Evidence in. Decisions out. Proof after the build.'),
    flowSources.map((s, i) => f(`Diagram input ${i + 1}`, s)),
    f('Diagram top label (centre)', 'Discover'),
    f('Diagram bottom label (centre)', 'Decide'),
    flowCalls.map(([n, r], i) => [f(`Diagram output ${i + 1} name`, n), f(`Diagram output ${i + 1} note`, r)]),
    f('Diagram loop label', 'Deliver & prove: results return as evidence'),
    g('Four feature cards'),
    [['Opportunity portfolio', 'See the candidate opportunities and the decision each needs.'],
     ['Evidence panel', 'Make sources, assumptions and validation gaps visible.'],
     ['Economics view', 'Examine baseline, benefit hypothesis and delivery cost.'],
      ['Decision roadmap', 'Agree what to pursue, validate next or hold.']].map(([t, d], i) => [f(`Home Ascent feature card ${i + 1}: card title`, t), f(`Home Ascent feature card ${i + 1}: explanation of what the client sees or gets`, d)]),
  ),
  S('The 4A framework', 'Home, middle',
    f('Label above heading', 'The 4A framework'),
    f('Heading', 'One path. Five stages.'),
    f('Sub-heading', 'Enter at the stage that fits your maturity. Most begin with Assessment: discover what is true, what it is worth and whether the next stage should be funded.'),
    [['A0', 'Awareness', 'Executive fluency builds a shared language for AI.'],
     ['A1', 'Assessment', 'Ascent discovers and validates opportunities.'],
     ['A2', 'Alignment', 'Prioritise a validated portfolio and form AI pods.'],
     ['A3', 'Activation', 'Test a workflow through a working MVP.'],
      ['A4', 'Amplification', 'Scale delivery and track realised value.']].map(([c, n, d]) => [f(`4A framework stage ${c}: stage name`, n), f(`4A framework stage ${c}: what happens at this stage`, d)]),
  ),
  S('Implementation', 'Home, middle',
    f('Label above heading', 'Implementation'),
    f('Heading', 'Take selected use cases into delivery.'),
    f('Sub-heading', 'Align a business owner, define the baseline and test the workflow. Make the production decision with adoption, oversight and value measurement built into the plan.'),
     f('What we are asking you to confirm', 'For Step 1, please confirm whether the stage should be called “Scope” and whether the explanation should say “Agree owner, inputs and success measures.” If not, please provide the name and one-sentence explanation you want clients to see.'),
     f('Where this draft came from', 'We drafted these four stages from the implementation sequence in the agency meeting brief. The current wording was then written into the website implementation page as proposed copy. It is not a confirmed description of your services.'),
     [['Scope', 'Agree owner, inputs and success measures.'],
     ['Prototype & evaluate', 'Test the assisted step and human review.'],
     ['Integrate & govern', 'Make boundaries, access and exceptions explicit.'],
      ['Adopt & measure', 'Compare observed outcomes to the original case.']].map(([t, d], i) => [f(`Home implementation stage ${i + 1}: stage name`, t), f(`Home implementation stage ${i + 1}: what the client should understand about this stage`, d)]),
    g('Example workflow box'),
    f('Box title', 'Typical workflow'),
    f('Box first line', '// A decision before a deployment'),
     [['Current work', 'Map the baseline'], ['AI-supported step', 'Test the intervention'], ['Human review', 'Assign decision rights'], ['Evidence', 'Measure what changed']].map(([a, b], i) => [f(`Home workflow diagram line ${i + 1}: work area label`, a), f(`Home workflow diagram line ${i + 1}: explanation of what happens`, b)]),
    f('Box last line: label', 'Next move:'),
    f('Box last line: text', 'Pursue / Validate / Hold'),
  ),
  S('Learn: opportunity patterns', 'Home, middle',
    f('Label above heading', 'Learn'),
    f('Heading', 'Start with the work that matters.'),
    f('Sub-heading', 'These opportunity patterns highlight common workflow questions rather than client outcomes. Use them to explore potential opportunities, then validate the evidence, ownership and business case in your organisation.'),
    [['Opportunity pattern / Financial services', 'Document review', 'Where does reviewer effort go?', 'Examine source quality, exception handling, human sign-off and the baseline required to test the case.'],
     ['Opportunity pattern / Operations', 'Finance exceptions', 'Where does triage slow down?', 'Explore classification, supporting records, data access and human decision rights before a pilot.'],
     ['Opportunity pattern / Service', 'Knowledge retrieval', 'Can teams find the right answer?', 'Review knowledge quality, source references, escalation and the measure of value.']].map(([tag, t, q, b], i) => [
       g(`Home opportunity pattern ${i + 1}`), f(`Home opportunity pattern ${i + 1}: sector or scenario label`, tag), f(`Home opportunity pattern ${i + 1}: opportunity name`, t), f(`Home opportunity pattern ${i + 1}: question for the reader`, q), f(`Home opportunity pattern ${i + 1}: explanation`, b)]),
  ),
  S('People and oversight', 'Home, lower',
    f('Label above heading', 'People & oversight'),
    f('Heading', 'Know what supports the recommendation.'),
    f('Sub-heading', 'See the evidence, expose the assumptions and identify who owns the next decision.'),
    f('Question', 'How does governance fit?'),
    f('Answer', 'Assurance crosses every stage of the 4A path. Ownership, evidence and review points should be defined as work progresses. Learn more on the 4A framework.'),
  ),
  S('Closing call to action', 'Bottom of the page',
    f('Heading', 'Bring us the AI decision you need to make.'),
    f('Paragraph', 'A new opportunity, a stalled pilot or a backlog that needs prioritising: start with the work your organisation is trying to change.'),
  ),
];
// ---------- ASCENT + IMPLEMENTATION ----------
const A = 'Ascent.jsx';
const aChapters = grab(A, 'chapters');
const aPortfolio = grab(A, 'portfolio');
const aGroups = grab(A, 'opportunityGroups');
const aSystems = grab(A, 'systems');
const aOutputs = grab(A, 'outputs');
const aFaqs = grab(A, 'faqs');
const fOutcomes = grab('components/ui/features-01.tsx', 'outcomes');
const fPillars = grab('components/ui/features-01.tsx', 'features');

let scenarioNo = 0;
const scenarioRows = (group) => [
  f('Group heading', group.title),
  group.items.map((it) => {
    scenarioNo += 1;
    return [
      g(`Ascent opportunity example ${scenarioNo}`),
      f('Question (title)', it.title),
      f('Call badge', it.call),
      it.condition && f('Condition line', it.condition),
      it.stakeholders && f('Who it affects', it.stakeholders),
      f('Reason for the call', it.rationale),
      f('Next step', it.next),
      it.evidence.map(([lab, txt]) => f(`Evidence: ${lab}`, txt)),
    ];
  }),
];

const ascent = [
  S('Hero', 'Top of the page',
    f('Page title (browser tab)', 'Ascent | AInatiV'),
    f('Heading', 'Ascent'),
    f('Heading second line', 'AI use-case intelligence'),
    f('Sub-heading', 'Decide what AI to build. Prove what it returned. Help implement what you fund.'),
    f('Link', 'Discuss Ascent'),
    g('Example portfolio card'),
    f('Card bar: left', 'AInatiV / Ascent'),
    f('Card bar: right', 'Example portfolio readout'),
    f('Card heading', 'Fewer bets. Stronger reasons.'),
     aPortfolio.map(([t, call, reason], i) => [f(`Ascent portfolio example ${i + 1}: opportunity name`, t), f(`Ascent portfolio example ${i + 1}: why this opportunity needs this decision`, reason), f(`Ascent portfolio example ${i + 1}: decision badge (for example FUND, PROVE or Non-fund)`, call)]),
  ),
  S('The problem: three pillars', 'Below the hero',
    f('Heading', 'Ideas are abundant. Defensible decisions are not.'),
    f('Sub-heading', 'Pilots start on enthusiasm, Finance gets incomparable assumptions, Risk arrives late and workflow owners cannot confirm the baseline. Ascent connects interviews, systems and leadership intent into decisions the whole buying group can stand behind.'),
     fPillars.map((c, i) => [g(`Ascent problem pillar ${i + 1}`), f(`Ascent problem pillar ${i + 1}: short title`, c.title), f(`Ascent problem pillar ${i + 1}: explanation of the problem`, c.description), f(`Ascent problem pillar ${i + 1}: question the client should consider`, c.question)]),
  ),
  S('The Ascent Blueprint', 'Middle of the page',
    f('Heading', 'Four layers. One connected record.'),
    f('Sub-heading', 'Follow a recommendation back to the conversation, document or system record behind it, then forward into delivery.'),
    f('Side menu label', 'Platform layers'),
    f('Label above each layer\'s output', 'On the shared record'),
    aChapters.map((c, i) => [
      g(`Ascent blueprint layer ${i + 1}`),
      f('Layer name (side menu)', c.title),
       f(`Ascent blueprint layer ${i + 1}: main heading`, c.heading),
       f(`Ascent blueprint layer ${i + 1}: explanation of this layer`, c.body),
       c.questions.map((q, k) => f(`Ascent blueprint layer ${i + 1}: question ${k + 1} that this layer should answer`, q)),
      f('Output line', c.output),
      f('Diagram title', c.route),
      c.nodes.map((n, k) => f(`Diagram box ${k + 1}`, n)),
      f('Diagram note', c.note),
    ]),
  ),
  S('Outcomes: FUND, PROVE, Non-fund', 'Middle of the page',
    f('Heading', 'Fund the case. Not the enthusiasm.'),
    f('Sub-heading', 'Every call has a reason, an owner and a next step. These are decisions, not maturity levels.'),
    f('Label on each card\'s closing line', 'Next action'),
     fOutcomes.map((c, i) => [g(`Ascent decision outcome ${i + 1}`), f(`Ascent decision outcome ${i + 1}: outcome name`, c.title), f(`Ascent decision outcome ${i + 1}: short meaning`, c.meaning), f(`Ascent decision outcome ${i + 1}: explanation`, c.description), f(`Ascent decision outcome ${i + 1}: closing question`, c.question)]),
  ),
  S('Example opportunities', 'Middle of the page',
    f('Heading', 'The opportunity. The reason for the call.'),
    f('Sub-heading', 'The following scenarios demonstrate decision logic, not client results. Evidence labels describe the type of evidence each scenario would use.'),
    f('Label before "who it affects"', 'Who it affects:'),
    f('Label before the next step', 'Next step:'),
    aGroups.map(scenarioRows),
  ),
  S('Connected systems', 'Middle of the page',
    f('Heading', 'Evidence. Not a new estate.'),
    f('Sub-heading', 'Interviews explain what people experience. Systems show what the record supports: volume, frequency, cycle time, handoffs, exceptions, rework and data condition. Together they establish baselines a funded case can be measured against.'),
    f('Figure title', 'From connected context to decision evidence'),
    f('Figure label (right)', 'AInatiV / Ascent'),
    f('Figure caption', 'Differences between interviews and system records stay visible and are resolved before capital is committed.'),
    f('Paragraph above the list', 'Ascent is built to connect to the systems below as read-only evidence, with connections agreed for each engagement. This is a capability catalogue, not a partnership or endorsement list. Source systems remain under enterprise ownership and control; additional systems in these classes can be scoped where needed.'),
    aSystems.map(([t, d], i) => [g(`Connected systems category ${i + 1}`), f(`Connected systems category ${i + 1}: category name`, t), f(`Connected systems category ${i + 1}: systems or tools included`, d)]),
  ),
  S('VERTEX: readiness and cost', 'Middle of the page',
    f('Heading', 'Ready to ship? Worth owning?'),
    f('Sub-heading', 'VERTEX brings readiness, total cost of ownership and the factors behind a call into plain view. Strong value cannot compensate for an unclear legal basis or no way to measure success.'),
    g('Readiness column'),
    f('Column heading', 'Six readiness questions'),
    ['Does the data exist, and can the solution reach it?', 'Is there enough of it, with enough history?', 'Is it accurate and complete enough to rely on?', 'Is it in a form a solution can use, or only in heads and inboxes?', 'Is the enterprise allowed to use it for this purpose?', 'Can anyone measure whether the AI worked?'].map((q, i) => f(`VERTEX readiness check ${i + 1}: question about data or delivery readiness`, q)),
    f('Closing note', 'Readiness is only as strong as its weakest condition. Blockers have names and owners; they are not buried in an average.'),
    g('Cost column'),
    f('Column heading', '1-year / 3-year'),
    f('Paragraph', 'See build and data preparation, security work, cloud and run costs, monitoring, human review of exceptions, and ongoing model and prompt upkeep. The full cost of change, not just the launch quarter.'),
    [['Measured', 'Supported by verified records.'], ['Sample', 'Based on a defined subset, with limits visible.'], ['Estimated', 'Assumptions and directional sizing, open to challenge.']].map(([l, d], i) => [f(`Cost evidence type ${i + 1}: label`, l), f(`Cost evidence type ${i + 1}: what this label means`, d)]),
    f('Closing note', 'Unknown figures stay open. No invented precision to complete a cost line.'),
  ),
  S('After a FUND call', 'Middle of the page',
    f('Label', 'After a FUND call'),
    f('Link', 'How we implement what you fund'),
  ),
  S('One portfolio, one shared argument', 'Lower part of the page',
    f('Heading', 'One portfolio. One shared argument.'),
    f('Sub-heading', 'A record leadership can read, challenge and act on together, from the first funding decision to proof after release.'),
    g('Shared decision record card'),
    f('Card bar: left', 'AInatiV'),
    f('Card bar: right', 'Shared decision record'),
    f('Card heading', 'The next move, with its working.'),
    f('Card line 1', 'Opportunity portfolio'),
    f('Card line 2', 'Evidence and ownership costs'),
    f('Card line 3', 'Readiness and delivery proof'),
    f('Card tag 1', 'FUND'),
    f('Card tag 2', 'PROVE'),
    f('Card tag 3', 'Non-fund'),
    g('What the record contains'),
     aOutputs.map(([t, d], i) => [f(`Shared decision record output ${i + 1}: output name`, t), f(`Shared decision record output ${i + 1}: what the output contains or helps the client decide`, d)]),
    g('What each leader gets'),
    f('Heading', 'What each leader gets'),
    [['CEO, COO & business-unit leaders', 'Investment choices tied to the goals for this cycle.'], ['CIO, CTO, CDO & Heads of AI', 'One governed portfolio instead of scattered pilots.'], ['CFO & Finance', 'Honest evidence labels and a baseline for funded work.'], ['Risk, security & legal', 'Data permission and governance checked before funding.'], ['Functional owners', 'Opportunities drawn from their work, shaped with their teams and measured in terms they recognise.']].map(([r, d], i) => [f(`Ascent audience ${i + 1}: leadership group`, r), f(`Ascent audience ${i + 1}: value this group should receive`, d)]),
  ),
  S('Questions and answers', 'Lower part of the page',
    f('Heading', 'Which AI, where, and did it work?'),
    f('Sub-heading', 'For enterprises with competing AI initiatives, pilots that have not scaled or a need for a defensible view before committing capital. Built for CIOs, Heads of AI and transformation leads, and the Finance, Risk, procurement and functional leaders around them.'),
     aFaqs.map(([q, a], i) => [f(`Ascent FAQ ${i + 1}: client question`, q), f(`Ascent FAQ ${i + 1}: approved answer`, a)]),
  ),
  S('Closing call to action', 'Bottom of the page',
    f('Heading', 'Fund fewer bets. Know why. Prove what returned.'),
    f('Paragraph', 'Bring your priorities, workflows and open questions. Build a portfolio your leaders can stand behind.'),
    f('Button', 'Discuss Ascent'),
  ),
];

// ---------- IMPLEMENTATION ----------
const I = 'Implementation.jsx';
const iStages = grab(I, 'stages');
const iPrereq = grab(I, 'prerequisites');
const iRoles = grab(I, 'roles');

const implementation = [
  S('Hero', 'Top of the page',
    f('Page title (browser tab)', 'Implementation | AInatiV'),
    f('Label', 'AInatiV / Implementation'),
    f('Heading', 'Change the workflow. Prove the value.'),
    f('Sub-heading', 'Take a selected AI opportunity into everyday work. A clear owner, a bounded intervention and evidence at every decision.'),
    f('Link', 'Explore the delivery approach'),
    g('Before and after figure'),
    f('Figure label (left)', 'One workflow, rethought'),
    f('Figure label (right)', 'Illustrative example / Finance exception review'),
     f('Before-and-after workflow: label for the current process row', 'Current'),
    ['Find the records', 'Reconstruct the issue', 'Review and resolve'].map((t, i) => f(`Current step ${i + 1}`, t)),
     f('Before-and-after workflow: label for the proposed AI-assisted row', 'AI-assisted'),
    [['Assemble source evidence', 'Approved records only'], ['Draft a recommendation', 'Sources and uncertainty visible'], ['Human review and decision', 'Authority stays with finance']].map(([t, s], i) => [f(`AI-assisted step ${i + 1}`, t), f(`AI-assisted step ${i + 1} small note`, s)]),
    f('Figure note', 'The intervention changes how a case is prepared. It does not transfer accountability to AI.'),
  ),
  S('Before we begin', 'Below the hero',
    f('Label', '01 / Before we begin'),
    f('Heading', 'A sound starting point. Not a leap of faith.'),
    f('Sub-heading', 'Start with an opportunity worth testing. Make the conditions for delivery explicit before committing to a build.'),
    f('Side note', 'Not everything needs to be ready. The gaps do need to be known.'),
     iPrereq.map(([t, d], i) => [f(`Before delivery condition ${i + 1}: condition name`, t), f(`Before delivery condition ${i + 1}: what must be true or available`, d)]),
  ),
  S('From an Ascent FUND call', 'Middle of the page',
    f('Label', 'From an Ascent FUND call'),
    f('Heading', 'We help implement what you fund.'),
    f('Sub-heading', 'A decision is only as good as what happens next. AInatiV co-builds with your engineers, operators and owners, so the people who will run the solution are part of building it.'),
    f('Label: FUND', 'For FUND'),
    f('Paragraph: FUND', 'The case travels with the build. The baseline, readiness conditions, cost of ownership and success measures agreed at FUND become the implementation brief.'),
    f('Label: PROVE', 'For PROVE'),
    f('Paragraph: PROVE', 'The same discipline at smaller scale: a defined question, a short measured step and a clear answer that either moves the case to FUND or sets it aside with a reason.'),
  ),
  S('The delivery approach: four stages', 'Middle of the page',
    f('Label', '02 / The delivery approach'),
    f('Heading', 'Four stages. Evidence before the next step.'),
    f('Sub-heading', 'Each stage produces something useful and a decision. Progress is earned, not assumed.'),
    f('Label: what you leave with', 'What you leave with'),
    f('Label: decision gate', 'Decision gate'),
    iStages.map((s, i) => [
      g(`Implementation delivery stage ${i + 1}`),
      f('Stage name (tab)', s.title),
      f('Heading', s.heading),
      f('Paragraph', s.description),
       s.activities.map((a, k) => f(`Delivery stage ${i + 1} (${s.title}): activity ${k + 1}`, a)),
      f('What you leave with', s.output),
      f('Decision gate question', s.decision),
    ]),
  ),
  S('Example: finance exception review', 'Middle of the page',
    f('Label', '03 / In the workflow'),
    f('Heading', 'Finance exception review. From intake to a recorded decision.'),
    f('Sub-heading', 'An illustrative design, not a client case study or a claim of results. The exact boundaries would be agreed with your finance team.'),
    f('Figure label (left)', 'Example operating flow'),
    f('Figure key (blue)', 'Blue: assistance'),
    f('Figure key (amber)', 'Amber: human decision'),
    g('Step 1'),
     f('Workflow step 1: name of the first action', 'Receive the exception'),
     f('Workflow step 1: what happens when the case enters the process', 'A case enters the existing finance review queue with its transaction reference.'),
    f('Step tag', 'Existing process'),
    g('Step 2'),
     f('Workflow step 2: name of the input and scope check', 'Check the inputs'),
     f('Workflow step 2: what is checked before assistance is used', 'Check access, required records and whether the case is within the agreed scope.'),
    f('Exception box heading', 'If incomplete or out of scope'),
    f('Exception box text', 'Route to manual triage. Request missing evidence or assign a specialist before reconsidering assistance.'),
    f('Step tag', 'Rules and controls'),
    g('Step 3'),
     f('Workflow step 3: name of the AI-assisted action', 'Prepare the review'),
     f('Workflow step 3: what the AI assistance does', 'AI assembles permitted source records, suggests a classification and drafts a recommendation with references.'),
    f('Exception box heading', 'If evidence conflicts or the service fails'),
    f('Exception box text', 'Do not advance a recommendation. Send the case and available records to the manual review queue.'),
    f('Step tag', 'AI-assisted step'),
    g('Step 4'),
     f('Workflow step 4: name of the human decision', 'A finance reviewer decides'),
     f('Workflow step 4: what remains the human reviewer’s responsibility', 'The reviewer checks the sources and rationale. AI cannot approve a payment or post a ledger change.'),
    f('Choice 1 title', 'Accept or amend'),
    f('Choice 1 text', 'An authorised person takes the permitted action and records the rationale.'),
    f('Choice 2 title', 'Reject or escalate'),
    f('Choice 2 text', 'Return for investigation or refer to the named specialist. Keep the case open until an authorised decision.'),
    f('Step tag', 'Human decision'),
    g('Step 5'),
     f('Workflow step 5: name of the measurement and learning action', 'Record and learn'),
     f('Workflow step 5: what is recorded and reviewed afterwards', 'Capture the final action, source references, reviewer changes and elapsed effort. Review recurring issues before changing the workflow.'),
    f('Step tag', 'Audit and measurement'),
    g('Closing line'),
    f('Rule under the figure', 'Manual review remains available at every step. Changes to the assisted workflow require evaluation and approval before release.'),
  ),
  S('People and accountability', 'Middle of the page',
    f('Label', '04 / People and accountability'),
    f('Heading', 'A delivery team. Clear decision rights.'),
    f('Sub-heading', 'Agree named responsibilities and escalation routes at the start.'),
     iRoles.map(([n, r, d], i) => [g(`Implementation responsibility ${i + 1}`), f(`Implementation responsibility ${i + 1}: role name`, n), f(`Implementation responsibility ${i + 1}: one-line responsibility`, r), f(`Implementation responsibility ${i + 1}: fuller description of what this person or group does`, d)]),
  ),
  S('Evidence of value', 'Lower part of the page',
    f('Label', '05 / Evidence of value'),
    f('Heading', 'Expected is a hypothesis. Observed is the test.'),
    f('Sub-heading', 'For finance exception review, measure the whole workflow, including human effort and the cost of controls. No benefit is assumed in advance.'),
    g('Measurement table'),
    f('Table caption', 'Example measurement plan. Targets, sampling and review dates are agreed during scoping; observed results are collected during delivery.'),
    f('Table column 1 header', 'Measure'),
    f('Table column 2 header', 'Expected change to test'),
    f('Table column 3 header', 'Observed evidence to collect'),
     [['Effort and flow', 'Less time preparing a review, without moving work elsewhere.', 'Preparation and review time, queue age and rework against comparable baseline cases.'],
     ['Decision quality', 'More consistent, well-supported recommendations.', 'Source accuracy, missed issues, reviewer corrections and escalation outcomes.'],
     ['Adoption and control', 'Useful assistance within agreed boundaries.', 'Eligible cases using assistance, bypass reasons, control failures and user feedback.'],
      ['Net value', 'A worthwhile benefit after the full cost of delivery.', 'Validated capacity released against integration, model, support and oversight costs.']].map(([a, b, c], i) => [f(`Value measurement row ${i + 1}: what to measure`, a), f(`Value measurement row ${i + 1}: change to test`, b), f(`Value measurement row ${i + 1}: evidence to collect`, c)]),
    g('The owner\'s next decision'),
    f('Label', 'The owner\'s next decision'),
      [['Scale', 'Extend only when value, quality and operational readiness are supported by evidence.'], ['Adjust', 'Change the scope or intervention when the case is promising but the evidence is incomplete.'], ['Stop', 'Retain the existing process when benefits do not justify the cost or risk.']].map(([t, d], i) => [f(`Owner decision option ${i + 1}: decision name`, t), f(`Owner decision option ${i + 1}: when this decision should be used`, d)]),
  ),
  S('Closing call to action', 'Bottom of the page',
    f('Label', '06 / Start with the work'),
    f('Heading', 'One workflow. A considered next step.'),
    f('Paragraph', 'Bring the opportunity, the process owner and what you know today. Together, we can define what is worth testing.'),
    f('Button', 'Scope an implementation'),
  ),
];
// ---------- LEARN ----------
const Lf = 'Learn.jsx';
const lArticles = grab(Lf, 'articles');
const lCases = grab(Lf, 'cases');
const exampleNote = grab(Lf, 'exampleNote');

const learn = [
  S('Learn home: hero', '/learn',
    f('Page title (browser tab)', 'Learn | AInatiV'),
    f('Label', 'AInatiV / Learn'),
    f('Heading', 'Ideas, evidence and decisions for applied AI.'),
    f('Sub-heading', 'Perspectives to sharpen the question. Workflow examples to make the next step tangible.'),
    g('Side panel'),
    f('Panel label', 'Inside the library'),
    f('Panel link 1', '01 / Editorial notes'),
    f('Panel link 2', '02 / Example workflows'),
    f('Panel note', 'Read the reasoning. Examine the boundaries.'),
    g('Tabs and filters (on all Learn list pages)'),
    f('Tab 1', 'All'),
    f('Tab 2', 'Blog'),
    f('Tab 3', 'Case studies'),
    f('Filter label (home page)', 'Content type'),
  ),
  S('Learn home: perspectives', '/learn',
    f('Label', '01 / Perspectives'),
    f('Heading', 'A place to begin.'),
    f('Side text', 'Useful questions before consequential commitments.'),
    f('Tag on the featured note', 'Featured note / AI decisions'),
    f('Link on the featured note', 'Read the note'),
    f('Small line on notes', 'AInatiV'),
    f('Text after reading time', 'min read'),
    g('Diagram beside the featured note'),
    f('Diagram label (left)', 'Decision note / 01'),
    f('Diagram label (right)', 'Follow the evidence'),
    f('Diagram top box', 'An AI opportunity'),
    f('Diagram question label', 'Ask first'),
    f('Diagram question', 'What would justify the next move?'),
     [['Pursue', 'Scope the change'], ['Validate', 'Test an assumption'], ['Hold', 'Record the reason']].map(([a, b], i) => [f(`Decision diagram branch ${i + 1}: decision name`, a), f(`Decision diagram branch ${i + 1}: explanation of what happens next`, b)]),
    f('Diagram note', 'Three valid decisions. Not a maturity ladder.'),
  ),
  S('Learn home: example workflows', '/learn',
    f('Label', '02 / In the workflow'),
    f('Heading', 'Make the method tangible.'),
    f('Side text', exampleNote),
    f('Filter label', 'Industry'),
    f('Filter label', 'Problem'),
    f('Card top label', 'Example workflow'),
    f('Card step 1', 'Inputs'),
    f('Card step 2', 'Assistance'),
    f('Card step 3', 'Review'),
    f('Card link', 'Explore the dossier'),
    g('When no example matches the filters'),
    f('Heading', 'No examples match this combination.'),
    f('Paragraph', 'Try a different industry or problem, or explore all three workflows.'),
    f('Button', 'Reset workflow filters'),
  ),
  S('Learn: closing call to action', 'Bottom of every Learn page',
    f('Label', 'From reading to a reasoned next move'),
    f('Heading', 'Bring a question. Start with the work.'),
    f('Paragraph', 'Put these ideas in the context of your priorities, evidence and constraints.'),
    f('Link', 'Discuss an AI priority'),
  ),
  S('Blog index page', '/learn/blog',
    f('Label', 'AInatiV / Learn / Blog'),
    f('Heading', 'Notes for clearer decisions.'),
    f('Sub-heading', 'Authored perspectives on choosing, assessing and governing AI in real work.'),
    f('Section heading', 'The editorial notes.'),
    f('Filter label', 'Category'),
    f('Count line (singular / plural)', '3 editorial notes'),
  ),
  S('Case studies index page', '/learn/case-studies',
    f('Label', 'AInatiV / Learn / Case studies'),
    f('Heading', 'Case studies'),
    f('Sub-heading', exampleNote),
    f('Section heading', 'Explore the workflows.'),
    f('Count line (singular / plural)', '3 example workflows'),
  ),
  S('Labels on every blog article page', 'Blog article pages',
    f('Breadcrumb 1', 'Learn'),
    f('Breadcrumb 2', 'Blog'),
    f('Label above the heading', 'Editorial note / (category)'),
    f('Author line', 'By AInatiV'),
    f('Contents label', 'In this note'),
    f('Principle label', 'The central principle'),
    f('Evidence note label', 'Evidence note'),
    f('Link label to the case study', 'Put the principle in context / Example workflow'),
    f('Related section label', 'Continue the thinking'),
    f('Related section heading', 'Related insights.'),
    f('Related section link', 'All editorial notes'),
  ),
  lArticles.map((a, n) => S(`Blog article ${n + 1} of 3`, 'Blog article page',
    f('Category', a.category),
    f('Heading', a.title),
    f('Sub-heading (summary)', a.summary),
    f('Central principle', a.principle),
    a.sections.map(([t, d], i) => [g(`Section ${i + 1}`), f('Section heading', t), f('Section text', d)]),
    f('Evidence note', a.evidence),
  )),
  S('Labels on every case study page', 'Case study pages',
    f('Breadcrumb 1', 'Learn'),
    f('Breadcrumb 2', 'Case studies'),
    f('Label above the heading', 'Example workflow / (industry)'),
    f('Author line', 'AInatiV'),
    f('Disclosure label', 'Disclosure'),
    f('Disclosure text', 'This is an illustrative workflow, not a client engagement. No achieved outcome is represented.'),
    f('Page menu 1', 'The challenge'),
    f('Page menu 2', 'The approach'),
    f('Page menu 3', 'Evidence to collect'),
    f('Page menu 4', 'More workflows'),
    f('Workflow diagram label', 'Workflow anatomy / (problem)'),
    f('Workflow diagram caption', 'Assistance prepares. An authorised person decides.'),
    f('Workflow diagram step 3 label', '03 / Decision boundary'),
    f('Workflow diagram step 3 text', 'Human review'),
    f('Workflow diagram step 3 link', 'Review authority & exceptions'),
    f('Key questions heading', 'Key assessment questions'),
    f('Key question 1', 'Can the sources support the work?'),
    f('Key question 2', 'Where must a person decide?'),
    f('Key question 3', 'What would justify the next step?'),
    f('Challenge: label', '01 / The challenge'),
    f('Challenge: heading', 'Understand the work. Expose the risk.'),
    f('Approach: label', '02 / The approach'),
    f('Approach: heading', 'Bound the assistance. Keep the judgement.'),
    f('Human decision: label', 'The human decision / Proposed operating design'),
    f('Human decision: heading', 'Review is not optional.'),
    f('Human decision: tag on step 3', 'Check the evidence / Decide or amend'),
    f('Human decision: tag on step 4', 'If unresolved / Leave the assisted path'),
    f('Evidence: label', '03 / Evidence to collect'),
    f('Evidence: heading', 'A decision needs evidence. Not an assumed payoff.'),
    f('Next decision: label', 'The next decision'),
    f('Next decision: heading', 'What to establish next.'),
    f('More workflows: label', '04 / More workflows'),
    f('More workflows: heading', 'A different workflow. The same discipline.'),
    f('More workflows: link', 'All example workflows'),
    f('Perspective label', 'A relevant perspective'),
  ),
  lCases.map((c, n) => S(`Case study ${n + 1} of 3`, 'Case study page',
    f('Title (heading)', c.title),
    f('Industry', c.industry),
    f('Problem type', c.problem),
    f('Sub-heading (summary)', c.summary),
    f('The situation', c.situation),
    f('The challenge', c.challenge),
    f('The approach', c.approach),
     c.steps.map(([t, d], i) => [g(`Example workflow step ${i + 1}`), f(`Example workflow step ${i + 1}: step name`, t), f(`Example workflow step ${i + 1}: what happens in this part of the workflow`, d)]),
     c.evidence.map((e, i) => f(`Evidence to collect for this example workflow ${i + 1}`, e)),
    f('What to establish next', c.next),
  )),
  S('Page not found', 'Any unknown /learn address',
    f('Label', 'Learn / Not found'),
    f('Heading', 'This page is not in the library.'),
    f('Paragraph', 'Explore the editorial notes and example workflows instead.'),
    f('Link', 'Return to Learn'),
  ),
].flat();

// ---------- GOVERNANCE ----------
const Gf = 'Governance.jsx';
const gLayers = grab(Gf, 'layers');
const gResp = grab(Gf, 'responsibilities');
const gMeanings = grab(Gf, 'meanings');
const gQuestions = grab(Gf, 'questions');
const miniNotes = ['Define the work', 'Assign accountability', 'Show the basis', 'Apply judgement', 'Agree the next move'];

const governance = [
  S('Hero', 'Top of the page',
    f('Page title (browser tab)', 'Governance & Trust | AInatiV'),
    f('Label', 'AInatiV / Governance'),
    f('Heading', 'Make AI initiatives reviewable, owned and ready for a decision.'),
    f('Sub-heading', 'AInatiV helps structure an initiative inventory, clarify roles and review points, and connect evidence to the next decision.'),
    f('Button', 'Discuss governance'),
    g('Small figure: control register'),
    f('Figure label', 'The control register / Service model'),
    f('Figure heading', 'One initiative. A connected record.'),
     gLayers.map((l, i) => [f(`Governance record layer ${i + 1}: layer name`, l.name), f(`Governance record layer ${i + 1}: short description`, miniNotes[i])]),
    f('Figure note', 'A working structure for your initiatives. Not a software product or an assurance claim.'),
  ),
  S('The connected record', 'Below the hero',
    f('Label', '01 / The connected record'),
    f('Heading', 'Build the context. Layer by layer.'),
    f('Sub-heading', 'Follow one illustrative initiative through five connected layers. This is a service model, not a live register or a client record.'),
    f('Diagram label', 'Illustrative / Workflow review'),
    f('Diagram note', 'Scroll to follow the record, or select a layer.'),
    f('Label on each example box', 'In this example'),
    gLayers.map((l, i) => [
      g(`Governance connected record layer ${i + 1}`),
      f('Layer name', l.name),
      f('Layer value (side menu)', l.value),
      f('Heading', l.title),
      f('Paragraph', l.copy),
      f('Example text', l.detail),
      f('Closing question', l.question),
    ]),
  ),
  S('Responsibility', 'Middle of the page',
    f('Label', '02 / Responsibility'),
    f('Heading', 'Shared input. Explicit accountability.'),
    f('Sub-heading', 'An example allocation to discuss, not a universal approval chain. Agree named owners, decision rights and escalation routes for your scope.'),
    f('Table caption', 'Example responsibility matrix. A lead acts within its remit; multiple review leads do not replace a named decision owner.'),
    f('Table first header', 'Role / Responsibility'),
    ['Scope', 'Evidence', 'Review', 'Decision'].map((t, i) => f(`Table column ${i + 1} header`, t)),
     gResp.map(([r, d], i) => [f(`Responsibility matrix row ${i + 1}: role`, r), f(`Responsibility matrix row ${i + 1}: what this role is responsible for`, d)]),
    g('Key under the table'),
    Object.values(gMeanings).map((t, i) => f(`Key ${i + 1}`, t)),
  ),
  S('Example initiative register', 'Middle of the page',
    f('Label', '03 / A usable output'),
    f('Heading', 'Example initiative register'),
    f('Sub-heading', 'The workflow review above, captured as a single register entry.'),
    f('Table caption', 'Validate is an example recommendation, not authorisation to proceed.'),
     ['Initiative', 'Owner', 'Evidence', 'Review', 'Next move', 'Detail'].map((t, i) => f(`Initiative register table: heading for the ${t.toLowerCase()} column`, t)),
     ['Workflow review', 'Operations', 'Partial', 'Review required', 'Validate'].map((t, i) => f(`Example initiative register: ${['initiative name', 'accountable owner', 'evidence status', 'review status', 'recommended next move'][i]}`, t)),
    f('Button (closed)', 'View detail'),
    f('Button (open)', 'Hide detail'),
    f('Detail label', 'Supporting context'),
    f('Detail: Owner', 'Operations; confirm a named accountable person and decision authority.'),
    f('Detail: Evidence', 'Partial. Validate the workflow baseline, evaluation criteria and representative user feedback.'),
    f('Detail: Review', 'Business and security review required; questions and findings would inform the recommendation.'),
    f('Detail: Next move', 'Validate. Next action: confirm inputs with Operations before defining a bounded evaluation.'),
  ),
  S('Readiness', 'Middle of the page',
    f('Label', '04 / Readiness'),
    f('Heading', 'A gap needs a next action.'),
    f('Sub-heading', 'Make uncertainty workable. Connect each open question to an action, a proposed owner and the evidence needed for review.'),
    f('Box label', 'Structural example'),
    f('Box heading', 'Not ready is useful when you know why.'),
    f('Box paragraph', 'These are proposed actions for the same illustrative workflow review, not completed controls.'),
    f('Table caption', 'Example readiness plan. Owners and evidence requirements would be agreed during scoping.'),
     ['Gap', 'Action', 'Owner', 'Evidence'].map((t, i) => f(`Readiness plan table: heading for the ${t.toLowerCase()} column`, t)),
    [['Baseline unvalidated', 'Confirm current effort and rework.', 'Operations', 'Representative baseline sample'],
     ['Criteria undefined', 'Agree quality thresholds and stop conditions.', 'Business + technology', 'Evaluation criteria'],
     ['Input boundaries unclear', 'Review required inputs and restrictions.', 'Operations + security', 'Input inventory and review findings']].map((r, i) => [
       f(`Readiness plan gap ${i + 1}: unresolved gap`, r[0]), f(`Readiness plan gap ${i + 1}: action needed`, r[1]), f(`Readiness plan gap ${i + 1}: proposed owner`, r[2]), f(`Readiness plan gap ${i + 1}: evidence needed to close the gap`, r[3])]),
  ),
  S('Governance inside the decision', 'Middle of the page',
    f('Label', 'Governance in Ascent decisions'),
    f('Heading', 'Governance inside the decision.'),
    f('Sub-heading', 'Evidence is scoped to the engagement, and permitted use is part of every readiness call.'),
    f('Paragraph 1', 'Country and regional data-location and deployment requirements are addressed during scoping.'),
    f('Paragraph 2', 'Where lawful use is unclear, a use case does not move forward until it is resolved. Human oversight is designed around judgement, risk and regulatory needs.'),
  ),
  S('How AInatiV handles client information', 'Lower part of the page',
    f('Label', 'A separate conversation / Client information'),
    f('Heading', 'How AInatiV handles client information'),
    f('Paragraph 1', 'Discuss information-handling requirements before sharing sensitive material.'),
    f('Paragraph 2 (boundary note)', 'The service model above does not describe AInatiV’s internal controls.'),
    f('Label above the questions', 'Questions to discuss, not statements of internal practice'),
     gQuestions.map(([q, a], i) => [f(`Client information question ${i + 1}: question to discuss`, q), f(`Client information question ${i + 1}: proposed answer or information needed`, a)]),
  ),
  S('Procurement and review teams', 'Lower part of the page',
    f('Label', 'For procurement and review teams'),
    f('Heading', 'Request the information relevant to your review'),
    f('Paragraph', 'Tell us what your review needs to establish. Discuss the applicable requirements and what information can be provided for the proposed engagement.'),
    f('Link', 'Ask a procurement question.'),
    f('List label', 'Topics to request'),
     ['Engagement scope and responsibilities', 'Information-handling requirements', 'Security and risk review questions', 'Contractual and supplier review requirements', 'Evidence relevant to your assessment'].map((t, i) => f(`Procurement review topic ${i + 1}: topic name`, t)),
  ),
  S('Closing call to action', 'Bottom of the page',
    f('Label', 'Scope the governance work'),
    f('Heading', 'Start with the decision you need to make.'),
    f('Paragraph', 'Discuss your initiative inventory, ownership gaps and review needs. Agree a useful scope for the work.'),
    f('Button', 'Discuss governance'),
  ),
];

// ---------- ABOUT ----------
const Ab = 'About.jsx';
const abContrasts = grab(Ab, 'contrasts');
const abPrinciples = grab(Ab, 'principles');
const abWorking = grab(Ab, 'workingPrinciples');

const about = [
  S('Hero', 'Top of the page',
    f('Page title (browser tab)', 'About | AInatiV'),
    f('Label', 'AInatiV / About'),
    f('Heading', 'The people behind the decisions.'),
    f('Sub-heading', 'Better AI decisions begin with human judgement. With people willing to ask the difficult question, examine the evidence and take responsibility for the next move.'),
    f('Link', 'What guides the work'),
    g('Working brief card'),
    f('Card bar: left', 'AInatiV / Working brief'),
    f('Card bar: right', 'Our thesis'),
    f('Card heading', 'A decision is only as useful as what stands behind it.'),
     [['Evidence', 'A reason you can examine.'], ['Ownership', 'A responsibility made explicit.'], ['Value', 'A change worth making.']].map(([a, b], i) => [f(`Working brief principle ${i + 1}: principle name`, a), f(`Working brief principle ${i + 1}: short explanation`, b)]),
    f('Card note', 'The technology is part of the answer. It is not a substitute for the thinking.'),
  ),
  S('Why this approach', 'Below the hero',
    f('Label', '01 / Why this approach'),
    f('Heading', 'Close the gap between an idea and a decision.'),
    f('Sub-heading', 'AI work can lose its way long before delivery. Our response is to keep the problem, the evidence and the responsibility connected.'),
    f('Column header (left)', 'Where work goes wrong'),
    f('Column header (right)', 'How we approach it'),
    f('Label on each failure', 'The failure'),
    f('Label on each response', 'The response / Principle'),
     abContrasts.map((c, i) => [g(`About page comparison row ${i + 1}`), f(`About page comparison row ${i + 1}: problem or failure heading`, c.failure), f(`About page comparison row ${i + 1}: explanation of the problem`, c.detail)]),
  ),
  S('Our principles', 'Middle of the page',
    f('Label', '02 / Our principles'),
    f('Heading', 'Five principles. One way of thinking.'),
    f('Sub-heading', 'Not a formula that replaces judgement. A set of questions to return to as the work becomes more complex.'),
    f('Side menu label', 'What guides a decision'),
    f('Side menu note', 'The questions stay connected. The answers depend on your context.'),
    f('Label above each principle\'s question', 'The question to keep asking'),
    abPrinciples.map((p, i) => [
      g(`Principle ${i + 1}`),
      f('Principle name', p.title),
      f('Heading', p.heading),
      f('Paragraph', p.body),
      f('Question to keep asking', p.question),
      f('Closing line', p.support),
    ]),
  ),
  S('People and responsibility', 'Middle of the page',
    f('Label', '03 / People & responsibility'),
    f('Heading', 'Meet the people responsible for the work.'),
    f('Sub-heading', 'We can discuss relevant experience, the judgement the work calls for and how responsibility could be shared.'),
    g('Team members'),
    f('Team member: name', 'Nothing on the site yet. This block stays hidden until team details are added.'),
    f('Team member: role', 'Nothing on the site yet.'),
    f('Team member: short bio', 'Nothing on the site yet.'),
    f('Label above working principles', 'How we would work together'),
    f('Line under that label', 'Working principles to discuss when shaping an engagement.'),
    abWorking.map(([t, d], i) => [g(`Working principle ${i + 1}`), f('Title', t), f('Text', d)]),
  ),
  S('Closing call to action', 'Bottom of the page',
    f('Label', 'AInatiV / Start a conversation'),
    f('Heading', 'A useful first meeting starts with a real question.'),
    f('Paragraph', 'Bring the decision, the uncertainty or the problem you are trying to resolve. There is no need to arrive with a finished brief.'),
    f('Button', 'Meet the team'),
  ),
];

// ---------- CONTACT ----------
const contact = [
  S('Hero', 'Top of the page',
    f('Page title (browser tab)', 'Contact | AInatiV'),
    f('Label', 'AInatiV / Contact'),
    g('Standard version (/contact)'),
    f('Heading', 'Bring us the AI decision you need to make.'),
    f('Sub-heading', 'A new opportunity, a stalled pilot or a backlog that needs prioritising — tell us what the business is trying to change.'),
    g('Governance version (/contact?intent=governance)'),
    f('Heading', 'Discuss governance.'),
    f('Sub-heading', 'Start with the initiative, ownership and evidence needed for a reviewable decision.'),
    g('Procurement version (/contact?intent=procurement)'),
    f('Heading', 'Ask a procurement question.'),
    f('Sub-heading', 'Tell us what information you need to assess AInatiV as a supplier.'),
    g('Shown on all versions'),
    f('Caption', 'Start with the business. Not the technology.'),
  ),
  S('The brief form', 'Left side of the page',
    f('Label', '01 / Your brief'),
    f('Heading', 'A useful place to start.'),
    f('Sub-heading', 'Prepare a short brief for a conversation with AInatiV.'),
    f('Form note', 'All fields are required unless marked optional. This form prepares a brief; it does not send an enquiry.'),
    g('Form fields (all versions)'),
    f('Field 1 label', 'Name'),
    f('Field 2 label', 'Work email'),
    f('Field 3 label', 'Company'),
    f('Field 4 label', 'Role'),
    f('Word shown on optional fields', '(optional)'),
    g('Main question: standard version'),
    f('Field label', 'What is the AI decision you need to make?'),
    f('Field hint', 'Tell us what the business is trying to change, what is getting in the way and what a useful outcome would look like.'),
    g('Main question: governance version'),
    f('Field label', 'Which governance decision needs attention?'),
    f('Field hint', 'Tell us about the initiative, its owner, evidence gaps and the review or decision you need to prepare.'),
    g('Main question: procurement version'),
    f('Field label', 'What procurement information do you need?'),
    f('Field hint', 'Describe the policy, information-handling or procurement questions relevant to your review. Do not include sensitive records.'),
    g('Extra fields (standard and governance versions only)'),
    f('Field 6 label', 'Which workflow or team is involved?'),
    f('Field 7 label', 'Is there a timing or decision milestone?'),
    g('Below the form'),
    f('Small line', 'A moment to check your thinking.'),
    f('Button', 'Review enquiry'),
    f('Link', 'How this form handles your details'),
  ),
  S('Review screen', 'Shown after the form is filled',
    f('Label', '02 / Check your brief'),
    f('Heading', 'Review your enquiry'),
    f('Notice', 'Your enquiry has not been sent.'),
    f('Paragraph', 'Check the details below. You can edit your brief or copy it for sharing separately.'),
    f('Text for an empty answer', 'Not provided'),
    f('Button 1', 'Copy enquiry'),
    f('Button 1 while working', 'Copying...'),
    f('Button 2', 'Edit details'),
    f('Message after copying', 'Brief copied to your clipboard.'),
    f('Message if copying fails', 'Copy was unavailable. Select and copy the details below manually.'),
    f('Title line of the copied text', 'AInatiV enquiry brief'),
  ),
  S('The conversation ahead', 'Right side of the page',
    f('Label', 'The conversation ahead'),
    f('Heading', 'When you share an enquiry'),
    f('Sub-heading', 'A possible path to discuss, not a confirmation of submission or an agreed engagement.'),
    [['Senior review', 'A senior review would consider the decision, the business context and where support could be useful.'],
     ['A conversation about fit', 'If there is a potential fit, a conversation could clarify the problem, your priorities and the kind of support you need.'],
      ['Agree a next step', 'If both sides decide to continue, agree a useful next step together, with scope and responsibilities made clear.']].map(([t, d], i) => [g(`Contact conversation step ${i + 1}`), f(`Contact conversation step ${i + 1}: step name`, t), f(`Contact conversation step ${i + 1}: what happens`, d)]),
    f('Closing note', 'You do not need a finished business case. A clear question is a useful beginning.'),
  ),
  S('How this form handles your details', 'Bottom of the page',
    f('Label', 'About this form'),
    f('Heading', 'How this form handles your details'),
    f('Paragraph 1', 'The brief is held only in this page\'s temporary memory while you prepare and review it. This form does not send your details over the network or write them to cookies, local storage or a database. Leaving or reloading this page clears the brief.'),
    f('Paragraph 2', 'Choosing Copy enquiry writes the brief to your device\'s clipboard. That copy is outside this form and may remain after you leave the page. Only paste it somewhere you intend to share it. Your browser may independently offer autofill or remember entries according to your settings.'),
    f('Paragraph 3', 'Avoid including confidential, sensitive or personal information about other people. This explanation covers this form\'s behaviour; it is not a legal privacy policy.'),
  ),
];
// ---------- COVER + RENDER ----------
const PAGES = [
  ['S', 'Shared elements', 'Every page', shared],
  ['H', 'Home', 'Home page (/)', home],
  ['A', 'Ascent', '/ascent', ascent],
  ['I', 'Implementation', '/implementation', implementation],
  ['L', 'Learn', '/learn', learn],
  ['G', 'Governance & Trust', '/governance', governance],
  ['B', 'About', '/about', about],
  ['C', 'Contact', '/contact', contact],
];

pageBand('AInatiV', 'Website content, piece by piece', 'Content request');
{
  const y0 = doc.y;
  doc.font('Helvetica').fontSize(10).fillColor(ink).text(
    'This document goes through the website page by page and section by section. Under each section is the list of content we need from you: every heading, sub-heading, paragraph, button, card, list item, question, answer and table cell, each on its own line.',
    L, y0, { width: W, lineGap: 3 });
  doc.moveDown(1);
  const ly = doc.y;
  doc.font('Helvetica-Bold').fontSize(8).fillColor(muted).text('HOW TO READ EACH LINE', L, ly, { lineBreak: false });
  doc.y = ly + 18;
  [['Page', 'The black band at the top of each page, for example Home or Ascent.'],
   ['Section', 'The shaded bar, for example H3, with the section name and where it sits on the page.'],
    ['Each line', 'One piece of text we need, for example Heading, Sub-heading or Button.'],
   ['Repeated text', 'Text that appears in more than one place is listed once, where it first appears.']].forEach(([a, t]) => {
    const yy = doc.y;
    doc.font('Helvetica-Bold').fontSize(9).fillColor(navy).text(a, L, yy, { lineBreak: false });
    const hh = doc.font('Helvetica').fontSize(9).heightOfString(t, { width: W - 90, lineGap: 2 });
    doc.font('Helvetica').fontSize(9).fillColor(ink).text(t, L + 90, yy, { width: W - 90, lineGap: 2 });
    doc.y = yy + hh + 6;
  });
  doc.moveDown(0.8);
  const ky = doc.y;
  doc.font('Helvetica-Bold').fontSize(8).fillColor(muted).text('PAGES', L, ky, { lineBreak: false });
  doc.font('Helvetica-Bold').fontSize(8).fillColor(muted).text('SECTIONS', L + 250, ky, { lineBreak: false });
  doc.font('Helvetica-Bold').fontSize(8).fillColor(muted).text('TEXT ITEMS', L + 330, ky, { lineBreak: false });
  doc.y = ky + 18;
  let totalItems = 0;
  PAGES.forEach(([c, nme, , secs]) => {
    const yy = doc.y;
    const rc = rowCount(secs);
    totalItems += rc;
    doc.font('Helvetica-Bold').fontSize(9).fillColor(blue).text(c, L, yy, { lineBreak: false });
    doc.font('Helvetica-Bold').fontSize(9).fillColor(navy).text(nme, L + 24, yy, { lineBreak: false });
    doc.font('Helvetica').fontSize(9).fillColor(muted).text(String(secs.length), L + 250, yy, { lineBreak: false });
    doc.font('Helvetica').fontSize(9).fillColor(muted).text(String(rc), L + 330, yy, { lineBreak: false });
    doc.y = yy + 15;
  });
  const ty = doc.y + 2;
  doc.moveTo(L, ty).lineTo(L + 400, ty).strokeColor(line).lineWidth(0.8).stroke();
  doc.font('Helvetica-Bold').fontSize(9).fillColor(navy).text('Total', L + 24, ty + 6, { lineBreak: false });
  doc.font('Helvetica-Bold').fontSize(9).fillColor(navy).text(String(totalItems), L + 330, ty + 6, { lineBreak: false });
  console.log('items', totalItems);
}

PAGES.forEach(([c, nme, url, secs]) => renderPage(c, nme, url, secs));

const count = doc.bufferedPageRange().count;
for (let i = 0; i < count; i++) {
  doc.switchToPage(i);
  doc.page.margins.bottom = 0;
  doc.moveTo(L, doc.page.height - 47).lineTo(doc.page.width - L, doc.page.height - 47).strokeColor(line).lineWidth(0.8).stroke();
  doc.font('Helvetica').fontSize(8).fillColor(muted).text('AInatiV  /  Website content', L, doc.page.height - 39, { width: 300, lineBreak: false });
  doc.font('Helvetica').fontSize(8).fillColor(muted).text(`${i + 1} / ${count}`, doc.page.width - 105, doc.page.height - 39, { width: 51, align: 'right', lineBreak: false });
}
doc.end();
console.log(`${output} (${count} pages)`);
