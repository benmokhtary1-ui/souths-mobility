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
let observations=0;const observationIds=new Set();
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
   assert.ok(s.observationId&&s.reportKey);assert.ok(!observationIds.has(s.observationId));observationIds.add(s.observationId);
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
// RFC-style quoted cells: preserve escaped quotes, newlines, Unicode and
// explicit missing values rather than using split(',').
function parseCSV(text) {
 const rows=[];let row=[],cell='',quoted=false;
 for(let i=1;i<text.length;i++){
  const c=text[i];
  if(quoted){if(c==='"'&&text[i+1]==='"'){cell+='"';i++;}else if(c==='"'){quoted=false;}else cell+=c;}
  else if(c==='"'){quoted=true;}
  else if(c===','){row.push(cell);cell='';}
  else if(c==='\r'&&text[i+1]==='\n'){row.push(cell);rows.push(row);row=[];cell='';i++;}
  else cell+=c;
 }
 assert.equal(quoted,false);assert.equal(row.length,0);assert.equal(cell,'');return rows;
}
const [headers,...rows]=parseCSV(csv);
const entries=rows.map(r=>{assert.equal(r.length,headers.length);return Object.fromEntries(headers.map((h,i)=>[h,r[i]]));});
const expected=registry.records.flatMap(c=>cats.flatMap(k=>(c[k].sources.length?c[k].sources:[null]).map(s=>({c,k,s}))));
assert.equal(entries.length,expected.length);
const encoded=x=>x==null?'':typeof x==='string'&&/^[=+@-]/.test(x)?"'"+x:String(x);
for(let i=0;i<expected.length;i++){
 const {c,k,s}=expected[i],e=entries[i];
 const fields={iso2:c.iso2,category:k,status:c[k].status,source_status:s?.sourceStatus,observation_id:s?.observationId,report_key:s?.reportKey,title:s?.title,url:s?.url,
   value:s?.value,value_relation:s?.valueRelation,unit_fr:s?.unit?.fr,unit_en:s?.unit?.en,
   reference_date:s?.referenceDate,publication_date:s?.publicationDate,definition_fr:s?.definition?.fr,
   definition_en:s?.definition?.en,limitation_fr:s?.limitation?.fr,limitation_en:s?.limitation?.en,
   un_desa_2024:c.unDesa2024.value,un_desa_reference_date:c.unDesa2024.referenceDate,
   un_desa_source_type:c.unDesa2024.sourceType,un_desa_destination_name:c.unDesa2024.destinationName,
   un_desa_url:c.unDesa2024.url,comparison_status:c.comparison.status,
   comparison_reason_fr:c.comparison.reason?.fr,comparison_reason_en:c.comparison.reason?.en};
 for(const [key,value] of Object.entries(fields))assert.equal(e[key],encoded(value),c.iso2+' CSV '+key);
}
console.log(registry.records.length+' pays, '+observations+' références/observations : périmètres, dates, bornes, données manquantes, série UN DESA et CSV vérifiés.');
