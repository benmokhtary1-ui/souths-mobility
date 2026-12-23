import React, {useEffect,useState,useId} from 'react';
import {ArrowRight, ArrowDown, ExternalLink} from 'lucide-react';
import {faireL} from './i18n/tr.js';
import {openingNote} from './data/openingNote.js';
import {INTRA_AFRICAIN_UA as intra, SOURCE_MONDE} from './data/mondeData.js';
import {scopeCountries} from './data/atlasScope.js';
import {voices} from './data/africanEvidence.js';
import {censusQuestionDepth, base2010} from './data/measurement.js';
import Sources from './Sources.jsx';
import {africaCountryPaths} from './africaMapPaths.js';
import './opening.css';

const format=(value,lang,maximumFractionDigits=1)=>new Intl.NumberFormat(lang,{maximumFractionDigits}).format(value);
const percent=(value,lang)=>format(value,lang)+(lang==='fr'?' %':'%');
const million=(value,lang)=>format(value/1e6,lang)+(lang==='fr'?' M':'m');
const countryScope=scopeCountries('all');
const deposits=key=>countryScope.filter(c=>c.au_treaties[key]).length;

// A single continuous, decorative silhouette from the same equal-area paths
// used by the Atlas. Uniform extruded layers describe a material object, not
// geographic elevation, routes or a quantitative map. No internal borders.
const africaSilhouette = Object.values(africaCountryPaths).join(' ');
function AfricaRelief() {
  const id = useId();
  return <svg className="opening-relief" viewBox="-90 -65 1210 1515" aria-hidden="true" focusable="false">
    <defs>
      <path id={`${id}-shape`} d={africaSilhouette}/>
      <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#f5cc84"/><stop offset=".46" stopColor="#a26936"/><stop offset="1" stopColor="#593822"/>
      </linearGradient>
      <linearGradient id={`${id}-face`} x1=".16" y1="0" x2=".85" y2="1">
        <stop stopColor="#b8eac8"/><stop offset=".31" stopColor="#66bda0"/><stop offset=".68" stopColor="#27755e"/><stop offset="1" stopColor="#184536"/>
      </linearGradient>
      <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2=".7">
        <stop stopColor="#fff9dd" stopOpacity=".36"/><stop offset=".34" stopColor="#fff9dd" stopOpacity="0"/>
        <stop offset=".58" stopColor="#f8e0a3" stopOpacity=".15"/><stop offset=".8" stopColor="#fff9dd" stopOpacity="0"/>
      </linearGradient>
    </defs>
    <g className="opening-relief-body">
      <use href={`#${id}-shape`} transform="translate(46 55)" fill="#050f0b" opacity=".85"/>
      <use href={`#${id}-shape`} transform="translate(36 43)" fill={`url(#${id}-edge)`}/>
      <use href={`#${id}-shape`} transform="translate(25 31)" fill={`url(#${id}-edge)`}/>
      <use href={`#${id}-shape`} transform="translate(12 15)" fill={`url(#${id}-edge)`}/>
      <use href={`#${id}-shape`} fill={`url(#${id}-face)`}/>
      <use href={`#${id}-shape`} fill={`url(#${id}-sheen)`}/>
    </g>
  </svg>;
}

// The hero is a measured stock distribution, not a map of inferred flows.
export function OpeningArt({lang='fr'}) {
  const L=faireL(lang);
  return <figure className="opening-data" aria-label={L('Résidence des migrants internationaux originaires des 54 pays étudiés','Residence of international migrants from the 54 countries studied')}>
    <figcaption><span className="opening-data-label">{L('UNE AFRIQUE EN MOUVEMENT','AFRICA IN MOTION')}</span><span>{intra.annee} · UN DESA</span></figcaption>
    <div className="opening-data-focus">
      <div className="opening-data-metric">
        <div className="opening-data-number"><span>{percent(intra.part,lang)}</span><span className="opening-data-trend">+{format(intra.part-intra.serie[0].part,lang)} {L('points depuis 2015','percentage points since 2015')}</span></div>
        <p>{L('des migrants internationaux originaires des 54 pays étudiés vivent dans un autre de ces pays.','of international migrants from the 54 countries studied live in another of those countries.')}</p>
      </div>
      <AfricaRelief />
    </div>
    <div className="opening-proportion" aria-hidden="true"><i style={{width:intra.part+'%'}}/><i style={{width:intra.partHorsContinent+'%'}}/></div>
    <div className="opening-data-legend"><div><b>{million(intra.dansUnAutreEtatUA,lang)}</b><span>{L('dans le périmètre africain','within the African scope')}</span></div><div><b>{million(intra.horsDuContinent,lang)}</b><span>{L('hors de ce périmètre','outside this scope')}</span></div></div>
    <a className="opening-data-source" href={SOURCE_MONDE.url} target="_blank" rel="noreferrer">{L('Calcul AMH · matrice origine–résidence · stock, non flux','AMH calculation · origin–residence matrix · stock, not flows')} <ExternalLink size={13} aria-hidden="true"/></a>
  </figure>;
}

function EvidenceFigure({id,lang}) {
  const L=faireL(lang);
  if(id==='geography') return <figure className="chapter-figure">
    <figcaption>{L('Une majorité intra-africaine','A majority within Africa')} <span>2015–2024</span></figcaption>
    <div className="proof-rows">{intra.serie.map(r=><div className="proof-row" key={r.annee}>
      <div className="proof-row-label"><b>{r.annee}</b><strong>{percent(r.part,lang)}</strong></div>
      <div className="proof-track proof-track--split" aria-hidden="true"><i style={{width:r.part+'%'}}/><i style={{width:(100-r.part)+'%'}}/></div>
      <small>{million(r.intra,lang)} / {million(r.partants,lang)}</small>
    </div>)}</div>
    <div className="proof-key"><span>{L('Dans les 54 pays étudiés','Within the 54-country scope')}</span><span>{L('Hors de ce périmètre','Outside this scope')}</span></div>
    <p className="proof-limit">{L('Stocks de personnes à trois dates. Les passages répétés et les mobilités de courte durée ne sont pas mesurés.','Stocks of people at three dates. Repeated crossings and short-term mobility are not measured.')}</p>
  </figure>;
  if(id==='rights') return <figure className="chapter-figure">
    <figcaption>{L('Un patrimoine normatif africain','An African normative legacy')} <span>1969–2009</span></figcaption>
    <div className="proof-timeline"><div><b>1969</b><span>{L('Convention de l’OUA sur les réfugiés','OAU Refugee Convention')}</span><small>{L('Protection transfrontalière élargie','Broader cross-border protection')}</small></div><div><b>2009</b><span>{L('Convention de Kampala','Kampala Convention')}</span><small>{L('Protection des déplacés internes','Protection of internally displaced persons')}</small></div></div>
    <div className="proof-row"><div className="proof-row-label"><span>{L('Dépôts recensés pour Kampala','Recorded Kampala deposits')}</span><strong>{deposits('kampala')}/{countryScope.length}</strong></div><div className="proof-track" aria-hidden="true"><i style={{width:deposits('kampala')/countryScope.length*100+'%'}}/></div><small>{L('Liste UA du 8 juillet 2024','AU list dated 8 July 2024')}</small></div>
    <p className="proof-limit">{L('Le dépôt documente un engagement juridique, pas l’accès effectif à la protection.','A deposit documents a legal commitment, not effective access to protection.')}</p>
  </figure>;
  if(id==='integration') return <figure className="chapter-figure">
    <figcaption>{L('L’ambition et l’expérience','Ambition and experience')} <span>2024–2025</span></figcaption>
    <div className="proof-rows">
      {[[L('Soutiennent la libre circulation régionale','Support regional free movement'),56],[L('Jugent difficile le passage pour travailler ou commercer','Find crossing for work or trade difficult'),63]].map(([label,value])=><div className="proof-row" key={label}><div className="proof-row-label"><span>{label}</span><strong>{percent(value,lang)}</strong></div><div className="proof-track" aria-hidden="true"><i style={{width:value+'%'}}/></div></div>)}
      <small>Afrobarometer · {Object.keys(voices).length} {L('pays','countries')}</small>
    </div>
    <div className="proof-threshold"><div className="proof-row-label"><span>{L('Protocole de libre circulation · dépôts','Free Movement Protocol · deposits')}</span><strong>{deposits('free_movement')}/15</strong></div><div className="proof-ticks" aria-hidden="true">{Array.from({length:15},(_,i)=><i key={i} data-filled={i<deposits('free_movement')}/>)}</div><small>{L('Liste UA du 8 août 2023 · seuil d’entrée en vigueur','AU list dated 8 August 2023 · entry-into-force threshold')}</small></div>
    <p className="proof-limit">{L('Deux questions d’enquête distinctes ; aucune inférence individuelle. Les accords régionaux peuvent déjà conférer des droits.','Two distinct survey questions; no individual-level inference. Regional agreements may already confer rights.')}</p>
  </figure>;
  const rows=censusQuestionDepth.filter(r=>['citizenship','birth','arrival','reason'].includes(r.key));
  return <figure className="chapter-figure">
    <figcaption>{L('Ce que les recensements demandent','What censuses ask')} <span>{base2010} {L('dossiers · cycle 2010','records · 2010 round')}</span></figcaption>
    <div className="proof-rows">{rows.map(r=><div className="proof-row" key={r.key}><div className="proof-row-label"><span>{r.label[lang]||r.label.fr}</span><strong>{r.states}/{base2010}</strong></div><div className="proof-track" aria-hidden="true"><i style={{width:r.pctRound+'%'}}/></div></div>)}</div>
    <small>{L('Compilation Y. Ben Mokhtar (2024) d’après l’UNSD · calcul AMH','Y. Ben Mokhtar compilation (2024) from UNSD · AMH calculation')}</small>
    <p className="proof-limit">{L('Une question présente ne prouve ni l’exhaustivité des réponses ni la qualité du codage.','The presence of a question establishes neither response completeness nor coding quality.')}</p>
  </figure>;
}

export function HomeNote({lang, exportsBar, go, atlas, method}) {
  const L=faireL(lang);
  const note=openingNote(lang);
  const ids=note.chapters.map(c=>c.id);
  const fromHash=()=>typeof window!=='undefined'?(window.location.hash.match(/^#story-(?:title-)?(geography|rights|integration|knowledge)$/)?.[1]||''):'';
  const [active,setActive]=useState(()=>ids.includes(fromHash())?fromHash():'geography');
  useEffect(()=>{
    const onHash=()=>{const id=fromHash();if(['geography','rights','integration','knowledge'].includes(id))setActive(id);};
    window.addEventListener('hashchange',onHash);
    return()=>window.removeEventListener('hashchange',onHash);
  },[]);
  const sectionNames={geography:L('Géographie','Geography'),rights:L('Normes','Norms'),integration:L('Pratiques','Practice'),knowledge:L('Connaissances','Knowledge')};
  const leads={
    geography:L('Les circulations africaines dessinent des espaces sociaux et économiques que les frontières politiques ne suffisent pas à décrire. Elles invitent à penser l’intégration à partir de ces réalités.','African mobility shapes social and economic spaces that national boundaries cannot fully describe. It invites us to understand integration through these realities.'),
    rights:L('Les institutions africaines ont élaboré des instruments de protection qui répondent à des réalités propres au continent. Leur portée dépend aussi du droit national et de l’accès aux droits.','African institutions have developed protection instruments addressing the continent’s own realities. Their reach also depends on national law and access to rights.'),
    integration:L('L’intégration avance par des engagements communs dont les États négocient, traduisent ou parfois suspendent la portée. Elle demeure inégale et se manifeste jusque dans les décisions administratives.','Integration advances through shared commitments whose reach states negotiate, translate or sometimes suspend. It remains uneven, taking shape in everyday administrative decisions.'),
    knowledge:L('Les données participent à la définition des priorités migratoires. La capacité de l’Afrique à produire ses propres catégories compte, autant que les conditions de leur collecte, de leur financement et de leur usage.','Data help shape migration priorities. Africa’s capacity to develop its own categories matters, as do the conditions under which data are collected, funded and used.')
  };
  const links={
    geography:[[L('Explorer les corridors','Explore migration corridors'),()=>go('mobilites')],[L('Consulter les recensements','Explore censuses'),()=>go('sources')]],
    rights:[[L('Consulter les textes africains','Read the African instruments'),()=>go('governance')]],
    integration:[[L('Le soutien à la libre circulation','Support for free movement'),()=>atlas('opinion')],[L('Les difficultés de passage','Difficulties crossing borders'),()=>atlas('frontieres')]],
    knowledge:[[L('Sources et recensements','Sources and censuses'),()=>go('sources')],[L('Vérifier une affirmation','Check a claim'),()=>go('evidence')]]
  };
  const jump=([label,action])=><button key={label} type="button" className="essay-jump" onClick={action}>{label}<ArrowRight size={16} aria-hidden="true"/></button>;
  return <article id="note" className="home-essay" aria-labelledby="opening-title" tabIndex={-1}>
    <div className="essay-start mission-intro">
      <div><span className="essay-kicker">{note.label}</span><h2 id="opening-title">{note.title}</h2></div><p>{note.lead}</p>
    </div>
    {exportsBar}
    <div className="perspectives-intro">
      <h3>{L('La note en quatre angles','Four perspectives in this note')}</h3>
      <p>{L('Les réalités africaines, leurs normes, leurs pratiques et leurs savoirs.','African realities, their norms, practices and knowledge.')}</p>
    </div>
    <nav className="opening-index" aria-label={L('Quatre perspectives à explorer','Four perspectives to explore')}>
      {note.chapters.map(({id})=><button type="button" key={id} aria-controls={'story-'+id} aria-pressed={active===id} onClick={()=>setActive(id)}><strong>{sectionNames[id]}</strong><ArrowDown size={14} aria-hidden="true"/></button>)}
    </nav>
    {note.chapters.map(({id,title,paragraphs,refs})=><section key={id} id={'story-'+id} className="essay-chapter narrative-chapter" data-inactive={active!==id?'true':'false'} aria-labelledby={'story-title-'+id}>
      <div className="narrative-copy">
        <span className="chapter-no">{sectionNames[id]}</span>
        <h2 id={'story-title-'+id} tabIndex={-1}>{title}</h2>
        <p className="chapter-lead">{leads[id]}</p>
        {id==='integration'&&<p className="chapter-concept">{L('L’entre-deux national : l’espace où les engagements communs sont retravaillés par les souverainetés, les capacités et les arbitrages nationaux.','The national in-between: where shared commitments are reshaped by national sovereignty, capacity and political choices.')}</p>}
      </div>
      <EvidenceFigure id={id} lang={lang}/>
      <div className="narrative-detail"><Sources lang={lang} items={refs}/><div className="essay-actions print:hidden">{links[id].slice(0,1).map(jump)}</div><details className="chapter-reading"><summary>{L('Lire l’analyse complète','Read the full analysis')}</summary><div>{paragraphs.map(p=><p key={p}>{p}</p>)}</div><div className="essay-actions print:hidden">{links[id].slice(1).map(jump)}</div></details></div>
    </section>)}
    <div className="perspective-continuation print:hidden">
      <span>{L('Perspective','Perspective')} {ids.indexOf(active)+1} / {ids.length}</span>
      {ids.indexOf(active)<ids.length-1
        ? <button type="button" onClick={()=>{const next=ids[ids.indexOf(active)+1];setActive(next);requestAnimationFrame(()=>{const heading=document.getElementById('story-title-'+next);heading?.focus({preventScroll:true});heading?.scrollIntoView({block:'start',behavior:'instant'});});}}>{L('Suivante','Next')}{' · '}{sectionNames[ids[ids.indexOf(active)+1]]}<ArrowRight size={17} aria-hidden="true"/></button>
        : <button type="button" onClick={()=>go('evidence')}>{L('Mettre les affirmations à l’épreuve','Examine the claims')}<ArrowRight size={17} aria-hidden="true"/></button>}
      <button type="button" onClick={method}>{L('Sources et méthode','Sources and method')}<ArrowRight size={16} aria-hidden="true"/></button>
    </div>
    <details className="editorial-depth opening-context">
      <summary>{L('Le cadre de lecture · connaître, comprendre, agir','The analytical approach · know, understand, act')}</summary>
    <div className="mission-arguments">
      {note.orientation.map((para,i)=><section key={i}>
        <h3>{[L('Une connaissance qui existe','Knowledge that exists'),L('Des réalités situées','Situated realities'),L('Des réponses propres aux contextes','Context-sensitive responses')][i]}</h3>
        <p>{para}</p>
      </section>)}
      <Sources lang={lang} items={note.orientationRefs}/>
    </div>
    </details>
  </article>;
}
