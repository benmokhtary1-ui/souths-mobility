// Aggregate only deliberate export actions. These events mean a file was
// offered to the browser, not that the visitor completed saving it.
const sections={accueil:'home',home:'home',atlas:'atlas',verification:'evidence',evidence:'evidence',donnees:'data',data:'data',mobilites:'mobility',mobilities:'mobility',gouvernance:'governance',governance:'governance','a-propos':'about',about:'about'};
const formats=new Set(['pdf','csv','zip','json']);
const scopes=new Set(['section','country','selection','full','archive']);
const topicNames={
 corridors:'corridors',travail:'labour',labour:'labour',climat:'climate',climate:'climate',contraintes:'forced',forced:'forced',
 sources:'register',cer:'recs',recs:'recs',matrice:'matrix',matrix:'matrix',odd:'sdgs',sdgs:'sdgs',
 'pacte-migrations':'migration-compact','migration-compact':'migration-compact','pacte-refugies':'refugee-compact','refugee-compact':'refugee-compact',
 'note-de-projet':'project-note','project-note':'project-note',methode:'method',method:'method',bibliotheque:'library',library:'library',glossaire:'glossary',glossary:'glossary'
};
function safeURL(value,base='https://souths-mobility.vercel.app'){
 try{return new URL(value||'/',base)}catch{return null}
}
export function routeDimensions(value){
 const url=safeURL(value);const parts=url?.pathname.split('/').filter(Boolean)||[];
 const lang=parts[0]==='en'?'en':'fr',section=sections[parts[1]]||'home';
 const topic=section==='atlas'&&parts[2]?'country':section==='evidence'&&parts[2]?'claim':topicNames[parts[2]]||'overview';
 return {lang,section,topic};
}
export function exportEvent({format,scope='section',path}={}){
 if(!formats.has(format)||!scopes.has(scope))return null;
 return {format,scope,...routeDimensions(path)};
}
export function classifyNativeExport(url){
 const u=safeURL(url); if(!u)return null;
 if(['/data/amh-destinations-2024.csv','/data/amh-europe-administration-2024.csv','/data/amh-europe-administration-2025.csv'].includes(u.pathname))return {format:'csv',scope:'section'};
 if(!u.pathname.startsWith('/data/national-sources/'))return null;
 const file=u.pathname.split('/').at(-1);
 if(/^[a-z]{2}\.csv(?:\.gz)?$/i.test(file))return {format:'csv',scope:'country'};
 if(/^[a-z]{2}\.json(?:\.gz)?$/i.test(file))return {format:'json',scope:'country'};
 if(file==='observations.zip')return {format:'zip',scope:'archive'};
 if(file==='registry.json'||file==='registry.json.gz')return {format:'json',scope:'archive'};
 if(file==='observations.csv')return {format:'csv',scope:'archive'};
 if(file==='country-coverage.json')return {format:'json',scope:'archive'};
 return null;
}
export function csvScope(filename){
 if(/^profile_/i.test(filename))return 'country';
 if(/selection/i.test(filename))return 'selection';
 return 'section';
}
export function recordDownload(value){
 const path=value?.path||globalThis.location?.pathname||'/';
 const event=exportEvent({...value,path});
 if(event&&typeof window!=='undefined'&&typeof window.dispatchEvent==='function'&&typeof CustomEvent==='function'){
  window.dispatchEvent(new CustomEvent('amh:download-initiated',{detail:event}));
 }
 return event;
}
export function markGeneratedDownload(link){
 link?.setAttribute?.('data-amh-generated-download','true');
}
export function observeNativeDownloads(doc=globalThis.document){
 if(!doc?.addEventListener)return ()=>{};
 const listener=e=>{
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const link=e.target?.closest?.('a[download]');
  if(!link||link.hasAttribute('data-amh-generated-download'))return;
  const u=safeURL(link.href,globalThis.location?.origin);
  if(!u||u.origin!==globalThis.location?.origin)return;
  const meta=classifyNativeExport(u.href);
  if(meta)recordDownload(meta);
 };
 doc.addEventListener('click',listener);
 return ()=>doc.removeEventListener('click',listener);
}
