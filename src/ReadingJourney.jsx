import React,{createContext,useContext} from 'react';
import {ArrowRight} from 'lucide-react';
import {faireL} from './i18n/tr.js';
import {JOURNEY_STEPS,journeyStage,ABOUT_STEP} from './data/readingJourney.js';

export const JourneyContext=createContext('home');
export function JourneyMarker({lang}){
  const stage=journeyStage(useContext(JourneyContext));
  if(stage<0)return null;
  const L=faireL(lang);
  const step=JOURNEY_STEPS[stage][lang]||JOURNEY_STEPS[stage].fr;
  return <span className="hub-kicker journey-marker" aria-label={L('Parcours de lecture, étape ','Reading journey, step ')+(stage+1)+' / '+JOURNEY_STEPS.length+' · '+step.verb}>
    <b>{L('Étape','Step')} {stage+1}/{JOURNEY_STEPS.length}</b><span>{step.verb}</span>
  </span>;
}

// Shared identity for the four journey links, on the landing and in the header.
export function JourneyIdentity({stage,step,context='nav'}){
  const home=context==='home';
  return <><span className={'journey-token '+(home?'journey-number':'nav-stage-number')} aria-hidden={home?undefined:'true'}>{String(stage+1).padStart(2,'0')}</span><span className={'journey-identity '+(home?'journey-label':'nav-stage-text')}><strong>{step.verb}</strong><small>{step.subject}</small></span></>;
}
export function ReadingJourney({lang}){
  const L=faireL(lang);
  return <nav id="parcours" className="reading-journey print:hidden" aria-label={L('Parcours de lecture suggéré','Suggested reading journey')}>
    <div className="journey-heading"><h2>{L('Parcours de consultation','Reading sequence')}</h2></div>
    <ol>{JOURNEY_STEPS.map((s,i)=>{const step=s[lang]||s.fr;return <li key={s.key}>
      <a href={step.path}><JourneyIdentity stage={i} step={step} context="home"/><p className="journey-question">{step.text}</p><ArrowRight size={16} aria-hidden="true"/></a>
    </li>})}</ol>
  </nav>;
}
// Within the evidence family, establish the data before moving to geography.
const EVIDENCE_NEXT={
 evidence:{key:'sources',fr:{path:'/fr/donnees/sources',verb:'Consulter',subject:'la base de données'},en:{path:'/en/data/sources',verb:'Explore',subject:'the database'}},
 sources:{key:'data',fr:{path:'/fr/donnees',verb:'Comparer',subject:'les indicateurs'},en:{path:'/en/data',verb:'Compare',subject:'the indicators'}}
};
export function NextReading({lang,tab,go}){
 const current=journeyStage(tab);
 if(current<0)return null;
 const L=faireL(lang),inside=EVIDENCE_NEXT[tab],next=inside||JOURNEY_STEPS[current+1]||ABOUT_STEP,d=next[lang]||next.fr;
 const key=next.key||'about';
 return <nav aria-label={L('Suite de la consultation','Continue reading')} className="next-reading print:hidden">
 <a href={d.path} className="journey-next" onClick={e=>{
   if(!go||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   e.preventDefault();go(key);
 }}>
  <span><small>{L('Poursuivre','Continue')}</small><strong>{d.action||d.verb+' '+d.subject}</strong></span><ArrowRight size={18} aria-hidden="true"/>
 </a></nav>;
}
