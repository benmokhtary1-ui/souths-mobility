import {faireL,tr} from "./i18n/tr";
import {remittanceContext,remittanceReferences} from "./data/remittanceContext.js";
import Sources from "./Sources.jsx";
import {useState,useEffect} from "react";
import {Database,Compass,ExternalLink,ArrowRight,FileText,Mic,ChevronDown,PlayCircle,Quote,Check,Copy} from "lucide-react";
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
      badge={text.headers.methodology.badge}
      plate={"Pl. XI"}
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
      {methodNarrative.map((paragraph,i)=><p key={i}>{tr(paragraph,lang)}</p>)}
      <p>{tr(estimationNote,lang)}</p>
      <Sources lang={lang} items={estimateReferences}/>
    </div>
    <section id="method-conventions" className="framing-conventions dossier-anchor">
      <h3 id="conventions-de-lecture"><span id="reading-conventions">{tr({fr:"Conventions de lecture",en:"Reading conventions"},lang)}</span></h3>
      <dl>{[
        {title:{fr:'Périmètre géographique et institutionnel',en:'Geographic and institutional coverage'},items:[0,1,7]},
        {title:{fr:'Définitions et règles juridiques',en:'Definitions and legal rules'},items:[3,6]},
        {title:{fr:'Unités, dates et valeurs manquantes',en:'Units, reference years and missing values'},items:[2,4,5],wdi:true},
        {title:{fr:'Vérification et indicateurs de recherche',en:'Evidence check and research indicators'},items:[8,9]}
      ].map(group=><div key={group.title.fr}><dt>{tr(group.title,lang)}</dt><dd>{group.items.map(i=><p key={i} className="mb-1.5">{tr(methodConventions[i]?.detail,lang)}</p>)}{group.wdi&&<DispersionMillesimes lang={lang}/>}</dd></div>)}</dl>
    </section>
    
  </div>
);
};

const mediaKindStyle = {
  tv: { dot: 'bg-rose-500', chip: 'bg-rose-50 text-rose-700 border-rose-200' },
  podcast: { dot: 'bg-violet-500', chip: 'bg-violet-50 text-violet-700 border-violet-200' },
  press: { dot: 'bg-slate-500', chip: 'bg-slate-100 text-slate-700 border-slate-300' },
};

const MARQUE_SENS = [
  ['afrique', ['Le continent','The continent'],
    ['Les contours des 54 pays dessinent une seule silhouette.','The outlines of 54 countries form one silhouette.']],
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
      <p>{L('De plusieurs, un. Découvrez les cinq éléments de l’emblème.', 'Out of many, one. Explore the five parts of the emblem.')}</p>
      <div className="study-controls">
        {[[null,['Ensemble','All']], ...MARQUE_SENS].map(([key,labels]) =>
          <button type="button" key={key || 'all'} aria-pressed={part === key} onClick={() => select(key)}>{labels[col]}</button>)}
      </div>
      <p aria-live="polite">{entry ? entry[2][col] : L('L’emblème réunit les 54 pays en une seule Afrique.', 'The emblem brings 54 countries together in one Africa.')}</p>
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
        <header className="project-intro-heading">
          <h1 id="about-project-title" className="amh-title-with-seal"><SectionSeal icon={Compass}/><span>{L('Le projet African Mobility Hub','The African Mobility Hub project')}</span></h1>
          <p className="project-lead">{sectionIntro('about',lang).desc}</p>
          <a className="about-note-direct project-analysis-link" href={L('/fr/a-propos/note-de-projet','/en/about/project-note')}>{L('Lire la note de cadrage intégrale','Read the full framing essay')} <ArrowRight size={17} aria-hidden="true"/></a>
        </header>
        <div className="framing-copy">
          <p>{L('Le projet part des réalités des mobilités sur le continent, des données produites par les institutions africaines et des engagements formulés par leurs États et communautés régionales. Il propose ainsi un espace de recherche et de consultation ouvert, où les données, les textes et leurs interprétations peuvent être examinés ensemble.','The project begins with the realities of mobility across the continent, the evidence produced by African institutions and the commitments formulated by their states and regional communities. It thus offers an open space for research and consultation, where data, legal texts and their interpretations can be examined together.')}</p>
          <p>{L('La note de cadrage développe les fondements scientifiques et la perspective africaine du projet. La méthode précise ensuite les sources, les définitions et les limites de chaque mesure ; la bibliothèque et le glossaire permettent d’approfondir cette lecture.','The framing essay develops the project’s scientific foundations and African perspective. The methods then explain the sources, definitions and limitations of each measure; the library and glossary provide further reading.')}</p>
        </div>
      </section>}
      {noteOpen&&<DeferredPage lang={lang} id="projectNote"><ProjectAnalysis lang={lang} exportsBar={<BarreSection lang={lang} report={{id:'home',fullNote:true}} sectionId='note-exports'><ReportButton lang={lang} report={{id:'home'}} secondary/></BarreSection>}/></DeferredPage>}
      {methodOpen&&<section id="methode" className="framing-method method-section">
        <header className="project-intro-heading">
          <h1 className="amh-title-with-seal"><SectionSeal icon={Database}/><span>{L('Méthode de collecte et d’analyse','Data collection and analysis methods')}</span></h1>
          <p className="project-lead">{sectionIntro('methodology',lang).desc}</p>
        </header>
        <DossierIndex lang={lang} items={[
          ['method-conventions','Conventions de lecture','Reading conventions'],
          ['method-data-sources','Sources des données','Data sources'],
          ['method-contribution','Collecte locale','Local data collection'],
          ['method-privacy','Confidentialité','Privacy'],
          ['telechargements','Téléchargements','Downloads']
        ]}/>
        <TabMethodology text={text} lang={lang} embedded/>
        <section id="method-data-sources" className="framing-conventions method-source-section dossier-anchor">
          <h3 id="producteurs-de-donnees"><span id="data-producers">{text.about.data_title}</span></h3>
          <p>{denominatorNote.body} {denominatorNote.question}</p>
          <Sources lang={lang} items={[...text.about.data_list.map(item=>({label:item.name,url:item.url||L('/fr/donnees/sources#national-sources','/en/data/sources#national-sources')})),...denominatorNote.refs]}/>
          <p className="method-independence">{L('Le Hub est indépendant. La citation de ces institutions n’implique aucun partenariat ni soutien de leur part.','The Hub is independent. Citing these institutions does not imply partnership or endorsement.')}</p>
        </section>
        <div id="method-contribution" className="dossier-anchor"><ContributionKit lang={lang} exportRows={exportRows}/></div>
        <AudiencePrivacy lang={lang}/>
      </section>}


      {noteOpen&&<p className="project-method-return">{L('Pour prolonger cette lecture, consultez','To continue exploring the argument, consult')} <a href={L('/fr/a-propos/methode','/en/about/method')}>{L('la méthode détaillée et les sources des données','the detailed methods and data sources')}</a> {L('ou retrouvez','or learn more about')} <a href={L('/fr/a-propos#identity-panel-title','/en/about#identity-panel-title')}>{L('le Hub et son auteur','the Hub and its author')}</a>.</p>}
      {methodOpen?<p className="project-method-return">{L('Pour replacer ces choix dans la démarche du Hub, vous pouvez lire','To situate these choices within the Hub’s approach, read')} <a href={L('/fr/a-propos/note-de-projet','/en/about/project-note')}>{L('la note de projet','the project note')}</a> {L('ou retrouver','or learn more about')} <a href={L('/fr/a-propos#identity-panel-title','/en/about#identity-panel-title')}>{L('le Hub et son auteur','the Hub and its author')}</a>.</p>:!noteOpen&&<section className="hub-identity-panel" aria-labelledby="identity-panel-title">
        <header className="hub-identity-heading">
          <span className="essay-kicker">{L('African Mobility Hub','African Mobility Hub')}</span>
          <h2 id="identity-panel-title">{L('Le Hub et son auteur','The Hub and its author')}</h2>
        </header>
        <MarqueExpliquee lang={lang}/>
        <div className="hub-identity-columns">
          <div className="hub-identity-bio">
            <h3 id="auteur-du-projet"><span id="project-author">{text.about.founder_title}</span></h3>
            <Prose lang={lang}>{text.about.founder_p1}</Prose>
            <Prose lang={lang}>{text.about.founder_p2}</Prose>
            <Prose lang={lang}>{text.about.founder_p3}</Prose>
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
      {/* Travaux de l’auteur : replies par defaut.

          Les deux registres s’affichaient en grand, cote a cote, en
          permanence. Sur la page qui explique d’ou vient la plateforme, un
          palmares deploye passe avant la methode qu’on est venu lire. Ils
          gardent leur place et tout leur contenu, mais ne s’ouvrent que si on
          le demande — un volet a la fois. */}
      <div className="hub-identity-works">
        <div className="identity-works-heading">
          <h3>{L('Travaux de l’auteur','Author’s work')}</h3>
          {/* Le cadre serre les boutons, pas l’étiquette de la rangée. */}
          <span className="bascule-groupe">
          {[
            { cle: 'publications', Icone: FileText, n: 7,
              label: { fr: 'Publications', en: 'Publications' } },
            { cle: 'medias', Icone: Mic, n: 13,
              label: { fr: 'Interventions médiatiques', en: 'Media appearances' } },
          ].map(({ cle, Icone, n, label }) => (
            <button
              key={cle}
              type="button"
              onClick={() => setVoletAuteur(voletAuteur === cle ? null : cle)}
              aria-expanded={voletAuteur === cle}
              className="couche-btn"
              data-actif={voletAuteur === cle ? 'true' : 'false'}
            >
              <Icone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {tr(label, lang)}
              <span className="tabular-nums opacity-55">{n}</span>
              <ChevronDown className={`w-3 h-3 shrink-0 transition-transform ${voletAuteur === cle ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
          ))}
          </span>
        </div>

        {voletAuteur&&!authorWorks&&<p className="note-source" role={authorWorksFailed?'alert':'status'}>{authorWorksFailed?L('Chargement impossible. Fermez et rouvrez ce volet pour réessayer.','Unable to load. Close and reopen this section to retry.'):L('Chargement des références…','Loading references…')}</p>}
        {voletAuteur === 'publications' && authorWorks && (
          <div className="identity-works-body animate-in fade-in duration-300">
            <div className="identity-work-profile">
              <a href="https://shs.cairn.info/publications-de-yassine-ben-mokhtar--773358?lang=fr" target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-blue-700 hover:underline">
                {tr({ fr: "Profil Cairn.info", en: "Cairn.info profile" }, lang)} <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
            <ol className="identity-publications">
            {[...authorPublications].sort((a, b) => Number(Boolean(b.featured))-Number(Boolean(a.featured)) || b.year-a.year).map((pub, idx) => (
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

        {voletAuteur === 'medias' && authorWorks && (
          <div className="identity-works-body animate-in fade-in duration-300">
            {[...new Set(authorMedia.map(m => m.year))].map((yr) => (
            <div key={yr} className="identity-media-year">
            <div className="flex items-center gap-3 mb-2.5">
            <span className="font-serif font-bold text-slate-800 text-sm tabular-nums">{yr}</span>
            <span className="h-px flex-1 bg-slate-100"></span>
            </div>
            <ul className="identity-media-list">
            {authorMedia.filter(m => m.year === yr).map((m, idx) => {
            const st = mediaKindStyle[m.kind] || mediaKindStyle.press;
            return (
            <li key={idx} className="identity-media-row">
            <div className="flex flex-wrap items-center gap-2 mb-0.5">
            <span className={`text-[9px] font-bold uppercase tracking-widest border px-1.5 py-0.5 rounded-sm ${st.chip}`}>{m.outlet}</span>
            <span className="text-[10px] font-bold text-slate-400 tabular-nums">{tr(m.date, lang)}</span>
            </div>
            {m.url ? (
            /* Une video ne se signale pas comme un article : quand le lien
               mene a YouTube, le libelle le dit et l’icone change. */
            <a href={m.url} target="_blank" rel="noopener noreferrer"
            className="text-xs text-slate-700 leading-relaxed hover:text-rose-800 hover:underline inline-flex items-start gap-1.5">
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
      </section>}
    </section>
  );
};

export default TabAbout;
