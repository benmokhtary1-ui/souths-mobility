// Editorial reference pointers, never algorithms for deriving a statistic.
// Keys distinguish concepts; all selected values retain the source's units,
// date, coverage, definitions, limitations and provenance.
export const NATIONAL_METRIC_DEFINITIONS={
 recent_returning_nationals:{"fr":"Ressortissants revenus de l’étranger (période de référence)","en":"Returning nationals from abroad (reference period)","themes":["mobility"]},
 individual_inward_remittances:{"fr":"Remises individuelles reçues (banques et opérateurs)","en":"Individual inward remittances (banks and transfer operators)","themes":["economy"]},
 labour_migrant_registrations:{"fr":"Enregistrements administratifs de travailleurs migrants","en":"Administrative labour migrant registrations","themes":["economy","administration"]},
 unemployment_rate_adapted:{"fr":"Taux de chômage adapté, sans exigence de recherche active","en":"Adapted unemployment rate, without active job-search requirement","themes":["economy"]},
 work_permit_holders:{"fr":"Personnes titulaires de permis de travail valides","en":"Holders of valid work permits","themes":["economy","administration"]},
 retrospective_emigration_including_returnees:{"fr":"Personnes ayant émigré, retours inclus (période de rappel)","en":"Persons who emigrated, including returnees (recall period)","themes":["mobility"]},
 operator_remittance_net:{"fr":"Solde net des remises via opérateurs","en":"Net remittance balance through transfer operators","themes":["economy"]},
 net_workers_remittances:{"fr":"Solde net des envois de fonds des travailleurs","en":"Net workers’ remittance balance","themes":["economy"]},
 net_personal_transfers:{"fr":"Solde net des transferts personnels","en":"Net personal transfer balance","themes":["economy"]},
 net_family_support_remittances:{"fr":"Solde net des remises destinées au soutien familial","en":"Net family-support remittance balance","themes":["economy"]},
 refugees_asylum_sahel_spillover:{"fr":"Réfugiés et demandeurs d’asile liés à la crise sahélienne","en":"Refugees and asylum seekers linked to the Sahel crisis","themes":["protection"]},
 fx_market_remittances_received:{"fr":"Remises reçues sur le marché des changes","en":"Remittance inflows through the foreign exchange market","themes":["economy"]},
 secondary_income_remittances_received:{"fr":"Remises reçues, rubrique revenus secondaires","en":"Remittances received, secondary-income item","themes":["economy"]},
 private_transfers_net:{"fr":"Solde net des transferts privés (ensemble)","en":"Net private transfers (all categories)","themes":["economy"]},
 remittances_outbound_estimated:{"fr":"Remises sortantes estimées","en":"Estimated outbound remittances","themes":["economy"]},
 profile_remittances_received:{"fr":"Remises reçues selon le profil migratoire national","en":"Remittances received as defined by national migration profile","themes":["economy"]},
 remittance_receiving_households:{"fr":"Ménages recevant des remises","en":"Households receiving remittances","themes":["economy","demography"]},
 population_census_total:{fr:'Population dénombrée au dernier recensement documenté',en:'Enumerated population at latest documented census',themes:['demography']},
 population_total:{fr:'Population totale',en:'Total population',themes:['demography']},
 urban_share:{fr:'Part de la population urbaine',en:'Urban population share',themes:['demography']},
 foreign_birth_female:{fr:'Femmes nées à l’étranger',en:'Women born abroad',themes:['demography','mobility']},
 foreign_citizens_female:{fr:'Femmes de nationalité étrangère',en:'Women of foreign nationality',themes:['demography','mobility']},
 refugee_stock:{fr:'Population réfugiée',en:'Refugee stock',themes:['protection']},
 asylum_stock:{fr:'Demandeurs d’asile',en:'Asylum-seeker stock',themes:['protection']},
 idp_stock:{fr:'Population déplacée interne',en:'Internally displaced population',themes:['protection','mobility']},
 idp_conflict:{fr:'Déplacement interne lié au conflit',en:'Conflict-related internal displacement',themes:['protection']},
 idp_disaster:{fr:'Déplacement interne lié aux catastrophes',en:'Disaster-related internal displacement',themes:['protection']},
 recent_immigration:{fr:'Immigration récente',en:'Recent immigration',themes:['mobility']},
 recent_emigration:{fr:'Émigration récente',en:'Recent emigration',themes:['mobility']},
 border_entries:{fr:'Entrées aux frontières',en:'Border entries',themes:['administration','mobility']},
 border_exits:{fr:'Sorties aux frontières',en:'Border exits',themes:['administration','mobility']},
 work_permits:{fr:'Permis de travail',en:'Work permits',themes:['economy','administration']},
 remittances_personal_received:{fr:'Transferts personnels reçus',en:'Personal transfers received',themes:['economy']},
 worker_remittances_received:{fr:'Transferts reçus des travailleurs migrants',en:'Workers’ remittances received',themes:['economy']},
 labour_force:{fr:'Population active',en:'Labour force',themes:['economy']},
 employed:{fr:'Population en emploi',en:'Employed population',themes:['economy']},
 unemployment_rate:{fr:'Taux de chômage',en:'Unemployment rate',themes:['economy']},
 youth_unemployment_rate:{fr:'Taux de chômage des jeunes',en:'Youth unemployment rate',themes:['economy','demography']},
 foreign_birth_share:{fr:'Part des personnes nées à l’étranger',en:'Foreign-born share',themes:['demography','mobility']},
 foreign_citizens_share:{fr:'Part des personnes de nationalité étrangère',en:'Foreign-national share',themes:['demography','mobility']},
 internal_migrant_stock:{fr:'Population migrante interne',en:'Internal migrant stock',themes:['mobility','demography']},
 remittances_gdp:{fr:'Transferts rapportés au PIB',en:'Remittances relative to GDP',themes:['economy']},
 working_age_share:{fr:'Part de la population en âge de travailler',en:'Working-age population share',themes:['demography','economy']},
 older_population_share:{fr:'Part de la population âgée',en:'Older population share',themes:['demography']},
 fertility_rate:{fr:'Fécondité',en:'Fertility rate',themes:['demography']},
 female_population:{fr:'Population féminine',en:'Female population',themes:['demography']},
 foreign_birth_male:{fr:'Hommes nés à l’étranger',en:'Men born abroad',themes:['demography','mobility']},
 foreign_citizens_male:{fr:'Hommes de nationalité étrangère',en:'Men of foreign nationality',themes:['demography','mobility']},
 foreign_workers_registered:{fr:'Travailleurs étrangers enregistrés',en:'Registered foreign workers',themes:['economy','administration']},
 foreign_citizens_female_share:{fr:'Part féminine parmi les personnes de nationalité étrangère',en:'Female share among foreign nationals',themes:['demography','mobility']},
 foreign_birth_female_share:{fr:'Part féminine parmi les personnes nées à l’étranger',en:'Female share among foreign-born people',themes:['demography','mobility']},
 work_permits_abroad:{fr:'Permis de travail à l’étranger délivrés aux ressortissants',en:'Work permits abroad issued to nationals',themes:['economy','administration','mobility']},
 emigrant_stock_household:{fr:'Émigrants déclarés par les ménages d’origine',en:'Emigrants reported by origin households',themes:['mobility']},
 prior_residence_abroad:{fr:'Résidents dont la résidence précédente était à l’étranger',en:'Residents whose previous residence was abroad',themes:['mobility']},
 urban_population:{fr:'Population urbaine',en:'Urban population',themes:['demography']},
 diaspora_transfers_received:{fr:'Transferts reçus de la diaspora',en:'Diaspora transfers received',themes:['economy']},
 unemployment_rate_broad:{fr:'Taux de chômage au sens élargi',en:'Broad-definition unemployment rate',themes:['economy']},
 labour_participation_rate:{fr:'Taux de participation à la population active',en:'Labour force participation rate',themes:['economy']},
 employment_population_ratio:{fr:'Ratio emploi-population',en:'Employment-to-population ratio',themes:['economy']},
 female_population_share:{fr:'Part de la population féminine',en:'Female population share',themes:['demography']},
 foreign_birth_employed:{fr:'Personnes nées à l’étranger en emploi',en:'Foreign-born persons in employment',themes:['economy','demography']},
 refugees_asylum_combined:{fr:'Réfugiés et demandeurs d’asile (ensemble)',en:'Refugees and asylum seekers (combined)',themes:['protection']},
 remittance_net:{fr:'Solde net des transferts',en:'Net remittance balance',themes:['economy']},
 male_population:{fr:'Population masculine',en:'Male population',themes:['demography']},
 rural_population:{fr:'Population rurale',en:'Rural population',themes:['demography']},
 working_age_population:{fr:'Population en âge de travailler',en:'Working-age population',themes:['demography','economy']},
 unemployed:{fr:'Population au chômage',en:'Unemployed population',themes:['economy']},
 recent_internal_migration:{fr:'Migration interne récente',en:'Recent internal migration',themes:['mobility']},
 asylum_applications:{fr:'Demandes d’asile déposées',en:'Asylum applications lodged',themes:['protection','administration']},
 refugee_status_grants:{fr:'Octrois du statut de réfugié',en:'Refugee status grants',themes:['protection','administration']},
 border_crossings:{fr:'Franchissements de frontière',en:'Border crossings',themes:['mobility','administration']},
 work_visas:{fr:'Visas de travail',en:'Work visas',themes:['economy','administration']},
 youth_neet_share:{fr:'Part des jeunes ni en emploi, ni en études, ni en formation',en:'Youth not in employment, education or training share',themes:['economy','demography']},
 labour_underutilization_lu3:{fr:'Sous-utilisation de la main-d’œuvre (LU3)',en:'Combined unemployment and potential labour force rate (LU3)',themes:['economy']},
 bank_channel_remittances_received:{fr:'Remises reçues par canaux bancaires',en:'Remittances received through banking channels',themes:['economy']},
 private_transfers_received:{fr:'Transferts privés reçus',en:'Private transfers received',themes:['economy']},
 labour_underutilization_lu2:{"fr":"Sous-utilisation de la main-d’œuvre (LU2)","en":"Combined unemployment and time-related underemployment rate (LU2)","themes":["economy"]},
 labour_underutilization_lu4:{"fr":"Sous-utilisation composite de la main-d’œuvre (LU4)","en":"Composite labour underutilization rate (LU4)","themes":["economy"]},
 municipal_population_total:{"fr":"Population municipale recensée","en":"Municipal enumerated population","themes":["demography"]},
 municipal_male_population:{"fr":"Population municipale masculine","en":"Municipal male population","themes":["demography"]},
 municipal_female_population:{"fr":"Population municipale féminine","en":"Municipal female population","themes":["demography"]},
 municipal_female_share:{"fr":"Part féminine de la population municipale","en":"Female share of municipal population","themes":["demography"]},
 net_migration_estimated:{"fr":"Solde migratoire international estimé","en":"Estimated international net migration","themes":["mobility","demography"]},
 nomadic_population:{"fr":"Population nomade (champ déclaré)","en":"Nomadic population (reported coverage)","themes":["demography","mobility"]},
 displaced_camp_population:{"fr":"Population recensée ou estimée dans les camps de déplacés","en":"Population counted or estimated in displacement camps","themes":["demography","protection"]},
 youth_unemployment_rate_broad:{"fr":"Taux de chômage des jeunes au sens élargi","en":"Broad youth unemployment rate","themes":["economy","demography"]}
};
const categories=['census','migration_survey_report','administrative'];
const signedNetKeys=new Set(['net_migration_estimated','remittance_net','operator_remittance_net','net_workers_remittances','net_personal_transfers','net_family_support_remittances','private_transfers_net']);
const shareKeys=new Set(['labour_underutilization_lu2','labour_underutilization_lu4','municipal_female_share','youth_unemployment_rate_broad','unemployment_rate_adapted','urban_share','foreign_birth_share','foreign_citizens_share','foreign_birth_female_share','foreign_citizens_female_share','working_age_share','older_population_share','remittances_gdp','unemployment_rate','youth_unemployment_rate','unemployment_rate_broad','labour_participation_rate','employment_population_ratio','female_population_share','youth_neet_share','labour_underutilization_lu3']);
const knownMetric=k=>Object.hasOwn(NATIONAL_METRIC_DEFINITIONS,k);
export const eligibleNationalSource=s=>s?.sourceStatus==='verified'&&['national','joint','national_republication'].includes(s.sourceOrigin)&&!s.duplicateOf;
const plainObject=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
function rowById(record,id){
 for(const category of categories){
  const sources=record?.[category]?.sources||[],index=sources.findIndex(s=>s.observationId===id);
  if(index>=0)return {category,index,source:sources[index]};
 }
 return null;
}
export function validateNationalMetricPointers(config,records,{allowPartial=false,knownCountries=[]}={}){
 if(!plainObject(config))throw new Error('National metric pointers must be an ISO -> metric -> observationId object');
 const byIso=new Map(records.map(r=>[r.iso2,r])),known=new Set([...byIso.keys(),...knownCountries]);
 const result={};
 for(const [iso,measurements] of Object.entries(config)){
  if(!/^[a-z]{2}$/.test(iso)||!known.has(iso))throw new Error('Unknown country in metric pointers: '+iso);
  if(!plainObject(measurements))throw new Error('Metric pointers must be an object: '+iso);
  const r=byIso.get(iso),selected={};
  const used=new Set();
  for(const [key,id] of Object.entries(measurements)){
   if(!knownMetric(key))throw new Error('Unknown metric key: '+iso+' '+key);
   if(typeof id!=='string'||!new RegExp('^'+iso+'-(?:census|migration_survey_report|administrative)-\\d+$').test(id))throw new Error('Invalid/cross-country observation ID: '+iso+' '+key);
   if(used.has(id))throw new Error('Same observation assigned to multiple metric keys: '+iso+' '+id);
   used.add(id);
   if(!r&&allowPartial)continue;
   const row=rowById(r,id);
   if(!row||row.source.value==null||!Number.isFinite(row.source.value))throw new Error('Metric pointer must resolve to an existing numerical observation: '+iso+' '+key+' '+id);
   if(!eligibleNationalSource(row.source))throw new Error('National metric must use verified national/joint/republication source, not duplicate/unknown: '+iso+' '+key+' '+id);
   if(signedNetKeys.has(key)){
    const indicator=Object.values(typeof row.source.indicator==='object'?row.source.indicator:{text:row.source.indicator}).join(' ');
    if(row.source.valueDomain!=='signed'||!/solde|net(?:te?s?)?\b|balance/i.test(indicator))throw new Error('Net measure requires explicitly signed balance observation: '+iso+' '+id);
   }else if(row.source.value<0)throw new Error('Non-negative metric cannot point to negative value: '+iso+' '+key+' '+id);
   if(!row.source.unit?.fr||!row.source.unit?.en||!row.source.referenceDate)throw new Error('Metric pointer must carry exact units and reference period: '+iso+' '+key);
   const percent=/%|percent|pour cent|pourcentage/i.test(row.source.unit.fr+' '+row.source.unit.en);
   if(shareKeys.has(key)!==percent)throw new Error('Unit incompatible with metric key (share/rate versus amount/count): '+iso+' '+key+' '+id);
   if(percent&&key!=='remittances_gdp'&&row.source.value>100)throw new Error('Share or rate exceeds 100%: '+iso+' '+key);
   selected[key]=id;
  }
  if(r&&Object.keys(selected).length)result[iso]=selected;
 }
 return result;
}
export function nationalMetricKeyForObservation(record,id){
 return Object.keys(record?.metricPointers||{}).find(k=>record.metricPointers[k]===id&&knownMetric(k))||null;
}
export function nationalMetricThemes(record,id){
 const key=nationalMetricKeyForObservation(record,id);
 return key?NATIONAL_METRIC_DEFINITIONS[key].themes:[];
}
export function nationalMetricMeasure(record,key){
 if(!knownMetric(key))return null;
 const id=record?.metricPointers?.[key];
 if(!id)return null;
 const row=rowById(record,id);
 return row&&Number.isFinite(row.source.value)?{key,...row}:null;
}
export function nationalMetricMeasures(record,theme=null){
 return Object.keys(NATIONAL_METRIC_DEFINITIONS).filter(k=>!theme||NATIONAL_METRIC_DEFINITIONS[k].themes.includes(theme)).map(k=>nationalMetricMeasure(record,k)).filter(Boolean);
}
export function nationalMetricIndex(records){
 const counts=Object.fromEntries(Object.keys(NATIONAL_METRIC_DEFINITIONS).map(k=>[k,0]));
 const countries=Object.fromEntries(records.map(r=>{
  const pointers=r.metricPointers||{};
  for(const k of Object.keys(pointers))if(knownMetric(k))counts[k]++;
  return [r.iso2,pointers];
 }));
 return {schemaVersion:1,counts,countries};
}
