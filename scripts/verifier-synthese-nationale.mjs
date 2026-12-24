import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {buildNationalDivergences} from './national-divergences.mjs';
import {nationalRegistrySummary,nationalSnapshotCounts,nationalMethodKind} from '../src/data/nationalSummary.js';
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
const cases=JSON.parse(readFileSync(base+'divergences.json'));assert.deepEqual(cases,buildNationalDivergences(full.records));assert.equal(cases.length,4);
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
   for(const k of ['observationId','reportKey','title','institution','url','indicator','value','unit','referenceDate','publicationDate','pageTable','valueRelation','sourceOrigin','comparability','sourceStatus'])assert.deepEqual(source[k],original[k]??null);
   assert.equal(source.methodKind,nationalMethodKind(original));
  }
 }
 for(const [key,x] of [['primary',nationalPrimary(r)],['birth',nationalStockMeasure(r,'birth')],['citizenship',nationalStockMeasure(r,'citizenship')]]){
  assert.equal(idx[key]?.source.observationId,x?.source.observationId);
  assert.equal(idx[key]?.source.value,x?.source.value);
  assert.equal(idx[key]?.source.url,x?.source.url);
 }
}
const ui=readFileSync('src/NationalSources.jsx','utf8');
assert.match(ui,/useRecord\('summary\.json'/);
assert.doesNotMatch(ui,/useRecord\('registry\.json'/);
assert.doesNotMatch(ui,/fetch\([^\n]*registry\.json/);
assert.match(ui,/useNationalProfile\(target\?\.iso2,initialRecord\)/);
assert.match(ui,/root\+'registry\.json'/);
assert.equal(nationalMethodKind({method:{fr:'Projection démographique fondée sur RGPH'}}),'projection');
assert.equal(nationalMethodKind({method:{en:'Population estimates based on prior census'}}),'estimate');
assert.equal(nationalMethodKind({method:{fr:'Méthode non précisée'}}),null);
console.log('Registre synthétique '+compactBytes.length+' octets : 54 pays, '+full.totals.observations+' observations exactes ; index thématique, pointeurs, lots et chargement par pays contrôlés.');
