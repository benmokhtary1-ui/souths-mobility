import {remittanceContext} from '../src/data/remittanceContext.js';
import {openingNote} from '../src/data/openingNote.js';
import assert from 'node:assert/strict';
import {scopeCountries,regionSummary} from '../src/data/atlasScope.js';
import {PAIRED_LAYERS,pairedLeader,pairedValue,per100k,usdAt,USD_RELEASE,POP_RELEASE} from '../src/data/pairedIndicators.js';
import {remittanceAt} from '../src/data/remittances.js';
import {buildReport} from '../src/pdf/reports.js';
import {renderReport} from '../src/pdf/renderReport.js';
import {corridorCsvRows} from '../src/data/corridorViews.js';
const all=scopeCountries('all');
assert.equal(USD_RELEASE,'2026-12-16');assert.equal(POP_RELEASE,USD_RELEASE);
assert.equal(all.length,54);
for(const y of [2024,2025]){
  const a=all.filter(c=>usdAt(c.iso2,y)!=null).map(c=>c.iso2),b=all.filter(c=>remittanceAt(c,y)!=null).map(c=>c.iso2);
  assert.deepEqual(a,b);assert.equal(a.length,y===2024?41:31);
}
assert.equal(pairedLeader(all,'argent').active.country.iso2,'gm');
assert.equal(pairedLeader(all,'argent').other.country.iso2,'eg');
assert.equal(usdAt('ma',2024),12509031110.6267);
assert.equal(all.find(c=>c.iso2==='ma').female_count,53877);
assert.equal(regionSummary(all,true).female_count,13598724);
assert.equal(all.reduce((s,c)=>s+c.population_2024,0),1513340011);
assert.ok(all.every(c=>c.population_2025>0));
assert.equal(per100k(0,10),0);assert.equal(per100k(null,10),null);assert.equal(per100k(10,0),null);
for(const c of all){
  assert.equal(c.refugees_per100k,per100k(c.refugees_hosted,c.population_2024));
  assert.equal(c.idp_conflict_per100k,per100k(c.idp_conflict,c.population_2025));
  assert.equal(c.idp_disaster_per100k,per100k(c.idp_disaster,c.population_2025));
}
for(const [layer,m] of Object.entries(PAIRED_LAYERS)){
  const o=PAIRED_LAYERS[m.comp];assert.equal(o.comp,layer);assert.equal(m.year,o.year);
  for(const lang of ['fr','en']){
    const doc=buildReport({id:'atlas',layer,items:all},lang);
    assert.ok(doc.mapNote.includes(all.filter(c=>pairedValue(c,m.key)!=null).length+' / 54'));
    assert.equal(doc.blocks[0].rows.length,54);
    assert.equal(doc.blocks[0].cols.length,3);
    assert.ok(m.source.every(s=>doc.sources.some(r=>r[1]===s.url)));
    assert.ok(o.source.every(s=>doc.sources.some(r=>r[1]===s.url)));
    assert.doesNotMatch(await renderReport(doc).text(),/NaN|undefined|Infinity/);
  }
}
for(const c of corridorCsvRows()){
  const a=c.share_destination_stock_pct_2024;
  assert.ok(a===null||a>=0&&a<=100);
  assert.equal(a===null,c.stock_2024===null);
}
console.log('12 indicateurs appariés; 24 PDF; 54 populations, stocks féminins exacts et 2 862 parts bilatérales; couverture commune WDI, zéros et valeurs manquantes vérifiés.');

for(const lang of ['fr','en']){
  const ctx=remittanceContext(lang);
  assert.deepEqual(ctx.coverage.map(r=>r.both),[41,31]);
  assert.equal(ctx.differingLatest,1);
  assert.equal(ctx.distribution.reduce((n,r)=>n+r.shares,0),54);
  assert.equal(ctx.distribution.reduce((n,r)=>n+r.amounts,0),54);
  const ss=all.find(c=>c.iso2==='ss');
  assert.deepEqual([ss.remittances_year,ss.remittances_usd_year],[2015,2023]);
  assert.ok(ctx.vintage.includes('2015')&&ctx.vintage.includes('2023'));
  const note=openingNote(lang);
  assert.ok(note.chapters.some(ch=>ch.paragraphs.includes(ctx.example)));
  for(const id of ['home','method','labour']){
    const report=buildReport({id},lang);
    assert.ok(report.sources.some(r=>r[1].endsWith('BX.TRF.PWKR.CD.DT')) || report.blocks.some(b=>b.cards?.some(c=>c.refs?.some(r=>r.url.endsWith('BX.TRF.PWKR.CD.DT')))));
    const pdf=await renderReport(report).text();
    if(id!=='labour')assert.ok(Number(pdf.match(/\/Type \/Pages \/Count (\d+) /)[1])<=2);
  }
}
console.log('Note, méthode et économie : deux séries WDI, couverture commune et millésimes distincts vérifiés en FR/EN.');
