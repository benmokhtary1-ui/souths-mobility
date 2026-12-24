import assert from 'node:assert/strict';
import {readFileSync,statSync,writeFileSync,mkdtempSync,rmSync,existsSync,truncateSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {gunzipSync,inflateRawSync} from 'node:zlib';
import {spawnSync} from 'node:child_process';
import {nationalCSVRows} from './national-csv-stream.mjs';
import {crc32,RAW_LIMIT} from './national-archives.mjs';
const dir='public/data/national-sources';
const read=f=>readFileSync(join(dir,f));
const meta=JSON.parse(read('exports.json')),summary=JSON.parse(read('summary.json'));
assert.deepEqual(meta,summary.exports);
for(const info of Object.values(meta).filter(x=>typeof x==='object'))assert.equal(info.bytes,statSync(join(dir,info.file)).size);
const archive=read('observations.zip'),expected=new Map([['observations.csv',read('observations.csv')],['country-coverage.json',read('country-coverage.json')]]);
let p=0,n=0;
while(archive.readUInt32LE(p)===0x04034b50){
 assert.equal(archive.readUInt16LE(p+8),8);const size=archive.readUInt32LE(p+18),raw=archive.readUInt32LE(p+22),namelen=archive.readUInt16LE(p+26),extra=archive.readUInt16LE(p+28),start=p+30+namelen+extra;
 const name=archive.subarray(p+30,p+30+namelen).toString(),bytes=inflateRawSync(archive.subarray(start,start+size));
 assert.equal(bytes.length,raw);assert.equal(crc32(bytes),archive.readUInt32LE(p+14));assert.ok(expected.has(name));assert.deepEqual(bytes,expected.get(name));expected.delete(name);n++;p=start+size;
}
assert.equal(n,2);assert.equal(expected.size,0);assert.equal(archive.readUInt32LE(p),0x02014b50);assert.equal(archive.readUInt32LE(archive.length-22),0x06054b50);assert.equal(archive.readUInt16LE(archive.length-14),2);
const registryRaw=read('registry.json');assert.deepEqual(gunzipSync(read('registry.json.gz')),registryRaw);
const registry=JSON.parse(registryRaw),csv=read('observations.csv'),first=csv.indexOf('\r\n')+2,header=csv.subarray(0,first);let offset=first;
for(const record of registry.records){const file=read(record.iso2+'.csv');assert.deepEqual(file.subarray(0,first),header);const rows=file.subarray(first);assert.deepEqual(rows,csv.subarray(offset,offset+rows.length));offset+=rows.length;}
assert.equal(offset,csv.length);assert.equal(registry.records.length,54);assert.equal(registry.totals.observations,summary.totals.observations);
// Sparse file fixture verifies pruning without allocating >85 MB RAM.
const tmp=mkdtempSync(join(tmpdir(),'national-dist-prune-'));
try{
 // Exercise BOM/UTF-8, escaped quote, comma, embedded CRLF and LF,
 // including one-byte input fragments across every delimiter.
 const csvFixture=join(tmp,'quoted.csv');writeFileSync(csvFixture,'\ufeff"A","Dites ""bonjour""\r\nÀ tous,\nfin",""\r\n');
 const parsed=[];for await(const row of nationalCSVRows(csvFixture,{highWaterMark:1}))parsed.push(row);
 assert.deepEqual(parsed,[['A','Dites "bonjour"\r\nÀ tous,\nfin','']]);
 for(const name of ['observations.csv','registry.json','observations.zip','registry.json.gz','ma.json','ma.csv'])writeFileSync(join(tmp,name),'x');
 truncateSync(join(tmp,'observations.csv'),RAW_LIMIT+1);
 writeFileSync(join(tmp,'exports.json'),JSON.stringify({csv:{file:'observations.csv',bytes:RAW_LIMIT+1,published:false},json:{file:'registry.json',bytes:1,published:true},zip:{file:'observations.zip',bytes:1},gzip:{file:'registry.json.gz',bytes:1}}));
 const run=spawnSync(process.execPath,['scripts/prune-national-dist.mjs',tmp],{encoding:'utf8'});assert.equal(run.status,0,run.stderr);assert.ok(!existsSync(join(tmp,'observations.csv')));for(const name of ['registry.json','observations.zip','registry.json.gz','ma.json','ma.csv'])assert.ok(existsSync(join(tmp,name)));
}finally{rmSync(tmp,{recursive:true,force:true});}
console.log(`Archives exactes : ${n} fichiers ZIP, registre gzip, 54 CSV pays, ${registry.totals.observations} observations. ZIP ${meta.zip.bytes}, gzip ${meta.gzip.bytes} octets ; seuil brut ${RAW_LIMIT}.`);
