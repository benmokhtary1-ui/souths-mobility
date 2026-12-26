import {atlasQuestionKeys} from './atlasQuestions.js';
import {regionLabels} from './atlasScope.js';
import {recNames} from './communities.js';

const layers=new Set([...atlasQuestionKeys,...Object.keys(recNames).map(id=>'cer-'+id)]);
// Only public, enumerated selections may be shared. Never forward search
// phrases, campaign tags, fragments or arbitrary query strings.
export function shareResourceURL(path,origin){
  if(typeof path!=='string'||!path.startsWith('/'))return null;
  let u;
  try{u=new URL(path,origin);}catch{return null;}
  if(u.origin!==origin||u.username||u.password)return null;
  const incoming=new URLSearchParams(u.search);
  u.search='';u.hash='';
  if(/^\/(?:fr|en)\/atlas$/.test(u.pathname)){
    const layer=incoming.get('couche'),region=incoming.get('region');
    if(layers.has(layer))u.searchParams.set('couche',layer);
    if(Object.hasOwn(regionLabels,region))u.searchParams.set('region',region);
  }else if(['/fr/gouvernance/cer','/en/governance/recs'].includes(u.pathname)){
    const rec=incoming.get('cer');
    if(Object.hasOwn(recNames,rec))u.searchParams.set('cer',rec);
  }
  return u.href;
}
