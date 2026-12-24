import React,{useEffect,useState} from 'react';
import {ExternalLink} from 'lucide-react';
import {nationalIndex} from './data/nationalIndex.js';
import {nationalMethodLabel,nationalDocumentPortal} from './data/nationalSummary.js';
import {nationalPrimary,nationalStockMeasure,nationalValue,nationalGap,nationalObservations,nationalSummaryMeasures,nationalOriginLabel,readBi} from './data/nationalIndicators.js';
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
 if(sourceStore.has(file)){const d=sourceStore.get(file);sourceStore.delete(file);sourceStore.set(file,d);return Promise.resolve(d);}
 if(!pendingRecords.has(file)){
  const task=fetch(root+file).then(r=>{if(!r.ok)throw Error('unavailable');return r.json()})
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
  <dl className="national-quick-list">{rows.map(({source,category,index})=><div key={source.observationId||category+'-'+index}><dt>{pick(source.indicator,lang)}<small>{source.referenceDate||missing(lang)} · {[nationalMethodLabel(source,lang),nationalOriginLabel(source,lang)].filter(Boolean).join(' · ')} · <SourceLink source={source} lang={lang}/></small></dt><dd>{nationalValue(source,lang)}</dd></div>)}</dl>
  <p className="note-source">{L('Ces mesures gardent leur origine, leur champ et leur date ; elles ne sont pas assimilables au stock international de référence.','These measures retain their origins, scope and date; they cannot be equated with the international reference stock.')}</p>
 </div>:null;
}
export function NationalProfileSummary({record,iso2,lang='fr',error=false,compact=false}){
 const L=faireL(lang),primary=nationalPrimary(record);
 if(!record){
  const entry=nationalIndex[iso2],p=entry?.primary;
  return <section className="national-primary"><h2>{L('Données nationales en priorité','National data first')}</h2>{entry&&<div className="national-dual"><div className="national-primary-number"><span className="surtitre">{L('Observation nationale','National observation')}</span><strong>{p?nationalValue(p.source,lang):L('Stock non localisé','Stock not located')}</strong>{p&&<><span>{pick(p.source.indicator,lang)}</span><small>{p.source.referenceDate} · {p.source.institution} · {[nationalMethodLabel(p.source,lang),nationalOriginLabel(p.source,lang)].filter(Boolean).join(' · ')}</small><SourceLink source={p.source} lang={lang}/></>}</div><div className="national-international-number"><span className="surtitre">UN DESA · 2024</span><strong>{fmt(entry.unDesa2024,lang)}</strong><small>{L('Estimation internationale','International estimate')}</small></div></div>}{entry&&!p&&<OtherNationalMeasures rows={entry.supplementary||[]} lang={lang}/>}<ErrorOrLoading error={error} lang={lang}/></section>;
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
    {primary?<><strong>{nationalValue(primary.source,lang)}</strong><span>{pick(primary.source.indicator,lang)}</span><small>{nationalKinds[primary.kind]?.[lang==='fr'?0:1]} · {primary.source.referenceDate||missing(lang)} · {[nationalMethodLabel(primary.source,lang),nationalOriginLabel(primary.source,lang)].filter(Boolean).join(' · ')}</small><SourceLink source={primary.source} lang={lang}/></>:<><strong>{L('Stock non localisé','Stock not located')}</strong><span>{L('Aucun stock national de synthèse retenu dans les sources examinées. Les autres mesures nationales restent présentées ci-dessous.','No national headline stock selected from sources reviewed. Other national measures remain available below.')}</span></>}
    {alternative.length>0&&<div className="national-alternatives">{alternative.map(({source,basis})=><div key={basis}><strong>{nationalValue(source,lang)}</strong><span>{pick(source.indicator,lang)}</span><small>{source.referenceDate} · {L('Autre définition statistique','Different statistical definition')} · {[nationalMethodLabel(source,lang),nationalOriginLabel(source,lang)].filter(Boolean).join(' · ')}</small><SourceLink source={source} lang={lang}/></div>)}</div>}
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

export {root,categories,pick,fmt,norm,countrySlug,relations,missing,statusName,codeLabel,referenceStatus,comparisonName,formatValue,useRecord,sourceName,SourceLink,PortalLink,ErrorOrLoading,categoryLabel};
