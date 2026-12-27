import assert from 'node:assert/strict';
import {shareResourceURL,validAtlasLayer} from '../src/data/shareResource.js';
import {readCorridor} from '../src/data/deepLinks.js';
import {BILATERAL_YEARS} from '../src/data/bilateralMeta.js';
import {countryData} from '../src/data/countries.js';
import {pairs,prepareComparison} from '../src/data/comparisons.js';
import {reportURL,buildReport} from '../src/pdf/reports.js';
import {READING_CHOICES} from '../src/data/readingControls.js';
const base='https://souths-mobility.vercel.app';
let n=0;
for(const lang of ['fr','en']){
 const mobility='/'+lang+'/'+(lang==='fr'?'mobilites':'mobilities');
 const governance='/'+lang+'/'+(lang==='fr'?'gouvernance':'governance');
 const data='/'+lang+'/'+(lang==='fr'?'donnees':'data');
 const atlas='/'+lang+'/atlas';
 for(const [path,layer] of [[mobility+'/corridors',''],[atlas,'couche=corridors&']]){
  for(const year of BILATERAL_YEARS){
   const current=base+path+'?'+layer+'pair=466-384&year='+year+'&region=af_west&q=private&utm_source=campaign#personal';
   const result=new URL(shareResourceURL(path,base,current));
   assert.deepEqual(readCorridor(result.search),{pair:'466-384',origin:'466',destination:'384',year});
   assert.equal(result.hash,'#corridor-maps');assert.equal(result.searchParams.has('q'),false);assert.equal(result.searchParams.has('region'),false);assert.equal(result.searchParams.has('utm_source'),false);
   n++;
  }
 }
 const national=new URL(shareResourceURL(data,base,base+data+'?nmetric=birth&na=ma&nb=gh&q=private&nq=secret'));
 assert.equal(national.search,'?nmetric=birth&na=ma&nb=gh');
 assert.equal(shareResourceURL(data,base,base+'/fr/accueil?na=ma'),base+data);
 assert.equal(shareResourceURL(data+'?nmetric=invalid&na=invalid&nb=gh&comparaison=invalid&zone=unknown&pays=secret',base),base+data+'?nb=gh');
 assert.equal(shareResourceURL(data+'/sources?sourceview=methods',base),base+data+'/sources?sourceview=methods');
 for(const [path,key] of [[mobility,'population'],[mobility+'/'+(lang==='fr'?'climat':'climate'),'displacement'],[governance+'/'+(lang==='fr'?'matrice':'matrix'),'stayview']]){
  for(const option of READING_CHOICES[key].slice(1)){
   assert.equal(shareResourceURL(path,base,base+path+'?'+key+'='+option+'&q=private'),base+path+'?'+key+'='+option);n++;
  }
 }
 for(const [i,[a,b]] of pairs.entries()){
  for(const zone of ['all',...Object.keys(countryData)]){
   const select=prepareComparison(i,zone,lang);
   for(const row of select().rows){
    const v=select(row.iso),u=new URL(v.path,base);
    assert.equal(u.searchParams.get('pays'),row.iso);
    const shared=new URL(shareResourceURL(data,base,u.href));
    const reopened=select(shared.searchParams.get('pays'));
    assert.equal(reopened.hit?.iso,v.hit?.iso);
    assert.equal(reopened.unavailable?.iso,v.unavailable?.iso);
    n++;
   }
   const missing=select().rows.find(r=>!select().valid.includes(r));
   if(missing){
    const doc=buildReport({id:'comparison',pair:i,region:zone,spot:missing.iso},lang);
    assert.equal(new URL(doc.url).searchParams.get('pays'),missing.iso);
    assert.ok(doc.plot.note.includes(lang==='fr'?'Données incomplètes':'Incomplete data'));
   }
  }
 }
 assert.equal(reportURL(new URL(base+atlas+'?couche=unknown&z=private')),base+atlas);
 assert.equal(validAtlasLayer('unknown'),false);
 assert.equal(shareResourceURL(atlas+'?couche=corridors&pair=466-466&year=2024',base),base+atlas+'?couche=corridors');
 assert.equal(shareResourceURL('/private',base),null);
}
console.log(n+' sélections partagées et rouvertes : valeurs, avertissements, années, régions et confidentialité.');
