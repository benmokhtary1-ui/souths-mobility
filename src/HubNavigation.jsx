import {lazy,Suspense,useEffect,useState} from 'react';
import {ChevronDown,Languages} from 'lucide-react';
import { ACTIVES, LANGUES } from './i18n/langues';
import { faireL, tr } from './i18n/tr';
import { JOURNEY_STEPS, journeyStage } from './data/readingJourney.js';
import {JourneyIdentity} from './ReadingJourney.jsx';

export function LanguagePicker({ lang, setLang }) {
  return (
    <label className="hub-language" title={tr({fr:"Langue",en:"Language"},lang)}>
      <Languages size={16} aria-hidden="true" />
      <span aria-hidden="true">{lang.toUpperCase()}</span>
      <ChevronDown size={14} aria-hidden="true" />
      <select value={lang} onChange={e => setLang(e.target.value)}
        aria-label={tr({fr:'Langue', en:'Language'}, lang)}>
        {ACTIVES.map(code => <option key={code} lang={code} value={code}>{LANGUES[code].endonyme}</option>)}
      </select>
    </label>
  );
}

export function SectionNav({ items, active, page, go, hrefFor, lang, children, prefetch }) {
  const L=faireL(lang);
  return (
    <div className="hub-sections">
      <div className="hub-tabs" role="group" aria-label={L('Parcours du Hub','Hub journey')}>
        {items.map(({id, icon: Icon, label}) => {
          const stage=journeyStage(id);
          const step=stage>=0?(JOURNEY_STEPS[stage][lang]||JOURNEY_STEPS[stage].fr):null;
          return <a key={id} href={hrefFor(id)} data-nav-id={id} className="nav-tab"
            aria-current={active === id ? (page===id?'page':'location') : undefined}
            aria-label={tr(label,lang)}
            onPointerEnter={e=>{if(e.pointerType==='mouse')prefetch?.(id)}}
            onFocus={()=>prefetch?.(id)}
            onClick={e => {
              if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
              e.preventDefault();
              if(page===id)window.scrollTo(0,0);
              else go(id);
            }}>
            {step?<JourneyIdentity stage={stage} step={step}/>:<><Icon size={15} aria-hidden="true"/><span>{tr(label,lang)}</span></>}
            <span className="nav-mobile-label" aria-hidden="true">{id==='data'?L('Preuves & données','Evidence & data'):tr(label,lang)}</span>{id==='governance'&&<span className="nav-mobile-abbrev" aria-hidden="true">{L('Gouv.','Gov.')}</span>}
          </a>;
        })}
      </div>
      {children}
    </div>
  );
}

// Load the optional long-page index only once the reader has scrolled.
const LongPageIndex=lazy(()=>import('./ReadingIndex.jsx'));
export function ReadingIndex(props){
 const [ready,setReady]=useState(false);
 useEffect(()=>{
   const check=()=>{if(window.scrollY>window.innerHeight*.7){setReady(true);window.removeEventListener('scroll',check);}};
   check();window.addEventListener('scroll',check,{passive:true});
   return()=>window.removeEventListener('scroll',check);
 },[]);
 return ready?<Suspense fallback={null}><LongPageIndex {...props}/></Suspense>:null;
}
