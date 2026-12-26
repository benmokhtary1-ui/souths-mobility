import {rememberReadingPosition} from './navigationHistory.js';
import MenuSheet from './MenuSheet.jsx';
import {createPortal} from 'react-dom';
import {useEffect,useState} from 'react';
import {List,ChevronsUp,Download} from 'lucide-react';
import {faireL} from './i18n/tr';
// Read headings when the menu opens, including the current subtab and language.
export default function ReadingIndex({ lang, section }) {
  const L = faireL(lang);
  const [visible, show] = useState(false);
  const [obstructing,setObstructing]=useState(false);
  const [current, setCurrent] = useState(null);
  const [chapters,setChapters] = useState([]);
  const [localIndex,setLocalIndex]=useState(false);
  useEffect(() => {
    const root = document.getElementById('contenu');
    if (!root) return;
    const footer = document.querySelector('footer');
    let nodes = [], frame = 0, dirty = true;
    const update = () => {
      frame = 0;
      const beyond = window.scrollY > window.innerHeight * .7;
      // Keep the floating contents control in the reading area, away from
      // footer citations, contact details and the last download links.
      const footerTop = footer?.getBoundingClientRect().top ?? Infinity;
      show(beyond && footerTop >= window.innerHeight - 8);

      if (dirty) {
        dirty = false;
        const explicit=!!root.querySelector('#reading-contents');
        setLocalIndex(explicit);
        nodes = explicit?[]: [...root.querySelectorAll('h2,h3,summary[data-chapter]')].filter(el =>
          (el.tagName==='SUMMARY' && el.getClientRects().length && !el.parentElement?.parentElement?.closest('details:not([open])')) ||
          el.getClientRects().length && !el.closest('button,summary,[aria-hidden="true"],.sr-only,[role="dialog"],details:not([open])') &&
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
        [...r.addedNodes,...r.removedNodes].some(n=>n.matches?.('h2,h3,summary[data-chapter],#reading-contents') || n.querySelector?.('h2,h3,summary[data-chapter],#reading-contents')))) invalidate();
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
  // A floating index is a convenience, never a lid over a data control.
  // On narrow screens scan its small footprint only, on animation frames.
  // Visibility (rather than removal) keeps the footprint measurable; the
  // index returns as soon as the next usable controls clear it.
  useEffect(()=>{
    if(!visible || (!localIndex&&chapters.length<5))return;
    const narrow=window.matchMedia('(max-width: 900px)');
    let frame=0;
    const check=()=>{
      frame=0;
      const dock=document.querySelector('aside.hub-index');
      const root=document.getElementById('contenu');
      if(!narrow.matches||!dock||!root||dock.contains(document.activeElement)){
        setObstructing(false);return;
      }
      const r=dock.getBoundingClientRect();
      const interactive='a[href],button,summary,input,select,textarea,[role="button"],[role="link"]';
      const xs=[r.left+2,(r.left+r.right)/2,r.right-2];
      const ys=[r.top+2,(r.top+r.bottom)/2,r.bottom-2];
      const blocked=xs.some(x=>ys.some(y=>document.elementsFromPoint(x,y).some(el=>{
        const target=el.closest(interactive);
        return target&&root.contains(target)&&target.getClientRects().length&&!target.closest('[aria-hidden="true"],[disabled]');
      })));
      setObstructing(blocked);
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(check)};
    schedule();
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule)};
  },[visible,localIndex,chapters.length]);
  const index = chapters.findIndex(item=>item.el===current);
  const jump = el => {

    if (!el?.isConnected) return;
    if(el.tagName==='SUMMARY')el.parentElement.open=true;
    else if (!el.hasAttribute('tabindex')) el.tabIndex = -1;
    // A section selected in the reading menu is a shareable place, just like
    // a section selected in an explicit page contents list.
    if(el.id){
      const hash=el.id==='contenu'?'':'#'+el.id;
      if(location.hash!==hash){rememberReadingPosition();history.pushState({...history.state,amhScroll:0},'',location.pathname+location.search+hash);}
    }
    el.focus({preventScroll:true});
    if (el.id === 'contenu') window.scrollTo({top:0,behavior:'instant'});
    else el.scrollIntoView({block:'start',behavior:'instant'});
  };
  const title=L('Sommaire','Contents');
  const actions=[{icon:ChevronsUp,label:L('Haut de page','Back to top'),run:()=>jump(document.getElementById('contenu'))}];
  const group=typeof document!=='undefined' && document.getElementById('telechargements');
  if(group)actions.push({icon:Download,label:L('Téléchargements','Downloads'),
    run:()=>{jump(group);group.querySelector('button.barre-section-pdf:enabled,button:enabled')?.focus({preventScroll:true});}});
  const menu=kind=><MenuSheet kind={kind} lang={lang} title={title} subtitle={section}
    icon={List} label={title} numbered quiet current={index} onChoose={i=>jump(chapters[i].el)}
    items={chapters.map(({label},i)=>({key:i,label}))} actions={actions}
    />;
  // One optional index for genuinely long pages. No duplicate next-section
  // arrow or secondary menu in the main navigation.
  return visible && (localIndex||chapters.length>=5) ? createPortal(<aside className="hub-index print:hidden" data-obstructing={obstructing?"true":"false"} aria-hidden={obstructing?true:undefined}>
    {localIndex?<a href="#reading-contents" className="contents-return" onClick={e=>{if(e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();jump(document.getElementById('reading-contents'));}}}><List size={16} aria-hidden="true"/>{title}</a>:menu('browse-floating')}
  </aside>,document.body):null;
}
