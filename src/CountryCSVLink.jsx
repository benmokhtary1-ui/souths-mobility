import {recordDownload,markGeneratedDownload} from './analyticsEvents.js';
import {useRef,useState} from 'react';
import {compressedAvailable,compressedCountryCSV,rawCountryCSVAvailable} from './data/nationalTransport.js';
import {faireL} from './i18n/tr.js';

// The href always points to the official, unchanged raw export. Only a
// regular download click uses the smaller lossless archive when supported.
export default function CountryCSVLink({iso,lang='fr',children,...props}){
 const L=faireL(lang),[busy,setBusy]=useState(false),[failed,setFailed]=useState(false),pending=useRef(false);
 const href='/data/national-sources/'+iso+'.csv',name=iso+'.csv';
 const download=(url)=>{
  const link=document.createElement('a');link.href=url;link.download=name;
  markGeneratedDownload(link);document.body.append(link);try{link.click();recordDownload({format:'csv',scope:'country'});}finally{link.remove();}
 };
 async function click(e){
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!compressedAvailable())return;
  e.preventDefault();if(pending.current)return;
  pending.current=true;setBusy(true);setFailed(false);
  try{
   const blob=await compressedCountryCSV(iso);
   const url=URL.createObjectURL(blob);
   try{download(url)}finally{setTimeout(()=>URL.revokeObjectURL(url),60000)}
  }catch{if(await rawCountryCSVAvailable(iso))download(href);else setFailed(true);}
  finally{pending.current=false;setBusy(false)}
 }
 return <><a {...props} href={href} download={name} aria-busy={busy||undefined} onClick={click}>{children}{busy&&<span role="status" className="sr-only">{L('Préparation du CSV…','Preparing CSV…')}</span>}</a>{failed&&<span role="alert" className="country-csv-error">{L('CSV indisponible. Réessayez.','CSV unavailable. Try again.')}</span>}</>;
}
