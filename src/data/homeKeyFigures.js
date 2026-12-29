import {faireL} from '../i18n/tr.js';
import {scopeCountries,regionSummary} from './atlasScope.js';
import {nationalMapIndex} from './nationalMapIndex.js';
import {labourSeries} from './africanEvidence.js';
import {latestProtection} from './protectionRecent.js';
import {usdAt} from './pairedIndicators.js';

import {WORLD_CONTEXT as world} from './globalContext.js';

const countries=scopeCountries('all');
const scope=countries.length;
const summary=regionSummary(countries,true);
const available=read=>{
  const values=countries.map(read).filter(Number.isFinite);
  return {value:values.reduce((a,b)=>a+b,0),coverage:values.length};
};
const refugees={value:latestProtection.africa.refugees,coverage:latestProtection.coverage.refugees},conflict=available(c=>c.idp_conflict),disasters=available(c=>c.idp_disaster),transfers=available(c=>usdAt(c.iso2,2024));
const documented=Object.values(nationalMapIndex).filter(c=>c.citizenship).length;
const kampala=countries.filter(c=>c.au_treaties.kampala).length;
export function homeKeyFigures(lang='fr'){
  const L=faireL(lang),n=(x,d=1)=>new Intl.NumberFormat(lang,{maximumFractionDigits:d}).format(x);
  const millions=x=>n(x/1e6)+(lang==='fr'?' M':'m');
  const coverage=x=>x+'/'+scope;
  return [
    {id:'resident',comparison:[world.migration.resident,world.migration.world],value:millions(summary.stock),label:L('Migrants internationaux résidant dans les 54 pays africains','International migrants residing in the 54 African countries'),source:'UN DESA · 2024',href:L('/fr/atlas','/en/atlas')+'?couche=effectif'},
    {id:'national',comparison:[documented,scope],value:documented+'/'+scope,label:L('Pays où le Hub a retrouvé un effectif de résidents de nationalité étrangère','Countries for which the Hub found a count of foreign residents by citizenship'),source:L('AMH · sources nationales · dates variables','AMH · national sources · varying dates'),href:L('/fr/donnees','/en/data')+'?nmetric=citizenship#national-comparison'},
    {id:'work',value:n(labourSeries.find(r=>r.year===2022).total)+L(' M','m'),label:L('Migrants internationaux dans la population active en Afrique','International migrants in the labour force in Africa'),source:L('UA · JLMP · réf. 2022','AU · JLMP · ref. 2022'),href:L('/fr/mobilites/travail','/en/mobilities/labour')+'#labour-series'},
    {id:'transfers',comparison:[world.remittances.africa,world.remittances.world],value:n(transfers.value/1e9)+L(' Md USD','bn USD'),label:L('Transferts personnels reçus','Personal remittances received'),source:L('Banque mondiale','World Bank')+' · 2024 · '+coverage(transfers.coverage),href:L('/fr/mobilites/travail','/en/mobilities/labour')+'#labour-remittances'},
    {id:'refugees',comparison:[latestProtection.africa.refugees,latestProtection.world.refugees],value:millions(refugees.value),label:L('Réfugiés sous mandat du HCR accueillis en Afrique','Refugees under UNHCR’s mandate hosted in Africa'),source:L('HCR','UNHCR')+' · '+L('30 juin 2026','30 June 2026')+' · '+coverage(refugees.coverage),href:L('/fr/mobilites','/en/mobilities')+'?population=refugees#forced-country-ranking'},
    {id:'conflict',comparison:[world.conflict.africa,world.conflict.world],value:millions(conflict.value),label:L('Personnes encore déplacées dans leur pays par des conflits','People still internally displaced by conflict'),source:'IDMC · '+L('fin 2025','end 2025')+' · '+coverage(conflict.coverage),href:L('/fr/mobilites','/en/mobilities')+'#forced-stock'},
    {id:'disasters',comparison:[world.disasters.africa,world.disasters.world],value:millions(disasters.value),label:L('Personnes encore déplacées dans leur pays après une catastrophe','People still internally displaced by disasters'),source:'IDMC · '+L('fin 2025','end 2025')+' · '+coverage(disasters.coverage),href:L('/fr/mobilites/climat','/en/mobilities/climate')+'#climate-stock'},
    {id:'kampala',comparison:[kampala,scope],value:kampala+'/'+scope,label:L('Dépôts pour la Convention de Kampala (déplacés internes)','Kampala Convention deposits (internal displacement)'),source:L('UA · 8 juillet 2024','AU · 8 July 2024'),href:L('/fr/gouvernance','/en/governance')+'#au-deposit-matrix'}
  ];
}
