import React,{useLayoutEffect,useRef,useState,useId} from 'react';
import {faireL} from './i18n/tr.js';
import './table-viewport.css';

// Preserve a table's native semantics and all its cells. Only when the table
// exceeds its reading column does the scroll region need a separate focus stop
// and a quiet visual instruction. ResizeObserver also covers folded sections.
export default function DataTableViewport({lang,className='',label,sticky=false,long=false,children}){
  const L=faireL(lang),ref=useRef(null),hintId=useId();
  const [overflow,setOverflow]=useState({x:false,y:false,width:0});
  useLayoutEffect(()=>{
    const node=ref.current;if(!node)return;
    const measure=()=>{
      const width=node.clientWidth,x=node.scrollWidth>width+2,y=node.scrollHeight>node.clientHeight+2;
      setOverflow(old=>old.x===x&&old.y===y&&old.width===width?old:{x,y,width});
    };
    measure();
    const ro=typeof ResizeObserver==='function'?new ResizeObserver(measure):null;
    ro?.observe(node);if(node.querySelector('table'))ro?.observe(node.querySelector('table'));
    window.addEventListener('resize',measure);
    return()=>{ro?.disconnect();window.removeEventListener('resize',measure)};
  },[children]);
  return <div className="data-table-shell">
    {overflow.x&&<p id={hintId} className="data-table-hint print:hidden"><span aria-hidden="true">↔</span> {L('Défiler pour lire toutes les colonnes','Scroll to read all columns')}</p>}
    <div ref={ref} className={'data-table-viewport '+className} data-overflow-x={overflow.x} data-sticky-label={sticky} data-long-table={long} style={overflow.width?{'--data-table-view-width':overflow.width+'px'}:undefined}
      tabIndex={overflow.x||overflow.y?0:undefined} role={overflow.x||overflow.y?'region':undefined}
      aria-label={overflow.x||overflow.y?label:undefined} aria-describedby={overflow.x?hintId:undefined}>
      {children}
    </div>
  </div>;
}
