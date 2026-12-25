import assert from 'node:assert/strict';
import fs from 'node:fs';
import {nationalComparisonRows,nationalComparisonGap} from '../src/data/nationalComparisonExport.js';
import {NATIONAL_STOCK_POINTERS} from '../src/data/nationalIndicators.js';
import {NATIONAL_METRIC_DEFINITIONS} from '../src/data/nationalMetrics.js';
const root='public/data/national-sources/';
const files=fs.readdirSync(root).filter(f=>/^..\.json$/.test(f));
const records=files.map(f=>JSON.parse(fs.readFileSync(root+f)));
const sourceMap=new Map(records.map(r=>[r.iso2,new Map(['census','migration_survey_report','administrative'].flatMap(cat=>r[cat].sources).map(s=>[s.observationId,s]))]));
let cases=0,numerical=0,missing=0,zero=0;
const keys=['birth','citizenship',...Object.keys(NATIONAL_METRIC_DEFINITIONS)];
for(const lang of ['fr','en'])for(const basis of keys)for(const record of records){
 const other=records.find(r=>r.iso2==='ma');
 const rows=nationalComparisonRows([record,other],basis,lang,'https://souths-mobility.vercel.app/'+lang+'/data#national-comparison');
 const n=rows.filter(r=>r.series==='national_measure');
 assert.equal(n.length,2);
 for(const [i,r] of [record,other].entries()){
  const ptr=NATIONAL_STOCK_POINTERS[basis]?.[r.iso2];
  const id=ptr?r[ptr[0]].sources[ptr[1]].observationId:r.metricPointers?.[basis];
  const s=sourceMap.get(r.iso2).get(id);
  const row=n[i];
  assert.equal(row.iso2,r.iso2);
  if(s&&Number.isFinite(s.value)){
   assert.equal(row.status,'available');assert.equal(row.value,s.value);assert.equal(row.source_url,s.url);assert.equal(row.reference_date,s.referenceDate);assert.equal(row.observation_id,s.observationId);assert.equal(row.unit,s.unit[lang]);assert.equal(row.definition,s.definition[lang]);assert.equal(row.page_table,s.pageTable);numerical++;if(row.value===0)zero++;
  }else{assert.equal(row.value,null);assert.equal(row.status,'not_located');missing++;}
  assert.equal(row.value_relation,s?.valueRelation??'');
 }
 for(const r of rows.filter(r=>r.series==='supplementary_reference')){
  if(r.status==='available'){assert.ok(Number.isFinite(r.value));assert.ok(r.source_url.startsWith('https://'));}else assert.equal(r.value,null);
 }
 cases++;
}
assert.equal(nationalComparisonGap('citizenship',sourceMap.get('ma').get('ma-census-0'),records.find(r=>r.iso2==='ma').unDesa2024),37083);
console.log(cases+' combinations · '+numerical+' numeric rows ('+zero+' true zeros) · '+missing+' not located with null · national and supplementary sources separated');
