import React from 'react';
import {ArrowRight, ExternalLink} from 'lucide-react';
import {faireL} from './i18n/tr.js';
import {openingNote,readingGuide} from './data/openingNote.js';
import {moroccoComparison as ma,estimateReferences} from './data/estimationNote.js';
import {INTRA_AFRICAIN_UA as intra, SOURCE_MONDE} from './data/mondeData.js';
import {africaCountryPaths,AFRICA_VIEWBOX} from './africaMapPaths.js';
import './opening.css';
import DossierIndex from './DossierIndex.jsx';

const format=(value,lang,maximumFractionDigits=1)=>new Intl.NumberFormat(lang,{maximumFractionDigits}).format(value);
const percent=(value,lang)=>format(value,lang)+(lang==='fr'?' %':'%');
const million=(value,lang)=>format(value/1e6,lang)+(lang==='fr'?' M':'m');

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
    <figcaption><span className="opening-data-label">{L('Où vivent les migrants internationaux originaires des 54 pays ?','Where do international migrants from the 54 countries live?')}</span><span>{million(intra.partants,lang)} {L('de personnes','people')} · {intra.annee}</span></figcaption>
    <div className="opening-data-focus">
      <div className="opening-data-metric">
        <div className="opening-data-number"><span>{percent(intra.part,lang)}</span><span className="opening-data-trend">+{format(intra.part-intra.serie[0].part,lang)} {L('points depuis 2015','percentage points since 2015')}</span></div>
        <p>{L('résident dans un autre des 54 pays.','live in another of the 54 countries.')}</p>
      </div>
      <AfricaSilhouette />
    </div>
    <div className="opening-proportion" aria-hidden="true"><i style={{width:intra.part+'%'}}/><i style={{width:intra.partHorsContinent+'%'}}/></div>
    <div className="opening-data-legend"><div><b>{million(intra.dansUnAutreEtatUA,lang)}</b><span>{L('dans un autre des 54 pays','in another of the 54 countries')}</span></div><div><b>{million(intra.horsDuContinent,lang)}</b><span>{L('hors des 54 pays','outside the 54 countries')}</span></div></div>
    <div className="opening-data-caption"><a className="opening-data-source" href={SOURCE_MONDE.url} target="_blank" rel="noreferrer">{L('UN DESA 2024 · calcul AMH','UN DESA 2024 · AMH calculation')} <ExternalLink size={13} aria-hidden="true"/></a><span>{L('Origine : naissance ou, à défaut, citoyenneté. Ce stock ne compte ni les déplacements internes ni les passages répétés.','Origin: birth or, if unavailable, citizenship. This stock excludes internal movements and repeated crossings.')}</span><a className="opening-data-source opening-proof-link" href={L('/fr/verification/001','/en/evidence/001')}>{L('Vérifier le calcul','Verify the calculation')} <ArrowRight size={15} aria-hidden="true"/></a></div>
  </figure>;
}

// Analytical figures belong to the full note, not the landing payload.
const EvidenceFigure=React.lazy(()=>import('./ProjectEvidenceFigure.jsx'));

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

function HomeSourceExample({lang}){
  const L=faireL(lang);
  return <aside className="home-source-example" aria-labelledby="home-source-example-title">
    <h3 id="home-source-example-title">{L('Pourquoi deux chiffres pour le Maroc ?','Why two figures for Morocco?')}</h3>
    <dl>
      <div><dt>{L('Résidents de nationalité étrangère','Residents of foreign nationality')}</dt><dd>{format(ma.nationalityResidents,lang,0)}</dd><dd className="home-source-credit"><a href={estimateReferences[2].url}>{L('HCP · RGPH, 1er sept. 2024','HCP · census, 1 Sept. 2024')}</a></dd></div>
      <div><dt>{L('Migrants internationaux estimés','Estimated international migrants')}</dt><dd>{format(ma.undesaStock,lang,0)}</dd><dd className="home-source-credit"><a href={estimateReferences[1].url}>{L('UN DESA · 1er juillet 2024','UN DESA · 1 July 2024')}</a></dd></div>
    </dl>
    <p>{L('Le recensement national compte des résidents déclarant une nationalité étrangère. L’estimation internationale utilise une méthode harmonisée pour la comparaison entre pays. Dates, périmètres et ajustements diffèrent : l’écart ne démontre pas une sous-estimation.','The national census counts residents reporting a foreign nationality. The international estimate uses a harmonised method for comparing countries. Dates, coverage and adjustments differ: the gap does not establish undercounting.')}</p>
    <a className="home-source-case-link" href={L('/fr/atlas/maroc','/en/atlas/morocco')+'#national-observation-ma-census-0'}>{L('Consulter la fiche et la source','Consult the profile and source')} <ArrowRight size={14} aria-hidden="true"/></a>
  </aside>;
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
        <p>{note.home[0]}</p>
        <p>{note.home[1]}</p>
      </div>
      <HomeSourceExample lang={lang}/>
      <div className="home-audience">
        <h3>{L('À qui s’adresse le Hub ?','Who is the Hub for?')}</h3>
        <p>{note.home[2]}</p>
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
        {paragraphs.map((p,i)=><React.Fragment key={i}><p>{p}{cite(note.paragraphRefs[id][i])}</p>{i===({geography:0,rights:0,integration:1,knowledge:3}[id])&&<div id={id==='geography'?'framing-evidence-title':undefined} className="framing-evidence-item" tabIndex={id==='geography'?-1:undefined}><React.Suspense fallback={<p role="status" className="note-source">{L('Chargement du graphique…','Loading chart…')}</p>}><EvidenceFigure id={id} lang={lang} sources={<div className="framing-figure-ref">{cite(note.figureRefs[id],true)}</div>}/></React.Suspense></div>}</React.Fragment>)}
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
