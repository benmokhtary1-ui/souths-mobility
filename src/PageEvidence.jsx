import {WORLD_CONTEXT,evidenceGlobalContext} from './data/globalContext.js';
import {claimSourceItems,claimSearchFields} from './data/claimReferences.js';
import {documentMatches} from './data/documentSearch.js';
import DestinationDistribution from './DestinationDistribution.jsx';
import {CheckCircle2,HelpCircle,AlertTriangle,XCircle,MinusCircle,Globe,Users,ShieldAlert,Scale,Briefcase,Leaf,Brain,Database,ChevronRight,ChevronLeft,Search,X,ChevronDown,ArrowRight} from "lucide-react";
import {faireL,tr} from "./i18n/tr";
import PermanentLink from "./PermanentLink.jsx";
import {claimPath} from "./data/deepLinks.js";
import {INTRA_AFRICAIN_UA,MONDE_2024} from "./data/mondeData";
import Sources from "./Sources.jsx";
import {useRef,useState,useEffect,useMemo} from "react";
import {flushSync} from "react-dom";
import {readingFor} from "./data/interpretations.js";
import {Prose,formatNumber,prefersReducedMotion,PageHeader,DataSwitch,BarreSection,ReportButton,CsvButton,Reperes} from "./App.jsx";

const EVIDENCE_TIERS = {
  "🟢": { rank: 4, color: 'var(--tier-4)', Icon: CheckCircle2, label:{fr:'Étayé',en:'Supported'} },
  "🟡": { rank: 3, color: 'var(--tier-3)', Icon: HelpCircle, label:{fr:'À nuancer',en:'Needs qualifying'} },
  "🟠": { rank: 2, color: 'var(--tier-2)', Icon: AlertTriangle, label:{fr:'Insuffisamment étayé / à préciser',en:'Insufficient support / needs clarification'} },
  "🔴": { rank: 1, color: 'var(--tier-1)', Icon: XCircle, label:{fr:'Non étayé / contredit',en:'Not substantiated / contradicted'} },
};

const tierOf = (level) => EVIDENCE_TIERS[level] || { rank: 0, color: 'var(--ink-mute)', Icon: MinusCircle };

const evidenceCategoryIcons = {
  "G\u00e9ographie & Flux": Globe,
  "D\u00e9mographie": Users,
  "R\u00e9fugi\u00e9s & S\u00e9curit\u00e9": ShieldAlert,
  "Politiques & Gouvernance": Scale,
  "\u00c9conomie & Diasporas": Briefcase,
  "Climat & Environnement": Leaf,
  "Concepts & Aspirations": Brain,
  "M\u00e9thodologie & Donn\u00e9es": Database,
};

const ClaimHeading = ({fiche,lang,printComplete=false,plate=false}) => {
  const t=tierOf(fiche.confidence_level);
  const VerdictIcon=t.Icon;
  const CatIcon=evidenceCategoryIcons[fiche.category.fr]||Globe;
  const L=faireL(lang);
  return <header className="claim-heading px-6 md:px-8 pt-6 pb-5">
        <div className="claim-metadata">
          <span className="claim-category">{!plate&&<CatIcon size={15} aria-hidden="true"/>}{tr(fiche.category,lang)}</span>
          <span className="claim-verdict" style={{'--verdict-tone':t.color}}>
            <VerdictIcon size={16} aria-hidden="true"/> {tr(fiche.verdict,lang)}
          </span>
        </div>
        <div className="citation-examinee font-serif font-bold text-xl md:text-2xl leading-snug text-slate-900"><h2 className="claim-assertion-title">{tr(fiche.narrative,lang)}</h2></div>
        {fiche.debate&&<aside className="claim-debate">
          <strong>{L('Énoncé reformulé par le Hub.','Claim rephrased by the Hub.')}</strong>{' '}
          {L('Pour situer le débat, voir','For context, see')}{' '}
          <a href={fiche.debate.url} rel="noopener noreferrer" target="_blank">{fiche.debate.label}</a>.{' '}
          {tr(fiche.debate,lang)}
        </aside>}
        {!plate&&<p className="text-xs text-slate-500 mt-2">{L('Robustesse de la preuve : non évaluée séparément.','Evidence strength: not assessed separately.')}</p>}
        {!plate&&!printComplete&&<PermanentLink key={fiche.id+lang} lang={lang} path={claimPath(lang,fiche.id)} label={L('Lien de cette affirmation','Link to this claim')}/>}
  </header>;
};

function GlobalFigure({id,lang}){
 const L=faireL(lang),m=WORLD_CONTEXT.migration;
 const bySex=['013','065'].includes(id);
 if(['020','031'].includes(id)){
  const observations=[[1990,MONDE_2024.migrants1990],[2024,MONDE_2024.migrants]];
  return <figure className="global-observations">
    <figcaption>{L('Migrants internationaux dans le monde','International migrants worldwide')}</figcaption>
    {observations.map(([year,count])=><div key={year}>
      <span>{year}</span><strong>{formatNumber(count/1e6,lang)} {L('millions','million')}</strong>
      <span className="stock-scale" aria-hidden="true"><i style={{width:100*count/MONDE_2024.migrants+'%'}}/></span>
    </div>)}
    <small>UN DESA · {L('Deux estimations à 34 ans d’intervalle','Two estimates 34 years apart')}</small>
  </figure>;
 }
 if(!bySex&&id!=='026')return null;
 const parts=bySex?[m.worldWomen,m.world-m.worldWomen]:[m.world,m.population-m.world];
 const labels=bySex?[L('Femmes','Women'),L('Hommes','Men')]:[L('Migrants internationaux','International migrants'),L('Reste de la population','Rest of the population')];
 const f=new Intl.NumberFormat(lang,{style:'percent',maximumFractionDigits:1});
 const total=parts[0]+parts[1];
 return <figure className="global-split">
  <figcaption>{bySex?L('Migrants internationaux par sexe','International migrants by sex'):L('Population mondiale','World population')} · {m.year}</figcaption>
  <div aria-hidden="true">{parts.map((v,i)=><i key={i} style={{width:100*v/total+'%'}}/>)}</div>
  <dl>{labels.map((label,i)=><div key={label}><dt>{label}</dt><dd>{f.format(parts[i]/total)}</dd></div>)}</dl>
  <small>UN DESA · {L('Estimations à mi-année','Mid-year estimates')}</small>
 </figure>;
}

const ClaimResult = ({fiche,lang,plate=false}) => {
  const L=faireL(lang);
  return <section className={'claim-result'+(plate?' claim-result--plate':' px-6 md:px-8 py-5')} aria-label={L('Ce que montrent les données','What the data show')}>
    <div className="claim-result-copy">
    <h3 className="surtitre amh-subheading">{L('Ce que montrent les données','What the data show')}</h3>
    <Prose className="text-[15px] leading-relaxed text-slate-800" lang={lang}>{tr(fiche.reality,lang)}</Prose>
    {evidenceGlobalContext(fiche.id,lang).map((paragraph,i)=><p key={i}>{paragraph}</p>)}
    </div>
    {['001','019','078'].includes(String(fiche.id))&&<figure className="claim-share claim-share--split"><figcaption><span>{L('Destinations des migrants originaires des 54 pays africains · 2024','Destinations of migrants from the 54 African countries · 2024')}</span></figcaption><DestinationDistribution lang={lang} compact={plate}/></figure>}
    <GlobalFigure id={fiche.id} lang={lang}/>
    {String(fiche.id)==='002'&&<figure className="claim-populations"><figcaption>{L('Deux populations qui se recoupent · 2024','Two overlapping populations · 2024')}</figcaption><div><strong>{formatNumber((INTRA_AFRICAIN_UA.residentsPerimetreBilateral/1e6).toFixed(1),lang)} M</strong><span>{L('Résidents dans les 54 pays africains','Residents in the 54 African countries')}</span></div><div><strong>{formatNumber((INTRA_AFRICAIN_UA.partants/1e6).toFixed(1),lang)} M</strong><span>{L('Originaires des 54 pays africains','Originating from the 54 African countries')}</span></div><small>{L('Stocks de migrants internationaux · ne pas additionner','International migrant stocks · do not add')}</small></figure>}
    
  </section>;
};

const ClaimSources = ({fiche,lang})=><Sources lang={lang} items={claimSourceItems(fiche,lang)} qualifyUnlinked/>;

const EvidenceDossier = ({ fiche, lang, onBack, showBack, printComplete=false, withoutHeading=false, withoutResult=false }) => {
  const L = faireL(lang);
  return (
    <article className="evidence-dossier bg-white border border-slate-200 break-inside-avoid">
      {showBack && onBack && (
        <button onClick={onBack} className="lg:hidden flex items-center gap-1.5 px-6 pt-5 text-[10px] font-bold uppercase tracking-widest text-slate-500">
          <ChevronRight className="w-3 h-3 rotate-180" /> {L("Retour au registre", "Back to register")}
        </button>
      )}
      {!withoutHeading&&<ClaimHeading fiche={fiche} lang={lang} printComplete={printComplete}/>}
      {!withoutResult&&<ClaimResult fiche={fiche} lang={lang}/>}
      <div className="claim-evidence-body">
        {!withoutResult&&<ClaimSources fiche={fiche} lang={lang}/>}
        <section className="claim-limits" aria-label={L('Limites de la preuve','Limits of the evidence')}>
          <h3 className="surtitre amh-subheading flex items-center gap-1.5"><ShieldAlert size={15} aria-hidden="true"/>{L('Limites de la preuve','Limits of the evidence')}</h3>
          <Prose lang={lang}>{tr(fiche.limits,lang)}</Prose>
        </section>
        <section className="claim-notes">
          <div className="depth-content">
            <section><h3 className="surtitre amh-subheading">{L('Indicateurs mobilisés','Indicators used')}</h3>
              <ul className="claim-bullets">{tr(fiche.indicators,lang).map((ind,i)=><li key={i}>{ind}</li>)}</ul>
            </section>
            {!!tr(fiche.why_persists,lang)?.length&&<section><h3 className="surtitre amh-subheading">{L('Pistes d’interprétation du Hub','The Hub’s possible explanations')}</h3>
              <p className="claim-interpretation" data-editorial-hypothesis>{tr(fiche.why_persists,lang).join(' ')}</p>
              <p className="note-source">{L('Ces pistes proposent des hypothèses d’interprétation. En l’absence d’une enquête sur la diffusion des discours, elles ne permettent pas de mesurer la fréquence des affirmations ni d’établir les mécanismes de leur diffusion.','These are hypotheses for interpretation. Without a study of how discourse circulates, they neither measure claim frequency nor establish the mechanisms of dissemination.')}</p>
            </section>}
          </div>
        </section>
        {!printComplete&&<p className="note-source print:hidden"><a href={lang==='fr'?'/fr/donnees/sources#national-sources':'/en/data/sources#national-sources'}>{L('Vérifier dans les dossiers nationaux','Check against national dossiers')}</a> · <a href={lang==='fr'?'/fr/donnees#national-comparison':'/en/data#national-comparison'}>{L('Comparer les mesures','Compare measures')}</a></p>}
      </div>
    </article>
  );
};

function EvidenceCarousel({items,selected,choose,lang}) {
  const L=faireL(lang);
  const index=items.findIndex(f=>f.id===selected.id);
  const previous=items[index-1],next=items[index+1];
  const touch=useRef(null),stage=useRef(null);
  const direction=useRef('forward');
  const move=(i,fromSlide=false)=>{
    if(!items[i]||i===index)return;direction.current=i<index?'back':'forward';choose(items[i].id);
    if(fromSlide)requestAnimationFrame(()=>stage.current?.querySelector('.claim-carousel-current')?.focus({preventScroll:true}));
    else if(i===0||i===items.length-1)requestAnimationFrame(()=>{if(document.activeElement?.matches('.claim-neighbor:disabled')||document.activeElement===document.body)stage.current?.focus({preventScroll:true});});
  };
  const edge=(fiche,direction)=>{
    const isNext=direction===1;
    const label=isNext?L('Affirmation suivante','Next claim'):L('Affirmation précédente','Previous claim');
    const Arrow=isNext?ChevronRight:ChevronLeft;
    return <button type="button" className="claim-neighbor" data-side={isNext?'next':'previous'}
      disabled={!fiche} title={fiche?label+' : '+tr(fiche.narrative,lang):label} onClick={()=>move(index+direction)}>
      <span className="claim-neighbor-direction"><Arrow size={19} aria-hidden="true"/><span>{isNext?L('Suivante','Next'):L('Précédente','Previous')}</span>{fiche&&<small className="claim-neighbor-number" aria-hidden="true">{String(index+direction+1).padStart(2,'0')}</small>}</span>
      {fiche&&<span className="claim-neighbor-title">{tr(fiche.narrative,lang)}</span>}
    </button>;
  };
  return <section className="claim-carousel print:hidden" id="evidence-deck" ref={stage} role="region" aria-roledescription={L('carrousel','carousel')}
    aria-label={L('Parcourir les affirmations','Browse claims')} tabIndex={-1}
    onKeyDown={e=>{
      if(!e.target.closest('.claim-neighbor')&&e.target!==e.currentTarget&&!e.target.matches('.claim-carousel-current'))return;
      const dest={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:items.length-1}[e.key];
      if(dest==null)return;e.preventDefault();move(dest,e.target.matches('.claim-carousel-current'));
    }}>
    <div className="claim-carousel-top claim-carousel-nav" data-single={items.length===1}>
      {items.length>1&&edge(previous,-1)}
      <span role="status" className="claim-position" aria-live="polite" aria-atomic="true">{L('Dossier','Claim')} <strong>{String(index+1).padStart(2,'0')}</strong> / {items.length}<span className="sr-only">. {tr(selected.narrative,lang)}</span></span>
      {items.length>1&&edge(next,1)}
    </div>
    <div className="claim-carousel-track" data-single={items.length===1}>
      <div className="claim-carousel-current" key={selected.id} data-direction={direction.current} data-result={selected.id} role="group" tabIndex={-1}
        aria-roledescription={L('diapositive','slide')} aria-label={L('Affirmation','Claim')+' '+(index+1)+' / '+items.length}
        onTouchStart={e=>{const p=e.changedTouches[0];touch.current=e.target.closest('a,button,input,select,textarea,summary,[contenteditable],.data-table-viewport,[role=slider]')?null:[p.clientX,p.clientY];}}
        onTouchCancel={()=>{touch.current=null;}}
        onTouchEnd={e=>{if(!touch.current)return;const p=e.changedTouches[0],dx=p.clientX-touch.current[0],dy=p.clientY-touch.current[1];touch.current=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)move(index+(dx<0?1:-1));}}>
        <ClaimHeading fiche={selected} lang={lang} plate/>
        <ClaimResult fiche={selected} lang={lang} plate/>
        <div className="claim-plate-sources">
          <ClaimSources fiche={selected} lang={lang}/>
          <div className="claim-source-meta">
            <p className="claim-strength">{L('Robustesse de la preuve : non évaluée séparément.','Evidence strength: not assessed separately.')}</p>
            <PermanentLink key={selected.id+lang} lang={lang} path={claimPath(lang,selected.id)} label={L('Lien de cette affirmation','Link to this claim')}/>
          </div>
        </div>
        <div id="evidence-dossier" className="evidence-dossier-wrap claim-sheet-apparatus" tabIndex={-1}>
          <EvidenceDossier fiche={selected} lang={lang} onBack={null} showBack={false} withoutHeading withoutResult/>
        </div>
      </div>
    </div>
  </section>;
}

const TabEvidenceCheck = ({ text, lang, corpus:evidenceCheckData, exportEvidenceCSV,go, selectedId, setSelectedId }) => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTier, setActiveTier] = useState('All');
  const [sortMode, setSortMode] = useState('sequence');   // legacy sort key 'robustness' groups editorial verdicts

  // Les 70 dossiers de la version imprimee ne sont montes que le temps de
  // l’impression : les garder en permanence coutait ~5 900 noeuds pour un
  // onglet qui n’en affiche qu’un. flushSync garantit que le DOM est a jour
  // avant que le navigateur ne capture la page.
  const [isPrinting, setIsPrinting] = useState(false);
  useEffect(() => {
    const before = () => flushSync(() => setIsPrinting(true));
    const after = () => setIsPrinting(false);
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => {
      window.removeEventListener('beforeprint', before);
      window.removeEventListener('afterprint', after);
    };
  }, []);

  const categories = useMemo(() => [...new Set(evidenceCheckData.map(i => i.category.fr))], []);
  const categoryLabel = (key) => {
    const found = evidenceCheckData.find(i => i.category.fr === key);
    return found ? tr(found.category, lang) : key;
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return evidenceCheckData
      .filter(f => activeCategory === 'All' || f.category.fr === activeCategory)
      .filter(f => activeTier === 'All' || f.confidence_level === activeTier)
      .filter(f => !q||documentMatches(q,claimSearchFields(f)))
      .sort((a, b) => {
        if(sortMode==='sequence')return a.id.localeCompare(b.id);
        if (sortMode === 'theme') {
          const c = tr(a.category, lang).localeCompare(tr(b.category, lang));
          if (c !== 0) return c;
        }
        return tierOf(a.confidence_level).rank - tierOf(b.confidence_level).rank;
      });
  }, [query, activeCategory, activeTier, lang, sortMode]);

  // Le dossier n’est jamais vide : la premiere fiche du rail filtre est
  // ouverte d’office, a toutes les largeurs. Le visiteur arrive donc sur une
  // lecture, et non sur une invitation a choisir.
  useEffect(() => {
    if (!results.some(r => r.id === selectedId)) setSelectedId(results[0]?.id ?? null);
  }, [results, selectedId]);

  const selected = results.find(r => r.id === selectedId) || null;
  const tierFilters = ["🟢", "🟡", "🟠", "🔴"];
  const L = faireL(lang);
  const tierName = level => tr(EVIDENCE_TIERS[level]?.label,lang)||level;

  const selectedIndex=results.findIndex(r=>r.id===selectedId);
  const following=results[selectedIndex+1];
  const continueReading=()=>{
    if(!following)return;
    setSelectedId(following.id);
    requestAnimationFrame(()=>{
      const el=document.getElementById('evidence-deck');
      el?.focus({preventScroll:true});
      el?.scrollIntoView({block:'start',behavior:prefersReducedMotion()?'instant':'smooth'});
    });
  };
  return (
    <div className="verification-flow space-y-8 animate-in fade-in duration-500">
      <PageHeader subject="evidence"
        lang={lang}
        title={text.headers.evidence.title}
        highlight={text.headers.evidence.highlight}
        desc={text.headers.evidence.desc}
        icon={Search}
      />
      <DataSwitch mode="evidence" lang={lang} go={go}/>
      <div className="claim-workspace">

        <div className="claim-tools print:hidden">
        <div className="claim-search-row">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute start-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id="claim-query" type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={L('Rechercher parmi les affirmations v\u00e9rifi\u00e9es', 'Search the fact-checked claims')}
              placeholder={L("Rechercher…", "Search…")}
              className="w-full ps-9 pe-3 py-2.5 text-sm bg-transparent border border-slate-200 focus:outline-none"
            />
          </div>
          <span className="claim-filter-count" role="status" aria-label={L('Affirmations correspondantes','Matching claims')}>{results.length}/{evidenceCheckData.length}</span>
          {(query || activeCategory !== 'All' || activeTier !== 'All' || sortMode !== 'sequence') && (
            <button className="filter-clear claim-reset" type="button" onClick={() => {
              setQuery(''); setActiveCategory('All'); setActiveTier('All'); setSortMode('sequence');
            }}><X size={15} aria-hidden="true" /><span>{L('Réinitialiser','Reset')}</span></button>
          )}
        </div>
        <details className="claim-filter-disclosure">
          <summary aria-label={L('Filtres et classement','Filters and sorting')}><span className="claim-filter-full">{L('Filtres et classement','Filters and sorting')}</span><span className="claim-filter-short" aria-hidden="true">{L('Filtres','Filters')}</span><ChevronDown size={17} aria-hidden="true"/></summary>
        <div className="claim-selects">
          <label><span>{L('Verdict éditorial','Editorial verdict')}</span>
            <select aria-label={L('Verdict éditorial','Editorial verdict')} value={activeTier} onChange={e=>setActiveTier(e.target.value)}>
              <option value="All">{L('Tous les verdicts','All verdicts')}</option>
              {tierFilters.map(lv=><option key={lv} value={lv}>{tierName(lv)}</option>)}
            </select>
          </label>
          <label><span>{L('Thème','Theme')}</span>
            <select aria-label={L('Thème','Theme')} value={activeCategory} onChange={e=>setActiveCategory(e.target.value)}>
              <option value="All">{L('Tous les thèmes','All themes')}</option>
              {categories.map(c=><option key={c} value={c}>{categoryLabel(c)}</option>)}
            </select>
          </label>
          <label><span>{L('Classer par','Sort by')}</span>
            <select aria-label={L('Classer par','Sort by')} value={sortMode} onChange={e=>setSortMode(e.target.value)}>
              <option value="sequence">{L('Ordre de lecture','Reading order')}</option>
              <option value="theme">{L('Thème','Theme')}</option>
              <option value="robustness">{L('Verdict éditorial','Editorial verdict')}</option>
            </select>
          </label>
        </div>
        </details>
        </div>
        <p className="claim-scope">{L('Sélection éditoriale, non mesure de la fréquence des affirmations. Les verdicts portent sur les données examinées.','Editorial selection, not a measure of how widely claims are held. Verdicts refer to the evidence examined.')}</p>
        {selected&&<EvidenceCarousel items={results} selected={selected} choose={setSelectedId} lang={lang}/>}
      </div>

      {results.length === 0 ? (
        <div className="bg-white border border-slate-200 p-10 text-center">
          <Search className="w-6 h-6 mx-auto mb-3 text-slate-300" />
          <Prose className="text-sm text-slate-500" lang={lang}>{L("Aucune affirmation ne correspond \u00e0 cette recherche.", "No claim matches this search.")}</Prose>
        </div>
      ) : (
        selected&&following&&<button type="button" className="claim-continue print:hidden" onClick={continueReading}>
          <span>{L('Dossier suivant','Next claim')}<strong>{tr(following.narrative,lang)}</strong></span><ArrowRight size={20} aria-hidden="true"/>
        </button>
      )}

      <BarreSection lang={lang} report={{id:'evidence',items:selected?[selected]:[]}}>
        {results.length>1 && <ReportButton secondary lang={lang} report={{id:'evidence',items:results}}/>}
        {results.length>0 && <CsvButton onClick={()=>exportEvidenceCSV(results)} label={tr({fr:'Résultats · CSV',en:'Results · CSV'},lang)}/>}
      </BarreSection>

      <Reperes
        lang={lang}
        titre={{ fr: "Critères d’appréciation des affirmations",
                 en: 'Claim assessment criteria' }}
        chapeau={{
          fr: "Chaque fiche confronte une affirmation aux données examinées. Le verdict indique ce que ces données permettent d’en dire. La robustesse des preuves n’est pas cotée séparément. Les pistes d’interprétation demeurent des hypothèses.",
          en: 'Each entry tests a claim against the evidence examined. The verdict describes what the evidence supports. Evidence strength is not rated separately. Suggested explanations remain hypotheses.'
        }}
        notions={[
          { mot: EVIDENCE_TIERS['🟢'].label,
            sens: { fr: "Les éléments examinés étayent l’affirmation telle qu’elle est formulée.", en: 'The evidence examined supports the claim as formulated.' } },
          { mot: EVIDENCE_TIERS['🟡'].label,
            sens: { fr: "Le fond tient, mais la formulation généralise, exagère ou omet une condition.", en: 'The substance holds, but the formulation generalises, overstates or drops a condition.' } },
          { mot: EVIDENCE_TIERS['🟠'].label,
            sens: { fr: "Les données disponibles sont insuffisantes, ou la formulation doit être précisée pour pouvoir trancher.", en: 'The available evidence is insufficient, or the claim needs clarification before it can be assessed.' } },
          { mot: EVIDENCE_TIERS['🔴'].label,
            sens: { fr: "Les résultats examinés ne soutiennent pas l’affirmation telle qu’elle est formulée. Selon la fiche, ils peuvent la contredire ou ne pas permettre de l’établir.", en: 'The results examined do not substantiate the claim as formulated. Depending on the entry, they may contradict it or fail to establish it.' } },
        ]}
>
        <p className="orientation-lead">{L('Le rapport Afrobarometer et la carte du Hub sur la libre circulation reprennent la même enquête dans 38 pays. Leur concordance vérifie la transcription,','The Afrobarometer report and the Hub’s free movement map draw on the same survey in 38 countries. Their agreement verifies transcription,')} <mark className="editorial-emphasis">{L('sans constituer une confirmation indépendante.','not independent corroboration.')}</mark></p>
        <Sources lang={lang} items={readingFor('evidence',lang).refs}/>
      </Reperes>


      {/* Version imprimee : le registre filtre se deplie en dossiers successifs,
          pour que l’export PDF reste exhaustif. */}
      <div className="hidden print:block space-y-6">
        {isPrinting && results.map(f => (
          <EvidenceDossier key={f.id} fiche={f} lang={lang} onBack={null} showBack={false} printComplete/>
        ))}
      </div>
    </div>
  );
};

export default TabEvidenceCheck;
