import React from 'react';
import {Pause, Play} from 'lucide-react';
import {faireL} from './i18n/tr.js';
import './source-strip.css';

// Identifies selected sources cited in the Hub. No links or controls in the
// moving track, so keyboard focus never lands on a moving or duplicated item.
const marks = [
  ['/logos/au-display.webp', 72, 'Union africaine', 'African Union'],
  ['/logos/afrobarometer.png', 130, 'Afrobarometer'],
  ['/logos/iom.png', 99, 'Organisation internationale pour les migrations', 'International Organization for Migration'],
  ['/logos/afdb.svg', 86, 'Banque africaine de développement', 'African Development Bank'],
  ['/logos/unhcr.svg', 118, 'Haut-Commissariat des Nations Unies pour les réfugiés', 'UN Refugee Agency'],
  ['/logos/uneca.svg', 178, 'Commission économique pour l’Afrique', 'Economic Commission for Africa'],
  ['/logos/idmc.svg', 116, 'Internal Displacement Monitoring Centre'],
  ['/logos/un.svg', 54, 'Nations Unies', 'United Nations'],
  ['/logos/worldbank.svg', 136, 'Banque mondiale', 'World Bank'],
  ['/logos/mmc.png', 104, 'Mixed Migration Centre'],
  ['/logos/unesco.svg', 56, 'UNESCO'],
  ['/logos/eurostat.png', 102, 'Eurostat']
];

export default function SourceStrip({lang}){
  const L=faireL(lang);
  const [paused,setPaused]=React.useState(false);
  const [visible,setVisible]=React.useState(false);
  const root=React.useRef(null);
  React.useEffect(()=>{
    if(!window.IntersectionObserver){setVisible(true);return;}
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));
    observer.observe(root.current);
    return ()=>observer.disconnect();
  },[]);
  const action=paused?L('Relancer le défilement','Resume scrolling'):L('Suspendre le défilement','Pause scrolling');
  const Icon=paused?Play:Pause;
  return <section className="source-strip" ref={root} aria-labelledby="source-strip-title" data-moving={visible&&!paused}>
    <header>
      <span id="source-strip-title">{L('Sources citées','Sources cited')}</span>
      <a href={L('/fr/a-propos/bibliotheque','/en/about/library')}>{L('Bibliothèque','Library')}</a>
      <button type="button" title={action} aria-label={action} onClick={()=>setPaused(p=>!p)}><Icon size={16} aria-hidden="true"/></button>
    </header>
    <div className="source-window">
      <div className="source-belt">
        {[0,1].map(copy=><div key={copy} className="source-set" aria-hidden={copy===1||undefined}>
          {marks.map(([src,width,fr,en=fr])=><img key={src} src={src} width={width} height="44"
            alt={copy?'':L(fr,en)} loading={visible?'eager':'lazy'} decoding="async" fetchPriority="low"/>)}
        </div>)}
      </div>
    </div>
  </section>;
}
