import React,{useEffect,useMemo,useState,useRef} from 'react';
import {ExternalLink,Download,Search} from 'lucide-react';
import {nationalIndex} from './data/nationalIndex.js';
import {nationalInternationalReference} from './data/nationalInternationalReferences.js';
import {NATIONAL_PAGE_SIZE,nationalReportKey,groupNationalRows,flattenNationalGroups,nationalPage,nationalAnchorPage} from './data/nationalPagination.js';
import {NATIONAL_METRIC_DEFINITIONS,nationalMetricMeasures,nationalMetricMeasure,nationalMetricIndex} from './data/nationalMetrics.js';
import {nationalRegistrySummary,nationalSnapshotRows,nationalMethodLabel} from './data/nationalSummary.js';
import {PageExport} from './PageExports.jsx';
import {nationalPrimary,nationalStockMeasure,nationalValue,nationalGap,nationalObservations,nationalSummaryMeasures,nationalOriginPriority,nationalOriginLabel,readBi} from './data/nationalIndicators.js';
import {faireL} from './i18n/tr.js';

const root='/data/national-sources/';
const categories=[
 ['census','Recensements et données dérivées','Censuses and derived data'],
 ['migration_survey_report','Enquêtes et rapports (dont recensements)','Surveys and reports (including census reports)'],
 ['administrative','Registres et bilans administratifs','Registers and administrative reports']
];
const pick=(value,lang)=>typeof value==='string'?value:value?.[lang]??value?.fr??value?.en??'';
const fmt=(value,lang)=>new Intl.NumberFormat(lang,{maximumFractionDigits:3}).format(value);
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const countrySlug=s=>norm(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const relations={eq:'',gt:'> ',gte:'≥ ',lt:'< ',lte:'≤ ',approx:'≈ '};
const missing=(lang)=>lang==='fr'?'Non renseigné':'Not reported';
const statusName=(s,lang)=>({verified:lang==='fr'?'Source vérifiée':'Source verified',partial:lang==='fr'?'Documentation partielle':'Partial documentation',notLocated:lang==='fr'?'Source non localisée':'Source not located',inaccessible:lang==='fr'?'Source inaccessible':'Source inaccessible'}[s]||missing(lang));
const codeLabel=(s,lang)=>String(s||'').split(/\s+/).map(x=>({B:lang==='fr'?'pays de naissance':'country of birth',C:lang==='fr'?'citoyenneté':'citizenship',I:lang==='fr'?'imputation':'imputation',R:lang==='fr'?'ajustement protection':'protection adjustment'}[x]||x)).join(' · ');
const referenceStatus=(s,lang)=>({verified:lang==='fr'?'Référence documentée':'Documented reference',partial:lang==='fr'?'Vérification partielle':'Partial verification',notLocated:lang==='fr'?'Non localisée':'Not located',inaccessible:lang==='fr'?'Document inaccessible':'Document inaccessible'}[s]||missing(lang));
const comparisonName=(s,lang)=>({direct:lang==='fr'?'Comparable à définition et date alignées':'Comparable at aligned definition and date',partial:lang==='fr'?'Rapprochement partiel':'Partial comparison',no:lang==='fr'?'Non comparable au stock UN DESA':'Not comparable with UN DESA stock',uncertain:lang==='fr'?'Comparabilité non établie':'Comparability not established'}[s]||missing(lang));
const formatValue=nationalValue;
const sourceStore=new Map(),pendingRecords=new Map();
function loadNationalFile(file){
 if(sourceStore.has(file))return Promise.resolve(sourceStore.get(file));
 if(!pendingRecords.has(file)){
  const task=fetch(root+file).then(r=>{if(!r.ok)throw Error('unavailable');return r.json()})
   .then(d=>{sourceStore.set(file,d);return d}).finally(()=>pendingRecords.delete(file));
  pendingRecords.set(file,task);
 }
 return pendingRecords.get(file);
}
export function loadNationalRecord(iso){
 if(!/^[a-z]{2}$/.test(iso))return Promise.reject(new Error('invalid country'));
 return loadNationalFile(iso+'.json');
}
function useRecord(file,initialData){
 const [state,setState]=useState({file,data:sourceStore.get(file)||null,error:false});
 useEffect(()=>{
  if(initialData||!file)return;
  let active=true;
  if(sourceStore.has(file)){setState({file,data:sourceStore.get(file),error:false});return;}
  setState({file,data:null,error:false});
  // Coalesce concurrent reads across the profile, export and thematic view.
  // Do not let a slower response overwrite a newer country selection.
  (/^([a-z]{2})\.json$/.test(file)?loadNationalRecord(file.slice(0,2)):loadNationalFile(file)).then(data=>{if(active)setState({file,data,error:false});})
   .catch(()=>{if(active)setState({file,data:null,error:true});});
  return ()=>{active=false;};
 },[file,initialData]);
 if(initialData)return {file,data:initialData,error:false};
 return state.file===file?state:{file,data:sourceStore.get(file)||null,error:false};
}
function sourceName(s){return [s?.institution,s?.title].filter(Boolean).join(' · ');}
function SourceLink({source}){
 return <a href={source.url} rel="noopener noreferrer">{sourceName(source)} <ExternalLink size={13} aria-hidden="true"/></a>;
}
const archiveSize=(entry,lang)=>entry?.bytes?' · '+new Intl.NumberFormat(lang,{maximumFractionDigits:1}).format(entry.bytes/1e6)+(lang==='fr'?' Mo':' MB'):'';
function SummaryCell({cat,lang}){
 const L=faireL(lang),s=cat?.source;
 if(!s)return <td className="national-empty">{statusName(cat?.status,lang)}</td>;
 return <td className="national-source-cell">
   {Number.isFinite(s.value)?<strong>{formatValue(s,lang)}</strong>:<small>{missing(lang)}</small>}
   <span>{pick(s.indicator,lang)}</span>
   <small>{s.referenceDate||L('Date non documentée','Reference date not documented')}</small>
   <SourceLink source={s}/>
   <small>{[nationalMethodLabel(s,lang),nationalOriginLabel(s,lang),comparisonName(s.comparability,lang)].filter(Boolean).join(' · ')}</small>
   {s.sourceStatus!=='verified'&&<small>{referenceStatus(s.sourceStatus,lang)}</small>}
   {cat.count>1&&<small>+ {cat.count-1} {L('références/observations','references/observations')}</small>}
 </td>;
}
function ErrorOrLoading({error,lang}){
 const L=faireL(lang);return <p role="status" className="note-source">{error?L('Registre national indisponible pour le moment.','National register temporarily unavailable.'):L('Chargement des sources nationales…','Loading national sources…')}</p>;
}
export function useNationalProfile(iso2,initialData){return useRecord(iso2?iso2+'.json':null,initialData)}
const nationalKinds={
 birth:['Lieu de naissance','Country of birth'],citizenship:['Nationalité','Citizenship'],
 census:['Définition du recensement','Census definition'],share:['Part publiée, pas effectif','Published share, not count'],
 registered:['Registre administratif, champ propre','Administrative register, specific coverage'],
 restricted:['Champ ou définition spécifique','Specific scope or definition'],uncertain:['Définition à vérifier','Definition to verify']};
const categoryLabel=(key,lang)=>{const c=categories.find(x=>x[0]===key);return c?c[lang==='fr'?1:2]:key};
function OtherNationalMeasures({rows,lang}){
 const L=faireL(lang);
 return rows?.length>0?<div className="national-supplementary">
  <h3>{L('Autres mesures documentées (hors stock de synthèse)','Other documented measures (not a headline stock)')}</h3>
  <dl className="national-quick-list">{rows.map(({source,category,index})=><div key={source.observationId||category+'-'+index}><dt>{pick(source.indicator,lang)}<small>{source.referenceDate||missing(lang)} · {[nationalMethodLabel(source,lang),nationalOriginLabel(source,lang)].filter(Boolean).join(' · ')} · <SourceLink source={source}/></small></dt><dd>{nationalValue(source,lang)}</dd></div>)}</dl>
  <p className="note-source">{L('Ces mesures gardent leur origine, leur champ et leur date ; elles ne sont pas assimilables au stock international de référence.','These measures retain their origins, scope and date; they cannot be equated with the international reference stock.')}</p>
 </div>:null;
}
export function NationalProfileSummary({record,iso2,lang='fr',error=false,compact=false}){
 const L=faireL(lang),primary=nationalPrimary(record);
 if(!record){
  const entry=nationalIndex[iso2],p=entry?.primary;
  return <section className="national-primary"><h2>{L('Données nationales en priorité','National data first')}</h2>{entry&&<div className="national-dual"><div className="national-primary-number"><span className="surtitre">{L('Observation nationale','National observation')}</span><strong>{p?nationalValue(p.source,lang):L('Stock non localisé','Stock not located')}</strong>{p&&<><span>{pick(p.source.indicator,lang)}</span><small>{p.source.referenceDate} · {p.source.institution} · {[nationalMethodLabel(p.source,lang),nationalOriginLabel(p.source,lang)].filter(Boolean).join(' · ')}</small><SourceLink source={p.source}/></>}</div><div className="national-international-number"><span className="surtitre">UN DESA · 2024</span><strong>{fmt(entry.unDesa2024,lang)}</strong><small>{L('Estimation internationale','International estimate')}</small></div></div>}{entry&&!p&&<OtherNationalMeasures rows={entry.supplementary||[]} lang={lang}/>}<ErrorOrLoading error={error} lang={lang}/></section>;
 }
 const gap=nationalGap(record);
 const all=nationalObservations(record);
 // Named national observations in the country header. A selected census count
 // never changes the denominator of a UN DESA share or its female count.
 const central=all.filter(r=>r.category==='census'&&r.source.referenceDate===primary?.source.referenceDate&&r.index!==primary?.index&&(/part des (résidents|immigrants|migrants|étrangers)|foreign.national share|immigrant share|international migrant share|femmes.*(étrang|migrant|nées)|women.*(foreign|migrant|born)|migrants internationaux durée.de.vie|résidents de nationalité étrangère|résidents nés à l’étranger/i.test(readBi(r.source.indicator,'fr')+' '+readBi(r.source.indicator,'en'))));
 const alternative=['birth','citizenship'].map(basis=>nationalStockMeasure(record,basis)).filter(r=>r&&(r.category!==primary?.category||r.index!==primary?.index));
 const mainExtras=central.filter((r,i,a)=>a.findIndex(x=>x.source.value===r.source.value&&readBi(x.source.indicator,'fr')===readBi(r.source.indicator,'fr'))===i).filter(r=>r.source.value!==primary?.source.value&&!alternative.some(x=>x.category===r.category&&x.index===r.index)).slice(0,compact?2:5);
 return <section className={'national-primary'+(compact?' national-primary--compact':'')} aria-label={L('Données nationales prioritaires','National data first')}>
  <h2>{L('Données nationales en priorité','National data first')}</h2>
  <div className="national-dual">
   <div className="national-primary-number">
    <span className="surtitre">{L('Observation nationale','National observation')}</span>
    {primary?<><strong>{nationalValue(primary.source,lang)}</strong><span>{pick(primary.source.indicator,lang)}</span><small>{nationalKinds[primary.kind]?.[lang==='fr'?0:1]} · {primary.source.referenceDate||missing(lang)} · {[nationalMethodLabel(primary.source,lang),nationalOriginLabel(primary.source,lang)].filter(Boolean).join(' · ')}</small><SourceLink source={primary.source}/></>:<><strong>{L('Stock non localisé','Stock not located')}</strong><span>{L('Aucun stock national de synthèse retenu dans les sources examinées. Les autres mesures nationales restent présentées ci-dessous.','No national headline stock selected from sources reviewed. Other national measures remain available below.')}</span></>}
    {alternative.length>0&&<div className="national-alternatives">{alternative.map(({source,basis})=><div key={basis}><strong>{nationalValue(source,lang)}</strong><span>{pick(source.indicator,lang)}</span><small>{source.referenceDate} · {L('Autre définition statistique','Different statistical definition')} · {[nationalMethodLabel(source,lang),nationalOriginLabel(source,lang)].filter(Boolean).join(' · ')}</small><SourceLink source={source}/></div>)}</div>}
   </div>
   <div className="national-international-number">
    <span className="surtitre">{L('Estimation internationale de référence','International reference estimate')}</span>
    <strong>{fmt(record.unDesa2024.value,lang)}</strong><span>{L('Migrants internationaux estimés','Estimated international migrants')}</span><small>UN DESA · {record.unDesa2024.referenceDate} · {codeLabel(record.unDesa2024.sourceType,lang)}</small><a href={record.unDesa2024.url}>UN DESA · International Migrant Stock</a>
   </div>
  </div>

  {!primary&&<OtherNationalMeasures rows={nationalSummaryMeasures(record)} lang={lang}/>}
  {gap!==null&&<p className="national-gap"><strong>{L('Écart brut national – ONU :','Raw national – UN difference:')} {new Intl.NumberFormat(lang,{signDisplay:'always'}).format(gap)} {L('personnes','people')}</strong> {L('Il compare des observations de dates et couvertures différentes, et ne mesure pas un taux d’erreur.','This compares observations with different dates and coverage; it is not an error rate.')}</p>}
  {!compact&&<p className="national-comparison-note">{pick(record.comparison?.reason,lang)}</p>}
  {mainExtras.length>0&&<dl className="national-quick-list">{mainExtras.map(({source,index})=><div key={index}><dt>{pick(source.indicator,lang)} <small>{source.referenceDate} · {source.institution}</small></dt><dd>{nationalValue(source,lang)}</dd></div>)}</dl>}
  {!compact&&<p className="note-source">{all.length} {L('observations chiffrées du dossier national, réparties dans les rubriques de cette fiche. Leur origine de production est précisée.','numerical observations in the national dossier, organised by profile section. Their production origin is shown.')} <a href="#national-profile-sources">{L('Voir toutes les références et définitions','View all references and definitions')}</a></p>}
 </section>;
}
const themeNames={
 mobility:['Mobilités · données nationales','Mobility · national data'],
 demography:['Population et composition · données nationales','Population and composition · national data'],
 economy:['Travail et économie · données nationales','Labour and economy · national data'],
 administration:['Séjour et administration · données nationales','Residence and administration · national data'],
 protection:['Protection · données nationales','Protection · national data']};
function metricName(key,lang){return NATIONAL_METRIC_DEFINITIONS[key]?.[lang==='fr'?'fr':'en']||key;}
function NationalMetricReferenceRows({measures,lang}){
 const L=faireL(lang);
 if(!measures.length)return null;
 return <div className="national-metric-reference"><h4>{L('Mesures nationales de référence','National reference measures')}</h4>
  <dl className="national-quick-list">{measures.map(({key,source})=><div key={key} data-national-metric={key}><dt><strong>{metricName(key,lang)}</strong><small>{pick(source.indicator,lang)} · {source.referenceDate||missing(lang)} · {[nationalMethodLabel(source,lang),nationalOriginLabel(source,lang)].filter(Boolean).join(' · ')} · <SourceLink source={source}/></small><small>{pick(source.definition,lang)} {pick(source.territorialScope,lang)} {pick(source.limitation,lang)}</small></dt><dd>{nationalValue(source,lang)}</dd></div>)}</dl>
  <p className="note-source">{L('Chaque mesure conserve sa période et sa définition propres, sans harmonisation ni substitution.','Each measure retains its own period and definition, without harmonisation or substitution.')}</p>
 </div>;
}
export function NationalThemeEvidence({record,lang='fr',theme}){
 const L=faireL(lang),rows=nationalObservations(record,{theme});
 const references=nationalMetricMeasures(record,theme);
 if(!record||(!rows.length&&!references.length))return null;
 // Reference observations are explicit pointers, not a second data row.
 const referenceIds=new Set(references.map(x=>x.source.observationId));
 const remaining=rows.filter(r=>!referenceIds.has(r.source.observationId));
 const year=s=>Math.max(0,...String(s.referenceDate||'').match(/(?:19|20)\d{2}/g)?.map(Number)||[]);
 const shown=[...remaining].sort((a,b)=>nationalOriginPriority(a.source)-nationalOriginPriority(b.source)||(a.category===b.category?0:a.category==='census'?-1:b.category==='census'?1:0)||year(b.source)-year(a.source)).slice(0,12);
 return <section className="national-theme-evidence">
  <h3>{themeNames[theme]?.[lang==='fr'?0:1]}</h3>
  <NationalMetricReferenceRows measures={references} lang={lang}/>
  {shown.length>0&&<dl className="national-quick-list">{shown.map(({source,category,index})=><div key={category+'-'+index}><dt>{pick(source.indicator,lang)}<small>{source.referenceDate||missing(lang)} · <a href={source.url}>{source.institution}</a> · {categoryLabel(category,lang)} · {[nationalMethodLabel(source,lang),nationalOriginLabel(source,lang)].filter(Boolean).join(' · ')}</small></dt><dd>{nationalValue(source,lang)}</dd></div>)}</dl>}
  {remaining.length>shown.length&&<p><a href="#national-profile-sources">{L('Consulter les','View all')} {rows.length} {L('observations et leurs définitions','observations and definitions')}</a></p>}
 </section>;
}
export function NationalSourceRegistry({lang='fr',initialData}){
 const L=faireL(lang),summary=useMemo(()=>nationalRegistrySummary(initialData),[initialData]);
 const {data,error}=useRecord('summary.json',summary),[query,setQuery]=useState(''),[expanded,setExpanded]=useState(false);
 const matches=useMemo(()=>[...(data?.records||[])].sort((a,b)=>(lang==='en'?a.countryEn:a.countryFr).localeCompare(lang==='en'?b.countryEn:b.countryFr,lang))
 .filter(c=>norm(c.countryFr+' '+c.countryEn+' '+c.iso2).includes(norm(query.trim()))),[data,query,lang]);
 const rows=expanded||query.trim()?matches:matches.slice(0,12);
 return <section className="national-registry" id="national-sources" aria-labelledby="national-sources-title">
   <header><h2 id="national-sources-title">{L('Sources nationales sur les mobilités','National sources on mobility')}</h2>
   <p>{L('Les recensements, rapports d’enquête et registres administratifs africains documentent des univers différents. Les chiffres sont présentés à côté de la série UN DESA, sans les substituer aux estimations harmonisées. Un résultat non localisé dans les sources consultées ne signifie ni absence de données, ni valeur nulle.','African censuses, survey reports and administrative records document different populations and events. Figures sit alongside the UN DESA series, without replacing the harmonised estimates. A result not located in the sources consulted indicates neither absence of data nor a zero value.')}</p></header>
   {!data?<ErrorOrLoading error={error} lang={lang}/>:<>
     <p className="national-coverage-note"><strong>{data.records.filter(c=>c.hasStock).length} / {data.totals.countries}</strong> {L('pays avec un effectif national identifié selon la naissance ou la nationalité, dans le champ propre de chaque source nationale ;','countries with a located national count by birthplace or citizenship, within each national source’s own scope;')} <strong>{data.records.filter(c=>c.gap!==null).length}</strong> {L('rapprochements numériques bruts avec la série internationale sur une base explicitement correspondante. Les autres observations conservent leur définition particulière.','raw numerical contrasts with the international series under an explicitly corresponding basis. Other observations retain their specific definitions.')}</p>
     <div className="national-register-controls">
       <label><span>{L('Rechercher un pays','Find a country')}</span><div className="national-search"><Search size={17} aria-hidden="true"/><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={L('Nom ou code du pays','Country name or code')}/></div></label>
       <span role="status">{rows.length} / {matches.length} · {data.totals.countries} {L('pays examinés','countries reviewed')} · {fmt(data.totals.observations,lang)} {L('références et observations','references and observations')} · {L('consultation','review')} {String(data.checkedAt||'').slice(0,10)}</span>
     </div>
     {data.lots?.length>0&&<p className="note-source">{L('Lots d’approfondissement depuis la base initiale : ','In-depth batches since the initial base: ')}{data.lots.map((lot,i)=><React.Fragment key={lot.lot}>{i>0?' · ':''}<strong>{lot.lot}</strong>: {fmt(lot.countries,lang)} {L('pays','countries')}, +{fmt(lot.addedObservations,lang)} {L('observations','observations')}</React.Fragment>)}</p>}
     <p className="national-scroll-hint note-source">{L('Faites défiler le tableau horizontalement pour lire les trois catégories. Vous pouvez aussi ouvrir une fiche pays.','Scroll the table horizontally to read all three categories. You can also open a country profile.')}</p>
     <div className="national-table-scroll" role="region" tabIndex={0} aria-label={L('Registre des sources nationales par pays','Register of national sources by country')}>
     <table className="national-source-table"><caption className="sr-only">{L('Observation nationale et référence internationale par pays','National observations and international reference by country')}</caption>
       <thead><tr><th scope="col">{L('Pays','Country')}</th>{categories.map(([k,fr,en])=><th scope="col" key={k}>{L(fr,en)}</th>)}<th scope="col">{L("Référence internationale","International reference")}<br/>UN DESA · 01/07/2024</th></tr></thead>
       <tbody>{rows.map(c=><tr key={c.iso2}><th scope="row"><a href={'/'+lang+'/atlas/'+countrySlug(lang==='en'?c.countryEn:c.countryFr)+'#national-profile-sources'}>{lang==='en'?c.countryEn:c.countryFr}</a><small>{c.iso2.toUpperCase()} · {c.observationCount} {L('observations','observations')}</small>{c.deepening&&<small>{c.deepening.lot} · {c.deepening.lastCheckedAt}</small>}</th>
         {categories.map(([k])=><SummaryCell key={k} cat={c.categories[k]} lang={lang}/>)}
         <td className="national-unda"><strong>{fmt(c.unDesa2024.value,lang)}</strong><small>{codeLabel(c.unDesa2024.sourceType,lang)}</small><span>{comparisonName(c.comparison?.status,lang)}</span></td></tr>)}</tbody>
     </table></div>
     {matches.length>12&&!query.trim()&&<button type="button" className="national-show-all" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{expanded?L('Revenir aux 12 premiers pays','Return to first 12 countries'):L('Afficher les 54 pays','Show all 54 countries')}</button>}
     {!rows.length&&<p role="status">{L('Aucun pays correspondant.','No matching country.')}</p>}
     <p><a href="#national-divergences">{L('Lire les divergences : quatre exemples documentés','Reading divergences: four documented examples')}</a></p>
     <p className="note-source">{L('Les données détaillées, définitions, limites et liens figurent dans les fiches pays et le CSV. Le nombre d’observations et références inclut des documents sans valeur chiffrée et plusieurs mesures d’un même document. Les catégories indiquent une recherche documentaire, pas une évaluation exhaustive des systèmes nationaux. Les codes sources UN DESA sont détaillés dans chaque ligne.','Detailed observations, definitions, limitations and links are in the country profiles and CSV. The observations and references count includes documents without numerical values and multiple measures from one document. Categories document a source review, not an exhaustive evaluation of national systems. UN DESA source codes are explained in each row.')}</p>
     <PageExport><div className="national-download"><a className="barre-section-csv" href={root+'observations.zip'} download><Download size={16} aria-hidden="true"/>{L('Toutes les observations (ZIP : CSV + couverture)','All observations (ZIP: CSV + coverage)')}{archiveSize(data.exports?.zip,lang)}</a><a className="barre-section-csv" href={root+'registry.json.gz'} download><Download size={16} aria-hidden="true"/>{L('Registre complet (JSON gzip)','Full register (JSON gzip)')}{archiveSize(data.exports?.gzip,lang)}</a><a className="barre-section-csv" href={root+'country-coverage.json'} download>{L('Couverture documentaire (JSON)','Documentary coverage (JSON)')}</a></div><p className="note-source">{L('Pour un fichier plus léger, téléchargez le CSV de chaque pays dans sa fiche.','For a smaller file, download an individual country CSV in its profile.')} {data.exports?.csv?.published&&<a href={root+'observations.csv'} download>{L('CSV non compressé','Uncompressed CSV')}{archiveSize(data.exports.csv,lang)}</a>} {data.exports?.json?.published&&<a href={root+'registry.json'} download>{L('JSON non compressé','Uncompressed JSON')}{archiveSize(data.exports.json,lang)}</a>}</p></PageExport>
   </>}
 </section>;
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
function NationalPagination({page,setPage,total,lang}){
 const L=faireL(lang);
 if(total<=NATIONAL_PAGE_SIZE)return null;
 return <nav className="national-pagination" aria-label={L('Pagination des observations','Observation pagination')}>
  <button type="button" disabled={page.current===0} onClick={()=>setPage(page.current-1)}>{L('Précédentes','Previous')}</button>
  <span>{page.start+1}–{Math.min(page.start+NATIONAL_PAGE_SIZE,total)} / {total} · {L('Page','Page')} {page.current+1}/{page.pages}</span>
  <button type="button" disabled={page.current+1>=page.pages} onClick={()=>setPage(page.current+1)}>{L('Suivantes','Next')}</button>
 </nav>;
}
export function NationalProfileSources({iso2,lang='fr',initialData}){
 const L=faireL(lang), {data,error}=useRecord(iso2+'.json',initialData);
 const [query,setQuery]=useState(''),[theme,setTheme]=useState('all'),[category,setCategory]=useState('all'),[report,setReport]=useState('all'),[page,setPage]=useState(0);
 const anchor=useRef(null);
 useEffect(()=>{setQuery('');setTheme('all');setCategory('all');setReport('all');setPage(0);},[iso2]);
 const all=useMemo(()=>nationalObservations(data,{numericOnly:false}),[data]);
 const groups=useMemo(()=>groupNationalRows(all,lang),[all,lang]);
 const ordered=useMemo(()=>flattenNationalGroups(groups),[groups]);
 const rows=useMemo(()=>ordered.filter(r=>{
  const x=r.source;
  const searchable=[x.indicator,x.definition,x.method,x.territorialScope,x.limitation,x.title,x.institution,x.referenceDate,x.publicationDate,x.pageTable,x.url,x.unit,x.value,x.observationId].map(v=>typeof v==='object'?pick(v,lang):v).join(' ');
  return (theme==='all'||r.themes.includes(theme))&&(category==='all'||r.category===category)&&(report==='all'||nationalReportKey(x)===report)&&norm(query).trim().split(/\s+/).every(q=>norm(searchable).includes(q));
 }),[ordered,category,theme,report,query,lang]);
 const visible=nationalPage(rows,page);
 const reports=useMemo(()=>groupNationalRows(visible.rows,lang,false),[visible.rows,lang]);
 const filteredDocuments=useMemo(()=>new Set(rows.map(r=>nationalReportKey(r.source))).size,[rows]);
 useEffect(()=>{
  const handle=()=>{
   const prefix='#national-observation-',hash=window.location.hash;
   if(!hash.startsWith(prefix))return;
   let id;try{id=decodeURIComponent(hash.slice(prefix.length));}catch{return;}
   const next=nationalAnchorPage(ordered,id);
   if(next===null)return;
   anchor.current=id;setQuery('');setTheme('all');setCategory('all');setReport('all');setPage(next);
  };
  handle();window.addEventListener('hashchange',handle);
  return ()=>window.removeEventListener('hashchange',handle);
 },[ordered]);
 useEffect(()=>{
  if(!anchor.current)return;
  const el=document.getElementById('national-observation-'+anchor.current);
  if(el){el.scrollIntoView({block:'start'});anchor.current=null;}
 },[visible.rows]);
 const coverage=coverageLines(data?.deepening?.coverage,lang);
 return <section className="national-profile-sources national-documentary-register" id="national-profile-sources" aria-labelledby="national-profile-sources-title">
   <h3 id="national-profile-sources-title">{L('Observations et sources statistiques nationales','National observations and statistical sources')}</h3>
   {!data?<ErrorOrLoading error={error} lang={lang}/>:<>
     <p>{L('Les valeurs sont regroupées par rapport et tableau. La provenance distingue production nationale, coproduction, republication, sources internationales et recherche ; une origine non qualifiée ne garantit pas une production nationale autonome.','Values are grouped by report and table. Provenance distinguishes national production, joint production, republication, international sources and research; unqualified origin does not establish autonomous national production.')}</p>
     {data.deepening&&<div className="national-coverage-note"><strong>{L('Recherche documentaire approfondie','In-depth documentary review')}</strong> · {data.deepening.lastCheckedAt} · {data.deepening.lot}
       <p>{L('Un lot examiné ne signifie pas que tous les tableaux nationaux ont été publiés ou extraits.','A reviewed batch does not mean every national table has been published or extracted.')}</p>
       {coverage.length>0&&<dl className="national-coverage-lines">{coverage.map((v,i)=><div key={i}><dt>{v.label}</dt><dd><CoverageText text={v.text}/></dd></div>)}</dl>}
     </div>}
     <div className="national-register-controls national-profile-filter">
       <label><span>{L('Rechercher dans ce dossier','Search this dossier')}</span><div className="national-search"><Search size={17} aria-hidden="true"/><input type="search" value={query} onChange={e=>{setQuery(e.target.value);setPage(0);}} placeholder={L('Indicateur, année, rapport, tableau…','Indicator, year, report, table…')}/></div></label>
       <label>{L('Thème','Theme')}<select value={theme} onChange={e=>{setTheme(e.target.value);setPage(0);}}><option value="all">{L('Tous les thèmes','All themes')}</option>{Object.entries(themeNames).map(([k,labels])=><option key={k} value={k}>{labels[lang==='fr'?0:1].split(' · ')[0]}</option>)}</select></label>
       <label>{L('Type de source','Source type')}<select value={category} onChange={e=>{setCategory(e.target.value);setPage(0);}}><option value="all">{L('Toutes les sources','All sources')}</option>{categories.map(([k,fr,en])=><option key={k} value={k}>{L(fr,en)}</option>)}</select></label>
       <label>{L('Rapport','Report')}<select value={report} onChange={e=>{setReport(e.target.value);setPage(0);}}><option value="all">{L('Tous les documents','All documents')}</option>{groups.map(g=><option key={g.key} value={g.key}>{sourceName(g.source)} ({g.rows.length})</option>)}</select></label>
     </div>
     <p role="status" className="note-source">{rows.length} / {all.length} {L('observations','observations')} · {filteredDocuments} {L('documents','documents')} · {rows.filter(r=>Number.isFinite(r.source.value)).length} {L('valeurs chiffrées','numerical values')}</p>
     <NationalPagination page={visible} setPage={setPage} total={rows.length} lang={lang}/>
     {!rows.length&&<p>{L('Aucune observation ne correspond aux filtres.','No observation matches these filters.')}</p>}
     {reports.map(({source,rows:reportRows,tables})=><section className="national-document" key={source.reportKey||source.url}>
       <header><h4><SourceLink source={source}/></h4><small>{L('Publication','Published')}: {source.publicationDate||missing(lang)} · {reportRows.length} {L('observations','observations')}</small></header>
       {[...tables.entries()].map(([table,tableRows])=><div className="national-document-table" key={table}>
        <h5>{table}</h5>
        <div className="national-table-scroll" role="region" tabIndex={0} aria-label={table}>
        <table className="national-source-table national-observation-table">
         <thead><tr><th scope="col">{L('Indicateur / période','Indicator / period')}</th><th scope="col">{L('Valeur','Value')}</th><th scope="col">{L('Définition, périmètre et limites','Definition, coverage and limitations')}</th></tr></thead>
         <tbody>{tableRows.map(({source:s,category:k,index})=><tr key={s.observationId||k+index} id={'national-observation-'+s.observationId}>
           <th scope="row">{pick(s.indicator,lang)}<small>{s.referenceDate||missing(lang)} · {categoryLabel(k,lang)}</small><a href={s.url}>{L('Source exacte','Exact source')} <ExternalLink size={12} aria-hidden="true"/></a></th>
           <td><strong>{formatValue(s,lang)}</strong></td>
           <td>{pick(s.definition,lang)} {pick(s.method,lang)} {pick(s.territorialScope,lang)}<small>{nationalOriginLabel(s,lang)} · {comparisonName(s.comparability,lang)}. {pick(s.limitation,lang)} · {referenceStatus(s.sourceStatus,lang)}</small></td>
         </tr>)}</tbody>
        </table></div>
       </div>)}
     </section>)}
     <NationalPagination page={visible} setPage={setPage} total={rows.length} lang={lang}/>
     {categories.filter(([key])=>data[key]?.note).map(([key,fr,en])=><p key={key} className="note-source"><strong>{L(fr,en)}: </strong>{pick(data[key].note,lang)}</p>)}
     <div className="national-reference-row"><span>{L("Estimation internationale · UN DESA","International estimate · UN DESA")} · {data.unDesa2024.referenceDate}</span><strong>{fmt(data.unDesa2024.value,lang)}</strong><a href={data.unDesa2024.url}>UN DESA · {codeLabel(data.unDesa2024.sourceType,lang)}</a></div>
     <p className="national-comparison-note">{pick(data.comparison?.reason,lang)}</p>
   </>}
   <p><a href={(lang==='en'?'/en/data/sources':'/fr/donnees/sources')+'#national-sources'}>{L('Registre des sources nationales','National source register')}</a> · <a href={root+iso2+'.csv'} download>{L('Toutes les observations de ce pays (CSV)','All this country’s observations (CSV)')}</a> · <a href={root+'observations.zip'} download>{L('Toutes les observations nationales (ZIP)','All national observations (ZIP)')}</a> · <a href={root+iso2+'.json'} download>{L('Dossier de ce pays (JSON)','Country dossier (JSON)')}</a></p>
 </section>;
}

function NationalDivergences({lang}){
 const L=faireL(lang),{data}=useRecord('divergences.json');
 return <section id="national-divergences" className="national-divergences"><h3>{L('Lire les divergences','Reading divergences')}</h3><p>{L('Les différences renseignent sur la production des données ; elles ne prouvent pas une erreur. Vérifiez la définition, l’univers, la date de référence, la couverture et le traitement des réfugiés. Les cas suivants ne sont pas classés et aucun écart en pourcentage n’est calculé.','Differences inform us about data production; they do not prove error. Check definition, universe, reference date, coverage and treatment of refugees. These cases are not ranked and no percentage gaps are calculated.')}</p>{data?.map(c=><article key={c.iso2}><h4>{lang==='fr'?c.countryFr:c.countryEn}</h4><ul>{c.sources.map(s=><li key={s.observationId}><strong>{nationalValue(s,lang)}</strong> · {pick(s.indicator,lang)} · {s.referenceDate} · {nationalMethodLabel(s,lang)} · <a href={s.url}>{s.institution} ({s.observationId})</a></li>)}<li><strong>{fmt(c.unDesa2024.value,lang)}</strong> · <a href={c.unDesa2024.url}>UN DESA</a> · {c.unDesa2024.referenceDate} · {codeLabel(c.unDesa2024.sourceType,lang)}</li></ul><p className="note-source">{pick(c.interpretation,lang)}</p></article>)}</section>;
}

export function NationalComparisonExplorer({lang='fr',initialData,initialBasis='citizenship'}){
 const L=faireL(lang),[basis,setBasis]=useState(['birth','citizenship'].includes(initialBasis)||Object.hasOwn(NATIONAL_METRIC_DEFINITIONS,initialBasis)?initialBasis:'citizenship'),[a,setA]=useState('ma'),[b,setB]=useState('rw');
 const countries=useMemo(()=>(initialData&&!initialData.summaryVersion?initialData.records?.map(c=>({...c,stockMeasures:{birth:nationalStockMeasure(c,'birth'),citizenship:nationalStockMeasure(c,'citizenship')}})):null)||Object.values(nationalIndex).map(c=>({iso2:c.iso2,countryFr:c.countryFr,countryEn:c.countryEn,stockMeasures:{birth:c.birth,citizenship:c.citizenship},unDesa2024:{value:c.unDesa2024,sourceType:c.unDesaType,referenceDate:c.unDesaReferenceDate}})),[initialData]);
 const selected=[countries.find(c=>c.iso2===a),countries.find(c=>c.iso2===b)].filter(Boolean);
 const metricMode=basis!=='birth'&&basis!=='citizenship';
 const initialRecords=initialData?.records&&!initialData.summaryVersion?initialData.records:null;
 const initialMetricIndex=useMemo(()=>initialRecords?nationalMetricIndex(initialRecords):null,[initialRecords]);
 const {data:metricIndex}=useRecord(metricMode?'metric-index.json':null,metricMode?initialMetricIndex:null);
 const aData=useNationalProfile(metricMode?a:null,metricMode?initialRecords?.find(c=>c.iso2===a):null);
 const bData=useNationalProfile(metricMode?b:null,metricMode?initialRecords?.find(c=>c.iso2===b):null);
 const available=metricMode?metricIndex?.counts[basis]:countries.filter(c=>c.stockMeasures[basis]).length;
 return <section className="national-compare" id="national-comparison" aria-labelledby="national-compare-title">
  <h2 id="national-compare-title">{L('Comparer les mesures nationales','Compare national measures')}</h2>
  <p>{L('Choisissez une définition et deux pays. Les chiffres proviennent des recensements ou de leurs rapports thématiques, avec leur date et leur champ. Une référence internationale distincte est affichée lorsqu’une série correspondante est identifiée.','Choose a definition and two countries. Figures come from censuses or thematic reports, with their date and scope. A separate international reference is shown when a corresponding series is identified.')}</p>
  <>
   <div className="national-compare-controls">
    <label>{L('Définition statistique','Statistical definition')}<select value={basis} onChange={e=>setBasis(e.target.value)}><option value="citizenship">{L('Nationalité étrangère','Foreign citizenship')}</option><option value="birth">{L('Naissance à l’étranger / durée de vie','Foreign-born / lifetime migration')}</option><optgroup label={L('Autres mesures documentées','Other documented measures')}>{Object.keys(NATIONAL_METRIC_DEFINITIONS).map(k=><option key={k} value={k}>{metricName(k,lang)}</option>)}</optgroup></select></label>
    {[[a,setA,L('Premier pays','First country')],[b,setB,L('Second pays','Second country')]].map(([v,set,label])=><label key={label}>{label}<select value={v} onChange={e=>set(e.target.value)}>{countries.map(c=><option key={c.iso2} value={c.iso2}>{lang==='fr'?c.countryFr:c.countryEn}</option>)}</select></label>)}
   </div>
   <p className="note-source">{available==null?L('Chargement de la couverture…','Loading coverage…'):available+' / '+countries.length+' '+L('pays avec une valeur nationale documentée pour cette définition.','countries with a documented national value under this definition.')}</p>
   <div className="national-comparison-grid">{selected.map((c,i)=>{const state=i===0?aData:bData,n=metricMode?nationalMetricMeasure(state.data,basis):c.stockMeasures[basis];const intl=metricMode?nationalInternationalReference(c.iso2,basis,c.unDesa2024.sourceType):null;return <article key={c.iso2+i}>
    <h3><a href={'/'+lang+'/atlas/'+countrySlug(lang==='fr'?c.countryFr:c.countryEn)}>{lang==='fr'?c.countryFr:c.countryEn}</a></h3>
    <div className="national-comparison-figure"><span>{L('Source nationale','National source')}</span><strong>{n?nationalValue(n.source,lang):metricMode&&!state.data&&!state.error?L('Chargement…','Loading…'):L('Non localisée','Not located')}</strong>{n&&<><p>{pick(n.source.indicator,lang)} · {n.source.referenceDate} · {[nationalMethodLabel(n.source,lang),nationalOriginLabel(n.source,lang)].filter(Boolean).join(' · ')}</p><SourceLink source={n.source}/><p>{metricMode&&pick(n.source.definition,lang)} {pick(n.source.territorialScope,lang)} {pick(n.source.limitation,lang)}</p></>}</div>
    {intl&&<div className="national-comparison-figure national-comparison-figure--international"><span>{L('Référence internationale distincte','Separate international reference')} · {intl.date}</span><strong>{nationalValue({value:intl.value,unit:intl.unit},lang)}</strong><p>{pick(intl.definition,lang)}</p><a href={intl.source.url}>{intl.source.label}</a>{basis.startsWith('foreign_')&&<p>{L('Source de stock','Stock source')}: {codeLabel(c.unDesa2024.sourceType,lang)}</p>}</div>}
    {!metricMode&&<><div className="national-comparison-figure national-comparison-figure--international"><span>UN DESA · {c.unDesa2024.referenceDate}</span><strong>{fmt(c.unDesa2024.value,lang)}</strong><p>{codeLabel(c.unDesa2024.sourceType,lang)} · {comparisonName(n?.source.comparability||'uncertain',lang)}</p></div>{n&&((basis==='birth'&&/^B(?: R)?$/.test(c.unDesa2024.sourceType))||(basis==='citizenship'&&/^C(?: R)?$/.test(c.unDesa2024.sourceType)))&&n.source.comparability==='partial'&&n.source.valueRelation==='eq'&&/^2024(?:\b|[-–])/.test(n.source.referenceDate||'')&&<p><strong>{L('Écart brut national – ONU','Raw national – UN difference')}: {new Intl.NumberFormat(lang,{signDisplay:'always'}).format(n.source.value-c.unDesa2024.value)} {L('personnes','people')}</strong></p>}</>}
    <p className="note-source">{metricMode?L('Vérifier les unités, périodes et périmètres : aucun écart ni classement n’est calculé.','Check units, periods and coverage: no difference or ranking is calculated.'):L('Ne pas interpréter la différence comme une erreur de mesure : vérifier la définition, la date et le champ.','Do not interpret the difference as measurement error: check definition, reference date and coverage.')}</p>
   </article>})}</div>
   <p className="note-source">{L('Les mesures de dates, unités et périmètres différents ne forment pas une série statistique harmonisée. Les cartes nationales et ce comparateur permettent de repérer les divergences à approfondir, non de les sommer.','Measures with different dates, units and coverage do not form a harmonised time series. National maps and this comparator locate divergences for further research, not for aggregation.')}</p>
  </>
  <NationalDivergences lang={lang}/>
 </section>;
}

// A thematic entry into the same register. No new data or invented
// cross-country totals: only labelled source observations and exact years.
export function NationalThematicSnapshot({lang='fr',theme,initialData}){
 const L=faireL(lang),[selected,setSelected]=useState(''),[detailPage,setDetailPage]=useState(0);
 const available=useMemo(()=>initialData?.records&&!initialData.summaryVersion
  ? initialData.records.filter(c=>nationalSnapshotRows(c,theme).length)
  : Object.values(nationalIndex).filter(c=>c.themes?.[theme]>0),[initialData,theme]);
 const target=available.find(c=>c.iso2===selected)||available[0];
 const initialRecord=!initialData?.summaryVersion?initialData?.records?.find(c=>c.iso2===target?.iso2):null;
 const {data:record,error}=useNationalProfile(target?.iso2,initialRecord);
 const rows=useMemo(()=>nationalSnapshotRows(record,theme).sort((a,b)=>nationalOriginPriority(a.source)-nationalOriginPriority(b.source)),[record,theme]);
 const rowIds=new Set(rows.map(r=>r.source.observationId));
 const references=nationalMetricMeasures(record).filter(r=>rowIds.has(r.source.observationId));
 const referenceIds=new Set(references.map(r=>r.source.observationId));
 const details=rows.filter(r=>!referenceIds.has(r.source.observationId));
 const detailVisible=nationalPage(details,detailPage);
 return <section className="national-thematic-snapshot">
  <h2>{L('Éclairages issus des sources nationales','Evidence from national sources')}</h2>
  <p>{L('Les chiffres nationaux ci-dessous conservent leur définition et leur période. Ils documentent des situations particulières, pas un total continental.','The national figures below retain their definition and period. They document particular situations, not a continental total.')}</p>
  {target?<><label>{L('Pays documenté','Country with observations')}<select value={target.iso2} onChange={e=>{setSelected(e.target.value);setDetailPage(0);}}>{available.map(c=><option key={c.iso2} value={c.iso2}>{lang==='fr'?c.countryFr:c.countryEn}</option>)}</select></label>
   {record?<><NationalMetricReferenceRows measures={references} lang={lang}/><NationalPagination page={detailVisible} setPage={setDetailPage} total={details.length} lang={lang}/><dl className="national-quick-list">{detailVisible.rows.map(({source,category,index})=><div key={category+'-'+index}><dt>{pick(source.indicator,lang)}<small>{source.referenceDate} · <a href={source.url}>{source.institution}</a> · {[nationalMethodLabel(source,lang),nationalOriginLabel(source,lang)].filter(Boolean).join(' · ')} · {pick(source.limitation,lang)}</small></dt><dd>{nationalValue(source,lang)}</dd></div>)}</dl><NationalPagination page={detailVisible} setPage={setDetailPage} total={details.length} lang={lang}/></>:<ErrorOrLoading error={error} lang={lang}/>}
   <p><a href={'/'+lang+'/atlas/'+countrySlug(lang==='fr'?target.countryFr:target.countryEn)}>{L('Ouvrir la fiche du pays','Open country profile')}</a></p></>:<p className="note-source">{L('Aucun chiffre national thématique directement identifié dans les sources examinées ; les séries internationales restent visibles ensuite.','No national thematic figure directly located in sources reviewed; international series remain available below.')}</p>}
 </section>;
}
