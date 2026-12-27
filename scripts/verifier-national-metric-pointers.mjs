import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {validateNationalMetricPointers,nationalMetricIndex,nationalMetricMeasure,nationalMetricMeasures,NATIONAL_METRIC_DEFINITIONS} from '../src/data/nationalMetrics.js';
import {nationalObservations} from '../src/data/nationalIndicators.js';
const base='public/data/national-sources/';
const records=JSON.parse(readFileSync(base+'registry.json','utf8')).records;
const pointerFile='src/data/nationalMetricPointers.json';
const config=existsSync(pointerFile)?JSON.parse(readFileSync(pointerFile,'utf8')):{};
const resolved=validateNationalMetricPointers(config,records);
const idx=JSON.parse(readFileSync(base+'metric-index.json','utf8'));
assert.deepEqual(idx,nationalMetricIndex(records));
for(const r of records){
 assert.deepEqual(r.metricPointers||{},resolved[r.iso2]||{});
 const byId=new Set();
 for(const item of nationalMetricMeasures(r)){
  assert.ok(Number.isFinite(item.source.value));
  assert.equal(item.source.observationId,r.metricPointers[item.key]);
  assert.ok(!byId.has(item.source.observationId));byId.add(item.source.observationId);
  assert.equal(nationalMetricMeasure(r,item.key).source,item.source);
  for(const t of NATIONAL_METRIC_DEFINITIONS[item.key].themes){
   assert.equal(nationalObservations(r,{theme:t}).filter(x=>x.source.observationId===item.source.observationId).length,1);
  }
 }
}
assert.equal(Object.keys(NATIONAL_METRIC_DEFINITIONS).length,86);
// Regression anchors from independent country-source audit, not merely
// structural pointer validity. Values here are observations of different
// reference dates/universes; the assertions do not create harmonized sums.
const byIso=Object.fromEntries(records.map(r=>[r.iso2,r]));
const exact=(iso,key,value,date)=>{const source=nationalMetricMeasure(byIso[iso],key)?.source;assert.equal(source?.value,value,iso+' '+key);if(date)assert.equal(source?.referenceDate,date,iso+' '+key+' reference date');return source;};
exact('ma','population_total',36828330,'2024-09');exact('ma','municipal_population_total',36490591,'2024-09');
assert.equal(exact('ma','municipal_male_population',18195488,'2024-09').value+exact('ma','municipal_female_population',18295103,'2024-09').value,36490591);
assert.equal(nationalMetricMeasure(byIso.ma,'female_population'),null,'Municipal count is not total legal population by sex');
exact('ma','labour_underutilization_lu2',14.6,'2026-Q3');exact('ma','labour_underutilization_lu3',15.7,'2026-Q3');exact('ma','labour_underutilization_lu4',19.6,'2026-Q3');
assert.equal(exact('za','male_population',31211210,'2026-06-30').value+exact('za','female_population',32311170,'2026-06-30').value,exact('za','population_total',63522380,'2026-06-30').value);
exact('za','population_census_total',62027503,'2022-02-02/03');
exact('bf','unemployment_rate',6.5,'2025-S2');exact('rw','unemployment_rate',15.6,'2026-Q3 (August)');
exact('sn','unemployment_rate',3.2,'2026-Q2');exact('sn','unemployment_rate_broad',19.1,'2026-Q2');
assert.equal(exact('bi','foreign_citizens_male',33529,'2008').value+exact('bi','foreign_citizens_female',35097,'2008').value,68626);
assert.equal(exact('bi','foreign_birth_male',82933,'2008').value+exact('bi','foreign_birth_female',89181,'2008').value,172114);
const cv=exact('cv','foreign_citizens_male',7431,'2021').value+exact('cv','foreign_citizens_female',3444,'2021').value;assert.equal(cv,10875);
const ngObserved=byIso.ng.census.sources.filter(s=>s.title==='Nigeria Population Projections and Demographic Indicators'&&s.referenceDate==='2006'&&/enumerated population/i.test(s.indicator?.en||''));assert.equal(ngObserved.length,2055);assert.ok(ngObserved.every(s=>s.methodKind==='census_data'));

// Explicitly synthetic validation fixture: no fake values are added to datasets.
const fixture={iso2:'zz',census:{sources:[
 {observationId:'zz-census-0',indicator:{fr:'Population',en:'Population'},value:42,unit:{fr:'personnes',en:'people'},referenceDate:'2025'},
 {observationId:'zz-census-1',indicator:{fr:'Part urbaine',en:'Urban share'},value:31,unit:{fr:'%',en:'%'},referenceDate:'2025'},
 {observationId:'zz-census-2',indicator:{fr:'Non renseigné',en:'Missing'},value:null,unit:{fr:'personnes',en:'people'},referenceDate:'2025'},
 {observationId:'zz-census-3',indicator:{fr:'Solde net des transferts',en:'Net remittance balance'},value:-15,valueDomain:'signed',unit:{fr:'millions USD',en:'USD million'},referenceDate:'2025'},
 {observationId:'zz-census-4',indicator:{fr:'Taux LU3',en:'LU3 rate'},value:32,unit:{fr:'%',en:'%'},referenceDate:'2025'},
 {observationId:'zz-census-5',indicator:{fr:'Remises bancaires reçues',en:'Bank-channel remittances received'},value:208,unit:{fr:'millions USD',en:'USD million'},referenceDate:'2025'},
 {observationId:'zz-census-6',indicator:{fr:'Transferts privés reçus',en:'Private transfers received'},value:400,unit:{fr:'millions USD',en:'USD million'},referenceDate:'2025'}
]}};
for(const source of fixture.census.sources){source.sourceStatus='verified';source.sourceOrigin='national';}
const valid={zz:{population_total:'zz-census-0',urban_share:'zz-census-1'}};
assert.deepEqual(validateNationalMetricPointers(valid,[fixture]),valid);
assert.deepEqual(validateNationalMetricPointers({zz:{remittance_net:'zz-census-3'}},[fixture]),{zz:{remittance_net:'zz-census-3'}});
const distinct={zz:{labour_underutilization_lu3:'zz-census-4',bank_channel_remittances_received:'zz-census-5',private_transfers_received:'zz-census-6'}};
assert.deepEqual(validateNationalMetricPointers(distinct,[fixture]),distinct);
for(const invalid of [
 {zq:{population_total:'zq-census-0'}},{zz:{unknown:'zz-census-0'}},
 {zz:{population_total:'ma-census-0'}},{zz:{population_total:'zz-census-999'}},
 {zz:{population_total:'zz-census-2'}},{zz:{population_total:'zz-census-1'}},
 {zz:{urban_share:'zz-census-0'}},{zz:{labour_underutilization_lu3:'zz-census-5'}},{zz:{bank_channel_remittances_received:'zz-census-4'}},{zz:{private_transfers_received:'zz-census-4'}},{zz:{remittance_net:'zz-census-0'}},{zz:{population_total:'zz-census-3'}},{zz:{population_total:'zz-census-0',female_population:'zz-census-0'}}
])assert.throws(()=>validateNationalMetricPointers(invalid,[fixture]));
fixture.census.sources[0].sourceStatus='partial';assert.throws(()=>validateNationalMetricPointers(valid,[fixture]));fixture.census.sources[0].sourceStatus='verified';
fixture.census.sources[0].sourceOrigin='international';assert.throws(()=>validateNationalMetricPointers(valid,[fixture]));fixture.census.sources[0].sourceOrigin='national';
fixture.census.sources[0].duplicateOf='zz-census-3';assert.throws(()=>validateNationalMetricPointers(valid,[fixture]));delete fixture.census.sources[0].duplicateOf;
fixture.metricPointers=valid.zz;
assert.equal(nationalMetricMeasure(fixture,'refugee_stock'),null);
assert.equal(nationalObservations(fixture,{numericOnly:false}).length,7);
assert.equal(nationalMetricMeasures(fixture,'demography').length,2);
console.log(Object.values(idx.counts).reduce((a,b)=>a+b,0)+' références nationales explicites, '+records.length+' pays : identifiants, unités, dates, provenance et thèmes sans double comptage vérifiés.');
