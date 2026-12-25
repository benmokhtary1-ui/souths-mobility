// Transport-only copies, generated from the exact published JSON and CSV.
// Preserve every original URL and check decompression byte-for-byte.
import assert from 'node:assert/strict';
import {readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
const dir=process.argv[2]||'dist/data/national-sources';
const files=readdirSync(dir);
for(const extension of ['json','csv']){
 const names=files.filter(name=>new RegExp('^[a-z]{2}\\.'+extension+'$').test(name)).sort();
 assert.equal(names.length,54,'Expected 54 complete '+extension+' national files');
 let original=0,compressed=0;
 for(const name of names){
  const raw=readFileSync(join(dir,name));
  const zipped=gzipSync(raw,{level:6});
  assert.deepEqual(gunzipSync(zipped),raw,name+' lossless transport');
  writeFileSync(join(dir,name+'.gz'),zipped);
  original+=raw.length;compressed+=zipped.length;
 }
 console.log('54 '+extension.toUpperCase()+' gzip, contrôlés octet pour octet : '+original+' → '+compressed+' octets.');
}
