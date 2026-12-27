import {protectionRecentData} from './protectionRecentData.js';
export const latestProtection=protectionRecentData[2026];
export const protectionReport='https://www.unhcr.org/sites/default/files/docs/default/2026-11/mid-year-trends-report-2026.pdf';
export const protectionSources=[
 {label:'UNHCR · Refugee Data Finder · 30/06/2026',url:latestProtection.source},
 {label:'UNHCR · Mid-Year Trends 2026',url:protectionReport},
];
export const protectionCountry=(iso,year=2026)=>protectionRecentData[year]?.countries[iso]??null;
export const protectionRows=[['refugees','Réfugiés sous mandat du HCR','Refugees under UNHCR mandate'],['asylum','Demandeurs d’asile','Asylum-seekers'],['stateless','Personnes apatrides recensées','Recorded stateless persons'],['idps','Déplacés internes suivis par le HCR','IDPs of concern to UNHCR']];
export const protectionCaveat=lang=>lang==='en'?'These are reported counts, not an exhaustive census. The 2026 observations refer to 30 June, not the end of the year. Equatorial Guinea, Seychelles and São Tomé and Príncipe have no row in the extract. A reported zero does not establish absence of need; the categories may overlap and must not be added. UNHCR’s IDP count is distinct from IDMC’s.':'Ces effectifs sont ceux qui sont renseignés, et non un recensement exhaustif. Les observations de 2026 portent sur le 30 juin, non sur la fin de l’année. La Guinée équatoriale, les Seychelles et São Tomé-et-Príncipe n’ont pas de ligne dans cet extrait. Un zéro renseigné ne démontre pas l’absence de besoins ; les catégories peuvent se recouper et ne s’additionnent pas. Le décompte HCR des déplacés internes se distingue de celui de l’IDMC.';
export function protectionRecentContext(lang='fr'){
 const x=latestProtection,fr=lang!=='en',n=new Intl.NumberFormat(lang,{maximumFractionDigits:1}),m=v=>n.format(v/1e6);
 const share=k=>n.format(100*x.africa[k]/x.world[k]);
 return fr?
  `Au 30 juin 2026, le HCR dénombre ${m(x.world.refugees)} millions de réfugiés sous son mandat dans le monde (situations assimilables comprises), dont ${m(x.africa.refugees)} millions accueillis dans les ${x.coverage.refugees} pays africains renseignés sur 54 (${share('refugees')} % du total mondial). Parmi les ${m(x.world.asylum)} millions de demandeurs d’asile enregistrés dans le monde, ${m(x.africa.asylum)} millions se trouvent dans ces pays (${share('asylum')} %). Les deux catégories sont distinctes. Cette actualisation complète la base comparative de fin 2024, utilisée pour les ratios et la carte historique.`:
  `At 30 June 2026, UNHCR reports ${m(x.world.refugees)} million refugees under its mandate worldwide (including refugee-like situations), of whom ${m(x.africa.refugees)} million were hosted in the ${x.coverage.refugees} reporting African countries out of 54 (${share('refugees')}% of the world total). Of the ${m(x.world.asylum)} million asylum-seekers recorded worldwide, ${m(x.africa.asylum)} million are in those countries (${share('asylum')}%). These categories are distinct. This update complements the end-2024 comparative baseline used for ratios and the historical map.`;
}
export function protectionOriginsContext(lang='fr'){
 const {origins:o}=latestProtection,fr=lang!=='en',f=new Intl.NumberFormat(lang,{maximumFractionDigits:1}),n=new Intl.NumberFormat(lang),p=v=>f.format(100*v/o.total)+(fr?' %':'%');
 return fr?`Au 30 juin 2026, le calcul actualisé porte sur ${n.format(o.total)} réfugiés originaires des 54 pays africains. ${n.format(o.inScope)} (${p(o.inScope)}) étaient accueillis dans ces mêmes pays, ${n.format(o.europe)} (${p(o.europe)}) en Europe selon M49 et ${n.format(o.other)} (${p(o.other)}) ailleurs.`:`At 30 June 2026, the updated calculation covers ${n.format(o.total)} refugees originating in the 54 African countries. ${n.format(o.inScope)} (${p(o.inScope)}) were hosted in those same countries, ${n.format(o.europe)} (${p(o.europe)}) in Europe according to M49, and ${n.format(o.other)} (${p(o.other)}) elsewhere.`;
}
export function protectionLatestExport(iso){
 return Object.fromEntries([2025,2026].flatMap(year=>[
  ...protectionRows.map(([k])=>['hcr_'+k+'_'+year,protectionCountry(iso,year)?.[k]??null]),
  ['hcr_date_'+year,protectionRecentData[year].date],['hcr_source_'+year,protectionRecentData[year].source]
 ]));
}
