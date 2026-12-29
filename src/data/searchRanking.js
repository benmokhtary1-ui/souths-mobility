import {documentMatches} from './documentSearch.js';
// Search intents are navigation only. Never infer that a census table exists.
export {SEARCH_PAGES,SEARCH_ANCHORS} from './searchPages.js';
const STOP=new Set('de du des la le les un une et en au aux dans pour sur the of a an and in for to by combien quel quels quelle quelles est ce que qui quoi comment ou y il sont ont how many much what which where do does is are was were'.split(' '));
const words=t=>t.split(/[^a-z0-9]+/).filter(Boolean);
const equivalents=[
 ['residence','resider','resident','residents','residant','residants','vivre','vit','vivent','vivant','live','lives','living','reside','resides','residing'],
 ['africa','afrique','africain','africains','africaine','africaines','african','africans'],
 ['migrant','migrants','migrantes','migrante'],['migration','migrations'],
 ['majority','majorite','plupart','most']
];
const aliases=new Map(equivalents.flatMap(group=>group.map(word=>[word,group[0]])));
const canonical=t=>aliases.get(t)||t;
const termList=t=>words(t).filter(t=>t.length>1&&!STOP.has(t)).map(canonical);
export const COUNTRY_SEARCH_CONTEXT='population démographie statistiques données fiche pays migration migrants immigration rgph recensement registre sources rapports demographics statistics data country profile migrant immigration census register source reports visa visas sejour residence entry stay emploi travail chomage labour labor work employment unemployment refugees refugee refugie refugies deplacements deplace displaced asylum asile remittances transferts taux rate foreign born etranger nes interne internal';
const genericCountryTerms=new Set(termList(COUNTRY_SEARCH_CONTEXT.normalize('NFD').replace(/[\u0300-\u036f]/g,'')));
const documentIntent=/\b(?:rgph|recensement|recensements|census|registre|register|sources?|rapports?|reports?|donnees|data)\b/;
const demographicIntent=/\b(?:population|demographie|demographics|foreign|born|etranger|etrangers|nes|nationalite|birthplace|citizenship)\b/;
const economyIntent=/\b(?:emploi|employment|travail|chomage|labour|labor|work|unemployment|remittances|transferts)\b/;
const mobilityIntent=/\b(?:refugies?|refugees?|deplacements?|deplaces?|displaced|asylum|asile|interne|internal|corridors?)\b/;
const rightsIntent=/\b(?:visas?|sejour|residence|entry|stay)\b/;
export function rankSearchItems(index,query,normalize){
 const text=normalize(query).trim();if(text.length<2)return [];
 const iso=index.find(f=>f.type==='pays'&&f.iso2===text);
 if(iso)return [{...iso,rang:0,documentIntent:false}];
 const tokens=termList(text);if(!tokens.length)return [];
 const doc=documentIntent.test(text),demographic=demographicIntent.test(text),economy=economyIntent.test(text),mobility=mobilityIntent.test(text),rights=rightsIntent.test(text);
 return index.flatMap(f=>{
  const title=normalize(f.titre),anchorExact=f.type==='page'&&f.aller?.anchor&&f.aliases?.some(a=>normalize(a)===text),nameMatch=f.type==='pays'&&f.aliases?.some(n=>{const ns=termList(normalize(n));return ns.length&&ns.every(t=>tokens.includes(t));});
  if(f.type==='pays'&&!nameMatch&&tokens.every(t=>genericCountryTerms.has(t)))return [];
  const indexedWords=words(f.cle).map(canonical),titleWords=words(title).map(canonical);
  const contains=(text,terms,t)=>t.length<=2?terms.includes(t):text.includes(t)||terms.includes(t);
  const direct=tokens.every(t=>contains(f.cle,indexedWords,t));
  const fallback=nameMatch&&(doc||demographic||economy||mobility||rights);
  const metadataMatch=['source','terme','affirmation'].includes(f.type)&&documentMatches(text,f.cle);
  if(!direct&&!fallback&&!metadataMatch)return [];
  const profileAnchor=!nameMatch?'':doc?'#national-profile-sources':rights?'#fiche-m4':mobility?'#fiche-m1':economy?'#fiche-m3':demographic&&(!direct||/\b(?:foreign|born|etranger|etrangers|nes|nationalite|birthplace|citizenship)\b/.test(text))?'#fiche-m2':'';
  // A second destination is an actual documentary search, not a claim that
  // the requested statistic has already been located.
  const names=nameMatch?new Set(f.aliases.flatMap(n=>words(normalize(n)))):null;
  const generic=new Set(['rgph','recensement','recensements','census','registre','register','source','sources','rapport','rapports','report','reports','donnees','data','fiche','profile','pays','country','statistiques','statistics']);
  const documentQuery=names&&(doc||demographic||economy||mobility||rights)?(String(query).match(/[\p{L}\p{N}]+/gu)||[]).filter(original=>{const t=normalize(original);return t.length>1&&!STOP.has(t)&&!generic.has(t)&&!names.has(t)&&t!==f.iso2;}).join(' ').slice(0,160):'';
  // Rank a direct topic match above a passing mention in the source list.
  let titleHits=0,phraseHits=0;
  if(f.type==='affirmation'&&direct){
   const titles=(f.claimTitles||[f.titre]).map(t=>words(normalize(t)));
   const terms=new Set(titles.flat().map(canonical));
   const hits=new Set(tokens.filter(t=>terms.has(t))).size;
   if(hits>=2){
    titleHits=hits;
    // Compare adjacent wording within each language separately.
    for(const parts of titles) for(let i=2;i<parts.length;i++){
     if(text.includes(parts.slice(i-2,i+1).join(' ')))phraseHits++;
    }
   }
  }
  return [{...f,rang:title===text||nameMatch||anchorExact?0:title.startsWith(text)?1:tokens.every(t=>contains(title,titleWords,t))?2:3,titleHits,phraseHits,documentIntent:!!(nameMatch&&doc),profileAnchor,documentQuery,anchorExact:!!anchorExact}];
 }).sort((a,b)=>a.rang-b.rang||Number(b.anchorExact)-Number(a.anchorExact)||b.titleHits-a.titleHits||b.phraseHits-a.phraseHits||a.titre.length-b.titre.length);
}
