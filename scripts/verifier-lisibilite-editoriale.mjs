import {homeKeyFigures} from '../src/data/homeKeyFigures.js';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {globalContext,WORLD_CONTEXT} from '../src/data/globalContext.js';
import {destinationDistribution2024,destinationTotal2024} from '../src/data/destinationDistribution.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const files=['src/HomeOpening.jsx','src/HomeKeyFigures.jsx','src/PageMobility.jsx','src/PageGovernance.jsx','src/PageEvidence.jsx','src/data/globalContext.js','src/data/destinationDistribution.js','src/data/methodConventions.js','src/pdf/reports.js','scripts/seo-pages.mjs'];
for(const file of files){
 const value=read(file);
 assert.doesNotMatch(value,/\b54 pays\b(?! africains\b)/,file);
 assert.doesNotMatch(value,/\b54 countries\b(?! in Africa\b)/,file);
}
for(const lang of ['fr','en']){
 const c=globalContext(lang);assert.equal(Object.keys(c.tiles).length,8);
 assert.equal(c.tiles.national,null);assert.equal(c.tiles.kampala,null);
 for(const key of ['resident','work','transfers','refugees','conflict','disasters'])assert.ok(c.tiles[key]?.includes('%'),key);
 assert.ok(c.labour.includes(lang==='fr'?'13,1':'13.1')&&c.labour.includes(lang==='fr'?'14,3':'14.3'));
}
assert.equal(destinationDistribution2024.reduce((s,r)=>s+r.count,0),destinationTotal2024);
assert.equal(destinationTotal2024,WORLD_CONTEXT.migration.origin);
assert.ok(read('src/HomeKeyFigures.jsx').includes('description={context.tiles[r.id]}'));
for(const lang of ['fr','en']){
 const {tiles}=globalContext(lang);
 for(const {id,comparison,value} of homeKeyFigures(lang)){
   if(id==='work'){assert.equal(comparison,undefined);continue}
   const [count,total]=comparison;
   assert.ok(total>0&&count>=0&&count<=total,id);
   if(['national','kampala'].includes(id)){
     assert.equal(total,54);assert.equal(value,count+'/'+total);
   }else{
     const share=new Intl.NumberFormat(lang,{maximumFractionDigits:1}).format(count*100/total);
     assert.ok(tiles[id].startsWith(share),id);
   }
 }
}
assert.ok(read('src/HomeOpening.jsx').includes('compact omitIntra light showBase={false}'));
assert.ok(read('src/PageMobility.jsx').includes('SEUIL_AUTRES_CORRIDORS / 1_000_000'));
assert.ok(read('src/PageMobility.jsx').includes('Ce seuil ne constitue pas un effectif précis'));
console.log('Périmètre africain explicite, légendes allégées, effectifs et réserves méthodologiques conservés.');
