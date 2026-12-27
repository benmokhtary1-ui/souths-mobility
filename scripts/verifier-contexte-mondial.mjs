import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {WORLD_CONTEXT as w,globalContext,evidenceGlobalContext,share} from '../src/data/globalContext.js';
import {INTRA_AFRICAIN_UA as intra} from '../src/data/mondeData.js';
import {scopeCountries} from '../src/data/atlasScope.js';
import {nationalTotals} from '../src/data/nationalIndex.js';
const c=scopeCountries('all');
assert.equal(c.length,54);assert.equal(nationalTotals.observations,106947);
assert.equal(w.migration.origin,intra.partants);
assert.equal(w.migration.intra,intra.dansUnAutreEtatUA);
assert.equal(share(w.migration.origin,w.migration.world).toFixed(1),'15.0');
assert.equal(share(w.migration.resident,w.migration.world).toFixed(1),'9.5');
assert.equal(w.labour.year,2022);assert.notEqual(w.labour.africa,w.labour.jlmp);
for(const [key,field] of [['refugees','refugees_hosted'],['conflict','idp_conflict'],['disasters','idp_disaster']]){
 const values=c.map(x=>x[field]).filter(Number.isFinite);
 assert.equal(values.length,w[key].coverage);assert.equal(values.reduce((a,b)=>a+b,0),w[key].africa);
}
for(const lang of ['fr','en']){
 const ctx=globalContext(lang);assert.equal(Object.keys(ctx.tiles).length,8);
 if(lang==='en')assert.ok(ctx.resident.includes('people. The profile resident total'));
 assert.ok(ctx.labour.includes('167'));assert.ok(ctx.labour.includes(lang==='fr'?'14,3':'14.3'));assert.ok(ctx.labour.includes(lang==='fr'?'13,1':'13.1'));
 assert.ok(ctx.resident.includes(lang==='fr'?'9,5':'9.5'));
 assert.ok(ctx.refugees.includes(lang==='fr'?'29,7':'29.7'));
 assert.equal(evidenceGlobalContext('001',lang).length,1);assert.equal(evidenceGlobalContext('002',lang).length,2);
 assert.equal(evidenceGlobalContext('068',lang).length,0); // No fictional equivalent world treaty.
}
for(const path of ['src/HomeKeyFigures.jsx','src/PageMobility.jsx','src/PageAtlas.jsx','src/data/openingNote.js','src/pdf/reports.js','src/PageEvidence.jsx'])assert.match(readFileSync(path,'utf8'),/globalContext|evidenceGlobalContext/);
console.log('Comparaisons monde/Afrique : stocks, parts et dénominateurs, couvertures, séries distinctes, intégrité du corpus FR/EN validées.');
