import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,copyFileSync,mkdirSync,mkdtempSync,rmSync,openSync,readSync,closeSync,statSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {gzipSync} from 'node:zlib';
import {spawnSync} from 'node:child_process';
const tmp=mkdtempSync(join(tmpdir(),'amh-canonical-roundtrip-'));
const base='public/data/national-sources/';
const original=JSON.parse(readFileSync(base+'registry.json','utf8'));
function sameFile(a,b){
 assert.equal(statSync(a).size,statSync(b).size,a+' file length');
 const A=openSync(a,'r'),B=openSync(b,'r'),x=Buffer.alloc(1024*1024),y=Buffer.alloc(x.length);
 try{let n;while((n=readSync(A,x))>0){assert.equal(readSync(B,y,0,n),n);assert.ok(x.subarray(0,n).equals(y.subarray(0,n)),a+' byte mismatch');}assert.equal(readSync(B,y),0);}
 finally{closeSync(A);closeSync(B);}
}
try{
 const records=join(tmp,'records'),out=join(tmp,'out');mkdirSync(records);
 copyFileSync('donnees-sources/national-sources/countries.json',join(tmp,'countries.json'));
 for(const c of original.records){
  const bytes=readFileSync(base+c.iso2+'.json');
  if(c.iso2==='ma')writeFileSync(join(records,c.iso2+'.json.gz'),gzipSync(JSON.stringify(JSON.parse(bytes.toString())),{level:9}));
  else writeFileSync(join(records,c.iso2+'.json'),bytes);
 }
 const run=()=>spawnSync(process.execPath,['scripts/compiler-sources-nationales.mjs',tmp,out],{encoding:'utf8'});
 const compiled=run();assert.equal(compiled.status,0,compiled.stdout+'\n'+compiled.stderr);
 for(const name of ['registry.json','observations.csv','metric-index.json','country-coverage.json','observations.zip','registry.json.gz','exports.json',...original.records.map(c=>c.iso2+'.csv')])sameFile(join(out,name),base+name);
 copyFileSync(base+'ma.json',join(records,'ma.json'));
 assert.notEqual(run().status,0,'Duplicate JSON + JSON.gz must be rejected');
 console.log('54 dossiers canoniques et gzip réversible : exports identiques octet pour octet, doublon rejeté.');
}finally{rmSync(tmp,{recursive:true,force:true});}
