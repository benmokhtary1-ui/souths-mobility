import React from 'react';
import DestinationDistribution from './DestinationDistribution.jsx';
import {faireL} from './i18n/tr.js';
import {INTRA_AFRICAIN_UA as intra} from './data/mondeData.js';
import {scopeCountries} from './data/atlasScope.js';
import {voices,surveyResults} from './data/africanEvidence.js';
import {censusQuestionDepth,base2010} from './data/measurement.js';
const format=(value,lang,maximumFractionDigits=1)=>new Intl.NumberFormat(lang,{maximumFractionDigits}).format(value);
const percent=(value,lang)=>format(value,lang)+(lang==='fr'?' %':'%');
const million=(value,lang)=>format(value/1e6,lang)+(lang==='fr'?' M':'m');
const countryScope=scopeCountries('all');
const deposits=key=>countryScope.filter(c=>c.au_treaties[key]).length;
export default function EvidenceFigure({id,lang,sources}) {
  const L=faireL(lang);
  if(id==='geography') return <figure className="chapter-figure">
    <figcaption>{L('Part des migrants des 54 pays africains résidant dans un autre de ces pays','Share of migrants from the 54 African countries living in another of them')} <span>2015–2024</span></figcaption>
    <div className="proof-rows">{intra.serie.map(r=><div className="proof-row" key={r.annee}>
      <div className="proof-row-label"><b>{r.annee}</b><strong>{percent(r.part,lang)}</strong></div>
      <div className="proof-track proof-track--split" aria-hidden="true"><i style={{width:r.part+'%'}}/><i style={{width:(100-r.part)+'%'}}/></div>
      <small>{million(r.intra,lang)} / {million(r.partants,lang)} {L('de personnes','people')}</small>
    </div>)}</div>
    <div className="proof-key"><span>{L('Dans les 54 pays africains étudiés','Within the 54-country scope')}</span><span>{L('Hors de ce périmètre','Outside this scope')}</span></div>
    <p className="proof-limit">{L('Chaque barre représente la répartition des migrants originaires des 54 pays africains entre deux destinations : au sein de ce périmètre ou en dehors. Ces stocks à trois dates ne mesurent ni les passages répétés ni les mobilités de courte durée.','Each bar shows the distribution of migrants originating in the 54 African countries between two destinations: within this scope or outside it. These stocks at three dates measure neither repeated crossings nor short-term mobility.')}</p>
    <DestinationDistribution lang={lang} omitIntra showScope={false}/>
  {sources}</figure>;
  if(id==='rights') return <figure className="chapter-figure">
    <figcaption>{L('Conventions africaines de protection','African protection conventions')} <span>1969–2009</span></figcaption>
    <div className="proof-timeline"><div><b>1969</b><span>{L('Convention de l’OUA sur les réfugiés','OAU Refugee Convention')}</span><small>{L('Protection transfrontalière élargie','Broader cross-border protection')}</small></div><div><b>2009</b><span>{L('Convention de Kampala','Kampala Convention')}</span><small>{L('Protection des déplacés internes','Protection of internally displaced persons')}</small></div></div>
    <div className="proof-row"><div className="proof-row-label"><span>{L('Dépôts recensés pour Kampala','Recorded Kampala deposits')}</span><strong>{deposits('kampala')}/{countryScope.length}</strong></div><div className="proof-track" aria-hidden="true"><i style={{width:deposits('kampala')/countryScope.length*100+'%'}}/></div><small>{L('Liste UA du 8 juillet 2024','AU list dated 8 July 2024')} · {countryScope.length-deposits('kampala')} {L('sans dépôt recensé','without a recorded deposit')}</small></div>
    <p className="proof-limit">{L('Le dépôt documente un engagement juridique, pas l’accès effectif à la protection.','A deposit documents a legal commitment, not effective access to protection.')}</p>
  {sources}</figure>;
  if(id==='integration') return <figure className="chapter-figure">
    <figcaption>{L('Opinions et engagements pour la libre circulation','Views and commitments on free movement')} </figcaption>
    <div className="proof-rows">
      {[[L('Soutiennent la libre circulation régionale','Support regional free movement'),surveyResults.support],[L('Jugent difficile le passage pour travailler ou commercer','Find crossing for work or trade difficult'),surveyResults.difficult]].map(([label,value])=><div className="proof-row" key={label}><div className="proof-row-label"><span>{label}</span><strong>{percent(value,lang)}</strong></div><div className="proof-track" aria-hidden="true"><i style={{width:value+'%'}}/></div></div>)}
      <small>Afrobarometer · {surveyResults.period} · {Object.keys(voices).length} {L('pays','countries')}</small>
    </div>
    <div className="proof-threshold"><div className="proof-row-label"><span>{L('Protocole de libre circulation · dépôts au 8 août 2023','Free Movement Protocol · deposits on 8 August 2023')}</span><strong>{deposits('free_movement')}/15</strong></div><div className="proof-ticks" aria-hidden="true">{Array.from({length:15},(_,i)=><i key={i} data-filled={i<deposits('free_movement')}/>)}</div><small>{L('Liste UA du 8 août 2023 · seuil d’entrée en vigueur','AU list dated 8 August 2023 · entry-into-force threshold')}</small></div>
    <p className="proof-limit">{L('Pour la première question, 40 % sont favorables aux restrictions et environ 4 % relèvent d’autres modalités ou des arrondis. Les deux pourcentages proviennent de questions d’enquête distinctes : ils ne permettent pas de déduire une réponse individuelle. Le nombre de dépôts, lui, renseigne sur le seuil d’entrée en vigueur du protocole continental ; des accords régionaux peuvent déjà conférer des droits.','For the first question, 40% favour restrictions and about 4% reflect other responses or rounding. The two percentages come from distinct survey questions and do not establish any individual response. The deposit count relates to the entry-into-force threshold of the continental protocol; regional agreements may already confer rights.')}</p>
  {sources}</figure>;
  const rows=censusQuestionDepth.filter(r=>['citizenship','birth','arrival','reason'].includes(r.key));
  return <figure className="chapter-figure">
    <figcaption>{L('Questions migratoires dans les recensements','Migration questions in census questionnaires')} <span>{base2010} {L('dossiers · cycle 2010','records · 2010 round')}</span></figcaption>
    <div className="proof-rows">{rows.map(r=><div className="proof-row" key={r.key}><div className="proof-row-label"><span>{r.label[lang]||r.label.fr}</span><strong>{r.states}/{base2010}</strong></div><div className="proof-track" aria-hidden="true"><i style={{width:r.pctRound+'%'}}/></div></div>)}</div>
    <small>{L('Compilation Y. Ben Mokhtar (2024) d’après l’UNSD · calcul AMH','Y. Ben Mokhtar compilation (2024) from UNSD · AMH calculation')}</small>
    <p className="proof-limit">{L('Les barres comptent les dossiers contenant chaque question, et non les personnes répondantes. La présence d’une question ne prouve ni l’exhaustivité des réponses ni la qualité du codage.','The bars count records containing each question, not individual respondents. The presence of a question establishes neither response completeness nor coding quality.')}</p>
  {sources}</figure>;
}

