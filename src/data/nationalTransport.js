// Shared on-demand transport for the interface, PDF and filtered CSV exports.
// Raw public URLs remain available. The archive is an exact, lossless copy.
const root='/data/national-sources/';
const sourceStore=new Map(),pendingRecords=new Map(),recordListeners=new Map();
// Different views can subscribe to the same document. A successful retry in
// the register must also update the summary and any comparison using it.
export function subscribeNationalFile(file,listener){
 if(!file)return ()=>{};
 const listeners=recordListeners.get(file)||new Set();listeners.add(listener);recordListeners.set(file,listeners);
 return ()=>{listeners.delete(listener);if(!listeners.size)recordListeners.delete(file);};
}
function publishNationalFile(file,data){for(const listener of recordListeners.get(file)||[])listener(data);}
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

// Read just enough to recognise gzip, including a header split over network
// chunks. Preserve every byte and let the downstream consumer exert backpressure.
// This also supports a CDN that has already decoded Content-Encoding.
export async function decodeNationalResponse(response){
 if(!response.body)throw Error('Empty national response');
 const reader=response.body.getReader(),prefix=[];
 let length=0,done=false;
 try{
  while(length<2&&!done){
   const chunk=await reader.read();done=chunk.done;
   if(!done&&chunk.value.length){prefix.push(chunk.value);length+=chunk.value.length;}
  }
  if(length<2)throw Error('Truncated national response');
 }catch(error){await reader.cancel().catch(()=>{});reader.releaseLock();throw error;}
 const first=prefix[0],second=first.length>1?first[1]:prefix[1][0];
 const gzip=first[0]===0x1f&&second===0x8b;
 let offset=0,released=false;
 const release=()=>{if(!released){released=true;reader.releaseLock();}};
 const stream=new ReadableStream({
  async pull(controller){
   try{
    if(offset<prefix.length){controller.enqueue(prefix[offset++]);return;}
    if(done){release();controller.close();return;}
    const chunk=await reader.read();done=chunk.done;
    if(done){release();controller.close();}
    else controller.enqueue(chunk.value);
   }catch(error){release();controller.error(error);}
  },
  async cancel(reason){try{if(!released)await reader.cancel(reason);}finally{release();}}
 });
 return new Response(gzip?stream.pipeThrough(new DecompressionStream('gzip')):stream);
}
async function readCompressed(file,reader,validate){
 const response=await fetch(root+file+'.gz');
 if(!response.ok)throw Error('Compressed national file unavailable');
 const decoded=await decodeNationalResponse(response);
 const data=await reader(decoded);
 if(!await validate(data))throw Error('Invalid compressed national file');
 return data;
}
function validRecord(file,data){
 return data?.iso2===file.slice(0,2)&&['census','migration_survey_report','administrative'].every(key=>Array.isArray(data[key]?.sources));
}
function validNationalFile(file,data){
 if(countryJSON.test(file))return validRecord(file,data);
 if(file==='summary.json')return data?.summaryVersion===1&&Array.isArray(data.records)&&data.records.length===data.totals?.countries&&data.records.every(r=>/^[a-z]{2}$/.test(r?.iso2||'')&&r.unDesa2024);
 if(file==='metric-index.json')return data?.schemaVersion===1&&data.counts&&typeof data.counts==='object'&&!Array.isArray(data.counts);
 if(file==='divergences.json')return Array.isArray(data)&&data.every(r=>r?.iso2&&Array.isArray(r.sources)&&r.unDesa2024);
 return false;
}
async function fetchNationalFile(file){
 if(countryJSON.test(file)&&compressedAvailable()){
  try{return await readCompressed(file,r=>r.json(),d=>validRecord(file,d));}
  catch{ /* Preserve compatibility with old clients or a missing archive. */ }
 }
 const response=await fetch(root+file);
 if(!response.ok)throw Error('National file unavailable');
 const data=await response.json();
 if(!validNationalFile(file,data))throw Error('Invalid national document');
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
   publishNationalFile(file,d);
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

// A raw fallback is a native download, so the browser need not hold a large
// CSV in JS memory. Check the response before handing it over: a 404 HTML page
// must never be saved to the reader's disk with a .csv extension.
export async function rawCountryCSVAvailable(iso){
 if(!/^[a-z]{2}$/.test(iso))return false;
 try{
  const response=await fetch(root+iso+'.csv',{method:'HEAD',cache:'no-store'});
  const type=response.headers.get('content-type')||'';
  return response.ok&&/^(?:text\/csv|application\/(?:csv|octet-stream|vnd.ms-excel))(?:;|$)/i.test(type);
 }catch{return false;}
}
