import {nationalObservationCounts} from './data/nationalMapIndex.js';
import {recordDownload,markGeneratedDownload} from './analyticsEvents.js';
import {loadNationalCSV,loadNationalRecord} from './data/nationalTransport.js';
import {nationalComparisonAdvice,nationalComparisonRows,nationalComparisonGap} from './data/nationalComparisonExport.js';
import CountryCSVLink from './CountryCSVLink.jsx';
import {searchCountryRegister} from './data/registrySearch.js';
import {nationalSearchQuery} from './data/documentSearch.js';
import DataTableViewport from './DataTableViewport.jsx';
import ObservationCitation from './ObservationCitation.jsx';
import React,{useEffect,useMemo,useState,useRef} from 'react';
import MenuSheet from './MenuSheet.jsx';
import PermanentLink from './PermanentLink.jsx';
import {IMS_SOURCE} from './data/pairedIndicators.js';
import {ExternalLink,Download,Search} from 'lucide-react';
import {nationalIndex} from './data/nationalIndex.js';
import {nationalInternationalReference} from './data/nationalInternationalReferences.js';
import {nationalFacets,NATIONAL_PAGE_SIZE,nationalReportKey,groupNationalRows,flattenNationalGroups,nationalPage,nationalAnchorPage} from './data/nationalPagination.js';
import {NATIONAL_METRIC_DEFINITIONS,nationalMetricMeasures,nationalMetricMeasure,nationalMetricIndex} from './data/nationalMetrics.js';
import {nationalRegistrySummary,nationalMethodLabel} from './data/nationalSummary.js';
import {PageExport} from './PageExports.jsx';
import {nationalPrimary,nationalStockMeasure,nationalValue,nationalObservations,nationalOriginLabel} from './data/nationalIndicators.js';
import {faireL} from './i18n/tr.js';

import {root,categories,pick,fmt,norm,countrySlug,missing,codeLabel,referenceStatus,comparisonName,formatValue,useRecord,sourceName,SourceLink,PortalLink,ErrorOrLoading,categoryLabel,useNationalProfile,ProfileObservationRow,observationHref,ReferenceDate} from './NationalProfileCore.jsx';
export {NationalProfileSummary,useNationalProfile,loadNationalRecord} from './NationalProfileCore.jsx';
const archiveSize=(entry,lang)=>entry?.bytes?' · '+new Intl.NumberFormat(lang,{maximumFractionDigits:1}).format(entry.bytes/1e6)+(lang==='fr'?' Mo':' MB'):'';
const themeNames={
 mobility:['Mobilités','Mobility'],
 demography:['Démographie','Demography'],
 economy:['Travail et économie','Labour and economy'],
 administration:['Séjour et administration','Residence and administration'],
 protection:['Protection','Protection']};
function metricName(key,lang){return NATIONAL_METRIC_DEFINITIONS[key]?.[lang==='fr'?'fr':'en']||key;}
const priority={
 demography:['population_total','population_census_total','foreign_citizens_share','foreign_birth_share','foreign_citizens_female_share','foreign_birth_female_share','urban_share','female_population_share','working_age_share','fertility_rate','older_population_share','foreign_birth_female','foreign_citizens_female'],
 mobility:['internal_migrant_stock','recent_immigration','recent_emigration','recent_internal_migration','emigrant_stock_household','prior_residence_abroad','net_migration_estimated','border_entries'],
 economy:['unemployment_rate','unemployment_rate_adapted','unemployment_rate_broad','employed','labour_participation_rate','youth_unemployment_rate','worker_remittances_received','diaspora_transfers_received','remittances_personal_received','remittances_gdp'],
 protection:['refugee_stock','asylum_stock','idp_stock','refugees_asylum_combined','idp_conflict','idp_disaster'],
 administration:['work_permits','work_permit_holders','foreign_workers_registered','asylum_applications','refugee_status_grants','work_visas','border_crossings']
};
function prioritized(measures,theme){
 const order=priority[theme]||[],rank=x=>{const n=order.indexOf(x.key);return n<0?999:n},ids=new Set();
 return [...measures].sort((a,b)=>rank(a)-rank(b)).filter(m=>{const id=m.source.observationId;if(ids.has(id))return false;ids.add(id);return true;});
}
export function NationalThemeEvidence({record,lang='fr',theme,headline=false,rest=false,fallback,standalone=false}){
 const references=useMemo(()=>prioritized(nationalMetricMeasures(record,theme).filter(r=>NATIONAL_METRIC_DEFINITIONS[r.key]?.themes[0]===theme),theme),[record,theme]);
 const first=theme==='demography'?(nationalMetricMeasure(record,'population_total')||nationalMetricMeasure(record,'population_census_total')):null;
 const limit=theme==='protection'||theme==='administration'?3:5;
 const chosen=headline?(first?[first]:fallback?[{source:fallback}]:[]):(rest?references.filter(r=>r.source.observationId!==first?.source.observationId):references).slice(0,limit);
 const rows=chosen.map(({key,source})=><ProfileObservationRow key={source.observationId||key||'population'} source={source} lang={lang} metric={key}/>);
 return standalone?(rows.length>0&&<dl className="fiche-releve profile-measures">{rows}</dl>):rows;
}
function registerPreferences(){
 const v=typeof window==='undefined'?null:history.state?.nationalRegister;
 return {query:typeof v?.query==='string'?v.query:'',filter:['stock','missing'].includes(v?.filter)?v.filter:'all',expanded:v?.expanded===true};
}
export function NationalSourceRegistry({lang='fr',initialData}){
 const L=faireL(lang),summary=useMemo(()=>nationalRegistrySummary(initialData),[initialData]),{data,error}=useRecord('summary.json',summary),[prefs,setPrefs]=useState(registerPreferences),{query,filter,expanded}=prefs;
 useEffect(()=>{const sync=()=>setPrefs(registerPreferences());sync();window.addEventListener('popstate',sync);return()=>window.removeEventListener('popstate',sync)},[]);
 const update=patch=>{const next={...prefs,...patch};setPrefs(next);history.replaceState({...history.state,nationalRegister:next},'',location.href)};
 const matches=useMemo(()=>searchCountryRegister(data?.records||[],query,filter,lang),[data,query,filter,lang]);
 const audit=useMemo(()=>data?.records?.every(c=>c.provenance)?data.records.reduce((a,{provenance:p})=>({national:a.national+p.national,joint:a.joint+p.joint,partial:a.partial+p.partial}),{national:0,joint:0,partial:0}):null,[data]);
 const rows=expanded||query.trim()?matches:matches.slice(0,12);
 return <section className="national-registry" id="national-sources" aria-labelledby="national-sources-title">
 <header><h2 id="national-sources-title">{L('Registre par pays','Country register')}</h2><p data-chart-reading="register">{L('Chaque dossier associe les données nationales disponibles à leur source. Sélectionnez un pays pour ouvrir sa synthèse, le nombre d’observations pour consulter les données détaillées, ou le CSV pour télécharger son registre.','Each file connects available national data to their source. Select a country to open its overview, the observation count to consult detailed data, or CSV to download its register.')}</p></header>
 {!data?<ErrorOrLoading error={error} lang={lang}/>:<>
 <div className="registry-discovery-summary"><b>{data.totals.countries} {L('dossiers','dossiers')} · {fmt(data.totals.observations,lang)} {L('observations et références','observations and references')}</b><span>{data.records.filter(c=>c.hasStock).length}/{data.totals.countries} {L('pays avec un effectif selon la naissance ou la nationalité.','countries with a count by birthplace or citizenship.')}</span></div>
 <p className="note-source national-coverage-precision">{L(`Le corpus contient ${fmt(nationalObservationCounts.numeric,lang)} valeurs numériques et ${fmt(nationalObservationCounts.documentary,lang)} notices documentaires. Selon le suivi de la collecte, ${data.totals.complete} dossiers sont classés traités et ${data.totals.partial} partiels. Ces statuts ne signifient pas que tous les indicateurs existent ou soient comparables.`,`The corpus contains ${fmt(nationalObservationCounts.numeric,lang)} numerical values and ${fmt(nationalObservationCounts.documentary,lang)} documentary records. In the collection tracker, ${data.totals.complete} dossiers are marked reviewed and ${data.totals.partial} partial. These statuses do not imply that all indicators exist or are comparable.`)}</p>
 {audit&&<p className="note-source">{L(`Parmi les valeurs chiffrées, ${fmt(audit.national,lang)} sont de production nationale et ${fmt(audit.joint,lang)} de production conjointe. Toutes origines confondues, ${fmt(audit.partial,lang)} restent partiellement vérifiées.`,`Of the numerical values, ${fmt(audit.national,lang)} were produced nationally and ${fmt(audit.joint,lang)} jointly. Across all origins, ${fmt(audit.partial,lang)} are only partially checked.`)}</p>}
 <div className="national-register-controls"><label><span>{L('Rechercher un pays','Find a country')}</span><div className="national-search"><Search size={17} aria-hidden="true"/><input type="search" value={query} onChange={e=>update({query:e.target.value,expanded:false})} placeholder={L('Nom du pays ou code ISO','Country name or ISO code')} aria-describedby="national-register-hint"/></div></label><label><span>{L('Effectif par naissance ou nationalité','Count by birthplace or citizenship')}</span><select value={filter} onChange={e=>update({filter:e.target.value,expanded:false})}><option value="all">{L('Tous les pays','All countries')}</option><option value="stock">{L('Avec effectif localisé','With a count located')}</option><option value="missing">{L('Sans effectif localisé','Without a count located')}</option></select></label></div>
 <p id="national-register-hint" className="note-source">{L('Vous pouvez rechercher un pays en français ou en anglais, par son nom, son abréviation ou son code ISO à deux lettres.','You can search for a country in English or French by its name, abbreviation or two-letter ISO code.')}</p>
 <p className="note-source registry-result-line"><span role="status" aria-live="polite">{L('Affichage de ','Showing ')}{rows.length} {L('sur ','of ')}{matches.length} {L(matches.length===1?'pays correspondant':'pays correspondants',matches.length===1?'matching country':'matching countries')}</span>{(query.trim()||filter!=='all')&&<button type="button" className="registry-reset" onClick={()=>update({query:'',filter:'all',expanded:false})}>{L('Effacer les filtres','Clear filters')}</button>}<a href={(lang==='en'?'/en/data':'/fr/donnees')+'#national-comparison'}>{L('Comparer deux pays','Compare two countries')} →</a><a href="#telechargements">{L('Télécharger la base','Download data')} ↓</a></p>
 <div className="national-country-grid" id="national-register-results">{rows.map(c=>{
  const entry=nationalIndex[c.iso2],path='/'+lang+'/atlas/'+countrySlug(lang==='en'?c.countryEn:c.countryFr),stock=[entry?.birth,entry?.citizenship].filter(Boolean),sources=stock.length?stock:entry?.primary?[entry.primary]:[];
  return <article className="national-country-card" key={c.iso2}><header><h3><a href={path}>{lang==='en'?c.countryEn:c.countryFr}</a></h3><span className="registry-card-actions"><a href={path+'#national-profile-sources'}>{fmt(c.observationCount,lang)} {L('entrées','entries')} →</a><CountryCSVLink iso={c.iso2} lang={lang} aria-label={L('Observations du pays (CSV) : ','Country observations (CSV): ')+(lang==='en'?c.countryEn:c.countryFr)}>CSV <Download size={13} aria-hidden="true"/></CountryCSVLink></span></header>
  {c.provenance&&<p className="note-source">{L('Production nationale','National production')} · {fmt(c.provenance.national,lang)} / {fmt(c.provenance.numeric,lang)} {L('valeurs','values')}{c.provenance.joint>0&&' · '+L('Coproduction','Joint production')+' '+fmt(c.provenance.joint,lang)}</p>}
  <dl className="country-register-measures">{!stock.length&&<div><dt>{L('Effectif selon la naissance ou la nationalité','Count by birthplace or citizenship')}</dt><dd>{L('Non localisé','Not located')}</dd></div>}{sources.map(({source})=><div key={source.observationId}><dt>{pick(source.indicator,lang)}<small><ReferenceDate value={source.referenceDate}/> · <a href={source.url} rel="noopener noreferrer">{source.institution}</a> · <a href={path+observationHref(source)}>{L('Définition','Definition')}</a></small></dt><dd><span>{nationalValue({...source,unit:''},lang)}</span>{source.value!=null&&pick(source.unit,lang)&&<small>{nationalValue(source,lang).slice(nationalValue({...source,unit:''},lang).length).trim()}</small>}</dd></div>)}<div><dt>{L('Migrants internationaux estimés','Estimated international migrants')}<small><a href={c.unDesa2024.url}>UN DESA</a> · <ReferenceDate value={c.unDesa2024.referenceDate}/> · {codeLabel(c.unDesa2024.sourceType,lang)}</small></dt><dd><span>{fmt(c.unDesa2024.value,lang)}</span> <small>{L('personnes','people')}</small></dd></div></dl>
  <div className="country-register-counts">{categories.map(([k,fr,en])=><a key={k} href={path+'#national-profile-sources--category-'+k}>{L(fr,en)} <b>{c.categories[k]?.count||0}</b></a>)}</div>
  </article>})}</div>
 {matches.length>12&&!query.trim()&&<button type="button" className="national-show-all" aria-controls="national-register-results" aria-expanded={expanded} onClick={()=>{update({expanded:!expanded});if(expanded)requestAnimationFrame(()=>document.getElementById('national-register-results')?.scrollIntoView({block:'start'}));}}>{expanded?L('Revenir aux 12 premiers pays','Return to first 12 countries'):L('Afficher les','Show all')+' '+matches.length+' '+L('pays','countries')}</button>}
 {!rows.length&&<p role="status">{L('Aucun pays correspondant.','No matching country.')}</p>}
 <p className="note-source">{L('Un effectif non localisé n’est pas zéro. Les catégories reflètent la recherche documentaire, non une évaluation exhaustive.','A count not located is not zero. Categories reflect documentary research, not an exhaustive assessment.')} <a href={(lang==='en'?'/en/data':'/fr/donnees')+'#national-divergences'}>{L('Lire les divergences','Reading divergences')}</a></p>

 <PageExport><div className="national-download"><a className="barre-section-csv" href={root+'observations.zip'} download><Download size={16} aria-hidden="true"/>{L('Toutes les observations (ZIP : CSV + couverture)','All observations (ZIP: CSV + coverage)')}{archiveSize(data.exports?.zip,lang)}</a><a className="barre-section-csv" href={root+'registry.json.gz'} download><Download size={16} aria-hidden="true"/>{L('Registre complet (JSON gzip)','Full register (JSON gzip)')}{archiveSize(data.exports?.gzip,lang)}</a><a className="barre-section-csv" href={root+'country-coverage.json'} download>{L('Couverture documentaire (JSON)','Documentary coverage (JSON)')}</a></div><p className="note-source">{L('Le CSV individuel est disponible dans chaque dossier.','An individual CSV is available in each country dossier.')} {data.exports?.csv?.published&&<a href={root+'observations.csv'} download>{L('CSV non compressé','Uncompressed CSV')}{archiveSize(data.exports.csv,lang)}</a>} {data.exports?.json?.published&&<a href={root+'registry.json'} download>{L('JSON non compressé','Uncompressed JSON')}{archiveSize(data.exports.json,lang)}</a>}</p></PageExport>
 </>}</section>;
}
// Preserve freely structured documentary coverage: labels are not evidence of
// completeness and every nested note remains readable without opening cards.
function coverageLines(value,lang,trail=[]){
 if(value==null)return [];
 if(typeof value==='string'||typeof value==='number'||typeof value==='boolean')return [{label:trail.join(' · '),text:String(value)}];
 if(Array.isArray(value))return value.flatMap(v=>coverageLines(v,lang,trail));
 if(typeof value==='object'&&('fr' in value||'en' in value))return [{label:trail.join(' · '),text:pick(value,lang)},...Object.entries(value).filter(([k])=>k!=='fr'&&k!=='en').flatMap(([k,v])=>coverageLines(v,lang,[...trail,k]))];
 return Object.entries(value).flatMap(([k,v])=>coverageLines(v,lang,[...trail,k]));
}
// Render only literal HTTPS links from documentary notes, never markup.
function CoverageText({text}){
 const pieces=String(text??'').split(/(https:\/\/[^\s<>"']+)/g);
 return <>{pieces.map((part,i)=>{
  if(!part.startsWith('https://'))return part;
  const url=part.replace(/[.,;:!?]+$/,'').replace(/\)+$/,'');
  try{if(new URL(url).protocol==='https:')return <React.Fragment key={i}><a href={url} rel="noopener noreferrer">{url}</a>{part.slice(url.length)}</React.Fragment>;}catch{}
  return part;
 })}</>;
}
function NationalPagination({page,setPage,total,lang,bottom=false}){
 const L=faireL(lang);
 if(total<=NATIONAL_PAGE_SIZE)return null;
 return <nav className="national-pagination" aria-label={bottom?L('Pagination en bas des résultats','Pagination below results'):L('Pagination des observations','Observation pagination')}>
  <button type="button" disabled={page.current===0} onClick={()=>setPage(page.current-1)}>{L('Précédentes','Previous')}</button>
  <form className="national-page-jump" key={page.current+'-'+total} onSubmit={e=>{
    e.preventDefault();
    const next=e.currentTarget.elements.namedItem('page').valueAsNumber;
    if(Number.isInteger(next)&&next>=1&&next<=page.pages)setPage(next-1);
  }}>
   <span>{fmt(page.start+1,lang)}–{fmt(Math.min(page.start+NATIONAL_PAGE_SIZE,total),lang)} / {fmt(total,lang)}</span>
   <label>Page <input name="page" type="number" inputMode="numeric" required min="1" max={page.pages} step="1" defaultValue={page.current+1} onFocus={e=>e.target.select()}/> / {fmt(page.pages,lang)}</label>
   <button type="submit">{L('Aller','Go')}</button>
  </form>
  <button type="button" disabled={page.current+1>=page.pages} onClick={()=>setPage(page.current+1)}>{L('Suivantes','Next')}</button>
 </nav>;
}
export function NationalProfileSources({iso2,lang='fr',initialData}){
 const L=faireL(lang), {data,error}=useRecord(iso2+'.json',initialData);
 const [query,setQuery]=useState(()=>nationalSearchQuery(location.search)),[theme,setTheme]=useState('all'),[category,setCategory]=useState('all'),[report,setReport]=useState('all'),[referenceOnly,setReferenceOnly]=useState(false),[page,setPage]=useState(0);
 const [origin,setOrigin]=useState('all'),[quality,setQuality]=useState('all');
 const qualities={all:L('Toutes les entrées','All entries'),verified:L('Valeurs classées vérifiées','Values marked verified'),partial:L('Valeurs partiellement vérifiées','Partially checked values'),notice:L('Notices sans chiffre','Records without a value')};
 const [filtersOpen,setFiltersOpen]=useState(false);
 const [exportState,setExportState]=useState('ready');
 const [citation,setCitation]=useState(null);
 const resultsStart=useRef(null), pageJump=useRef(false);
 useEffect(()=>{
  setCitation(null);setExportState('ready');setQuery(nationalSearchQuery(location.search));setTheme('all');setCategory('all');setOrigin('all');setQuality('all');setReport('all');setReferenceOnly(false);setPage(0);setFiltersOpen(false);
 },[iso2]);
 function updateQuery(next){
  setQuery(next);setPage(0);
  const url=new URL(location.href);
  const q=next.trim().slice(0,160);
  if(q)url.searchParams.set('nq',q);else url.searchParams.delete('nq');
  if(/^#national-(?:observation-|profile-sources--)/.test(url.hash))url.hash='national-profile-sources';
  if(url.href!==location.href)history.replaceState(history.state,'',url);
 }
 useEffect(()=>{
  const restore=()=>{
   const c=nationalIndex[iso2];
   if(!c||![countrySlug(c.countryFr),countrySlug(c.countryEn)].includes(location.pathname.split('/').at(-1)))return;
   if(location.hash==='#national-profile-sources'||!location.hash){setQuery(nationalSearchQuery(location.search));setPage(0);}
  };
  window.addEventListener('popstate',restore);return()=>window.removeEventListener('popstate',restore);
 },[iso2]);
 const all=useMemo(()=>nationalObservations(data,{numericOnly:false}),[data]);
 const groups=useMemo(()=>groupNationalRows(all,lang),[all,lang]);
 const ordered=useMemo(()=>flattenNationalGroups(groups),[groups]);
 const references=useMemo(()=>new Set([...nationalMetricMeasures(data),nationalPrimary(data),nationalStockMeasure(data,'birth'),nationalStockMeasure(data,'citizenship')].filter(Boolean).map(r=>r.source.observationId)),[data]);
 const tokens=useMemo(()=>norm(query).trim().split(/\s+/).filter(Boolean),[query]);
 // Cache normalized, bilingual text per observation; filtering does not repeatedly
 // normalize entire reports for every keystroke. Do not index until search is used.
 const searchCache=useMemo(()=>new WeakMap(),[ordered]);
 const candidates=useMemo(()=>ordered.filter(r=>{
  const x=r.source;
  if(referenceOnly&&!references.has(x.observationId))return false;
  if(!tokens.length)return true;
  let searchable=searchCache.get(x);
  if(searchable===undefined){searchable=norm([x.indicator,x.definition,x.method,x.territorialScope,x.limitation,x.title,x.institution,x.referenceDate,x.publicationDate,x.pageTable,x.url,x.unit,x.value,x.observationId].map(v=>v&&typeof v==='object'?[v.fr,v.en].filter(Boolean).join(' '):v).join(' '));searchCache.set(x,searchable);}
  return tokens.every(q=>searchable.includes(q));
  }),[ordered,tokens,searchCache,referenceOnly,references]);
 const {rows,counts}=useMemo(()=>nationalFacets(candidates,{origin,quality,category,theme,report}),[candidates,origin,quality,category,theme,report]);
 const option=(key,id,label)=>{
  const count=counts[key].get(id)||0;
  return <option key={id} value={id} disabled={!count&&id!=='all'}>{label} ({fmt(count,lang)})</option>;
 };
 const visible=nationalPage(rows,page);
 function changePage(next){
  if(next===visible.current){resultsStart.current?.focus();return;}
  pageJump.current=true;setPage(next);
 }
 useEffect(()=>{if(pageJump.current){pageJump.current=false;resultsStart.current?.focus({preventScroll:true});resultsStart.current?.scrollIntoView({block:'start'});}},[visible.current]);
 const activeFilters=Boolean(origin!=='all'||quality!=='all'||query.trim()||theme!=='all'||category!=='all'||report!=='all'||referenceOnly);
 function resetSearch(){resultsStart.current?.focus({preventScroll:true});updateQuery('');setTheme('all');setCategory('all');setOrigin('all');setQuality('all');setReport('all');setReferenceOnly(false);setPage(0);}
 const reports=useMemo(()=>groupNationalRows(visible.rows,lang,false),[visible.rows,lang]);
 async function exportFiltered(){
  if(exportState==='busy'||!rows.length)return;
  setExportState('busy');
  try{
   const ids=rows.map(r=>r.source.observationId),{selectNationalCSV}=await import('./data/filteredNationalCSV.js');
   const exact=selectNationalCSV(await loadNationalCSV(iso2),ids);
   const url=URL.createObjectURL(new Blob([exact],{type:'text/csv;charset=utf-8;'})),a=document.createElement('a');
   a.href=url;a.download='AMH-'+iso2+'-selection.csv';markGeneratedDownload(a);
   document.body.append(a);
   try{a.click();recordDownload({format:'csv',scope:'selection'});}finally{a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);}
   setExportState('ready');
  }catch(err){console.error('Filtered CSV unavailable',err);setExportState('error');}
 }

 const numericRows=useMemo(()=>rows.reduce((n,r)=>n+Number(Number.isFinite(r.source.value)),0),[rows]);
 const filteredDocuments=useMemo(()=>new Set(rows.map(r=>nationalReportKey(r.source))).size,[rows]);
 useEffect(()=>{
  const handle=()=>{
   const prefix='#national-observation-',hash=window.location.hash;
   const filter=hash.match(/^#national-profile-sources--(category|theme|references)-([a-z_]+)$/);
   if(filter){setOrigin('all');setQuality('all');setFiltersOpen(true);setReferenceOnly(filter[1]==='references');setQuery('');setReport('all');setPage(0);setTheme(filter[1]==='theme'||filter[1]==='references'?filter[2]:'all');setCategory(filter[1]==='category'?filter[2]:'all');return;}
   if(!hash.startsWith(prefix))return;
   let id;try{id=decodeURIComponent(hash.slice(prefix.length));}catch{return;}
   const next=nationalAnchorPage(ordered,id);
   if(next===null)return;
   setFiltersOpen(false);setReferenceOnly(false);setQuery('');setTheme('all');setCategory('all');setOrigin('all');setQuality('all');setReport('all');setPage(next);
  };
  handle();window.addEventListener('hashchange',handle);
  return ()=>window.removeEventListener('hashchange',handle);
 },[ordered]);
 // The route-level anchor controller aligns the selected row after this
 // pagination change. Do not scroll a second time when its data arrives.
 const coverage=coverageLines(data?.deepening?.coverage,lang);
 return <section className="national-profile-sources national-documentary-register" id="national-profile-sources" aria-labelledby="national-profile-sources-title">
   <h3 id="national-profile-sources-title">{L('Observations et sources du pays','Country observations and sources')}</h3>
   {!data?<ErrorOrLoading error={error} lang={lang}/>:<>
     <p>{L('Les valeurs sont regroupées par rapport et tableau. Chaque ligne indique sa source, sa définition et son périmètre. Le producteur d’origine est distingué d’une coproduction ou d’une republication ; si l’origine n’a pas été établie, elle reste non qualifiée.','Values are grouped by report and table. Each row gives its source, definition and coverage. Original production is distinguished from joint production or republication; where origin could not be established, it is left unqualified.')}</p>
     {data.deepening&&<p className="note-source">{L('La couverture varie selon les publications disponibles et les tableaux exploités.','Coverage depends on available publications and the tables included in the register.')} <a href="#national-coverage-detail">{L('Consulter la couverture documentaire','See documentary coverage')}</a>.</p>}
     <div className="national-register-controls national-profile-filter">
       <label><span>{L('Rechercher dans ce dossier','Search this dossier')}</span><div className="national-search"><Search size={17} aria-hidden="true"/><input type="search" value={query} onChange={e=>updateQuery(e.target.value)} placeholder={L('Indicateur, année, rapport, tableau…','Indicator, year, report, table…')} aria-describedby="national-search-hint"/></div></label>
       <small id="national-search-hint" className="note-source">{L('Recherche en français et en anglais, y compris les références de tableaux.','Search in French and English, including table references.')}</small>
     </div>
     <div className="national-observation-mode" role="group" aria-label={L('Observations à afficher','Observations to display')}>
       <button type="button" aria-pressed={!referenceOnly} onClick={()=>{setReferenceOnly(false);setPage(0)}}>{L('Toutes les observations','All observations')} · {fmt(all.length,lang)}</button>
       <button type="button" aria-pressed={referenceOnly} onClick={()=>{setReferenceOnly(true);setPage(0)}}>{L('Indicateurs clés','Key indicators')} · {fmt(references.size,lang)}</button>
     </div>
     <details className="control-disclosure national-advanced" open={filtersOpen} onToggle={e=>setFiltersOpen(e.currentTarget.open)}>
       <summary><span>{L('Affiner par thème, origine ou vérification','Filter by theme, origin or verification')}</span><small>{[(origin!=='all'&&nationalOriginLabel({sourceOrigin:origin},lang)),(quality!=='all'&&qualities[quality]),(theme!=='all'&&themeNames[theme]?.[lang==='fr'?0:1]),(category!=='all'&&categoryLabel(category,lang)),(report!=='all'&&L('Document sélectionné','Selected report'))].filter(Boolean).join(' · ')||L('Aucun filtre supplémentaire','No additional filter')}</small></summary>
       <div className="control-disclosure-body">
       <div className="national-register-controls national-profile-filter">
       <label>{L('Thème','Theme')}<select value={theme} onChange={e=>{setTheme(e.target.value);setPage(0);}}>{option('theme','all',L('Tous les thèmes','All themes'))}{Object.entries(themeNames).map(([k,labels])=>option('theme',k,labels[lang==='fr'?0:1].split(' · ')[0]))}</select></label>
       <label>{L('Type de source','Source type')}<select value={category} onChange={e=>{setCategory(e.target.value);setPage(0);}}>{option('category','all',L('Toutes les sources','All sources'))}{categories.map(([k,fr,en])=>option('category',k,L(fr,en)))}</select></label>
       <label>{L('Origine des données','Data origin')}<select value={origin} onChange={e=>{setOrigin(e.target.value);setPage(0);}}>{option('origin','all',L('Toutes les origines','All origins'))}{['national','joint','national_republication','research','international','unknown'].map(k=>option('origin',k,nationalOriginLabel({sourceOrigin:k},lang)))}</select></label>
       <label>{L('Vérification','Verification')}<select value={quality} onChange={e=>{setQuality(e.target.value);setPage(0);}}>{Object.entries(qualities).map(([k,v])=>option('quality',k,v))}</select></label>
       <label>{L('Rapport','Report')}<select value={report} onChange={e=>{setReport(e.target.value);setPage(0);}}>{option('report','all',L('Tous les documents','All documents'))}{groups.map(g=>option('report',g.key,sourceName(g.source)))}</select></label>
       </div>
       </div>
     </details>
     <div className="national-results-line"><p ref={resultsStart} role="status" tabIndex={-1} className="note-source">{fmt(rows.length,lang)} / {fmt(all.length,lang)} {L('observations','observations')} · {fmt(filteredDocuments,lang)} {filteredDocuments===1?'document':'documents'} · {fmt(numericRows,lang)} {numericRows===1?L('valeur chiffrée','numerical value'):L('valeurs chiffrées','numerical values')}</p>{activeFilters&&<button className="national-show-all" type="button" onClick={resetSearch}>{L('Tout effacer','Clear all')}</button>}</div>
     {activeFilters&&rows.length>0&&<div className="national-filter-export print:hidden"><button type="button" className="barre-section-csv" onClick={exportFiltered} disabled={exportState==='busy'} aria-busy={exportState==='busy'}><Download size={14} aria-hidden="true"/>{exportState==='busy'?L('Préparation du CSV…','Preparing CSV…'):rows.length===1?L('Observation filtrée (CSV)','Filtered observation (CSV)'):L('Observations filtrées (CSV)','Filtered observations (CSV)')} · {fmt(rows.length,lang)}</button>{exportState==='error'&&<small role="alert">{L('Le CSV n’a pas pu être extrait. Les données originales restent disponibles.','The CSV could not be extracted. The original data remain available.')}</small>}</div>}
     <NationalPagination page={visible} setPage={changePage} total={rows.length} lang={lang}/>
     {!rows.length&&<p>{L('Aucun résultat. Retirez un filtre ou essayez un autre terme.','No results. Remove a filter or try another search term.')}</p>}
     {reports.map(({source,rows:reportRows,tables})=><section className="national-document" key={source.reportKey||source.url}>
       <header><h4><SourceLink source={source} lang={lang}/></h4><small>{L('Publication','Published')}: {source.publicationDate||missing(lang)} · {fmt(reportRows.length,lang)} {reportRows.length===1?L('observation','observation'):L('observations','observations')}</small></header>
       {[...tables.entries()].map(([table,tableRows])=><div className="national-document-table" key={table}>
        <h5>{table}</h5>
        <DataTableViewport lang={lang} className="national-table-scroll" label={table}>
        <table className="national-source-table national-observation-table" role="table" aria-label={table}>
         <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">{L('Indicateur / période','Indicator / period')}</th><th role="columnheader" scope="col">{L('Valeur','Value')}</th><th role="columnheader" scope="col">{L('Définition, périmètre et limites','Definition, coverage and limitations')}</th></tr></thead>
         <tbody role="rowgroup">{tableRows.map(({source:s,category:k,index})=><tr role="row" key={s.observationId||k+index} id={'national-observation-'+s.observationId}>
           <th role="rowheader" scope="row">{pick(s.indicator,lang)}<small><ReferenceDate value={s.referenceDate||missing(lang)}/> · {categoryLabel(k,lang)}</small><a href={s.url}>{L('Source exacte','Exact source')} <ExternalLink size={12} aria-hidden="true"/></a><PortalLink source={s} lang={lang}/> <button type="button" className="observation-cite print:hidden" aria-label={L("Citer : ","Cite: ")+pick(s.indicator,lang)+" · "+(s.referenceDate||s.observationId)} onClick={()=>setCitation(s)}>{L("Citer","Cite")}</button></th>
           <td role="cell"><strong>{formatValue(s,lang)}</strong></td>
           <td role="cell">{pick(s.definition,lang)} {pick(s.method,lang)} {pick(s.territorialScope,lang)}<small>{nationalOriginLabel(s,lang)} · {comparisonName(s.comparability,lang)}. {pick(s.limitation,lang)} · {referenceStatus(s.sourceStatus,lang)}</small></td>
         </tr>)}</tbody>
        </table></DataTableViewport>
       </div>)}
     </section>)}
     <NationalPagination bottom page={visible} setPage={changePage} total={rows.length} lang={lang}/>
     {citation&&<ObservationCitation key={citation.observationId} country={data} source={citation} lang={lang} onClose={()=>setCitation(null)}/>}
     {data.deepening&&<section id="national-coverage-detail" className="national-coverage-note national-coverage-visible"><h4>{L('Couverture documentaire et limites','Documentary coverage and limitations')} · {data.deepening.lastCheckedAt}</h4>
       
       {coverage.length>0&&<dl className="national-coverage-lines">{coverage.map((v,i)=><div key={i}><dt>{v.label}</dt><dd><CoverageText text={v.text}/></dd></div>)}</dl>}
     </section>}
     {categories.filter(([key])=>data[key]?.note).map(([key,fr,en])=><p key={key} className="note-source"><strong>{L(fr,en)}: </strong>{pick(data[key].note,lang)}</p>)}
     <div className="national-reference-row"><span>{L("Migrants internationaux estimés","Estimated international migrants")} · <ReferenceDate value={data.unDesa2024.referenceDate}/></span><strong>{fmt(data.unDesa2024.value,lang)} <small>{L('personnes','people')}</small></strong><a href={data.unDesa2024.url}>UN DESA · {codeLabel(data.unDesa2024.sourceType,lang)}</a></div>
     <p className="national-comparison-note">{pick(data.comparison?.reason,lang)}</p>
   </>}
   <p><a href={(lang==='en'?'/en/data/sources':'/fr/donnees/sources')+'#national-sources'}>{L('Registre des sources nationales','National source register')}</a> · <CountryCSVLink iso={iso2} lang={lang}>{L('Toutes les observations de ce pays (CSV)','All this country’s observations (CSV)')}</CountryCSVLink> · <a href={root+'observations.zip'} download>{L('Toutes les observations nationales (ZIP)','All national observations (ZIP)')}</a> · <a href={root+iso2+'.json'} download>{L('Dossier de ce pays (JSON)','Country dossier (JSON)')}</a></p>
 </section>;
}

function NationalDivergences({lang}){
 const L=faireL(lang),{data}=useRecord('divergences.json');
 return <section id="national-divergences" className="national-divergences"><h3>{L('Lire les divergences','Reading divergences')}</h3><p>{L('Les différences renseignent sur la production des données ; elles ne prouvent pas une erreur. Vérifiez la définition, l’univers, la date de référence, la couverture et le traitement des réfugiés. Les cas suivants ne sont pas classés et aucun écart en pourcentage n’est calculé.','Differences inform us about data production; they do not prove error. Check definition, universe, reference date, coverage and treatment of refugees. These cases are not ranked and no percentage gaps are calculated.')}</p>{data?.map(c=><article key={c.iso2}><h4>{lang==='fr'?c.countryFr:c.countryEn}</h4><ul>{c.sources.map(s=><li key={s.observationId}><strong>{nationalValue(s,lang)}</strong> · {pick(s.indicator,lang)} · <ReferenceDate value={s.referenceDate}/> · {nationalMethodLabel(s,lang)} · <a href={s.url}>{s.institution} ({s.observationId})</a></li>)}<li><strong>{fmt(c.unDesa2024.value,lang)}</strong> · <a href={c.unDesa2024.url}>UN DESA</a> · <ReferenceDate value={c.unDesa2024.referenceDate}/> · {codeLabel(c.unDesa2024.sourceType,lang)}</li></ul><p className="note-source">{pick(c.interpretation,lang)}</p></article>)}</section>;
}

function nationalCompareParams(initialBasis){
 const q=new URLSearchParams(typeof window==='undefined'?'':location.search),metric=q.get('nmetric')||initialBasis;
 const basis=['birth','citizenship'].includes(metric)||Object.hasOwn(NATIONAL_METRIC_DEFINITIONS,metric)?metric:'citizenship';
 const a=Object.hasOwn(nationalIndex,q.get('na'))?q.get('na'):'ma';
 const b=Object.hasOwn(nationalIndex,q.get('nb'))?q.get('nb'):a==='rw'?'ma':'rw';
 return {basis,a,b};
}
export function NationalComparisonExplorer({lang='fr',initialData,initialBasis='citizenship',exportRows}){
 const L=faireL(lang),[params,setParams]=useState(()=>nationalCompareParams(initialBasis)),{basis,a,b}=params;
 const choose=patch=>{const next={...params,...patch},url=new URL(location.href);url.searchParams.set('nmetric',next.basis);url.searchParams.set('na',next.a);url.searchParams.set('nb',next.b);history.replaceState(history.state,'',url);setParams(next)};
 const setBasis=basis=>choose({basis}),setA=a=>choose({a}),setB=b=>choose({b});
 useEffect(()=>{const restore=()=>setParams(nationalCompareParams(initialBasis));window.addEventListener('popstate',restore);return()=>window.removeEventListener('popstate',restore)},[initialBasis]);
 const countries=useMemo(()=>(initialData&&!initialData.summaryVersion?initialData.records?.map(c=>({...c,stockMeasures:{birth:nationalStockMeasure(c,'birth'),citizenship:nationalStockMeasure(c,'citizenship')}})):null)||Object.values(nationalIndex).map(c=>({iso2:c.iso2,countryFr:c.countryFr,countryEn:c.countryEn,stockMeasures:{birth:c.birth,citizenship:c.citizenship},unDesa2024:{value:c.unDesa2024,sourceType:c.unDesaType,referenceDate:c.unDesaReferenceDate}})),[initialData]);
 const selected=[countries.find(c=>c.iso2===a),countries.find(c=>c.iso2===b)].filter(Boolean);
 const metricMode=basis!=='birth'&&basis!=='citizenship';
 const initialRecords=initialData?.records&&!initialData.summaryVersion?initialData.records:null;
 const initialMetricIndex=useMemo(()=>initialRecords?nationalMetricIndex(initialRecords):null,[initialRecords]);
 const {data:metricIndex}=useRecord(metricMode?'metric-index.json':null,metricMode?initialMetricIndex:null);
 const {data:stockSummary}=useRecord(metricMode?'': 'summary.json',metricMode?null:nationalRegistrySummary(initialData));
 const aData=useNationalProfile(metricMode?a:null,metricMode?initialRecords?.find(c=>c.iso2===a):null);
 const bData=useNationalProfile(metricMode?b:null,metricMode?initialRecords?.find(c=>c.iso2===b):null);
 const available=metricMode?metricIndex?.counts[basis]:countries.filter(c=>c.stockMeasures[basis]).length;
 const options=[{key:'citizenship',label:L('Nationalité étrangère','Foreign citizenship'),group:L('Mobilité','Mobility')},{key:'birth',label:L('Naissance à l’étranger / durée de vie','Foreign-born / lifetime migration'),group:L('Mobilité','Mobility')},...Object.entries(themeNames).flatMap(([theme,names])=>Object.keys(NATIONAL_METRIC_DEFINITIONS).filter(k=>NATIONAL_METRIC_DEFINITIONS[k].themes[0]===theme).sort((x,y)=>metricName(x,lang).localeCompare(metricName(y,lang),lang)).map(k=>({key:k,label:metricName(k,lang),group:names[lang==='fr'?0:1]})))];
 const values=selected.map((c,i)=>{const state=i===0?aData:bData,n=metricMode?nationalMetricMeasure(state.data,basis):c.stockMeasures[basis];const detail=stockSummary?.records?.find(r=>r.iso2===c.iso2)?.stockDetails?.[basis];const intl=metricMode?nationalInternationalReference(c.iso2,basis,c.unDesa2024.sourceType):null;const path='/'+lang+'/atlas/'+countrySlug(lang==='fr'?c.countryFr:c.countryEn);return {c,state,n,detail:detail?.observationId===n?.source.observationId?detail:null,intl,path,name:lang==='fr'?c.countryFr:c.countryEn};});
 const share='/'+lang+'/'+L('donnees','data')+'?'+new URLSearchParams({nmetric:basis,na:a,nb:b}).toString()+'#national-comparison';
 const [exportStatus,setExportStatus]=useState('ready');
 const exportPair=async()=>{
  if(exportStatus==='busy'||!exportRows||values.length!==2)return;
  setExportStatus('busy');
  try{
   // Load exact records only in response to the export request. The compact
   // display index omits some report metadata; never export it as complete.
   const records=await Promise.all(values.map(async v=>{
    const r=v.state.data||await loadNationalRecord(v.c.iso2);
    if(r?.iso2!==v.c.iso2)throw Error('Comparison country dossier unavailable');
    return r;
   }));
   exportRows('AMH-national-comparison-'+basis+'-'+a+'-'+b+'.csv',nationalComparisonRows(records,basis,lang,new URL(share,location.origin).href));
   setExportStatus('ready');
  }catch{setExportStatus('error');}
 };
 return <section className="national-compare" id="national-comparison" aria-labelledby="national-compare-title">
  <h2 id="national-compare-title">{L('Comparer les mesures nationales','Compare national measures')}</h2>
  <p>{L('Choisissez d’abord une mesure, puis deux pays pour confronter leurs données nationales. Les fiches placent les dates, définitions et sources à côté de chaque valeur : elles permettent de vérifier si la comparaison est pertinente avant d’interpréter les écarts.','Choose a measure first, then two countries to compare their national data. The cards place dates, definitions and sources beside each value, so you can check whether the comparison is meaningful before interpreting the difference.')} <a href="#comparateur">{L('Comparer deux indicateurs →','Compare two indicators →')}</a></p>
  <>
   <div className="national-compare-controls">
    <MenuSheet lang={lang} kind="browse-national-metric" title={L('Choisir une mesure','Choose a measure')} label={L('Mesure : ','Measure: ')+(options.find(o=>o.key===basis)?.label||basis)} current={basis} items={options} onChoose={setBasis}/>
    {[[a,setA,L('Premier pays','First country')],[b,setB,L('Second pays','Second country')]].map(([v,set,label])=><label key={label}>{label}<select value={v} onChange={e=>set(e.target.value)}>{[...countries].sort((x,y)=>(lang==='fr'?x.countryFr:x.countryEn).localeCompare(lang==='fr'?y.countryFr:y.countryEn,lang)).map(c=><option key={c.iso2} value={c.iso2}>{lang==='fr'?c.countryFr:c.countryEn}</option>)}</select></label>)}
   </div>
   <p className="note-source">{available==null?L('Chargement de la couverture…','Loading coverage…'):available+' / '+countries.length+' '+L('pays avec une valeur nationale documentée pour cette définition.','countries with a documented national value under this definition.')}</p>
   <div className="national-pair-headlines">{values.map(({c,state,n,path,name},i)=><article key={c.iso2+i}>
     <h3><a href={path}>{name}</a></h3>
     <strong>{n?nationalValue({...n.source,unit:''},lang):metricMode&&state.error?L('Source indisponible','Source unavailable'):metricMode&&!state.data?L('Chargement…','Loading…'):L('Non localisée','Not located')}</strong>
     {n&&<><span>{nationalValue(n.source,lang).slice(nationalValue({...n.source,unit:''},lang).length).trim()}</span><small>{pick(n.source.indicator,lang)} · <span className={/^(?:\d{4})(?:-\d{2}(?:-\d{2})?)?$/.test(n.source.referenceDate||'')?'observation-date observation-date--iso':'observation-date'}>{n.source.referenceDate}</span></small><small>{nationalMethodLabel(n.source,lang)}</small><small><a href={n.source.url}>{n.source.institution}</a></small><a href={path+observationHref(n.source)}>{L('Observation exacte','Exact observation')}</a></>}
   </article>)}</div>
   <p className="note-source national-pair-caution" role="status">{metricMode&&values.some(v=>v.state.error)?L('Chargement impossible pour une observation.','Unable to load an observation.'):metricMode&&values.some(v=>!v.state.data)?L('Chargement des observations…','Loading observations…'):a===b?L('Sélectionnez deux pays différents pour établir une comparaison.','Select two different countries to compare.'):nationalComparisonAdvice(values[0]?.n?.source,values[1]?.n?.source,lang)}</p>
   <PermanentLink lang={lang} path={share} label={L('Lien de cette comparaison','Link to this comparison')}/>
   {exportRows&&<PageExport><button type="button" className="barre-section-csv" aria-busy={exportStatus==='busy'} disabled={exportStatus==='busy'||values.length!==2} onClick={exportPair}><Download size={14} aria-hidden="true"/>{exportStatus==='busy'?L('Préparation du CSV…','Preparing CSV…'):L('Deux pays · mesure nationale choisie (CSV)','Two countries · selected national measure (CSV)')}</button>{exportStatus==='error'&&<span role="alert">{L('Dossiers indisponibles : comparaison non exportée. Réessayez.','Dossiers unavailable: comparison not exported. Try again.')}</span>}</PageExport>}

   <section className="national-pair-details"><h3>{L('Définitions, périmètres et références complémentaires','Definitions, coverage and supplementary references')}</h3>
     <div className="national-comparison-grid">{values.map(({c,n,detail,intl,name},i)=><article key={c.iso2+i}><h4>{name}</h4>{n?<><p className="note-source">{nationalOriginLabel(n.source,lang)}</p><SourceLink source={detail?{...n.source,...detail}:n.source} lang={lang}/><p>{pick(detail?detail.definition:n.source.definition,lang)} {pick(n.source.territorialScope,lang)} {pick(n.source.limitation,lang)}</p></>:<p>{L('Valeur non documentée pour cette définition.','No documented value for this definition.')}</p>}
     {(!metricMode||values.some(v=>v.intl))&&<div className="national-pair-reference"><h5>{L('Référence complémentaire','Supplementary reference')}</h5>{metricMode?intl?<div className="national-comparison-figure national-comparison-figure--international"><span><ReferenceDate value={intl.date}/></span><strong>{nationalValue({value:intl.value,unit:intl.unit},lang)}</strong><p>{pick(intl.definition,lang)}</p><a href={intl.source.url}>{intl.source.label}</a>{basis.startsWith('foreign_')&&<p>{L('Source de stock','Stock source')}: {codeLabel(c.unDesa2024.sourceType,lang)}</p>}</div>:<p>{L('Aucune référence complémentaire identifiée.','No supplementary reference identified.')}</p>:<><div className="national-comparison-figure national-comparison-figure--international"><span><a href={IMS_SOURCE.url}>UN DESA</a> · <ReferenceDate value={c.unDesa2024.referenceDate}/></span><strong>{fmt(c.unDesa2024.value,lang)} <small>{L('personnes','people')}</small></strong><p>{codeLabel(c.unDesa2024.sourceType,lang)} · {comparisonName(n?.source.comparability||'uncertain',lang)}</p></div>{nationalComparisonGap(basis,n?.source,c.unDesa2024)!==null&&<p><strong>{L('Écart brut national – ONU','Raw national – UN difference')}: {new Intl.NumberFormat(lang,{signDisplay:'always'}).format(nationalComparisonGap(basis,n?.source,c.unDesa2024))} {L('personnes','people')}</strong></p>}</>}
     </div>}
     </article>)}</div>
     {(!metricMode||values.some(v=>v.intl))&&<p className="note-source">{metricMode?L('Aucun écart ni classement calculé.','No difference or ranking is calculated.'):L('Un écart n’indique pas une erreur de mesure.','A difference does not indicate a measurement error.')}</p>}
   </section>
   <p className="note-source">{L('Les mesures de dates, unités et périmètres différents ne forment pas une série statistique harmonisée. Les cartes nationales et ce comparateur permettent de repérer les divergences à approfondir, non de les sommer.','Measures with different dates, units and coverage do not form a harmonised time series. National maps and this comparator locate divergences for further research, not for aggregation.')}</p>
  </>
  <NationalDivergences lang={lang}/>
 </section>;
}

