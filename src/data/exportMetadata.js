import {REMITTANCE_SOURCE} from './remittanceOverview.js';
// Provenance is carried with exported observations. Dates reflect the published
// series or the status-list date, not the day on which a visitor downloads it.
import {SOURCE_MONDE} from './mondeData.js';
import {UNHCR_SOURCE} from '../unhcrData.js';
import {visaSource} from './visa2026.js';
import {treatyLists} from './treatyLists.js';
import {NORMLEX_SOURCE} from './normlexSource.js';

export const exportSources={
  stock:SOURCE_MONDE.url,
  hcr:UNHCR_SOURCE.url,
  idmc:'https://www.internal-displacement.org/global-report/grid2026/',
  visa:visaSource,
  cash:REMITTANCE_SOURCE.url,
  normlex:NORMLEX_SOURCE.url,
  census:'https://unstats.un.org/unsd/demographic-social/census/',
  recs:'https://au.int/en/organs/recs',
};
export function treatyProvenance(iso2){
  return Object.fromEntries(Object.entries(treatyLists).flatMap(([key,list])=>{
    const observed=list.records[iso2];
    const status=observed==='signed'?'signed_only':observed?'deposited':'not_listed';
    return [
      ['au_'+key+'_status',status],
      ['au_'+key+'_deposit_date',status==='deposited'?observed:null],
      ['au_'+key+'_list_as_of',list.asOf],
      ['au_'+key+'_source_url',list.url],
    ];
  }));
}
export function nationalProvenance(country){
  return {
    migrant_stock_reference_year:2024,
    migrant_stock_unit:'persons',
    migrant_stock_basis:'international migrants by country of residence',
    migrant_stock_source_url:exportSources.stock,
    share_national_pop_pct_definition:'international migrant stock as percent of resident population',
    female_share_pct_definition:'women as percent of international migrant stock',
    remittances_source_url:exportSources.cash,
    remittances_source_as_of:REMITTANCE_SOURCE.asOf,
    idp_unit:'persons at end of reference year',
    idp_source_url:exportSources.idmc,
    refugees_unit:'persons by country of asylum',
    refugees_source_url:exportSources.hcr,
    avoi_source_url:exportSources.visa,
    avoi_basis:'entry requirements for 53 other African nationalities, score scaled to 100',
    rec_membership_source_url:exportSources.recs,
    ilo_reference_year:NORMLEX_SOURCE.year,
    ilo_source_as_of:NORMLEX_SOURCE.consulted,
    ilo_reference_basis:'consultation date; source update date not indicated',
    ilo_comparative_table_url:NORMLEX_SOURCE.url,
    ilo_unit:'number of ratified instruments',
    ilo_source_url:country.normlex?.link||exportSources.normlex,
    ...treatyProvenance(country.iso2),
  };
}
