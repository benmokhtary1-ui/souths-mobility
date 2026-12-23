import {BILATERAL_YEARS,BILATERAL_ROWS} from './bilateralCorridors.js';
const keys=new Set(BILATERAL_ROWS.map(r=>r[0]+'-'+r[1]));
export function claimPath(lang,id){return '/'+lang+'/'+(lang==='en'?'evidence':'verification')+'/'+encodeURIComponent(id);}
export function readCorridor(search){
  const q=new URLSearchParams(search),pair=q.get('pair'),year=Number(q.get('year'));
  if(!keys.has(pair)||!BILATERAL_YEARS.includes(year))return null;
  const [origin,destination]=pair.split('-');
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
