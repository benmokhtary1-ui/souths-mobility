import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {buildNationalDivergences} from './national-divergences.mjs';
import {nationalRegistrySummary,nationalSnapshotCounts,nationalMethodKind,nationalSnapshotRows,nationalCategorySummarySource,nationalDocumentPortal} from '../src/data/nationalSummary.js';
import {nationalIndex,nationalTotals} from '../src/data/nationalIndex.js';
import {nationalObservations,nationalPrimary,nationalStockMeasure} from '../src/data/nationalIndicators.js';
const base='public/data/national-sources/';
const full=JSON.parse(readFileSync(base+'registry.json','utf8'));
const compactBytes=readFileSync(base+'summary.json');
const summary=JSON.parse(compactBytes);
assert.deepEqual(summary,{...nationalRegistrySummary(full),exports:JSON.parse(readFileSync(base+'exports.json'))});
assert.deepEqual(summary.totals,full.totals);
assert.deepEqual(nationalTotals,full.totals);
assert.equal(summary.records.length,54);
const cases=JSON.parse(readFileSync(base+'divergences.json'));assert.deepEqual(cases,buildNationalDivergences(full.records));assert.equal(cases.length,12);
assert.deepEqual(cases.find(c=>c.iso2==='ss').sources.map(s=>s.value),[39118,3.6,20.3]);
assert.deepEqual(cases.find(c=>c.iso2==='eg').sources.map(s=>s.value),[9000000,9012582,9022661]);
assert.deepEqual(cases.find(c=>c.iso2==='sd').sources.map(s=>s.value),[215195,177042,379252,26235]);
assert.deepEqual(cases.find(c=>c.iso2==='mr').sources.map(s=>s.value),[125933,141857,116288]);
assert.deepEqual(cases.find(c=>c.iso2==='dj').sources.map(s=>s.value),[83279,72123,60482,162408]);
assert.equal(cases.find(c=>c.iso2==='tz').sources[1].observationId,'tz-census-8');
assert.match(cases.find(c=>c.iso2==='tz').interpretation.en,/does not measure birthplace/);
assert.equal(cases.find(c=>c.iso2==='za').sources[1].observationId,'za-migration_survey_report-1');
assert.equal(summary.records.reduce((n,r)=>n+r.observationCount,0),full.totals.observations);
assert.ok(compactBytes.length<500_000,'Summary must have only a bounded 54-country overview');
for(const r of full.records){
 const s=summary.records.find(x=>x.iso2===r.iso2),idx=nationalIndex[r.iso2];
 assert.equal(idx.iso2,r.iso2);assert.equal(idx.countryFr,r.countryFr);assert.equal(idx.countryEn,r.countryEn);
 assert.deepEqual(idx.themes,nationalSnapshotCounts(r));
 assert.equal(idx.count,nationalObservations(r).length);
 for(const cat of ['census','migration_survey_report','administrative']){
  assert.equal(s.categories[cat].count,r[cat].sources.length);
  assert.ok(!('sources' in s.categories[cat]));
  const source=s.categories[cat].source;
  if(source){
   const original=r[cat].sources.find(x=>x.observationId===source.observationId);
   assert.ok(original,r.iso2+': exact selected source');
   for(const k of ['observationId','reportKey','title','institution','url','portal','documentAccess','indicator','value','unit','referenceDate','publicationDate','pageTable','valueRelation','sourceOrigin','comparability','sourceStatus'])assert.deepEqual(source[k],original[k]??null);
   assert.equal(source.methodKind,nationalMethodKind(original));
  }
 }
 for(const [key,x] of [['primary',nationalPrimary(r)],['birth',nationalStockMeasure(r,'birth')],['citizenship',nationalStockMeasure(r,'citizenship')]]){
  assert.equal(idx[key]?.source.observationId,x?.source.observationId);
  assert.equal(idx[key]?.source.value,x?.source.value);
  assert.equal(idx[key]?.source.url,x?.source.url);
 }
}
const ui=readFileSync('src/NationalSources.jsx','utf8')+'\n'+readFileSync('src/NationalProfileCore.jsx','utf8')+'\n'+readFileSync('src/data/nationalTransport.js','utf8');
assert.match(ui,/useRecord\('summary\.json'/);
assert.doesNotMatch(ui,/useRecord\('registry\.json'/);
assert.doesNotMatch(ui,/fetch\([^\n]*registry\.json/);
assert.match(ui,/useNationalProfile\(metricMode\?a:null,metricMode\?initialRecords\?\.find/);
assert.match(ui,/useNationalProfile\(metricMode\?b:null,metricMode\?initialRecords\?\.find/);
assert.match(ui,/function loadNationalRecord\(iso\)/);
assert.match(ui,/return loadNationalFile\(iso\+'\.json'\)/);
const profile=readFileSync('src/App.jsx','utf8');
assert.match(profile,/useNationalProfile\(showModal&&!display\.isRegion\?display\.iso2:null\)/);
assert.match(profile,/requireNationalProfileRecord\(display\.iso2,nationalRecord,loadNationalRecord\)/);
assert.match(ui,/root\+'registry\.json\.gz'/);
assert.match(ui,/root\+'observations\.zip'/);
assert.match(ui,/data\.exports\?\.json\?\.published&&<a href=\{root\+'registry\.json'/);
assert.match(ui,/data\.exports\?\.csv\?\.published&&<a href=\{root\+'observations\.csv'/);
assert.equal(nationalMethodKind({method:{fr:'Projection démographique fondée sur RGPH'}}),'projection');
assert.equal(nationalMethodKind({method:{en:'Population estimates based on prior census'}}),'estimate');
assert.equal(nationalMethodKind({method:{fr:'Méthode non précisée'}}),null);
assert.equal(nationalMethodKind({title:'BCT — Balance des paiements et position extérieure globale',method:{fr:'Valeur publiée'}}),'balance_of_payments');
assert.equal(nationalMethodKind({title:'Bulletin semestriel ENES3',method:{fr:'Tableau officiel'}}),'survey');
for(const [iso,cat,index,kind] of [
 ['ma','census',0,'census_data'],['za','census',0,'census_data'],['km','census',0,'census_data'],
 ['dj','census',3,'census_data'],['dj','census',6008,'projection'],['mr','census',10,'census_data'],
 ['tn','census',13,'census_derived'],['tg','census',12,'census_data'],['ci','migration_survey_report',0,'census_data']]){
 const source=full.records.find(x=>x.iso2===iso)[cat].sources[index];
 assert.equal(nationalMethodKind(source),kind,iso+' '+index+' method production, not keywords in limitations');
}
assert.equal(nationalMethodKind({title:'Labour Force Survey',method:{fr:'Enquête ménages utilisant le recensement comme base'}}),'survey');
assert.equal(nationalMethodKind({title:'RGPH-5',method:{fr:'Recensement; ajustement via enquête post-censitaire'}}),'census_data');
console.log('Registre synthétique '+compactBytes.length+' octets : 54 pays, '+full.totals.observations+' observations exactes ; index thématique, pointeurs, lots et chargement par pays contrôlés.');

// Thematic snapshots must not equate a broad theme with a corridor or work measure.
const src=(id,indicator,theme)=>({observationId:id,indicator:{en:indicator},value:1,theme,sourceStatus:'verified',sourceOrigin:'national'});
const fixture={census:{sources:[src('test-census-0','Total population','demography'),src('test-census-1','Women aged 15–49','demography'),src('test-census-2','Internal migration stock','mobility'),src('test-census-3','Border crossings','administration'),src('test-census-4','Workers remittances received','economy'),src('test-census-5','Unemployment rate','economy'),src('test-census-6','Drought-related loss of income','economy'),src('test-census-7','Work permits issued','administration')]},metricPointers:{population_total:'test-census-0'}};
assert.equal(nationalCategorySummarySource(fixture.census,fixture,'census').observationId,'test-census-0');
assert.deepEqual(nationalSnapshotRows(fixture,'corridors').map(r=>r.source.observationId),['test-census-3']);
assert.deepEqual(nationalSnapshotRows(fixture,'labour').map(r=>r.source.observationId),['test-census-5','test-census-7']);
assert.deepEqual(nationalSnapshotRows(fixture,'climate').map(r=>r.source.observationId),['test-census-6']);
assert.deepEqual(nationalSnapshotRows(fixture,'governance').map(r=>r.source.observationId),['test-census-7']);

const access={url:'https://official.example/doc.pdf#page=3',portal:'https://official.example/publications',documentAccess:'direct_unconfirmed'};
assert.equal(nationalDocumentPortal(access),access.portal);
assert.equal(nationalDocumentPortal({...access,documentAccess:'available'}),null);
assert.equal(nationalDocumentPortal({...access,portal:'https://official.example/doc.pdf'}),null);
assert.equal(nationalDocumentPortal({...access,portal:'javascript:alert(1)'}),null);
assert.equal(nationalDocumentPortal({...access,portal:'https://user:pass@official.example/publications'}),null);
