import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {mobilityAnalysis,mobilityAnalysisReferences} from '../src/data/mobilityAnalysis.js';
import {libraryData} from '../src/data/library.js';
import {buildReport} from '../src/pdf/reports.js';
import {rankedCorridors} from '../src/data/corridorViews.js';
import {scopeCountries} from '../src/data/atlasScope.js';
import {labourSeries} from '../src/data/africanEvidence.js';
import {nationalIndex} from '../src/data/nationalIndex.js';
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
    assert.equal(a.lead.length,view==='corridors'?3:2);
    if(view==='corridors'){
      for(const key of ['birth','citizenship']){
        const count=Object.values(nationalIndex).filter(c=>c[key]?.source).length;
        assert.ok(a.lead[0].includes(String(count)));
      }
      assert.ok(a.refs.some(r=>r.url.endsWith('#national-sources')));
    }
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
const app=readFileSync('src/PageMobility.jsx','utf8');
const labour=app.slice(app.indexOf('const TabLabour ='),app.indexOf('const TabClimat ='));
assert.ok(labour.indexOf('<LabourTrend')<labour.indexOf('mobility-remittance-analysis'));
assert.ok(labour.indexOf('mobility-remittance-analysis')<labour.indexOf('labour-policy-reading'));
assert.equal((labour.match(/<AtlasJump/g)||[]).length,1);
assert.ok(labour.includes('layer="argent-usd"')&&!labour.includes('Le résultat porte sur les dix pays observés'));
const forced=app.slice(app.indexOf('const TabForced ='),app.indexOf('const TabMobilites ='));
assert.ok(forced.includes("series==='conflict'?'deplace'")&&forced.includes('editorial-columns--four'));
assert.ok(!forced.includes('Une décennie de bascule'));
assert.ok(!libraryData.flatMap(g=>g.items).some(i=>i.desc?.fr?.includes('le déficit ne se situe pas dans la collecte')));
console.log('Ordre de lecture, sources, liens contextuels et suppression des doublons vérifiés.');

// Strategic horizon: all sources are in the documentary library, scenario
// and observation periods remain explicit, and PDF summaries link to the text.
const {strategicMobility,strategicReferences,youthLabourChange}=await import('../src/data/strategicMobility.js');
assert.equal(youthLabourChange.length,11);
assert.deepEqual(youthLabourChange.slice(0,2).map(r=>r[2]),[72.6,3.3]);
assert.equal(youthLabourChange.at(-1)[2],-32.7);
for(const [view,id] of [['travail','labour'],['contraintes','forced'],['climat','climate']]){
 for(const lang of ['fr','en']){
  const a=strategicMobility(view,lang);
  assert.ok(a.parts.length>=3&&a.parts.every(p=>p.title&&p.text.length>200&&p.refs.length>0));
  assert.ok(a.refs.every(r=>known.has(normalize(r.url))),view+' source absent de la bibliothèque');
  const pdf=buildReport({id},lang);
  assert.ok(pdf.blocks.some(b=>b.title===a.title&&b.cards?.[0]?.body===a.brief));
  assert.ok(a.refs.every(r=>pdf.sources.some(([,u])=>u===r.url)));
  assert.ok(pdf.sources.some(([,u])=>u.endsWith('#strategic-'+view)));
 }
 assert.ok(app.includes('StrategicMobilityReading view="'+view+'"'));
}
assert.ok(strategicReferences.youth.url.includes('GET_2024_EN.pdf#page=79'));
assert.ok(strategicMobility('travail','fr').parts[0].text.includes('taux d’activité des jeunes constant'));
assert.ok(strategicMobility('climat','en').parts[1].text.includes('not observed counts'));
assert.ok(strategicMobility('contraintes','fr').parts[0].text.includes('Ils ne s’additionnent pas'));
assert.match(app,/classement\.findIndex\(r=>r\.cata===c\.cata\)\+1/);
console.log('Prospective stratégique FR/EN, 11 variations de population active jeune, sources, limites et synthèses PDF vérifiées.');
