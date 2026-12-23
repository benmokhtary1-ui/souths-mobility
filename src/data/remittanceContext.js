// Shared narrative and coverage across the full framing note, methodology,
// economy section and PDF; distinct vintages must never silently be combined.
import {scopeCountries} from './atlasScope.js';
import {remittanceAt} from './remittances.js';
import {USD_SOURCE,SHARE_SOURCE,usdAt} from './pairedIndicators.js';
const all=scopeCountries('all');
const years=[2024,2025];
export const remittanceReferences=[SHARE_SOURCE,USD_SOURCE];
export function remittanceContext(lang='fr'){
  const fr=lang!=='en';
  const fmt=(n,d=1)=>n.toLocaleString(lang,{maximumFractionDigits:d});
  const byIso=iso=>all.find(c=>c.iso2===iso);
  const g=byIso('gm'),e=byIso('eg'),m=byIso('ma');
  const coverage=years.map(year=>{
    const a=all.filter(c=>remittanceAt(c,year)!=null),b=all.filter(c=>usdAt(c.iso2,year)!=null);
    return {year,shares:a.length,amounts:b.length,both:a.filter(c=>usdAt(c.iso2,year)!=null).length};
  });
  const latest=all.reduce((map,c)=>{
    for(const [key,year] of [['shares',c.remittances_year],['amounts',c.remittances_usd_year]]){
      const k=year??'none', row=map.get(k)||{year:k,shares:0,amounts:0};
      row[key]++;map.set(k,row);
    }
    return map;
  },new Map());
  const distribution=[...latest.values()].sort((a,b)=>a.year==='none'?1:b.year==='none'?-1:b.year-a.year);
  const contradictions=all.filter(c=>c.remittances_year!==c.remittances_usd_year);
  const ss=byIso('ss');
  const common=coverage[0].both;
  const example=fr
    ? `Les transferts reçus illustrent les effets du choix d’un indicateur. En 2024, parmi les ${common} pays renseignés dans les deux séries de la Banque mondiale, la Gambie occupait le premier rang en proportion du PIB (${fmt(remittanceAt(g,2024))} %), avec ${fmt(usdAt('gm',2024)/1e6,0)} millions de dollars américains courants. L’Égypte venait en tête en montant (${fmt(usdAt('eg',2024)/1e9,2)} milliards USD), suivie du Nigeria (${fmt(usdAt('ng',2024)/1e9,2)} milliards USD) et du Maroc (${fmt(usdAt('ma',2024)/1e9,2)} milliards USD, soit ${fmt(remittanceAt(m,2024))} % du PIB). Les montants éclairent notamment les besoins d’infrastructures de paiement ; la part du PIB situe le poids macroéconomique des transferts. Ni l’un ni l’autre ne renseigne à lui seul leur répartition entre ménages ou leur contribution au développement.`
    : `Remittances illustrate the consequences of choosing an indicator. In 2024, among the ${common} countries covered by both World Bank series, The Gambia ranked first relative to GDP (${fmt(remittanceAt(g,2024))}%), receiving USD ${fmt(usdAt('gm',2024)/1e6,0)} million. Egypt led in nominal amounts (USD ${fmt(usdAt('eg',2024)/1e9,2)} billion), followed by Nigeria (${fmt(usdAt('ng',2024)/1e9,2)} billion) and Morocco (${fmt(usdAt('ma',2024)/1e9,2)} billion, or ${fmt(remittanceAt(m,2024))}% of GDP). Amounts help assess payment infrastructure needs; the GDP share situates remittances in the wider economy. Neither measure alone establishes distribution among households or the contribution to development.`;
  const compact=fr
    ? `En 2024, parmi ${common} pays comparables, la Gambie reçoit ${fmt(usdAt('gm',2024)/1e6,0)} M USD (${fmt(remittanceAt(g,2024))} % du PIB) et l’Égypte ${fmt(usdAt('eg',2024)/1e9,2)} milliards USD (${fmt(remittanceAt(e,2024))} % du PIB). Le choix du dénominateur modifie la lecture des enjeux économiques ; il en va de même des stocks migratoires et des besoins de protection.`
    : `In 2024, among ${common} comparable countries, The Gambia receives USD ${fmt(usdAt('gm',2024)/1e6,0)} million (${fmt(remittanceAt(g,2024))}% of GDP) and Egypt USD ${fmt(usdAt('eg',2024)/1e9,2)} billion (${fmt(remittanceAt(e,2024))}% of GDP). The choice of denominator changes how economic issues are understood, as it does for migrant stocks and protection needs.`;
  const vintage=fr
    ? `Les deux séries WDI sont issues de la mise à jour du 16 décembre 2026. Elles couvrent conjointement ${coverage[0].both} pays en 2024 et ${coverage[1].both} en 2025, sur les ${all.length} du Hub. La fiche affiche la dernière observation de chaque série, avec sa propre année : au Soudan du Sud, le montant date de ${ss.remittances_usd_year} et la part du PIB de ${ss.remittances_year}. Les comparaisons utilisent 2024, sans interpolation ni substitution par zéro.`
    : `Both WDI series come from the 16 December 2026 update. Together they cover ${coverage[0].both} countries in 2024 and ${coverage[1].both} in 2025, out of the Hub’s ${all.length}. Profiles display each series’ latest observation with its own year: in South Sudan, the amount dates to ${ss.remittances_usd_year} and the GDP share to ${ss.remittances_year}. Comparisons use 2024, without interpolation or replacing missing data with zero.`;
  return {example,compact,vintage,distribution,coverage,differingLatest:contradictions.length,total:all.length};
}
