import {BILATERAL_YEARS} from './bilateralMeta.js';
import {countryData} from './countries.js';
const ids=new Set(Object.values(countryData).flat().map(c=>String(c.id)));
export function claimPath(lang,id){return '/'+lang+'/'+(lang==='en'?'evidence':'verification')+'/'+encodeURIComponent(id);}
export function readCorridor(search){
  const q=new URLSearchParams(search),pair=q.get('pair'),year=Number(q.get('year'));
  const parts=pair?.split('-')||[];
  if(parts.length!==2||!BILATERAL_YEARS.includes(year))return null;
  const [origin,destination]=parts;
  if(origin===destination||!ids.has(origin)||!ids.has(destination))return null;
  return {pair,year,origin,destination};
}
export function corridorPath(lang,pair,year){
  const q=new URLSearchParams({pair,year:String(year)});
  return '/'+lang+'/'+(lang==='en'?'mobilities':'mobilites')+'/corridors?'+q.toString()+'#corridor-maps';
}


// Resource IDs use the canonical dataset title in both languages. They do not
// depend on visible order, filters or the translated display title.
export function resourceAnchor(view,title){
  const prefix=view==='glossary'?'term':'source';
  const slug=String(title).normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
  return prefix+'-'+slug;
}
