// Shared JSON-LD for HTML and client navigation. Only descriptions of
// existing pages and downloads are asserted, not a new licence or a claim
// that search engines endorse the project's assessments.
import {countryData} from './countries.js';
export const SITE_ORIGIN='https://souths-mobility.vercel.app';
export const SITE_NAME='African Mobility Hub';
const countries=Object.values(countryData).flat();
const nameOf=lang=>lang==='en'?1:0;
const parents={
 atlas:['atlas','Atlas des migrations','Migration atlas'],
 verification:['verification','Vérification des affirmations','Evidence check'],
 evidence:['evidence','Vérification des affirmations','Evidence check'],
 donnees:['donnees','Données et indicateurs','Data and indicators'],
 data:['data','Données et indicateurs','Data and indicators'],
 mobilites:['mobilites','Mobilités africaines','African mobility'],
 mobilities:['mobilities','Mobilités africaines','African mobility'],
 gouvernance:['gouvernance','Gouvernance migratoire','Migration governance'],
 governance:['governance','Gouvernance migratoire','Migration governance'],
 'a-propos':['a-propos','À propos','About'],
 about:['about','À propos','About']
};
export function pageResourceType(path){
 if(/\/(?:a-propos\/note-de-projet|about\/project-note)$/.test(path))return 'ScholarlyArticle';
 if(/\/(?:donnees|data)\/sources$/.test(path))return 'Dataset';
 if(/\/(?:verification|evidence)$/.test(path))return 'CollectionPage';
 return 'WebPage';
}
export function resourceMetadata({path,lang,title,description}){
 const url=SITE_ORIGIN+path,langIndex=nameOf(lang),type=pageResourceType(path);
 const author={'@type':'Person',name:'Yassine Ben Mokhtar'};
 const web={'@type':'WebSite','@id':SITE_ORIGIN+'/#website',name:SITE_NAME,alternateName:'AMH',url:SITE_ORIGIN+'/',inLanguage:['fr','en'],creator:author};
 const item={'@type':type,'@id':url+'#resource',url,name:title.replace(/ \| African Mobility Hub$/,''),description,inLanguage:lang,isAccessibleForFree:true,creator:author,isPartOf:{'@id':web['@id']}};
 if(type==='ScholarlyArticle')item.author=author;
 if(type==='Dataset'){
  item.spatialCoverage={'@type':'Place',name:lang==='fr'?'Afrique':'Africa'};
  item.distribution=[{'@type':'DataDownload',name:lang==='fr'?'Registre complet des observations nationales':'Complete national observation register',encodingFormat:'application/zip',contentUrl:SITE_ORIGIN+'/data/national-sources/observations.zip'},...countries.map(c=>({'@type':'DataDownload',name:c.name[lang],encodingFormat:'text/csv',contentUrl:SITE_ORIGIN+'/data/national-sources/'+c.iso2+'.csv'}))];
 }
 const parts=path.split('/').filter(Boolean);
 const home=SITE_ORIGIN+'/'+lang+'/'+(lang==='fr'?'accueil':'home');
 const trail=[{name:lang==='fr'?'Accueil':'Home',item:home}];
 if(url!==home){
  const parent=parents[parts[1]];
  if(parts.length>2&&parent)trail.push({name:parent[langIndex+1],item:SITE_ORIGIN+'/'+lang+'/'+parent[0]});
  trail.push({name:item.name,item:url});
 }
 const graph=[web,item];
 if(trail.length>1)graph.push({'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:trail.map((v,i)=>({'@type':'ListItem',position:i+1,...v}))});
 return {'@context':'https://schema.org','@graph':graph};
}
