import assert from 'node:assert/strict';
import {regionalCommunities,recMean,countryMean} from '../src/data/communities.js';
import {countryRecAffiliations} from '../src/data/recMembers.js';
import {regionLabels,scopeCountries} from '../src/data/atlasScope.js';
import {buildReport,reportURL} from '../src/pdf/reports.js';
import {renderReport} from '../src/pdf/renderReport.js';
const expected={cedeao:681,cae:541,sadc:496,censad:479,comesa:474,igad:460,ceeac:265,uma:181};
assert.equal(recMean,.447);
assert.equal(countryMean,.456);
let count=0;
for(const lang of ['fr','en']){
  const items=regionalCommunities(lang);
  assert.deepEqual(items.map(c=>c.id),Object.keys(expected));
  const summary=buildReport({id:'recs',items},lang);
  assert.equal(summary.blocks[0].rows.length,8);
  assert.equal(summary.blocks[1].cards.length,8);
  for(const community of items){
    const id=community.id;
    assert.equal(community.avoi,expected[id]/1000);
    assert.ok(community.min<=community.avoi && community.max>=community.avoi);
    for(const region of ['all',...Object.keys(regionLabels)]){
      const countries=scopeCountries(region);
      const report=buildReport({id:'atlas',community,layer:'cer-'+id,items:countries},lang);
      assert.equal(report.map.selected,countries.length);
      const inside=countries.filter(c=>countryRecAffiliations[c.iso2].includes(id));
      assert.deepEqual(report.map.bins.map(b=>b.count),[inside.length,countries.length-inside.length]);
      for(const c of countries)assert.equal(report.map.colors[c.id],report.map.bins[inside.includes(c)?0:1].color);
      assert.equal(report.blocks[0].rows.length,countries.length);
      const link=report.sources.at(-1)[1];
      assert.equal(new URL(link).searchParams.get('cer'),id);
      assert.equal(reportURL(new URL(link+'&q=ignore')),link);
      const pdf=await renderReport(report).text();
      assert.ok(pdf.includes(link));
      assert.doesNotMatch(pdf,/NaN|undefined|Infinity|\[object Object\]/);
      count++;
    }
  }
}
console.log('8 communautés, 2 moyennes et '+count+' cartes PDF contrôlées.');
