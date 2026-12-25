import {useEffect,useState} from 'react';
import {documentViewURL,isDocumentPath,readDocumentView} from './data/documentSearch.js';
export default function useDocumentView(kind,collectionCount=0,entry=false){
 const read=()=>readDocumentView(kind,location.search,location.hash,collectionCount,entry);
 const [view,setView]=useState(read);
 useEffect(()=>{
  const sync=()=>{if(isDocumentPath(kind,location.pathname))setView(read())};
  window.addEventListener('popstate',sync);window.addEventListener('hashchange',sync);
  return()=>{window.removeEventListener('popstate',sync);window.removeEventListener('hashchange',sync)};
 },[kind,collectionCount,entry]);
 function update(patch){
  const next={...view,...patch};
  setView(next);
  if(isDocumentPath(kind,location.pathname)){
   const url=documentViewURL(kind,next,location.href);
   if(url.href!==location.href)history.replaceState(history.state,'',url);
  }
 }
 return [view,update];
}
