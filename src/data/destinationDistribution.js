import {EURO_ADMIN_2025} from './europeAdministration2025.js';
// 2024 mid-year resident stock, computed from the official UN DESA workbook.
// Reproduce with scripts/calculer-destinations-2024.py (it also creates CSVs).
// Source origins: 54 AMH profiles, 55 UN DESA statistical codes incl. 732.
// The six groups are mutually exclusive and exhaustive, NOT annual movements.
import {INTRA_AFRICAIN_UA as intra,SOURCE_MONDE} from './mondeData.js';
export const DESTINATION_RECALCULATION = {
  "year": 2024,
  "total": 45740765,
  "destinations": {
    "intra": 24895606,
    "europe": 10577346,
    "asia": 6699146,
    "americas": 2787737,
    "oceania": 633417,
    "other_africa": 147513
  },
  "territories": {
    "mayotte": 121818,
    "reunion": 25609,
    "st_helena": 86
  },
  "americas": {
    "north": 2728055,
    "latin": 59682
  },
  "euAdmin": {
    "firstPermits": 671106,
    "allFirstPermits": 3504650,
    "detections": 113773,
    "allDetections": 240101,
    "coverage": 54,
    "unknownDetections": 529,
    "frontexAsOf": "2026-12-02",
    "eurostatRetrieved": "2026-12-25"
  }
};
const n=DESTINATION_RECALCULATION.total;
const data=DESTINATION_RECALCULATION.destinations;
const labels={
 intra:{fr:'Autre des 54 pays africains',en:'Another of the 54 African countries'},
 europe:{fr:'Europe',en:'Europe'},asia:{fr:'Asie',en:'Asia'},
 americas:{fr:'Amériques',en:'Americas'},oceania:{fr:'Océanie',en:'Oceania'},
 other_africa:{fr:'Autres territoires africains',en:'Other African territories'}
};
export const destinationDistribution2024=Object.keys(labels).map(id=>({id,label:labels[id],count:data[id],share:100*data[id]/n}));
export const destinationTotal2024=n;
export const destinationSource={...SOURCE_MONDE,table:'Destination and origin, Table 1, both sexes',csv:'/data/amh-destinations-2024.csv'};
export const destinationDetail=(lang,inContext=false)=>{
 const L=(fr,en)=>lang==='en'?en:fr,fmt=(value,d=1)=>new Intl.NumberFormat(lang,{maximumFractionDigits:d,minimumFractionDigits:d}).format(value), pct=v=>fmt(v)+(lang==='en'?'%':' %');
 const share=id=>pct(destinationDistribution2024.find(r=>r.id===id).share);
 return L(
  `${inContext?'Parmi ces personnes,':`À mi-2024, parmi les ${fmt(n/1e6)} millions de migrants internationaux originaires des 54 pays africains,`} ${share('intra')} résidaient dans un autre de ces pays, ${share('europe')} en Europe, ${share('asia')} en Asie, ${share('americas')} dans les Amériques, ${share('oceania')} en Océanie et ${share('other_africa')} dans les autres territoires africains. Les parts ont le même dénominateur et sont arrondies séparément.`,
  `${inContext?'Of this group,':`At mid-2024, of the ${fmt(n/1e6)} million international migrants from the 54 African countries,`} ${share('intra')} lived in another of these countries, ${share('europe')} in Europe, ${share('asia')} in Asia, ${share('americas')} in the Americas, ${share('oceania')} in Oceania and ${share('other_africa')} in other African territories. All shares use the same denominator and are rounded separately.`
 );
};
export const destinationScopeNote={
 fr:'Les autres territoires africains sont Mayotte, La Réunion et Sainte-Hélène, soit 147 513 personnes. Les parts des Amériques regroupent l’Amérique du Nord et l’Amérique latine et les Caraïbes. Les 45,6 % résident hors des 54 pays africains ; cela ne signifie donc pas tous hors du continent. Les stocks estimés ne comptent pas les départs de l’année ni ne distinguent le statut de séjour.',
 en:'Other African territories are Mayotte, Réunion and Saint Helena, totalling 147,513 people. The Americas combine Northern America and Latin America and the Caribbean. The 45.6% live outside the 54 African countries; this does not mean all are outside the continent. Estimated stocks count neither departures during the year nor residence status.'
};
export const EURO_ADMIN_2024={...DESTINATION_RECALCULATION.euAdmin,
 eurostatURL:'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/migr_resfirst?lang=en&geo=EU27_2020&time=2024&reason=TOTAL&duration=TOTAL',
 eurostatMetadata:'https://ec.europa.eu/eurostat/web/migration-asylum/managed-migration/information-data',
 frontexURL:'https://www.frontex.europa.eu/assets/Migratory_routes/2026/Monthly_detections_of_IBC_20261202.xlsx',
 frontexMetadata:'https://www.frontex.europa.eu/what-we-do/monitoring-and-risk-analysis/migratory-map/',
 csv:'/data/amh-europe-administration-2024.csv'
};
export const europeanAdministrativeDetail=lang=>{
 const L=(fr,en)=>lang==='en'?en:fr,f=n=>new Intl.NumberFormat(lang).format(n),a=EURO_ADMIN_2024;
 return L(
  `En 2024, les 27 États de l’Union européenne ont délivré ${f(a.firstPermits)} premiers titres de séjour à des ressortissants des 54 pays africains étudiés, sur ${f(a.allFirstPermits)} titres toutes citoyennetés confondues (Eurostat). La même année, Frontex a recensé ${f(a.detections)} détections de franchissements irréguliers à l’entrée pour ces nationalités, sur ${f(a.allDetections)} détections au total aux frontières extérieures de l’UE et des États associés à Schengen (données révisées au 2 décembre 2026).`,
  `In 2024, the 27 EU Member States granted ${f(a.firstPermits)} first residence permits to citizens of the 54 African countries studied, out of ${f(a.allFirstPermits)} permits across all citizenships (Eurostat). In the same year, Frontex recorded ${f(a.detections)} detections of irregular border crossings on entry for these nationalities, out of ${f(a.allDetections)} total detections at the external borders of the EU and Schengen-associated countries (data revised as of 2 December 2026).`
 );
};
export function europeanAdministrativeRecent(lang){
 const L=(fr,en)=>lang==='en'?en:fr,f=n=>new Intl.NumberFormat(lang).format(n),a=EURO_ADMIN_2025;
 return L(`Pour l’année complète 2025, Eurostat recense ${f(a.firstPermits)} premiers titres de séjour délivrés dans l’UE à 27 aux ressortissants des 54 pays africains sur ${f(a.allFirstPermits)} au total. Frontex recense séparément ${f(a.detections)} détections à l’entrée pour ces nationalités sur ${f(a.allDetections)} au total, d’après le fichier révisé du 2 décembre 2026. Ces mesures administratives complètent le stock de résidence de 2024 sans changer son millésime.`,`For the full year 2025, Eurostat reports ${f(a.firstPermits)} first residence permits granted in the EU-27 to citizens of the 54 African countries out of ${f(a.allFirstPermits)} in total. Separately, Frontex reports ${f(a.detections)} entry detections for these nationalities out of ${f(a.allDetections)} in total, in its 2 December 2026 revision. These administrative measures complement the 2024 residence stock without changing its reference year.`);
}
export const europeanAdministrativeLimit={
 fr:'Ces registres ne décrivent pas des groupes disjoints d’une même population : les titres de séjour ne sont pas tous des entrées de l’année, les détections peuvent concerner plusieurs franchissements par une même personne, et leurs périmètres géographiques diffèrent. Le stock UN DESA ne mesure pas la régularité du séjour ou de l’entrée. Aucun pourcentage de migrants réguliers ou irréguliers ne peut donc être calculé à partir de ces trois mesures.',
 en:'These registers do not describe disjoint groups of the same population: residence permits are not all entries during the year, detections may count multiple crossings by the same person, and geographic coverage differs. UN DESA stocks do not measure regularity of residence or entry. A percentage of regular or irregular migrants cannot therefore be calculated from these three measures.'
};
if(n!==intra.partants||data.intra!==intra.dansUnAutreEtatUA||destinationDistribution2024.reduce((s,r)=>s+r.count,0)!==n)throw new Error('UN DESA destination reconciliation failed');
