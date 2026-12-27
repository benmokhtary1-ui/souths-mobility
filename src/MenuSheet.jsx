import {useEffect, useId, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {Check, ChevronDown, Search, X} from 'lucide-react';
import {faireL} from './i18n/tr.js';
import './navigation.css';

// Treat accents, apostrophes and hyphens as typing variants, without
// changing the names, grouping or canonical keys of the actual choices.
const normal = text => String(text??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu,' ').trim();

// A native modal owns focus and Escape even when opened above a country profile.
export default function MenuSheet({lang, title, subtitle, icon:Icon, label, kind, items,
  current, actions=[], onChoose, numbered=false, counter, quiet=false, searchLabel}) {
  const L=faireL(lang);
  const ref=useRef(null), triggerRef=useRef(null), searchRef=useRef(null);
  const keyboardOpen=useRef(false);
  const id=useId();
  const [open,setOpen]=useState(false);
  const [q,search]=useState('');
  const query=normal(q),terms=query.split(' ').filter(Boolean);
  const choices=open?items.map((item,i)=>({...item,number:i+1})):[];
  // Two-letter codes such as CI and MA identify a country unambiguously
  // when an actual code is supplied in the existing choice's hint.
  const codeMatches=/^[a-z]{2}$/.test(query)?choices.filter(item=>normal(item.hint)===query):[];
  const matches=codeMatches.length?codeMatches:choices
    .filter(item=>{const words=normal([item.label,item.group,item.hint,item.alias].join(' '));return terms.every(term=>words.includes(term));});
  const close=(restore=true)=>{
    ref.current?.close();setOpen(false);search('');
    if(restore)triggerRef.current?.focus({preventScroll:true});
  };
  const choose=key=>{close(false);onChoose(key)};
  const options=()=>[...(ref.current?.querySelectorAll('.sheet-options button[data-sheet-option]')||[])];
  const focusOption=index=>{
    const rows=options(),row=rows[Math.max(0,Math.min(rows.length-1,index))];
    if(!row)return;
    row.focus({preventScroll:true});
    row.scrollIntoView({block:'nearest',behavior:'instant'});
  };
  const resetFilter=()=>{search('');if(ref.current)ref.current.querySelector('.sheet-options').scrollTop=0;searchRef.current?.focus({preventScroll:true})};
  useEffect(()=>{
    const sheet=ref.current;
    if(!open || !sheet)return;
    if(!sheet.open)sheet.showModal();
    const list=sheet.querySelector('.sheet-options');
    // On mobile the keyboard can shrink the visual viewport without
    // resizing the layout viewport or changing dvh.
    const viewport=window.visualViewport;
    const fit=()=>{
      if(!viewport||viewport.scale!==1){
        sheet.style.removeProperty('--sheet-visible');
        sheet.style.removeProperty('--sheet-bottom');
        return;
      }
      sheet.style.setProperty('--sheet-visible',viewport.height+'px');
      sheet.style.setProperty('--sheet-bottom',Math.max(0,window.innerHeight-viewport.offsetTop-viewport.height)+'px');
    };
    fit();
    viewport?.addEventListener('resize',fit);
    viewport?.addEventListener('scroll',fit);
    const row=list.querySelector('[aria-current]');
    if(row)list.scrollTop=row.offsetTop-(list.clientHeight-row.offsetHeight)/2;
    // On a touch device, opening a list need not summon its keyboard.
    if(searchRef.current&&(keyboardOpen.current||window.matchMedia('(pointer: fine)').matches))searchRef.current.focus({preventScroll:true});
    else if(keyboardOpen.current)(row||list.querySelector('button[data-sheet-option]'))?.focus({preventScroll:true});
    return ()=>{
      viewport?.removeEventListener('resize',fit);
      viewport?.removeEventListener('scroll',fit);
      if(sheet.open)sheet.close();
    };
  },[open]);
  return <>
    <button ref={triggerRef} type="button" className={'sheet-launch '+kind} onClick={e=>{keyboardOpen.current=e.detail===0;setOpen(true)}}
      aria-expanded={open} aria-haspopup="dialog" aria-controls={open?id:undefined}>
      {Icon && <Icon size={18} aria-hidden="true"/>}<span>{label}</span>
      {counter && <bdi dir="ltr">{counter}</bdi>}
      {!quiet && <ChevronDown size={16} aria-hidden="true"/>}
    </button>
    {open && createPortal(<dialog id={id} ref={ref} className="mobility-sheet" data-filterable={items.length>8} aria-labelledby={id+'-title'}
      onCancel={e=>{e.preventDefault();close()}}
      onKeyDown={e=>{if(e.key==='Escape'&&!e.nativeEvent.isComposing){e.preventDefault();e.stopPropagation();if(q)resetFilter();else close()}}}
      onClick={e=>{e.stopPropagation();if(e.target===ref.current)close()}}>
      <div className="sheet-body">
        <div className="sheet-head">
          <div>
            {subtitle && <span>{subtitle}</span>}
            <h2 id={id+'-title'}>{title}</h2>
          </div>
          <button type="button" onClick={()=>close()} aria-label={L('Fermer le menu','Close menu')}><X size={20} aria-hidden="true"/></button>
        </div>
        {items.length>8 && <label className="sheet-search">
          <Search size={18} aria-hidden="true"/>
          <input ref={searchRef} type="search" value={q} onChange={e=>{search(e.target.value);ref.current.querySelector('.sheet-options').scrollTop=0}}
            onKeyDown={e=>{if(e.nativeEvent.isComposing)return;if(e.key==='ArrowDown'&&matches.length){e.preventDefault();focusOption(0)}else if(e.key==='Enter'&&matches.length){e.preventDefault();if(matches.length===1)choose(matches[0].key);else focusOption(0)}}}
            aria-label={searchLabel||L('Filtrer la liste','Filter the list')} aria-controls={id+'-options'}
            placeholder={searchLabel||L('Filtrer la liste…','Filter the list…')}/>
        </label>}
        {terms.length>0&&matches.length>0&&<p className="sheet-result-count" role="status">{L(matches.length+' / '+items.length+' choix',matches.length+' / '+items.length+' choices')}</p>}
        <div className="sheet-options" id={id+'-options'} onKeyDown={e=>{
          if(e.nativeEvent.isComposing||!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;
          const rows=options(),i=rows.indexOf(document.activeElement);if(i<0)return;
          e.preventDefault();if(e.key==='Home')focusOption(0);else if(e.key==='End')focusOption(rows.length-1);
          else if(e.key==='ArrowUp'&&i===0&&searchRef.current)searchRef.current.focus({preventScroll:true});
          else focusOption(i+(e.key==='ArrowDown'?1:-1));
        }}>
          {!matches.length && <div className="sheet-empty"><p role="status">{L('Aucun résultat','No matches')}</p>{q&&<button type="button" className="sheet-clear-query" onClick={resetFilter}>{L('Effacer la recherche','Clear search')}</button>}</div>}
          {matches.map(({key,number,label,group,icon:ItemIcon},i)=><div key={key}>
            {group && group!==matches[i-1]?.group && <div className="sheet-group">{group}</div>}
            <button type="button" data-sheet-option aria-current={key===current?'location':undefined} onClick={()=>choose(key)}>
              {ItemIcon?<ItemIcon size={19} aria-hidden="true"/>: numbered && <bdi dir="ltr">{String(number).padStart(2,'0')}</bdi>}
              <span>{label}</span>
              {key===current && <Check size={18} aria-hidden="true"/>}
            </button>
          </div>)}
        </div>
        {!!actions.length && <div className="sheet-actions">{actions.map(({icon:Action,label,run})=>
          <button key={label} type="button" onClick={()=>{close(false);run()}}><Action size={17} aria-hidden="true"/>{label}</button>)}</div>}
      </div>
    </dialog>,document.body)}
  </>;
}
