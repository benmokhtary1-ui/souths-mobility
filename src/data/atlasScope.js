import {remittance2024} from './remittanceOverview.js';
import {median} from './africanEvidence.js';
import {countryData} from './countries.js';
import {INTRA_AFRICAIN_UA} from './mondeData.js';

export const regionLabels={
  af_med:{fr:'Afrique du Nord',en:'Northern Africa'},
  af_west:{fr:'Afrique de l’Ouest',en:'West Africa'},
  af_south:{fr:'Afrique australe',en:'Southern Africa'},
  af_east:{fr:'Afrique de l’Est',en:'East Africa'},
  af_central:{fr:'Afrique centrale',en:'Central Africa'}
};

const allCountries=Object.values(countryData).flat();
export const scopeCountries=region=>Object.hasOwn(countryData,region)?countryData[region]:allCountries;
const number=v=>v==null || String(v).trim()==='' ? NaN : Number(v);

// A country search locates one place. Only a region selection changes the
// population used by the table, the PDF map and the country CSV.
export function regionSummary(countries,continental){
  const total=read=>{
    const series=countries.map(c=>number(read(c)));
    return series.length && series.every(Number.isFinite)?series.reduce((a,b)=>a+b,0):null;
  };
  const stock=total(c=>c.stock);
  const women=total(c=>c.female_count);
  const shares=countries.map(c=>number(remittance2024(c))).filter(Number.isFinite);
  const n=shares.length;
  const dollars=countries.map(c=>c.remittances_usd_2024).filter(Number.isFinite);
  const history=[1990,2024].map(year=>({year,value:total(c=>c.history?.find(d=>d.year===year)?.value)}))
    .filter(d=>d.value!=null);
  return {
    stock, female_count:women, female:stock>0 && women!=null?Number((100*women/stock).toFixed(1)):null,
    remittances:n?Number(median(shares).toFixed(2)):null,
    remittanceCoverage:n,remittances_usd:dollars.length?dollars.reduce((a,b)=>a+b,0):null,remittances_usd_year:2024,remittanceUSDCoverage:dollars.length,remittances_year:2024,history,countryCount:countries.length,
    // Shares by origin cannot be weighted by the number of residents.
    retention:continental?INTRA_AFRICAIN_UA.part:null,
    distribution:continental?[
      {label:{fr:'Dans un autre des 54 pays africains',en:'In another of the 54 African countries'},value:INTRA_AFRICAIN_UA.part},
      {label:{fr:'Hors des 54 pays africains',en:'Outside the 54 African countries'},value:INTRA_AFRICAIN_UA.partHorsContinent}
    ]:null
  };
}

const normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .toLowerCase().replace(/[’ʼ'.\s-]+/g,' ').trim();

export function countryMatches(countries,term,lang){
  const q=normalize(term);
  if(!q)return [];
  const match=c=>Object.values(c.name).some(name=>normalize(name).includes(q));
  return countries.filter(c=>c.iso2===q || match(c)).sort((a,b)=>
    Number(b.iso2===q)-Number(a.iso2===q) || (a.name[lang]||a.name.fr).localeCompare(b.name[lang]||b.name.fr,lang));
}
