import ChapterArt from './ChapterArt.jsx';
import {resourceAnchor} from "./data/deepLinks.js";
import {tr,faireL} from "./i18n/tr";
import {Star,ExternalLink,BookOpen,Search,X} from "lucide-react";
import useDocumentView from "./useDocumentView.js";
import {LIBRARY_TYPE_GROUPS,libraryMatches} from "./data/documentSearch.js";
import SectionSeal from "./SectionSeal.jsx";
import PermanentLink from "./PermanentLink.jsx";
import {Prose,poserLesChiffres,BarreSection,CsvButton,ReportButton} from "./App.jsx";

const LibraryCard = ({ item, lang, essential = false }) => {
  const CardTag = item.url ? 'a' : 'div';
  const cardProps = item.url ? { href: item.url, target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <CardTag id={resourceAnchor('library',item.title)} data-reference="" data-result={item.title}
      {...cardProps}
      className={essential
        ? `p-5 rounded-lg border border-amber-200 bg-amber-50 flex flex-col gap-2 transition-colors duration-200 ${item.url ? 'hover:border-amber-500 group cursor-pointer' : ''}`
        : `p-4 rounded-lg border border-slate-200 bg-slate-50 flex flex-col gap-1.5 transition-colors ${item.url ? 'hover:border-amber-300 hover:bg-amber-50/50 group cursor-pointer' : ''}`}
    >
      {/* La nature et l’année passent en pied de fiche. La grille égalise la
          hauteur d’une rangée ; le vide tombait donc sous la description des
          fiches courtes — jusqu’à 95 px pendants. Poussées en bas, elles
          alignent leur ligne d’une fiche à l’autre et le vide se range entre
          le texte et elles, ce qui se lit comme une intention. L’ordre du
          document ne bouge pas : on lit toujours la nature avant le titre. */}
      <div className="fiche-nature flex items-center justify-between gap-2">
        <span className="text-[9px] font-bold text-amber-700 bg-amber-100 border border-amber-200 px-1.5 py-0.5 rounded-sm uppercase tracking-widest">{tr(item.type, lang)}</span>
        {essential ? <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" /> : <span className="text-[9px] font-bold text-slate-400">{item.year}</span>}
      </div>
      <div className="flex items-start justify-between gap-2">
        <h3 className={`library-reference-title font-bold text-slate-800 leading-snug group-hover:text-amber-900 ${essential ? 'text-sm' : 'text-xs'}`}>{item.title}</h3>
        {item.url && !essential && <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-600 shrink-0 mt-0.5" />}
      </div>
      <Prose className={`text-slate-500 leading-relaxed text-xs ${essential ? 'flex-1' : ''}`} lang={lang} nu={Boolean(item.url)}>{tr(item.desc, lang)}</Prose>
      {essential && (
        <span className="text-[10px] font-bold text-amber-700 flex items-center gap-1 mt-1">
          {item.url ? <>{tr({ fr: 'Consulter', en: 'View source' }, lang)} <ExternalLink className="w-3 h-3" /></> : (tr({ fr: `Année ${item.year}`, en: `Year ${item.year}` }, lang))}
        </span>
      )}
      {(item.accessNote||!item.url) && <small className="text-xs">{tr(item.accessNote||{fr:'Lien public non identifié',en:'No public link identified'},lang)}</small>}
    </CardTag>
  );
};

const TabLibrary = ({ text, lang, corpus:libraryData, exportLibraryCSV, children, entry=null }) => {
  const [view,updateView]=useDocumentView('library',libraryData.length,Boolean(entry));
  const {query:searchTerm,collection:activeFilter,type:filtreType,period:filtrePeriode,scope:activeScope}=view;
  const seulementEssentielles=activeScope==='essential';
  const FAMILLES_TYPE=LIBRARY_TYPE_GROUPS;
  const PERIODES = {
    recent: { fr: 'Depuis 2020', en: 'Since 2020', test: (a) => a >= 2020 },
    dix:    { fr: '2010–2019', en: '2010–2019', test: (a) => a >= 2010 && a < 2020 },
    avant:  { fr: 'Avant 2010', en: 'Before 2010', test: (a) => a < 2010 },
  };

  const totalDocs = libraryData.reduce((sum, s) => sum + s.items.length, 0);
  // Keep collection IDs stable in shared URLs when changing the reading order.
  const collections=libraryData.map((section,idx)=>({...section,idx}))
    .sort((a,b)=>Number(!!b.readingPriority)-Number(!!a.readingPriority));
  const items=libraryData.flatMap(section=>section.items);
  const nbEssentiels=items.filter(item=>item.essential).length;
  const linked=items.filter(item=>item.url).length;

  const query = searchTerm.trim().toLowerCase();
  const matchesSearch=(item,section)=>!query||libraryMatches(item,section,query);

  const passeType = (it) => {
    if (filtreType === 'tous') return true;
    return (FAMILLES_TYPE[filtreType]?.types || []).includes(it.type?.fr);
  };
  const passePeriode = (it) => {
    if (filtrePeriode === 'toutes') return true;
    const a = Number(it.year);
    return !Number.isNaN(a) && PERIODES[filtrePeriode].test(a);
  };
  const retenu = (it,section) => matchesSearch(it,section) && passeType(it) && passePeriode(it)
    && (!seulementEssentielles || it.essential);

  const filteredSections = collections
    .map(section => ({ ...section, items: section.items.filter(it=>retenu(it,section.section)) }))
    .filter(section => (activeFilter === 'all' || activeFilter === String(section.idx)) && section.items.length > 0);
  const nbResultats = filteredSections.reduce((n, s) => n + s.items.length, 0);

  const noResults = filteredSections.length === 0;

  const L = faireL(lang);
  const hasFilters = !!query || activeFilter!=='all' || filtreType!=='tous' || filtrePeriode!=='toutes';
  const clearFilters=()=>updateView({query:'',collection:'all',type:'tous',period:'toutes',scope:'all'});
  const scope=essential=>updateView({query:'',collection:'all',type:'tous',period:'toutes',scope:essential?'essential':'all'});
  return (
    <section className="library-editorial animate-in fade-in duration-500">
      {children}
      <header className="library-heading project-intro-heading">
        <div className="amh-intro-panel">
          <ChapterArt/>
          <h1 className="amh-title-with-seal"><SectionSeal icon={BookOpen}/><span>{text.headers.library.title} <span className="title-tail">{text.headers.library.highlight}</span></span></h1>
          <p className="project-lead">{poserLesChiffres(text.headers.library.desc)}</p>
        </div>
        <p className="library-access-note">{L(`${linked} références sur ${totalDocs} ont un lien vers le document, sa notice ou le site de l’institution. Certains textes nécessitent un abonnement.`,`${linked} of ${totalDocs} references link to the document, a catalogue record or the institution’s website. Some texts require a subscription.`)} <a href={L('/fr/donnees/sources','/en/data/sources')}>{L('Données et sources par pays','Country data and sources')} →</a></p>
      </header>

      <section className="library-search" aria-label={L('Rechercher dans la bibliothèque','Search the library')}>
        <label htmlFor="library-search-input" className="library-search-label">{L('Rechercher une référence','Find a reference')}</label>
        <div className="library-search-input">
          <Search size={20} aria-hidden="true"/>
          <input
            id="library-search-input"
            type="search"
            placeholder={L("Une source, un auteur, un mot-clé…","A source, author, keyword…")}
            value={searchTerm}
            onChange={e=>updateView({query:e.target.value,...(e.target.value.trim()?{scope:'all'}:{})})}
          />
        </div>
        <div className="resource-index library-scope" role="group" aria-label={L('Étendue de la bibliothèque','Library scope')}>
          <button type="button" aria-pressed={seulementEssentielles} onClick={()=>scope(true)}><span>{L('Pour commencer','Start here')}</span><b>{nbEssentiels}</b></button>
          <button type="button" aria-pressed={!seulementEssentielles&&!hasFilters} onClick={()=>scope(false)}><span>{L('Toutes les références','All references')}</span><b>{totalDocs}</b></button>
        </div>
        <div className="library-result-bar">
          <div className="library-result-count">
            <span aria-live="polite">{nbResultats===totalDocs?L(`${totalDocs} références`,`${totalDocs} references`):L(`${nbResultats} sur ${totalDocs} références`,`${nbResultats} of ${totalDocs} references`)}</span>
            {hasFilters&&<button type="button" className="library-clear print:hidden" onClick={clearFilters}><X size={15} aria-hidden="true"/>{L('Effacer les filtres','Clear filters')}</button>}
            {(hasFilters||!seulementEssentielles)&&<PermanentLink lang={lang} path={location.pathname+location.search} label={L('Lien de la sélection','Link to this selection')}/>}
          </div>
        </div>
        <details className="library-filters-disclosure">
          <summary>{L('Filtres : famille, type, période','Filters: collection, type, period')}</summary>
        <div className="library-filter-fields">
          <label>
            <span>{L('Famille','Collection')}</span>
            <select value={activeFilter} onChange={e=>updateView({collection:e.target.value,scope:'all'})}>
              <option value="all">{L('Toutes les familles','All collections')} ({totalDocs})</option>
              {collections.map(({section,idx})=><option key={idx} value={String(idx)}>{tr(section,lang)} ({libraryData[idx].items.length})</option>)}
            </select>
          </label>
          <label>
            <span>{L('Type','Type')}</span>
            <select value={filtreType} onChange={e=>updateView({type:e.target.value,scope:'all'})}>
              <option value="tous">{L('Tous les types','All types')}</option>
              {Object.entries(FAMILLES_TYPE).map(([cle,f])=><option key={cle} value={cle}>{tr(f,lang)}</option>)}
            </select>
          </label>
          <label>
            <span>{L('Période','Period')}</span>
            <select value={filtrePeriode} onChange={e=>updateView({period:e.target.value,scope:'all'})}>
              <option value="toutes">{L('Toutes les périodes','All periods')}</option>
              {Object.entries(PERIODES).map(([cle,f])=><option key={cle} value={cle}>{tr(f,lang)}</option>)}
            </select>
          </label>
        </div>
        </details>
      </section>

      <div className="library-results">
        {noResults?(
          <div className="etat-vide">
            <Search aria-hidden="true"/>
            <Prose lang={lang}>{L("Aucune source ne correspond à votre recherche.","No source matches your search.")}</Prose>
          </div>
        ):filteredSections.map(section=>(
          <section key={section.idx} className="library-collection" aria-labelledby={'library-collection-'+section.idx}>
            <header className="library-collection-heading">
              <h2 id={'library-collection-'+section.idx}>{tr(section.section,lang)}</h2>
              <span data-hors-ancre>{section.items.length}</span>
            </header>
            {section.readingPriority&&!hasFilters&&<p className="library-access-note">{L(
              "Commencez par How Migration Really Works de Hein de Haas. Pour examiner les trajectoires africaines, poursuivez avec Marie-Laurence Flahaux et Hein de Haas. Pour comprendre comment les États appliquent leurs engagements, lisez le chapitre de Joseph Kofi Teye et Linda Oucho.",
              "Start with Hein de Haas’s How Migration Really Works. For a historical view of African migration, read Marie-Laurence Flahaux and Hein de Haas next. Joseph Kofi Teye and Linda Oucho examine how governments put these policies into practice."
            )}</p>}
            <div className="library-reference-list">
              {section.items.map((item,iIdx)=><LibraryCard key={item.title+iIdx} item={item} lang={lang}/>)}
            </div>
          </section>
        ))}
      </div>
      <BarreSection lang={lang} report={{id:'library',items:libraryData}}>
        {nbResultats!==totalDocs&&filteredSections.length>0&&<>
          <CsvButton onClick={()=>exportLibraryCSV(filteredSections,true)} label={L('Références affichées (CSV)','Shown references (CSV)')}/>
          <ReportButton lang={lang} secondary report={{id:'library',items:filteredSections,selection:true}}/>
        </>}
        <CsvButton onClick={()=>exportLibraryCSV(collections)} label={L('Bibliothèque intégrale (CSV)','Full library (CSV)')}/>
      </BarreSection>
    </section>
  );
};

export default TabLibrary;
