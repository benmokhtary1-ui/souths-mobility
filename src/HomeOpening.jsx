import React from 'react';
import {ArrowRight, ExternalLink, Compass} from 'lucide-react';
import SectionSeal from './SectionSeal.jsx';
import {faireL} from './i18n/tr.js';
import {homeEditorial} from './data/homeEditorial.js';
import {readingGuide} from './data/projectGuide.js';
import {INTRA_AFRICAIN_UA as intra, SOURCE_MONDE} from './data/mondeData.js';
import {africaCountryPaths,AFRICA_VIEWBOX} from './africaMapPaths.js';
import './opening.css';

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

export function ReadingGuide({lang,long=false}){
  const guide=readingGuide(lang);
  const Tag=long?'h2':'h3';
  const inline=parts=>parts.map((part,j)=>Array.isArray(part)?<a key={j} href={guide.paths[part[0]]}>{part[1]}</a>:part);
  return <section id="reading-guide" className="project-reading-guide" aria-labelledby="reading-guide-title">
    <Tag id="reading-guide-title">{long?guide.title:<span id="parcours">{guide.title}</span>}</Tag>
    {long?<div className="guide-long-rows">{guide.long.map((parts,i)=><div className="guide-long-row" key={i}><h3>{guide.longHeadings[i]}</h3><p>{inline(parts)}</p></div>)}</div>:<>
      <p>{inline(guide.short[0])}</p>
      <ul className="reading-guide-lines">{guide.short.slice(1,-1).map(([[key,label],detail])=><li key={key}><a href={guide.paths[key]}><strong>{label}</strong><span>{detail.replace(/^\s*:\s*/,'')}</span><ArrowRight size={16} aria-hidden="true"/></a></li>)}</ul>
      <p>{inline(guide.short.at(-1))}</p>
    </>}
  </section>;
}

const HomeKeyFigures=React.lazy(()=>import('./HomeKeyFigures.jsx'));

// The landing page is deliberately an editorial introduction, not a dashboard.
// A single continuous project note opens the site. Its full analytical edition
// has a dedicated reading page rather than four nested controls on the landing.
export function HomeNote({lang,intro,exportsBar}){
  const L=faireL(lang),note=homeEditorial(lang);
  return <div className="home-landing">
    <header className="home-hero" aria-labelledby="home-title">
      <div className="home-hero-copy">
        <p className="home-eyebrow"><SectionSeal icon={Compass} className="amh-section-seal--small"/>{L('Recherche indépendante · 54 pays africains','Independent research · 54 African countries')}</p>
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
        <p>{note.proof.text} <a href={note.proof.url} target="_blank" rel="noreferrer" className="home-editorial-cite">{note.proof.label}</a></p>
        <p>{note.home[1]}</p>
      </div>
      <React.Suspense fallback={<p className="home-key-figures note-source" role="status">{L('Chargement des repères…','Loading key figures…')}</p>}><HomeKeyFigures lang={lang}/></React.Suspense>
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

