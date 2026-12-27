// Vite used to copy the two large raw aggregate files into dist, then delete
// them in postbuild. Keep the canonical/public development files intact, but
// do not materialize the unpublished aggregates in a production deployment.
import assert from 'node:assert/strict';
import {cpSync,existsSync,readFileSync,statSync} from 'node:fs';
import {join,relative,resolve} from 'node:path';
import {RAW_LIMIT} from './national-archives.mjs';

export function copyPublishedPublic(publicDir,outputDir){
 const national=join(publicDir,'data','national-sources');
 const manifest=JSON.parse(readFileSync(join(national,'exports.json'),'utf8'));
 assert.equal(manifest.csv.file,'observations.csv');
 assert.equal(manifest.json.file,'registry.json');
 const omitted=new Set();
 let skippedBytes=0;
 for(const [raw,compressed,expected] of [['csv','zip','observations.zip'],['json','gzip','registry.json.gz']]){
  const item=manifest[raw],archive=manifest[compressed];
  assert.equal(archive.file,expected);
  assert.equal(item.published,item.bytes<=RAW_LIMIT);
  assert.equal(statSync(join(national,item.file)).size,item.bytes);
  assert.equal(statSync(join(national,archive.file)).size,archive.bytes);
  if(!item.published){omitted.add(join('data','national-sources',item.file));skippedBytes+=item.bytes}
 }
 cpSync(publicDir,outputDir,{recursive:true,filter:path=>!omitted.has(relative(publicDir,path))});
 for(const path of omitted)assert.ok(!existsSync(join(outputDir,path)),'Unpublished aggregate was copied: '+path);
 return {skippedBytes,omitted:[...omitted]};
}
if(process.argv[1]&&resolve(process.argv[1])===resolve(new URL(import.meta.url).pathname)){
 const {skippedBytes,omitted}=copyPublishedPublic(process.argv[2]||'public',process.argv[3]||'dist');
 console.log('Production static copy: '+omitted.length+' unpublished aggregates skipped ('+skippedBytes+' bytes).');
}
