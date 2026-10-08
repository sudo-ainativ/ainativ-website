const PDFDocument = require('/home/gokul/.tmp/opencode/pdf-renderer/node_modules/pdfkit/js/pdfkit.js');
const fs = require('fs');

const out = '/home/gokul/ai-nativ/AI-NatiV-Full-Brand-Book-v2.pdf';
const doc = new PDFDocument({ size: 'A4', margins: { top: 0, bottom: 0, left: 0, right: 0 }, bufferPages: true, info: { Title: 'AI NatiV Brand Book', Author: 'AI NatiV', Subject: 'Visual identity and brand rules' } });
doc.pipe(fs.createWriteStream(out));
const W = doc.page.width, H = doc.page.height, L = 52, R = W - 52, CW = R - L;
const C = { navy:'#07111F', ink:'#182233', muted:'#5B6878', paper:'#F2F6FA', white:'#FFFFFF', teal:'#075B4C', bright:'#1257FF', tealDark:'#075B4C', blue:'#1257FF', green:'#0B754C', line:'#D6DFE8', pale:'#E7EEF8', warm:'#EEF3F8', rust:'#A66A5D', gold:'#C39542' };
const serif='Times-Italic', sans='Helvetica', bold='Helvetica-Bold', mono='Courier';
function rect(x,y,w,h,fill,stroke=null,lw=1){doc.save();if(fill)doc.fillColor(fill).rect(x,y,w,h).fill();if(stroke)doc.lineWidth(lw).strokeColor(stroke).rect(x,y,w,h).stroke();doc.restore()}
function line(x1,y1,x2,y2,c=C.line,lw=1){doc.save().strokeColor(c).lineWidth(lw).moveTo(x1,y1).lineTo(x2,y2).stroke().restore()}
function t(v,x,y,o={}){doc.font(o.font||sans).fontSize(o.size||10).fillColor(o.color||C.ink).text(v,x,y,{width:o.width||CW,lineGap:o.lineGap||2,align:o.align||'left',characterSpacing:o.characterSpacing||0});return doc.y}
function label(v,x,y,color=C.tealDark){t(v.toUpperCase(),x,y,{font:mono,size:7.5,color,characterSpacing:.9})}
function header(n,name,dark=false){label(`${String(n).padStart(2,'0')} / ${name}`,L,42,dark?C.bright:C.tealDark);t('AInatiV',R-80,39,{font:bold,size:10,color:dark?C.white:C.navy,width:80,align:'right'});}
function footer(n,dark=false){line(L,H-42,R,H-42,dark?'#315064':C.line,.7);label('AINATIV / BRAND BOOK',L,H-32,dark?C.bright:C.muted);t(String(n).padStart(2,'0'),R-25,H-34,{font:mono,size:8,color:dark?C.white:C.ink,width:25,align:'right'})}
function title(v,y=88,color=C.navy){return t(v,L,y,{font:bold,size:29,color,width:CW,lineGap:-2,characterSpacing:-.5})}
function body(v,x,y,w,size=10,color=C.ink){return t(v,x,y,{size,color,width:w,lineGap:3})}
function bullet(v,x,y,w,color=C.ink){rect(x,y+4,5,5,color);return body(v,x+14,y,w-14,9,color)+7}
function swatch(x,y,w,h,color,name,hex,dark=false){rect(x,y,w,h,color);t(name,x,y+h+12,{font:mono,size:8,color:dark?C.white:C.ink,width:w});t(hex,x,y+h+27,{font:mono,size:8,color:dark?C.bright:C.muted,width:w})}
function page(n,name,bg=C.white,dark=false){doc.addPage();rect(0,0,W,H,bg);header(n,name,dark)}
function card(x,y,w,h,tag,head,copy,fill=C.white,border=C.line,tc=C.tealDark){rect(x,y,w,h,fill,border);label(tag,x+16,y+17,fill===C.navy?C.bright:tc);t(head,x+16,y+44,{font:bold,size:16,color:fill===C.navy?C.white:C.navy,width:w-32,lineGap:0});body(copy,x+16,y+80,w-32,9,fill===C.navy?'#C8D8DF':C.muted)}

// Cover
rect(0,0,W,H,C.navy); label('AINATIV / VISUAL IDENTITY',L,50,C.bright); t('BRAND BOOK / V2',R-120,47,{font:mono,size:8,color:'#B9CBD3',width:120,align:'right'});
t('From AI Ideas\nTo Value.',L,158,{font:bold,size:45,color:C.white,width:300,lineGap:-3}); t('A fully fledged identity system for enterprise AI use-case intelligence and investment decisions.',L,410,{size:13,color:'#B9CBD3',width:260,lineGap:4});
// cover visual
const cx=430,cy=495; doc.save().strokeColor('#1B5360').lineWidth(1).ellipse(cx-115,cy-115,230,230).stroke().ellipse(cx-74,cy-74,148,148).stroke().restore();
for(const [x,y] of [[345,485],[402,408],[477,468],[510,390],[492,548]]){doc.save().fillColor(C.bright).circle(x,y,4).fill().restore()}
line(347,485,402,408,'#55E3CA',.8);line(403,408,477,468,'#55E3CA',.8);line(478,468,510,390,'#55E3CA',.8);line(478,468,492,548,'#55E3CA',.8);
rect(366,590,156,58,C.white);label('DECISION STATE / 03',382,605,C.tealDark);t('Pursue',382,621,{font:bold,size:17,color:C.navy});
line(L,H-52,R,H-52,'#315064');label('INTERNAL WORKING EDITION / 20.09.26',L,H-40,C.bright);label('AI USE-CASE INTELLIGENCE',R-200,H-40,C.bright);

// 1 idea
page(1,'The idea');title('From AI ideas\nto value.');body('AInatiV helps enterprises build the intelligence to understand their AI use cases today and make the investment decision next.',L,177,390,12,C.muted);line(L,240,R,240);
card(L,275,155,185,'01 / START','Start with work','People, process and context before technology.',C.navy,C.navy);card(L+172,275,155,185,'02 / SHOW','Show the evidence','Make assumptions and gaps visible before commitment.',C.warm,C.line);card(L+344,275,155,185,'03 / RESOLVE','Resolve to action','Every story ends with an owner and a next move.',C.white,C.line);
label('CREATIVE IDEA',L,520);t('The organisation comes into focus.',L,548,{font:serif,size:31,color:C.navy,width:430});body('Every page starts with a real business situation: people, teams, a workflow or a decision. Fine teal evidence paths reveal what leadership needs to see. The picture becomes more precise as the visitor advances.',L,610,385,11,C.muted);footer(1);

// 2 wordmark
page(2,'Wordmark');title('The wordmark.');body('The approved spelling is exactly AInatiV. Keep the capitalization and spacing intact. The feather mark is the primary recognisable symbol and may stand alone for favicons, app icons and social avatars.',L,135,410,11,C.muted);
rect(L,210,CW,185,C.paper);t('AInatiV',L+35,247,{font:bold,size:62,color:C.navy,characterSpacing:-3});rect(L+35,335,26,4,C.teal);t('From AI Ideas To Value',L+37,330,{font:mono,size:10,color:C.tealDark});label('PRIMARY LOCKUP / DARK INK ON PAPER',L+35,355,C.tealDark);
rect(L,430,246,106,C.navy);t('AInatiV',L+24,454,{font:bold,size:36,color:C.white,characterSpacing:-2});label('DARK BACKGROUND / LIGHT VERSION',L+24,510,C.bright);
rect(L+264,430,235,106,C.white,C.line);t('AInatiV',L+24+264,454,{font:bold,size:36,color:C.blue,characterSpacing:-2});label('WEB / ELECTRIC BLUE VERSION',L+288,510,C.navy);
label('CLEAR SPACE',L,590);t('Keep the height of the “A” clear around the wordmark on every side.',L,617,{size:11,color:C.muted,width:300});rect(380,575,120,80,null,C.teal,1);t('AI NatiV',391,619,{font:bold,size:17,color:C.navy});line(367,575,367,655,C.teal);line(513,575,513,655,C.teal);footer(2);

// 3 colour
page(3,'Colour');title('A signal system.');body('Electric blue is intelligence. Deep forest green is value and growth. Deep teal is trust and operations. Dark navy holds the system together; cool white creates room for decisions.',L,135,440,11,C.muted);
swatch(L,230,118,170,C.blue,'Electric blue','#1257FF');swatch(L+130,230,118,170,C.green,'Forest green','#0B754C');swatch(L+260,230,118,170,C.teal,'Deep teal','#075B4C');swatch(L+390,230,109,170,C.navy,'Dark navy','#07111F');
rect(L,470,CW,92,C.paper,C.line);label('SURFACE RATIO',L+20,490);t('65%',L+20,512,{font:bold,size:28,color:C.navy});t('light surfaces',L+83,522,{font:mono,size:8,color:C.muted});t('35%',L+215,512,{font:bold,size:28,color:C.navy});t('dark surfaces',L+278,522,{font:mono,size:8,color:C.muted});t('Use dark surfaces for opening, major decision beats and closing invitation.',L+20,548,{size:9,color:C.muted,width:410});
label('USAGE',L,620);bullet('Navy-on-white and white-on-navy for primary copy.',L,650,215);bullet('Teal is emphasis and signal, not body text.',L,680,215);bullet('Do not import Skan purple, June pastels or Foaster forest.',L+255,650,235);bullet('Keep line, paper and muted tones quiet.',L+255,680,235);footer(3);

// 4 typography
page(4,'Typography',C.paper);title('A voice with weight.');body('The typographic system pairs a clear grotesk with a restrained editorial serif and sparse mono labels for evidence, stages and decision states.',L,135,440,11,C.muted);
label('PRIMARY / GROTESK',L,225);t('Where AI creates value.',L,252,{font:bold,size:35,color:C.navy,width:430,characterSpacing:-1.2});line(L,315,L+445,315);
label('EDITORIAL / SERIF',L,350);t('What matters next.',L,377,{font:serif,size:39,color:C.navy,width:430});
label('EVIDENCE / MONO',L,470);t('EVIDENCE / 03 / READY',L,497,{font:mono,size:14,color:C.tealDark,width:430,characterSpacing:.4});
rect(360,210,140,320,C.navy);label('SCALE',380,232,C.bright);t('H1',380,275,{font:bold,size:28,color:C.white});t('42–49 px',380,312,{font:mono,size:10,color:C.bright});t('H2',380,370,{font:bold,size:22,color:C.white});t('29–31 px',380,402,{font:mono,size:10,color:C.bright});t('BODY',380,460,{font:bold,size:15,color:C.white});t('16.5–17 px',380,487,{font:mono,size:10,color:C.bright});footer(4);

// 5 composition
page(5,'Composition');title('Dark conviction.\nLight precision.');body('A cinematic opening earns attention. Light, spacious sections make a complex offer easy to follow. Large evidence visuals carry the explanation.',L,145,390,11,C.muted);
rect(L,250,CW,215,C.navy);label('DARK / CONVICTION',L+20,270,C.bright);t('Make the decision\nyour business can defend.',L+20,335,{font:bold,size:26,color:C.white,width:260,lineGap:-2});
// fine path
line(340,395,420,322,C.bright,1);line(420,322,480,376,C.bright,1);doc.save().fillColor(C.bright).circle(340,395,4).fill().circle(420,322,4).fill().circle(480,376,4).fill().restore();
rect(L,493,CW,150,C.white,C.line);label('LIGHT / CLARITY',L+20,513);t('One dominant visual.\nOne clear claim.',L+20,558,{font:bold,size:24,color:C.navy,width:260,lineGap:-2});body('Use real screens or explicitly labelled sample outputs. Never hide the proposition in a tiny laptop frame.',L+300,534,180,10,C.muted);
label('COMPOSITION RULE',L,690);t('Hero → evidence → method → delivery → trust → invitation',L,716,{font:mono,size:11,color:C.tealDark,width:CW});footer(5);

// 6 imagery
page(6,'Image direction');title('Show people doing\nreal work.');body('The lead proposal is Skan-aligned but ownable: real enterprise settings, Indian workplaces represented naturally, and subtle analytical overlays that reveal workflow context.',L,140,420,11,C.muted);
// visual frames
rect(L,250,285,245,C.navy);rect(L+18,268,249,209,'#163449'); // abstract photo field
for(let i=0;i<4;i++){rect(L+40+i*49,392-(i%2)*28,30,78+(i%2)*28,['#7C9AA5','#A9C6C2','#557A89','#D8E7E0'][i])};line(L+32,440,L+243,335,C.bright,1);line(L+32,440,L+220,452,C.bright,1);label('REAL ENTERPRISE SCENE',L+20,520);
rect(L+315,250,184,245,C.paper,C.line);label('ANALYTICAL OVERLAY',L+334,270);t('Evidence',L+334,321,{font:bold,size:21,color:C.navy});line(L+334,347,L+455,347,C.teal);t('Readiness',L+334,385,{font:bold,size:21,color:C.navy});line(L+334,411,L+455,411,C.blue);t('Value',L+334,449,{font:bold,size:21,color:C.navy});label('SUBTLE / PURPOSEFUL',L+334,520,C.tealDark);
label('DO',L,585);bullet('Commission one hero scene with derivatives for assessment, implementation and governance.',L,615,220);bullet('Use real founders and delivery leaders on About.',L,650,220);label('DO NOT',L+270,585,C.rust);bullet('Use generic AI brains or unrelated stock photography.',L+270,615,220,C.rust);bullet('Reuse competitor screenshots as public assets.',L+270,650,220,C.rust);footer(6);

// 7 Ascent output
page(7,'Ascent output',C.navy,true);title('Make the method visible.',92,C.white);body('Ascent is a guided assessment that turns context, opportunities, evidence and readiness into a prioritised portfolio with a clear next decision.',L,145,420,11,'#C8D8DF');
rect(L,230,CW,310,C.paper);label('ILLUSTRATIVE ASCENT OUTPUT',L+18,250,C.tealDark);t('Opportunity portfolio',L+18,281,{font:bold,size:19,color:C.navy});line(L+18,315,R-18,315);
const rows=[['01','Document review assistant','Strong evidence','Pursue',C.teal],['02','Service knowledge retrieval','Validate first','Validate',C.gold],['03','Exception handling copilot','Readiness gap','Hold',C.rust]];rows.forEach((r,i)=>{const y=337+i*48;line(L+18,y+34,R-18,y+34,C.line);t(r[0],L+18,y+8,{font:mono,size:8,color:C.muted});t(r[1],L+55,y+5,{font:bold,size:10,color:C.navy,width:190});t(r[2],L+260,y+6,{font:mono,size:8,color:C.muted,width:100});t(r[3],R-95,y+6,{font:mono,size:8,color:r[4],width:78,align:'right'});});
rect(L+18,485,CW-36,38,C.pale);label('OUTPUT PRINCIPLE',L+30,499,C.tealDark);t('Evidence + economics + readiness + ownership = next decision',L+150,497,{font:mono,size:8,color:C.navy,width:290});
label('TRUTH RULE',L,590,C.bright);body('Use “Illustrative Ascent output” or “Example assessment view” until anonymised client material is approved. Never manufacture a SaaS dashboard or guaranteed return.',L,618,420,11,'#C8D8DF');footer(7,true);

// 8 motion
page(8,'Motion');title('Three motion systems.\nNo decorative effects.');body('Motion should explain a change, then resolve into a stable frame. All information remains available without motion, on mobile and under reduced-motion settings.',L,140,440,11,C.muted);
const motion=[['01','CINEMATIC RESOLVE','Home hero','Scattered evidence paths resolve into pursue / validate / hold. 6–8 seconds, then pause.'],['02','PINNED DECISION CHAPTERS','Ascent','One visual stays pinned while context, evidence, economics and decision advance.'],['03','LAYERED GOVERNANCE REVEAL','Governance & Trust','Ownership, evidence and review cards rise into place as the story progresses.']];motion.forEach((m,i)=>{const y=238+i*125; t(m[0],L,y,{font:bold,size:25,color:C.teal});label(m[1],L+58,y+3);t(m[2],L+58,y+25,{font:bold,size:16,color:C.navy});body(m[3],L+58,y+53,380,9,C.muted);line(L+58,y+105,R,y+105,C.line)});label('MOTION RULES',L,640);bullet('Transform and opacity where possible. No layout shift.',L,670,220);bullet('No autoplay sound. Video has controls and captions.',L+260,670,220);footer(8);

// 9 page architecture
page(9,'Page architecture');title('One system. Seven jobs.');body('Each page has a distinct commercial role while sharing the same visual language.',L,135,420,11,C.muted);const pages=[['01','Home','Earn the shortlist','Cinematic hero → evidence → invitation'],['02','Ascent','Make the offer tangible','Large labelled sample outputs'],['03','Implementation','Make delivery believable','Workflow, prototype, review points'],['04','Governance & Trust','Route procurement to facts','Registers, roles, evidence'],['05','Use Cases','Help buyers recognise work','Readable workflow stories'],['06','About','Show accountable judgement','Real people, editorial portraiture'],['07','Contact','Start a useful conversation','Quiet form, clear next step']];pages.forEach((p,i)=>{const y=210+i*54;label(p[0],L,y,C.tealDark);t(p[1],L+42,y-2,{font:bold,size:14,color:C.navy,width:145});t(p[2],L+194,y-2,{font:mono,size:8,color:C.tealDark,width:145});t(p[3],L+342,y-2,{size:9,color:C.muted,width:157});line(L,y+28,R,y+28,C.line)});footer(9);

// 10 voice and rules
page(10,'Voice and rules',C.navy,true);title('Truth is part of\nthe identity.',92,C.white);body('Strong design can express a true proposition brilliantly. It cannot replace the truth required for enterprise credibility.',L,150,420,12,'#C8D8DF');label('SAY',L,255,C.bright);body('“Which AI opportunities deserve investment?”',L,284,210,13,C.white);label('NOT',L+270,255,'#E4A797');body('“Unlock limitless AI potential.”',L+270,284,210,13,'#E4A797');line(L,345,R,345,'#315064');const rules=['No invented customer logos, results or certifications.','No fictional product screens or decorative dashboards.','Governance service ≠ AI NatiV’s own security facts.','Every animation must work without motion.'];rules.forEach((r,i)=>{label(String(i+1).padStart(2,'0'),L,385+i*53,C.bright);body(r,L+38,383+i*53,400,11,C.white)});line(L,H-135,R,H-135,'#315064');t('Make the next decision visible.',L,H-106,{font:serif,size:29,color:C.white});footer(10,true);

const range=doc.bufferedPageRange();for(let i=0;i<range.count;i++){doc.switchToPage(i);}
doc.end();
console.log(out);
