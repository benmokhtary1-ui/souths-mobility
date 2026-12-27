import React,{useEffect,useRef,useState} from 'react';
import {Copy,Check,X} from 'lucide-react';
import {nationalDocumentPortal} from './data/nationalSummary.js';
import {observationCitation} from './data/observationCitation.js';
import {faireL} from './i18n/tr.js';

// A single modal for each register. The reader can always select the exact
// text manually, even when clipboard permissions are unavailable.
export default function ObservationCitation({country,source,lang,onClose}){
 const L=faireL(lang),dialog=useRef(null),field=useRef(null),[status,setStatus]=useState('');
 const value=observationCitation(country,source,lang),alternate=nationalDocumentPortal(source);
 useEffect(()=>{const d=dialog.current;if(!d.open)d.showModal();return ()=>{if(d.open)d.close();};},[]);
 async function copyLink(){
  try{await navigator.clipboard.writeText(value.hubURL);setStatus('linked');}
  catch{setStatus('manual');}
 }
 async function copy(){
  try{await navigator.clipboard.writeText(value.text);setStatus('copied');}
  catch{field.current?.focus();field.current?.select();field.current?.scrollIntoView({block:'nearest'});setStatus('select');}
 }
 return <dialog ref={dialog} className="observation-citation print:hidden" aria-labelledby="observation-citation-title" onClose={e=>{if(!e.currentTarget.open)onClose()}}>
  <header><h2 id="observation-citation-title">{L('Citer cette observation','Cite this observation')}</h2><button type="button" className="citation-close" aria-label={L('Fermer','Close')} onClick={()=>dialog.current.close()}><X size={20}/></button></header>
  <div className="citation-body">
   <p>{L('La référence reprend la valeur enregistrée, sa définition, son périmètre et la source exacte.','The reference retains the recorded value, definition, coverage and exact source.')}</p>
   <label htmlFor="observation-citation-text">{L('Référence et contexte','Reference and context')}</label>
   <textarea id="observation-citation-text" ref={field} readOnly value={value.text} rows={9}/>
   <div className="citation-actions"><a href={value.sourceURL} target="_blank" rel="noopener noreferrer">{L('Document d’origine','Original document')} ↗</a><a href={value.hubURL} target="_blank" rel="noopener noreferrer">{L('Lien exact de l’observation','Exact observation link')} ↗</a>{alternate&&<a href={alternate} target="_blank" rel="noopener noreferrer">{L('Autre accès institutionnel','Alternative institutional access')} ↗</a>}</div>
   <button type="button" className="citation-permalink" onClick={copyLink}>{status==='linked'?L('Lien copié','Link copied'):L('Copier le lien direct','Copy direct link')}</button>
   {status==='manual'&&<input autoFocus readOnly aria-label={L('Lien direct','Direct link')} value={value.hubURL} onFocus={e=>e.target.select()} onClick={e=>e.currentTarget.select()}/>}
   <button type="button" className="citation-copy" onClick={copy}>{status==='copied'?<Check size={16}/>:<Copy size={16}/>} {status==='copied'?L('Référence copiée','Reference copied'):L('Copier la référence','Copy reference')}</button>
   <p role="status" className="citation-status">{status==='linked'?L('Lien direct copié.','Direct link copied.'):status==='manual'?L('Copiez le lien sélectionné.','Copy the selected link.'):status==='copied'?L('Référence complète copiée.','Complete reference copied.'):status==='select'?L('Utilisez la commande Copier sur le texte sélectionné.','Text selected: use the Copy command.'):''}</p>
  </div>
 </dialog>;
}
