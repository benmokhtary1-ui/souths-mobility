// Ensure national evidence is never written into a harmonised international
// series, and all UI/exports draw from the same source observation IDs.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {nationalPrimary,nationalStockMeasure,nationalGap,nationalObservations,NATIONAL_PRIMARY,nationalValue} from '../src/data/nationalIndicators.js';
import {nationalIndex,nationalTotals} from '../src/data/nationalIndex.js';
import {countryData} from '../src/data/countries.js';
import {censusByCountry,censusRoundMeta,census2020Status} from '../src/censusData.js';
import {buildReport} from '../src/pdf/reports.js';
import {renderReport} from '../src/pdf/renderReport.js';
const {records,totals}=JSON.parse(readFileSync('public/data/national-sources/registry.json','utf8'));
const byIso=Object.fromEntries(records.map(c=>[c.iso2,c]));const all=Object.values(countryData).flat();
assert.equal(records.length,54);
assert.equal(censusByCountry.ng.r2020,'');assert.equal(censusByCountry.ne.r2020,'');
assert.equal(censusByCountry.cg.r2020,'17/05/2023');assert.equal(censusByCountry.dj.r2020,'20/05/2024');
assert.equal(censusRoundMeta.find(r=>r.key==='r2020').conducted,38);assert.equal(censusRoundMeta.find(r=>r.key==='r2030').conducted,7);
assert.equal(Object.values(census2020Status).reduce((n,v)=>n+v.count,0),54);assert.equal(Object.keys(NATIONAL_PRIMARY).length,54);assert.deepEqual(nationalTotals,totals);
assert.equal(Object.keys(nationalIndex).length,54);
const expected={ma:[148152,253392,148152],mr:[141857,null,null],tz:[283267,155292,283267],ci:[2234800,2234800,6460062],rw:[366794,366794,117375],tn:[66349,null,66349]};
for(const [iso,items] of Object.entries(expected)){const c=byIso[iso];assert.deepEqual([nationalPrimary(c)?.source.value??null,nationalStockMeasure(c,'birth')?.source.value??null,nationalStockMeasure(c,'citizenship')?.source.value??null],items,iso);}
for(const iso of ['dz','cf','cg','er','et','gw','eg','cd','so','sd','ss'])assert.equal(nationalPrimary(byIso[iso]),null,'No national stock falsely supplied: '+iso);
assert.equal(nationalGap(byIso.ma),37083);assert.equal(nationalGap(byIso.tn),3148);assert.equal(nationalGap(byIso.rw),null,'Different years cannot imply measurement difference');
let count=0,largest=0;
for(const c of records){
 const idx=nationalIndex[c.iso2],source=all.find(x=>x.iso2===c.iso2);
 assert.equal(idx.unDesa2024,Number(source.stock));assert.equal(idx.count,nationalObservations(c).length);
 for(const basis of ['primary','birth','citizenship']){
  const selected=basis==='primary'?nationalPrimary(c):nationalStockMeasure(c,basis);
  assert.equal(idx[basis]?.source.value,selected?.source.value);assert.equal(idx[basis]?.source.observationId,selected?.source.observationId);
 }
 for(const lang of ['fr','en']){
   const d=buildReport({id:'country',iso:c.iso2,nationalData:c},lang);
   const primary=nationalPrimary(c);
   if(primary)assert.equal(d.metrics[0][0],nationalValue(primary.source,lang));
   const pdf=await renderReport(d).text();assert.ok(pdf.startsWith('%PDF-1.4'));
   const pages=Number(pdf.match(/\/Type \/Pages \/Count (\d+) /)[1]);assert.ok(pages<=12,c.iso2+' excessively long dossier '+pages);largest=Math.max(largest,pages);
   count++;
 }
}
for(const layer of ['national-coverage','national-birth','national-citizenship'])for(const lang of ['fr','en']){
 const report=buildReport({id:'national-map',layer,items:all},lang);assert.equal(report.blocks[0].rows.length,54);
 assert.ok((await renderReport(report).text()).startsWith('%PDF-1.4'));count++;
}
const app=readFileSync('src/App.jsx','utf8');assert.ok(app.indexOf('<NationalProfileSummary record={nationalRecord}')<app.indexOf('<ProfileSummary display={display} lang={lang}'));
assert.match(app,/toCSV\(\[\.\.\.nationalRows,\.\.\.intlRows\]\)/);
assert.match(app,/NationalComparisonExplorer/);assert.match(app,/NationalThematicSnapshot/);
for(const s of ['national-coverage','national-birth','national-citizenship'])assert.ok(app.includes(s));
console.log('54 pays, '+totals.observations+' observations; index, 3 couches nationales, écarts same-year, ' +count+' PDF enrichis (max '+largest+' pages pour fiches), exports et priorité nationale contrôlés.');
