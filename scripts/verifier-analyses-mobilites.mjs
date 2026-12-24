import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {mobilityAnalysis,mobilityAnalysisReferences} from '../src/data/mobilityAnalysis.js';
import {libraryData} from '../src/data/library.js';
import {buildReport} from '../src/pdf/reports.js';
import {rankedCorridors} from '../src/data/corridorViews.js';
import {scopeCountries} from '../src/data/atlasScope.js';
import {labourSeries} from '../src/data/africanEvidence.js';
const normalize=url=>url.split('#')[0].replace(/^https:\/\/www\./,'https://');
const known=new Set(libraryData.flatMap(g=>g.items.map(i=>normalize(i.url||''))));
for(const r of Object.values(mobilityAnalysisReferences)) assert.ok(known.has(normalize(r.url)),r.label);
const c=scopeCountries('all'),by=iso=>c.find(r=>r.iso2===iso);
assert.ok(Number(by('ci').stock)>Number(by('ga').stock));
assert.ok(Number(by('ci').evolution)<Number(by('ga').evolution));
assert.ok(by('ug').refugees_hosted>by('td').refugees_hosted);
assert.ok(by('ug').refugees_per100k<by('td').refugees_per100k);
assert.ok(by('et').idp_disaster>by('ss').idp_disaster);
assert.ok(by('et').idp_disaster_per100k<by('ss').idp_disaster_per100k);
assert.equal(Math.round((labourSeries.at(-1).total/labourSeries[0].total-1)*100),41);
for(const lang of ['fr','en']){
  for(const [view,id] of [['corridors','corridors'],['travail','labour'],['contraintes','forced'],['climat','climate']]){
    const a=mobilityAnalysis(view,lang),doc=buildReport({id,items:id==='corridors'?rankedCorridors(2024,30):[]},lang);
    assert.equal(a.lead.length,2);
    assert.ok(!/NaN|undefined/.test(a.lead.join(' ')+a.brief));
    assert.ok(doc.lead.includes(a.brief),id);
    assert.ok(a.refs.every(r=>doc.sources.some(([,u])=>u===r.url)),id);
  }
  const a=mobilityAnalysis('remittances',lang),doc=buildReport({id:'labour'},lang);
  assert.ok(doc.blocks.flatMap(b=>b.cards||[]).some(c=>c.body?.includes(a.brief)&&c.refs.some(r=>r.url===a.refs[0].url)));
}
const story=readFileSync('src/SectionStory.jsx','utf8');
for(const view of ['corridors','travail','contraintes','climat']){
 assert.ok(story.includes(`lead:mobilityAnalysis('${view}',lang).lead`));
}
console.log('Analyses bilingues : comparaisons absolues/relatives, références en bibliothèque et synthèses PDF vérifiées.');

// The narrative follows the evidence: labour series, remittances, policy and
// country ratifications. No detached caveat or duplicate map button.
const app=readFileSync('src/App.jsx','utf8');
const labour=app.slice(app.indexOf('const TabLabour ='),app.indexOf('const TabClimat ='));
assert.ok(labour.indexOf('<LabourTrend')<labour.indexOf('mobility-remittance-analysis'));
assert.ok(labour.indexOf('mobility-remittance-analysis')<labour.indexOf('labour-policy-reading'));
assert.equal((labour.match(/<AtlasJump/g)||[]).length,1);
assert.ok(labour.includes('layer="argent-usd"')&&!labour.includes('Le résultat porte sur les dix pays observés'));
const forced=app.slice(app.indexOf('const TabForced ='),app.indexOf('const VOLETS_MOBILITES'));
assert.ok(forced.includes("series==='conflict'?'deplace'")&&forced.includes('editorial-columns--four'));
assert.ok(!forced.includes('Une décennie de bascule'));
assert.ok(!libraryData.flatMap(g=>g.items).some(i=>i.desc?.fr?.includes('le déficit ne se situe pas dans la collecte')));
console.log('Ordre de lecture, sources, liens contextuels et suppression des doublons vérifiés.');
