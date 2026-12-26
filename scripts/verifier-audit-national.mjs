import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {countryData} from '../src/data/countries.js';
import {unhcrByCountry} from '../src/unhcrData.js';
import {matchesAudit,nationalMethodKind,nationalProvenance,NATIONAL_CATEGORIES} from '../src/data/nationalSummary.js';
import {nationalComparisonRows,nationalComparisonAdvice} from '../src/data/nationalComparisonExport.js';
const read=name=>JSON.parse(readFileSync('public/data/national-sources/'+name+'.json'));
const summary=read('summary'),countries=Object.values(countryData).flat();
assert.equal(new Set(countries.map(c=>c.iso2)).size,54);
assert.equal(summary.records.length,54);
let total=0;
for(const c of countries){
 const iso=c.iso2,r=read(iso),p=nationalProvenance(r);
 assert.deepEqual(summary.records.find(row=>row.iso2===iso).provenance,p,iso);
 assert.equal(c.refugees_hosted,unhcrByCountry[iso]?.['2024']?.refugees??null);
 const sources=NATIONAL_CATEGORIES.flatMap(k=>r[k].sources);
 assert.equal(sources.length,p.numeric+p.documentary);
 assert.equal(sources.filter(s=>matchesAudit(s,'all','notice')).length,p.documentary);
 assert.equal(sources.filter(s=>matchesAudit(s,'all','partial')).length,p.partial);
 assert.equal(sources.filter(s=>matchesAudit(s,'all','verified')).length,p.numeric-p.partial);
 assert.ok(p.national>0,iso);
 assert.equal(p.numeric,p.national+p.joint+p.research+p.national_republication+p.international+p.unknown);
 assert.equal(sources.filter(s=>matchesAudit(s,'national')&&Number.isFinite(s.value)).length,p.national);
 for(const s of sources)if(Number.isFinite(s.value)){
  assert.ok(s.institution&&s.referenceDate&&s.pageTable&&s.url,s.observationId);
  total++;
 }
}
assert.equal(nationalMethodKind(read('lr').census.sources[2124]),'census_data');
assert.equal(nationalMethodKind(read('eg').census.sources[27]),'estimate');
for(const lang of ['fr','en']){
 const rows=nationalComparisonRows([read('ng'),read('mu')],'remittances_personal_received',lang,'');
 assert.deepEqual(rows.filter(r=>r.series==='national_measure').map(r=>r.value),[21.81,311]);
 assert.ok(rows.every(r=>/21\D?810.*311/.test(r.comparison_note)));
 const mixed=nationalComparisonRows([read('ng'),read('tn')],'remittances_personal_received',lang,'');
 assert.match(mixed[0].comparison_note,/monnaies|currencies/);
}
const measure=(value,unit)=>({value,unit:{fr:unit},valueRelation:'eq',referenceDate:'2024'});
assert.match(nationalComparisonAdvice(measure(1.5,'milliers de personnes'),measure(0,'personnes'),'fr'),/1.500 et 0/);
assert.match(nationalComparisonAdvice(null,measure(0,'personnes'),'fr'),/manque/);
console.log('Provenance, contrôles et comparaisons cohérents pour 54 pays et '+total+' valeurs.');
