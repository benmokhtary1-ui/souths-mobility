import MenuSheet from './MenuSheet.jsx';
import {createPortal} from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Languages, List, ChevronsUp, Download, ArrowDown } from 'lucide-react';
import { ACTIVES, LANGUES } from './i18n/langues';
import { faireL, tr } from './i18n/tr';

export function LanguagePicker({ lang, setLang }) {
  return (
    <label className="hub-language">
      <Languages size={16} aria-hidden="true" />
      <span aria-hidden="true">{lang.toUpperCase()}</span>
      <ChevronDown size={14} aria-hidden="true" />
      <select value={lang} onChange={e => setLang(e.target.value)}
        aria-label={tr({fr:'Langue', en:'Language', ar:'اللغة'}, lang)}>
        {ACTIVES.map(code => <option key={code} lang={code} value={code}>{LANGUES[code].endonyme}</option>)}
      </select>
    </label>
  );
}

export function SectionNav({ items, active, page, go, lang, children }) {
  const rail = useRef(null);
  useEffect(() => {
    const row = rail.current;
    const current = row.querySelector('[aria-current="page"]');
    if (!current) return;
    const center = el => { const r = el.getBoundingClientRect(); return r.left + r.width / 2; };
    row.scrollBy({ left: center(current) - center(row), behavior: 'instant' });
  }, [active, lang]);
  return (
    <div className="hub-sections">
      <div className="hub-tabs" ref={rail}>
        {items.map(({id, icon: Icon, label}) => (
          <button key={id} type="button" className="nav-tab"
            aria-current={active === id ? 'page' : undefined}
            onClick={() => page === id ? window.scrollTo(0, 0) : go(id)}>
            <Icon size={16} aria-hidden="true" />{tr(label, lang)}
          </button>
        ))}
      </div>
      <MenuSheet kind="browse-sections" lang={lang} title={tr({fr:'Rubriques',en:'Sections',ar:'الأقسام'},lang)}
        label={tr(items.find(i=>i.id===active)?.label,lang)} icon={List} current={active}
        items={items.map(({id,icon,label})=>({key:id,label:tr(label,lang),icon}))}
        onChoose={id=>page===id ? window.scrollTo(0,0) : go(id)} />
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
  const next = chapters[index+1];
  const jump = el => {

    if (!el?.isConnected) return;
    if(el.tagName==='SUMMARY')el.parentElement.open=true;
    else if (!el.hasAttribute('tabindex')) el.tabIndex = -1;
    el.focus({preventScroll:true});
    if (el.id === 'contenu') window.scrollTo(0,0);
    else el.scrollIntoView({block:'start'});
  };
  const title=L('Sommaire','Contents',{ar:'الفهرس'});
  const actions=[{icon:ChevronsUp,label:L('Haut de page','Back to top',{ar:'أعلى الصفحة'}),run:()=>jump(document.getElementById('contenu'))}];
  const group=typeof document!=='undefined' && document.getElementById('section-exports');
  if(group)actions.push({icon:Download,label:L('Téléchargements','Downloads',{ar:'التنزيلات'}),
    run:()=>jump(group.querySelector('button.barre-section-pdf:enabled,button:enabled') || group)});
  const menu=kind=><MenuSheet kind={kind} lang={lang} title={title} subtitle={section}
    icon={List} label={title} numbered quiet current={index} onChoose={i=>jump(chapters[i].el)}
    items={chapters.map(({label},i)=>({key:i,label}))} actions={actions}
    counter={index>=0 ? (index+1)+' / '+chapters.length : null}/>;
  return <>
    {menu('browse-page')}
    {visible && createPortal(<aside className="hub-index print:hidden">
      {next && <button className="chapter-next" type="button"
        onClick={()=>jump(next.el)} title={next.label}
        aria-label={L('Section suivante','Next section',{ar:'القسم التالي'})+' · '+next.label}>
        <ArrowDown size={17} aria-hidden="true" />
      </button>}
      {menu('browse-floating')}
    </aside>,document.body)}
  </>;
}
