import React from 'react';
import {ArrowRight} from 'lucide-react';
import {faireL} from './i18n/tr.js';
import {scopeCountries,regionSummary} from './data/atlasScope.js';
import {nationalMapIndex} from './data/nationalMapIndex.js';
import {labourSeries} from './data/africanEvidence.js';
import {globalContext} from './data/globalContext.js';
import {usdAt} from './data/pairedIndicators.js';

const countries=scopeCountries('all');
const scope=countries.length;
const summary=regionSummary(countries,true);
const available=read=>{
  const values=countries.map(read).filter(Number.isFinite);
  return {value:values.reduce((a,b)=>a+b,0),coverage:values.length};
};
const refugees=available(c=>c.refugees_hosted),conflict=available(c=>c.idp_conflict),disasters=available(c=>c.idp_disaster),transfers=available(c=>usdAt(c.iso2,2024));
const documented=Object.values(nationalMapIndex).filter(c=>c.citizenship).length;
const kampala=countries.filter(c=>c.au_treaties.kampala).length;
export function homeKeyFigures(lang='fr'){
  const L=faireL(lang),n=(x,d=1)=>new Intl.NumberFormat(lang,{maximumFractionDigits:d}).format(x);
  const millions=x=>n(x/1e6)+(lang==='fr'?' M':'m');
  const coverage=x=>x+'/'+scope+L(' pays',' countries');
  return [
    {id:'resident',value:millions(summary.stock),label:L('Migrants internationaux résidant dans les 54 pays','International migrants residing in the 54 countries'),source:'UN DESA · 2024',href:L('/fr/atlas','/en/atlas')+'?couche=effectif'},
    {id:'national',value:documented+'/'+scope,label:L('Pays indiquant le nombre de résidents de nationalité étrangère','Countries reporting residents with foreign citizenship'),source:L('AMH · sources nationales · dates variables','AMH · national sources · varying dates'),href:L('/fr/donnees','/en/data')+'?nmetric=citizenship#national-comparison'},
    {id:'work',value:n(labourSeries.find(r=>r.year===2022).total)+L(' M','m'),label:L('Migrants internationaux dans la population active en Afrique','International migrants in the labour force in Africa'),source:L('UA · JLMP · réf. 2022','AU · JLMP · ref. 2022'),href:L('/fr/mobilites/travail','/en/mobilities/labour')+'#labour-series'},
    {id:'transfers',value:n(transfers.value/1e9)+L(' Md USD','bn USD'),label:L('Transferts personnels reçus','Personal remittances received'),source:L('Banque mondiale','World Bank')+' · 2024 · '+coverage(transfers.coverage),href:L('/fr/mobilites/travail','/en/mobilities/labour')+'#labour-remittances'},
    {id:'refugees',value:millions(refugees.value),label:L('Réfugiés accueillis','Refugees hosted'),source:L('HCR','UNHCR')+' · '+L('fin 2024','end 2024')+' · '+coverage(refugees.coverage),href:L('/fr/mobilites','/en/mobilities')+'?population=refugees#forced-country-ranking'},
    {id:'conflict',value:millions(conflict.value),label:L('Personnes encore déplacées dans leur pays par des conflits','People still internally displaced by conflict'),source:'IDMC · '+L('fin 2025','end 2025')+' · '+coverage(conflict.coverage),href:L('/fr/mobilites','/en/mobilities')+'#forced-stock'},
    {id:'disasters',value:millions(disasters.value),label:L('Personnes encore déplacées dans leur pays après une catastrophe','People still internally displaced by disasters'),source:'IDMC · '+L('fin 2025','end 2025')+' · '+coverage(disasters.coverage),href:L('/fr/mobilites/climat','/en/mobilities/climate')+'#climate-stock'},
    {id:'kampala',value:kampala+'/'+scope,label:L('Dépôts pour la Convention de Kampala (déplacés internes)','Kampala Convention deposits (internal displacement)'),source:L('UA · 8 juillet 2024','AU · 8 July 2024'),href:L('/fr/gouvernance','/en/governance')+'#au-deposit-matrix'}
  ];
}
export default function HomeKeyFigures({lang}){
 const L=faireL(lang), context=globalContext(lang);
 return <section className="home-key-figures" aria-labelledby="home-key-figures-title">
  <div className="home-figures-heading"><h2 id="home-key-figures-title">{L('Les mobilités en chiffres','African mobility at a glance')}</h2><p>{L('Chaque chiffre renvoie à sa carte ou à son analyse.','Select a figure to see its map or analysis.')}</p></div>
  <div className="home-metric-grid">{homeKeyFigures(lang).map(r=><a key={r.id} data-metric={r.id} className="home-metric-tile" href={r.href}>
   <div className="home-metric-value"><strong>{r.value}</strong><ArrowRight size={16} aria-hidden="true"/></div><span className="home-metric-label">{r.label}</span><span className="home-metric-context">{context.tiles[r.id]}</span><small>{r.source}</small>
  </a>)}</div>
  <p>{L('« 19/54 pays » signifie que 19 pays ont une valeur disponible. Additionner les effectifs risquerait de compter certaines personnes plusieurs fois.','“19/54 countries” means that 19 countries have a reported value. Adding these figures would count some people more than once.')}</p>
 </section>;
}
