import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {remittanceAt,latestRemittance,REMITTANCE_SOURCE,REMITTANCE_SERIES,REMITTANCE_PROFILE_FROM} from '../src/data/remittances.js';
import {scopeCountries,regionSummary} from '../src/data/atlasScope.js';
import {comparison,pairs} from '../src/data/comparisons.js';
import {buildReport} from '../src/pdf/reports.js';
import * as overview from '../src/data/remittanceOverview.js';
assert.deepEqual(overview.REMITTANCE_SOURCE,REMITTANCE_SOURCE);
const all=scopeCountries('all');
assert.equal(Object.keys(REMITTANCE_SERIES).length,54);
assert.equal(REMITTANCE_SOURCE.asOf,'2026-12-16');
const ma=all.find(c=>c.iso2==='ma');
assert.equal(ma.remittances_year,2025);
assert.equal(ma.remittances,7.42315609035929);
assert.equal(remittanceAt(ma,2024),7.70268335108142);
assert.equal(remittanceAt(ma,2025),7.42315609035929);
assert.equal(remittanceAt(ma,2026),null);
assert.equal(remittanceAt({remittances:0,remittances_year:2024},2024),0);
assert.equal(remittanceAt({remittances:null,remittances_year:2024},2024),null);
for(const c of all){
  assert.equal(overview.remittance2024(c),remittanceAt(c,2024));
  assert.deepEqual(overview.latestRemittance(c.iso2),latestRemittance(c.iso2));
  assert.deepEqual({remittances:c.remittances,remittances_year:c.remittances_year},latestRemittance(c.iso2));
  if(c.remittances_year!==null)assert.ok(c.remittances_year>=REMITTANCE_PROFILE_FROM);
  for(const year of [2024,2025])assert.equal(remittanceAt(c,year),REMITTANCE_SERIES[c.iso2][year]??null);
}
assert.equal(all.filter(c=>remittanceAt(c,2024)!==null).length,41);
assert.equal(all.filter(c=>remittanceAt(c,2025)!==null).length,31);
assert.equal(all.filter(c=>remittanceAt(c,2024)===0).length,0);
assert.equal(regionSummary(all,true).remittanceCoverage,41);
assert.equal(regionSummary(all,true).remittances,2.57);
for(const lang of ['fr','en']){
  const view=comparison(pairs.findIndex(([x,y])=>x==='lot'&&y==='cash'),'all',lang,'ma');
  assert.equal(view.rows.find(r=>r.iso==='ma').y,remittanceAt(ma,2024));
  assert.equal(view.hit.iso,'ma');
  const atlas=buildReport({id:'atlas',layer:'argent',items:all},lang);
  assert.equal(atlas.map.selected,54);
  assert.ok(atlas.mapNote.includes('41 / 54'));
  assert.ok(atlas.blocks[0].rows.some(r=>r[0]===ma.name[lang]&&r[1]===Number(remittanceAt(ma,2024)).toLocaleString(lang,{maximumFractionDigits:3})));
}
const app=['App','PageProfile','PageAtlas'].map(n=>readFileSync(new URL('../src/'+n+'.jsx',import.meta.url),'utf8')).join('\n');
assert.ok(app.includes('remittances_map_2024_pct:remittance2024(c)'));
assert.ok(app.includes('tous.map(c=>remittanceAt(c,year)).filter(Number.isFinite)'));
assert.ok(app.includes('get:c=>remittance2024(c)??NaN'));
console.log('Transferts WDI : 54 séries, 41 observations 2024, 31 en 2025, Maroc et cohérence Atlas/CSV/PDF/comparateur vérifiés.');
