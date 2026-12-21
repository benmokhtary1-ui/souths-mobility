import {useEffect, useId, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {Check, ChevronDown, Search, X} from 'lucide-react';
import {faireL} from './i18n/tr.js';
import './navigation.css';

const normal = text => String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();

// A native modal owns focus and Escape even when opened above a country profile.
export default function MenuSheet({lang, title, subtitle, icon:Icon, label, kind, items,
  current, actions=[], onChoose, numbered=false, counter, quiet=false}) {
  const L=faireL(lang);
  const ref=useRef(null);
  const id=useId();
  const [open,setOpen]=useState(false);
  const [q,search]=useState('');
  const matches=items.map((item,i)=>({...item,number:i+1}))
    .filter(item=>!q || normal([item.label,item.group,item.hint].join(' ')).includes(normal(q)));
  const clear=()=>{setOpen(false);search('')};
  const close=()=>{ref.current?.close();clear()};
  useEffect(()=>{
    const sheet=ref.current;
    if(!open || !sheet)return;
    sheet.showModal();
    const list=sheet.querySelector('.sheet-options');
    const row=list.querySelector('[aria-current]');
    if(row) list.scrollTop=row.offsetTop-(list.clientHeight-row.offsetHeight)/2;
    return ()=>{if(sheet.open)sheet.close()};
  },[open]);
  return <>
    <button type="button" className={'sheet-launch '+kind} onClick={()=>setOpen(true)}
      aria-expanded={open} aria-haspopup="dialog" aria-controls={open?id:undefined}>
      {Icon && <Icon size={18} aria-hidden="true"/>}<span>{label}</span>
      {counter && <bdi dir="ltr">{counter}</bdi>}
      {!quiet && <ChevronDown size={16} aria-hidden="true"/>}
    </button>
    {open && createPortal(<dialog id={id} ref={ref} className="mobility-sheet" aria-labelledby={id+'-title'}
      onCancel={e=>{e.preventDefault();close()}}
      onClick={e=>{e.stopPropagation();if(e.target===ref.current)close()}}>
      <div className="sheet-body">
        <div className="sheet-head">
          <div>
            {subtitle && <span>{subtitle}</span>}
            <h2 id={id+'-title'}>{title}</h2>
          </div>
          <button type="button" onClick={close} aria-label={L('Fermer le menu','Close menu',{ar:'إغلاق القائمة'})}><X size={20} aria-hidden="true"/></button>
        </div>
        {items.length>8 && <label className="sheet-search">
          <Search size={18} aria-hidden="true"/>
          <input type="search" value={q} onChange={e=>{search(e.target.value);ref.current.querySelector('.sheet-options').scrollTop=0}}
            aria-label={L('Filtrer la liste','Filter the list',{ar:'تصفية القائمة'})}
            placeholder={L('Filtrer la liste…','Filter the list…',{ar:'تصفية القائمة…'})}/>
        </label>}
        <div className="sheet-options">
          {!matches.length && <p role="status">{L('Aucun résultat','No matches',{ar:'لا توجد نتائج'})}</p>}
          {matches.map(({key,number,label,group,icon:ItemIcon},i)=><div key={key}>
            {group && group!==matches[i-1]?.group && <div className="sheet-group">{group}</div>}
            <button type="button" aria-current={key===current?'location':undefined} onClick={()=>{close();onChoose(key)}}>
              {ItemIcon?<ItemIcon size={19} aria-hidden="true"/>: numbered && <bdi dir="ltr">{String(number).padStart(2,'0')}</bdi>}
              <span>{label}</span>
              {key===current && <Check size={18} aria-hidden="true"/>}
            </button>
          </div>)}
        </div>
        {!!actions.length && <div className="sheet-actions">{actions.map(({icon:Action,label,run})=>
          <button key={label} type="button" onClick={()=>{close();run()}}><Action size={17} aria-hidden="true"/>{label}</button>)}</div>}
      </div>
    </dialog>,document.body)}
  </>;
}
