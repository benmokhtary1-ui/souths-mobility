// Search intents are navigation only. Never infer that a census table exists.
export {SEARCH_PAGES} from './searchPages.js';
const STOP=new Set(['de','du','des','la','le','les','un','une','et','en','au','aux','dans','pour','sur','the','of','a','an','and','in','for','to','by']);
const words=t=>t.split(/[^a-z0-9]+/).filter(Boolean);
export const COUNTRY_SEARCH_CONTEXT='population démographie statistiques données fiche pays migration migrants immigration rgph recensement registre sources rapports demographics statistics data country profile migrant immigration census register source reports visa visas sejour residence entry stay emploi travail chomage labour labor work emploi unemployment refugees refugee refugie refugies deplacements deplace displaced asylum asile remittances transferts';
const genericCountryTerms=new Set(words(COUNTRY_SEARCH_CONTEXT.normalize('NFD').replace(/[\u0300-\u036f]/g,'')));
const documentIntent=/\b(?:rgph|recensement|recensements|census|registre|register|sources?|rapports?|reports?)\b/;
export function rankSearchItems(index,query,normalize){
 const text=normalize(query).trim();if(text.length<2)return [];
 const iso=index.find(f=>f.type==='pays'&&f.iso2===text);
 if(iso)return [{...iso,rang:0,documentIntent:false}];
 const raw=words(text),terms=raw.filter(t=>t.length>1&&!STOP.has(t)),tokens=terms.length?terms:raw;
 return index.filter(f=>(f.type!=='pays'||!tokens.every(t=>genericCountryTerms.has(t)))&&tokens.every(t=>t.length<=2?words(f.cle).includes(t):f.cle.includes(t)))
 .map(f=>{
  const title=normalize(f.titre),nameMatch=f.type==='pays'&&f.aliases?.some(n=>words(normalize(n)).filter(t=>!STOP.has(t)&&t.length>1).every(t=>tokens.includes(t)));
  const doc=nameMatch&&documentIntent.test(text);
  const profileAnchor=!nameMatch?'':doc?'#national-profile-sources':/\b(?:visa[s]?|sejour|residence|entry|stay)\b/.test(text)?'#fiche-m4':/\b(?:refugies?|refugees?|deplacements?|deplaces?|displaced|asylum|asile)\b/.test(text)?'#fiche-m1':/\b(?:emploi|travail|chomage|labour|labor|work|unemployment|remittances|transferts)\b/.test(text)?'#fiche-m3':'';
  return {...f,rang:title===text||nameMatch?0:title.startsWith(text)?1:tokens.every(t=>title.includes(t))?2:3,documentIntent:doc,profileAnchor};
 }).sort((a,b)=>a.rang-b.rang||a.titre.length-b.titre.length);
}
