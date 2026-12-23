import React,{createContext,useContext} from 'react';
import {ArrowRight} from 'lucide-react';
import {faireL} from './i18n/tr.js';
import {JOURNEY_STEPS,journeyStage,METHOD_STEP} from './data/readingJourney.js';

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

export function ReadingJourney({lang}){
  const L=faireL(lang);
  return <nav id="parcours" className="reading-journey print:hidden" aria-label={L('Parcours de lecture suggéré','Suggested reading journey')}>
    <div className="journey-heading"><h2>{L('Un parcours pour comprendre','A journey to understanding')}</h2><p>{L('Quatre étapes, à suivre ou à explorer librement.','Four steps, to follow or explore freely.')}</p></div>
    <ol>{JOURNEY_STEPS.map((s,i)=>{const step=s[lang]||s.fr;return <li key={s.key}>
      <a href={step.path}><span className="journey-number">{String(i+1).padStart(2,'0')}</span><span className="journey-label"><strong>{step.verb}</strong><small>{step.text}</small></span><ArrowRight size={16} aria-hidden="true"/></a>
    </li>})}</ol>
  </nav>;
}
export function NextReading({lang,tab}){
  const current=journeyStage(tab);
  if(current<0)return null;
  const L=faireL(lang);
  const next=JOURNEY_STEPS[current+1]||METHOD_STEP;
  const d=next[lang]||next.fr;
  return <nav aria-label={L('Poursuivre le parcours','Continue the journey')} className="next-reading print:hidden">
    <a href={'/'+lang+'/'+L('accueil','home')+'#parcours'} className="journey-back">{L('Parcours','Journey')} · {current+1}/{JOURNEY_STEPS.length}</a>
    <a href={d.path} className="journey-next"><span><small>{L('Pour aller plus loin','Explore next')}</small><strong>{d.verb} · {d.text}</strong></span><ArrowRight size={18} aria-hidden="true"/></a>
  </nav>;
}
