import {censusStandardRefs} from './statisticsGovernanceUpdate.js';
// One reference inventory for the claim screen, its CSV and its PDF.
// Keep original citation labels, explicit page URLs and unnamed references.
// Only link a named document/dataset that can be identified in the corpus.
import {evidenceGlobalSources,evidenceGlobalContext} from './globalContext.js';
import {IMS_SOURCE,PAIRED_LAYERS} from './pairedIndicators.js';
import {visaSource} from './visa2026.js';
import {claimPath} from './deepLinks.js';
const site='https://souths-mobility.vercel.app/';
const known=new Map([
 ['UN DESA - International Migrant Stock',IMS_SOURCE.url],
 ['UN DESA - International Migrant Stock, Key Facts and Figures (2024)',IMS_SOURCE.url],
 ['OIM — World Migration Report 2024','https://publications.iom.int/books/world-migration-report-2024'],
 ['OIM - World Migration Report 2024','https://publications.iom.int/books/world-migration-report-2024'],
 ['Union africaine - Cadre de politique migratoire (MPFA)','https://au.int/sites/default/files/documents/35956-doc-2018_mpfa_english_version.pdf'],
 ['OIM - Missing Migrants Project','https://missingmigrants.iom.int/'],
 ['UNODC - Global Study on Smuggling of Migrants','https://unodc.org/documents/data-and-analysis/glosom/GLOSOM_2018_web_small.pdf'],
 ['de Haas (2021), A theory of migration: the aspirations-capabilities framework','https://doi.org/10.1186/s40878-020-00210-4'],
 ['Carling (2002), sur l’« involuntary immobility »','https://doi.org/10.1080/13691830120103912'],
 ['Carling (2002), sur l\'« involuntary immobility »','https://doi.org/10.1080/13691830120103912'],
 ['Adamson & Tsourapas (2019), Migration Diplomacy in World Politics','https://doi.org/10.1093/isp/eky015'],
 ['HCR (2026). Global Trends 2025.','https://www.unhcr.org/media/global-trends-report-2025'],
 ['Banque mondiale - Groundswell : Acting on Internal Climate Migration (2021, actualisé)','https://openknowledge.worldbank.org/bitstreams/158b2f56-a4db-5a2d-93b9-0070068fa084/download'],
 ['IGAD — Protocole sur la transhumance pastorale transfrontalière (2020)','https://icpald.org/wp-content/uploads/2021/06/IGAD-PROTOCOL-ON-TRANSHUMANCE-Final-Endorsed-Version.pdf'],
 ['Union africaine — Cadre de politique pour le pastoralisme en Afrique (2010)','https://www.au.int/en/documents/20130415/policy-framework-pastoralism-africa'],
 ['Union africaine — Cadre de politique pour le pastoralisme (2010)','https://www.au.int/en/documents/20130415/policy-framework-pastoralism-africa'],
 ['Foresight (2011) — Migration and Global Environmental Change, Government Office for Science','https://www.gov.uk/government/collections/migration-and-global-environmental-change'],
 ['Black, R. et al. (2011) — The effect of environmental change on human migration, Global Environmental Change','https://doi.org/10.1016/j.gloenvcha.2011.10.001'],
 ['de Haas, H. (2021) — A theory of migration: the aspirations-capabilities framework','https://doi.org/10.1186/s40878-020-00210-4'],
 ['Union africaine — Stratégie d’harmonisation des statistiques en Afrique (SHaSA)','https://au.int/en/ea/statistics/shasa'],
 ['ONU - Projections démographiques','https://population.un.org/wpp/'],
 ['Nations Unies - Objectifs de développement durable','https://www.un.org/sustainabledevelopment/'],
 ['Union africaine - Rapports sur les traités','https://au.int/en/treaties'],
 ['El Qadim (2015), Le gouvernement asymétrique de la migration','https://bibliotheque.lefebvre-dalloz.fr/ouvrage/nouvelle-bibliotheque-theses/gouvernement-asymetrique-migrations-maroc-union-europeenne_9782247153909'],
 ['de Haas (2023), critique du vocabulaire alarmiste sur la migration','https://www.penguin.co.uk/books/455478/how-migration-really-works-by-haas-hein-de/9780241998762'],

]);
// Additional documented context for claims whose original bibliography was
// generic. A linked contextual reading is not represented as the original
// dataset, nor as proof of every conclusion in the claim.
const contextualReadings={
 '009':[['UA / AU · African Common Position on Migration and Development (2006)','https://au.int/sites/default/files/pages/32899-file-2._african_common_position_on_migration_and_development-banjul_gambia.pdf'],['UA / AU · Draft Common African Position on the Global Compact (2017)','https://au.int/sites/default/files/newsevents/workingdocuments/33023-wd-english_common_african_position_on_gcom.pdf'],['UA / AU · EX.CL/Dec.1324(XLVIII), §10(ii), revised common position (2026)','https://au.int/sites/default/files/decisions/46189-EX_CL_Decisions_E.pdf#page=39']],
 '016':[['Czaika & Hobolth (2016) · Do restrictive asylum and visa policies increase irregular migration into Europe?','https://doi.org/10.1177/1465116516633299'],['Czaika & de Haas (2017) · The Effect of Visas on Migration Processes','https://doi.org/10.1111/imre.12261']],
 '018':[['IFAD · Sending Money Home (2026)','https://www.ifad.org/documents/48415603/51629918/SendingMoneyHome-2026_e.pdf/1573723c-230f-5d4f-3942-2fe8953f6790#page=14']],
 '023':[['OUA / OAU · AHG/Res.16(I) · Border disputes among African states (1964)','https://archives.au.int/handle/123456789/1092'],['UA / AU · Policy Framework for Pastoralism in Africa (2010)','https://au.int/sites/default/files/documents/30259-doc-pastoral_policy_framework_-_low_res.pdf#page=21']],
 '053':[['Valletta Summit · Joint political declaration and action plan (2015)','https://www.consilium.europa.eu/en/press/press-releases/2015/11/12/valletta-final-docs/'],['European Commission · EU Emergency Trust Fund for Africa · Governance factsheet','https://home-affairs.ec.europa.eu/system/files/2020-09/2_factsheet_emergency_trust_fund_africa_en.pdf#page=2']],

 '007':[['UA / AU · Global African Diaspora Summit Declaration (2012)','https://au.int/sites/default/files/documents/30970-doc-global_diaspora_summit_declaration-e.pdf'],['World Bank · WDI · Remittances','https://data.worldbank.org/indicator/BX.TRF.PWKR.CD.DT']],
 '014':[['de Haas (2021) · Aspirations–capabilities framework','https://doi.org/10.1186/s40878-020-00210-4'],['IOM · WMR 2024 · ch. 4','https://publications.iom.int/books/world-migration-report-2024-chapter-4']],
 '017':[['de Haas (2010) · Migration and Development','https://doi.org/10.1111/j.1747-7379.2009.00804.x'],['IOM · WMR 2024 · ch. 4','https://publications.iom.int/books/world-migration-report-2024-chapter-4']],
 '024':[[censusStandardRefs[0].label,censusStandardRefs[0].url],['UNSD · Principles and Recommendations for Population and Housing Censuses, Rev. 3','https://unstats.un.org/unsd/demographic-social/Standards-and-Methods/files/Principles_and_Recommendations/Population-and-Housing-Censuses/Series_M67rev3-E.pdf']],
 '029':[['UN DESA · Drivers of Migration and Urbanization in Africa','https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/unpd_egm_201709_s3_paper-awunbila-final.pdf'],['HCP · RGPH 2024 · Migration interne','https://www.hcp.ma/Migration-interne-selon-les-resultats-du-recensement-general-de-la-population-et-de-l-habitat-de-2024-Octobre-2025_a4202.html']],
 '030':[['IOM · WMR 2024 · ch. 4','https://publications.iom.int/books/world-migration-report-2024-chapter-4'],['de Haas (2021) · Aspirations–capabilities framework','https://doi.org/10.1186/s40878-020-00210-4']],
 '032':[['UA / AU · MPFA 2018–2030','https://au.int/sites/default/files/documents/35956-doc-2018_mpfa_english_version.pdf']],
 '033':[['UN DESA · Drivers of Migration and Urbanization in Africa','https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/unpd_egm_201709_s3_paper-awunbila-final.pdf'],['Ghana Statistical Service · 2021 PHC Migration','https://census2021.statsghana.gov.gh/newspage.php?readmorenews=MjQ1NDQwMjA5NS4wMTQ1']],
 '034':[[censusStandardRefs[0].label,censusStandardRefs[0].url],['UNSD · Principles and Recommendations for Population and Housing Censuses, Rev. 3','https://unstats.un.org/unsd/demographic-social/Standards-and-Methods/files/Principles_and_Recommendations/Population-and-Housing-Censuses/Series_M67rev3-E.pdf']],
 '035':[['UA / AU · Free Movement Protocol (2018)','https://au.int/en/treaties/protocol-treaty-establishing-african-economic-community-relating-free-movement-persons'],['de Haas et al. (2019) · International Migration: Trends, Determinants, and Policy Effects','https://doi.org/10.1111/padr.12291']],
 '036':[['de Haas (2010) · Migration and Development','https://doi.org/10.1111/j.1747-7379.2009.00804.x']],
 '039':[['de Haas et al. (2019) · International Migration: Trends, Determinants, and Policy Effects','https://doi.org/10.1111/padr.12291']],
 '040':[['Smithsonian Institution · Human Origins Program','https://humanorigins.si.edu/evidence/human-fossils/species/homo-sapiens'],['G. Lydon (2009) · On Trans-Saharan Trails','https://doi.org/10.1017/CBO9780511575457']],
 '043':[['AUC & IOM · Africa Migration Report, 2nd Edition','https://publications.iom.int/system/files/pdf/pub2023-132-r-iom-au-africa-migration-report-second-edition_3.pdf']],
 '047':[['UA / AU · MPFA 2018–2030','https://au.int/sites/default/files/documents/35956-doc-2018_mpfa_english_version.pdf']],
 '048':[['World Bank · Groundswell Part II (2021)','https://openknowledge.worldbank.org/bitstreams/158b2f56-a4db-5a2d-93b9-0070068fa084/download']],
 '049':[['UA / AU · MPFA 2018–2030','https://au.int/sites/default/files/documents/35956-doc-2018_mpfa_english_version.pdf'],['UA / AU · Joint Labour Migration Programme · Statistics Report 4th ed.','https://www.au.int/sites/default/files/documents/4th_Edi_LMSRA_EN_WEB_20260626.pdf']],
 '052':[['Smithsonian Institution · Human Origins Program','https://humanorigins.si.edu/evidence/human-fossils/species/homo-sapiens'],['G. Lydon (2009) · On Trans-Saharan Trails','https://doi.org/10.1017/CBO9780511575457']],
 '060':[['Scheele (2012) · Smugglers and Saints of the Sahara','https://doi.org/10.1017/CBO9781139135412']],
};
export function claimContextReferences(fiche,lang='fr'){
 return (contextualReadings[fiche.id]||[]).map(([label,url])=>({label:(lang==='en'?'Context: ':'Contexte : ')+label,url}));
}
function identified(label){
 return known.get(label)||(
  label.includes('International Migrant Stock 2024')?IMS_SOURCE.url:
  label.includes('Global Report on Internal Displacement 2026, country data, end of 2025')?PAIRED_LAYERS.deplace.source[0].url:
  /\(2026\)\. Africa Visa Openness Report, annexe?x? 2\./i.test(label)?visaSource:
  label.includes('Climate Change 2022: Impacts, Adaptation and Vulnerability, ch. 9, Africa')?'https://www.ipcc.ch/report/ar6/wg2/chapter/chapter-9/':
  /(?:CEDEAO|ECOWAS) \(1979\)\. (?:Protocole|Protocol) A\/P\.1\/5\/79\./.test(label)?'https://ecowas.int/wp-content/uploads/2024/08/PROTOCOL-RELATING-TO-FREE-MOVEMENT-OF-PERSONS.pdf':null
 );
}
export function claimSourceItems(fiche,lang='fr'){
 const exact=fiche.source_links||[],world=evidenceGlobalSources(fiche.id).filter(r=>!exact.some(s=>s.url===r.url));
 const french=fiche.sources?.fr||[],labels=fiche.sources?.[lang]||french;
 return [...exact,...world,...labels.map((label,i)=>{
  if(/https?:\/\//.test(label))return label;
  // The bilingual source arrays have the same items in the same order.
  // When a source is not identified, its citation stays visible but unlinked.
  const url=identified(french[i]||label)||identified(label);
  return url?label+' · '+url:label;
 }),...claimContextReferences(fiche,lang)];
}
export function claimLinkedReferences(fiche,lang='fr'){
 const linked=new Map();
 for(const item of claimSourceItems(fiche,lang)){
  const ref=typeof item==='string'?(()=>{const m=item.match(/^(.*?)\s*[·—–]\s*(https?:\/\/\S+)$/);return m?{label:m[1].trim(),url:m[2]}:null;})():item;
  if(!ref?.url||!/^https?:\/\//.test(ref.url))continue;
  if(!linked.has(ref.url))linked.set(ref.url,{label:typeof ref.label==='string'?ref.label:ref.label?.[lang]||ref.label?.fr||ref.url,url:ref.url});
 }
 return [...linked.values()];
}
const list=(value,lang)=>(value?.[lang]||[]).join(' | ');
export function evidenceExportRows(selected){
 return selected.map(e=>{
  const fr=claimLinkedReferences(e,'fr'),en=claimLinkedReferences(e,'en');
  const urls=[...new Set([...fr,...en].map(r=>r.url))];
  return {
   id:e.id,category_fr:e.category?.fr,category_en:e.category?.en,
   confidence:null,verdict_group:e.confidence_level,evidence_confidence:'not_assessed',verdict_fr:e.verdict?.fr,verdict_en:e.verdict?.en,
   claim_wording:'hub_paraphrase',debate_label:e.debate?.label,debate_url:e.debate?.url,
   debate_context_fr:e.debate?.fr,debate_context_en:e.debate?.en,
   claim_fr:e.narrative?.fr,claim_en:e.narrative?.en,reality_fr:e.reality?.fr,reality_en:e.reality?.en,
   sources:list(e.sources,'fr'),source_urls:urls.join(' | '),limits_fr:e.limits?.fr,limits_en:e.limits?.en,sources_en:list(e.sources,'en'),
   global_context_fr:evidenceGlobalContext(e.id,'fr').join(' '),global_context_en:evidenceGlobalContext(e.id,'en').join(' '),
   indicators_fr:list(e.indicators,'fr'),indicators_en:list(e.indicators,'en'),
   interpretation_hypotheses_fr:list(e.why_persists,'fr'),interpretation_hypotheses_en:list(e.why_persists,'en'),
   linked_sources_fr:fr.map(r=>r.label+' · '+r.url).join(' | '),linked_sources_en:en.map(r=>r.label+' · '+r.url).join(' | '),
   contextual_source_urls:[...new Set(claimContextReferences(e).map(r=>r.url))].join(' | '),
   claim_url_fr:new URL(claimPath('fr',e.id),site).href,claim_url_en:new URL(claimPath('en',e.id),site).href,
  };
 });
}

// Search the same bilingual metadata that the dossiers and exports expose.
// Do not use inferred facts, nor force the reader to know the display language.
export function claimSearchFields(f){
 const bi=value=>[value?.fr,value?.en].flat().filter(Boolean);
 return [f.id,f.debate?.label,f.debate?.url,...[f.debate,f.narrative,f.category,f.reality,f.verdict,f.limits,f.indicators,f.sources,f.why_persists].flatMap(bi),
  ...[...claimLinkedReferences(f,'fr'),...claimLinkedReferences(f,'en')].flatMap(r=>[r.label,r.url])];
}
