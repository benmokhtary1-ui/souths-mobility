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
export function NextReading({lang,tab}){
  const current=journeyStage(tab);
  if(current<0)return null;
  const L=faireL(lang);
  const next=JOURNEY_STEPS[current+1]||ABOUT_STEP;
  const d=next[lang]||next.fr;
  const last=current===JOURNEY_STEPS.length-1;
  return <nav aria-label={L('Navigation du parcours','Journey navigation')} className="next-reading print:hidden">
    <a href={d.path} className="journey-next">
      <span>{!last&&<small>{L('Étape suivante','Next step')+' '+String(current+2).padStart(2,'0')+'/'+JOURNEY_STEPS.length}</small>}
      <strong>{d.verb} · {d.subject}</strong></span><ArrowRight size={18} aria-hidden="true"/>
    </a>
  </nav>;
}
