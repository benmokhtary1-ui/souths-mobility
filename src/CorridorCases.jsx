import React,{useState,useId} from 'react';
import {faireL,tr} from './i18n/tr.js';
import {africaCountryPaths,AFRICA_VIEWBOX,AFRICA_PETITS_ETATS} from './africaMapPaths.js';
import {corridorCases} from './data/corridorCases.js';
import Sources from './Sources.jsx';
import './corridors.css';

export function CorridorCases({lang}){
  const L=faireL(lang);
  const [current,setCurrent]=useState(corridorCases[0].id);
  const id=useId();
  const story=corridorCases.find(c=>c.id===current);
  return <section id="corridor-cases" tabIndex={-1} className="corridor-cases" aria-labelledby={id}>
    <header><span className="story-kicker">{L('Au-delà des stocks','Beyond migration stocks')}</span>
      <h2 id={id}>{L('Sept réalités de mobilité, sept façons de les documenter','Seven mobility realities, seven ways to document them')}</h2>
      <p>{L('Se déplacer pour travailler, commercer, protéger sa famille ou conduire un troupeau ne relève pas des mêmes instruments d’observation. Les exemples suivants mêlent volontairement les situations, jamais les unités de compte.','Travelling for work, trade, family protection or livestock grazing requires different observation tools. These examples deliberately span situations, but never combine their counting units.')}</p>
    </header>
    <nav className="chart-select case-controls" aria-label={L('Études de cas','Case studies')}>
      {corridorCases.map(c=><button type="button" key={c.id} className="couche-btn" aria-pressed={current===c.id} onClick={()=>setCurrent(c.id)}>{tr(c.tag,lang)}</button>)}
    </nav>
    <article className="case-panel" aria-labelledby={id+'-case'} data-case={current}>
      <figure className="case-locator"><svg viewBox={AFRICA_VIEWBOX} role="img" aria-label={L('Pays concernés par le cas sélectionné','Countries covered by the selected case')}>
        <title>{tr(story.title,lang)}</title>
        <defs><linearGradient id={id+'-case-highlight'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d4a05a"/><stop offset="1" stopColor="#9b652d"/></linearGradient></defs>
        {Object.entries(africaCountryPaths).map(([key,path])=><path key={key} d={path} className={story.countries.includes(key)?'case-on':'case-off'} style={story.countries.includes(key)?{'--case-highlight':`url(#${id}-case-highlight)`}:undefined} />)}
        {AFRICA_PETITS_ETATS.filter(([key])=>story.countries.includes(key)).map(([key,x,y])=><circle key={key} cx={x} cy={y} r="10" className="case-on"/>)}
      </svg><figcaption>{L('Pays concernés · repère géographique, pas un tracé de route','Countries covered · geographical context, not a route trace')}</figcaption></figure>
      <div key={current} className="case-copy">
        <span className="case-index">{L('Étude de cas','Case study')} {corridorCases.findIndex(c=>c.id===current)+1} / {corridorCases.length}</span>
        <h3 id={id+'-case'}>{tr(story.title,lang)}</h3>
        <div className="case-metric"><strong>{tr(story.value,lang)}</strong><span>{tr(story.unit,lang)}</span><small>{tr(story.date,lang)}</small></div>
        <p>{tr(story.body,lang)}</p>
        <p className="case-limit"><b>{L('Limite de mesure : ','Measurement limit: ')}</b>{tr(story.limit,lang)}</p>
        <p className="case-policy"><b>{L('Question pour l’action publique : ','Public policy question: ')}</b>{tr(story.policy,lang)}</p>
        <Sources lang={lang} items={[{label:story.citation,url:story.url}]}/>
      </div>
    </article>
  </section>;
}
