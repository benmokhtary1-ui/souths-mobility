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
console.log('Hiérarchie H2–H6, titres de groupe/entrée, couverture conservée, mobile/pays et PDF contrôlés.');
