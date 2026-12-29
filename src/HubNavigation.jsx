import OptionalSectionBoundary from './OptionalSectionBoundary.jsx';
import {rememberReadingPosition} from './navigationHistory.js';
import {lazy,Suspense,useEffect,useState,useRef} from 'react';
import {ChevronDown,Languages} from 'lucide-react';
import { ACTIVES, LANGUES } from './i18n/langues';
import { faireL, tr } from './i18n/tr';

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

export function SectionNav({ items, active, page, go, hrefFor, lang, children, preload }) {
  const L=faireL(lang), timer=useRef(null), warmed=useRef(new Set());
  const cancel=()=>{if(timer.current!==null){clearTimeout(timer.current);timer.current=null;}};
  const warm=(id,immediate=false)=>{
    cancel();
    const connection=navigator.connection;
    if(!preload||id===page||warmed.current.has(id)||connection?.saveData||['slow-2g','2g','3g'].includes(connection?.effectiveType)||document.visibilityState==='hidden')return;
    const start=()=>{
      timer.current=null;warmed.current.add(id);
      Promise.resolve().then(()=>preload(id)).catch(()=>warmed.current.delete(id));
    };
    if(immediate)start();
    else timer.current=setTimeout(start,140);
  };
  useEffect(()=>()=>cancel(),[]);
  return (
    <div className="hub-sections">
      <div className="hub-tabs" role="group" aria-label={L('Rubriques','Sections')}>
        {items.filter(({id})=>id!=='home').map(({id,label}) => {
          return <a key={id} href={hrefFor(id)} data-nav-id={id} className="nav-tab"
            aria-current={active === id ? (page===id?'page':'location') : undefined}
            aria-label={tr(label,lang)}
            onPointerEnter={e=>{if(e.pointerType==='mouse')warm(id)}} onPointerLeave={cancel}
            onPointerDown={e=>{if(e.isPrimary&&e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)warm(id,true)}}
            onFocus={()=>warm(id)} onBlur={cancel}
            onClick={e => {
              if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
              e.preventDefault();cancel();
              if(page===id)window.scrollTo(0,0);
              else {rememberReadingPosition();go(id);}
            }}>
            {tr(label,lang)}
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
 return ready?<OptionalSectionBoundary><Suspense fallback={null}><LongPageIndex {...props}/></Suspense></OptionalSectionBoundary>:null;
}
