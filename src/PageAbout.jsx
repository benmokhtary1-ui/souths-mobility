import ChapterArt from './ChapterArt.jsx';
import {cartographyContext,cartographyReferences} from './data/cartographyContext.js';
import {faireL,tr} from "./i18n/tr";
import {remittanceContext,remittanceReferences} from "./data/remittanceContext.js";
import Sources from "./Sources.jsx";
import {Fragment,useState,useEffect} from "react";
import {Database,Compass,ExternalLink,ArrowRight,PlayCircle,Quote,Check,Copy} from "lucide-react";
import {estimationNote,estimateReferences} from "./data/estimationNote.js";
import {readingFor} from "./data/interpretations.js";
import {useCorpusRecord} from "./LazyCorpus.jsx";
import SectionSeal from "./SectionSeal.jsx";
import {sectionIntro} from "./editorial.js";
import DossierIndex from "./DossierIndex.jsx";
import {ContributionKit} from "./EvidencePanels.jsx";
import {AudiencePrivacy} from "./AudienceAnalytics.jsx";
import {Prose,PageHeader,BarreSection,BrandMark,DeferredPage,ProjectAnalysis,ReportButton,exportRows,ProjectContact,LinkedInIcon} from "./App.jsx";

const DispersionMillesimes = ({ lang }) => {
  const L = faireL(lang);
  const context=remittanceContext(lang);
  return (
    <div className="method-vintage-example" role="group" aria-labelledby="vintage-example-title">
      <h4 id="vintage-example-title">{L('Transferts reçus : années et couverture','Remittances received: reference years and coverage')}</h4>
      <Prose className="method-vintage-lead" lang={lang}>{context.vintage}</Prose>
      <table className="method-vintage-table">
        <caption>{L('Dernière observation disponible depuis 2015, nombre de pays','Latest available observation since 2015, number of countries')}</caption>
        <thead><tr><th scope="col">{L('Année de référence','Reference year')}</th><th scope="col">{L('% du PIB','% of GDP')}</th><th scope="col">{L('USD courants','Current USD')}</th></tr></thead>
        <tbody>{context.distribution.map(r=><tr key={r.year}><th scope="row">{r.year==='none'?L('Non renseigné','Not reported'):r.year}</th><td>{r.shares}</td><td>{r.amounts}</td></tr>)}</tbody>
        <tfoot><tr><th scope="row">{L('Total des pays','Total countries')}</th><td>{context.total}</td><td>{context.total}</td></tr></tfoot>
      </table>
      <Sources lang={lang} items={remittanceReferences}/>
    </div>
  );
};

const TabMethodology = ({ text, lang, children, embedded=false }) => {
  const [methodData,setMethodData]=useState(null);
  useEffect(()=>{let active=true;import('./data/methodConventions').then(data=>{if(active)setMethodData(data)},()=>{if(active)setMethodData(false)});return()=>{active=false}},[]);
  const {methodConventions=[],methodNarrative=[]}=methodData||{};
  return (
  <div className={embedded?'method-content':'space-y-8 animate-in fade-in duration-500'}>
    {!embedded && <PageHeader
      lang={lang}
      title={text.headers.methodology.title}
      highlight={text.headers.methodology.highlight}
      desc={text.headers.methodology.desc}
      icon={Database}
    />}

    <BarreSection lang={lang} report={{id:'method'}} sectionId={embedded?'method-exports':'section-exports'}/>
    {children}

    <div className="framing-copy method-narrative">
      {!methodData&&<p role="status">{tr(methodData===false?{fr:'Méthode temporairement indisponible.',en:'Method temporarily unavailable.'}:{fr:'Chargement de la méthode…',en:'Loading the method…'},lang)}</p>}
      <h2 id="method-reading" className="dossier-anchor">{tr({fr:'Du chiffre à son interprétation',en:'From figure to interpretation'},lang)}</h2>
      {methodNarrative.map(paragraph=><Fragment key={paragraph.title.fr}><h3>{tr(paragraph.title,lang)}</h3><p>{tr(paragraph,lang)}</p></Fragment>)}
      <h3>{tr({fr:'Un exemple au Maroc',en:'An example from Morocco'},lang)}</h3>
      <p>{tr(estimationNote,lang)}</p>
      <Sources lang={lang} items={estimateReferences}/>
    </div>
    <section id="method-conventions" className="framing-conventions dossier-anchor">
      <h2 id="conventions-de-lecture"><span id="reading-conventions">{tr({fr:"Conventions de lecture",en:"Reading conventions"},lang)}</span></h2>
      <dl>{[
        {title:{fr:'Périmètre géographique et institutionnel',en:'Geographic and institutional coverage'},items:[0,1,7]},
        {title:{fr:'Définitions et règles juridiques',en:'Definitions and legal rules'},items:[3,6]},
        {title:{fr:'Unités, dates et valeurs manquantes',en:'Units, reference years and missing values'},items:[2,4,5],wdi:true},
        {title:{fr:'Vérification et indicateurs de recherche',en:'Evidence check and research indicators'},items:[8,9]}
      ].map(group=><div key={group.title.fr}><dt>{tr(group.title,lang)}</dt><dd>{group.items.map(i=><p key={i} className="mb-1.5">{tr(methodConventions[i]?.detail,lang)}</p>)}{group.wdi&&<DispersionMillesimes lang={lang}/>}</dd></div>)}</dl>
    </section>
    <section id="method-cartography" className="framing-conventions dossier-anchor">
      <h2>{tr({fr:'Choix de projection cartographique',en:'Cartographic projection'},lang)}</h2>
      <Prose lang={lang}>{tr(cartographyContext,lang)}</Prose>
      <Sources lang={lang} items={cartographyReferences(lang)}/>
    </section>
    
  </div>
);
};

const MARQUE_SENS = [
  ['afrique', ['Le continent','The continent'],
    ['Les contours des 54 pays africains dessinent une seule silhouette.','The outlines of 54 African countries form one silhouette.']],
  ['anneau', ['L’anneau ouvert','The open ring'],
    ['Le tracé délimite un espace tout en laissant un passage.','The ring marks a boundary and leaves a passage open.']],
  ['pointes', ['Les deux flèches','The two arrows'],
    ['Les flèches évoquent les départs, les retours et les circulations.','The arrows evoke departures, returns and movement in both directions.']],
  ['point', ['Le point de convergence','The meeting point'],
    ['Le point représente ce que les États africains construisent ensemble.','The dot represents what African states build together.']],
  ['fond', ['L’ouverture','The opening'],
    ['L’ouverture du disque évoque les liens de l’Afrique avec le reste du monde.','The opening evokes Africa’s connections with the rest of the world.']],
];

function MarqueExpliquee({lang = 'fr'}) {
  const [part, select] = useState(null);
  const L = faireL(lang);
  const col = lang === 'en' ? 1 : 0;
  const entry = MARQUE_SENS.find(([key]) => part === key);
  return <section className="brand-study" aria-labelledby="marque-sens-titre">
    <div className="brand-canvas">
      <BrandMark tone="dark" className="study-symbol" isoler={part} />
    </div>
    <div>
      <span className="essay-kicker">{L("L’identité visuelle du Hub","The Hub’s visual identity")}</span>
      <h3 id="marque-sens-titre"><i lang="la">E pluribus unum</i></h3>
      <p>{L('De plusieurs, un. La signature « Knowledge and Data » associe les données aux connaissances nécessaires pour les interpréter. Explorez les cinq éléments de l’emblème.', 'Out of many, one. The words “Knowledge and Data” pair the figures with the knowledge needed to interpret them. Explore the five parts of the emblem.')}</p>
      <div className="study-controls">
        {[[null,['Ensemble','All']], ...MARQUE_SENS].map(([key,labels]) =>
          <button type="button" key={key || 'all'} aria-pressed={part === key} onClick={() => select(key)}>{labels[col]}</button>)}
      </div>
      <p aria-live="polite">{entry ? entry[2][col] : L('L’emblème réunit les 54 pays africains en une seule Afrique.', 'The emblem brings 54 African countries together in one Africa.')}</p>
    </div>
  </section>;
}

const TabAbout = ({ text, lang, children, methodOpen=false, noteOpen=false }) => {
  const L=faireL(lang);
  const denominatorNote=readingFor('methodology',lang);
  const [isCopied, setIsCopied] = useState(false);
  // Rien d’ouvert au depart : les travaux de l’auteur se consultent, ils ne
  // s’exposent pas.
  const [voletAuteur, setVoletAuteur] = useState(null);
  const {data:authorWorks,failed:authorWorksFailed}=useCorpusRecord('authorWorks',Boolean(voletAuteur));
  const authorPublications=authorWorks?.authorPublications||[],authorMedia=authorWorks?.authorMedia||[];


  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(text.about.citation_text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Erreur lors de la copie de la citation : ", err);
    }
  };

  return (
    <section className="space-y-8 animate-in fade-in duration-500">
      {children}
      {!methodOpen&&!noteOpen&&<section className="framing-essay about-project-overview" aria-labelledby="about-project-title">
        <header className="project-intro-heading about-overview-cover">
          <ChapterArt/>
          <span className="essay-kicker about-overview-kicker">{L('Démarche scientifique et ressources','Research approach and resources')}</span>
          <h1 id="about-project-title" className="amh-title-with-seal"><SectionSeal icon={Compass}/><span>{L('Le projet','The')} <span className="title-tail">{L('African Mobility Hub','African Mobility Hub project')}</span></span></h1>
          <p className="project-lead">{sectionIntro('about',lang).desc}</p>
          <div className="about-overview-actions">
            <a className="about-note-direct project-analysis-link" href={L('/fr/a-propos/note-de-projet','/en/about/project-note')}>{L('Lire la note de cadrage intégrale','Read the full framing essay')} <ArrowRight size={17} aria-hidden="true"/></a>
            <a className="project-analysis-link about-method-direct" href={L('/fr/a-propos/methode','/en/about/method')}>{L('Comment lire et citer les chiffres','How to interpret and cite the figures')} <ArrowRight size={17} aria-hidden="true"/></a>
          </div>
        </header>
        <div className="framing-copy about-overview-reading">
          <h2>{L('Travailler dans un pays voisin','Working in a neighbouring country')}</h2>
          <p>{L('Une commerçante franchit la frontière chaque semaine pour vendre ses produits. Le registre frontalier peut compter chacun de ses passages. Un recensement la rattache à son lieu de résidence habituelle. Si elle décide de s’installer de l’autre côté, il lui faudra connaître les conditions de séjour et les règles qui encadrent son activité. On peut suivre ce même parcours dans les fiches pays, les accords régionaux et la matrice des séjours.','A trader crosses the border every week to sell her goods. Border officials may record each crossing. A census may count her once, where she usually lives. If she decides to settle across the border, she will need to know what documents she needs to stay and which rules apply to her business. The country profiles, regional agreements and residence matrix each shed light on a different part of her experience.')}</p>
        </div>
      </section>}
      {noteOpen&&<DeferredPage lang={lang} id="projectNote"><ProjectAnalysis lang={lang} exportsBar={<BarreSection lang={lang} report={{id:'home',fullNote:true}} sectionId='note-exports'><ReportButton lang={lang} report={{id:'home'}} secondary/></BarreSection>}/></DeferredPage>}
      {methodOpen&&<section id="methode" className="framing-method method-section">
        <header className="project-intro-heading">
          <ChapterArt subject="data"/>
          <h1 className="amh-title-with-seal"><SectionSeal icon={Database}/><span>{L('Méthode','Data collection')} <span className="title-tail">{L('de collecte et d’analyse','and analysis methods')}</span></span></h1>
          <p className="project-lead">{sectionIntro('methodology',lang).desc}</p>
        </header>
        <DossierIndex lang={lang} items={[
          ['method-reading','Lire un chiffre','Interpreting a figure'],
          ['method-conventions','Conventions de lecture','Reading conventions'],
          ['method-cartography','Projection cartographique','Cartographic projection'],
          ['method-data-sources','Sources des données','Data sources'],
          ['method-contribution','Collecte locale','Local data collection'],
          ['method-privacy','Confidentialité','Privacy'],
          ['telechargements','Téléchargements','Downloads']
        ]}/>
        <TabMethodology text={text} lang={lang} embedded/>
        <section id="method-data-sources" className="framing-conventions method-source-section dossier-anchor">
          <h2 id="producteurs-de-donnees"><span id="data-producers">{text.about.data_title}</span></h2>
          <p>{denominatorNote.body} {denominatorNote.question}</p>
          <Sources lang={lang} items={[...text.about.data_list.map(item=>({label:item.name,url:item.url||L('/fr/donnees/sources#national-sources','/en/data/sources#national-sources')})),...denominatorNote.refs]}/>
          <p className="method-independence">{L('Le Hub est indépendant. La citation de ces institutions n’implique aucun partenariat ni soutien de leur part.','The Hub is independent. Citing these institutions does not imply partnership or endorsement.')}</p>
        </section>
        <div id="method-contribution" className="dossier-anchor"><ContributionKit lang={lang} exportRows={exportRows}/></div>
        <AudiencePrivacy lang={lang}/>
      </section>}


      {!methodOpen&&!noteOpen&&<section className="hub-identity-panel" aria-labelledby="identity-panel-title">
        <header className="hub-identity-heading">
          <h2 id="identity-panel-title">{L('Le Hub et son auteur','The Hub and its author')}</h2>
        </header>
        <MarqueExpliquee lang={lang}/>
        <div className="hub-identity-columns">
          <div className="hub-identity-bio">
            <h3 id="auteur-du-projet"><span id="project-author">{text.about.founder_title}</span></h3>
            <Prose lang={lang}>{text.about.founder_p1}</Prose>
            <Prose lang={lang}>{text.about.founder_p2}</Prose>
            <Prose lang={lang}>{text.about.founder_p3}</Prose>
            <h4 className="mt-3">{L("Indépendance et responsabilité éditoriale","Editorial independence and responsibility")}</h4>
            <Prose className="identity-note" lang={lang}>{text.about.founder_p4}</Prose>
          </div>
          <div className="hub-identity-contact">
            <h3 id="collaboration-et-contact"><span id="collaboration-and-contact">{text.about.collab_title}</span></h3>
            <Prose lang={lang}>{text.about.collab_p1}</Prose>
            <Prose className="identity-note" lang={lang}>{text.about.contact_p}</Prose>
            <div className="identity-contact-links">
              <ProjectContact className="identity-link"/>
              <a href="https://www.linkedin.com/in/yassine-b-m" target="_blank" rel="noopener noreferrer" className="identity-link">
                <LinkedInIcon className="w-4 h-4" /><span>Yassine Ben Mokhtar</span><ExternalLink size={13} aria-hidden="true"/>
              </a>
            </div>
            <p className="identity-note">{text.about.disclaimer}</p>
          </div>
        </div>


      <div className="hub-identity-citation">
        <div className="identity-citation-heading">
          <div className="flex items-center space-x-2">
            <Quote className="w-5 h-5" aria-hidden="true" />
            <h3>{text.about.citation_title}</h3>
          </div>
          
          <button 
            onClick={handleCopyCitation}
            className="identity-copy" data-copied={isCopied}
          >
            {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{isCopied ? (tr({ fr: 'Copié !', en: 'Copied!' }, lang)) : (tr({ fr: 'Copier', en: 'Copy' }, lang))}</span>
          </button>
        </div>
        <Prose className="identity-citation-text" lang={lang}>{text.about.citation_text}</Prose>
      </div>
      <details className="hub-identity-works author-works-annex" onToggle={e=>setVoletAuteur(e.currentTarget.open?'all':null)}>
        <summary>{L('Travaux de l’auteur : publications et interventions médiatiques','Author’s work: publications and media appearances')}</summary>
        {voletAuteur&&!authorWorks&&<p className="note-source" role={authorWorksFailed?'alert':'status'}>{authorWorksFailed?L('Chargement impossible. Fermez et rouvrez ce volet pour réessayer.','Unable to load. Close and reopen this section to retry.'):L('Chargement des références…','Loading references…')}</p>}
        {voletAuteur && authorWorks && (
          <div className="identity-works-body animate-in fade-in duration-300">
            <h3>{L('Publications','Publications')} · {authorPublications.length}</h3>
            <div className="identity-work-profile">
              <a href="https://shs.cairn.info/publications-de-yassine-ben-mokhtar--773358?lang=fr" target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-blue-700 hover:underline">
                {tr({ fr: "Profil Cairn.info", en: "Cairn.info profile" }, lang)} <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
            <ol className="identity-publications">
            {[...authorPublications].sort((a, b) => Number(Boolean(b.featured))-Number(Boolean(a.featured)) || b.year-a.year).map(pub => (
            <li key={pub.ref} className="identity-publication-row" data-featured={pub.featured||undefined}>
            <span className="identity-publication-year shrink-0 w-10 pt-0.5 font-serif font-bold text-sm tabular-nums">
            {pub.year}
            </span>
            <div className="min-w-0">
            <p className="text-xs text-slate-700 leading-relaxed">{lang==='en'&&pub.refEn?pub.refEn:pub.ref}</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2">
            <span className="surtitre">{tr(pub.kind, lang)}</span>
            {pub.url && (
            <a href={pub.url} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-blue-700 hover:underline">
            {tr(pub.linkLabel||{fr:'Consulter',en:'View'},lang)} <ExternalLink className="w-2.5 h-2.5" />
            </a>
            )}
            {pub.extraUrl&&<a href={pub.extraUrl} target="_blank" rel="noopener noreferrer" className="identity-work-link">{tr(pub.extraLabel,lang)} <ExternalLink size={12} aria-hidden="true"/></a>}
            {pub.accessNote&&<span className="identity-access-note">{tr(pub.accessNote,lang)}</span>}
            </div>
            </div>
            </li>
            ))}
            </ol>
          </div>
        )}

        {voletAuteur && authorWorks && (
          <div className="identity-works-body animate-in fade-in duration-300">
            <h3>{L('Interventions médiatiques','Media appearances')} · {authorMedia.length}</h3>
            {[...new Set(authorMedia.map(m => m.year))].map((yr) => (
            <div key={yr} className="identity-media-year">
            <div className="flex items-center gap-3 mb-2.5">
            <span className="font-serif font-bold text-slate-800 text-sm tabular-nums">{yr}</span>
            <span className="h-px flex-1 bg-slate-100"></span>
            </div>
            <ul className="identity-media-list">
            {authorMedia.filter(m => m.year === yr).map((m, idx) => {

            return (
            <li key={idx} className="identity-media-row">
            <div className="flex flex-wrap items-center gap-2 mb-0.5">
            <span className="identity-outlet">{m.outlet}</span>
            <span className="identity-date">{tr(m.date, lang)}</span>
            </div>
            {m.url ? (
            /* Une video ne se signale pas comme un article : quand le lien
               mene a YouTube, le libelle le dit et l’icone change. */
            <a href={m.url} target="_blank" rel="noopener noreferrer"
            className="text-xs text-slate-700 leading-relaxed identity-work-link inline-flex items-start gap-1.5">
            {tr(m.title, lang)}
            {m.kind==='tv'||m.kind==='podcast'||/youtu\.?be/.test(m.url)
              ? <span className="surtitre not-italic inline-flex items-center gap-1 shrink-0 mt-0.5" style={{ color: 'var(--accent-deep)' }}>
                  <PlayCircle className="w-3 h-3" aria-hidden="true" />
                  {m.kind==='podcast'?L('Écouter','Listen'):L('Voir','Watch')}
                </span>
              : <ExternalLink className="w-2.5 h-2.5 shrink-0 mt-1" />}
            </a>
            ) : (
            <><Prose className="text-xs text-slate-700 leading-relaxed" lang={lang}>{tr(m.title, lang)}</Prose><span className="identity-access-note">{L('Lien public non identifié','Public link not identified')}</span></>
            )}
            {m.extraUrl&&<div className="identity-media-excerpt"><a className="identity-work-link" href={m.extraUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={13} aria-hidden="true"/>{tr(m.extraLabel,lang)}</a></div>}
            </li>
            );
            })}
            </ul>
            </div>
            ))}
          </div>
        )}
      </details>
      </section>}
    </section>
  );
};

export default TabAbout;
