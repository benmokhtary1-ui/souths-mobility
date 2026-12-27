import React from 'react';
import {faireL} from './i18n/tr.js';
import {EURO_ADMIN_2025 as recent} from './data/europeAdministration2025.js';
import {EURO_ADMIN_2024 as a,europeanAdministrativeLimit} from './data/destinationDistribution.js';
import Sources from './Sources.jsx';
import './destination-distribution.css';

export default function EuropeanAdministrativeEvidence({lang='fr'}){
 const L=faireL(lang),f=n=>new Intl.NumberFormat(lang).format(n),p=(x,t)=>new Intl.NumberFormat(lang,{maximumFractionDigits:1,minimumFractionDigits:1}).format(100*x/t)+' %';
 return <section className="europe-admin-evidence" aria-label={L('Voies d’entrée et séjour : observations administratives 2024 et 2025','Entry and residence: administrative observations 2024 and 2025')}>
  <h3>{L('Ce que mesurent les registres européens','What European registers measure')}</h3>
  <div className="europe-admin-grid">
   <article><span className="destination-kicker">{L('Premiers titres de séjour · UE à 27','First residence permits · EU-27')}</span><strong>{f(a.firstPermits)}</strong><p>{L('Délivrés aux ressortissants des 54 pays africains, sur','Granted to citizens of the 54 African countries, out of')} {f(a.allFirstPermits)} {L('au total, soit','in total, or')} {p(a.firstPermits,a.allFirstPermits)}.</p><small>Eurostat · migr_resfirst · 2024</small><p>{L('En 2025 :','In 2025:')} <b>{f(recent.firstPermits)}</b> {L('sur','out of')} {f(recent.allFirstPermits)} ({p(recent.firstPermits,recent.allFirstPermits)}).</p></article>
   <article><span className="destination-kicker">{L('Détections à l’entrée · UE et Schengen associés','Entry detections · EU and Schengen associates')}</span><strong>{f(a.detections)}</strong><p>{L('Franchissements irréguliers détectés pour ces nationalités, sur','Detected irregular crossings for these nationalities, out of')} {f(a.allDetections)} {L('détections, soit','detections, or')} {p(a.detections,a.allDetections)}.</p><small>Frontex · 2024 · {L('rév. 2 déc. 2026','rev. 2 Dec 2026')}</small><p>{L('En 2025 :','In 2025:')} <b>{f(recent.detections)}</b> {L('sur','out of')} {f(recent.allDetections)} ({p(recent.detections,recent.allDetections)}).</p></article>
  </div>
  <p>{europeanAdministrativeLimit[lang]}</p>
  <Sources lang={lang} items={[{label:'Eurostat · migr_resfirst (2024)',url:a.eurostatURL},{label:'Eurostat · migr_resfirst (2025)',url:recent.eurostatURL},{label:'Frontex · EUROSUR · 2024 / 2025',url:a.frontexURL}]}/>
  <a className="destination-download" href={a.csv} download>{L('Télécharger les observations par nationalité (CSV, 2024)','Download observations by citizenship (CSV, 2024)')}</a>
  <a className="destination-download" href={recent.csv} download>{L("Observations par nationalité (CSV, 2025)","Observations by citizenship (CSV, 2025)")}</a>
 </section>
}
