import React,{useEffect,useMemo,useState} from 'react';
import {ExternalLink,Download,Search} from 'lucide-react';
import {PageExport} from './PageExports.jsx';
import {faireL} from './i18n/tr.js';

const root='/data/national-sources/';
const categories=[
 ['census','Recensements','Censuses'],
 ['migration_survey_report','Enquêtes et rapports','Surveys and reports'],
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
const formatValue=(s,lang)=>s?.value===null||s?.value===undefined?missing(lang):(relations[s.valueRelation]||'')+fmt(s.value,lang)+(pick(s.unit,lang)?' '+pick(s.unit,lang):'');
const sourceStore=new Map();
function useRecord(file,initialData){
  const [state,setState]=useState({file,data:sourceStore.get(file)||null,error:false});
  useEffect(()=>{
    if(initialData)return;
    if(sourceStore.has(file)){setState({file,data:sourceStore.get(file),error:false});return;}
    const ctl=new AbortController();setState({file,data:null,error:false});
    fetch(root+file,{signal:ctl.signal}).then(r=>{if(!r.ok)throw Error('unavailable');return r.json()})
      .then(data=>{sourceStore.set(file,data);setState({file,data,error:false});})
      .catch(e=>{if(e.name!=='AbortError')setState({file,data:null,error:true});});
    return ()=>ctl.abort();
  },[file,initialData]);
  if(initialData)return {file,data:initialData,error:false};
  return state.file===file?state:{file,data:sourceStore.get(file)||null,error:false};
}
function sourceName(s){return s?.institution+' · '+s?.title;}
function SourceLink({source}){
 return <a href={source.url} rel="noopener noreferrer">{sourceName(source)} <ExternalLink size={13} aria-hidden="true"/></a>;
}
// Choose a relevant quantitative measure for a summary, not necessarily a
// migrant stock: only the comparison label says whether it is comparable.
function summarySource(cat,key){
  if(!cat?.sources?.length)return null;
  if(key==='census'){
    const matched=cat.sources.find(s=>Number.isFinite(s.value)&&['direct','partial','uncertain'].includes(s.comparability));
    return matched||cat.sources.find(s=>s.comparability==='uncertain')||cat.sources[0];
  }
  return cat.sources.find(s=>Number.isFinite(s.value)&&!/échantillon|sample size|sample households/i.test(pick(s.indicator,'fr')+' '+pick(s.indicator,'en'))) || cat.sources.find(s=>Number.isFinite(s.value))||cat.sources[0];
}
function SummaryCell({cat,category,lang}){
 const L=faireL(lang),s=summarySource(cat,category);
 if(!s)return <td className="national-empty">{statusName(cat?.status,lang)}</td>;
 return <td className="national-source-cell">
   {Number.isFinite(s.value)?<strong>{formatValue(s,lang)}</strong>:<small>{missing(lang)}</small>}
   <span>{pick(s.indicator,lang)}</span>
   <small>{s.referenceDate||L('Date non documentée','Reference date not documented')}</small>
   <SourceLink source={s}/>
   <small>{comparisonName(s.comparability,lang)}</small>
   {s.sourceStatus!=='verified'&&<small>{referenceStatus(s.sourceStatus,lang)}</small>}
   {cat.sources.length>1&&<small>+ {cat.sources.length-1} {L('références/observations','references/observations')}</small>}
 </td>;
}
function ErrorOrLoading({error,lang}){
 const L=faireL(lang);return <p role="status" className="note-source">{error?L('Registre national indisponible pour le moment.','National register temporarily unavailable.'):L('Chargement des sources nationales…','Loading national sources…')}</p>;
}
export function NationalSourceRegistry({lang='fr',initialData}){
 const L=faireL(lang), {data,error}=useRecord('registry.json',initialData),[query,setQuery]=useState(''),[expanded,setExpanded]=useState(false);
 const matches=useMemo(()=>[...(data?.records||[])].sort((a,b)=>(lang==='en'?a.countryEn:a.countryFr).localeCompare(lang==='en'?b.countryEn:b.countryFr,lang))
 .filter(c=>norm(c.countryFr+' '+c.countryEn+' '+c.iso2).includes(norm(query.trim()))),[data,query,lang]);
 const rows=expanded||query.trim()?matches:matches.slice(0,12);
 return <section className="national-registry" id="national-sources" aria-labelledby="national-sources-title">
   <header><h2 id="national-sources-title">{L('Sources nationales sur les mobilités','National sources on mobility')}</h2>
   <p>{L('Les recensements, rapports d’enquête et registres administratifs africains documentent des univers différents. Les chiffres sont présentés à côté de la série UN DESA, sans les substituer aux estimations harmonisées. Un résultat non localisé dans les sources consultées ne signifie ni absence de données, ni valeur nulle.','African censuses, survey reports and administrative records document different populations and events. Figures sit alongside the UN DESA series, without replacing the harmonised estimates. A result not located in the sources consulted indicates neither absence of data nor a zero value.')}</p></header>
   {!data?<ErrorOrLoading error={error} lang={lang}/>:<>
     <div className="national-register-controls">
       <label><span>{L('Rechercher un pays','Find a country')}</span><div className="national-search"><Search size={17} aria-hidden="true"/><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={L('Nom ou code du pays','Country name or code')}/></div></label>
       <span role="status">{rows.length} / {matches.length} · {data.totals.countries} {L('pays examinés','countries reviewed')} · {fmt(data.totals.observations,lang)} {L('références et observations','references and observations')} · {L('consultation','review')} {String(data.checkedAt||'').slice(0,10)}</span>
     </div>
     <p className="national-scroll-hint note-source">{L('Faites défiler le tableau horizontalement pour lire les trois catégories. Vous pouvez aussi ouvrir une fiche pays.','Scroll the table horizontally to read all three categories. You can also open a country profile.')}</p>
     <div className="national-table-scroll" role="region" tabIndex={0} aria-label={L('Registre des sources nationales par pays','Register of national sources by country')}>
     <table className="national-source-table"><caption className="sr-only">{L('Observation nationale et référence internationale par pays','National observations and international reference by country')}</caption>
       <thead><tr><th scope="col">{L('Pays','Country')}</th><th scope="col">{L("Migrants internationaux estimés","Estimated international migrants")}<br/>UN DESA · 01/07/2024</th>{categories.map(([k,fr,en])=><th scope="col" key={k}>{L(fr,en)}</th>)}</tr></thead>
       <tbody>{rows.map(c=><tr key={c.iso2}><th scope="row"><a href={'/'+lang+'/atlas/'+countrySlug(lang==='en'?c.countryEn:c.countryFr)+'#national-profile-sources'}>{lang==='en'?c.countryEn:c.countryFr}</a><small>{c.iso2.toUpperCase()}</small></th>
         <td className="national-unda"><strong>{fmt(c.unDesa2024.value,lang)}</strong><small>{codeLabel(c.unDesa2024.sourceType,lang)}</small><span>{comparisonName(c.comparison?.status,lang)}</span></td>
         {categories.map(([k])=><SummaryCell key={k} cat={c[k]} category={k} lang={lang}/>)}</tr>)}</tbody>
     </table></div>
     {matches.length>12&&!query.trim()&&<button type="button" className="national-show-all" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{expanded?L('Revenir aux 12 premiers pays','Return to first 12 countries'):L('Afficher les 54 pays','Show all 54 countries')}</button>}
     {!rows.length&&<p role="status">{L('Aucun pays correspondant.','No matching country.')}</p>}
     <p className="note-source">{L('Les données détaillées, définitions, limites et liens figurent dans les fiches pays et le CSV. Le nombre d’observations et références inclut des documents sans valeur chiffrée et plusieurs mesures d’un même document. Les catégories indiquent une recherche documentaire, pas une évaluation exhaustive des systèmes nationaux. Les codes sources UN DESA sont détaillés dans chaque ligne.','Detailed observations, definitions, limitations and links are in the country profiles and CSV. The observations and references count includes documents without numerical values and multiple measures from one document. Categories document a source review, not an exhaustive evaluation of national systems. UN DESA source codes are explained in each row.')}</p>
     <PageExport><div className="national-download"><a className="barre-section-csv" href={root+'observations.csv'} download><Download size={16} aria-hidden="true"/>{L('Toutes les observations nationales (CSV)','All national observations (CSV)')}</a></div></PageExport>
   </>}
 </section>;
}
export function NationalProfileSources({iso2,lang='fr',initialData}){
 const L=faireL(lang), {data,error}=useRecord(iso2+'.json',initialData);
 return <section className="national-profile-sources" id="national-profile-sources" aria-labelledby="national-profile-sources-title">
   <h3 id="national-profile-sources-title">{L('Observations et sources statistiques nationales','National observations and statistical sources')}</h3>
   {!data?<ErrorOrLoading error={error} lang={lang}/>:<>
     <div className="national-reference-row"><span>{L('Référence internationale · UN DESA','International reference · UN DESA')} · {data.unDesa2024.referenceDate}</span><strong>{fmt(data.unDesa2024.value,lang)}</strong><a href={data.unDesa2024.url}>UN DESA · {codeLabel(data.unDesa2024.sourceType,lang)}</a></div>
     <p className="national-comparison-note"><strong>{comparisonName(data.comparison?.status,lang)}.</strong> {pick(data.comparison?.reason,lang)}</p>
     {categories.map(([key,fr,en])=><div className="national-category" key={key}>
       <h4>{L(fr,en)} <small>{statusName(data[key]?.status,lang)}</small></h4>
       {data[key]?.sources?.length?data[key].sources.map((s,i)=><div className="national-observation" key={s.url+i}>
         <div className="national-observation-head"><strong>{pick(s.indicator,lang)}</strong><bdi>{formatValue(s,lang)}</bdi></div>
         <small>{L('Référence','Reference')} : {s.referenceDate||missing(lang)} · {L('Publication','Published')} : {s.publicationDate||missing(lang)}{s.pageTable?' · '+s.pageTable:''}</small>
         <p>{pick(s.definition,lang)} {pick(s.method,lang)} {pick(s.territorialScope,lang)}</p>
         <p className="national-comparison-note">{comparisonName(s.comparability,lang)}. {pick(s.limitation,lang)}</p>
         <small>{referenceStatus(s.sourceStatus,lang)}</small>
         <SourceLink source={s}/>
       </div>):<p>{L('Aucun résultat vérifié dans les sources consultées.','No verified result in the sources consulted.')}</p>}
       {data[key]?.note&&<p className="note-source">{pick(data[key].note,lang)}</p>}
     </div>)}
   </>}
   <p><a href={(lang==='en'?'/en/data/sources':'/fr/donnees/sources')+'#national-sources'}>{L('Registre des sources nationales','National source register')}</a></p>
 </section>;
}
