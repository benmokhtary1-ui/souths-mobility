import React from 'react';
import {ArrowRight} from 'lucide-react';
import {faireL} from './i18n/tr.js';
import {homeKeyFigures} from './data/homeKeyFigures.js';
import {globalContext} from './data/globalContext.js';
// The JLMP figure has no comparable world denominator. Its ILO context stays textual.
function MetricContext({row,description,lang}){
 const L=faireL(lang);
 const [count,total]=row.comparison||[];
 const countries=row.id==='national'||row.id==='kampala';
 const valid=Number.isFinite(count)&&Number.isFinite(total)&&total>0&&count>=0&&count<=total;
 return <span className="home-metric-context">
   {valid&&<span className={countries?'metric-countries':'metric-share'} aria-hidden="true">
    {countries?Array.from({length:total},(_,i)=><i key={i} data-counted={i<count}/>):<i style={{width:100*count/total+'%'}}/>}
   </span>}
   {description||(countries&&valid&&L('Chaque point représente un pays.','Each dot represents one country.'))}
 </span>;
}
export default function HomeKeyFigures({lang}){
 const L=faireL(lang), context=globalContext(lang);
 return <section className="home-key-figures" aria-labelledby="home-key-figures-title">
  <div className="home-figures-heading"><h2 id="home-key-figures-title">{L('Les mobilités africaines en chiffres','African mobility at a glance')}</h2><p>{L('Chaque chiffre renvoie à sa carte ou à son analyse.','Select a figure to see its map or analysis.')}</p></div>
  <div className="home-metric-grid">{homeKeyFigures(lang).map(r=><a key={r.id} data-metric={r.id} className="home-metric-tile" href={r.href}>
   <div className="home-metric-value"><strong>{r.value}</strong><ArrowRight size={16} aria-hidden="true"/></div><span className="home-metric-label">{r.label}</span><MetricContext row={r} description={context.tiles[r.id]} lang={lang}/><small>{r.source}</small>
  </a>)}</div>
  <p>{L('Couverture : pays renseignés sur les 54 pays africains. Les effectifs présentés ne s’additionnent pas, car ils peuvent se recouper.','Coverage: reporting countries out of the 54 African countries. The counts may overlap and must not be added.')}</p>
 </section>;
}
