import {useEffect,useState} from 'react';
import {loadCorpus,peekCorpus} from './data/lazyCorpus.js';
import {faireL} from './i18n/tr.js';

const titles={
  evidence:{fr:'Vérification des affirmations',en:'Evidence check'},
  library:{fr:'Bibliothèque',en:'Library'},
  glossary:{fr:'Glossaire',en:'Glossary'},
};

// Keep the navigation mounted while the requested collection arrives. The
// reading component receives the very same collection used by global search.
export default function CorpusView({kind,Component,lang,children,...props}){
  const L=faireL(lang);
  const [record,setRecord]=useState(null);
  const data=peekCorpus(kind)||(record?.kind===kind?record.data:null);
  const failed=record?.kind===kind&&record.error;
  useEffect(()=>{
    if(peekCorpus(kind))return;
    let cancelled=false;
    loadCorpus(kind).then(data=>{if(!cancelled)setRecord({kind,data});},
      error=>{if(!cancelled)setRecord({kind,error});});
    return()=>{cancelled=true};
  },[kind]);
  if(data)return <Component {...props} lang={lang} corpus={data}>{children}</Component>;
  return <div className="space-y-8">
    {children}
    <section className="corpus-loading" aria-busy={!failed}>
      <h1>{titles[kind][lang]||titles[kind].fr}</h1>
      {failed?<><p role="alert">{L('Le contenu n’a pas pu être chargé. Vérifiez votre connexion.','The content could not be loaded. Check your connection.')}</p>
        <button type="button" className="couche-btn" onClick={()=>window.location.reload()}>{L('Recharger la page','Reload page')}</button></>:
        <p role="status">{L('Chargement des données…','Loading data…')}</p>}
    </section>
  </div>;
}
