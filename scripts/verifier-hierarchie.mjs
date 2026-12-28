import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const app=read('src/App.jsx'),css=read('src/heading-hierarchy.css'),rhythm=read('src/composition-axes.css'),au=read('src/AuGovernanceRegister.jsx'),pdf=read('src/pdf/renderReport.js');
// One shared layer, all visible levels, and the original editorial cover.
assert.ok(app.indexOf("import './heading-hierarchy.css'")>app.indexOf("import './composition-axes.css'"));
for(const level of ['h2','h3','h4','h5','h6'])assert.ok(css.includes(level));
for(const token of ['--amh-reading-h2','--amh-reading-h3','--amh-reading-h4','--amh-reading-h5','--amh-heading-jade','--amh-heading-bronze','--amh-heading-mark'])assert.ok(css.includes(token));
assert.ok(css.includes(':is(main#contenu[data-section],.reader)'));
assert.ok(css.includes('#opening-title')&&css.includes('main[data-section=home] #reading-guide-title'));
assert.ok(css.includes('dialog h2')&&css.includes('dialog h3')&&css.includes('dialog h4'));
assert.ok(css.includes('.framing-passage-title')&&css.includes('.au-chapter-heading'));
assert.match(css,/border-inline-start:3px solid var\(--amh-heading-mark\)/);
assert.match(css,/max-width:640px/);assert.match(css,/orientation:landscape/);
assert.match(css,/var\(--corps,1\)/);
assert.ok(rhythm.includes('--amh-section-gap:clamp(1.4rem')&&rhythm.includes('--amh-chapter-gap:clamp(2rem'));
assert.ok(au.includes('<h4>{tr(m.title,lang)}</h4>'),'Institutional entries are subordinate to H3 group headings');
assert.ok(pdf.includes('text(s.question,X,154,18,2,teal,width)')&&pdf.includes('15,3,teal,width-11'),'PDF hierarchy shares the jade/bronze identity');
const semanticFiles={'PageEvidence':4,'PageProfile':8,'PageMobility':4,'PageGovernance':6,'PageData':13,'PageAtlas':1,'PageGlossary':1};
for(const [file,count] of Object.entries(semanticFiles)){
 assert.equal((read('src/'+file+'.jsx').match(/<h[345] className="surtitre amh-subheading/g)||[]).length,count,file+' genuine subheading inventory');
}
// A Hub formulation must retain the heading level without implying a verbatim quote.
assert.doesNotMatch(read('src/PageEvidence.jsx'),/<blockquote[^>]*citation-examinee/);
assert.match(read('src/PageEvidence.jsx'),/<div className="citation-examinee[^"]*"><h2 className="claim-assertion-title">/);
assert.ok(read('src/PageLibrary.jsx').includes('<h3 className={`library-reference-title'));
assert.ok(css.includes('details.editorial-depth,details.comparison-values-register,details.author-works-annex,details.bilateral-explore'));
assert.ok(read('index.html').includes('#secours h4,#secours h5,#secours h6'));
assert.ok(read('src/pdf/reports.js').includes('subheadings:Object.fromEntries')&&pdf.includes('lines(titleRows,12.5,2,teal'));
console.log('37 repères documentaires promus au niveau sémantique adapté ; annexes, tables, secours statique et sous-titres PDF contrôlés.');
console.log('Hiérarchie H2–H6, titres de groupe/entrée, couverture conservée, mobile/pays et PDF contrôlés.');
