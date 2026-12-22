import {median} from './africanEvidence.js';
import {countryData} from './countries.js';
import {INTRA_AFRICAIN_UA} from './mondeData.js';

export const regionLabels={
  af_med:{fr:'Afrique du Nord',en:'Northern Africa',ar:'شمال أفريقيا'},
  af_west:{fr:'Afrique de l’Ouest',en:'West Africa',ar:'غرب أفريقيا'},
  af_south:{fr:'Afrique australe',en:'Southern Africa',ar:'الجنوب الأفريقي'},
  af_east:{fr:'Afrique de l’Est',en:'East Africa',ar:'شرق أفريقيا'},
  af_central:{fr:'Afrique centrale',en:'Central Africa',ar:'وسط أفريقيا'}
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
  const women=total(c=>number(c.female)*number(c.stock));
  const shares=countries.filter(c=>c.remittances_year===2024)
    .map(c=>number(c.remittances)).filter(Number.isFinite);
  const n=shares.length;
  const history=[1990,2024].map(year=>({year,value:total(c=>c.history?.find(d=>d.year===year)?.value)}))
    .filter(d=>d.value!=null);
  return {
    stock, female:stock>0 && women!=null?Number((women/stock).toFixed(1)):null,
    remittances:n?Number(median(shares).toFixed(2)):null,
    remittanceCoverage:n,remittances_year:2024,history,countryCount:countries.length,
    // Shares by origin cannot be weighted by the number of residents.
    retention:continental?INTRA_AFRICAIN_UA.part:null,
    distribution:continental?[
      {label:{fr:'En Afrique',en:'In Africa',ar:'داخل أفريقيا'},value:INTRA_AFRICAIN_UA.part},
      {label:{fr:'Hors d’Afrique',en:'Outside Africa',ar:'خارج أفريقيا'},value:INTRA_AFRICAIN_UA.partHorsContinent}
    ]:null
  };
}

const normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f]/g,'')
  .toLowerCase().replace(/[’ʼ'.\s-]+/g,' ').trim();

export function countryMatches(countries,term,lang){
  const q=normalize(term);
  if(!q)return [];
  const match=c=>Object.values(c.name).some(name=>normalize(name).includes(q));
  return countries.filter(c=>c.iso2===q || match(c)).sort((a,b)=>
    Number(b.iso2===q)-Number(a.iso2===q) || (a.name[lang]||a.name.fr).localeCompare(b.name[lang]||b.name.fr,lang));
}
