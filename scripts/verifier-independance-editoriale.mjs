import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {EDITORIAL_INDEPENDENCE} from '../src/data/projectIdentity.js';
import {htmlFor,pages,langs} from './seo-pages.mjs';
import {renderReport} from '../src/pdf/renderReport.js';
import {buildReport} from '../src/pdf/reports.js';

const template=readFileSync('index.html','utf8');
const app=readFileSync('src/App.jsx','utf8');
const note=readFileSync('src/ProjectAnalysis.jsx','utf8');
const about=readFileSync('src/PageAbout.jsx','utf8');
const dossier=readFileSync('src/PdfCountryDossier.jsx','utf8');
assert.ok(app.includes('founder_p4: EDITORIAL_INDEPENDENCE.fr.full'));
assert.ok(app.includes('founder_p4: EDITORIAL_INDEPENDENCE.en.full'));
assert.ok(app.includes('EDITORIAL_INDEPENDENCE[lang].short'));
assert.ok(note.includes('EDITORIAL_INDEPENDENCE[lang].short'));
assert.ok(about.includes('text.about.founder_p4'));
assert.ok(dossier.includes('EDITORIAL_INDEPENDENCE[lang].pdf'));
for(const lang of langs){
 const notice=EDITORIAL_INDEPENDENCE[lang];
 assert.ok(lang==='fr'?notice.full.includes('à l’avenir'):notice.full.includes('in the future'));
 const safeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
 for(const page of pages){
  const html=htmlFor(template,page,lang);
  assert.ok(html.includes(safeText(notice.short)),lang+' '+page.paths[lang]+' short notice');
  if(page.key==='about')assert.ok(html.includes(safeText(notice.full)),lang+' full notice');
 }
 for(const input of [{id:'home'},{id:'home',fullNote:true},{id:'method'}]){
  const pdf=await renderReport(buildReport(input,lang)).text();
  assert.ok(pdf.includes(lang==='fr'?'apolitique et apartisan':'politically unaffiliated and non-partisan'));
 }
}
console.log('Indépendance éditoriale : 304 routes statiques, mentions FR/EN en interface et exports PDF vérifiés.');
