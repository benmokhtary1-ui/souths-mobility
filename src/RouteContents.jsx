import React from 'react';
import DossierIndex from './DossierIndex.jsx';
const MOBILITY_INDEX={
 corridors:[['corridor-global-context','Panorama et comparaison','Overview and comparison'],['corridor-maps','Explorer les liaisons','Explore connections'],['corridor-field-observations','Données nationales','National data']],
 travail:[['labour-series','Population active','Labour force'],['labour-remittances','Transferts','Remittances'],['labour-rights','Droits sociaux','Social rights']],
 contraintes:[['forced-stock','Effectifs','Counts'],['forced-country-ranking','Comparer les pays','Compare countries'],['forced-rights','Protection et droits','Protection and rights']],
 climat:[['climate-stock','Effectifs','Counts'],['climate-country-ranking','Classement par pays','Country ranking'],['climate-context','Définitions et analyse','Definitions and analysis']]
};
const GOVERNANCE_INDEX={
 au:[['au-legal-reading','Portée juridique','Legal scope'],['au-instruments','Textes et dispositions','Instruments and provisions'],['au-common-positions','Positions africaines','African positions'],['au-deposit-matrix','Dépôts et droits','Deposits and rights'],['au-institutions','Architecture institutionnelle','Institutional architecture'],['au-implementation','Programmes et agences','Programmes and agencies']],
 recs:[['rec-comparison','Comparaison AVOI','AVOI comparison'],['communaute','Fiche de la communauté','Community profile']],
 matrix:[['stay-scope','Durées et périmètre','Duration and coverage'],['stay-cases','Rechercher un pays','Find a country'],['national-thematic-evidence','Dossiers nationaux','National dossiers']],
 sdgs:[['sdg-targets','Cibles de l’Agenda 2030','Agenda 2030 targets'],['sdg-african-context','Agenda 2063','Agenda 2063']],
 gcm:[['gcm-legal','Portée juridique','Legal scope'],['gcm-objectives-title','Les 23 objectifs','The 23 objectives'],['gcm-african-position','Position africaine','African position'],['gcm-followup','Mise en œuvre','Implementation']],
 gcr:[['gcr-objectives-title','Objectifs du Pacte','Compact objectives'],['gcr-african-context','Protection en Afrique','Protection in Africa']]
};
const COMPARISON_INDEX=[['national-comparison','Une mesure, deux pays','One measure, two countries'],['comparateur','Deux indicateurs, plusieurs pays','Two indicators, multiple countries'],['comparison-coverage','Couverture et réponses d’enquête','Coverage and survey responses']];
const DOWNLOAD_INDEX=['telechargements','Téléchargements','Downloads'];

export default function RouteContents({lang,group,topic}){
 const items=group==='mobility'?MOBILITY_INDEX[topic]:group==='governance'?GOVERNANCE_INDEX[topic]:COMPARISON_INDEX;
 return <DossierIndex lang={lang} items={[...items,DOWNLOAD_INDEX]}/>;
}
