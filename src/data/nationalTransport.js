// Shared on-demand transport for the interface, PDF and filtered CSV exports.
// Raw public URLs remain available. The archive is an exact, lossless copy.
const root='/data/national-sources/';
const sourceStore=new Map(),pendingRecords=new Map();
const countryJSON=/^[a-z]{2}\.json$/;
const countryCSV=/^[a-z]{2}\.csv$/;
const CACHE_COUNTRY_LIMIT=3, CACHE_OBSERVATION_LIMIT=16000;
// Dossiers vary from a few observations to more than ten thousand. A count-
// only LRU can retain three enormous dossiers and stall a phone. Keep the
// most recent full record, then retain older records only within the budget.
const dossierWeight=record=>['census','migration_survey_report','administrative'].reduce((total,k)=>total+(record?.[k]?.sources?.length||0),0);
export function trimCountryCache(cache){
 const keys=[...cache.keys()].filter(k=>countryJSON.test(k));
 let total=keys.reduce((n,k)=>n+dossierWeight(cache.get(k)),0);
 while(keys.length>1&&(keys.length>CACHE_COUNTRY_LIMIT||total>CACHE_OBSERVATION_LIMIT)){
  const k=keys.shift();total-=dossierWeight(cache.get(k));cache.delete(k);
 }
}
export const compressedAvailable=()=>import.meta.env?.PROD&&typeof DecompressionStream==='function';

async function readCompressed(file,reader,validate){
 const response=await fetch(root+file+'.gz');
 if(!response.ok)throw Error('Compressed national file unavailable');
 const bytes=new Uint8Array(await response.arrayBuffer());
 const blob=new Blob([bytes]);
 // CDNs can transparently decode content encoding: inspect the actual bytes.
 const decoded=bytes[0]===0x1f&&bytes[1]===0x8b
   ?new Response(blob.stream().pipeThrough(new DecompressionStream('gzip')))
   :new Response(blob);
 const data=await reader(decoded);
 if(!await validate(data))throw Error('Invalid compressed national file');
 return data;
}
function validRecord(file,data){
 return data?.iso2===file.slice(0,2)&&!!data.census&&!!data.migration_survey_report&&!!data.administrative;
}
async function fetchNationalFile(file){
 if(countryJSON.test(file)&&compressedAvailable()){
  try{return await readCompressed(file,r=>r.json(),d=>validRecord(file,d));}
  catch{ /* Preserve compatibility with old clients or a missing archive. */ }
 }
 const response=await fetch(root+file);
 if(!response.ok)throw Error('National file unavailable');
 const data=await response.json();
 if(countryJSON.test(file)&&!validRecord(file,data))throw Error('Invalid national dossier');
 return data;
}
export const peekNationalFile=file=>sourceStore.get(file);
export function loadNationalFile(file){
 if(sourceStore.has(file)){
  const d=sourceStore.get(file);sourceStore.delete(file);sourceStore.set(file,d);return Promise.resolve(d);
 }
 if(!pendingRecords.has(file)){
  const task=fetchNationalFile(file).then(d=>{
   sourceStore.set(file,d);
   trimCountryCache(sourceStore);
   return d;
  }).finally(()=>pendingRecords.delete(file));
  pendingRecords.set(file,task);
 }
 return pendingRecords.get(file);
}
export function loadNationalRecord(iso){
 if(!/^[a-z]{2}$/.test(iso))return Promise.reject(new Error('Invalid country'));
 return loadNationalFile(iso+'.json');
}
export async function loadNationalCSV(iso){
 const file=iso+'.csv';
 if(!countryCSV.test(file))throw Error('Invalid country');
 // Preserve the UTF-8 BOM and original line endings for exact CSV selection.
 const read=async response=>new TextDecoder('utf-8',{ignoreBOM:true}).decode(await response.arrayBuffer());
 const validate=text=>text.slice(0,8192).includes('"observation_id"');
 if(compressedAvailable()){
  try{return await readCompressed(file,read,validate);}
  catch{ /* The canonical CSV URL is still available. */ }
 }
 const response=await fetch(root+file);
 if(!response.ok)throw Error('Country CSV unavailable');
 const text=await read(response);
 if(!validate(text))throw Error('Invalid country CSV');
 return text;
}

// For full-country CSV downloads, decode straight to a Blob (no giant
// intermediate text string). Validate the header; retain the native link as
// the fallback if an archive or decoder is unavailable.
export async function compressedCountryCSV(iso){
 const file=iso+'.csv';
 if(!countryCSV.test(file)||!compressedAvailable())throw Error('Compressed CSV unavailable');
 const blob=await readCompressed(file,r=>r.blob(),async b=>(await b.slice(0,8192).text()).includes('"observation_id"'));
 return new Blob([blob],{type:'text/csv;charset=utf-8'});
}
