import React from 'react';
import {faireL} from './i18n/tr.js';
import {EURO_ADMIN_2024 as a,europeanAdministrativeLimit} from './data/destinationDistribution.js';
import Sources from './Sources.jsx';
import './destination-distribution.css';

export default function EuropeanAdministrativeEvidence({lang='fr'}){
 const L=faireL(lang),f=n=>new Intl.NumberFormat(lang).format(n),p=(x,t)=>new Intl.NumberFormat(lang,{maximumFractionDigits:1,minimumFractionDigits:1}).format(100*x/t)+' %';
 return <section className="europe-admin-evidence" aria-label={L('Voies d’entrée et séjour : observations administratives 2024','Entry and residence: administrative observations 2024')}>
  <h3>{L('Ce que mesurent les registres européens en 2024','What European registers measure in 2024')}</h3>
  <div className="europe-admin-grid">
   <article><span className="destination-kicker">{L('Premiers titres de séjour · UE à 27','First residence permits · EU-27')}</span><strong>{f(a.firstPermits)}</strong><p>{L('Délivrés aux ressortissants des 54 pays africains, sur','Granted to citizens of the 54 African countries, out of')} {f(a.allFirstPermits)} {L('au total, soit','in total, or')} {p(a.firstPermits,a.allFirstPermits)}.</p><small>Eurostat · migr_resfirst · 2024</small></article>
   <article><span className="destination-kicker">{L('Détections à l’entrée · UE et Schengen associés','Entry detections · EU and Schengen associates')}</span><strong>{f(a.detections)}</strong><p>{L('Franchissements irréguliers détectés pour ces nationalités, sur','Detected irregular crossings for these nationalities, out of')} {f(a.allDetections)} {L('détections, soit','detections, or')} {p(a.detections,a.allDetections)}.</p><small>Frontex · 2024 · {L('rév. 2 déc. 2026','rev. 2 Dec 2026')}</small></article>
  </div>
  <p>{europeanAdministrativeLimit[lang]}</p>
  <Sources lang={lang} items={[{label:'Eurostat · migr_resfirst (2024)',url:a.eurostatURL},{label:'Frontex · EUROSUR · 2024',url:a.frontexURL}]}/>
  <a className="destination-download" href={a.csv} download>{L('Télécharger les observations par nationalité (CSV)','Download observations by citizenship (CSV)')}</a>
 </section>
}
