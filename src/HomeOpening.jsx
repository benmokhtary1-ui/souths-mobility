import React, {useId} from 'react';
import {ArrowRight} from 'lucide-react';
import {faireL} from './i18n/tr.js';
import {africaCountryPaths} from './africaMapPaths.js';
import {openingNote} from './data/openingNote.js';
import Sources from './Sources.jsx';
import './opening.css';

// A decorative interpretation of the Hub emblem. No national borders,
// origin/destination pairs or implied volumes. The Atlas carries the data.
const coast = Object.values(africaCountryPaths).join(' ');
export function OpeningArt() {
  const id='current'+useId().replace(/[^a-z0-9]/gi,'');
  const paint=name=>'url(#'+id+name+')';
  const threads=Array.from({length:31},(_,i)=>
    'M-550 '+(180+i*10)+' C-60 '+(445-i*6)+' 30 '+(65+i*8)+' 236 '+(188+i*2)+
    ' S490 '+(413-i*13)+' 820 '+(52+i*8)).join(' ');
  return <svg className="opening-art" aria-hidden="true" focusable="false" viewBox="0 0 500 382" fill="none">
    <defs>
      <linearGradient id={id+'land'} x1="0" y1="0" x2="0.85" y2="1">
        <stop stopColor="#e1ffdc"/><stop offset=".39" stopColor="#8cebb9"/>
        <stop offset=".7" stopColor="#43bf8c"/><stop offset="1" stopColor="#14654e"/>
      </linearGradient>
      <linearGradient id={id+'fibre'}>
        <stop stopColor="#affcd1" stopOpacity="0"/><stop offset=".31" stopColor="#affcd1" stopOpacity="0"/>
        <stop offset=".5" stopColor="#91ebba"/><stop offset=".78" stopColor="#ceffce"/><stop offset="1" stopColor="#ceffce" stopOpacity="0"/>
      </linearGradient>
      <radialGradient id={id+'sun'}>
        <stop stopColor="#ffdfa1" stopOpacity=".7"/><stop offset="1" stopColor="#ffc96e" stopOpacity="0"/>
      </radialGradient>
      <pattern id={id+'grain'} width="4" height="4" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r=".83" fill="#0a3d34"/>
      </pattern>
      <clipPath id={id+'cut'}><path transform="translate(130 41) scale(.225)" d={coast}/></clipPath>
    </defs>
    <g stroke={paint('fibre')} strokeWidth=".65" opacity=".34">
      <path d={threads}/>
    </g>
    <g transform="translate(250 191)">
      <circle r="187" stroke="#affcd1" strokeOpacity=".2" strokeDasharray="1 5.12" strokeWidth="3"/>
      <circle r="160" stroke="#affcd1" strokeOpacity=".17"/>
      <path d="M149 86 A172 172 0 1 1 149 -86" stroke={paint('land')} strokeWidth="1.6"/>
      <path d="M160 71l-2 22-9-8-12-2Z M160 -71l-2-22-9 8-12 2Z" fill="#a6f2cd"/>
      <circle className="opening-glow" cx="172" r="36" fill={paint('sun')}/>
      <circle cx="172" r="8" fill="#ffe0a0"/>
      <circle cx="172" r="15" stroke="#ffe0a0" strokeOpacity=".65"/>
    </g>
    <g clipPath={paint('cut')}>
      <rect x="130" y="40" width="231" height="314" fill={paint('land')}/>
      <rect x="130" y="40" width="231" height="314" fill={paint('grain')} opacity=".36"/>
      <path d={threads} stroke="#e6ffda" strokeWidth=".95" opacity=".7"/>
    </g>
    <path className="opening-trail" d="M-95 290 C125 220 65 125 236 212 S550 101 682 84" stroke={paint('fibre')} strokeWidth="2.5" pathLength="100" strokeDasharray="1 99" strokeLinecap="round"/>
  </svg>;
}

export function HomeNote({lang, exportsBar, go, atlas, method}) {
  const L=faireL(lang);
  const note=openingNote(lang);
  const links={
    geography:[
      [L('Explorer les corridors','Explore migration corridors',{ar:'استكشف ممرات الهجرة'}),()=>go('mobilites')],
      [L('Consulter les recensements','Explore censuses',{ar:'استكشف التعدادات'}),()=>go('sources')]
    ],
    rights:[
      [L('Consulter les textes africains','Read the African instruments',{ar:'راجع النصوص الأفريقية'}),()=>go('governance')]
    ],
    integration:[
      [L('Le soutien à la libre circulation','Support for free movement',{ar:'تأييد حرية التنقل'}),()=>atlas('opinion')],
      [L('Les difficultés de passage','Difficulties crossing borders',{ar:'صعوبات عبور الحدود'}),()=>atlas('frontieres')]
    ],
    knowledge:[
      [L('Méthode et grille de collecte','Methods and data collection template',{ar:'المنهج وشبكة جمع البيانات'}),method],
      [L('Vérifier une affirmation','Check a claim',{ar:'تحقق من ادعاء'}),()=>go('evidence')]
    ]
  };
  const jump=([label,action])=><button key={label} type="button" className="essay-jump" onClick={action}>
    {label}<ArrowRight size={16} aria-hidden="true"/>
  </button>;
  return <article id="note" className="home-essay" aria-labelledby="opening-title" tabIndex={-1}>
    <div className="essay-start">
      <div>
        <span className="essay-kicker">{note.label}</span>
        <h2 id="opening-title">{note.title}</h2>
        {exportsBar}
      </div>
      <p>{note.lead}</p>
    </div>
    {note.chapters.map(({id,title,paragraphs,refs})=>
      <section key={id} className="essay-chapter">
        <div className="essay-margin">
          <h2>{title}</h2>
          <div className="essay-actions print:hidden">
            {links[id].map(jump)}
          </div>
        </div>
        <div className="essay-text">
          {paragraphs.map(p=><p key={p}>{p}</p>)}
          <Sources lang={lang} items={refs}/>
        </div>
      </section>)}
  </article>;
}
