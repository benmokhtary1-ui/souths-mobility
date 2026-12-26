import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {buildReport} from '../src/pdf/reports.js';
import {renderReport} from '../src/pdf/renderReport.js';
import {regionalCorridors,rankedCorridors} from '../src/data/corridorViews.js';
import {stcSessions,pafomSessions,gcmGuidingPrinciples} from '../src/data/institutionSessions.js';
import {glossaryData} from '../src/data/glossary.js';
const read=name=>readFileSync(new URL('../src/'+name+'.jsx',import.meta.url),'utf8');
const folded=s=>[...s.matchAll(/<EditorialDepth\b([^>]*?)>/g)].filter(m=>!m[1].includes('continuous'));
const allowedEditorial={
 PageMobility:2,PageGovernance:1,PageAtlas:0,PageData:0
};
for(const [file,count] of Object.entries(allowedEditorial)){
 assert.equal(folded(read(file)).length,count,file+' : seuls les registres longs se replient');
}
for(const file of ['PageGlossary','PageAtlas','PageProfile','PageData'])assert.doesNotMatch(read(file),/<details\b|role="button"[^>]*aria-expanded/s,file+' : les explications ne se replient pas');
const panels=read('EvidencePanels');
assert.ok(panels.indexOf('Chaque pays pèse autant')<panels.indexOf('<details className="comparison-values-register"'));
assert.equal((panels.match(/<details\b/g)||[]).length,1);
assert.equal((read('BilateralExplorer').match(/<details\b/g)||[]).length,1);
assert.ok(read('BilateralExplorer').includes('regional-corridor-visible'));
assert.ok(read('BilateralExplorer').includes('bilateral-year-values'));
assert.equal((read('PageAbout').match(/<details\b/g)||[]).length,1);
assert.equal((read('NationalSources').match(/<details\b/g)||[]).length,1);
assert.ok(read('NationalSources').includes('id="national-coverage-detail"'));
assert.deepEqual([stcSessions.length,pafomSessions.length,gcmGuidingPrinciples.fr.length,gcmGuidingPrinciples.en.length],[5,9,10,10]);
for(const lang of ['fr','en']){
 const corridors=buildReport({id:'corridors',items:rankedCorridors(2024,30)},lang);
 const regional=regionalCorridors(2024);
 const sums=corridors.blocks.find(b=>b.title.startsWith(lang==='fr'?'Stocks estimés entre régions':'Estimated regional stocks')).rows;
 const coverage=corridors.blocks.find(b=>b.title.startsWith(lang==='fr'?'Couverture des couples par région':'Regional pair coverage')).rows;
 assert.equal(sums.length,5);
 assert.equal(coverage.length,5);
 assert.equal(regional.length,25);
 for(const r of regional){
   const order=['af_med','af_west','af_central','af_east','af_south'];
   const row=order.indexOf(r.origin),col=order.indexOf(r.destination)+1;
   assert.equal(sums[row][col],r.total===null?'–':r.total.toLocaleString(lang,{maximumFractionDigits:0}));
   assert.equal(coverage[row][col],r.reported+'/'+r.pairs);
 }
 const pdf=await renderReport(corridors).text();
 assert.ok(pdf.includes('/Type /Pages /Count '));
 const glossary=buildReport({id:'glossary',items:glossaryData},lang);
 assert.equal(glossary.blocks.flatMap(b=>b.cards).length,82);
 assert.equal(glossary.blocks.flatMap(b=>b.cards).filter(c=>c.paragraphs.length>1).length,7);
}
console.log('Contrôles de lecture : annexes longues seules dépliables, définitions visibles, 25 cellules régionales et 82 définitions complètes dans les PDF FR/EN.');
