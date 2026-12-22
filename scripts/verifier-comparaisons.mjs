import assert from 'node:assert/strict';
import {pairs,comparison} from '../src/data/comparisons.js';
import {regionLabels,scopeCountries} from '../src/data/atlasScope.js';
import {buildReport} from '../src/pdf/reports.js';
import {renderReport} from '../src/pdf/renderReport.js';

let total=0;
for(const lang of ['fr','en']){
  for(const region of ['all',...Object.keys(regionLabels)]){
    for(const [pair,[x,y]] of pairs.entries()){
      const view=comparison(pair,region,lang,'ma');
      const report=buildReport({id:'comparison',pair,region,spot:'ma'},lang);
      assert.ok(view.question);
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
