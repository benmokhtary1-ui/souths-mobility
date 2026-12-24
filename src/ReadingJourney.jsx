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
  <strong>{d.action||d.verb+' '+d.subject}</strong><ArrowRight size={18} aria-hidden="true"/>
 </a></nav>;
}
