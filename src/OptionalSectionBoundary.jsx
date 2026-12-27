// An optional, late-loaded feature must never take the research page down.
import React from 'react';
import {faireL} from './i18n/tr.js';
export default class OptionalSectionBoundary extends React.Component{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true};}
 render(){return this.state.failed?(this.props.fallback??null):this.props.children;}
}
export function BlockUnavailable({lang='fr',rows=false}){
 const L=faireL(lang);
 const message=L('Ce contenu n’a pas pu être chargé. Les autres éléments de la page restent accessibles.','This content could not be loaded. The rest of the page remains accessible.');
 const retry=<button type="button" className="registry-reset" onClick={()=>location.reload()}>{L('Recharger la page','Reload page')}</button>;
 return rows?<div className="fiche-releve-ligne"><dt>{message}</dt><dd>{retry}</dd></div>:<div className="national-load-status" role="status"><p className="note-source">{message}</p>{retry}</div>;
}
