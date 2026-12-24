import assert from 'node:assert/strict';
import {existsSync,readFileSync,statSync,unlinkSync} from 'node:fs';
import {join} from 'node:path';
import {RAW_LIMIT} from './national-archives.mjs';
const dir=process.argv[2]||'dist/data/national-sources';
const meta=JSON.parse(readFileSync(join(dir,'exports.json'),'utf8'));
assert.equal(meta.csv.file,'observations.csv');assert.equal(meta.json.file,'registry.json');assert.equal(meta.zip.file,'observations.zip');assert.equal(meta.gzip.file,'registry.json.gz');
for(const [raw,compressed] of [['csv','zip'],['json','gzip']]){
 const file=join(dir,meta[raw].file),archive=join(dir,meta[compressed].file);
 assert.ok(existsSync(archive)&&statSync(archive).size===meta[compressed].bytes,'Compressed export missing or incomplete');
 assert.equal(meta[raw].published,meta[raw].bytes<=RAW_LIMIT);
 if(meta[raw].published)assert.equal(statSync(file).size,meta[raw].bytes);
 else if(existsSync(file)){assert.equal(statSync(file).size,meta[raw].bytes);unlinkSync(file);console.log('Compressed-only production export:',meta[raw].file);}
}
