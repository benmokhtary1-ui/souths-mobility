import React, {useLayoutEffect, useRef, useState} from 'react';
import {X} from 'lucide-react';
import {faireL} from './i18n/tr';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Interpolate the actual projected frame. A second selection starts at the current frame.
export function useMapCamera(target) {
  const ref = useRef(null);
  const first = useRef(target);
  useLayoutEffect(() => {
    const svg = ref.current;
    const start = svg.getAttribute('viewBox');
    if (start === target) return;
    if (reduced()) { svg.setAttribute('viewBox',target); return; }
    const a = start.split(' ').map(Number);
    const b = target.split(' ').map(Number);
    const t0 = performance.now();
    let frame;
    function pan(now) {
      const p = Math.min(1,Math.max(0,(now-t0)/640));
      const t = p*p*(3-2*p);
      svg.setAttribute('viewBox', p===1 ? target : a.map((v,i)=>v+(b[i]-v)*t).join(' '));
      if (p<1) frame = requestAnimationFrame(pan);
    }
    frame = requestAnimationFrame(pan);
    return () => cancelAnimationFrame(frame);
  },[target]);
  return {ref,viewBox:first.current};
}

// Compare values only inside a single series, with its own scale and units.
export function CompareBars({rows,lang,unitTotal,unit,format,note}) {
  const L = faireL(lang);
  const [anchor,setAnchor] = useState(null);
  const base = rows.find(r=>r.name===anchor);
  const max = Math.max(1,...rows.map(r=>r.value));
  return <div className="compare-bars" data-reference={!!base}>
    <div className="compare-header print:hidden">
      <span aria-live="polite">{base ? L('Référence','Reference')+' · '+base.name :
        L('Choisissez une barre pour comparer les écarts.','Select a bar to compare differences.')}</span>
      {base && <button type="button" onClick={()=>setAnchor(null)}>
        <X size={14} aria-hidden="true"/>{L('Effacer','Clear')}
      </button>}
    </div>
    {base?.href&&<p className="compare-profile-link print:hidden"><a className="chart-country-link" href={base.href}>{L('Fiche pays','Country profile')} · {base.name} →</a></p>}
    {unitTotal>0&&<p className="compare-denominator">{L('Parts du total des effectifs renseignés :','Shares of total reported counts:')} <bdi>{format(unitTotal)}</bdi> {unit||L('personnes','people')}</p>}
    <div className="compare-axis" aria-hidden="true"><span>0</span><span>{format(max)} {unit||L('personnes','people')}</span></div>
    {rows.map(r=>{
      const delta = base ? r.value-base.value : 0;
      return <button key={r.name} type="button" className="compare-line"
        aria-pressed={base?.name===r.name}
        onClick={()=>setAnchor(base?.name===r.name ? null : r.name)}>
        <span>{r.name}</span>
        <bdi>{format(r.value)} {unit}{unitTotal ? ' · '+Math.round(r.value/unitTotal*100)+' %' : ''}</bdi>
        <span className="compare-track" aria-hidden="true">
          <span style={{width:(100*r.value/max)+'%',backgroundColor:r.color}} />
          {base && <i className="print:hidden" style={{insetInlineStart:(100*base.value/max)+'%'}}/>}
        </span>
        {base && <bdi dir="ltr" className="compare-gap print:hidden">{delta>0?'+':delta<0?'−':''}{format(Math.abs(delta))} {unit}</bdi>}
      </button>;
    })}
    {note && <p className="note-source">{note}</p>}
  </div>;
}
