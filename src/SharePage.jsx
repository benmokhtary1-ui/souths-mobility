import React,{useEffect,useRef,useState} from 'react';
import {Share2,Check} from 'lucide-react';
import {shareResourceURL} from './data/shareResource.js';
import {faireL} from './i18n/tr.js';

export default function SharePage({path,lang='fr',profile=false}){
  const L=faireL(lang),[status,setStatus]=useState(''),[manual,setManual]=useState('');
  const timer=useRef(null),field=useRef(null),trigger=useRef(null);
  useEffect(()=>{setManual('');setStatus('');return ()=>clearTimeout(timer.current);},[path,lang]);
  useEffect(()=>{if(manual){field.current?.focus();field.current?.select();}},[manual]);
  const map=/^\/(?:fr|en)\/atlas(?:\?|$)/.test(path);
  const label=profile?L('Partager la fiche','Share profile'):map?L('Partager la carte','Share map'):L('Partager cette page','Share this page');
  function closeManual(){setManual('');trigger.current?.focus();}
  async function share(){
    if(manual){closeManual();return;}
    const url=shareResourceURL(path,location.origin);
    if(!url)return;
    if(typeof navigator.share==='function'){
      try{await navigator.share({title:document.title,url});return;}catch(e){if(e?.name==='AbortError')return;}
    }
    if(navigator.clipboard?.writeText){
      try{await navigator.clipboard.writeText(url);setManual('');setStatus(L('Lien copié','Link copied'));clearTimeout(timer.current);timer.current=setTimeout(()=>setStatus(''),2200);return;}catch{}
    }
    setManual(url);
  }
  return <div className="amh-share print:hidden">
    <button type="button" ref={trigger} onClick={share} className="amh-share-button" aria-label={manual?L('Fermer le partage','Close sharing'):label}>
      {status?<Check size={17} aria-hidden="true"/>:<Share2 size={17} aria-hidden="true"/>}<span>{manual?L('Fermer','Close'):status||label}</span>
    </button>
    <span className="sr-only" role="status" aria-live="polite">{status}</span>
    {manual&&<label className="amh-share-manual">{L('Copier l’adresse','Copy the address')} <input ref={field} readOnly value={manual} onFocus={e=>e.currentTarget.select()} onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();closeManual();}}}/></label>}
  </div>;
}
