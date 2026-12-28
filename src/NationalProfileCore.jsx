import React from 'react';
import {ExternalLink} from 'lucide-react';
import {nationalIndex} from './data/nationalIndex.js';
import {nationalMetricMeasure} from './data/nationalMetrics.js';
import {nationalMethodLabel,nationalDocumentPortal} from './data/nationalSummary.js';
import {nationalPrimary,nationalStockMeasure,nationalValue,nationalOriginLabel} from './data/nationalIndicators.js';
import {faireL} from './i18n/tr.js';
import {useRecord} from './useNationalProfile.js';
export {useNationalProfile} from './useNationalProfile.js';
export {loadNationalRecord} from './data/nationalTransport.js';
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
const comparisonName=(s,lang)=>({direct:lang==='fr'?'Comparable si la définition et la date concordent':'Comparable when definition and date align',partial:lang==='fr'?'Rapprochement partiel':'Partial comparison',no:lang==='fr'?'Non comparable au stock UN DESA':'Not comparable with UN DESA stock',uncertain:lang==='fr'?'Comparabilité non établie':'Comparability not established'}[s]||missing(lang));
const formatValue=nationalValue;
function sourceName(s){return [s?.institution,s?.title].filter(Boolean).join(' · ');}
function PortalLink({source,lang='fr'}){
 const url=nationalDocumentPortal(source);if(!url)return null;
 return <> · <a href={url} rel="noopener noreferrer">{lang==='fr'?'Autre accès institutionnel':'Alternative institutional access'}</a></>;
}
function SourceLink({source,lang='fr'}){
 return <><a href={source.url} rel="noopener noreferrer">{sourceName(source)} <ExternalLink size={13} aria-hidden="true"/></a><PortalLink source={source} lang={lang}/></>;
}
function ErrorOrLoading({error,lang,retry}){
 const L=faireL(lang);return <div className="national-load-status"><p role="status" className="note-source">{error?L('Registre national indisponible pour le moment.','National register temporarily unavailable.'):L('Chargement des sources nationales…','Loading national sources…')}</p>{error&&retry&&<button type="button" className="registry-reset" onClick={retry}>{L('Réessayer le chargement','Retry loading')}</button>}</div>;
}

const categoryLabel=(key,lang)=>{const c=categories.find(x=>x[0]===key);return c?c[lang==='fr'?1:2]:key};
// A common statistical row: the source annotates the measure, not the section.
export const observationHref=source=>source?.observationId?'#national-observation-'+source.observationId:'#national-profile-sources';
// Short ISO dates remain one visual token. Longer documentary dates and
// annotations retain their original wording and normal line wrapping.
export function ReferenceDate({value}){
 const iso=/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(String(value??''));
 return iso?<span className="observation-date observation-date--iso">{value}</span>:<>{value}</>;
}

export function CompactSource({source,lang='fr'}){
 const L=faireL(lang);if(!source)return null;const fullMethod=nationalMethodLabel(source,lang),method=fullMethod===L('Données de recensement','Census data')?L('Recensement','Census'):fullMethod;
 return <small className="national-compact-source"><a href={source.url} rel="noopener noreferrer" title={[source.institution,source.title,source.pageTable].filter(Boolean).join(' · ')}>{source.institution==='Haut-Commissariat au Plan (HCP)'?'HCP':source.institution||L('Source','Source')} <ExternalLink size={12} aria-hidden="true"/></a><span title={fullMethod}>{method&&method+' · '}<ReferenceDate value={source.referenceDate||missing(lang)}/>{/\b(?:preliminary|provisional|préliminaire|provisoire|preliminar)\b/i.test(pick(source.title,lang))&&L(' · Résultats préliminaires',' · Preliminary results')}</span><PortalLink source={source} lang={lang}/>{source.observationId&&source.sourceOrigin!=='national'&&<span className="national-source-origin">{nationalOriginLabel(source,lang)}</span>}{source.observationId&&<a className="national-detail-link" href={observationHref(source)}>{L('Définition','Definition')}</a>}</small>;
}
function conciseIndicator(source,lang){
 const exact=pick(source.indicator,lang);
 // Keep the HCP denominator visible even before the definition is opened.
 if(source.observationId==='ma-census-56')return lang==='fr'?'Part des femmes parmi les résidents de nationalité étrangère':'Women as a share of foreign nationals living in Morocco';
 if(source.observationId==='ma-census-74')return lang==='fr'?'Résidents nés à l’étranger, toutes nationalités confondues':'Foreign-born residents of all nationalities';
 if(source.observationId==='ma-census-77')return lang==='fr'?'Part des personnes nées à l’étranger parmi les 36 464 939 résidents étudiés':'Foreign-born share of the 36,464,939 residents covered by the study';
 // Remove only the exact national-total boilerplate. The source's full label
 // remains in the title and the observation linked directly from the row.
 const all=exact.match(/^(?:RGPH : |Census: )(.+?) – (?:Ensemble, Ensemble|All, All) – Ensemble du territoire national$/i);
 return all?all[1]+(lang==='fr'?' (RGPH)':' (census)'):exact;
}
export function ProfileObservationRow({source,lang='fr',metric}){
 return <div className="fiche-releve-ligne profile-observation" data-national-metric={metric}><dt title={pick(source.indicator,lang)}>{conciseIndicator(source,lang)}<CompactSource source={source} lang={lang}/></dt><dd><span>{nationalValue({...source,unit:''},lang)}</span><small>{nationalValue(source,lang).slice(nationalValue({...source,unit:''},lang).length).trim()}</small></dd></div>;
}
export function NationalProfileSummary({record,iso2,lang='fr',populationFallback,children}){
 const L=faireL(lang),entry=nationalIndex[iso2],primary=record?nationalPrimary(record):entry?.primary;
 const population=nationalMetricMeasure(record,'population_total')||nationalMetricMeasure(record,'population_census_total');
 const stocks=['birth','citizenship'].map(basis=>record?nationalStockMeasure(record,basis):entry?.[basis]);
 const measures=[primary,...stocks].filter((r,i,a)=>r&&a.findIndex(x=>x?.source.observationId===r.source.observationId)===i);
 const intl=record?.unDesa2024||{value:entry?.unDesa2024,referenceDate:entry?.unDesaReferenceDate,sourceType:entry?.unDesaType,url:'https://www.un.org/development/desa/pd/content/international-migrant-stock'};
 return <>
 {(population||populationFallback)&&<ProfileObservationRow source={population?.source||populationFallback} lang={lang} metric={population?.key}/>}
 {measures.map(({source})=><ProfileObservationRow key={source.observationId} source={source} lang={lang}/>)}
 {!stocks.some(Boolean)&&<div className="fiche-releve-ligne"><dt>{L("Effectif selon le lieu de naissance ou la nationalité","Count by birthplace or citizenship")}</dt><dd><small>{L("Mesure non localisée dans les sources consultées","Measure not located in the sources reviewed")}</small></dd></div>}
 <div className="fiche-releve-ligne profile-observation"><dt>{L('Stock de migrants internationaux estimé','Estimated international migrant stock')}<small><a href={intl.url}>UN DESA</a> · <ReferenceDate value={intl.referenceDate}/> · {codeLabel(intl.sourceType,lang)}</small></dt><dd>{Number.isFinite(intl.value)?fmt(intl.value,lang):missing(lang)} <small>{L('personnes','people')}</small></dd></div>
 {children}

 </>;
}

export {root,categories,pick,fmt,norm,countrySlug,relations,missing,statusName,codeLabel,referenceStatus,comparisonName,formatValue,useRecord,sourceName,SourceLink,PortalLink,ErrorOrLoading,categoryLabel};
