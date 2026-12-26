import React,{createContext,useContext,useState} from 'react';
import {createPortal} from 'react-dom';
import {faireL} from './i18n/tr.js';
import SharePage from './SharePage.jsx';

// Exports keep their live filters and data in the components that own them,
// but all controls are rendered once at the end of the current reading page.
const ExportContext=createContext(undefined);
export function PageExport({children}){
  const destination=useContext(ExportContext);
  if(destination===undefined)return children; // isolated country profile
  return destination?createPortal(children,destination):null;
}
export function PageExports({children,lang,afterDownloads,sharePath}){
  const L=faireL(lang);
  const [destination,setDestination]=useState(null);
  return <ExportContext.Provider value={destination}>
    {children}
    <section className="page-downloads print:hidden" id="telechargements" aria-labelledby="downloads-title">
      <div className="amh-download-heading"><h2 id="downloads-title">{L('Téléchargements','Downloads')}</h2>{sharePath&&<SharePage key={sharePath} path={sharePath} lang={lang}/>}</div>
      <div className="download-actions" ref={setDestination}/>
    </section>
    {afterDownloads}
  </ExportContext.Provider>;
}
