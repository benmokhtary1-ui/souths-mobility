import React from 'react';
import OptionalSectionBoundary,{BlockUnavailable} from './OptionalSectionBoundary.jsx';
import {ArrowRight, ExternalLink, Database, Map as MapIcon, GitMerge, Landmark, BookOpen} from 'lucide-react';
import SourceStrip from './SourceStrip.jsx';
import MenuSheet from './MenuSheet.jsx';
import {countryChoices} from './data/countryChoices.js';
import SectionSeal from './SectionSeal.jsx';
import {faireL} from './i18n/tr.js';
import {homeEditorial} from './data/homeEditorial.js';
import {readingGuide} from './data/projectGuide.js';
import {INTRA_AFRICAIN_UA as intra, SOURCE_MONDE} from './data/mondeData.js';
import {coverImage,coverWidth,coverHeight} from './data/homeCover.js';
import {nationalTotals} from './data/nationalMapIndex.js';
import './opening.css';
import {WORLD_CONTEXT,share} from './data/globalContext.js';
import DestinationDistribution from './DestinationDistribution.jsx';

const format=(value,lang,maximumFractionDigits=1)=>new Intl.NumberFormat(lang,{maximumFractionDigits}).format(value);
const percent=(value,lang)=>format(value,lang)+(lang==='fr'?' %':'%');
const million=(value,lang)=>format(value/1e6,lang)+(lang==='fr'?' M':'m');

export function OpeningArt({lang='fr'}) {
  const L=faireL(lang);
  return <figure className="opening-data" aria-label={L('Résidence des migrants internationaux originaires des 54 pays africains étudiés','Residence of international migrants from the 54 African countries studied')}>
    <figcaption><span className="opening-data-label">{L('Où résident les migrants internationaux originaires des 54 pays africains ?','Where do international migrants from the 54 African countries live?')}</span><span>{L('Mi-','Mid-')}{intra.annee}</span></figcaption>
    <p className="opening-scope-context">{L(`Parmi les ${format(WORLD_CONTEXT.migration.world/1e6,lang)} millions de migrants internationaux dans le monde, ${format(WORLD_CONTEXT.migration.origin/1e6,lang)} millions sont originaires des 54 pays africains étudiés (${percent(share(WORLD_CONTEXT.migration.origin,WORLD_CONTEXT.migration.world),lang)}).`,`Of ${format(WORLD_CONTEXT.migration.world/1e6,lang)} million international migrants worldwide, ${format(WORLD_CONTEXT.migration.origin/1e6,lang)} million originate in the 54 African countries studied (${percent(share(WORLD_CONTEXT.migration.origin,WORLD_CONTEXT.migration.world),lang)}).`)}</p>
    <div className="opening-data-focus">
      <div className="opening-data-metric">
        <div className="opening-data-number"><span>{percent(intra.part,lang)}</span></div>
        <p>{L('de ces personnes résident dans un autre pays africain du périmètre.','of this group live in another African country within the scope.')}</p>
      </div>
    </div>
    <div className="opening-proportion" aria-hidden="true"><i style={{width:intra.part+'%'}}/><i style={{width:intra.partHorsContinent+'%'}}/></div>
    <div className="opening-data-legend"><div><b>{million(intra.dansUnAutreEtatUA,lang)}</b><span>{L('dans un autre de ces pays','in another of these countries')}</span></div><div><b>{million(intra.horsDuContinent,lang)}</b><span>{L('hors de ces pays','outside these countries')}</span></div></div>
    <DestinationDistribution lang={lang} compact omitIntra light showBase={false}/>
    <div className="opening-history" aria-label={L('Part résidant dans un autre des 54 pays africains, par millésime','Share living in another of the 54 African countries, by reference year')}>
      <div className="opening-history-heading"><span>{L('Part intra-africaine','Intra-African share')}</span><span className="opening-data-trend">+{format(intra.part-intra.serie[0].part,lang)} {L('points depuis 2015','percentage points since 2015')}</span></div>
      <div className="opening-history-points">{intra.serie.map((d,i)=><div key={d.annee} data-latest={i===intra.serie.length-1}><span>{d.annee}</span><strong>{percent(d.part,lang)}</strong><div className="opening-history-mini" aria-hidden="true"><i style={{width:d.part+'%'}}/></div></div>)}</div>
    </div>
    <div className="opening-data-caption"><a className="opening-data-source" href={SOURCE_MONDE.url} target="_blank" rel="noreferrer">{L('UN DESA 2024 · calcul AMH','UN DESA 2024 · AMH calculation')} <ExternalLink size={13} aria-hidden="true"/></a><span>{L('Origine : naissance ou, à défaut, citoyenneté. Ce stock ne compte ni les déplacements internes ni les passages répétés.','Origin: birth or, if unavailable, citizenship. This stock excludes internal movements and repeated crossings.')}</span><a className="opening-data-source opening-proof-link" href={L('/fr/verification/001','/en/evidence/001')}>{L('Vérifier le calcul','Verify the calculation')} <ArrowRight size={15} aria-hidden="true"/></a></div>
  </figure>;
}

export function ReadingGuide({lang,long=false}){
  const guide=readingGuide(lang);
  const Tag='h2';
  const guideIcons={evidence:Database,atlas:MapIcon,corridors:GitMerge,governance:Landmark,about:BookOpen,method:BookOpen};
  const inline=parts=>parts.map((part,j)=>Array.isArray(part)?<a key={j} href={guide.paths[part[0]]}>{part[1]}</a>:part);
  return <section id="reading-guide" className="project-reading-guide" aria-labelledby="reading-guide-title">
    <Tag id="reading-guide-title">{long?guide.title:<span id="parcours">{guide.title}</span>}</Tag>
    {long?<div className="guide-long-rows">{guide.long.map((parts,i)=><div className="guide-long-row" key={i}><h3>{guide.longHeadings[i]}</h3><p>{inline(parts)}</p></div>)}</div>:<>
      <p>{inline(guide.short[0])}</p>
      <ul className="reading-guide-lines">{guide.short.slice(1,-1).map(([[key,label],detail])=><li key={key}><a href={guide.paths[key]}><span className="home-guide-mark"><SectionSeal icon={guideIcons[key]} className="amh-section-seal--small"/></span><strong>{label}</strong><span className="home-guide-description">{detail.replace(/^\s*:\s*/,'')}</span><ArrowRight size={16} aria-hidden="true"/></a></li>)}</ul>
      <p>{inline(guide.short.at(-1))}</p>
    </>}
  </section>;
}

const HomeKeyFigures=React.lazy(()=>import('./HomeKeyFigures.jsx'));

// The landing page is deliberately an editorial introduction, not a dashboard.
// A single continuous project note opens the site. Its full analytical edition
// has a dedicated reading page rather than four nested controls on the landing.
export function HomeNote({lang,intro,exportsBar,onCountry}){
  const L=faireL(lang),note=homeEditorial(lang);
  const countries=React.useMemo(()=>countryChoices(lang),[lang]);
  return <div className="home-landing home-editorial-spread">
    <header className="amh-cover" aria-labelledby="home-title">
      <div className="home-masthead">
        <div className="cover-brand">{intro.badge}</div>
        <h1 id="home-title">{intro.title} <span>{intro.highlight}</span></h1>
      </div>
      <img className="cover-continent" src={coverImage} width={coverWidth} height={coverHeight} alt="" fetchPriority="high"/>
      <div className="cover-copy">
        <p className="project-intro-teaser">{intro.desc}</p>
        <div className="cover-actions">
          <a href={L('/fr/atlas','/en/atlas')} className="home-primary">{L('Explorer l’Atlas','Explore the Atlas')} <ArrowRight size={18} aria-hidden="true"/></a>
          <MenuSheet kind="home-country" lang={lang} items={countries} onChoose={onCountry}
            title={L('Choisir une fiche pays','Choose a country profile')}
            subtitle={L('Atlas · 54 pays africains','Atlas · 54 African countries')}
            label={L('Fiches pays','Country profiles')}
            searchLabel={L('Nom du pays ou code ISO','Country name or ISO code')}/>
        </div>
      </div>
    </header>
    <div className="cover-rail">
      <a href={L('/fr/donnees/sources#national-sources','/en/data/sources#national-sources')}><Database size={16} aria-hidden="true"/>{L('Sources nationales','National sources')}</a>
      <span>{format(nationalTotals.observations,lang,0)} {L('observations et références','observations and references')}</span>
      <a href="#reading-guide">{L('Guide de lecture','How to use the Hub')} <ArrowRight size={15} aria-hidden="true"/></a>
    </div>
    <div className="home-story">
      <div className="home-proof"><OpeningArt lang={lang}/></div>
      <article id="note" className="home-project-note" aria-labelledby="opening-title" tabIndex={-1}>
        <div className="project-intro-text">
          <div className="home-note-heading">
            <span className="essay-kicker">{L('Recherche indépendante · Données ouvertes','Independent research · Open data')}</span>
            <h2 id="opening-title">{note.title}</h2>
          </div>
          <div className="home-note-columns">
            <div className="home-note-column">
              <p>{note.home[0]}</p>
              <p className="home-note-evidence">{note.proof.text} <a href={note.proof.url} target="_blank" rel="noreferrer" className="home-editorial-cite">{note.proof.label}</a></p>
            </div>
            <div className="home-note-column">
              <p>{note.home[1]}</p>
            </div>
          </div>
        </div>
      </article>
    </div>
    <div className="home-use">
      <section className="home-audience" aria-labelledby="audience-heading">
        <h2 id="audience-heading">{L('À qui s’adresse le Hub ?','Who is the Hub for?')}</h2>
        <p>{note.home[2]}</p>
      </section>
      <div className="home-note-actions">
        <a className="project-analysis-link" href={L('/fr/a-propos/note-de-projet','/en/about/project-note')}>{L('Lire la note de cadrage','Read the framing essay')} <ArrowRight size={17} aria-hidden="true"/></a>
      </div>
    </div>
    <OptionalSectionBoundary fallback={<BlockUnavailable lang={lang}/>}><React.Suspense fallback={<p className="home-key-figures note-source home-figures-pending" role="status">{L('Chargement des repères…','Loading key figures…')}</p>}><HomeKeyFigures lang={lang}/></React.Suspense></OptionalSectionBoundary>
    <SourceStrip lang={lang}/>
    <ReadingGuide lang={lang}/>
    {exportsBar}
  </div>;
}
