import assert from 'node:assert/strict';
import {countryData} from '../src/data/countries.js';
import {voices,surveyKeys,diagnostic,labourSeries,ugandaBorders,median,spearman} from '../src/data/africanEvidence.js';
import {unhcrByCountry} from '../src/unhcrData.js';
import {iiagRank,IIAG_SOURCE} from '../src/iiagData.js';
import {buildReport} from '../src/pdf/reports.js';

const all=Object.values(countryData).flat();
const surveyed=all.filter(c=>voices[c.iso2]);
assert.equal(all.length,54);
// IIAG 2026, Key Findings p.13: 2025 overall ranks, with official ties.
assert.equal(IIAG_SOURCE.year,2025);
assert.equal(IIAG_SOURCE.edition,2026);
assert.equal(Object.keys(iiagRank).length,54);
assert.ok(all.every(c=>iiagRank[c.iso2]));
assert.deepEqual(Object.values(iiagRank).map(c=>c.iiag).sort((a,b)=>a-b),Array.from({length:54},(_,i)=>({8:7,31:30,34:33,39:38}[i+1]??i+1)));

// Source coverage, not inferred zeros: verified against the GIDD workbook by
// scripts/verifier-pays-sources.py. Keep this invariant in the Node checks too.
assert.equal(all.filter(c=>Number.isFinite(c.idp_conflict)).length,19);
assert.equal(all.filter(c=>Number.isFinite(c.idp_disaster)).length,33);
assert.equal(all.filter(c=>c.idp_conflict===null).length,35);
assert.equal(all.filter(c=>c.idp_disaster===null).length,21);
assert.equal(all.find(c=>c.iso2==='cg').idp_disaster,8);
assert.equal(all.reduce((sum,c)=>sum+(c.idp_conflict??0),0),28995700);
assert.equal(all.reduce((sum,c)=>sum+(c.idp_disaster??0),0),2756304);

assert.equal(surveyed.length,38);
assert.equal(Object.keys(voices).length,38);
for(const row of Object.values(voices)){
  for(const k of surveyKeys)assert.ok(Number.isInteger(row[k])&&row[k]>=0&&row[k]<=100);
  assert.ok(row.easy+row.difficult<=101 && row.support+row.limit<=101 && row.lot+row.some+row.little<=101);
}
assert.deepEqual(surveyKeys.map(k=>Math.round(surveyed.reduce((s,c)=>s+voices[c.iso2][k],0)/38)),[56,40,23,63,25,9,11]);
assert.deepEqual(labourSeries.map(r=>r.year),Array.from({length:13},(_,i)=>2010+i));
assert.ok(labourSeries.every(r=>Math.abs(r.male+r.female-r.total)<.101));
assert.equal(ugandaBorders.at(-1).arrivals,2061);
assert.equal(ugandaBorders.at(-1).departures,2250);
assert.equal(all.filter(c=>c.refugees_hosted===0).length,2);
assert.equal(all.filter(c=>c.refugees_hosted==null).length,2);
for(const k of ['asylum','idps','refugees','stateless']){
  assert.equal(all.filter(c=>[2014,2024].every(y=>Number.isFinite(unhcrByCountry[c.iso2]?.[y]?.[k]))).length,49);
}
assert.equal(median([1,2,null,4,10]),3);
assert.equal(spearman([1,2,3],[4,4,4]),null);
assert.equal(spearman([1,2,2,4],[4,2,2,1]),-1);
assert.equal(spearman([3,4,null,6],[2,4,9,8]),1);
const result=diagnostic(all.map(({iso2:iso})=>({iso,x:voices[iso]?.support,y:voices[iso]?.easy})));
assert.equal(result.valid.length,38);
assert.equal(result.tests.length,38);
assert.ok(Math.abs(result.rho-.074845)<1e-6);
for(const [layer,count] of Object.entries({opinion:38,aspirations:38,frontieres:38,argent:30,refugies:52})){
  const report=buildReport({id:'atlas',layer,items:all},'fr');
  assert.ok(report.mapNote.includes(count+' / 54'),layer);
}
console.log('54 pays, 38 enquêtes, 13 années JLMP, données HCR, rangs et couverture des cartes vérifiés.');

import {base2010,strict2010,censusQuestionDepth,ghanaSeries} from '../src/data/measurement.js';
import {renderReport} from '../src/pdf/renderReport.js';
assert.equal(base2010,47);
assert.equal(strict2010,45);
assert.deepEqual(censusQuestionDepth.map(q=>q.pctRound),[97.9,89.4,85.1,48.9,14.9,12.8]);
assert.deepEqual(censusQuestionDepth.map(q=>q.pct54),[85.2,77.8,74.1,42.6,13,11.1]);
assert.deepEqual(ghanaSeries.map(g=>g.rows.length),[5,6]);
for(const group of ghanaSeries)assert.ok(Math.abs(group.rows.reduce((sum,row)=>sum+row[2],0)-100)<.2);
assert.equal(labourSeries.find(r=>r.year===2019).total,12.9);
for(const lang of ['fr','en']){
  for(const id of ['data','corridors']){
    const report=buildReport({id,items:[]},lang);
    const tables=report.blocks.filter(b=>b.rows);
    if(id==='data'){
      assert.equal(tables.at(-1).rows.length,6);
      assert.equal(tables.at(-1).rows.at(-1)[2],lang==='fr'?'12,8':'12.8');
    }else assert.equal(tables.filter(b=>b.title.includes('Ghana')).length,2);
    assert.doesNotMatch(await renderReport(report).text(),/\b(?:undefined|NaN)\b|\[object Object\]/);
  }
}
console.log('Census denominators, Ghana tables, labour series and bilingual data exports verified.');

// Exported observations remain independently interpretable after download.
const {nationalProvenance,exportSources,treatyProvenance}=await import('../src/data/exportMetadata.js');
const {treatyLists}=await import('../src/data/treatyLists.js');
for(const country of all) {
  const meta=nationalProvenance(country);
  assert.equal(meta.migrant_stock_reference_year,2024);
  assert.equal(meta.migrant_stock_unit,'persons');
  for(const field of ['migrant_stock_source_url','idp_source_url','refugees_source_url','avoi_source_url','ilo_source_url','remittances_source_url'])assert.match(meta[field],/^https:\/\//);
  for(const [key,list] of Object.entries(treatyLists)){
    assert.equal(meta['au_'+key+'_source_url'],list.url);
    assert.equal(meta['au_'+key+'_list_as_of'],list.asOf);
    assert.equal(meta['au_'+key+'_deposit_date'],list.records[country.iso2]&&list.records[country.iso2]!=='signed'?list.records[country.iso2]:null);
  }
}
assert.match(exportSources.census,/unstats\.un\.org/);
console.log('Métadonnées et listes de statut des 54 pays vérifiées.');
