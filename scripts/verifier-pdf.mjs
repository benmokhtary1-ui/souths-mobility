import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildReport, downloadReport } from '../src/pdf/reports.js';
import { renderReport } from '../src/pdf/renderReport.js';
import { countryData } from '../src/data/countries.js';
import { libraryData } from '../src/data/library.js';
import { glossaryData } from '../src/data/glossary.js';
import { evidenceCheckData } from '../src/narrativesData.js';
import { makeStayMatrix } from '../src/data/stayNotes.js';

const countries=Object.values(countryData).flat();
const app=readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8');
assert.equal((app.match(/<BarreSection lang=\{lang\} report=/g)||[]).length,13);
assert.equal((app.match(/<BarreSection lang=\{lang\} report=\{\{id:'home'\}\}/g)||[]).length,2);
const samples=[
  ...['home','about','method','labour','forced','climate'].map(id=>({id})),
  ...['accueil','effectif','ouvre','deplace','climat','refugies','argent','femmes','ratifie','compte','opinion','frontieres','aspirations']
    .map(layer=>({id:'atlas',layer,items:countries})),
  ...countries.map(c=>({id:'country',iso:c.iso2})),
  {id:'glossary',items:glossaryData}, {id:'library',items:libraryData},
  {id:'evidence',items:evidenceCheckData}, {id:'matrix',items:makeStayMatrix(countryData)}
];
for(const lang of ['fr','en']){
  const single=buildReport({id:'matrix',items:makeStayMatrix(countryData,'maroc')},lang);
  assert.equal(single.blocks.flatMap(b=>b.cards).length,1);
  assert.throws(()=>buildReport({id:'library',items:[]},lang),/Empty report/);
  for(const input of samples){
    const report=buildReport(input,lang);
    if(input.id==='atlas') {
      assert.equal(report.map.bins.reduce((n,b)=>n+b.count,0),54);
      assert.equal(Object.keys(report.map.colors).length,54);
    }
    const blob=renderReport(report);
    assert.equal(blob.type,'application/pdf');
    const s=await blob.text();
    assert.ok(s.startsWith('%PDF-1.4'));
    const pageCount=Number(s.match(/\/Type \/Pages \/Count (\d+) /)[1]);
    if(['home','method','about','country'].includes(input.id)) assert.ok(pageCount<=2,input.id+' '+lang+' '+pageCount+' pages');
    if(input.id==='home') {
      assert.equal(pageCount,2);
      assert.ok(report.url.endsWith(lang==='fr'?'/fr/a-propos/note-de-projet#note':'/en/about/project-note#note'));
      assert.equal(report.sources.length,17);
      assert.ok(report.sources.some(r=>r[1]===report.url));
      assert.ok(s.includes('/Author (Yassine Ben Mokhtar)'));
    }
    assert.equal((s.match(/\/Brand Do/g)||[]).length,pageCount);
    assert.equal((s.match(/\/Subtype \/Form/g)||[]).length,1);
    if(input.id==='atlas') assert.equal(s.match(/B\*/g).length,54);
    assert.doesNotMatch(s,/\b(?:undefined|NaN)\b|\[object Object\]/);
    assert.ok(s.includes('/Subtype /Link'));
    const offset=Number(s.match(/startxref\n(\d+)\n%%EOF/)[1]);
    assert.equal(s.slice(offset,offset+4),'xref');
    const entries=s.slice(offset).split('\n');
    const n=Number(entries[1].split(' ')[1]);
    for(let i=1;i<n;i++){
      const pos=Number(entries[i+2].slice(0,10));
      assert.ok(s.startsWith(i+' 0 obj',pos));
    }
  }
}
console.log(samples.length*2+' PDF · en-têtes, objets, liens et index vérifiés.');

// The actual click handler must produce the same two-page PDF, not an older
// alternate export route. Substitute only the browser object-URL/download sink.
let clicked=false,exported;
const oldCreate=URL.createObjectURL,oldTimeout=globalThis.setTimeout;
try {
  URL.createObjectURL=blob=>{exported=blob;return 'blob:verified';};
  globalThis.setTimeout=()=>0;
  globalThis.document={createElement:()=>({click(){clicked=true;assert.match(this.download,/African-Mobility-Hub-home-fr.pdf$/);},remove(){}}),body:{appendChild(){}}};
  downloadReport({id:'home'},'fr',new URL('https://souths-mobility.vercel.app/fr/accueil'));
  assert.ok(clicked);
  assert.ok((await exported.text()).includes('/Type /Pages /Count 2 '));
} finally { URL.createObjectURL=oldCreate;globalThis.setTimeout=oldTimeout;delete globalThis.document; }
console.log('Téléchargement réel de la synthèse FR : nom, Blob PDF et pagination vérifiés.');
