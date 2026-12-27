import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,writeFileSync,truncateSync,existsSync,rmSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {gzipSync} from 'node:zlib';
import {decodeNationalResponse} from '../src/data/nationalTransport.js';
import {copyPublishedPublic} from './copier-public-dist.mjs';
import {RAW_LIMIT} from './national-archives.mjs';

const body=Buffer.from('\ufeff"observation_id","valeur"\r\n"ma-1","Étrangers"\r\n');
const archive=gzipSync(body);
const chunks=(bytes,n)=>new Response(new ReadableStream({
 start(controller){for(let i=0;i<bytes.length;i+=n)controller.enqueue(bytes.subarray(i,i+n));controller.close();}
}));
for(const n of [1,2,3,7,4096]){
 for(const bytes of [body,archive]){
  const decoded=await decodeNationalResponse(chunks(bytes,n));
  assert.deepEqual(Buffer.from(await decoded.arrayBuffer()),body,'Exact bytes including UTF-8 BOM and CRLF');
 }
}
await assert.rejects(()=>decodeNationalResponse(chunks(Buffer.from([0x1f]),1)),/Truncated/);
await assert.rejects(async()=>{const data=await decodeNationalResponse(chunks(archive.subarray(0,5),1));await data.arrayBuffer();});
const tmp=mkdtempSync(join(tmpdir(),'amh-published-copy-'));
try{
 const src=join(tmp,'public'),dst=join(tmp,'dist'),national=join(src,'data','national-sources');
 mkdirSync(national,{recursive:true});
 writeFileSync(join(src,'404.html'),'404');writeFileSync(join(src,'favicon.svg'),'icon');
 for(const name of ['observations.csv','registry.json','observations.zip','registry.json.gz','ma.json','ma.csv'])writeFileSync(join(national,name),'x');
 truncateSync(join(national,'observations.csv'),RAW_LIMIT+1);
 writeFileSync(join(national,'exports.json'),JSON.stringify({csv:{file:'observations.csv',bytes:RAW_LIMIT+1,published:false},json:{file:'registry.json',bytes:1,published:true},zip:{file:'observations.zip',bytes:1},gzip:{file:'registry.json.gz',bytes:1}}));
 const result=copyPublishedPublic(src,dst);
 assert.equal(result.skippedBytes,RAW_LIMIT+1);
 assert.ok(existsSync(join(national,'observations.csv')),'Canonical development export retained');
 assert.ok(!existsSync(join(dst,'data','national-sources','observations.csv')));
 for(const file of ['404.html','favicon.svg',...['registry.json','observations.zip','registry.json.gz','ma.json','ma.csv','exports.json'].map(f=>'data/national-sources/'+f)]){
  assert.deepEqual(readFileSync(join(src,file)),readFileSync(join(dst,file)));
 }
}finally{rmSync(tmp,{recursive:true,force:true});}
console.log('Transport : 10 décodages fragmentés exacts, 2 erreurs rejetées ; copie publique sélective sans perte de fichiers publiés.');
