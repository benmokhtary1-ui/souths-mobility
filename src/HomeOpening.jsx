import React from 'react';
import {ArrowRight, ExternalLink} from 'lucide-react';
import {faireL} from './i18n/tr.js';
import {openingNote,readingGuide} from './data/openingNote.js';
import {INTRA_AFRICAIN_UA as intra, SOURCE_MONDE} from './data/mondeData.js';
import {scopeCountries} from './data/atlasScope.js';
import {voices} from './data/africanEvidence.js';
import {censusQuestionDepth, base2010} from './data/measurement.js';
import {africaCountryPaths,AFRICA_VIEWBOX} from './africaMapPaths.js';
import './opening.css';
import DossierIndex from './DossierIndex.jsx';

const format=(value,lang,maximumFractionDigits=1)=>new Intl.NumberFormat(lang,{maximumFractionDigits}).format(value);
const percent=(value,lang)=>format(value,lang)+(lang==='fr'?' %':'%');
const million=(value,lang)=>format(value/1e6,lang)+(lang==='fr'?' M':'m');
const countryScope=scopeCountries('all');
const deposits=key=>countryScope.filter(c=>c.au_treaties[key]).length;

// Flat equal-area silhouette; it is decorative and carries no quantitative
// encoding. The continent remains continuous, without internal borders.
const africaSilhouette = Object.values(africaCountryPaths).join(' ');
function AfricaSilhouette() {
  return <svg className="opening-silhouette" viewBox={AFRICA_VIEWBOX} preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
    <path d={africaSilhouette} fill="#a9dbc1"/>
  </svg>;
}

// The note closes with a measured stock distribution, not a map of inferred flows.
export function OpeningArt({lang='fr'}) {
  const L=faireL(lang);
  return <figure className="opening-data" aria-label={L('Résidence des migrants internationaux originaires des 54 pays étudiés','Residence of international migrants from the 54 countries studied')}>
    <figcaption><span className="opening-data-label">{L('Migrants internationaux originaires des 54 pays étudiés','International migrants from the 54 countries studied')}</span><span>{million(intra.partants,lang)} {L('de personnes','people')} · {intra.annee}</span></figcaption>
    <div className="opening-data-focus">
      <div className="opening-data-metric">
        <div className="opening-data-number"><span>{percent(intra.part,lang)}</span><span className="opening-data-trend">+{format(intra.part-intra.serie[0].part,lang)} {L('points depuis 2015','percentage points since 2015')}</span></div>
        <p>{L('vivent dans un autre pays africain de ce périmètre.','live in another African country within this scope.')}</p>
      </div>
      <AfricaSilhouette />
    </div>
    <div className="opening-proportion" aria-hidden="true"><i style={{width:intra.part+'%'}}/><i style={{width:intra.partHorsContinent+'%'}}/></div>
    <div className="opening-data-legend"><div><b>{million(intra.dansUnAutreEtatUA,lang)}</b><span>{L('dans un autre des 54 pays','in another of the 54 countries')}</span></div><div><b>{million(intra.horsDuContinent,lang)}</b><span>{L('hors des 54 pays','outside the 54 countries')}</span></div></div>
    <div className="opening-data-caption"><a className="opening-data-source" href={SOURCE_MONDE.url} target="_blank" rel="noreferrer">{L('UN DESA 2024 · calcul AMH','UN DESA 2024 · AMH calculation')} <ExternalLink size={13} aria-hidden="true"/></a><span>{L('Origine : naissance ou, à défaut, citoyenneté. Stock de résidents, pas nombre de déplacements.','Origin: birth or, where unavailable, citizenship. Resident stock, not number of journeys.')}</span><a className="opening-data-source opening-proof-link" href={L('/fr/verification/001','/en/evidence/001')}>{L('Examiner ce chiffre','Examine this figure')} <ArrowRight size={15} aria-hidden="true"/></a></div>
  </figure>;
}

function EvidenceFigure({id,lang,sources}) {
  const L=faireL(lang);
  if(id==='geography') return <figure className="chapter-figure">
    <figcaption>{L('Part des migrants des 54 pays résidant dans un autre de ces pays','Share of migrants from the 54 countries living in another of them')} <span>2015–2024</span></figcaption>
    <div className="proof-rows">{intra.serie.map(r=><div className="proof-row" key={r.annee}>
      <div className="proof-row-label"><b>{r.annee}</b><strong>{percent(r.part,lang)}</strong></div>
      <div className="proof-track proof-track--split" aria-hidden="true"><i style={{width:r.part+'%'}}/><i style={{width:(100-r.part)+'%'}}/></div>
      <small>{million(r.intra,lang)} / {million(r.partants,lang)} {L('de personnes','people')}</small>
    </div>)}</div>
    <div className="proof-key"><span>{L('Dans les 54 pays étudiés','Within the 54-country scope')}</span><span>{L('Hors de ce périmètre','Outside this scope')}</span></div>
    <p className="proof-limit">{L('Stocks de personnes à trois dates. Les passages répétés et les mobilités de courte durée ne sont pas mesurés.','Stocks of people at three dates. Repeated crossings and short-term mobility are not measured.')}</p>
  {sources}</figure>;
  if(id==='rights') return <figure className="chapter-figure">
    <figcaption>{L('Conventions africaines de protection','African protection conventions')} <span>1969–2009</span></figcaption>
    <div className="proof-timeline"><div><b>1969</b><span>{L('Convention de l’OUA sur les réfugiés','OAU Refugee Convention')}</span><small>{L('Protection transfrontalière élargie','Broader cross-border protection')}</small></div><div><b>2009</b><span>{L('Convention de Kampala','Kampala Convention')}</span><small>{L('Protection des déplacés internes','Protection of internally displaced persons')}</small></div></div>
    <div className="proof-row"><div className="proof-row-label"><span>{L('Dépôts recensés pour Kampala','Recorded Kampala deposits')}</span><strong>{deposits('kampala')}/{countryScope.length}</strong></div><div className="proof-track" aria-hidden="true"><i style={{width:deposits('kampala')/countryScope.length*100+'%'}}/></div><small>{L('Liste UA du 8 juillet 2024','AU list dated 8 July 2024')}</small></div>
    <p className="proof-limit">{L('Le dépôt documente un engagement juridique, pas l’accès effectif à la protection.','A deposit documents a legal commitment, not effective access to protection.')}</p>
  {sources}</figure>;
  if(id==='integration') return <figure className="chapter-figure">
    <figcaption>{L('Opinions et engagements pour la libre circulation','Views and commitments on free movement')} <span>2023 · 2024–2025</span></figcaption>
    <div className="proof-rows">
      {[[L('Soutiennent la libre circulation régionale','Support regional free movement'),56],[L('Jugent difficile le passage pour travailler ou commercer','Find crossing for work or trade difficult'),63]].map(([label,value])=><div className="proof-row" key={label}><div className="proof-row-label"><span>{label}</span><strong>{percent(value,lang)}</strong></div><div className="proof-track" aria-hidden="true"><i style={{width:value+'%'}}/></div></div>)}
      <small>Afrobarometer · {Object.keys(voices).length} {L('pays','countries')}</small>
    </div>
    <div className="proof-threshold"><div className="proof-row-label"><span>{L('Protocole de libre circulation · dépôts','Free Movement Protocol · deposits')}</span><strong>{deposits('free_movement')}/15</strong></div><div className="proof-ticks" aria-hidden="true">{Array.from({length:15},(_,i)=><i key={i} data-filled={i<deposits('free_movement')}/>)}</div><small>{L('Liste UA du 8 août 2023 · seuil d’entrée en vigueur','AU list dated 8 August 2023 · entry-into-force threshold')}</small></div>
    <p className="proof-limit">{L('Deux questions d’enquête distinctes ; aucune inférence individuelle. Les accords régionaux peuvent déjà conférer des droits.','Two distinct survey questions; no individual-level inference. Regional agreements may already confer rights.')}</p>
  {sources}</figure>;
  const rows=censusQuestionDepth.filter(r=>['citizenship','birth','arrival','reason'].includes(r.key));
  return <figure className="chapter-figure">
    <figcaption>{L('Questions migratoires dans les recensements','Migration questions in census questionnaires')} <span>{base2010} {L('dossiers · cycle 2010','records · 2010 round')}</span></figcaption>
    <div className="proof-rows">{rows.map(r=><div className="proof-row" key={r.key}><div className="proof-row-label"><span>{r.label[lang]||r.label.fr}</span><strong>{r.states}/{base2010}</strong></div><div className="proof-track" aria-hidden="true"><i style={{width:r.pctRound+'%'}}/></div></div>)}</div>
    <small>{L('Compilation Y. Ben Mokhtar (2024) d’après l’UNSD · calcul AMH','Y. Ben Mokhtar compilation (2024) from UNSD · AMH calculation')}</small>
    <p className="proof-limit">{L('Une question présente ne prouve ni l’exhaustivité des réponses ni la qualité du codage.','The presence of a question establishes neither response completeness nor coding quality.')}</p>
  {sources}</figure>;
}

function ReadingGuide({lang,long=false}){
  const guide=readingGuide(lang);
  const Tag=long?'h2':'h3';
  const inline=parts=>parts.map((part,j)=>Array.isArray(part)?<a key={j} href={guide.paths[part[0]]}>{part[1]}</a>:part);
  return <section id="reading-guide" className="project-reading-guide" aria-labelledby="reading-guide-title">
    <Tag id="reading-guide-title">{long?guide.title:<span id="parcours">{guide.title}</span>}</Tag>
    {long?guide.long.map((parts,i)=><p key={i}>{inline(parts)}</p>):<>
      <p>{inline(guide.short[0])}</p>
      <ul className="reading-guide-lines">{guide.short.slice(1,-1).map(([[key,label],detail])=><li key={key}><a href={guide.paths[key]}><strong>{label}</strong><span>{detail.replace(/^\s*:\s*/,'')}</span><ArrowRight size={16} aria-hidden="true"/></a></li>)}</ul>
      <p>{inline(guide.short.at(-1))}</p>
    </>}
  </section>;
}

// The landing page is deliberately an editorial introduction, not a dashboard.
// A single continuous project note opens the site. Its full analytical edition
// has a dedicated reading page rather than four nested controls on the landing.
export function HomeNote({lang,intro,exportsBar}){
  const L=faireL(lang),note=openingNote(lang);
  return <div className="home-landing">
    <header className="home-hero" aria-labelledby="home-title">
      <div className="home-hero-copy">
        <p className="home-eyebrow">{L('Recherche indépendante · 54 pays africains','Independent research · 54 African countries')}</p>
        <h1 id="home-title">{intro.title} <span>{intro.highlight}</span></h1>
        <p className="project-intro-teaser">{intro.desc}</p>
        <div className="home-hero-actions">
          <a href={L('/fr/atlas','/en/atlas')} className="home-primary">{L('Explorer l’Atlas','Explore the Atlas')} <ArrowRight size={19} aria-hidden="true"/></a>
          <a className="project-guide-jump" href="#reading-guide">{L('Comment utiliser le Hub','How to use the Hub')}</a>
        </div>
      </div>
      <div className="home-proof"><OpeningArt lang={lang}/></div>
    </header>
    <article id="note" className="home-project-note" aria-labelledby="opening-title" tabIndex={-1}>
      <div className="project-intro-text">
        <span className="essay-kicker">{L('Note de projet','Project note')}</span>
        <h2 id="opening-title">{note.title}</h2>
        <p>{note.home[1]}</p>
        <p>{note.lead}</p>
        <a className="project-analysis-link" href={L('/fr/a-propos/note-de-projet','/en/about/project-note')}>{L('Lire la note de projet complète','Read the full project note')} <ArrowRight size={17} aria-hidden="true"/></a>
      </div>
      <ReadingGuide lang={lang}/>
    </article>
    {exportsBar}
  </div>;
}

export function ProjectAnalysis({lang,exportsBar}){
  const L=faireL(lang);
  const note=openingNote(lang);
  const references=note.referenceList;
  const refNumbers=Object.fromEntries(references.map((r,i)=>[r.id,i+1]));
  const cite=(ids=[],labels=false)=>ids.length>0&&<span className={labels?'framing-figure-sources':'framing-cites'} aria-label={L('Références','References')}>{ids.map(id=>{
    const ref=references.find(r=>r.id===id);
    return <a key={id} href={ref.url} target="_blank" rel="noreferrer" title={ref.label} aria-label={L('Référence ','Reference ')+refNumbers[id]+': '+ref.label}>{labels?refNumbers[id]+'. '+ref.label:refNumbers[id]}</a>;
  })}</span>;
  return <article id="note" className="project-analysis framing-essay" aria-labelledby="full-note-title">
    <header className="project-intro-heading">
      <div className="framing-meta"><span className="essay-kicker">{L('African Mobility Hub · Note de cadrage','African Mobility Hub · Framing note')}</span></div>
      <h1 id="full-note-title">{note.title}</h1>
      <p className="project-lead">{note.lead}</p>
      <DossierIndex lang={lang} items={[
        ['reading-guide','Utiliser le Hub','Using the Hub'],
        ['story-title-geography','Analyse et repères','Analysis and evidence'],
        ['framing-references-title','Références','References'],
        ['telechargements','Téléchargements','Downloads']
      ]}/>
    </header>
    <div className="framing-copy">
      <ReadingGuide lang={lang} long/>
      {note.orientation.map((p,i)=><p key={i}>{p}</p>)}
      {note.chapters.map(({id,title,paragraphs})=><div key={id} id={'story-'+id} className="framing-passage" aria-label={title}>
        <h2 id={'story-title-'+id} className="framing-anchor framing-passage-title">{title}</h2>
        {paragraphs.map((p,i)=><React.Fragment key={i}><p>{p}{cite(note.paragraphRefs[id][i])}</p>{i===({geography:0,rights:0,integration:1,knowledge:3}[id])&&<div id={id==='geography'?'framing-evidence-title':undefined} className="framing-evidence-item" tabIndex={id==='geography'?-1:undefined}><EvidenceFigure id={id} lang={lang} sources={<div className="framing-figure-ref">{cite(note.figureRefs[id],true)}</div>}/></div>}</React.Fragment>)}
      </div>)}
      <p className="framing-outlook">{L('Le projet s’inscrit notamment dans le prolongement des recherches doctorales de Yassine Ben Mokhtar,','The project builds in part on Yassine Ben Mokhtar’s doctoral research,')} <cite>Dynamiques multiniveaux du régime africain de gouvernance migratoire : Principes, normes, règles et procédures à l’épreuve de l’entre-deux national</cite> {L('(Université internationale de Rabat, 2026). Le Hub en élargit la perspective à la production, à la circulation et à l’usage public des connaissances sur les mobilités.','(International University of Rabat, 2026). The Hub extends that perspective to the production, circulation and public use of knowledge on mobility.')}</p>
    </div>
    <section className="framing-references" aria-labelledby="framing-references-title">
      <h2 id="framing-references-title">{L('Références de la note','References for the note')}</h2>
      <ol>{references.map((r,i)=><li key={r.id}><a href={r.url} target="_blank" rel="noreferrer"><span>{r.label}</span><ExternalLink size={12} aria-hidden="true"/></a></li>)}</ol>
    </section>
    {exportsBar}
  </article>;
}
