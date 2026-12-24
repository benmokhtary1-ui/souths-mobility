// Reproducible generation from the 54 canonical national dossiers. Node-only:
// Vercel does not need Python or previously committed derived exports.
import assert from 'node:assert/strict';
import {existsSync,readdirSync,mkdirSync,mkdtempSync,copyFileSync,rmSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
const source='donnees-sources/national-sources',canonical=join(source,'records'),publicDir='public/data/national-sources';
const countryFiles=(dir,compressed=false)=>existsSync(dir)?readdirSync(dir).filter(f=>(compressed?/^[a-z]{2}\.json(?:\.gz)?$/:/^[a-z]{2}\.json$/).test(f)).sort():[];
function run(script,args=[]){
 const result=spawnSync(process.execPath,[script,...args],{stdio:'inherit'});
 if(result.status!==0)throw Error(script+' failed (exit '+result.status+')');
}
let tmp=null;
try{
 if(existsSync(canonical)){
  const files=countryFiles(canonical,true);
  assert.equal(new Set(files.map(f=>f.slice(0,2))).size,files.length,'Canonical records contain duplicate JSON and JSON.gz forms.');
  assert.equal(files.length,54,'Canonical records exist but are incomplete; do not mask this with an old export.');
  run('scripts/compiler-sources-nationales.mjs',[source,publicDir]);
 }else{
  // Transition/local checkout only. Recompile the 54 published country
  // records through an isolated copy rather than reading/writing in place.
  const files=countryFiles(publicDir);
  assert.equal(files.length,54,'No canonical source dossiers and no complete transition dataset.');
  tmp=mkdtempSync(join(tmpdir(),'amh-national-fallback-'));
  mkdirSync(join(tmp,'records'));
  copyFileSync(join(source,'countries.json'),join(tmp,'countries.json'));
  for(const file of files)copyFileSync(join(publicDir,file),join(tmp,'records',file));
  console.log('National source generation: transition from complete published country records.');
  run('scripts/compiler-sources-nationales.mjs',[tmp,publicDir]);
 }
 run('scripts/compiler-index-national.mjs');
}finally{if(tmp)rmSync(tmp,{recursive:true,force:true});}
