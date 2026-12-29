import {useEffect,useState} from 'react';
import {loadCorpus,peekCorpus} from './data/lazyCorpus.js';
import {faireL} from './i18n/tr.js';
import PagePending from './PagePending.jsx';

const titles={
  evidence:{fr:'Vérification des affirmations',en:'Evidence check'},
  library:{fr:'Bibliothèque',en:'Library'},
  glossary:{fr:'Glossaire',en:'Glossary'},
};

// Reuse one requested collection across views, even after changing routes.
export function useCorpusRecord(kind,enabled=true){
  const [record,setRecord]=useState(null);
  const data=enabled?(peekCorpus(kind)||(record?.kind===kind?record.data:null)):null;
  const failed=enabled&&record?.kind===kind&&record.error;
  useEffect(()=>{
    // Check the rendered value. A request may finish before this effect runs.
    if(!enabled||data)return;
    let cancelled=false;
    loadCorpus(kind).then(data=>{if(!cancelled)setRecord({kind,data});},
      error=>{if(!cancelled)setRecord({kind,error});});
    return()=>{cancelled=true};
  },[kind,enabled,data]);
  return {data,failed};
}

export function CorridorLoading({lang,failed}){
  const L=faireL(lang);
  return <section className="corpus-loading" aria-busy={!failed}>
    <h2>{L('Stocks bilatéraux de migrants intra-africains','Bilateral stocks of intra-African migrants')}</h2>
    {failed?<><p role="alert">{L('La matrice n’a pas pu être chargée. Les autres cartes restent accessibles.','The matrix could not be loaded. Other maps are still available.')}</p><button type="button" className="couche-btn" onClick={()=>window.location.reload()}>{L('Recharger la page','Reload page')}</button></>:
      <p role="status">{L('Chargement des 2 862 couples bilatéraux…','Loading 2,862 bilateral pairs…')}</p>}
  </section>
}

// Keep navigation mounted while the requested collection arrives.
export default function CorpusView({kind,Component,preload,lang,children,...props}){
  const L=faireL(lang);
  const {data,failed}=useCorpusRecord(kind);
  // Fetch the requested view and its corpus in parallel, never on unrelated pages.
  useEffect(()=>{preload?.().catch(()=>{});},[preload]);
  if(data)return <Component {...props} lang={lang} corpus={data}>{children}</Component>;
  return <div className="space-y-8">
    {children}
    {failed?<section className="corpus-loading">
      <h1>{titles[kind][lang]||titles[kind].fr}</h1>
      <p role="alert">{L('Le contenu n’a pas pu être chargé. Vérifiez votre connexion.','The content could not be loaded. Check your connection.')}</p>
      <button type="button" className="couche-btn" onClick={()=>window.location.reload()}>{L('Recharger la page','Reload page')}</button>
    </section>:<PagePending lang={lang} label={titles[kind][lang]||titles[kind].fr} corpus/>}
  </div>;
}
