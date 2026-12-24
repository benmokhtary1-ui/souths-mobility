import React,{useEffect,useState} from 'react';
import {ExternalLink} from 'lucide-react';
import {nationalIndex} from './data/nationalIndex.js';
import {nationalMetricMeasure} from './data/nationalMetrics.js';
import {nationalMethodLabel,nationalDocumentPortal} from './data/nationalSummary.js';
import {nationalPrimary,nationalStockMeasure,nationalValue} from './data/nationalIndicators.js';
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
const codeLabel=(s,lang)=>String(s||'').split(/\s+/).map(x=>({B:lang==='fr'?'pays de naissance':'country of birth',C:lang==='fr'?'citoyenneté':'citizenship',I:lang==='fr'?'valeur imputée (estimée)':'imputed (estimated) value',R:lang==='fr'?'ajustement lié à la protection':'protection-related adjustment'}[x]||x)).join(' · ');
const referenceStatus=(s,lang)=>({verified:lang==='fr'?'Référence documentée':'Documented reference',partial:lang==='fr'?'Vérification partielle':'Partial verification',notLocated:lang==='fr'?'Non localisée':'Not located',inaccessible:lang==='fr'?'Document inaccessible':'Document inaccessible'}[s]||missing(lang));
const comparisonName=(s,lang)=>({direct:lang==='fr'?'Comparable à définition et date alignées':'Comparable at aligned definition and date',partial:lang==='fr'?'Rapprochement partiel':'Partial comparison',no:lang==='fr'?'Non comparable au stock UN DESA':'Not comparable with UN DESA stock',uncertain:lang==='fr'?'Comparabilité non établie':'Comparability not established'}[s]||missing(lang));
const formatValue=nationalValue;
const sourceStore=new Map(),pendingRecords=new Map();
// Read an exact gzip copy where available. A proxy may have decoded the
// response already, so check the gzip signature before decompressing.
async function fetchNationalFile(file){
 if(import.meta.env.PROD&&/^[a-z]{2}\.json$/.test(file)&&typeof DecompressionStream==='function'){
  try{
   const response=await fetch(root+file+'.gz');
   if(!response.ok)throw Error('compressed dossier unavailable');
   const bytes=new Uint8Array(await response.arrayBuffer());
   const blob=new Blob([bytes]);
   const data=bytes[0]===0x1f&&bytes[1]===0x8b
    ? await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).json()
    : JSON.parse(await blob.text());
   // A misconfigured CDN or non-JSON fallback must not replace a country.
   if(data.iso2!==file.slice(0,2)||!data.census||!data.migration_survey_report||!data.administrative)throw Error('invalid compressed dossier');
   return data;
  }catch{ /* The raw public URL remains a lossless fallback. */ }
 }
 const response=await fetch(root+file);
 if(!response.ok)throw Error('unavailable');
 return response.json();
}
function loadNationalFile(file){
 if(sourceStore.has(file)){const d=sourceStore.get(file);sourceStore.delete(file);sourceStore.set(file,d);return Promise.resolve(d);}
 if(!pendingRecords.has(file)){
  const task=fetchNationalFile(file)
   .then(d=>{sourceStore.set(file,d);const countries=[...sourceStore.keys()].filter(k=>/^[a-z]{2}\.json$/.test(k));while(countries.length>3)sourceStore.delete(countries.shift());return d}).finally(()=>pendingRecords.delete(file));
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
function PortalLink({source,lang='fr'}){
 const url=nationalDocumentPortal(source);if(!url)return null;
 return <> · <a href={url} rel="noopener noreferrer">{lang==='fr'?'Portail de publication':'Publication portal'}</a></>;
}
function SourceLink({source,lang='fr'}){
 return <><a href={source.url} rel="noopener noreferrer">{sourceName(source)} <ExternalLink size={13} aria-hidden="true"/></a><PortalLink source={source} lang={lang}/></>;
}
function ErrorOrLoading({error,lang}){
 const L=faireL(lang);return <p role="status" className="note-source">{error?L('Registre national indisponible pour le moment.','National register temporarily unavailable.'):L('Chargement des sources nationales…','Loading national sources…')}</p>;
}
export function useNationalProfile(iso2,initialData){return useRecord(iso2?iso2+'.json':null,initialData)}
const categoryLabel=(key,lang)=>{const c=categories.find(x=>x[0]===key);return c?c[lang==='fr'?1:2]:key};
// A common statistical row: the source annotates the measure, not the section.
export const observationHref=source=>source?.observationId?'#national-observation-'+source.observationId:'#national-profile-sources';
export function CompactSource({source,lang='fr'}){
 const L=faireL(lang);if(!source)return null;const fullMethod=nationalMethodLabel(source,lang),method=fullMethod===L('Données de recensement','Census data')?L('Recensement','Census'):fullMethod;
 return <small className="national-compact-source"><a href={source.url} rel="noopener noreferrer" title={[source.institution,source.title,source.pageTable].filter(Boolean).join(' · ')}>{source.institution==='Haut-Commissariat au Plan (HCP)'?'HCP':source.institution||L('Source','Source')} <ExternalLink size={12} aria-hidden="true"/></a><span title={fullMethod}>{method&&method+' · '}{source.referenceDate||missing(lang)}{/\b(?:preliminary|provisional|préliminaire|provisoire|preliminar)\b/i.test(pick(source.title,lang))&&L(' · Résultats préliminaires',' · Preliminary results')}</span>{source.observationId&&<a className="national-detail-link" href={observationHref(source)}>{L('Définition','Definition')}</a>}</small>;
}
function conciseIndicator(source,lang){
 const exact=pick(source.indicator,lang);
 // Remove only the exact national-total boilerplate. The source's full label
 // remains in the title and the observation linked directly from the row.
 const all=exact.match(/^(?:RGPH : |Census: )(.+?) – (?:Ensemble, Ensemble|All, All) – Ensemble du territoire national$/i);
 return all?all[1]+(lang==='fr'?' (RGPH)':' (census)'):exact;
}
export function ProfileObservationRow({source,lang='fr',metric}){
 return <div className="fiche-releve-ligne profile-observation" data-national-metric={metric}><dt title={pick(source.indicator,lang)}>{conciseIndicator(source,lang)}<CompactSource source={source} lang={lang}/></dt><dd><span>{nationalValue({...source,unit:''},lang)}</span><small>{nationalValue(source,lang).slice(nationalValue({...source,unit:''},lang).length).trim()}</small></dd></div>;
}
export function NationalProfileSummary({record,iso2,lang='fr',error=false,populationFallback,children}){
 const L=faireL(lang),entry=nationalIndex[iso2],primary=record?nationalPrimary(record):entry?.primary;
 const population=nationalMetricMeasure(record,'population_total')||nationalMetricMeasure(record,'population_census_total');
 const stocks=['birth','citizenship'].map(basis=>record?nationalStockMeasure(record,basis):entry?.[basis]);
 const measures=[primary,...stocks].filter((r,i,a)=>r&&a.findIndex(x=>x?.source.observationId===r.source.observationId)===i);
 const intl=record?.unDesa2024||{value:entry?.unDesa2024,referenceDate:entry?.unDesaReferenceDate,sourceType:entry?.unDesaType,url:'https://www.un.org/development/desa/pd/content/international-migrant-stock'};
 return <>
 {(population||populationFallback)&&<ProfileObservationRow source={population?.source||populationFallback} lang={lang} metric={population?.key}/>}
 {measures.map(({source})=><ProfileObservationRow key={source.observationId} source={source} lang={lang}/>)}
 {!stocks.some(Boolean)&&<div className="fiche-releve-ligne"><dt>{L("Effectif selon la naissance ou la nationalité","Count by birthplace or citizenship")}</dt><dd><small>{L("Non localisé dans les sources consultées","Not located in the sources reviewed")}</small></dd></div>}
 <div className="fiche-releve-ligne profile-observation"><dt>{L('Migrants internationaux estimés','Estimated international migrants')}<small><a href={intl.url}>UN DESA</a> · {intl.referenceDate} · {codeLabel(intl.sourceType,lang)}</small></dt><dd>{Number.isFinite(intl.value)?fmt(intl.value,lang):missing(lang)} <small>{L('personnes','people')}</small></dd></div>
 {children}
 {error&&!record&&<div className="fiche-releve-ligne"><dt>{L('Dossier statistique','Statistical dossier')}</dt><dd>{L('Indisponible pour le moment','Temporarily unavailable')}</dd></div>}
 </>;
}

export {root,categories,pick,fmt,norm,countrySlug,relations,missing,statusName,codeLabel,referenceStatus,comparisonName,formatValue,useRecord,sourceName,SourceLink,PortalLink,ErrorOrLoading,categoryLabel};
