import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {observationCitation,observationURL} from '../src/data/observationCitation.js';
import {nationalValue,readBi} from '../src/data/nationalIndicators.js';
import {buildReport,reportURL} from '../src/pdf/reports.js';
import {renderReport} from '../src/pdf/renderReport.js';
import {countryData} from '../src/data/countries.js';
const all=Object.values(countryData).flat();
let count=0,precision=0;
for(const c of all){
 const r=JSON.parse(readFileSync('public/data/national-sources/'+c.iso2+'.json','utf8'));
 const records=['census','migration_survey_report','administrative'].flatMap(k=>r[k].sources);
 for(const lang of ['fr','en']){
  const sample=[records[0],records.at(-1),records.find(x=>x.value==null),records.find(x=>x.valueRelation&&x.valueRelation!=='eq'),records.find(x=>x.value!=null&&Math.round(x.value*1000)/1000!==x.value)].filter(Boolean);
  for(const s of sample){
   const x=observationCitation(r,s,lang);
   assert.equal(x.hubURL,observationURL(c,s,lang));
   assert.equal(x.sourceURL,s.url);
   assert.equal(x.value,nationalValue(s,lang,20));
   for(const field of [s.institution,s.title,s.publicationDate,s.pageTable,s.referenceDate,s.observationId,readBi(s.indicator,lang),readBi(s.definition,lang),readBi(s.method,lang),readBi(s.territorialScope,lang),readBi(s.limitation,lang)].filter(Boolean))assert.ok(x.text.includes(field),s.observationId+' '+field);
   if(s.value!=null&&Math.round(s.value*1000)/1000!==s.value){assert.notEqual(x.value,nationalValue(s,lang));precision++;}
   count++;
  }
  const doc=buildReport({id:'country',iso:c.iso2,nationalData:r},lang);
  const rows=doc.blocks.find(b=>b.observationLinks);
  for(const [i,url] of rows.observationLinks.entries()){
   if(!url)continue;
   const id=decodeURIComponent(url.split('#national-observation-')[1]),s=records.find(t=>t.observationId===id);
   assert.ok(s);assert.equal(rows.rowLinks[i],s.url);assert.equal(rows.rows[i][2],nationalValue(s,lang,20));
   if(s.pageTable)assert.ok(rows.rows[i][3].includes(s.pageTable));
  }
 }
}
assert.ok(precision>0);
const ma=JSON.parse(readFileSync('public/data/national-sources/ma.json','utf8'));
const x=observationCitation(ma,ma.census.sources[0],'fr');assert.match(x.text,/148[\s\u202f]152 personnes/);assert.match(x.text,/2024-09-01/);assert.match(x.text,/https:\/\/www\.hcp\.ma\/file\/246070\/#page=4/);
const doc=buildReport({id:'country',iso:'ma',nationalData:ma},'fr');
const pdf=await renderReport(doc).text();assert.ok(pdf.includes(x.hubURL));assert.ok(pdf.includes(x.sourceURL));
const page=new URL('https://other.test/fr/a-propos/bibliotheque?q=2024+UN+DESA&type=rapports&period=recent&utm=tracker');
assert.equal(reportURL(page,{id:'library',selection:true}),'https://souths-mobility.vercel.app/fr/a-propos/bibliotheque?q=2024+UN+DESA&type=rapports&period=recent');
assert.equal(reportURL(page,{id:'library'}),'https://souths-mobility.vercel.app/fr/a-propos/bibliotheque');
console.log(count+' citations issues des 54 dossiers, '+precision+' valeurs de précision supérieure à trois décimales ; liens de source, des définitions PDF et sélections vérifiés.');
