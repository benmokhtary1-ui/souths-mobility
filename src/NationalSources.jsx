import React,{useEffect,useMemo,useState} from 'react';
import {ExternalLink,Download,Search} from 'lucide-react';
import {nationalIndex,nationalTotals} from './data/nationalIndex.js';
import {PageExport} from './PageExports.jsx';
import {nationalPrimary,nationalStockMeasure,nationalValue,nationalGap,nationalObservations,readBi} from './data/nationalIndicators.js';
import {faireL} from './i18n/tr.js';

const root='/data/national-sources/';
const categories=[
 ['census','Recensements','Censuses'],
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
export async function loadNationalRecord(iso){
 const file=iso+'.json';
 if(sourceStore.has(file))return sourceStore.get(file);
 if(!pendingRecords.has(file)){const task=fetch(root+file).then(r=>{if(!r.ok)throw Error('unavailable');return r.json()}).then(d=>{sourceStore.set(file,d);return d}).finally(()=>pendingRecords.delete(file));pendingRecords.set(file,task);}
 return pendingRecords.get(file);
}
function useRecord(file,initialData){
  const [state,setState]=useState({file,data:sourceStore.get(file)||null,error:false});
  useEffect(()=>{
    if(initialData||!file)return;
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
function SummaryCell({cat,category,lang,record}){
 const L=faireL(lang),p=nationalPrimary(record),s=p?.category===category?p.source:summarySource(cat,category);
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
export function useNationalProfile(iso2,initialData){return useRecord(iso2?iso2+'.json':null,initialData)}
const nationalKinds={
 birth:['Lieu de naissance','Country of birth'],citizenship:['Nationalité','Citizenship'],
 census:['Définition du recensement','Census definition'],share:['Part publiée, pas effectif','Published share, not count'],
 registered:['Registre administratif, champ propre','Administrative register, specific coverage'],
 restricted:['Champ ou définition spécifique','Specific scope or definition'],uncertain:['Définition à vérifier','Definition to verify']};
const categoryLabel=(key,lang)=>{const c=categories.find(x=>x[0]===key);return c?c[lang==='fr'?1:2]:key};
export function NationalProfileSummary({record,iso2,lang='fr',error=false,compact=false}){
 const L=faireL(lang),primary=nationalPrimary(record);
 if(!record){
  const entry=nationalIndex[iso2],p=entry?.primary;
  return <section className="national-primary"><h2>{L('Données nationales en priorité','National data first')}</h2>{entry&&<div className="national-dual"><div className="national-primary-number"><span className="surtitre">{L('Observation nationale','National observation')}</span><strong>{p?nationalValue(p.source,lang):L('Stock non localisé','Stock not located')}</strong>{p&&<><span>{pick(p.source.indicator,lang)}</span><small>{p.source.referenceDate} · {p.source.institution}</small><SourceLink source={p.source}/></>}</div><div className="national-international-number"><span className="surtitre">UN DESA · 2024</span><strong>{fmt(entry.unDesa2024,lang)}</strong><small>{L('Estimation internationale','International estimate')}</small></div></div>}<ErrorOrLoading error={error} lang={lang}/></section>;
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
    {primary?<><strong>{nationalValue(primary.source,lang)}</strong><span>{pick(primary.source.indicator,lang)}</span><small>{nationalKinds[primary.kind]?.[lang==='fr'?0:1]} · {primary.source.referenceDate||missing(lang)}</small><SourceLink source={primary.source}/></>:<><strong>{L('Stock non localisé','Stock not located')}</strong><span>{L('Aucun effectif natif publiable de stock national dans les sources examinées. Voir les autres observations ci-dessous.','No publishable national stock count found in sources reviewed. See other observations below.')}</span></>}
    {alternative.length>0&&<div className="national-alternatives">{alternative.map(({source,basis})=><div key={basis}><strong>{nationalValue(source,lang)}</strong><span>{pick(source.indicator,lang)}</span><small>{source.referenceDate} · {L('Autre définition statistique','Different statistical definition')}</small><SourceLink source={source}/></div>)}</div>}
   </div>
   <div className="national-international-number">
    <span className="surtitre">{L('Estimation internationale de référence','International reference estimate')}</span>
    <strong>{fmt(record.unDesa2024.value,lang)}</strong><span>{L('Migrants internationaux estimés','Estimated international migrants')}</span><small>UN DESA · {record.unDesa2024.referenceDate} · {codeLabel(record.unDesa2024.sourceType,lang)}</small><a href={record.unDesa2024.url}>UN DESA · International Migrant Stock</a>
   </div>
  </div>

  {gap!==null&&<p className="national-gap"><strong>{L('Écart brut national – ONU :','Raw national – UN difference:')} {new Intl.NumberFormat(lang,{signDisplay:'always'}).format(gap)} {L('personnes','people')}</strong> {L('Il compare des observations de dates et couvertures différentes, et ne mesure pas un taux d’erreur.','This compares observations with different dates and coverage; it is not an error rate.')}</p>}
  {!compact&&<p className="national-comparison-note">{pick(record.comparison?.reason,lang)}</p>}
  {mainExtras.length>0&&<dl className="national-quick-list">{mainExtras.map(({source,index})=><div key={index}><dt>{pick(source.indicator,lang)} <small>{source.referenceDate} · {source.institution}</small></dt><dd>{nationalValue(source,lang)}</dd></div>)}</dl>}
  {!compact&&<p className="note-source">{all.length} {L('observations nationales chiffrées, réparties dans les rubriques de cette fiche.','numerical national observations, organised into the sections of this profile.')} <a href="#national-profile-sources">{L('Voir toutes les références et définitions','View all references and definitions')}</a></p>}
 </section>;
}
const themeNames={
 mobility:['Mobilités · données nationales','Mobility · national data'],
 demography:['Population et composition · données nationales','Population and composition · national data'],
 economy:['Travail et économie · données nationales','Labour and economy · national data'],
 administration:['Séjour et administration · données nationales','Residence and administration · national data'],
 protection:['Protection · données nationales','Protection · national data']};
export function NationalThemeEvidence({record,lang='fr',theme}){
 const L=faireL(lang),rows=nationalObservations(record,{theme});
 if(!record||!rows.length)return null;
 // All published figures remain visible in the full sources register; the
 // section foregrounds up to twelve distinct relevant measures with a link
 // to the remaining rows, not an extra collapsed card.
 const year=s=>Math.max(0,...String(s.referenceDate||'').match(/(?:19|20)\d{2}/g)?.map(Number)||[]);
 const shown=[...rows].sort((a,b)=>(a.category===b.category?0:a.category==='census'?-1:b.category==='census'?1:0)||year(b.source)-year(a.source)).slice(0,12);
 return <section className="national-theme-evidence">
  <h3>{themeNames[theme]?.[lang==='fr'?0:1]}</h3>
  <dl className="national-quick-list">{shown.map(({source,category,index})=><div key={category+'-'+index}><dt>{pick(source.indicator,lang)}<small>{source.referenceDate||missing(lang)} · <a href={source.url}>{source.institution}</a> · {categoryLabel(category,lang)}</small></dt><dd>{nationalValue(source,lang)}</dd></div>)}</dl>
  {rows.length>shown.length&&<p><a href="#national-profile-sources">{L('Consulter les','View all')} {rows.length} {L('observations et leurs définitions','observations and definitions')}</a></p>}
 </section>;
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
     <p className="national-coverage-note"><strong>{data.records.filter(c=>nationalStockMeasure(c,'birth')||nationalStockMeasure(c,'citizenship')).length} / {data.totals.countries}</strong> {L('pays avec un effectif national identifié selon la naissance ou la nationalité, dans le champ propre de chaque source nationale ;','countries with a located national count by birthplace or citizenship, within each national source’s own scope;')} <strong>{data.records.filter(c=>nationalGap(c)!==null).length}</strong> {L('rapprochements numériques bruts avec la série internationale sur une base explicitement correspondante. Les autres observations conservent leur définition particulière.','raw numerical contrasts with the international series under an explicitly corresponding basis. Other observations retain their specific definitions.')}</p>
     <div className="national-register-controls">
       <label><span>{L('Rechercher un pays','Find a country')}</span><div className="national-search"><Search size={17} aria-hidden="true"/><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={L('Nom ou code du pays','Country name or code')}/></div></label>
       <span role="status">{rows.length} / {matches.length} · {data.totals.countries} {L('pays examinés','countries reviewed')} · {fmt(data.totals.observations,lang)} {L('références et observations','references and observations')} · {L('consultation','review')} {String(data.checkedAt||'').slice(0,10)}</span>
     </div>
     <p className="national-scroll-hint note-source">{L('Faites défiler le tableau horizontalement pour lire les trois catégories. Vous pouvez aussi ouvrir une fiche pays.','Scroll the table horizontally to read all three categories. You can also open a country profile.')}</p>
     <div className="national-table-scroll" role="region" tabIndex={0} aria-label={L('Registre des sources nationales par pays','Register of national sources by country')}>
     <table className="national-source-table"><caption className="sr-only">{L('Observation nationale et référence internationale par pays','National observations and international reference by country')}</caption>
       <thead><tr><th scope="col">{L('Pays','Country')}</th>{categories.map(([k,fr,en])=><th scope="col" key={k}>{L(fr,en)}</th>)}<th scope="col">{L("Référence internationale","International reference")}<br/>UN DESA · 01/07/2024</th></tr></thead>
       <tbody>{rows.map(c=><tr key={c.iso2}><th scope="row"><a href={'/'+lang+'/atlas/'+countrySlug(lang==='en'?c.countryEn:c.countryFr)+'#national-profile-sources'}>{lang==='en'?c.countryEn:c.countryFr}</a><small>{c.iso2.toUpperCase()}</small></th>
         {categories.map(([k])=><SummaryCell key={k} cat={c[k]} category={k} lang={lang} record={c}/>)}
         <td className="national-unda"><strong>{fmt(c.unDesa2024.value,lang)}</strong><small>{codeLabel(c.unDesa2024.sourceType,lang)}</small><span>{comparisonName(c.comparison?.status,lang)}</span></td></tr>)}</tbody>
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

     {categories.map(([key,fr,en])=><div className="national-category" key={key}>
       <h4>{L(fr,en)} <small>{statusName(data[key]?.status,lang)}</small></h4>
       {data[key]?.sources?.length?data[key].sources.map((s,i)=><div className="national-observation" id={'national-observation-'+s.observationId} key={s.observationId||s.url+i}>
         <div className="national-observation-head"><strong>{pick(s.indicator,lang)}</strong><bdi>{formatValue(s,lang)}</bdi></div>
         <small>{L('Référence','Reference')} : {s.referenceDate||missing(lang)} · {L('Publication','Published')} : {s.publicationDate||missing(lang)}{s.pageTable?' · '+s.pageTable:''}</small>
         <p>{pick(s.definition,lang)} {pick(s.method,lang)} {pick(s.territorialScope,lang)}</p>
         <p className="national-comparison-note">{comparisonName(s.comparability,lang)}. {pick(s.limitation,lang)}</p>
         <small>{referenceStatus(s.sourceStatus,lang)} · </small>
         <SourceLink source={s}/>
       </div>):<p>{L('Aucun résultat vérifié dans les sources consultées.','No verified result in the sources consulted.')}</p>}
       {data[key]?.note&&<p className="note-source">{pick(data[key].note,lang)}</p>}
     </div>)}
     <div className="national-reference-row"><span>{L("Estimation internationale · UN DESA","International estimate · UN DESA")} · {data.unDesa2024.referenceDate}</span><strong>{fmt(data.unDesa2024.value,lang)}</strong><a href={data.unDesa2024.url}>UN DESA · {codeLabel(data.unDesa2024.sourceType,lang)}</a></div>
     <p className="national-comparison-note">{pick(data.comparison?.reason,lang)}</p>
   </>}
   <p><a href={(lang==='en'?'/en/data/sources':'/fr/donnees/sources')+'#national-sources'}>{L('Registre des sources nationales','National source register')}</a></p>
 </section>;
}

export function NationalComparisonExplorer({lang='fr',initialData}){
 const L=faireL(lang),{data,error}=useRecord('registry.json',initialData),[basis,setBasis]=useState('citizenship'),[a,setA]=useState('ma'),[b,setB]=useState('rw');
 const countries=data?.records||[],selected=[countries.find(c=>c.iso2===a),countries.find(c=>c.iso2===b)].filter(Boolean);
 const available=countries.filter(c=>nationalStockMeasure(c,basis)).length;
 return <section className="national-compare" id="national-comparison" aria-labelledby="national-compare-title">
  <h2 id="national-compare-title">{L('Comparer les mesures nationales','Compare national measures')}</h2>
  <p>{L('Choisissez une définition et deux pays. Les chiffres proviennent des recensements ou de leurs rapports thématiques, avec leur date et leur champ. La série UN DESA reste en regard pour situer l’estimation harmonisée.','Choose a definition and two countries. Figures come from censuses or thematic reports, with their date and scope. UN DESA remains alongside them as the harmonised estimate.')}</p>
  {!data?<ErrorOrLoading error={error} lang={lang}/>:<>
   <div className="national-compare-controls">
    <label>{L('Définition statistique','Statistical definition')}<select value={basis} onChange={e=>setBasis(e.target.value)}><option value="citizenship">{L('Nationalité étrangère','Foreign citizenship')}</option><option value="birth">{L('Naissance à l’étranger / durée de vie','Foreign-born / lifetime migration')}</option></select></label>
    {[[a,setA,L('Premier pays','First country')],[b,setB,L('Second pays','Second country')]].map(([v,set,label])=><label key={label}>{label}<select value={v} onChange={e=>set(e.target.value)}>{countries.map(c=><option key={c.iso2} value={c.iso2}>{lang==='fr'?c.countryFr:c.countryEn}</option>)}</select></label>)}
   </div>
   <p className="note-source">{available} / {countries.length} {L('pays avec une valeur nationale documentée pour cette définition.','countries with a documented national value under this definition.')}</p>
   <div className="national-comparison-grid">{selected.map((c,i)=>{const n=nationalStockMeasure(c,basis);return <article key={c.iso2+i}>
    <h3><a href={'/'+lang+'/atlas/'+countrySlug(lang==='fr'?c.countryFr:c.countryEn)}>{lang==='fr'?c.countryFr:c.countryEn}</a></h3>
    <div className="national-comparison-figure"><span>{L('Source nationale','National source')}</span><strong>{n?nationalValue(n.source,lang):L('Non localisée','Not located')}</strong>{n&&<><p>{pick(n.source.indicator,lang)} · {n.source.referenceDate}</p><SourceLink source={n.source}/><p>{pick(n.source.territorialScope,lang)} {pick(n.source.limitation,lang)}</p></>}</div>
    <div className="national-comparison-figure national-comparison-figure--international"><span>UN DESA · {c.unDesa2024.referenceDate}</span><strong>{fmt(c.unDesa2024.value,lang)}</strong><p>{codeLabel(c.unDesa2024.sourceType,lang)} · {comparisonName(n?.source.comparability||'uncertain',lang)}</p></div>{n&&((basis==='birth'&&/^B(?: R)?$/.test(c.unDesa2024.sourceType))||(basis==='citizenship'&&/^C(?: R)?$/.test(c.unDesa2024.sourceType)))&&n.source.comparability==='partial'&&n.source.valueRelation==='eq'&&/^2024(?:\b|[-–])/.test(n.source.referenceDate||'')&&<p><strong>{L('Écart brut national – ONU','Raw national – UN difference')}: {new Intl.NumberFormat(lang,{signDisplay:'always'}).format(n.source.value-c.unDesa2024.value)} {L('personnes','people')}</strong></p>}
    <p className="note-source">{L('Ne pas interpréter la différence comme une erreur de mesure : vérifier la définition, la date et le champ.','Do not interpret the difference as measurement error: check definition, reference date and coverage.')}</p>
   </article>})}</div>
   <p className="note-source">{L('Les chiffres de deux recensements de dates et périmètres différents ne forment pas une série statistique harmonisée. Les cartes nationales et ce comparateur permettent de repérer les divergences à approfondir, non de les sommer.','Figures from censuses at different dates and with different scopes do not form a harmonised time series. National maps and this comparator locate divergences for further research, not for aggregation.')}</p>
  </>}
 </section>;
}

// A thematic entry into the same register. No new data or invented
// cross-country totals: only labelled source observations and exact years.
export function NationalThematicSnapshot({lang='fr',theme,initialData}){
 const L=faireL(lang),{data,error}=useRecord('registry.json',initialData),[selected,setSelected]=useState('');
 if(!data)return <ErrorOrLoading error={error} lang={lang}/>;
 const criterion=theme==='climate'?s=>/catastroph|disaster|climat|climate|sécheresse|drought|inondation|flood/i.test(readBi(s.indicator,'fr')+' '+readBi(s.indicator,'en')):null;
 const keys=theme==='climate'?['protection','mobility']:theme==='labour'?['economy']:theme==='governance'?['administration']:theme==='corridors'?['mobility']:['protection'];
 const available=data.records.map(c=>({c,rows:nationalObservations(c).filter(r=>keys.includes(r.theme)&&(!criterion||criterion(r.source)))})).filter(x=>x.rows.length);
 const target=available.find(x=>x.c.iso2===selected)||available[0];
 return <section className="national-thematic-snapshot">
  <h2>{L('Éclairages issus des sources nationales','Evidence from national sources')}</h2>
  <p>{L('Les chiffres nationaux ci-dessous conservent leur définition et leur période. Ils documentent des situations particulières, pas un total continental.','The national figures below retain their definition and period. They document particular situations, not a continental total.')}</p>
  {target?<><label>{L('Pays documenté','Country with observations')}<select value={target.c.iso2} onChange={e=>setSelected(e.target.value)}>{available.map(({c})=><option key={c.iso2} value={c.iso2}>{lang==='fr'?c.countryFr:c.countryEn}</option>)}</select></label>
   <dl className="national-quick-list">{target.rows.map(({source,category,index})=><div key={category+'-'+index}><dt>{pick(source.indicator,lang)}<small>{source.referenceDate} · <a href={source.url}>{source.institution}</a> · {pick(source.limitation,lang)}</small></dt><dd>{nationalValue(source,lang)}</dd></div>)}</dl>
   <p><a href={'/'+lang+'/atlas/'+countrySlug(lang==='fr'?target.c.countryFr:target.c.countryEn)}>{L('Ouvrir la fiche du pays','Open country profile')}</a></p></>:<p className="note-source">{L('Aucun chiffre national thématique directement identifié dans les sources examinées ; les séries internationales restent visibles ensuite.','No national thematic figure directly located in sources reviewed; international series remain available below.')}</p>}
 </section>;
}
