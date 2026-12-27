import React from 'react';
import ReferenceText from './ReferenceText.jsx';
import {faireL,tr} from './i18n/tr';

export default function Sources({items=[],lang='fr',note=null,qualifyUnlinked=false}) {
  const L=faireL(lang);
  // A citation that already contains its original URL should be a link,
  // never repeat the bare URL alongside a second link to the same document.
  const norm=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\bhcr\b/g,'unhcr').replace(/\boim\b/g,'iom').replace(/\bcedeao\b/g,'ecowas').replace(/[^a-z0-9]+/g,' ').trim();
  const refs=[];
  for(const item of items){
    const source=typeof item==='string'?{label:item}:item;
    if(!source?.label)continue;
    const label=String(typeof source.label==='string'?source.label:tr(source.label,lang));
    if(!label)continue;
    const raw=!source.url&&label.match(/^(.*?)\s*[·—–]\s*(https?:\/\/\S+)$/);
    const ref=raw?{...source,label:raw[1].trim(),url:raw[2],rawCitation:true}:{...source,label};
    // A linked reference supersedes its plain-text twin in either order.
    // Distinct URLs (including different pages) remain independently citable.
    const sameLabel=r=>norm(r.label)===norm(ref.label);
    if(refs.some(r=>sameLabel(r)&&(!ref.url||r.url===ref.url)))continue;
    if(ref.url){
      const plain=refs.findIndex(r=>!r.url&&sameLabel(r));
      if(plain!==-1){refs[plain]=ref;continue;}
    }
    // Merge the repeated raw URL, retaining differing citation details.
    const link=ref.rawCitation&&refs.find(r=>r.url===ref.url);
    if(link){
      if(!norm(link.label).includes(norm(ref.label))&&!norm(ref.label).includes(norm(link.label)))link.label=ref.label+' · '+link.label;
      else if(ref.label.length>link.label.length)link.label=ref.label;
    }else refs.push(ref);
  }
  if(!refs.length && !note) return null;
  const entry=({url,label},i)=><span className="provenance-item" key={i}>
    {url?<a href={url} target="_blank" rel="noopener noreferrer"><ReferenceText label={label}/></a>:label}
  </span>;
  return <div className="provenance" role="group" aria-label={refs.length===0?L('Note','Note'):refs.length===1?L('Source','Source'):L('Sources','Sources')}>
    <span className="provenance-lbl">{refs.length===0?L('Note','Note'):refs.length===1?L('Source','Source'):L('Sources','Sources')}</span>
    <div className="source-list">
      {refs.map(entry)}
      {note && <span className="provenance-note">{note}</span>}
      {qualifyUnlinked&&refs.some(r=>!r.url)&&<span className="provenance-note">{L('Lien direct non renseigné pour certaines références.','No direct link specified for some references.')}</span>}
    </div>
  </div>;
}
