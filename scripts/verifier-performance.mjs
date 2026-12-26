import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {nationalIndex,nationalTotals} from '../src/data/nationalIndex.js';
import {nationalMapIndex,nationalTotals as compactTotals} from '../src/data/nationalMapIndex.js';
import {nationalCoverage} from '../src/data/nationalCoverage.js';
import {trimCountryCache} from '../src/data/nationalTransport.js';
assert.deepEqual(compactTotals,nationalTotals);
assert.equal(Object.keys(nationalMapIndex).length,54);
for(const [iso,full] of Object.entries(nationalIndex)){
 const compact=nationalMapIndex[iso];
 assert.equal(nationalCoverage(compact),nationalCoverage(full));
 for(const key of ['primary','birth','citizenship']){
  assert.equal(compact[key]?.source.value,full[key]?.source.value,iso+' '+key);
 }
}
const fake=n=>({census:{sources:{length:n}}});
const cache=new Map([['summary.json',{}],['tn.json',fake(13543)],['dj.json',fake(12246)]]);
trimCountryCache(cache);assert.deepEqual([...cache.keys()],['summary.json','dj.json']);
cache.set('ng.json',fake(7913));trimCountryCache(cache);assert.deepEqual([...cache.keys()],['summary.json','ng.json']);
for(const iso of ['ma','za','gm'])cache.set(iso+'.json',fake(100));
trimCountryCache(cache);assert.deepEqual([...cache.keys()],['summary.json','ma.json','za.json','gm.json']);
assert.ok(Buffer.byteLength(readFileSync('src/data/nationalMapIndex.js'))<6500);
const app=readFileSync('src/App.jsx','utf8'),nav=readFileSync('src/HubNavigation.jsx','utf8');
assert.match(app,/await import\('\.\/data\/nationalIndex\.js'\)/);
assert.match(app,/DeferredPdfCountryDossier/);
assert.match(nav,/connection\?\.saveData/);
assert.match(nav,/onPointerEnter/);
assert.ok(!/import \{ nationalIndex, nationalCountryCSVFields \} from/.test(app));
// Build assertions only when the postbuild invokes this with --dist.
if(process.argv.includes('--dist')){
 const html=readFileSync('dist/index.html','utf8');
 const entry=[...new Set([...html.matchAll(/["']\/assets\/([^"']+\.js)["']/g)].map(m=>m[1]))];
 assert.ok(!entry.some(x=>x.startsWith('nationalIndex-')),'Complete index is deferred');
 assert.ok(readdirSync('dist/assets').some(x=>x.startsWith('nationalIndex-')&&x.endsWith('.js')));
 const raw=entry.reduce((n,f)=>n+readFileSync('dist/assets/'+f).length,0);
 const gz=entry.reduce((n,f)=>n+gzipSync(readFileSync('dist/assets/'+f),{level:9}).length,0);
 assert.ok(raw<860000 && gz<300000,'Improved first-load budget');
 console.log('Perf budget:',raw,'raw /',gz,'gzip');
}
console.log('54 compact map entries, exact numeric values, coverage, full index deferred, connection-aware navigation.');
