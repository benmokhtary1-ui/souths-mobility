import React from 'react';
import {ArrowRight} from 'lucide-react';
import {faireL} from './i18n/tr.js';
import {JOURNEY_STEPS,journeyStage,ABOUT_STEP} from './data/readingJourney.js';

export function ReadingJourney({lang}){
  const L=faireL(lang);
  return <nav id="parcours" className="reading-journey print:hidden" aria-label={L('Explorer le site','Explore the site')}>
    <div className="journey-heading"><h2>{L('Explorer le site','Explore the site')}</h2></div>
    <ul>{JOURNEY_STEPS.map(s=>{const step=s[lang]||s.fr;return <li key={s.key}>
      <a href={step.path}><span className="journey-label"><strong>{step.subject}</strong></span><p className="journey-question">{step.text}</p><ArrowRight size={16} aria-hidden="true"/></a>
    </li>})}</ul>
  </nav>;
}
// One optional continuation, including the actual subpages. Anyone can
// still jump directly via the permanent navigation and share any route.
const EVIDENCE_NEXT={
 evidence:{tab:'sources',fr:{path:'/fr/donnees/sources',action:'Consulter la base de données'},en:{path:'/en/data/sources',action:'Explore the database'}},
 sources:{tab:'data',fr:{path:'/fr/donnees',action:'Comparer les indicateurs'},en:{path:'/en/data',action:'Compare the indicators'}}
};
function nextReadingFor(lang,tab){
 const current=journeyStage(tab);
 if(current<0)return null;
 const next=EVIDENCE_NEXT[tab]||JOURNEY_STEPS[current+1]||ABOUT_STEP;
 const d=next[lang]||next.fr;
 return {tab:next.tab||next.key||'about',path:d.path,action:d.action||d.verb+' '+d.subject};
}
export function NextReading({lang,tab,continuation,go}){
 const next=continuation===undefined?nextReadingFor(lang,tab):continuation;
 if(!next)return null;
 const L=faireL(lang);
 return <nav aria-label={L('Suite de la consultation','Continue reading')} className="next-reading print:hidden">
 <a href={next.path} className="journey-next" onClick={e=>{
   if(!go||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   e.preventDefault();go(next.tab,next.topic);
 }}>
  <span><small>{L('Poursuivre la lecture','Continue reading')}</small><strong>{next.action}</strong></span><ArrowRight size={18} aria-hidden="true"/>
 </a></nav>;
}
