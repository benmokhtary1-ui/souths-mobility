import {protectionRows,protectionCountry,protectionSources} from './data/protectionRecent.js';
import {EDITORIAL_INDEPENDENCE} from './data/projectIdentity.js';
import React from 'react';
import {faireL,tr} from './i18n/tr.js';
import {countryRecAffiliations} from './data/recMembers.js';
import {recNames} from './data/communities.js';
import {treatyLists} from './data/treatyLists.js';
import {censusByCountry,censusRoundMeta} from './censusData.js';
import {nationalIndex} from './data/nationalIndex.js';
import {nationalValue,readBi} from './data/nationalFormat.js';
import {visaOpenToAllAfrica,visaOpenTiers,formatNumber,BrandMark,CountryFlag,Num,Prose,countryRecNotes,treatyLabel,censusMark} from './App.jsx';
import {publicationYears} from "./pageMetadata.js";
export default function PdfCountryDossier({ display, lang, text, continentalAvoiAvg,siteUrl,citation }) {
  if (!display) return null;
  const iso = display.iso2;
  const openness = iso ? visaOpenToAllAfrica[iso] : null;
  const recs = iso ? (countryRecAffiliations[iso] || []) : [];
  const date = new Date().toLocaleDateString(tr({ fr: 'fr-FR', en: 'en-GB' }, lang), { day: '2-digit', month: 'long', year: 'numeric' });
  const L = faireL(lang);
  // LE RAPPORT EXPORTÉ ÉCRIVAIT « 0.3% » QUAND L’ÉCRAN DIT « 0,3 % ».
  // Ce raccourci posait la valeur brute contre son suffixe : point décimal
  // anglais, et pas d’espace devant le signe. Le même chiffre se lisait donc
  // de deux façons selon qu’on le regardait ou qu’on l’imprimait — dans le
  // document destiné à être cité, celui des deux qui porte la référence.
  // Dix emplois, tous en pourcentage.
  const nn = (v, suffix = '') => {
    if (v === null || v === undefined || v === '') return '—';
    const n = typeof v === 'number' ? v : parseFloat(String(v).replace(',', '.'));
    if (!Number.isFinite(n)) return `${v}${suffix}`;
    // L’espace fine insécable ne se pose qu’en français : l’anglais colle le %.
    const liant = suffix === '%' && lang !== 'en' ? ' ' : '';
    return `${formatNumber(n, lang)}${liant}${suffix}`;
  };

  const n=nationalIndex[iso];
  const kpis = [
    ...(display.iso2?[{lbl:L('Observation nationale','National observation'),val:n?.primary?nationalValue(n.primary.source,lang):'—'}]:[]),
    { lbl: L('Stock estimé UN DESA (2024)', 'UN DESA estimated stock (2024)'), val: formatNumber(display.stock, lang) },
    { lbl: L('% de la population résidente', '% of residents'), val: nn(display.evolution, '%') },
    { lbl: L('Femmes parmi les migrants', 'Women among migrants'), val: nn(display.female, '%') },

    { lbl: L('Transferts (% PIB)', 'Remittances (% GDP)'), val: nn(display.remittances, '%')+(display.remittances_year?' ('+display.remittances_year+')':'') },
    { lbl: L('Ouverture (AVOI 2026)', 'Visa openness (AVOI 2026)'), val: display.avoi === null || display.avoi === undefined ? '—' : nn(display.avoi, '/100') },
  ];

  return (
    <div className="hidden pdf-doc">
      {/* En-tête : identité de la plateforme + sujet */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', borderBottom: '1pt solid #0d5b44', paddingBottom: '2mm', marginBottom: '3mm' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5mm' }}>
          <BrandMark className="" tone="paper" style={{ width: '8mm', height: '8mm' }} />
          <div>
            <div style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '10pt', letterSpacing: '.04em' }}>AFRICAN MOBILITY HUB</div>
            <div style={{ fontSize: '6.4pt', letterSpacing: '.14em', textTransform: 'uppercase', color: '#52635e' }}>
              {L('Savoirs & Données sur les mobilités', 'Knowledge & Data on mobility')}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5mm', textAlign: 'right' }}>
          <div>
          <div style={{ fontFamily: 'Merriweather, serif', fontWeight: 700, fontSize: '13pt', lineHeight: 1.1 }}>{display.name}</div>
          <div style={{ fontSize: '6.4pt', letterSpacing: '.1em', textTransform: 'uppercase', color: '#52635e' }}>
            {display.isRegion ? L('Profil régional', 'Regional profile') : L('Profil pays', 'Country profile')} · {date}
          </div>
          </div>
          {!display.isRegion && display.iso2 && (
            <CountryFlag iso2={display.iso2} emoji={display.flag} size="lg" className="pdf-drapeau" />
          )}
        </div>
      </div>

      {n?.primary&&<div style={{fontSize:'7.2pt',lineHeight:'1.3',marginBottom:'2mm'}}><b>{L('Source nationale','National source')} :</b> {readBi(n.primary.source.indicator,lang)} · {n.primary.source.referenceDate} · {n.primary.source.institution} · <a href={n.primary.source.url}>{L('Rapport','Report')}</a>. {['birth','citizenship'].filter(k=>n[k]&&n[k].source.observationId!==n.primary.source.observationId).map(k=><span key={k}> {readBi(n[k].source.indicator,lang)} : {nationalValue(n[k].source,lang)} ({n[k].source.referenceDate}).</span>)} {L('Définitions non interchangeables.','Non-interchangeable definitions.')}</div>}
      {/* Bandeau d’indicateurs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '1.8mm', marginBottom: '3.5mm' }}>
        {kpis.map((k, i) => (
          <div key={i} className="kpi">
            <span className="lbl">{k.lbl}</span>
            <span className="val">{k.val}</span>
          </div>
        ))}
      </div>

      <div className="pdf-cols">
        <div className="pdf-block">
          <h2>{L('Démographie & structure', 'Demography & structure')}</h2>
          <table><tbody>
            <tr><th scope="row" className="k">{L('Stock de migrants (2024)', 'Migrant stock (2024)')}</th><td className="v"><Num value={display.stock} lang={lang} /></td></tr>
            <tr><th scope="row" className="k">{L('Migrants parmi les résidents', 'Migrants as a share of residents')}</th><td className="v">{nn(display.evolution, '%')}</td></tr>
            <tr><th scope="row" className="k">{L('Femmes parmi les migrants', 'Women among migrants')}</th><td className="v">{nn(display.female, '%')}</td></tr>

          </tbody></table>
        </div>

        <div className="pdf-block">
          <h2>{L('Déplacement & protection', 'Displacement & protection')}</h2>
          <table><tbody>
            {!display.isRegion&&protectionRows.map(([k,fr,en])=><tr key={k}><th scope="row" className="k">{L(fr,en)} · <a href={protectionSources[0].url}>{L('HCR · 30/06/2026','UNHCR · 30/06/2026')}</a></th><td className="v">{protectionCountry(iso)?.[k]==null?'—':<Num value={protectionCountry(iso)[k]} lang={lang}/>}</td></tr>)}
            <tr><th scope="row" className="k">{L('Réfugiés accueillis (HCR 2024)', 'Refugees hosted (UNHCR 2024)')}</th><td className="v">{display.refugees_hosted === null || display.refugees_hosted === undefined ? '—' : <Num value={display.refugees_hosted} lang={lang} />}</td></tr>
            <tr><th scope="row" className="k">{L('Déplacés internes, conflits (IDMC, fin 2025)', 'IDPs, conflict (IDMC, end of 2025)')}</th><td className="v"><Num value={display.idp_conflict} lang={lang} /></td></tr>
            <tr><th scope="row" className="k">{L('Déplacés internes, catastrophes (IDMC, fin 2025)', 'IDPs, disasters (IDMC, end of 2025)')}</th><td className="v"><Num value={display.idp_disaster} lang={lang} /></td></tr>

          </tbody></table>
        </div>

        <div className="pdf-block">
          <h2>{L("Transferts de fonds","Remittances")}</h2>
          <table><tbody>
            <tr><th scope="row" className="k">{L('Transferts reçus (% du PIB, Banque mondiale)', 'Remittances received (% of GDP, World Bank)')}</th><td className="v">{nn(display.remittances, '%')}{display.remittances_year ? ` (${display.remittances_year})` : ''}</td></tr>

          </tbody></table>
        </div>

        <div className="pdf-block">
          <h2>{L('Ouverture des frontières', 'Border openness')}</h2>
          <table><tbody>
            <tr><th scope="row" className="k">{L('Indice AVOI', 'AVOI index')}</th><td className="v">{display.avoi === null || display.avoi === undefined ? '—' : `${display.avoi}/100`}</td></tr>
            {continentalAvoiAvg !== null && continentalAvoiAvg !== undefined && (
              <tr><th scope="row" className="k">{L('Moyenne continentale', 'Continental average')}</th><td className="v">{continentalAvoiAvg}/100</td></tr>
            )}
          </tbody></table>
          {openness && (
            <p style={{ margin: '1.2mm 0 0', fontSize: '7pt', color: '#142d29' }}>
              <strong>{tr(visaOpenTiers[openness.tier].label, lang)} — </strong>{tr(openness.note, lang)}
            </p>
          )}
        </div>

        {recs.length > 0 && (
          <div className="pdf-block">
            <h2>{L('Appartenance aux CER', 'REC membership')}</h2>
            <div>{recs.map(r => <span key={r} className="chip">{tr(recNames[r], lang)}</span>)}</div>
            {countryRecNotes[iso] && (
              <Prose style={{ margin: '.8mm 0 0', fontSize: '6.8pt', color: '#864f23' }} lang={lang}>{tr(countryRecNotes[iso], lang)}</Prose>
            )}
          </div>
        )}

        {display.au_treaties && (
          <div className="pdf-block">
            <h2>{L('Instruments de l’UA', 'AU instruments')}</h2>
            <table><tbody>
              {[
                { key: 'constitutive', fr: "Acte constitutif de l’UA", en: 'AU Constitutive Act' },
                { key: 'abuja', fr: "Traité d’Abuja (CEA)", en: 'Abuja Treaty (AEC)' },
                { key: 'refugees_1969', fr: 'Convention réfugiés (1969)', en: 'Refugee Convention (1969)' },
                { key: 'kampala', fr: 'Convention de Kampala (PDI)', en: 'Kampala Convention (IDPs)' },
                { key: 'free_movement', fr: 'Protocole libre circulation', en: 'Free Movement Protocol' },
                { key: 'zlecaf', fr: 'Accord ZLECAf', en: 'AfCFTA Agreement' },
              ].map(t => (
                <tr key={t.key}>
                  <th scope="row" className="k">{tr({ fr: t.fr, en: t.en }, lang)}</th>
                  <td className="v" data-etat={display.au_treaties[t.key] ? 'oui' : 'non'}>{treatyLabel(t.key, display.iso2, lang)} · {tr({fr:'Liste',en:'List'},lang)} {treatyLists[t.key].asOf}</td>
                </tr>
              ))}
            </tbody></table>
          </div>
        )}


        {display.normlex && (
          <div className="pdf-block">
            <h2>{L('Conventions OIT (NORMLEX)', 'ILO conventions (NORMLEX)')}</h2>
            <table><tbody>
              <tr><th scope="row" className="k">{L('Fondamentales', 'Fundamental')}</th><td className="v">{display.normlex.fundamental} / 11</td></tr>
              <tr><th scope="row" className="k">{L('Gouvernance', 'Governance')}</th><td className="v">{display.normlex.governance} / 4</td></tr>
              <tr><th scope="row" className="k">{L('Techniques', 'Technical')}</th><td className="v">{display.normlex.technical}</td></tr>
              <tr><th scope="row" className="k">{L('Total ratifiées', 'Total ratified')}</th><td className="v">{display.normlex.total}</td></tr>
            </tbody></table>
          </div>
        )}

        {display.origDest && (
          <div className="pdf-block">
            <h2>{L('Origines & destinations', 'Origins & destinations')}</h2>
            <p style={{ margin: 0, textAlign: 'justify' }}>{display.origDest}</p>
          </div>
        )}

        {display.iso2 && censusByCountry[display.iso2] && (
          <div className="pdf-block">
            <h2>{L('Recensements de la population', 'Population censuses')}</h2>
            <table><tbody>
              {censusRoundMeta.map((r) => {
                const c = censusMark(censusByCountry[display.iso2][r.key]);
                return (
                  <tr key={r.key}>
                    <th scope="row" className="k">{tr(r.label, lang)}</th>
                    <td className="v" data-etat={c.counted ? 'oui' : undefined}>{c.raw || '—'}</td>
                  </tr>
                );
              })}
            </tbody></table>
          </div>
        )}

        {(display.trigger || display.response || display.impact) && (
          <div className="pdf-block">
            <h2>{L('Contexte et réponses', 'Context and responses')}</h2>
            {display.trigger && <p style={{ margin: '0 0 1mm', textAlign: 'justify' }}><strong>{text.modal.trigger} · </strong>{display.trigger}</p>}
            {display.response && <p style={{ margin: '0 0 1mm', textAlign: 'justify' }}><strong>{text.modal.response} · </strong>{display.response}</p>}
            {display.impact && <p style={{ margin: 0, textAlign: 'justify' }}><strong>{text.modal.impact} · </strong>{display.impact}</p>}
          </div>
        )}
      </div>

      {/* LA RESERVE, EN PIED DE PLANCHE.
          Elle ne vit pas dans les colonnes : elle ne porte pas sur une rubrique,
          elle porte sur toutes. Un lecteur qui ne lirait qu une ligne de ce
          dossier doit tout de meme rencontrer la limite qui la gouverne. */}
      <div className="pdf-reserve">
        <strong>{L('Repères de lecture', 'Reading the figures')} · </strong>
        {L('Les années varient selon les sources. Vérifiez la date de chaque mesure avant de comparer deux chiffres. Un tiret indique une valeur indisponible.',
           'Reference years vary by source. Check the date of each measure before comparing figures. A dash indicates an unavailable value.')}
      </div>

      {/* Pied de page : provenance et citation */}
      <div style={{ borderTop: '1pt solid #0d5b44', marginTop: '3mm', paddingTop: '1.8mm', fontSize: '6.4pt', color: '#52635e' }}>
        <div style={{ marginBottom: '.8mm' }}><strong>{L('Sources', 'Sources')} · </strong>{text.modal.data_source}</div>
        <div style={{ marginBottom: '.8mm' }}><strong>{L('Citation', 'Citation')} · </strong><em>{tr(citation, lang)}</em></div>
        <div style={{ marginBottom: '.8mm' }}>{EDITORIAL_INDEPENDENCE[lang].pdf}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>African Mobility Hub — {siteUrl}</span>
          <span>© {publicationYears()} Yassine Ben Mokhtar · {L('Généré le', 'Generated')} {date}</span>
        </div>
      </div>
    </div>
  );
};

