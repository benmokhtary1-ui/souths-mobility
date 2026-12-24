import React from 'react';
import DossierIndex from './DossierIndex.jsx';
const MOBILITY_INDEX={
 corridors:[['corridor-maps','Carte et comparaison','Map and comparison'],['corridor-cases','Études de cas','Case studies'],['corridor-global-context','Contexte mondial','Global context']],
 travail:[['labour-series','Population active','Labour force'],['labour-remittances','Transferts','Remittances'],['labour-rights','Droits sociaux','Social rights']],
 contraintes:[['forced-stock','Effectifs','Counts'],['forced-country-ranking','Comparer les pays','Compare countries'],['forced-rights','Protection et droits','Protection and rights']],
 climat:[['climate-stock','Effectifs','Counts'],['climate-country-ranking','Classement par pays','Country ranking'],['climate-context','Définitions et analyse','Definitions and analysis']]
};
const GOVERNANCE_INDEX={
 au:[['au-deposit-matrix','Dépôts par pays','Deposits by country'],['au-legal-reading','Lecture juridique','Legal reading'],['au-instruments','Textes et cadres','Instruments and frameworks'],['au-institutions','Institutions et programmes','Institutions and programmes']],
 recs:[['rec-comparison','Comparaison AVOI','AVOI comparison'],['communaute','Fiche de la communauté','Community profile']],
 matrix:[['stay-scope','Champ et limites','Scope and limits'],['stay-cases','Rechercher un pays','Find a country'],['national-thematic-evidence','Base de données','Database']],
 sdgs:[['sdg-targets','Cibles de l’Agenda 2030','Agenda 2030 targets'],['sdg-african-context','Agenda 2063','Agenda 2063']],
 gcm:[['gcm-objectives-title','Les 23 objectifs','The 23 objectives']],
 gcr:[['gcr-objectives-title','Objectifs du Pacte','Compact objectives'],['gcr-african-context','Protection en Afrique','Protection in Africa']]
};
const COMPARISON_INDEX=[['national-comparison','Mesures par pays','Country measures'],['comparateur','Croiser deux indicateurs','Compare two indicators'],['comparison-coverage','Couverture et réponses d’enquête','Coverage and survey responses']];
const DOWNLOAD_INDEX=['telechargements','Téléchargements','Downloads'];

export default function RouteContents({lang,group,topic}){
 const items=group==='mobility'?MOBILITY_INDEX[topic]:group==='governance'?GOVERNANCE_INDEX[topic]:COMPARISON_INDEX;
 return <DossierIndex lang={lang} items={[...items,DOWNLOAD_INDEX]}/>;
}
