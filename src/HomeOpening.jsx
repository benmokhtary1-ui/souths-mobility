import React, {useId} from 'react';
import {ArrowDown, ArrowRight, ExternalLink} from 'lucide-react';
import {faireL} from './i18n/tr.js';
import {openingNote} from './data/openingNote.js';
import {INTRA_AFRICAIN_UA as intra, SOURCE_MONDE} from './data/mondeData.js';
import {scopeCountries} from './data/atlasScope.js';
import {voices} from './data/africanEvidence.js';
import {censusQuestionDepth, base2010} from './data/measurement.js';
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
  return <svg className="opening-relief" viewBox="-84 -64 1220 1560" aria-hidden="true" focusable="false">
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

// The landing page is deliberately an editorial introduction, not a dashboard.
// A single continuous project note opens the site. Its full analytical edition
// has a dedicated reading page rather than four nested controls on the landing.
export function HomeNote({lang,exportsBar}){
  const L=faireL(lang);
  const note=openingNote(lang);
  return <article id="note" className="project-intro" aria-labelledby="opening-title" tabIndex={-1}>
    <header className="project-intro-heading">
      <span className="essay-kicker">{L('Note de projet','Project note')}</span>
      <h2 id="opening-title">{note.title}</h2>
    </header>
    <div className="project-intro-copy">
      <div className="project-intro-text">{note.home.map((p,i)=><p key={i}>{p}{i===1&&<> <a className="framing-inline-source" href={SOURCE_MONDE.url} target="_blank" rel="noreferrer">(UN DESA, {intra.annee})</a></>}</p>)}</div>
      <a className="project-analysis-link" href={L('/fr/a-propos/note-de-projet','/en/about/project-note')}>{L('Le projet, son cadre et sa méthode','The project, its framing and method')}<ArrowRight size={17} aria-hidden="true"/></a>
    </div>
    {exportsBar}
  </article>;
}

export function ProjectAnalysis({lang,exportsBar}){
  const L=faireL(lang);
  const note=openingNote(lang);
  const references=note.referenceList;
  const refNumbers=Object.fromEntries(references.map((r,i)=>[r.id,i+1]));
  const cite=(ids=[])=>ids.length>0&&<span className="framing-cites" aria-label={L('Références','References')}>{ids.map(id=>{
    const ref=references.find(r=>r.id===id);
    return <a key={id} href={ref.url} target="_blank" rel="noreferrer" title={ref.label} aria-label={L('Référence ','Reference ')+refNumbers[id]+': '+ref.label}>{refNumbers[id]}</a>;
  })}</span>;
  return <article id="note" className="project-analysis framing-essay" aria-labelledby="full-note-title">
    <header className="project-intro-heading">
      <div className="framing-meta"><span className="essay-kicker">{L('African Mobility Hub · Note de cadrage','African Mobility Hub · Framing note')}</span><a href="#methode">{L('Accéder à la méthode','Go to method')}<ArrowDown size={14} aria-hidden="true"/></a></div>
      <h1 id="full-note-title">{note.title}</h1>
      <p className="project-lead">{note.lead}</p>
    </header>
    <div className="framing-copy">
      {note.orientation.map((p,i)=><p key={i}>{p}</p>)}
      {note.chapters.map(({id,title,paragraphs})=><div key={id} id={'story-'+id} className="framing-passage" aria-label={title}>
        <span id={'story-title-'+id} className="framing-anchor" aria-hidden="true"/>
        {paragraphs.map((p,i)=><p key={i}>{p}{cite(note.paragraphRefs[id][i])}</p>)}
      </div>)}
      <p className="framing-outlook">{L('Le projet s’inscrit notamment dans le prolongement des recherches doctorales de Yassine Ben Mokhtar,','The project builds in part on Yassine Ben Mokhtar’s doctoral research,')} <cite>Dynamiques multiniveaux du régime africain de gouvernance migratoire : principes, normes, règles et procédures à l’épreuve des pratiques de l’« entre-deux national »</cite> {L('(Université internationale de Rabat, 2026). Le Hub en élargit la perspective à la production, à la circulation et à l’usage public des connaissances sur les mobilités.','(International University of Rabat, 2026). The Hub extends that perspective to the production, circulation and public use of knowledge on mobility.')}</p>
    </div>
    <section className="framing-evidence-block" aria-labelledby="framing-evidence-title">
      <header><span className="essay-kicker">{L('Quatre regards complémentaires','Four complementary perspectives')}</span><h2 id="framing-evidence-title">{L('Le cadre à l’épreuve des faits','Testing the framing against evidence')}</h2></header>
      <div className="framing-evidence">
        {note.chapters.map(({id})=><div className="framing-evidence-item" key={id}><EvidenceFigure id={id} lang={lang}/><div className="framing-figure-ref">{L('Source','Source')}{cite(note.figureRefs[id])}</div></div>)}
      </div>
    </section>
    <section className="framing-references" aria-labelledby="framing-references-title">
      <h2 id="framing-references-title">{L('Références de la note','References for the note')}</h2>
      <ol>{references.map((r,i)=><li key={r.id}><a href={r.url} target="_blank" rel="noreferrer"><span>{r.label}</span><ExternalLink size={12} aria-hidden="true"/></a></li>)}</ol>
    </section>
    {exportsBar}
  </article>;
}
