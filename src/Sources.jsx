import React from 'react';
import {ExternalLink} from 'lucide-react';
import {faireL,tr} from './i18n/tr';

export default function Sources({items=[],lang='fr',note=null}) {
  const L=faireL(lang);
  const refs=items.map(item=>typeof item==='string'?{label:item}:item)
    .filter(item=>item?.label)
    .map(item=>({...item,label:typeof item.label==='string'?item.label:tr(item.label,lang)}))
    .filter((r,i,all)=>r.label && all.findIndex(o=>o.label===r.label && o.url===r.url)===i);
  if(!refs.length && !note) return null;
  const entry=({url,label},i)=><span className="provenance-item" key={i}>
    {url?<a href={url} target="_blank" rel="noopener noreferrer">{label}<ExternalLink size={13} aria-hidden="true"/></a>:label}
  </span>;
  return <div className="provenance" role="group" aria-label={L('Références','References',{ar:'المراجع'})}>
    <span className="provenance-lbl">{refs.length===0?L('Note','Note',{ar:'ملاحظة'}):refs.length===1?L('Source','Source',{ar:'المصدر'}):L('Sources','Sources',{ar:'المصادر'})}</span>
    <div className="source-list">
      {refs.slice(0,2).map(entry)}
      {refs.length>2 && <details key={refs[0].label}>
        <summary>{L('Autres références','More references',{ar:'مراجع إضافية'})} ({refs.length-2})</summary>
        {refs.slice(2).map(entry)}
      </details>}
      {note && <span className="provenance-note">{note}</span>}
    </div>
  </div>;
}
