import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {africaCountryPaths,AFRICA_VIEWBOX} from '../src/africaMapPaths.js';
import {AFRICA_DECORATIVE_PATH,AFRICA_PREVIEW_VIEWBOX,AFRICA_COUNTRY_FRAMES} from '../src/africaPreview.js';
assert.equal(AFRICA_PREVIEW_VIEWBOX,AFRICA_VIEWBOX);
assert.equal(Object.keys(AFRICA_COUNTRY_FRAMES).length,54);
for(const [id,d] of Object.entries(africaCountryPaths)){
 const pts=[...d.matchAll(/(-?[0-9.]+)[ ,](-?[0-9.]+)/g)].map(m=>[+m[1],+m[2]]);
 const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
 const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),pad=Math.max(x1-x0,y1-y0)*.05;
 assert.equal(AFRICA_COUNTRY_FRAMES[id],[x0-pad,y0-pad,x1-x0+pad*2,y1-y0+pad*2].map(x=>x.toFixed(1)).join(' '),id);
}
assert.ok(AFRICA_DECORATIVE_PATH.length<Object.values(africaCountryPaths).join(' ').length*.25);
assert.ok(!('732' in AFRICA_COUNTRY_FRAMES));
if(process.argv.includes('--dist')){
 const html=readFileSync('dist/index.html','utf8');
 const loaded=[...html.matchAll(/["']\/assets\/([^"']+\.js)["']/g)].map(m=>m[1]);
 assert.ok(loaded.some(f=>readFileSync('dist/assets/'+f,'utf8').includes(AFRICA_DECORATIVE_PATH.slice(0,200))), 'Decorative preview is available immediately');
 assert.ok(!loaded.some(f=>f.startsWith('africaMapPaths-')));
 assert.ok(readdirSync('dist/assets').some(f=>f.startsWith('africaMapPaths-')));
}
console.log('Same projection, 54 exact country frames, decorative union only; detailed geometry remains intact.');
