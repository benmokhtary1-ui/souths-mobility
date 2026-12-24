// Transport-only copies of each complete, already-generated national dossier.
// No field, reference, value or JSON/CSV export is changed. Original URLs stay
// valid; clients without native gzip decoding can use the JSON directly.
import assert from 'node:assert/strict';
import {readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
const dir=process.argv[2]||'dist/data/national-sources';
const files=readdirSync(dir).filter(name=>/^[a-z]{2}\.json$/.test(name)).sort();
assert.equal(files.length,54,'Expected the 54 complete country dossiers');
let original=0,compressed=0;
for(const name of files){
 const raw=readFileSync(join(dir,name));
 const zipped=gzipSync(raw,{level:6});
 assert.deepEqual(gunzipSync(zipped),raw,name+' lossless transport');
 writeFileSync(join(dir,name+'.gz'),zipped);
 original+=raw.length;compressed+=zipped.length;
}
console.log('54 dossiers gzip, contrôlés octet pour octet : '+original+' → '+compressed+' octets.');
