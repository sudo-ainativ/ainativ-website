const fs = require('fs');
const PDFDocument = require('/home/gokul/.tmp/opencode/pdf-renderer/node_modules/pdfkit/js/pdfkit.js');

const root = __dirname;
const source = fs.readFileSync(`${root}/WEBSITE-REFERENCE-REPORT.md`, 'utf8');
const output = `${root}/AInatiV-Website-Reference-Report.pdf`;
const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 62, bottom: 62, left: 54, right: 54 },
  bufferPages: true,
  info: { Title: 'AInatiV | Website References and Recommendations', Author: 'AInatiV', Subject: 'Documented website references and recommendations for the AInatiV website' }
});
doc.pipe(fs.createWriteStream(output));

const ink = '#182233';
const navy = '#07111F';
const blue = '#1257FF';
const muted = '#536276';
const line = '#D5DEE8';
const contentWidth = doc.page.width - 108;
const bottom = doc.page.height - 67;

function newPageIfNeeded(height) {
  if (doc.y + height > bottom) doc.addPage();
}

function text(value, options = {}) {
  const { font = 'Helvetica', size = 10, color = ink, after = 8, indent = 0, link } = options;
  doc.font(font).fontSize(size).fillColor(color);
  const width = contentWidth - indent;
  const height = doc.heightOfString(value, { width, lineGap: 3 });
  newPageIfNeeded(height + after);
  doc.font(font).fontSize(size).fillColor(color).text(value, 54 + indent, doc.y, { width, lineGap: 3, link });
  doc.y += after;
}

function inline(value) {
  return value.replace(/\*\*/g, '').replace(/`/g, '').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)');
}

const lines = source.split('\n');
for (let i = 0; i < lines.length; i++) {
  const raw = lines[i].trim();
  if (!raw) continue;
  if (i === 0) {
    doc.rect(0, 0, doc.page.width, 14).fill(blue);
    text('AINATIV  /  RESEARCH NOTES', { font: 'Helvetica-Bold', size: 9, color: blue, after: 13 });
    text(raw.slice(2), { font: 'Helvetica-Bold', size: 26, color: navy, after: 14 });
    continue;
  }
  if (raw.startsWith('## ')) {
    newPageIfNeeded(60);
    doc.moveDown(.8);
    doc.moveTo(54, doc.y).lineTo(54 + contentWidth, doc.y).strokeColor(line).lineWidth(.8).stroke();
    doc.y += 14;
    text(inline(raw.slice(3)), { font: 'Helvetica-Bold', size: 16, color: navy, after: 11 });
  } else if (raw.startsWith('### ')) {
    newPageIfNeeded(55);
    doc.moveDown(.45);
    text(inline(raw.slice(4)), { font: 'Helvetica-Bold', size: 12.5, color: blue, after: 8 });
  } else if (/^\d+\. /.test(raw)) {
    text(inline(raw), { size: 9.8, after: 7, indent: 11 });
  } else if (raw.startsWith('- ')) {
    text(`•  ${inline(raw.slice(2))}`, { size: 9.8, after: 6, indent: 11 });
  } else {
    const url = /^\*\*Pages? cited:\*\* \[([^\]]+)\]\((https?:\/\/[^)]+)\)/.exec(raw);
    text(inline(raw), { size: 10, color: raw.startsWith('**Research provenance') ? muted : ink, after: 9, link: url ? url[2] : undefined });
  }
}

const pages = doc.bufferedPageRange().count;
for (let i = 0; i < pages; i++) {
  doc.switchToPage(i);
  doc.page.margins.bottom = 0;
  doc.moveTo(54, doc.page.height - 47).lineTo(doc.page.width - 54, doc.page.height - 47).strokeColor(line).lineWidth(.8).stroke();
  doc.font('Helvetica').fontSize(8).fillColor(muted).text('AInatiV  /  Working research report', 54, doc.page.height - 39, { width: 300, lineBreak: false });
  doc.font('Helvetica').fontSize(8).fillColor(muted).text(`${i + 1} / ${pages}`, doc.page.width - 105, doc.page.height - 39, { width: 51, align: 'right', lineBreak: false });
}
doc.end();
console.log(`${output} (${pages} pages)`);
