import MenuSheet from './MenuSheet.jsx';
import {createPortal} from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Languages, List, ChevronsUp, Download } from 'lucide-react';
import { ACTIVES, LANGUES } from './i18n/langues';
import { faireL, tr } from './i18n/tr';
import { JOURNEY_STEPS, journeyStage } from './data/readingJourney.js';
import {JourneyIdentity} from './ReadingJourney.jsx';

export function LanguagePicker({ lang, setLang }) {
  return (
    <label className="hub-language">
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
            aria-current={active === id ? 'page' : undefined}
            aria-label={step?String(stage+1).padStart(2,'0')+' '+step.verb+' · '+step.subject:tr(label,lang)}
            onPointerEnter={e=>{if(e.pointerType==='mouse')prefetch?.(id)}}
            onFocus={()=>prefetch?.(id)}
            onClick={e => {
              if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
              e.preventDefault();
              if(page===id)window.scrollTo(0,0);
              else go(id);
            }}>
            {step?<JourneyIdentity stage={stage} step={step}/>:<><Icon size={15} aria-hidden="true"/><span>{tr(label,lang)}</span></>}
            <span className="nav-mobile-label" aria-hidden="true">{id==='data'?L('Preuves','Evidence'):tr(label,lang)}</span>{id==='governance'&&<span className="nav-mobile-abbrev" aria-hidden="true">{L('Gouv.','Gov.')}</span>}
          </a>;
        })}
      </div>
      {children}
    </div>
  );
}

// Read headings when the menu opens, including the current subtab and language.
export function ReadingIndex({ lang, section }) {
  const L = faireL(lang);
  const [visible, show] = useState(false);
  const [current, setCurrent] = useState(null);
  const [chapters,setChapters] = useState([]);
  useEffect(() => {
    const root = document.getElementById('contenu');
    if (!root) return;
    let nodes = [], frame = 0, dirty = true;
    const update = () => {
      frame = 0;
      const beyond = window.scrollY > window.innerHeight * .7;
      show(beyond);

      if (dirty) {
        dirty = false;
        nodes = [...root.querySelectorAll('h2,h3,summary[data-chapter]')].filter(el =>
          (el.tagName==='SUMMARY' && el.getClientRects().length && !el.parentElement?.parentElement?.closest('details:not([open])')) ||
          el.getClientRects().length && !el.closest('button,summary,[aria-hidden="true"],.sr-only,[role="dialog"],.feuillet,details:not([open])') &&
          (el.tagName==='H2' || el.querySelector('[data-hors-ancre]') || el.matches('.surtitre,[data-chapter]')));
        const rows=nodes.map(el=>{
          const copy=el.cloneNode(true);
          copy.querySelectorAll('button,[data-hors-ancre],.sr-only,[aria-hidden=true]').forEach(n=>n.remove());
          return {el,label:copy.textContent.replace(/\s+/g,' ').trim()};
        }).filter(r=>r.label);
        nodes=rows.map(r=>r.el);
        setChapters(rows);
      }
      const threshold = Math.min(window.innerHeight*.36,240);
      const hit = nodes.filter(el=>el.getBoundingClientRect().top <= threshold).pop();
      setCurrent(hit || null);
    };
    const schedule = () => { if (!frame) frame=requestAnimationFrame(update); };
    const invalidate = () => { dirty=true; schedule(); };
    const observer = new MutationObserver(records=>{
      if (records.some(r=>r.type==='attributes' || r.target.parentElement?.closest('h2,h3,summary[data-chapter]') || r.target.closest?.('h2,h3,summary[data-chapter]') ||
        [...r.addedNodes,...r.removedNodes].some(n=>n.matches?.('h2,h3,summary[data-chapter]') || n.querySelector?.('h2,h3,summary[data-chapter]')))) invalidate();
    });
    observer.observe(root,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['open','hidden','aria-expanded']});
    update();
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',invalidate);
    return () => {
      observer.disconnect(); cancelAnimationFrame(frame);
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',invalidate);
    };
  }, []);
  const index = chapters.findIndex(item=>item.el===current);
  const jump = el => {

    if (!el?.isConnected) return;
    if(el.tagName==='SUMMARY')el.parentElement.open=true;
    else if (!el.hasAttribute('tabindex')) el.tabIndex = -1;
    el.focus({preventScroll:true});
    if (el.id === 'contenu') window.scrollTo(0,0);
    else el.scrollIntoView({block:'start'});
  };
  const title=L('Sommaire','Contents');
  const actions=[{icon:ChevronsUp,label:L('Haut de page','Back to top'),run:()=>jump(document.getElementById('contenu'))}];
  const group=typeof document!=='undefined' && document.getElementById('telechargements');
  if(group)actions.push({icon:Download,label:L('Téléchargements','Downloads'),
    run:()=>jump(group.querySelector('button.barre-section-pdf:enabled,button:enabled') || group)});
  const menu=kind=><MenuSheet kind={kind} lang={lang} title={title} subtitle={section}
    icon={List} label={title} numbered quiet current={index} onChoose={i=>jump(chapters[i].el)}
    items={chapters.map(({label},i)=>({key:i,label}))} actions={actions}
    />;
  // One optional index for genuinely long pages. No duplicate next-section
  // arrow or secondary menu in the main navigation.
  return visible && chapters.length>=5 ? createPortal(<aside className="hub-index print:hidden">
    {menu('browse-floating')}
  </aside>,document.body):null;
}
