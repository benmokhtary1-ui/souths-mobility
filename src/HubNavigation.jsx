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

export function SectionNav({ items, active, go, lang }) {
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
            onClick={() => active === id ? window.scrollTo(0, 0) : go(id)}>
            <Icon size={16} aria-hidden="true" />{tr(label, lang)}
          </button>
        ))}
      </div>
      <label className="hub-all">
        <List size={18} aria-hidden="true" />
        <span>{tr({fr:'Rubriques', en:'Sections', ar:'الأقسام'}, lang)}</span>
        <select aria-label={tr({fr:'Toutes les rubriques',en:'All sections',ar:'كل الأقسام'},lang)}
          value={active} onChange={e => go(e.target.value)}>
          {items.map(item => <option key={item.id} value={item.id}>{tr(item.label, lang)}</option>)}
        </select>
      </label>
    </div>
  );
}

// Read headings when the menu opens, including the current subtab and language.
export function ReadingIndex({ lang }) {
  const L = faireL(lang);
  const [visible, show] = useState(false);
  const [entries, setEntries] = useState(null);
  const box = useRef(null);
  const trigger = useRef(null);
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
      if (!beyond) { setEntries(null); return; }
      if (dirty) {
        dirty = false;
        nodes = [...root.querySelectorAll('h2,h3')].filter(el =>
          el.getClientRects().length && !el.closest('button,summary,[aria-hidden="true"],.sr-only,[role="dialog"],.feuillet,details:not([open])') &&
          (el.tagName==='H2' || el.querySelector('[data-hors-ancre]') || el.matches('.surtitre')));
        setChapters(nodes.map(el=>({el,label:el.innerText.trim()})).filter(item=>item.label));
      }
      const threshold = Math.min(window.innerHeight*.36,240);
      const hit = nodes.filter(el=>el.getBoundingClientRect().top <= threshold).pop();
      setCurrent(hit || null);
    };
    const schedule = () => { if (!frame) frame=requestAnimationFrame(update); };
    const invalidate = () => { dirty=true; schedule(); };
    const observer = new MutationObserver(records=>{
      if (records.some(r=>r.type==='attributes' || r.target.closest?.('h2,h3') ||
        [...r.addedNodes,...r.removedNodes].some(n=>n.matches?.('h2,h3') || n.querySelector?.('h2,h3')))) invalidate();
    });
    observer.observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['open','hidden','aria-expanded']});
    update();
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',invalidate);
    return () => {
      observer.disconnect(); cancelAnimationFrame(frame);
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',invalidate);
    };
  }, []);
  useEffect(() => {
    if (!entries) return;
    const close = e => { if (!box.current?.contains(e.target)) setEntries(null); };
    const escape = e => { if (e.key === 'Escape') { setEntries(null); trigger.current?.focus(); } };
    document.addEventListener('pointerdown', close);
    document.addEventListener('focusin', close);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('focusin', close);
      document.removeEventListener('keydown', escape);
    };
  }, [entries]);
  if (!visible) return null;
  const open = () => {
    if (entries) return setEntries(null);
    setEntries(chapters);
  };
  const index = chapters.findIndex(item=>item.el===current);
  const next = chapters[index+1];
  const jump = el => {
    setEntries(null);
    if (!el?.isConnected) return;
    if (!el.hasAttribute('tabindex')) el.tabIndex = -1;
    el.focus({preventScroll:true});
    if (el.id === 'contenu') window.scrollTo(0,0);
    else el.scrollIntoView({block:'start'});
  };
  const top = L('Haut de page','Back to top',{ar:'أعلى الصفحة'});
  return (
    <aside className="hub-index print:hidden" ref={box}>
      {next && !entries && <button className="chapter-next" type="button"
        onClick={()=>jump(next.el)} title={next.label}
        aria-label={L('Section suivante','Next section',{ar:'القسم التالي'})+' · '+next.label}>
        <ArrowDown size={17} aria-hidden="true" />
      </button>}
      <button ref={trigger} type="button" aria-expanded={!!entries} onClick={open}>
        <List size={17} aria-hidden="true" />{L('Sommaire','Contents',{ar:'الفهرس'})}
        {index>=0 && <bdi dir="ltr">{index+1} / {chapters.length}</bdi>}
      </button>
      {entries && <div className="hub-index-list">
        <button type="button" onClick={() => jump(document.getElementById('contenu'))}>
          <ChevronsUp size={16} aria-hidden="true" />{top}
        </button>
        <button type="button" className="index-exports" onClick={() => {
          const group = document.getElementById('section-exports');
          jump(group?.querySelector('button.barre-section-pdf:enabled') || group);
        }}>
          <Download size={16} aria-hidden="true" />
          {L('Téléchargements','Downloads',{ar:'التنزيلات'})}
        </button>
        {entries.map(({el,label}, i) => <button type="button" key={i} aria-current={el===current?'location':undefined} onClick={() => jump(el)}><bdi>{String(i+1).padStart(2,'0')}</bdi>{label}</button>)}
      </div>}
    </aside>
  );
}
