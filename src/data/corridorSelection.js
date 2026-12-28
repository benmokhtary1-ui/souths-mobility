import {BILATERAL_ROWS,BILATERAL_YEARS} from './bilateralCorridors.js';
import {countryData} from './countries.js';
const byRegion=Object.fromEntries(Object.entries(countryData).flatMap(([region,rows])=>rows.map(c=>[String(c.id),region])));
export const pairKey=r=>String(r[0])+'-'+String(r[1]);
export const validStock=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
const pairs=new Map(BILATERAL_ROWS.map(r=>[pairKey(r),r]));
export const reversePair=r=>r?pairs.get(String(r[1])+'-'+String(r[0])):null;
export function allowedEndpoint(id,other,region){
  return String(id)!==other&&(region==='all'||other==='all'||byRegion[id]===region||byRegion[other]===region);
}
export function compatibleFilters(origin,destination,region){
  if(origin!=='all'&&destination!=='all'&&!allowedEndpoint(origin,destination,region))return [origin,'all'];
  return [origin,destination];
}
export function selectCorridors({year,origin='all',destination='all',region='all',selection=null,limit=10}){
  const at=BILATERAL_YEARS.indexOf(year)+2;
  if(at<2)return {candidates:[],positive:[],top:[],selected:null,listed:[],covered:0,zero:0};
  const candidates=BILATERAL_ROWS.filter(r=>
    (origin==='all'||String(r[0])===origin)&&(destination==='all'||String(r[1])===destination)&&
    (region==='all'||byRegion[r[0]]===region||byRegion[r[1]]===region))
    .sort((a,b)=>(validStock(b[at])?b[at]:-1)-(validStock(a[at])?a[at]:-1));
  const positive=candidates.filter(r=>validStock(r[at])&&r[at]>0);
  const top=positive.slice(0,limit);
  const covered=candidates.filter(r=>validStock(r[at])).length;
  const zero=candidates.filter(r=>r[at]===0).length;
  const selected=candidates.find(r=>pairKey(r)===selection)||(candidates.length===1?candidates[0]:null);
  const listed=selected&&!top.includes(selected)?[selected,...top]:top;
  return {candidates,positive,top,selected,listed,covered,zero};
}
