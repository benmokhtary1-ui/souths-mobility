import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {countryData} from '../src/data/countries.js';
const dir=process.argv[2]||'public/data/national-sources',partial=process.argv.includes('--allow-partial');
const registry=JSON.parse(readFileSync(join(dir,'registry.json'),'utf8'));
const all=Object.values(countryData).flat(),byIso=new Map(all.map(c=>[c.iso2,c]));
const cats=['census','migration_survey_report','administrative'];
assert.equal(registry.schemaVersion,1);
assert.equal(registry.records.length,registry.totals.countries);
assert.ok(partial?registry.records.length>0:registry.records.length===54);
assert.equal(new Set(registry.records.map(c=>c.iso2)).size,registry.records.length);
assert.equal(registry.totals.complete+registry.totals.partial+registry.totals.notFound,registry.records.length);
let observations=0;
for(const c of registry.records){
 assert.ok(byIso.has(c.iso2),c.iso2);
 assert.equal(c.unDesa2024.value,Number(byIso.get(c.iso2).stock),'international value unchanged: '+c.iso2);
 assert.equal(c.unDesa2024.referenceDate,'2024-07-01');
 assert.deepEqual(JSON.parse(readFileSync(join(dir,c.iso2+'.json'),'utf8')),c);
 for(const key of cats){
  assert.ok(c[key]&&Array.isArray(c[key].sources));
  assert.ok(['verified','partial','notLocated','inaccessible'].includes(c[key].status));
  for(const s of c[key].sources){
   observations++;
   assert.ok(s.url.startsWith('https:')||s.url.startsWith('http:'));
   assert.ok(s.title&&s.institution&&s.category===key);
   assert.ok(s.value===null||(typeof s.value==='number'&&Number.isFinite(s.value)&&s.value>=0));
   assert.ok(['direct','partial','no','uncertain'].includes(s.comparability));
   assert.ok(s.value===null||s.unit?.fr&&s.unit?.en&&s.indicator?.fr&&s.indicator?.en,'observation with value lacks indicator/unit');
   assert.ok(['eq','gt','gte','lt','lte','approx'].includes(s.valueRelation));
  }
 }
}
assert.equal(observations,registry.totals.observations);
assert.equal(readdirSync(dir).filter(x=>/^[a-z]{2}\.json$/.test(x)).length,registry.records.length);
const ma=registry.records.find(c=>c.iso2==='ma');
if(ma){
 assert.ok(ma.census.sources.some(s=>s.value===148152&&s.comparability==='partial'));
 assert.equal(ma.unDesa2024.value,111069);
 assert.ok(ma.administrative.sources.some(s=>s.value===50000&&s.valueRelation==='gt'));
}
const bi=registry.records.find(c=>c.iso2==='bi');
if(bi)assert.ok(bi.migration_survey_report.sources.some(s=>s.value===null&&/0.8|0,8/.test(s.limitation.en)));
const csv=readFileSync(join(dir,'observations.csv'),'utf8');
assert.ok(csv.startsWith('\ufeff"iso2"'));
for(const c of registry.records)assert.ok(csv.includes('"'+c.iso2+'"'));
console.log(registry.records.length+' pays, '+observations+' références/observations : périmètres, dates, bornes, données manquantes et série UN DESA vérifiés.');
