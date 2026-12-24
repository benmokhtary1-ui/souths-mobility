import {rememberReadingPosition} from './navigationHistory.js';
import React from 'react';
import {faireL} from './i18n/tr.js';

// Editorial links to stable headings; no additional route or panel state.
export default function DossierIndex({lang,items}){
  const L=faireL(lang);
  return <nav id="reading-contents" className="reading-index print:hidden" tabIndex={-1} aria-label={L('Accès rapide','Jump to a section')}>
    <span className="reading-index-label">{L('Accès rapide','Jump to a section')}</span>
    <ul>{items.map(([id,fr,en])=><li key={id}><a href={'#'+id} onClick={e=>{
      if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      const el=document.getElementById(id);
      if(!el)return; // Native fragment navigation remains the fallback.
      e.preventDefault();
      if(window.location.hash!=='#'+id){rememberReadingPosition();window.history.pushState({...window.history.state,amhScroll:0},'',window.location.pathname+window.location.search+'#'+id);}
      for(let node=el;node;node=node.parentElement)if(node.tagName==='DETAILS')node.open=true;
      if(!el.hasAttribute('tabindex'))el.tabIndex=-1;
      el.focus({preventScroll:true});
      el.scrollIntoView({block:'start',behavior:'instant'});
      // Long layouts may finish rendering images/cards after the click.
      // Re-resolve the target in the next layout frame without adding history.
      requestAnimationFrame(()=>{
        const target=document.getElementById(id);
        if(!target||window.location.hash!=='#'+id)return;
        if(!target.hasAttribute('tabindex'))target.tabIndex=-1;
        target.focus({preventScroll:true});
        target.scrollIntoView({block:'start',behavior:'instant'});
      });
    }}>{L(fr,en)}</a></li>)}</ul>
  </nav>;
}
