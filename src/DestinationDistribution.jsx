import React from 'react';
import {faireL} from './i18n/tr.js';
import {destinationDistribution2024,destinationTotal2024,destinationSource,destinationScopeNote} from './data/destinationDistribution.js';
import './destination-distribution.css';

const tones={intra:'#4f9a7c',europe:'#d4a76d',asia:'#8ba4bf',americas:'#bc8ca7',oceania:'#8f9c77',other_africa:'#d4c7b9'};
export default function DestinationDistribution({lang='fr',compact=false,omitIntra=false,light=false,showScope=true,showBase=true}){
 const L=faireL(lang),f=(v,d=0)=>new Intl.NumberFormat(lang,{minimumFractionDigits:d,maximumFractionDigits:d}).format(v);
 const rows=omitIntra?destinationDistribution2024.slice(1):destinationDistribution2024;
 return <div className={'destination-distribution'+(compact?' destination-compact':'')+(light?' destination-light':'')} aria-label={L('Répartition complète des destinations en 2024','Complete destination distribution in 2024')}>
  <div className="destination-kicker">{omitIntra?L(`Les ${f(100-destinationDistribution2024[0].share,1)} % restants · en part du total`,`Remaining ${f(100-destinationDistribution2024[0].share,1)}% · share of the total`):L('Toutes les destinations · 2024','All destinations · 2024')}</div>
  {!omitIntra&&<div className="destination-track" aria-hidden="true">{destinationDistribution2024.map(r=><i key={r.id} style={{width:r.share+'%',background:tones[r.id]}}/>)}</div>}
  <dl className="destination-list">{rows.map(r=><div key={r.id}><dt><i aria-hidden="true" style={{background:tones[r.id]}}/>{r.label[lang]}</dt><dd><strong>{f(r.share,1)} %</strong>{!compact&&<small>{f(r.count)} {L('personnes','people')}</small>}</dd>
    <span className="destination-scale" aria-hidden="true"><i style={{width:100*r.count/destinationTotal2024+'%',background:tones[r.id]}}/></span>
  </div>)}</dl>
  <p className="destination-detail">{showBase?<>{L('Base :','Base:')} {f(destinationTotal2024)} {L('migrants internationaux originaires des 54 pays africains, à mi-2024. Parts arrondies.','international migrants from the 54 African countries, at mid-2024. Rounded shares.')}</>:L('Parts arrondies séparément sur le même total.','Shares rounded separately using the same total.')}{!compact&&showScope&&' '+destinationScopeNote[lang]}</p>
  {!compact&&<a className="destination-download" href={destinationSource.csv} download>{L('Télécharger cette répartition (CSV)','Download this distribution (CSV)')}</a>}
 </div>
}
