import React, {useEffect, useRef, useState} from 'react';
import {Play, Pause, RotateCcw, X} from 'lucide-react';

// Interior points in AFRICA_VIEWBOX units. These are editorial stops, not routes.
const stops = [
  ['504',240,85,'Afrique du Nord','North Africa','شمال أفريقيا'],
  ['686',125,360,'Afrique de l’Ouest','West Africa','غرب أفريقيا'],
  ['120',455,540,'Afrique centrale','Central Africa','وسط أفريقيا'],
  ['404',780,605,'Afrique de l’Est','East Africa','شرق أفريقيا'],
  ['710',605,1125,'Afrique australe','Southern Africa','الجنوب الأفريقي'],
];
const duration = 5400;
const last = stops.length - 1;

export function useAtlasTour() {
  const [index, setIndex] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const stage = useRef(null);
  const pause = () => setPlaying(false);
  const exit = () => { pause(); setIndex(-1); };
  const seek = i => { pause(); setIndex(i); };
  const toggle = () => {
    if (playing) return pause();
    if (index < 0 || index === last) setIndex(0);
    setPlaying(true);
  };
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (index === last) setPlaying(false);
      else setIndex(index + 1);
    }, duration);
    const hide = () => { if (document.hidden) setPlaying(false); };
    const observer = typeof IntersectionObserver === 'undefined' ? null :
      new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) setPlaying(false);
      });
    if (stage.current) observer?.observe(stage.current);
    document.addEventListener('visibilitychange', hide);
    return () => {
      clearTimeout(timer);
      observer?.disconnect();
      document.removeEventListener('visibilitychange', hide);
    };
  }, [index, playing]);
  const stop = stops[index];
  const camera = stop ? {
    transform: 'translate(' + (503 - 1.55*stop[1]) + 'px,' + (689 - 1.55*stop[2]) + 'px) scale(1.55)'
  } : undefined;
  return {stage, index, playing, stop, camera, exit, seek, toggle};
}

export function TourControls({tour, name, L}) {
  const {stop,index,playing,seek,toggle,exit} = tour;
  const replay = index === last;
  const Icon = playing ? Pause : replay ? RotateCcw : Play;
  const label = playing ? L('Pause','Pause',{ar:'إيقاف مؤقت'}) :
    replay ? L('Revoir','Replay',{ar:'إعادة العرض'}) :
    stop ? L('Reprendre','Resume',{ar:'متابعة'}) : L('Parcours guidé','Guided tour',{ar:'جولة إرشادية'});
  const region = row => L(row[3],row[4],{ar:row[5]});
  return <div className="tour-panel" style={{'--interval':duration+'ms'}}>
    <div className="tour-controls">
      <button type="button" className="tour-play" onClick={toggle}>
        <Icon size={15} aria-hidden="true" />{label}
      </button>
      <div className="tour-steps">
        {stops.map((row,i) => {
          const title = region(row)+' · '+name(row[0]);
          return <button type="button" key={row[0]} title={title} aria-label={title}
            aria-current={index === i ? 'step' : undefined}
            data-running={playing && i === index} data-past={i < index}
            onClick={() => seek(i)}><span /></button>;
        })}
      </div>
      {stop && <button type="button" onClick={exit}
        aria-label={L('Vue continentale','Continental view',{ar:'عرض القارة'})}>
        <X aria-hidden="true" size={17} />
      </button>}
    </div>
    <div className="tour-caption" aria-live="polite" aria-atomic="true">
      {stop ? <span key={index}><bdi dir="ltr">0{index+1} / 05</bdi> · {region(stop)} · {name(stop[0])}</span>
        : L('Cinq pays, un par région','Five countries, one per region',{ar:'خمسة بلدان، بلد من كل منطقة'})}
    </div>
  </div>;
}
