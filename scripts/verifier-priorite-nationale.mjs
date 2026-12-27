// Ensure national evidence is never written into a harmonised international
// series, and all UI/exports draw from the same source observation IDs.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {nationalPrimary,nationalStockMeasure,nationalGap,nationalObservations,NATIONAL_PRIMARY,nationalValue} from '../src/data/nationalIndicators.js';
import {requireNationalProfileRecord,nationalProfileExportFields,nationalAtlasCSVRow} from '../src/data/nationalExportFields.js';
import {nationalMethodKind} from '../src/data/nationalSummary.js';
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
const expected={bi:[1.5,172114,68626],cv:[18562,18562,10875],cd:[637605,null,637605],cf:[69880,null,69880],sc:[18468,null,18468],st:[7865,null,2637],lr:[102074,null,102074],ug:[1022577,null,1022577],cg:[202147,202147,null],gw:[1933,null,1933],ma:[148152,253392,148152],mr:[125933,null,125933],ga:[287379,228979,287379],dj:[83279,83279,72123],ao:[586480,null,586480],tz:[283267,null,283267],ci:[2234800,2234800,6460062],rw:[366794,366794,117375],tn:[66349,null,66349]};
for(const [iso,items] of Object.entries(expected)){const c=byIso[iso];assert.deepEqual([nationalPrimary(c)?.source.value??null,nationalStockMeasure(c,'birth')?.source.value??null,nationalStockMeasure(c,'citizenship')?.source.value??null],items,iso);}
for(const iso of ['dz','er','et','eg','so','sd','ss'])assert.equal(nationalPrimary(byIso[iso]),null,'No national stock falsely supplied: '+iso);
assert.deepEqual(byIso.ss.census.sources.slice(2,5).map(s=>s.value),[39118,28860,10258]); 
assert.equal(byIso.ss.census.sources.slice(11,53).filter((s,i)=>i%3===0).reduce((n,s)=>n+s.value,0),39118);
assert.equal(byIso.eg.migration_survey_report.sources.slice(257,268).reduce((n,s)=>n+s.value,0),9012582);
assert.equal(byIso.eg.migration_survey_report.sources[274].sourceStatus,'partial');
assert.equal(nationalGap(byIso.ma),37083);assert.equal(nationalGap(byIso.tn),3148);assert.equal(nationalGap(byIso.rw),null,'Different years cannot imply measurement difference');
let count=0,largest=0,largestSummary=0;
for(const c of records){
 const idx=nationalIndex[c.iso2],source=all.find(x=>x.iso2===c.iso2);
 assert.equal(idx.unDesa2024,Number(source.stock));assert.equal(idx.count,nationalObservations(c).length);
 for(const basis of ['primary','birth','citizenship']){
  const selected=basis==='primary'?nationalPrimary(c):nationalStockMeasure(c,basis);
  assert.equal(idx[basis]?.source.value,selected?.source.value);assert.equal(idx[basis]?.source.observationId,selected?.source.observationId);
 }
 for(const lang of ['fr','en']){
   const primary=nationalPrimary(c),allRows=nationalObservations(c,{numericOnly:false});
   const brief=buildReport({id:'country',iso:c.iso2,nationalData:c},lang);
   if(primary)assert.equal(brief.metrics[0][0],nationalValue(primary.source,lang));
   assert.match(brief.lead,/non exhaustive|non-exhaustive/i);
   assert.ok(brief.nationalObservationIds.length<=allRows.length);
   assert.ok(brief.sources.some(r=>r[1].endsWith('/'+c.iso2+'.csv')));
   const summaryPdf=await renderReport(brief).text();
   const summaryPages=Number(summaryPdf.match(/\/Type \/Pages \/Count (\d+) /)[1]);
   assert.ok(summaryPages>0&&summaryPages<=5,c.iso2+' summary too long '+summaryPages);
   largestSummary=Math.max(largestSummary,summaryPages);
   const d=buildReport({id:'country',iso:c.iso2,nationalData:c,fullNational:true},lang);
   assert.equal(d.nationalObservationIds.length,allRows.length);
   const nationalTables=d.blocks.filter(b=>Array.isArray(b.rows)&&b.wrapRows);
   assert.equal(nationalTables.reduce((n,b)=>n+b.rows.length,0),allRows.length,c.iso2+' all national rows in full PDF');
   assert.equal(nationalTables.reduce((n,b)=>n+b.rowLinks.length,0),allRows.length,c.iso2+' exact source link per observation');
   const pdf=await renderReport(d).text();assert.ok(pdf.startsWith('%PDF-1.4'));
   const ids=new Set(pdf.match(new RegExp(c.iso2+'-(?:census|migration_survey_report|administrative)-\\d+','g'))||[]);
   for(const {source} of allRows)assert.ok(ids.has(source.observationId),source.observationId+' missing from full PDF');
   const pages=Number(pdf.match(/\/Type \/Pages \/Count (\d+) /)[1]);assert.ok(Number.isInteger(pages)&&pages>0,c.iso2+' invalid dossier page count '+pages);largest=Math.max(largest,pages);
   count+=2;
 }
}
for(const layer of ['national-coverage','national-birth','national-citizenship'])for(const lang of ['fr','en']){
 const report=buildReport({id:'national-map',layer,items:all},lang);assert.equal(report.blocks[0].rows.length,54);
 assert.ok((await renderReport(report).text()).startsWith('%PDF-1.4'));count++;
}
const app=readFileSync('src/App.jsx','utf8')+'\n'+readFileSync('src/PageAtlas.jsx','utf8')+'\n'+readFileSync('src/PageProfile.jsx','utf8');assert.ok(app.indexOf('<NationalProfileSummary record={nationalRecord}')>app.indexOf('id="fiche-m2"'));
assert.match(app,/toCSV\(\[\.\.\.nationalRows,\.\.\.intlRows\]\)/);
assert.match(app,/NationalComparisonExplorer/);assert.ok(!app.includes('<NationalThematicSnapshot'));for(const page of ["PageGovernance","PageMobility"])assert.match(readFileSync("src/"+page+".jsx","utf8"),/id="national-thematic-evidence"/);
for(const s of ['national-coverage','national-birth','national-citizenship'])assert.ok(app.includes(s));
console.log('54 pays, '+totals.observations+' observations; index, 3 couches nationales, écarts same-year, ' +count+' PDF enrichis (max '+largestSummary+' pages synthèse, '+largest+' pages intégrales), exports et priorité nationale contrôlés.');

// Export integrity: no silently international-only country file on load failure.
await assert.rejects(requireNationalProfileRecord('ma',null,async()=>{throw Error('offline')}));
await assert.rejects(requireNationalProfileRecord('ma',byIso.rw,async()=>byIso.rw));
assert.equal(await requireNationalProfileRecord('ma',byIso.ma,async()=>{throw Error('not needed')}),byIso.ma);
assert.equal(await requireNationalProfileRecord('',null,async()=>{throw Error('regional') }),null);
for(const c of records){
 for(const [layer,m] of [['national-coverage',nationalPrimary(c)],['national-birth',nationalStockMeasure(c,'birth')],['national-citizenship',nationalStockMeasure(c,'citizenship')]]){
  const s=m?.source, row=nationalAtlasCSVRow(c.iso2,c.countryEn,nationalIndex[c.iso2],layer,'en');
  assert.equal(row.value,s?.value??null);assert.equal(row.observation_id,s?.observationId??'');assert.equal(row.report_key,s?.reportKey??'');
  assert.equal(row.value_relation,s?.valueRelation??'');assert.equal(row.source_origin,s?.sourceOrigin??'');
  assert.equal(row.method_kind,s?nationalMethodKind(s)??'':'');assert.equal(row.unit,s?.unit?.en??'');
  assert.equal(row.un_desa_2024,c.unDesa2024.value);
  if(s){const f=nationalProfileExportFields(s);assert.equal(f.Portal,s.portal??'');assert.equal(f.Document_access,s.documentAccess??'');assert.equal(f.Method_kind,nationalMethodKind(s)??'');assert.equal(f.Duplicate_of,s.duplicateOf??'');}
 }
}
assert.deepEqual(Object.keys(nationalProfileExportFields(null)),['Portal','Document_access','Method_kind','Duplicate_of','Alternate_access_URL']);

assert.equal(nationalProfileExportFields({duplicateOf:'ma-census-0'}).Duplicate_of,'ma-census-0');
const retainedDuplicates=records.flatMap(c=>nationalObservations(c,{numericOnly:false}).filter(r=>r.source.duplicateOf));
assert.equal(retainedDuplicates.length,7);
assert.equal(nationalProfileExportFields(null).Duplicate_of,'');
for(const {source} of retainedDuplicates)assert.equal(nationalProfileExportFields(source).Duplicate_of,source.duplicateOf);
