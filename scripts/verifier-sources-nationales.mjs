import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {nationalCSVRows} from './national-csv-stream.mjs';
import {signedObservationAllowed} from '../src/data/nationalValueDomains.js';
import {nationalMetricKeyForObservation,nationalMetricThemes,nationalMetricIndex,validateNationalMetricPointers} from '../src/data/nationalMetrics.js';
import {nationalObservationThemes} from '../src/data/nationalIndicators.js';
import {nationalMethodKind} from '../src/data/nationalSummary.js';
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
   assert.ok(s.value===null||(typeof s.value==='number'&&Number.isFinite(s.value)&&(s.value>=0||s.valueDomain==='signed')));
   assert.ok(['direct','partial','no','uncertain'].includes(s.comparability));
   assert.ok(s.value===null||s.unit?.fr&&s.unit?.en&&s.indicator?.fr&&s.indicator?.en,'observation with value lacks indicator/unit');
   assert.ok(['eq','gt','gte','lt','lte','approx'].includes(s.valueRelation));
   assert.ok(['nonnegative','signed'].includes(s.valueDomain));
   if(s.valueDomain==='signed')assert.ok(signedObservationAllowed(s),s.observationId+' signed domain');
   assert.ok(['national','joint','national_republication','international','research','unknown'].includes(s.sourceOrigin));
   assert.ok(s.theme===null||['protection','administration','economy','demography','mobility'].includes(s.theme));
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
const pointers=Object.fromEntries(registry.records.map(r=>[r.iso2,r.metricPointers||{}]));
validateNationalMetricPointers(pointers,registry.records);
const metricIndex=JSON.parse(readFileSync(join(dir,'metric-index.json'),'utf8'));
assert.deepEqual(metricIndex,nationalMetricIndex(registry.records));
const coverage=JSON.parse(readFileSync(join(dir,'country-coverage.json'),'utf8'));
assert.equal(Object.keys(coverage.countries).length,registry.records.length);
for(const r of registry.records){
 const c=coverage.countries[r.iso2];
 assert.deepEqual(c.deepening,r.deepening);assert.deepEqual(c.notes,r.notes);assert.deepEqual(c.comparison,r.comparison);
 for(const k of cats){assert.equal(c.categories[k].status,r[k].status);assert.deepEqual(c.categories[k].note,r[k].note);}
}
const rows=nationalCSVRows(join(dir,'observations.csv'));
const header=await rows.next();assert.ok(!header.done);const headers=header.value;
assert.equal(headers[0],'iso2');assert.equal(new Set(headers).size,headers.length);
const encoded=x=>x==null?'':typeof x==='string'&&/^[=+@-]/.test(x)?"'"+x:String(x);
let csvCount=0;
for(const c of registry.records)for(const k of cats)for(const s of (c[k].sources.length?c[k].sources:[null])){
 const next=await rows.next();assert.ok(!next.done,c.iso2+' CSV observation missing');const row=next.value;
 assert.equal(row.length,headers.length);const e=Object.fromEntries(headers.map((h,i)=>[h,row[i]]));csvCount++;
 const fields={iso2:c.iso2,country_fr:c.countryFr,country_en:c.countryEn,category:k,status:c[k].status,source_status:s?.sourceStatus,observation_id:s?.observationId,report_key:s?.reportKey,institution:s?.institution,title:s?.title,url:s?.url,portal:s?.portal,document_access:s?.documentAccess,method_kind:s?nationalMethodKind(s):null,duplicate_of:s?.duplicateOf,page_table:s?.pageTable,indicator_fr:s?.indicator?.fr,indicator_en:s?.indicator?.en,
   value:s?.value,value_relation:s?.valueRelation,value_domain:s?.valueDomain,theme:s?.theme,themes:s?[...new Set([...nationalObservationThemes(s),...nationalMetricThemes(c,s.observationId)])].join('|'):null,reference_metric:s?nationalMetricKeyForObservation(c,s.observationId):null,source_origin:s?.sourceOrigin,unit_fr:s?.unit?.fr,unit_en:s?.unit?.en,
   reference_date:s?.referenceDate,publication_date:s?.publicationDate,definition_fr:s?.definition?.fr,
   definition_en:s?.definition?.en,method_fr:s?.method?.fr,method_en:s?.method?.en,territorial_scope_fr:s?.territorialScope?.fr,territorial_scope_en:s?.territorialScope?.en,comparability:s?.comparability,category_note_fr:c[k].note?.fr,category_note_en:c[k].note?.en,country_notes_fr:c.notes?.fr,country_notes_en:c.notes?.en,checked_at:c.checkedAt,limitation_fr:s?.limitation?.fr,limitation_en:s?.limitation?.en,
   un_desa_2024:c.unDesa2024.value,un_desa_reference_date:c.unDesa2024.referenceDate,
   un_desa_source_type:c.unDesa2024.sourceType,un_desa_destination_name:c.unDesa2024.destinationName,
   un_desa_url:c.unDesa2024.url,comparison_status:c.comparison.status,
   comparison_reason_fr:c.comparison.reason?.fr,comparison_reason_en:c.comparison.reason?.en,deepening_status:c.deepening?.status,deepening_checked_at:c.deepening?.lastCheckedAt,deepening_lot:c.deepening?.lot,coverage_key:c.iso2,coverage_url:'/data/national-sources/country-coverage.json'};
 assert.equal(Object.keys(fields).length,headers.length,'Every CSV field must be verified');
 for(const [key,value] of Object.entries(fields))assert.equal(e[key],encoded(value),c.iso2+' CSV '+key);
}
assert.ok((await rows.next()).done,'Unexpected additional CSV observations');
console.log(registry.records.length+' pays, '+observations+' références/observations : périmètres, dates, bornes, données manquantes, série UN DESA et CSV vérifiés.');
