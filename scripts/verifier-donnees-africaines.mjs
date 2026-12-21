import assert from 'node:assert/strict';
import {countryData} from '../src/data/countries.js';
import {voices,surveyKeys,diagnostic,labourSeries,ugandaBorders,median,spearman} from '../src/data/africanEvidence.js';
import {unhcrByCountry} from '../src/unhcrData.js';
import {buildReport} from '../src/pdf/reports.js';

const all=Object.values(countryData).flat();
const surveyed=all.filter(c=>voices[c.iso2]);
assert.equal(all.length,54);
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
