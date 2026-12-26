import assert from 'node:assert/strict';
import {pairs,prepareComparison,comparison,comparisonRanks,axisExtent,atlasComparisonPath,matchedMeasurePairs,pairedRanksFor} from '../src/data/comparisons.js';
import {regionLabels,scopeCountries} from '../src/data/atlasScope.js';
import {buildReport} from '../src/pdf/reports.js';
import {renderReport} from '../src/pdf/renderReport.js';

let total=0;
for(const lang of ['fr','en']){
  for(const region of ['all',...Object.keys(regionLabels)]){
    for(const [pair,[x,y]] of pairs.entries()){
      const view=comparison(pair,region,lang,'ma');
      const report=buildReport({id:'comparison',pair,region,spot:'ma'},lang);
      const select=prepareComparison(pair,region,lang);
      const first=select();
      assert.equal(first.hit?.iso,comparison(pair,region,lang==='en'?'fr':'en').hit?.iso);
      for(const row of first.rows){
        const next=select(row.iso);
        assert.equal(next.hit?.iso===row.iso,first.valid.includes(row));
        assert.strictEqual(next.tests,first.tests);
        assert.strictEqual(next.ranks,first.ranks);
        assert.equal(next.unavailable?.iso,first.valid.includes(row)?undefined:row.iso);
      }
      if(view.valid.length<9){
        assert.equal(view.range,null);
        assert.doesNotMatch(view.interpretation,/Le sens de la relation change|reverse the direction/);
      }
      assert.ok(view.question);
      assert.doesNotMatch(view.label(x)+' '+view.label(y),/20\d\d · 20\d\d/);
      assert.ok(view.valid.every(r=>r.x<=view.extents.x&&r.y<=view.extents.y));
      assert.equal(report.plot.extents.x,view.extents.x);
      if(view.matched){
        assert.equal(report.blocks[0].cols.length,6);
        assert.equal(Object.keys(view.ranks).length,view.valid.length);
      }
      if(view.hit){
        assert.ok(view.example.includes(view.hit.name));
        assert.ok(view.interpretation && report.plot.note.includes(view.interpretation));
      }
      assert.doesNotMatch(view.example,/undefined|NaN|Infinity/);
      for(const row of view.rows){
        assert.ok(row.x===null || Number.isFinite(row.x));
        assert.ok(row.y===null || Number.isFinite(row.y));
        assert.equal(view.valid.includes(row),row.x!=null && row.y!=null);
      }
      assert.equal(report.plot.points.length,view.valid.length);
      assert.equal(report.blocks[0].rows.length,scopeCountries(region).length);
      assert.equal(report.plot.hit?.iso,view.hit?.iso);
      assert.equal(report.metrics[0][0],view.valid.length+' / '+view.rows.length);
      if(view.valid.length<8)assert.equal(view.rho,null);
      if(view.valid.length<9)assert.deepEqual(view.tests,[]);
      const address=new URL(report.url);
      assert.equal(address.searchParams.get('comparaison'),x+'-'+y);
      assert.equal(address.searchParams.get('zone'),region);
      assert.equal(address.hash,'#comparateur');
      const pdf=await renderReport(report).text();
      assert.doesNotMatch(pdf,/NaN|undefined|Infinity|\[object Object\]/);
      assert.ok(pdf.includes(report.url));
      total++;
    }
  }
}
console.log(total+' comparaisons en PDF, périmètres, seuils et adresses vérifiés.');

for(const lang of ['fr','en']){
  const key='cash-cashUsd',i=pairs.findIndex(p=>p.slice(0,2).join('-')===key);
  const v=comparison(i,'all',lang);
  assert.equal(v.hit.iso,'gm');assert.deepEqual(v.ranks.gm,{x:1,y:21});
  assert.deepEqual(v.extents,{x:25,y:30000});
  assert.equal(v.leaders.y[0].iso,'eg');
  const route=new URL(atlasComparisonPath(lang,'argent-usd','af_med','ma'),'https://example.test');
  assert.equal(route.searchParams.get('comparaison'),key);
  assert.equal(route.searchParams.get('zone'),'af_med');
  assert.equal(route.searchParams.get('pays'),'ma');
  assert.equal(route.hash,'#comparateur');
  assert.ok(pairs.some(([a,b])=>a==='share'&&b==='refugeRate'));
  assert.deepEqual(comparisonRanks([{iso:'a',x:2,y:1},{iso:'b',x:2,y:3},{iso:'c',x:1,y:2}]),{a:{x:1.5,y:3},b:{x:1.5,y:1},c:{x:3,y:2}});
}
console.log('Classements appariés, axes lisibles, accès Atlas et comparaison normalisée vérifiés.');

const atlasRanks=pairedRanksFor(scopeCountries('all'),'argent-usd');
assert.equal(atlasRanks.count,41);assert.deepEqual(atlasRanks.ranks.ma,{x:3,y:9});assert.deepEqual(atlasRanks.ranks.gm,{x:21,y:1});
