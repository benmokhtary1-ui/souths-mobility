import {evidenceGlobalContext,globalContext,WORLD_CONTEXT} from '../src/data/globalContext.js';
import {claimLinkedReferences,claimSourceItems} from '../src/data/claimReferences.js';
import {resourceMetadata} from '../src/data/structuredMetadata.js';
// Build-time only. Existing editorial material and national observation
// pointers are the source of readable, indexable HTML. No data/JS copies.
import { countrySearchTitle,countrySearchDescription,claimSearchTitle,topicForPath } from '../src/data/searchTopics.js';
import { MPFA,PAFOM } from '../src/data/governanceTopics.js';
import {auCommonPositions,auInstitutionMechanisms,auMechanismGroups,auExternalDialogues,auProcessExample} from '../src/data/auGovernanceRegister.js';
import {PROJECT_CONTACT_EMAIL,EDITORIAL_INDEPENDENCE} from '../src/data/projectIdentity.js';
import { countryData } from '../src/data/countries.js';
import { nationalIndex } from '../src/data/nationalIndex.js';
import { nationalValue,readBi } from '../src/data/nationalIndicators.js';
import {nationalDocumentPortal} from '../src/data/nationalSummary.js';
import {coverImage,coverWidth,coverHeight} from '../src/data/homeCover.js';
import { sectionIntro } from '../src/editorial.js';
import { openingNote } from '../src/data/openingNote.js';
import { homeEditorial } from '../src/data/homeEditorial.js';
import { homeKeyFigures } from '../src/data/homeKeyFigures.js';
import { destinationDetail,destinationScopeNote,destinationSource } from '../src/data/destinationDistribution.js';
import { nationalTotals } from '../src/data/nationalMapIndex.js';
import { evidenceCheckData } from '../src/narrativesData.js';
import { libraryData } from '../src/data/library.js';
import { glossaryData } from '../src/data/glossary.js';
import { readingFor } from '../src/data/interpretations.js';
import { methodConventions } from '../src/data/methodConventions.js';
import {cartographyContext,cartographyReferences} from '../src/data/cartographyContext.js';
import { readingGuide } from '../src/data/projectGuide.js';

export const ORIGIN='https://afromobility.org',SITE='African Mobility Hub';
export const langs=['fr','en'];
const slug=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const countries=Object.values(countryData).flat();
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const p=s=>'<p>'+esc(s)+'</p>';
const h=(n,s)=>'<h'+n+'>'+esc(s)+'</h'+n+'>';
const link=(label,url)=>'<a href="'+esc(url)+'">'+esc(label)+'</a>';
const ul=items=>'<ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
const tr=(lang,fr,en)=>lang==='fr'?fr:en;
const byLang=(lang,v)=>readBi(v,lang);
const omitMarkup=s=>String(s??'').replace(/<[^>]*>/g,'');
const base=(key,fr,en,frTitle,enTitle,frDesc,enDesc,type='WebPage')=>({key,paths:{fr:'/fr/'+fr,en:'/en/'+en},titles:{fr:frTitle,en:enTitle},descs:{fr:frDesc,en:enDesc},type});
const intro=(key,fr,en,descKey=key)=>{const a=sectionIntro(descKey,'fr'),b=sectionIntro(descKey,'en');return base(key,fr,en,a.title+' '+a.highlight,b.title+' '+b.highlight,a.desc,b.desc)};
const defs=[
 intro('home','accueil','home'),
 intro('atlas','atlas','atlas'),
 base('evidence','verification','evidence','Vérification des affirmations','Evidence check',
 'Affirmations sur les mobilités africaines examinées à partir de données et de références documentées, avec leurs limites.',
 'Claims about African mobility assessed against documented evidence, references and limitations.','CollectionPage'),
 base('sources','donnees/sources','data/sources','Base de données des mobilités africaines','African mobility database',
 'Registre des 54 pays africains : recensements, enquêtes, données administratives, définitions et références, avec téléchargements.',
 'Register of 54 African countries: censuses, surveys, administrative data, definitions and references, with downloads.','Dataset'),
 base('data','donnees','data','Comparer les indicateurs de mobilité','Compare mobility indicators',
 'Comparaisons nationales et régionales des indicateurs de mobilité, mesures, définitions et couverture statistique.',
 'Country and regional comparisons of mobility indicators, measures, definitions and statistical coverage.'),
 intro('forced','mobilites','mobilities'),
 intro('labour','mobilites/travail','mobilities/labour'),
 intro('corridors','mobilites/corridors','mobilities/corridors'),
 intro('climat','mobilites/climat','mobilities/climate'),
 base('au','gouvernance','governance','Union africaine et gouvernance des mobilités','African Union and mobility governance',
 'Cadres continentaux de gouvernance migratoire, textes de l’Union africaine et engagements des États.',
 'Continental migration governance frameworks, African Union instruments and state commitments.'),
 base('recs','gouvernance/cer','governance/recs','Communautés économiques régionales','Regional economic communities',
 'Instruments régionaux, intégration et libre circulation en Afrique.',
 'Regional instruments, integration and free movement in Africa.'),
 base('matrix','gouvernance/matrice','governance/matrix','Entrée et séjour en Afrique','Entry and stay in Africa',
 'Comparaison des règles d’entrée, de séjour et des engagements juridiques documentés.',
 'Comparison of documented rules on entry and stay and legal commitments.'),
 base('sdgs','gouvernance/odd','governance/sdgs','Mobilités et développement durable','Mobility and sustainable development',
 'Les objectifs de développement durable et les cadres africains pertinents pour les mobilités.',
 'Sustainable Development Goals and African frameworks relevant to mobility.'),
 base('gcm','gouvernance/pacte-migrations','governance/migration-compact','Pacte mondial sur les migrations','Global Compact for Migration',
 'Le Pacte mondial pour des migrations sûres, ordonnées et régulières et les perspectives africaines.',
 'The Global Compact for Safe, Orderly and Regular Migration and African perspectives.'),
 base('gcr','gouvernance/pacte-refugies','governance/refugee-compact','Pacte mondial sur les réfugiés','Global Compact on Refugees',
 'Le Pacte mondial sur les réfugiés, la coopération et les cadres africains de protection.',
 'The Global Compact on Refugees, cooperation and African protection frameworks.'),
 intro('about','a-propos','about'),
 intro('library','a-propos/bibliotheque','about/library'),
 intro('glossary','a-propos/glossaire','about/glossary'),
 intro('methodology','a-propos/methode','about/method'),
 base('note','a-propos/note-de-projet','about/project-note','Compter depuis l’Afrique : note de cadrage','Counting from Africa: framing essay',
 'Essai de cadrage : preuves empiriques, instruments africains, définitions et production des savoirs sur les mobilités.',
 'Framing essay: empirical evidence, African instruments, definitions and knowledge production on mobility.','ScholarlyArticle')
];
for(const def of defs){
 const topic=topicForPath(def.paths.fr,'fr');
 if(topic){def.titles=topic.title;def.descs=topic.description;}
}
const noteFor=lang=>openingNote(lang);
const countryDefs=countries.map(c=>({...base('country-'+c.iso2,'atlas/'+slug(c.name.fr),'atlas/'+slug(c.name.en),
 countrySearchTitle(c.name.fr,'fr'),countrySearchTitle(c.name.en,'en'),
 countrySearchDescription(c.name.fr,'fr'),countrySearchDescription(c.name.en,'en')),country:c}));
const claimDefs=evidenceCheckData.slice(1).map(c=>({...base('claim-'+c.id,'verification/'+c.id,'evidence/'+c.id,
 claimSearchTitle(c,'fr'),claimSearchTitle(c,'en'),
 c.verdict.fr+' : '+c.reality.fr,c.verdict.en+': '+c.reality.en),claim:c}));
export const pages=[...defs,...countryDefs,...claimDefs];
const find=key=>pages.find(x=>x.key===key);
const pageLink=(key,lang)=>{const d=find(key);return link(d.titles[lang],d.paths[lang]);};
const subList=(keys,lang)=>ul(keys.map(k=>pageLink(k,lang)));
const reading=(key,lang)=>{
 const value=readingFor(({forced:'contraintes',labour:'travail'})[key]||key,lang);
 return value?h(2,value.title)+p(value.body)+p(value.question)+ul(value.refs.map(r=>link(r.label,r.url))):'';
};
const countryList=lang=>ul(countryDefs.map(c=>link(c.country.name[lang],c.paths[lang])));
const claimSummary=(c,lang)=>{
 const refs=claimLinkedReferences(c,lang),plain=claimSourceItems(c,lang).filter(s=>typeof s==='string'&&!/^(.*?)\s*[·—–]\s*(https?:\/\/\S+)$/.test(s));
 const debate=c.debate?'<p>'+esc(tr(lang,'Énoncé reformulé par le Hub. Pour situer le débat, voir ','Claim rephrased by the Hub. For context, see '))+link(c.debate.label,c.debate.url)+'. '+esc(c.debate[lang])+'</p>':'';
 return h(2,tr(lang,'Affirmation examinée','Claim assessed'))+p(c.narrative[lang])+debate+h(2,c.verdict[lang])+p(c.reality[lang])+evidenceGlobalContext(c.id,lang).map(p).join('')+h(2,tr(lang,'Limites','Limitations'))+p(c.limits[lang])+h(2,tr(lang,'Sources','Sources'))+ul([...refs.map(s=>link(s.label,s.url)),...plain.map(esc)]);
};
function citationList(note,ids){
 return ids?.length?' '+ids.map(id=>{const i=note.referenceList.findIndex(r=>r.id===id);return i<0?'':link('['+(i+1)+']','#reference-'+(i+1));}).join(' '):'';
}
function content(page,lang){
 const L=(fr,en)=>tr(lang,fr,en);
 const key=page.key;
 const opening=()=>p((sectionIntro(key,lang).desc||page.descs[lang]).replace('{enonces}',String(evidenceCheckData.length)));
 if(key==='home'){
  const note=homeEditorial(lang);
  const context=globalContext(lang);
  const count=new Intl.NumberFormat(lang).format(nationalTotals.observations);
  const proof='<section id="home-statistical-reading">'+h(2,L('Où résident les migrants internationaux originaires d’Afrique ?','Where do African-origin international migrants live?'))+p(context.origin)+p(destinationDetail(lang,true))+p(destinationScopeNote[lang])+'<p>'+link('UN DESA · 2024',WORLD_CONTEXT.migration.source)+' · '+link(L('Télécharger la répartition (CSV)','Download the distribution (CSV)'),destinationSource.csv)+'</p></section>';
  const figures='<section id="home-key-figures-title">'+h(2,L('Les mobilités africaines en chiffres','African mobility at a glance'))+ul(homeKeyFigures(lang).map(r=>'<strong>'+esc(r.value)+'</strong> · '+link(r.label,r.href.split(/[?#]/)[0])+' · '+esc(r.source)+(context.tiles[r.id]?' — '+esc(context.tiles[r.id]):'')))+p(L('Les effectifs présentés ne s’additionnent pas, car ils peuvent se recouper.','Counts may overlap and must not be added.'))+'</section>';
  return '<p>'+link(count+' '+L('observations et références dans les dossiers nationaux','observations and references in national dossiers'),find('sources').paths[lang])+'</p>'+proof+h(2,note.title)+p(note.home[0])+p(note.proof.text)+'<p>'+link(note.proof.label,note.proof.url)+'</p>'+p(note.home[1])+h(2,L('À qui s’adresse le Hub ?','Who is the Hub for?'))+p(note.home[2])+figures+h(2,L('Explorer le Hub','Explore the Hub'))+readingGuide(lang).plainShort.map(p).join('')+subList(['evidence','sources','data','atlas','corridors','forced','labour','climat','au','note','methodology','library','glossary'],lang);
 }
 if(key==='note'){
  const note=noteFor(lang);
  const orientationParagraph=(s,i)=>'<p>'+esc(s)+citationList(note,note.orientationParagraphRefs[i])+'</p>';
  let out=p(note.lead)+'<section id="story-history" aria-labelledby="story-title-history"><h2 id="story-title-history">'+esc(note.historyTitle)+'</h2>'+note.orientation.slice(0,note.historyParagraphCount).map(orientationParagraph).join('')+'</section>';
  out+='<section id="story-context" aria-labelledby="story-title-context"><h2 id="story-title-context">'+esc(note.orientationTitle)+'</h2>'+note.orientation.slice(note.historyParagraphCount).map((s,i)=>orientationParagraph(s,i+note.historyParagraphCount)).join('')+'</section>';
  for(const c of note.chapters){
   out+='<section id="story-'+esc(c.id)+'">'+h(2,c.title)+c.paragraphs.map((s,i)=>(c.subheadings?.[i]?'<h3 id="'+esc(c.subheadings[i].id)+'">'+esc(c.subheadings[i].title)+'</h3>':'')+'<p>'+esc(s)+citationList(note,note.paragraphRefs[c.id][i])+'</p>').join('')+'</section>';
  }
  out+=h(2,note.conclusion.title)+note.conclusion.paragraphs.map(p).join('')+p(EDITORIAL_INDEPENDENCE[lang].short)+h(2,L('Références','References'))+'<ol>'+note.referenceList.map((r,i)=>'<li id="reference-'+(i+1)+'">'+link(r.label,r.url)+'</li>').join('')+'</ol>';
  return out;
 }
 if(page.country){
  const country=page.country,row=nationalIndex[country.iso2],observations=[row?.primary,row?.birth,row?.citizenship].filter(Boolean).map(x=>x.source);
  const unique=[...new Map(observations.map(s=>[s.observationId,s])).values()];
  let out=p(page.descs[lang])+p(L('La fiche situe d’abord la population du pays, puis distingue la géographie des mobilités, les réalités économiques et les droits. Pour interpréter les observations, il convient de tenir compte de leurs dates, définitions et sources respectives.','The profile first situates the country’s population, then distinguishes mobility geography, economic realities and rights. Interpreting observations requires accounting for their respective dates, definitions and sources.'))+h(2,L('Observations nationales documentées','Documented national observations'));
  if(unique.length)out+=unique.map(s=>{
   const alternate=nationalDocumentPortal(s);
   return '<section id="national-observation-'+esc(s.observationId)+'">'+h(3,byLang(lang,s.indicator))+'<p><strong>'+esc(nationalValue(s,lang))+'</strong> · '+esc(s.referenceDate)+' · '+link(s.institution,s.url)+(alternate?' · '+link(L('Autre accès institutionnel','Alternative institutional access'),alternate):'')+'</p>'+p(byLang(lang,s.territorialScope))+p(byLang(lang,s.limitation))+'</section>';
  }).join('');
  else out+=p(L('Le registre rassemble les documents nationaux disponibles. Aucun effectif national de stock directement exploitable n’est indiqué dans cette synthèse.','The register assembles available national documentation. No directly usable national stock figure is shown in this summary.'));
  return out+'<p>'+link(L('Télécharger le registre national (CSV compressé)','Download the national register (compressed CSV)'),'/data/national-sources/'+country.iso2+'.csv.gz')+' · '+link(L('CSV brut','Raw CSV'),'/data/national-sources/'+country.iso2+'.csv')+'</p>'+subList(['atlas','sources','data','methodology'],lang);
 }
 if(page.claim)return claimSummary(page.claim,lang)+subList(['evidence','sources','methodology'],lang);
 if(key==='evidence'){
  return opening()+claimSummary(evidenceCheckData[0],lang)+h(2,L('Autres affirmations examinées','Other claims assessed'))+ul(claimDefs.map(d=>link(d.claim.narrative[lang],d.paths[lang])));
 }
 if(key==='atlas'||key==='sources')return opening()+reading(key,lang)+h(2,L('Les 54 pays africains','The 54 African countries'))+countryList(lang)+subList(['atlas','sources','data','methodology'].filter(k=>k!==key),lang);
 if(key==='au'){
  const docs=[['au-mpfa',MPFA],['au-pafom',PAFOM]].map(([id,item])=>'<section id="'+id+'">'+h(2,item.title[lang])+p(item.desc[lang])+p(item.detail[lang])+'<p>'+link(L('Source officielle de l’Union africaine','Official African Union source'),item.source[lang])+'</p></section>').join('');
  const refs=xs=>'<p>'+xs.map(r=>link(r.label[lang],typeof r.url==='string'?r.url:r.url[lang])).join(' · ')+'</p>';
  const positions='<section id="au-common-positions">'+h(2,L('Les positions africaines dans les négociations internationales','African positions in international negotiations'))+auCommonPositions.map(d=>'<section id="au-position-'+d.id+'">'+h(3,d.year+' · '+d.title[lang])+p(d.reference[lang]+' · '+d.nature[lang])+p(d.reading[lang])+p(d.limit[lang])+refs(d.refs)+'</section>').join('')+'</section>';
  const mechanisms='<section id="au-institutions">'+h(2,L('Architecture institutionnelle','Institutional architecture'))+auMechanismGroups.map(group=>h(3,group.title[lang])+group.ids.filter(id=>id!=='pafom').map(id=>auInstitutionMechanisms.find(m=>m.id===id)).map(m=>'<section id="au-mechanism-'+m.id+'">'+h(4,m.title[lang])+p(m.role[lang])+p(m.reading[lang])+p(m.limit[lang])+refs(m.refs)+'</section>').join('')).join('')+h(3,L('Dialogues et coopérations ciblées','Targeted dialogues and cooperation'))+auExternalDialogues.map(d=>h(4,d.title[lang])+p(d.reading[lang])+refs(d.refs)).join('')+h(3,auProcessExample.title[lang])+p(auProcessExample.intro[lang])+auProcessExample.steps.map(d=>h(4,d.date+' · '+d.title[lang])+p(d.reading[lang])+refs([d.ref])).join('')+p(auProcessExample.limit[lang])+'</section>';
  return opening()+docs+reading(key,lang)+positions+mechanisms+h(2,L('Libre circulation, protection et coopération','Free movement, protection and cooperation'))+subList(['recs','matrix','sdgs','gcm','gcr','note','library'],lang);
 }
 if(key==='library')return opening()+libraryData.map(group=>h(2,group.section[lang])+ul(group.items.map(s=>(s.url?link(s.title,s.url):esc(s.title))+' — '+esc(byLang(lang,s.desc))))).join('');
 if(key==='glossary')return opening()+glossaryData.map(group=>h(2,group.category[lang])+group.terms.map(t=>h(3,lang==='fr'?t.term:t.en_term||t.term)+p(omitMarkup(t[lang]))).join('')).join('');
 let keys=key==='about'||key==='methodology'?['note','methodology','library','glossary','sources']:['atlas','sources','data','methodology','note'];
 if(['forced','labour','corridors','climat'].includes(key))keys=['forced','labour','corridors','climat',...keys];
 if(['au','recs','matrix','sdgs','gcm','gcr'].includes(key))keys=['au','recs','matrix','sdgs','gcm','gcr',...keys];
 return opening()+reading(key,lang)+(key==='about'?'<section id="auteur-du-projet">'+h(2,EDITORIAL_INDEPENDENCE[lang].link)+p(EDITORIAL_INDEPENDENCE[lang].full)+'</section>':'')+(key==='methodology'?methodConventions.map(c=>h(2,c.label[lang])+p(c.value[lang])+p(c.detail[lang])).join('')+'<section id="method-cartography">'+h(2,L('Choix de projection cartographique','Cartographic projection'))+p(cartographyContext[lang])+ul(cartographyReferences(lang).map(r=>link(r.label,r.url)))+'</section>':'')+h(2,L('Pour poursuivre la lecture','Continue reading'))+subList(keys.filter(k=>k!==key),lang);
}
export function metadata(page,lang){
 const path=page.paths[lang],title=page.titles[lang]+' | '+SITE,description=page.descs[lang];
 const alternate=page.paths[lang==='fr'?'en':'fr'];
 const url=ORIGIN+path, fr=ORIGIN+page.paths.fr,en=ORIGIN+page.paths.en;
 const desc=description.length>250?description.slice(0,247).replace(/\s+\S*$/,'')+'…':description;
 return {title,desc,url,alternate,fr,en,json:resourceMetadata({path,lang,title,description:desc}),ogType:page.type==='ScholarlyArticle'?'article':'website'};
}
const attr=(name,v)=>name+'="'+esc(v)+'"';
const shareImage=lang=>ORIGIN+(lang==='en'?'/apercu-partage-en.png':'/apercu-partage.png');
const meta=(key,v,property=false)=>'<meta '+attr(property?'property':'name',key)+' '+attr('content',v)+' />';
export function htmlFor(template,page,lang){
 const m=metadata(page,lang);
 const hreflang=langs.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+esc(ORIGIN+page.paths[l])+'" />').join('\n    ');
 const head='<title>'+esc(m.title)+'</title>\n    '+[
  meta('description',m.desc),meta('author','Yassine Ben Mokhtar'),
  '<link rel="canonical" href="'+esc(m.url)+'" />',hreflang,'<link rel="alternate" hreflang="x-default" href="'+esc(m.en)+'" />',
  ...Object.entries({'og:type':m.ogType,'og:site_name':SITE,'og:title':m.title,'og:description':m.desc,'og:url':m.url,'og:locale':lang==='fr'?'fr_FR':'en_GB','og:locale:alternate':lang==='fr'?'en_GB':'fr_FR','og:image':shareImage(lang),'og:image:width':'1200','og:image:height':'630','og:image:alt':tr(lang,'African Mobility Hub — carte du continent africain','African Mobility Hub — map of the African continent')}).map(([k,v])=>meta(k,v,true)),
  meta('twitter:card','summary_large_image'),meta('twitter:title',m.title),meta('twitter:description',m.desc),meta('twitter:image',shareImage(lang)),
  '<script type="application/ld+json" id="amh-structured-data" data-canonical="'+esc(m.url)+'">'+JSON.stringify(m.json).replace(/</g,'\\u003c')+'</script>'
 ].join('\n    ');
 const nav='<nav aria-label="'+tr(lang,'Navigation principale','Main navigation')+'">'+['home','atlas','evidence','sources','note'].map(k=>pageLink(k,lang)).join(' · ')+' · '+link(lang==='fr'?'English':'Français',m.alternate)+'</nav>';
 const intro=sectionIntro('home',lang);
 const first=page.key==='home' ? `<header class="amh-cover" aria-labelledby="home-title">
   <div class="home-masthead">
   <h1 id="home-title">${esc(intro.title)} <span>${esc(intro.highlight)}</span></h1></div>
   <img class="cover-continent" src="${coverImage}" width="${coverWidth}" height="${coverHeight}" alt="" fetchpriority="high">
   <div class="cover-copy"><p class="project-intro-teaser">${esc(intro.desc)}</p>
   <div class="cover-actions"><a class="home-primary" href="/${lang}/atlas">${tr(lang,'Explorer l’Atlas','Explore the Atlas')} →</a>
   <a class="home-country" href="${tr(lang,'/fr/donnees/sources','/en/data/sources')}">${tr(lang,'Sources nationales','National sources')}</a></div></div>
   </header>${nav}` : nav+h(1,page.titles[lang]);
 const editorialSection=page.key==='home'?'home':['about','library','glossary','methodology','note'].includes(page.key)?'about':null;
 const body='<main id="secours"'+(editorialSection?' data-section="'+editorialSection+'"':'')+'>'+first+content(page,lang)+'<footer>'+p(tr(lang,'Projet indépendant de recherche de Yassine Ben Mokhtar. Les cartes et contrôles interactifs nécessitent JavaScript.','Independent research project by Yassine Ben Mokhtar. Interactive maps and controls require JavaScript.')) +p(EDITORIAL_INDEPENDENCE[lang].short)+'<p>'+link(EDITORIAL_INDEPENDENCE[lang].link,tr(lang,'/fr/a-propos#auteur-du-projet','/en/about#auteur-du-projet'))+' · '+link(tr(lang,'Contact du projet','Project contact'),'mailto:'+PROJECT_CONTACT_EMAIL)+'</p></footer></main>';
 // Explicit template markers retain Vite’s built asset URLs and shared CSS.
 return template.replace(/<html lang="[^"]+">/,'<html lang="'+lang+'">').replace(/<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/,()=>"<!-- SEO_HEAD_START -->\n"+head+"\n<!-- SEO_HEAD_END -->").replace(/<!-- SEO_BODY_START -->[\s\S]*?<!-- SEO_BODY_END -->/,()=>"<!-- SEO_BODY_START -->\n"+body+"\n<!-- SEO_BODY_END -->");
}
export function sitemapXML(){
 return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+pages.flatMap(page=>langs.map(lang=>'  <url>\n    <loc>'+esc(ORIGIN+page.paths[lang])+'</loc>\n'+[...langs,'x-default'].map(l=>'    <xhtml:link rel="alternate" hreflang="'+l+'" href="'+esc(ORIGIN+page.paths[l==='x-default'?'en':l])+'"/>').join('\n')+'\n  </url>')).join('\n')+'\n</urlset>\n';
}
