// The loading state is part of the reading experience, not a second page.
// It uses real section labels without inventing placeholder statistics.
import {faireL} from './i18n/tr.js';

export default function PagePending({lang,label,corpus=false}){
  const L=faireL(lang);
  return <section className="amh-page-pending" data-pending="true">
    <div className="amh-pending-inner">
      <div className="amh-pending-rule" aria-hidden="true"/>
      {label&&<p className="amh-pending-label">{label}</p>}
      <p className="amh-pending-status" role="status" aria-live="polite">{corpus?L('Chargement des données et des sources…','Loading data and sources…'):L('Chargement de la rubrique…','Loading section…')}</p>
      <div className="amh-pending-lines" aria-hidden="true"><span/><span/><span/></div>
    </div>
  </section>
}
