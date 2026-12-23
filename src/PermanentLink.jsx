import React,{useState} from 'react';
import {Link2,Check} from 'lucide-react';
import {faireL} from './i18n/tr.js';
export default function PermanentLink({lang,path,label}){
  const L=faireL(lang);
  const [copied,setCopied]=useState(false);
  async function copy(e){
    // Modified click retains the link's native open-in-new-tab behavior.
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
    if(!navigator.clipboard?.writeText)return;
    e.preventDefault();
    try{await navigator.clipboard.writeText(new URL(path,location.origin).href);setCopied(true);setTimeout(()=>setCopied(false),1800);}
    catch{window.location.assign(path);}
  }
  return <a href={path} className="permanent-link print:hidden" onClick={copy} aria-live="polite" title={L('Copier une adresse précise et partageable','Copy a precise, shareable address')}>
    {copied?<Check size={15} aria-hidden="true"/>:<Link2 size={15} aria-hidden="true"/>}{copied?L('Lien copié','Link copied'):label}
  </a>;
}
