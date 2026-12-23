import React,{createContext,useContext,useState} from 'react';
import {createPortal} from 'react-dom';
import {faireL} from './i18n/tr.js';

// Exports keep their live filters and data in the components that own them,
// but all controls are rendered once at the end of the current reading page.
const ExportContext=createContext(undefined);
export function PageExport({children}){
  const destination=useContext(ExportContext);
  if(destination===undefined)return children; // isolated country profile
  return destination?createPortal(children,destination):null;
}
export function PageExports({children,lang,section}){
  const L=faireL(lang);
  const [destination,setDestination]=useState(null);
  return <ExportContext.Provider value={destination}>
    {children}
    <section className="page-downloads print:hidden" id="telechargements" aria-labelledby="downloads-title">
      <h2 id="downloads-title">{section==='home'?L('La note d’ouverture en PDF','Opening note as PDF'):L('Téléchargements','Downloads')}</h2>
      {section==='home'&&<p>{L('La synthèse de cette note et de ses quatre perspectives, avec leurs sources.','A concise version of this note and its four perspectives, with their sources.')}</p>}
      <div className="download-actions" ref={setDestination}/>
    </section>
  </ExportContext.Provider>;
}
