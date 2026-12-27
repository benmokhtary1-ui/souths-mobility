import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {loadNationalFile,loadNationalRecord,subscribeNationalFile,rawCountryCSVAvailable} from '../src/data/nationalTransport.js';
const read=p=>readFileSync(p,'utf8');
const record={iso2:'ma',census:{sources:[]},migration_survey_report:{sources:[]},administrative:{sources:[]}};
let attempts=0,mode='failure',notices=0;
const stop=subscribeNationalFile('ma.json',v=>{assert.equal(v.iso2,'ma');notices++});
const unsub=subscribeNationalFile('ma.json',()=>{throw new Error('unsubscribed listener must not run')});unsub();
const nativeFetch=globalThis.fetch;
try{
 globalThis.fetch=async(url,options)=>{
  attempts++;
  if(options?.method==='HEAD'){
   if(mode==='failure')return new Response('',{status:503});
   if(mode==='html')return new Response('',{headers:{'content-type':'text/html'}});
   return new Response('',{headers:{'content-type':'text/csv; charset=utf-8'}});
  }
  if(mode==='failure')return new Response('',{status:503});
  if(mode==='malformed')return new Response(JSON.stringify({iso2:'ma',census:{},migration_survey_report:{},administrative:{}}));
  return new Response(JSON.stringify(record),{headers:{'content-type':'application/json'}});
 };
 await assert.rejects(loadNationalRecord('ma'));assert.equal(notices,0);
 mode='malformed';await assert.rejects(loadNationalRecord('ma'));assert.equal(notices,0);
 mode='good';const start=attempts;
 const [a,b]=await Promise.all([loadNationalRecord('ma'),loadNationalRecord('ma')]);
 assert.equal(attempts,start+1,'one coalesced retry');assert.deepEqual(a,b);assert.equal(notices,1);
 const cached=await loadNationalRecord('ma');assert.deepEqual(cached,a);assert.equal(attempts,start+1);
 mode='malformed';await assert.rejects(loadNationalFile('summary.json'));await assert.rejects(loadNationalFile('metric-index.json'));
 mode='failure';assert.equal(await rawCountryCSVAvailable('ma'),false);
 mode='html';assert.equal(await rawCountryCSVAvailable('ma'),false);
 mode='good';assert.equal(await rawCountryCSVAvailable('ma'),true);assert.equal(await rawCountryCSVAvailable('../bad'),false);
}finally{stop();globalThis.fetch=nativeFetch;}
const comp=read('src/NationalSources.jsx');
assert.ok(comp.includes('availability of this value cannot be determined')&&comp.includes('Coverage temporarily unavailable'));
assert.ok(comp.includes('values.length!==2||a===b')&&comp.includes('onClick={state.retry}'));
assert.ok(read('src/useNationalProfile.js').includes('subscribeNationalFile(file'));
assert.ok(read('src/useNationalProfile.js').includes("new HashChangeEvent('hashchange')"));
assert.ok(read('src/CountryCSVLink.jsx').includes('await rawCountryCSVAvailable(iso)'));
for(const f of ['src/App.jsx','src/HubNavigation.jsx','src/HomeOpening.jsx','src/ProjectAnalysis.jsx','src/PageGovernance.jsx'])assert.ok(read(f).includes('OptionalSectionBoundary'),f);
assert.ok(read('src/national-sources.css').includes('body:not(:has(.pdf-doc)) main#contenu.profile-page'));
console.log('Connexion interrompue : reprise coalescée, données invalides rejetées, 404 HTML non téléchargé en CSV, modules secondaires isolés, états de données explicites.');
