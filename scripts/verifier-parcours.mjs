import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JOURNEY_STEPS,journeyStage,METHOD_STEP,ABOUT_STEP} from '../src/data/readingJourney.js';
import {readCorridor,claimPath,corridorPath} from '../src/data/deepLinks.js';
import {BILATERAL_ROWS,BILATERAL_YEARS} from '../src/data/bilateralCorridors.js';
import {evidenceCheckData} from '../src/narrativesData.js';
const sitemap=readFileSync(new URL('../public/sitemap.xml',import.meta.url),'utf8');
assert.equal(JOURNEY_STEPS.length,4);
assert.deepEqual(JOURNEY_STEPS.map(s=>s.fr.verb),['Vérifier','Situer','Comprendre','Examiner']);
assert.ok(JOURNEY_STEPS[2].fr.path.endsWith('/corridors'));
assert.ok(JOURNEY_STEPS.every(s=>s.fr.subject&&s.en.subject));
assert.deepEqual(['evidence','sources','data','atlas','mobilites','governance','about'].map(journeyStage),[0,0,0,1,2,3,-1]);
for(const lang of ['fr','en']){
  for(const s of [...JOURNEY_STEPS,METHOD_STEP,ABOUT_STEP])assert.ok(sitemap.includes('https://souths-mobility.vercel.app'+s[lang].path+'</loc>'));
  for(const f of evidenceCheckData){assert.equal(claimPath(lang,f.id).split('/').at(-1),f.id);}
  for(const row of BILATERAL_ROWS)for(const year of BILATERAL_YEARS){
    const pair=row[0]+'-'+row[1],url=new URL(corridorPath(lang,pair,year),'https://souths-mobility.vercel.app');
    assert.deepEqual(readCorridor(url.search),{pair,year,origin:String(row[0]),destination:String(row[1])});
  }
}
assert.equal(readCorridor('?pair=999-999&year=2024'),null);
assert.equal(readCorridor('?pair=12-24&year=2026'),null);
console.log('4 étapes, 79 affirmations et 2 862 couples × 8 millésimes · liens FR/EN vérifiés.');
