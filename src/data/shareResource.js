import {atlasQuestionKeys} from './atlasQuestions.js';
import {regionLabels} from './atlasScope.js';
import {recNames} from './communities.js';
import {countryData} from './countries.js';
import {readCorridor} from './deepLinks.js';
import {READING_CHOICES} from './readingControls.js';
import {pairs} from './comparisons.js';
import {NATIONAL_METRIC_DEFINITIONS} from './nationalMetrics.js';

const layers=new Set([...atlasQuestionKeys,...Object.keys(recNames).map(id=>'cer-'+id)]);
const iso=new Set(Object.values(countryData).flat().map(c=>c.iso2));
const comparisons=new Set(pairs.map(([a,b])=>a+'-'+b));
export const validAtlasLayer=layer=>layers.has(layer);
const route=/^\/(fr|en)\/(?:accueil|home|atlas|verification|evidence|donnees|data|mobilites|mobilities|gouvernance|governance|a-propos|about)(?:\/|$)/;
// Only enumerated public selections may be shared. Free-text searches,
// arbitrary fragments and tracking parameters stay on the reader's device.
export function shareResourceURL(path,origin,currentHref){
  if(typeof path!=='string'||!path.startsWith('/'))return null;
  let u;
  try{u=new URL(path,origin);}catch{return null;}
  if(u.origin!==origin||u.username||u.password||!route.test(u.pathname))return null;
  const incoming=new URLSearchParams(u.search);
  // Interactive controls replace the URL without rerendering the page rail.
  // Read the current selection only if it belongs to the very same page.
  if(currentHref){
    try{
      const current=new URL(currentHref,origin);
      if(current.origin===origin&&current.pathname===u.pathname)
        for(const [key,value] of current.searchParams)incoming.set(key,value);
    }catch{/* retain the supplied page */}
  }
  u.search='';u.hash='';
  const atlas=/^\/(?:fr|en)\/atlas$/.test(u.pathname);
  const corridor=/^\/(?:fr|en)\/(?:mobilites|mobilities)\/corridors$/.test(u.pathname);
  const layer=incoming.get('couche');
  const keep=(key,valid)=>{const value=incoming.get(key);if(valid(value))u.searchParams.set(key,value);};
  if(atlas){
    if(validAtlasLayer(layer))u.searchParams.set('couche',layer);
    if(layer!=='corridors')keep('region',v=>Object.hasOwn(regionLabels,v));
  }
  if(corridor||(atlas&&layer==='corridors')){
    const pair=readCorridor(incoming);
    if(pair){u.searchParams.set('pair',pair.pair);u.searchParams.set('year',String(pair.year));u.hash='corridor-maps';}
  }
  if(['/fr/gouvernance/cer','/en/governance/recs'].includes(u.pathname))
    keep('cer',v=>Object.hasOwn(recNames,v));
  if(/^\/(fr|en)\/(?:donnees|data)$/.test(u.pathname)){
    keep('comparaison',v=>comparisons.has(v));
    keep('zone',v=>v==='all'||Object.hasOwn(regionLabels,v));
    keep('pays',v=>iso.has(v));
    keep('nmetric',v=>v==='birth'||v==='citizenship'||Object.hasOwn(NATIONAL_METRIC_DEFINITIONS,v));
    keep('na',v=>iso.has(v));
    keep('nb',v=>iso.has(v));
  }
  if(/^\/(fr|en)\/(?:donnees|data)\/sources$/.test(u.pathname))keep('sourceview',v=>v==='methods');
  const choice=/^\/(fr|en)\/(?:mobilites|mobilities)(?:\/(?:contraintes|forced))?$/.test(u.pathname)?'population':
    /\/(?:mobilites|mobilities)\/(?:climat|climate)$/.test(u.pathname)?'displacement':
    /\/(?:gouvernance|governance)\/(?:matrice|matrix)$/.test(u.pathname)?'stayview':null;
  if(choice)keep(choice,v=>READING_CHOICES[choice].includes(v)&&v!==READING_CHOICES[choice][0]);
  return u.href;
}
