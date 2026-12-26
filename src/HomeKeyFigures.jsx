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
  const coverage=x=>L(x+' pays renseignés',x+' countries covered');
  return [
    {id:'resident',tone:'jade',value:millions(summary.stock),label:L('Migrants internationaux résidant dans les 54 pays','International migrants residing in the 54 countries'),source:'UN DESA · 2024',href:L('/fr/atlas','/en/atlas')+'?couche=effectif'},
    {id:'national',tone:'jade',value:documented+'/'+scope,label:L('Pays documentant les résidents de nationalité étrangère','Countries documenting foreign-national residents'),source:L('AMH · sources nationales · dates variables','AMH · national sources · varying dates'),href:L('/fr/donnees','/en/data')+'?nmetric=citizenship#national-comparison'},
    {id:'work',tone:'sand',value:n(labourSeries.find(r=>r.year===2022).total)+L(' M','m'),label:L('Migrants internationaux dans la population active en Afrique','International migrants in the labour force in Africa'),source:L('UA · JLMP · réf. 2022','AU · JLMP · ref. 2022'),href:L('/fr/mobilites/travail','/en/mobilities/labour')+'#labour-series'},
    {id:'transfers',tone:'sand',value:n(transfers.value/1e9)+L(' Md USD','bn USD'),label:L('Transferts personnels reçus dans les pays africains renseignés','Personal remittances received in African countries covered'),source:L('Banque mondiale','World Bank')+' · 2024 · '+coverage(transfers.coverage),href:L('/fr/mobilites/travail','/en/mobilities/labour')+'#labour-remittances'},
    {id:'refugees',tone:'blue',value:millions(refugees.value),label:L('Réfugiés accueillis dans les pays africains renseignés','Refugees hosted in African countries covered'),source:L('HCR','UNHCR')+' · '+L('fin 2024','end 2024')+' · '+coverage(refugees.coverage),href:L('/fr/mobilites','/en/mobilities')+'?population=refugees#forced-country-ranking'},
    {id:'conflict',tone:'blue',value:millions(conflict.value),label:L('Personnes déplacées par les conflits dans les pays africains renseignés','People internally displaced by conflict in African countries covered'),source:'IDMC · '+L('fin 2025','end 2025')+' · '+coverage(conflict.coverage),href:L('/fr/mobilites','/en/mobilities')+'#forced-stock'},
    {id:'disasters',tone:'rose',value:millions(disasters.value),label:L('Personnes déplacées par les catastrophes dans les pays africains renseignés','People internally displaced by disasters in African countries covered'),source:'IDMC · '+L('fin 2025','end 2025')+' · '+coverage(disasters.coverage),href:L('/fr/mobilites/climat','/en/mobilities/climate')+'#climate-stock'},
    {id:'kampala',tone:'rose',value:kampala+'/'+scope,label:L('Dépôts pour la Convention de Kampala (déplacés internes)','Kampala Convention deposits (internal displacement)'),source:L('UA · 8 juillet 2024','AU · 8 July 2024'),href:L('/fr/gouvernance','/en/governance')+'#au-deposit-matrix'}
  ];
}
export default function HomeKeyFigures({lang}){
 const L=faireL(lang), context=globalContext(lang);
 return <section className="home-key-figures" aria-labelledby="home-key-figures-title">
  <div className="home-figures-heading"><h2 id="home-key-figures-title">{L('Les mobilités africaines en quelques repères','African mobility at a glance')}</h2><p>{L('Ces chiffres situent les réalités africaines dans leur contexte mondial, lorsque les séries le permettent.','These figures place African realities in their global context where comparable data allow.')}</p></div>
  <div className="home-metric-grid">{homeKeyFigures(lang).map(r=><a key={r.id} data-metric={r.id} data-tone={r.tone} className="home-metric-tile" href={r.href}>
   <div className="home-metric-value"><strong>{r.value}</strong><ArrowRight size={16} aria-hidden="true"/></div><span className="home-metric-label">{r.label}</span><span className="home-metric-context">{context.tiles[r.id]}</span><small>{r.source}</small>
  </a>)}</div>
  <p>{L('Les mesures ont des périmètres, des dates et des définitions propres. Elles ne s’additionnent pas ; les rubriques permettent de consulter les sources et les limites.','Measures have distinct dates, scopes and definitions. They cannot be added together; each section provides sources and limitations.')}</p>
 </section>;
}
