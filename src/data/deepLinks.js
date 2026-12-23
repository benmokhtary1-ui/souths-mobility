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
