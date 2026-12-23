import {REMITTANCE_SOURCE,REMITTANCE_SERIES} from './remittanceSeries.js';
export {REMITTANCE_SOURCE,REMITTANCE_SERIES};
// A fixed-year comparison must use the observation for that year, not ask
// whether it happens to be the last year present in the national profile.
export function remittanceAt(country,year) {
  const series=REMITTANCE_SERIES[country?.iso2];
  if(series) return series[year]??null;
  // Region summary tests and aggregate rows may contain an explicit dated value.
  return country?.remittances_year===year && Number.isFinite(country.remittances)?country.remittances:null;
}
export const REMITTANCE_PROFILE_FROM=2015;
export function latestRemittance(iso) {
  const series=REMITTANCE_SERIES[iso]||{};
  const years=Object.keys(series).map(Number).filter(year=>year>=REMITTANCE_PROFILE_FROM);
  const year=years.length?Math.max(...years):null;
  return {remittances:year===null?null:series[year],remittances_year:year};
}
