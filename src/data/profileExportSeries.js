import {protectionCountry,protectionRows} from './protectionRecent.js';
import {protectionRecentData} from './protectionRecentData.js';
// Complement the existing profile CSV with the measurements and documentary
// chronology actually shown in the other chapters. No new observations,
// interpolations or source attributions are inferred.
import {censusByCountry,censusRoundMeta,census2020Status} from '../censusData.js';
import {visa2026,visaSource} from './visa2026.js';
import {countryRecAffiliations} from './recMembers.js';
import {stayNotes} from './stayNotes.js';
import {exportSources} from './exportMetadata.js';
import {NORMLEX_SOURCE} from './normlexSource.js';

const censusURL='https://unstats.un.org/unsd/demographic-social/census/censusdates/';
const pick=(v,lang)=>typeof v==='string'?v:v?.[lang]??v?.fr??v?.en??'';
export function profileExtraRecords(display,lang='fr'){
 const history=(display.history||[]).filter(r=>Number(r.year)!==2024).map(r=>['International migrant stock',r.value,r.year,'UN DESA International Migrant Stock 2024','persons',exportSources.stock,undefined,{definition:'Estimated historical stock of international migrants by country of residence'}]);
 if(!display.iso2)return history;
 const iso=display.iso2,v=visa2026[iso],ilo=display.normlex,rec=censusByCountry[iso],stay=stayNotes[iso];
 const visa=v?[
  ['Visa-free nationalities',v.free,2026,'AfDB / AUC, AVOI 2026, Annex 2','nationalities of 53 other African countries',visaSource],
  ['Visa-on-arrival nationalities',v.arrival,2026,'AfDB / AUC, AVOI 2026, Annex 2','nationalities of 53 other African countries',visaSource],
  ['Prior-clearance nationalities',v.before,2026,'AfDB / AUC, AVOI 2026, Annex 2','nationalities of 53 other African countries',visaSource],
 ]:[];
 const labour=ilo?[
  ['Ratified fundamental ILO instruments',ilo.fundamental,NORMLEX_SOURCE.year,'ILO NORMLEX','instruments out of 11',ilo.link||exportSources.normlex,NORMLEX_SOURCE.consulted,{limitation:pick(NORMLEX_SOURCE.note,lang)}],
  ['Ratified governance ILO conventions',ilo.governance,NORMLEX_SOURCE.year,'ILO NORMLEX','conventions out of 4',ilo.link||exportSources.normlex,NORMLEX_SOURCE.consulted,{limitation:pick(NORMLEX_SOURCE.note,lang)}],
  ['Ratified technical ILO instruments',ilo.technical,NORMLEX_SOURCE.year,'ILO NORMLEX','instruments',ilo.link||exportSources.normlex,NORMLEX_SOURCE.consulted,{limitation:pick(NORMLEX_SOURCE.note,lang)}],
  ['Ratified ILO instruments total',ilo.total,NORMLEX_SOURCE.year,'ILO NORMLEX','instruments',ilo.link||exportSources.normlex,NORMLEX_SOURCE.consulted,{limitation:pick(NORMLEX_SOURCE.note,lang)}],
 ]:[];
 const chronology=rec?censusRoundMeta.map(r=>['Population census · '+r.key.slice(1)+' round',rec[r.key]||null,r.span,'AMH compilation · UNSD / UN DESA','reported date or notation',censusURL,undefined,{series:'documentary',origin:'unknown',definition:'Round '+r.span+'; date as documented, not an annual count',limitation:'A listed or planned date is not by itself evidence of a completed census. Markers are preserved as in the profile.'}]):[];
 const chronologyStatus=rec?[['Population census · 2020 round status',rec.status2020,'2015-2024','AMH compilation · national sources and UNSD','documented status',rec.source2026||censusURL,rec.verifiedAt||'',{series:'documentary',origin:'unknown',definition:pick(census2020Status[rec.status2020],lang),limitation:pick(rec.updated2026,lang)}]]:[];
 const communities=countryRecAffiliations[iso]?[['Regional economic communities · AVOI comparison scope',countryRecAffiliations[iso].join(' | '),2026,'AMH · AU regional economic communities','community identifiers',exportSources.recs,undefined,{series:'documentary',origin:'unknown',definition:'Membership scope used by the 2026 AVOI comparison; not an inference of mobility rights'}]]:[];
 const legal=stay?[['Entry and stay · documented case',pick(stay.threshold,lang),null,pick(stay.instrument,lang),'documented threshold / procedure',stay.url,undefined,{series:'documentary',origin:'unknown',scope:stay.scope,definition:pick(stay.tableNotes,lang),limitation:'Documented case: not a uniform visa or residence rule for all nationalities.'}]]:[];
 const recent=[2025,2026].flatMap(year=>protectionRows.map(([key,fr,en])=>[lang==='en'?en:fr,protectionCountry(iso,year)?.[key]??null,protectionRecentData[year].date,'UNHCR Refugee Data Finder','persons',protectionRecentData[year].source,'2026-12-27',{definition:'Population by country of asylum or location; '+key,limitation:'Reported count for reference date; null if absent, not zero. UNHCR IDPs differ from IDMC.'}]));
 return [...history,...visa,...labour,...chronology,...chronologyStatus,...communities,...legal,...recent];
}
