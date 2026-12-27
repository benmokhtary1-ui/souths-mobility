import {countryData} from './countries.js';
// Search only the published metadata; no invented matches or inferred values.
const fold=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/œ/g,'oe').replace(/æ/g,'ae');
const stop=new Set('de du des la le les un une et en au aux dans pour sur par d l the of a an and in for to by'.split(' '));
const aliases=[
  [/\b(?:world migration report|rapport mondial sur les migrations|wmr)\b/g,'wmr'],
  [/\b(?:africa visa openness(?: report| index)?|avoi)\b/g,'avoi'],
  [/\b(?:migration policy framework for africa|cadre de politique migratoire pour l afrique|mpfa)\b/g,'mpfa'],
  [/\b(?:pan african forum on migration|forum panafricain sur la migration|pafom)\b/g,'pafom'],
  [/\b(?:recensement general de la population et de l habitat|population and housing census|rgph)\b/g,'census'],
  [/\bubos\b/g,'ubos countryug'],
  [/\bhcp\b/g,'hcp countryma'],
  [/\bstatssa\b/g,'statssa countryza'],
  [/\b(?:un\s*desa|undesa|desa)\b/g,'undesa'],
  [/\b(?:unhcr|hcr)\b/g,'unhcr'],
  [/\b(?:iom|oim)\b/g,'iom'],
  [/\b(?:ilo|oit)\b/g,'ilo'],
  [/\b(?:world\s+bank|banque\s+mondiale|worldbank)\b/g,'worldbank'],
  [/\b(?:recensements?|census(?:es)?)\b/g,'census'],
  [/\b(?:refugies?|refugiees?|refugees?)\b/g,'refugee'],
  [/\b(?:transferts?\s+de\s+fonds|remittances?|remises)\b/g,'transferts remittances'],
  [/\b(?:stocks?\s+(?:de\s+migrants|migratoires?)|migrant\s+stocks?)\b/g,'stock migrantstock'],
  [/\b(?:afrique|africa|africains?|africaines?|african)\b/g,'africa'],
  [/\b(?:donnees|data)\b/g,'data'],
  [/\b(?:rapports?|reports?)\b/g,'report'],
];
const countryAliases=new Map();
for(const c of Object.values(countryData).flat()){
 const normalize=n=>fold(n).replace(/[^a-z0-9]+/g,' ').trim();
 const fr=normalize(c.name.fr),en=normalize(c.name.en);
 if(fr&&en&&fr!==en)for(const alias of [fr,en])if(alias.length>=4)countryAliases.set(alias,'country'+c.iso2);
}
const countryPattern=new RegExp('\\b(?:'+[...countryAliases.keys()].sort((a,b)=>b.length-a.length).join('|')+')\\b','g');
export function searchableText(value){
 let s=fold(value).replace(/[^a-z0-9]+/g,' ').replace(countryPattern,name=>countryAliases.get(name)||name);
 for(const [pattern,replacement] of aliases)s=s.replace(pattern,replacement);
 return s.replace(/[^a-z0-9]+/g,' ').trim();
}
const tokens=value=>searchableText(value).split(/\s+/).filter(t=>t&&!stop.has(t));
export function documentMatches(query,...fields){
 const wanted=tokens(query);if(!wanted.length)return !String(query??'').trim();
 const text=searchableText(fields.flat(Infinity).filter(v=>v!=null).join(' '));
 const words=text.split(/\s+/);
 return wanted.every(t=>t.length<=3||/^\d+$/.test(t)?words.includes(t):words.some(w=>w.startsWith(t)||t.startsWith(w)&&w.length>=5));
}
export const LIBRARY_TYPE_GROUPS={
 donnees:{fr:'Données',en:'Data',types:['Base de données','Norme statistique','Enquête','Recensement','Bilan administratif','Balance des paiements']},
 rapports:{fr:'Rapports',en:'Reports',types:['Rapport','Document de travail','Cadre politique','Rapport monétaire','Stratégie régionale','Communiqué institutionnel','Résolution institutionnelle','Position commune','Déclaration politique']},
 institut:{fr:'Institutions',en:'Institutions',types:['CER','Agence de l’UA','Bureau technique spécialisé de l’UA']},
 droit:{fr:'Droit',en:'Law',types:['Instrument juridique','Pacte mondial']},
 recherche:{fr:'Recherche',en:'Research',types:['Article académique','Ouvrage','Thèse','Ouvrage collectif','Chapitre d’ouvrage']},
};
export function libraryMatches(item,section,query){
 return documentMatches(query,item.title,item.year,item.type?.fr,item.type?.en,item.desc?.fr,item.desc?.en,section?.fr,section?.en,item.url);
}
export function glossaryDocumentMatches(term,category,query){
 return documentMatches(query,term.term,term.en_term,term.fr,term.en,category?.fr,category?.en,typeof term.source==='string'?term.source:term.source?.fr,term.source?.en,term.source?.url);
}
const clean=value=>String(value??'').slice(0,160).trim();
const allowed=(v,items,otherwise)=>items.includes(v)?v:otherwise;
export function readDocumentView(kind,search,hash='',collectionCount=0,entry=false){
 const p=new URLSearchParams(search),query=clean(p.get('q'));
 const deep=kind==='library'?/^#source-/.test(hash):/^#term-/.test(hash);
 const section=!!hash&&hash!=='#telechargements';
 if(deep)return {query:'',scope:'all',collection:'all',type:'tous',period:'toutes'};
 const collection=allowed(p.get('collection'),Array.from({length:collectionCount},(_,i)=>String(i)),'all');
 const type=allowed(p.get('type'),Object.keys(LIBRARY_TYPE_GROUPS),'tous'),period=allowed(p.get('period'),['recent','dix','avant'],'toutes');
 const scope=query||collection!=='all'||type!=='tous'||period!=='toutes'||section||entry||p.get('scope')==='all'?'all':'essential';
 return {query,scope,collection:kind==='library'?collection:'all',type:kind==='library'?type:'tous',period:kind==='library'?period:'toutes'};
}
export const isDocumentPath=(kind,path)=>kind==='library'?/\/(?:bibliotheque|library)\/?$/.test(path):/\/(?:glossaire|glossary)\/?$/.test(path);
export function documentViewURL(kind,view,input){
 const url=new URL(input);
 for(const k of ['q','scope','collection','type','period'])url.searchParams.delete(k);
 const query=clean(view.query);if(query)url.searchParams.set('q',query);
 if(view.scope==='all'&&!query)url.searchParams.set('scope','all');
 if(kind==='library'){
  if(view.collection!=='all')url.searchParams.set('collection',view.collection);
  if(view.type!=='tous')url.searchParams.set('type',view.type);
  if(view.period!=='toutes')url.searchParams.set('period',view.period);
 }
 // A new filter can exclude a previously linked source/term or section.
 if(url.hash!=='#telechargements')url.hash='';
 return url;
}
export const nationalSearchQuery=search=>clean(new URLSearchParams(search).get('nq'));
