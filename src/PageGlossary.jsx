import useDocumentView from "./useDocumentView.js";
import {useState} from "react";
import {faireL,tr} from "./i18n/tr";
import {glossaryDocumentMatches} from "./data/documentSearch.js";
import SectionSeal from "./SectionSeal.jsx";
import {Quote,Search} from "lucide-react";
import PermanentLink from "./PermanentLink.jsx";
import {resourceAnchor} from "./data/deepLinks.js";
import Sources from "./Sources.jsx";
import {poserLesChiffres,ardoise,Prose,BarreSection,CsvButton,ReportButton} from "./App.jsx";

const GLOSSARY_START=new Set(['Migration','Migration internationale','Migration interne','Migration de travail','Migrant international','Réfugié','Demandeur d’asile','Personne déplacée interne (PDI)','Apatride','Corridor migratoire','Gouvernance des migrations','Transferts de fonds (Remittances)']);

const TabGlossary = ({ lang, text, corpus:glossaryData, exportGlossaryCSV, children,entry=null }) => {
  const [view,updateView]=useDocumentView('glossary',0,Boolean(entry));
  const {query:searchTerm,scope:glossaryScope}=view;
  const query = searchTerm.trim().toLowerCase();
  const [expanded,setExpanded] = useState(false);
  const L = faireL(lang);
  const filteredCategories = glossaryData
    .map(cat => ({
      ...cat,
      terms: cat.terms
        .filter(t => query?glossaryDocumentMatches(t,cat.category,query):(glossaryScope==='all'||GLOSSARY_START.has(t.term)))
        .sort((a, b) => (tr({ fr: a.term, en: a.en_term }, lang)).localeCompare(tr({ fr: b.term, en: b.en_term }, lang)))
    }))
    .filter(cat => cat.terms.length > 0);

  const totalTerms = glossaryData.reduce((sum, c) => sum + c.terms.length, 0);
  const noResults = filteredCategories.length === 0;
  const shownTerms=filteredCategories.reduce((count,cat)=>count+cat.terms.length,0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {children}
      <header className="library-heading project-intro-heading glossary-heading">
        <h1 className="amh-title-with-seal"><SectionSeal icon={Quote}/><span>{text.headers.glossary.title} {text.headers.glossary.highlight}</span></h1>
        <p className="project-lead">{poserLesChiffres(text.headers.glossary.desc)}</p>
        <p className="glossary-intro">{L('Une même personne peut relever de plusieurs catégories, selon qu’elle est considérée par le droit ou par la statistique. Avant d’additionner des effectifs, il faut donc vérifier si les populations se recoupent.','The same person may fall into several legal or statistical categories. Before adding counts, it is necessary to establish whether the populations overlap.')}</p>
      </header>

      <section className="library-search glossary-search" aria-label={L('Rechercher dans le glossaire','Search the glossary')}>
        <label className="library-search-label" htmlFor="glossary-search-input">{L('Rechercher un terme','Find a term')}</label>
        <div className="library-search-input">
          <Search size={20} aria-hidden="true"/>
          <input id="glossary-search-input" type="search"
            placeholder={L('Un terme, une définition, un mot-clé…','A term, definition or keyword…')}
            value={searchTerm} onChange={e=>updateView({query:e.target.value,...(e.target.value.trim()?{scope:'all'}:{})})}/>
        </div>
        <div className="resource-index glossary-scope" role="group" aria-label={L('Étendue du glossaire','Glossary scope')}>
          <button type="button" aria-pressed={!query&&glossaryScope==='essential'} onClick={()=>{updateView({query:'',scope:'essential'});setExpanded(false);}}><span>{L('Pour commencer','Start here')}</span><b>{GLOSSARY_START.size}</b></button>
          <button type="button" aria-pressed={!query&&glossaryScope==='all'} onClick={()=>{updateView({query:'',scope:'all'});setExpanded(false);}}><span>{L('Toutes les notions','All terms')}</span><b>{totalTerms}</b></button>
        </div>
        <div className="glossary-search-foot">
          <div className="library-result-count glossary-result-count" role="status">{L(`${shownTerms} sur ${totalTerms} termes`,`${shownTerms} of ${totalTerms} terms`)}</div>
          {query&&<button type="button" className="library-clear print:hidden" onClick={()=>updateView({query:'',scope:'all'})}>{L('Effacer','Clear')}</button>}
          {(query||glossaryScope==='all')&&<PermanentLink lang={lang} path={location.pathname+location.search} label={L('Lien de la sélection','Link to this selection')}/>}
          {!query&&<button type="button" className="gloss-toggle print:hidden" aria-pressed={expanded} onClick={()=>setExpanded(v=>!v)}>{expanded?L('Replier les définitions','Collapse definitions'):L('Afficher les définitions','Show definitions')}</button>}
        </div>
      </section>
      {/* LE SOMMAIRE.
          Il ne parait qu en pleine liste : des qu une recherche restreint le
          corpus, la page se lit d un coup et un sommaire de sept entrees pour
          trois resultats serait du bruit. Chaque lien porte le compte de sa
          rubrique — on sait ce qu on va trouver avant d y aller. Les
          identifiants sont ceux que l ancrage de citation pose deja sur les
          titres ; le sommaire ne fait que les relier. */}
      {!noResults && !query && glossaryScope==='all' && (
        <nav className="glossaire-sommaire print:hidden" aria-label={tr({ fr: 'Les rubriques du glossaire', en: 'Glossary sections' }, lang)}>
          {filteredCategories.map((cat, cIdx) => (
            <a key={cIdx} href={'#' + ardoise(tr(cat.category, lang))} className="glossaire-rubrique">
              {tr(cat.category, lang)}
              <span className="glossaire-compte">{cat.terms.length}</span>
            </a>
          ))}
        </nav>
      )}

      {noResults ? (
        <div className="etat-vide">
          <Search aria-hidden="true" />
          <Prose className="text-slate-500 text-sm" lang={lang}>{tr({ fr: "Aucun terme ne correspond à votre recherche.", en: "No term matches your search." }, lang)}</Prose>
        </div>
      ) : (
        filteredCategories.map((cat, cIdx) => (
          <div key={cIdx} className="glossary-collection bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-sm">
            <h2 id={ardoise(tr(cat.category,lang))} className="gloss-category-title flex items-center text-lg font-serif font-bold text-slate-800 mb-5 border-b border-slate-100 pb-3">
              <cat.icon className="w-5 h-5 me-2.5 text-teal-700" />
              {tr(cat.category, lang)}
              <span data-hors-ancre className="ms-2.5 text-[10px] font-bold text-slate-400 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-full">{cat.terms.length}</span>
            </h2>
            <div className="glossary-term-list">
              {cat.terms.map((t) => (
              <details id={resourceAnchor('glossary',t.term)} data-result={t.term} key={t.term+String(expanded)+String(!!query)} className="term-card" open={expanded || !!query || location.hash==='#'+resourceAnchor('glossary',t.term)}>
                  <summary><h3 className="gloss-term-title font-serif font-bold text-slate-900 text-[15px] mb-2">{tr({ fr: t.term, en: t.en_term }, lang)}</h3></summary>
                  <Prose className="text-xs text-slate-600 leading-relaxed text-start" lang={lang}>{tr({ fr: t.fr, en: t.en }, lang)}</Prose>

                  {/* Ce que le choix du mot produit : la definition n’est pas descriptive,
                      elle ouvre ou ferme des droits. */}
                  {t.stakes && (
                    <div className="aparte mt-3">
                      <p className="surtitre" style={{ color: 'var(--accent-deep)' }}>
                        {tr({ fr: "Portée de la définition", en: "Implications of the definition" }, lang)}
                      </p>
                      <Prose className="text-xs text-slate-600 leading-relaxed" lang={lang}>{tr(t.stakes, lang)}</Prose>
                    </div>
                  )}

                  {t.source && <Sources lang={lang} items={[{label:typeof t.source==="string"?t.source:tr(t.source,lang),url:t.source.url}]}/>}

              </details>
              ))}
            </div>
          </div>
        ))
      )}
      <BarreSection lang={lang} report={{id:'glossary',items:glossaryData}}>
        {shownTerms!==totalTerms&&filteredCategories.length>0&&<>
          <CsvButton onClick={()=>exportGlossaryCSV(filteredCategories,true)} label={L('Termes affichés (CSV)','Shown terms (CSV)')}/>
          <ReportButton lang={lang} secondary report={{id:'glossary',items:filteredCategories,selection:true}}/>
        </>}
        <CsvButton onClick={()=>exportGlossaryCSV(glossaryData)} label={L('Glossaire intégral (CSV)','Full glossary (CSV)')}/>
      </BarreSection>
    </div>
  );
};

export default TabGlossary;
