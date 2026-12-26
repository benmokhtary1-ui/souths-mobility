import DossierIndex from "./DossierIndex.jsx";
import {tr,faireL} from "./i18n/tr";
import React,{useState,useMemo,useEffect} from "react";
import {censusQuestionDepth,base2010,strict2010} from "./data/measurement.js";
import {Database,Search,ChevronDown,AlertTriangle,Lightbulb,BarChart3} from "lucide-react";
import {Coverage,SurveyPanel,EvidenceLab} from "./EvidencePanels.jsx";
import {DataStory} from "./SectionStory.jsx";
import {sectionIntro} from "./editorial.js";
import Sources from "./Sources.jsx";
import {SOURCE_MONDE,COUVERTURE_STATISTIQUE} from "./data/mondeData";
import {censusByCountry,censusRoundMeta} from "./censusData";
import {countryData} from "./data/countries";
import {AfricanCounterpoint,AtlasJump,BandeChiffres,BarreSection,Chapitre,CompareRegions,CsvButton,DataSwitch,EditorialDepth,NationalComparisonExplorer,NationalSourceRegistry,PageHeader,Prose,QuickContents,Reperes,ReservePerimetre,Reveal,censusMark,exportRows,indicatorThemes,pourCent} from "./App.jsx";

let _nameByIso = null;
const censusName = (iso2, fallback, lang) => {
  if (!_nameByIso) {
    _nameByIso = {};
    Object.values(countryData).flat().forEach(c => {
      if (c.iso2) _nameByIso[String(c.iso2).toLowerCase()] = c.name;
    });
  }
  const n = _nameByIso[String(iso2 || '').toLowerCase()];
  if (!n) return fallback;
  return typeof n === 'string' ? n : (tr(n, lang) || n.fr || fallback);
};

const CensusRhythm = ({ lang }) => {
  const L = faireL(lang);
  const ROUNDS = ['r1970', 'r1980', 'r1990', 'r2000', 'r2010', 'r2020', 'r2030'];

  const data = useMemo(() => {
    const perCountry = [];
    Object.entries(censusByCountry).forEach(([iso2, rec]) => {
      const years = [];
      ROUNDS.forEach(r => {
        const c = censusMark(rec[r]);
        if (c.counted&&!years.includes(c.year)) years.push(c.year);
      });
      years.sort((a, b) => a - b);
      const gaps = [];
      for (let i = 1; i < years.length; i++) gaps.push(years[i] - years[i - 1]);
      perCountry.push({
        iso2, name: rec.name, years, gaps,
        count: years.length,
        maxGap: gaps.length ? Math.max(...gaps) : null,
        span: years.length > 1 ? { from: years[0], to: years[years.length - 1] } : null,
      });
    });

    const allGaps = perCountry.flatMap(c => c.gaps);
    const sorted = [...allGaps].sort((a, b) => a - b);
    const median = sorted.length ? sorted[Math.floor(sorted.length / 2)] : 0;
    const mean = allGaps.length ? allGaps.reduce((a, b) => a + b, 0) / allGaps.length : 0;

    // Repartition du nombre d’operations datees par pays
    const byCount = {};
    perCountry.forEach(c => { byCount[c.count] = (byCount[c.count] || 0) + 1; });

    // Les trous les plus longs
    const longest = perCountry
      .filter(c => c.maxGap)
      .map(c => {
        let a = 0, b = 0;
        for (let i = 1; i < c.years.length; i++) {
          if (c.years[i] - c.years[i - 1] === c.maxGap) { a = c.years[i - 1]; b = c.years[i]; break; }
        }
        return { iso2: c.iso2, name: c.name, gap: c.maxGap, from: a, to: b };
      })
      .sort((x, y) => y.gap - x.gap)
      .slice(0, 8);

    // Les metronomes : six operations datees et aucun trou de plus de 12 ans
    const metronomes = perCountry.filter(c => c.count === 6 && c.maxGap <= 12);
    const jamais = perCountry.filter(c => c.count <= 1);
    const conformes = allGaps.filter(g => g <= 10).length;

    // Combien d’operations sont indiquees mais volontairement non comptabilisees.
    let exclus = 0;
    Object.values(censusByCountry).forEach(rec => ROUNDS.forEach(r => {
      const c = censusMark(rec[r]);
      if (c.preIndep && c.year) exclus += 1;
    }));

    return {
      perCountry, allGaps, median, mean, byCount, longest, metronomes, jamais,
      conformes, exclus, total: allGaps.length,
    };
  }, []);

  const fmt = (v) => (tr({ fr: String(v).replace('.', ','), en: String(v) }, lang));
  const maxBucket = Math.max(...Object.values(data.byCount));

  return (
    <Chapitre lang={lang}>
      <section className="bg-white" style={{ borderStyle: 'solid', borderColor: 'var(--rule)', borderWidth: 1, borderTopWidth: 2, borderTopColor: 'var(--accent-2)' }}>
        <div className="px-6 md:px-8 pt-6 pb-5 border-b border-slate-200">
          <span className="surtitre surtitre--accent">
            {L('Calculé depuis la compilation de l’auteur', "Computed from the author’s compilation")}
          </span>
          <h3 className="font-serif font-bold text-xl md:text-2xl text-slate-900 leading-snug">
            {L("Ce que la moyenne de "+fmt(data.mean.toFixed(1))+" ans cache : des périodicités différentes",
               'What the '+data.mean.toFixed(1)+'-year average hides: different census intervals')}
          </h3>
        </div>
  
        <div className="px-6 md:px-8 py-5 space-y-5 text-sm text-slate-700 leading-relaxed">
          <Prose className="text-start" lang={lang}>{L(
              `La compilation porte, pour chaque pays, la date de chaque recensement depuis le cycle 1970. On peut donc calculer ${data.total} intervalles réels au lieu de se contenter d’une moyenne. Et la distribution ne ressemble pas à la moyenne : elle superpose deux régimes que le chiffre unique fusionne.`,
              `The compilation carries, for each country, the date of every census since the 1970 round. That makes ${data.total} actual intervals computable instead of relying on an average. And the distribution does not look like the average: it superimposes two regimes that a single figure merges.`
            )}</Prose>
  
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 stagger">
            {[
              { v: `${data.total}`, l: L('intervalles calculables', 'computable intervals'), tone: 'figure-inkblue' },
              { v: `${data.median} ${L('ans', 'yrs')}`, l: L('intervalle médian', 'median interval'), tone: 'figure-ok' },
              { v: `${data.metronomes.length}`, l: L('pays au rythme de métronome', 'metronomic countries'), tone: 'figure-terra' },
              { v: `${data.longest[0].gap} ${L('ans', 'yrs')}`, l: L('le trou le plus long', 'the longest gap'), tone: 'figure-warn' },
            ].map((k, i) => (
              <div key={i} className="border border-slate-200 rounded p-4 lift">
                <div className={`text-2xl font-serif font-bold tabular-nums leading-none ${k.tone}`}>{k.v}</div>
                <span className="surtitre mt-2" style={{ color: 'var(--label)' }}>{k.l}</span>
              </div>
            ))}
          </div>
  
          <div>
            <p className="surtitre">
              {L('Combien d’opérations datées par pays, depuis 1970', 'How many dated operations per country, since 1970')}
            </p>
            <div className="space-y-2">
              {Object.entries(data.byCount).sort((a, b) => Number(b[0]) - Number(a[0])).map(([k, v], i) => (
                <div key={k} className="flex items-center gap-3 figure-row px-1 py-0.5">
                  <span className="text-[11px] font-semibold w-32 shrink-0 text-slate-700">
                    {k} {L(Number(k) > 1 ? 'recensements' : 'recensement', Number(k) > 1 ? 'censuses' : 'census')}
                  </span>
                  <div className="flex-1 h-4 overflow-hidden" style={{ backgroundColor: 'var(--paper-sunk)' }}>
                    <div className={`h-full bar-fill bar-fill--d${Math.min(5, i + 1)}`}
                         style={{ width: `${(v / maxBucket) * 100}%`,
                                  backgroundColor: Number(k) >= 5 ? 'var(--ok)' : Number(k) >= 3 ? 'var(--warn-ink)' : 'var(--bad)' }} />
                  </div>
                  <span className="text-xs font-bold w-20 text-end shrink-0 tabular-nums text-slate-800">
                    {v} {L('pays', v > 1 ? 'countries' : 'country')}
                  </span>
                </div>
              ))}
            </div>
          </div>
  
          <div>
            <p className="surtitre">
              {L('Les plus longues interruptions', 'The longest interruptions')}
            </p>
            <div className="space-y-2">
              {data.longest.map((r, i) => (
                <div key={r.name} className="flex items-center gap-3 figure-row px-1 py-0.5">
                  <span className="text-[11px] font-medium w-36 shrink-0 truncate text-slate-700">{censusName(r.iso2, r.name, lang)}</span>
                  <div className="flex-1 h-4 overflow-hidden" style={{ backgroundColor: 'var(--paper-sunk)' }}>
                    <div className={`h-full bar-fill bar-fill--d${Math.min(5, i + 1)}`}
                         style={{ width: `${(r.gap / data.longest[0].gap) * 100}%`, backgroundColor: 'var(--bad)' }} />
                  </div>
                  <span className="text-xs font-bold w-14 text-end shrink-0 tabular-nums text-slate-800">{r.gap} {L('ans', 'yrs')}</span>
                  <span className="text-[11px] w-16 sm:w-24 text-end shrink-0 tabular-nums" style={{ color: 'var(--label)' }}>
                    {r.from} → {r.to}
                  </span>
                </div>
              ))}
            </div>
          </div>
  
          <div className="aparte">
            <p className="surtitre">
              {L('Pourquoi la moyenne trompe ici', 'Why the average misleads here')}
            </p>
            <Prose className="text-[13px] text-slate-600 leading-relaxed text-start" lang={lang}>{L(
          "La médiane décrit le délai central entre deux recensements dans la série. Quelques intervalles très longs peuvent relever la moyenne.",
          "The median gives the middle interval between censuses. A few long intervals can raise the mean."
              )}</Prose>
            <p className="text-[11px] mt-3 leading-relaxed" style={{ color: 'var(--label)' }}>
              <span className="surtitre">{L('Au rythme de métronome :', 'Metronomic:')}</span>{' '}
              {data.metronomes.map(c => censusName(c.iso2, c.name, lang)).join(', ')}.
            </p>
          </div>
        </div>
  
        <div className="px-6 md:px-8 py-4" style={{ backgroundColor: 'var(--paper-sunk)', borderTop: '1px solid var(--rule)' }}>
        <Sources lang={lang} items={[L(
              `Calcul effectué sur la compilation de l’auteur (d’après UNSD / UN DESA), qui recense la date de chaque opération nationale des cycles 1970 à 2030. Deux règles écartent une opération du calcul. D’abord, une date annoncée n’est pas une donnée : les recensements programmés puis reportés, longtemps portés dans la base comme s’ils avaient eu lieu, ont été retirés lors de l’audit d’août 2026. Ensuite, une opération conduite sur un territoire non encore indépendant, ou par un État tiers, est signalée dans la frise du pays mais n’est pas comptabilisée. Mesurer la régularité d’un État depuis un dénombrement colonial reviendrait à lui imputer le rythme de la puissance qui l’administrait. Ces ${data.exclus} opérations pré-indépendance sont donc visibles et non comptées — la frise de l’Angola, de la Namibie ou du Mozambique les porte en clair. La ligne de couverture par cycle, plus haut, reste celle publiée par l’auteur et n’est pas recalculée ici. Les dénominateurs varient donc d’un pays à l’autre — c’est précisément ce que ce calcul rend visible.`,
              `Computed from the author’s compilation (after UNSD / UN DESA), which records the date of every national operation from the 1970 to the 2030 round. Two rules remove an operation from the calculation. First, an announced date is not data: censuses scheduled and then postponed, long carried in the base as though they had happened, were removed in the August 2026 audit. Second, an operation conducted on a territory not yet independent, or by a third state, is flagged in that country’s timeline but not counted. Measuring a state’s regularity from a colonial enumeration would credit it with the rhythm of the power that administered it. Those ${data.exclus} pre-independence operations are therefore visible and uncounted — the timelines for Angola, Namibia and Mozambique carry them plainly. The coverage-by-round row above remains the author’s published figure and is not recomputed here. Denominators therefore vary between countries — which is precisely what this calculation makes visible.`
        )]}/>
        </div>
      </section>
    </Chapitre>
  );
};

const LateRound = ({ lang }) => {
  const L = faireL(lang);

  const rows = useMemo(() => Object.entries(censusByCountry)
    .filter(([, r]) => r.status2020 === 'late')
    .map(([iso2, r]) => {
      const yr = (s) => { const m = String(s || '').match(/(?:19|20)\d{2}/); return m ? Number(m[0]) : null; };
      const nouveau = yr(r.r2030);
      const precedent = ['r2010', 'r2000', 'r1990', 'r1980', 'r1970'].map(k => yr(r[k])).find(Boolean) || null;
      return { iso2, name: r.name, nouveau, precedent, gap: nouveau && precedent ? nouveau - precedent : null };
    })
    .sort((a, b) => (b.gap || 0) - (a.gap || 0)), []);

  const nm = (r) => censusName(r.iso2, r.name, lang);
  const maxGap = Math.max(...rows.map(r => r.gap || 0));

  return (
    <Chapitre lang={lang}>
      <section className="bg-white" style={{ borderStyle: 'solid', borderColor: 'var(--rule)', borderWidth: 1, borderTopWidth: 2, borderTopColor: 'var(--accent)' }}>
        <div className="px-6 md:px-8 pt-6 pb-5 border-b border-slate-200">
          <span className="surtitre surtitre--accent">
            {L('Vérifié en août 2026', 'Verified August 2026')}
          </span>
          <h4 className="font-serif font-bold text-xl md:text-2xl text-slate-900 leading-snug">
            {L("Le cycle 2020 n’a pas manqué en Afrique centrale : il a glissé",
               'The 2020 round did not fail in Central Africa: it slipped')}
          </h4>
        </div>
  
        <div className="px-6 md:px-8 py-5 space-y-5 text-sm text-slate-700 leading-relaxed">
          <Prose className="text-start" lang={lang}>{L(
              `Neuf États figuraient encore sur cette plateforme comme « recensement prévu » ou « en cours », pour des dates toutes dépassées. Leur vérification, une par une, auprès des instituts nationaux, donne un résultat que la lecture par cycle rendait invisible. Six de ces opérations ont bien eu lieu. Mais ${rows.length} d’entre elles se sont achevées après la clôture du cycle 2020, le 31 décembre 2024. Aucune n’apparaît donc dans le taux de couverture du cycle, alors que le recensement existe, que les ménages ont été dénombrés et que les résultats sont en cours de publication.`,
              `Nine states still appeared on this platform as "census planned" or "under way", all for dates now past. Checking each against its national institute yields a result the round-by-round reading made invisible. Six of those operations did take place. But ${rows.length} of them were completed after the 2020 round closed on 31 December 2024. None therefore counts toward the round’s coverage rate, even though the census exists, households were enumerated and results are being published.`
            )}</Prose>
  
          <div>
            <p className="surtitre">
              {L('Recensements achevés après la clôture du cycle 2020', 'Censuses completed after the 2020 round closed')}
            </p>
            <div className="space-y-2">
              {rows.map((r, i) => (
                <div key={r.iso2} className="flex items-center gap-3 figure-row px-1 py-0.5">
                  <span className="text-[11px] font-semibold w-32 shrink-0 truncate text-slate-800">{nm(r)}</span>
                  <div className="flex-1 h-4 overflow-hidden" style={{ backgroundColor: 'var(--paper-sunk)' }}>
                    <div className={`h-full bar-fill bar-fill--d${Math.min(5, i + 1)}`}
                         style={{ width: `${(r.gap / maxGap) * 100}%`, backgroundColor: 'var(--accent)' }} />
                  </div>
                  <span className="text-xs font-bold w-16 text-end shrink-0 tabular-nums text-slate-800">
                    {r.gap} {L('ans', 'yrs')}
                  </span>
                  <span className="text-[11px] w-28 text-end shrink-0 tabular-nums" style={{ color: 'var(--label)' }}>
                    {r.precedent} → {r.nouveau}
                  </span>
                </div>
              ))}
            </div>
          </div>
  
          <div className="aparte">
            <p className="surtitre">
              {L('Ce que le décompte par cycle ne peut pas dire', 'What a round-by-round count cannot say')}
            </p>
            <Prose className="text-[13px] text-slate-600 leading-relaxed text-start" lang={lang}>{L(
          "Une opération annoncée peut être reportée. Les comparaisons de couverture distinguent la date prévue, le dénombrement et la publication des résultats.",
          "Planned operations may be delayed. Coverage comparisons distinguish scheduling, enumeration and publication."
              )}</Prose>
          </div>
        </div>
  
        <div className="px-6 md:px-8 py-4" style={{ backgroundColor: 'var(--paper-sunk)', borderTop: '1px solid var(--rule)' }}>
        <Sources lang={lang} items={[L(
              "ICASEES (Centrafrique, RGPH-4), BUCREP (Cameroun, RGPH-4), ministère de la Planification et de la Prospective (Gabon, RGPL), INSEED (Tchad, RGPH-3), GBoS (Gambie), INE São Tomé-et-Principe, INStaD (Bénin), Statistics Sierra Leone, SNBS et UNFPA (Somalie). Chaque date figure dans la fiche du pays concerné, dans l’Explorateur. Les deux opérations achevées dans la fenêtre du cycle — Gambie et São Tomé-et-Principe — ont été reversées au cycle 2020.",
              "ICASEES (CAR, 4th census), BUCREP (Cameroon, 4th census), Ministry of Planning and Foresight (Gabon, RGPL), INSEED (Chad, 3rd census), GBoS (The Gambia), INE São Tomé and Príncipe, INStaD (Benin), Statistics Sierra Leone, SNBS and UNFPA (Somalia). Each date appears in the relevant country profile, in the Explorer. The two operations completed within the round’s window — The Gambia and São Tomé and Príncipe — were moved into the 2020 round."
        )]}/>
        </div>
      </section>
    </Chapitre>
  );
};

const censusNoRound2010 = ["Comores", "Centrafrique", "RDC", "Érythrée", "Madagascar", "Somalie", "Soudan du Sud"];

const censusNoRound2010En = ["Comoros", "Central African Republic", "DR Congo", "Eritrea", "Madagascar", "Somalia", "South Sudan"];

const IndicatorsMatrix = ({ text, lang, expandedIndicator, setExpandedIndicator, exportIndicatorsCSV }) => (
    <section id="data">
      <Chapitre lang={lang}>
        <div className="bg-white rounded-xl p-8 md:p-10 border border-slate-200 shadow-sm">
          {/* Le cartouche d icone gris, pose a gauche du titre, n existait nulle
              part ailleurs : les blocs voisins de cette page ouvrent tous par un
              titre puis une phrase. Celui-ci fait de meme, et le bouton d export
              garde sa place a droite du titre, comme au glossaire. */}
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900 mb-2">{text.sections.data}</h2>
            <CsvButton atEnd onClick={exportIndicatorsCSV} label={text.download_indicators} className="shrink-0" />
          </div>
          <div className="space-y-4 text-sm text-slate-700 leading-relaxed max-w-4xl text-start mb-6">
            <Prose lang={lang}>{text.indicator_desc}</Prose>
            <Prose lang={lang}>{tr({
              fr: "Ces douze propositions portent sur six domaines, dont la libre circulation, les transferts et la portabilité des droits sociaux. Leur mise en œuvre suppose de définir une population de référence, de tester la collecte puis de documenter les biais.",
              en: 'These twelve proposals cover six topics including free movement, remittances and portability of social rights. Each requires a defined reference population, pilot collection and documentation of bias.',
            }, lang)}</Prose>
          </div>
  
          <div className="aparte aparte--reserve mb-10 flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <Prose className="text-xs text-amber-900 leading-relaxed text-start" lang={lang}>{tr({
              fr: "Propositions de recherche de Y. Ben Mokhtar (2026). Aucune valeur nationale n’est attribuée à ces indicateurs.",
              en: 'Research proposals by Y. Ben Mokhtar (2026). No country values are assigned to these indicators.',
            }, lang)}</Prose>
          </div>
  
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
            {indicatorThemes.map((theme, i) => (
              <div key={i}>
                {/* Une seule encre. La couleur appartient a la section, pas a
                    l axe : six teintes sur six titres freres faisaient croire a
                    six natures differentes la ou il y a six axes d une matrice. */}
                <h3 className="flex items-center text-base font-serif font-bold text-slate-900 mb-5">
                  {/* `shrink-0` : sans lui l icone est un enfant de flex comme un autre, et
                      le titre a cote la comprime. Mesure : 18,8 x 20 pour l une, 16,6 x 20
                      pour l autre — une icone lucide est carree, celles-la ne l etaient plus. */}
                  {React.cloneElement(theme.icon, { className: "w-5 h-5 me-2 shrink-0" })} 
                  {tr({ fr: theme.theme_fr, en: theme.theme_en }, lang)}
                </h3>
                <div className="space-y-3">
                  {theme.items.map((ind, j) => (
                    <div
                      key={j}
                      role="button"
                      tabIndex={0}
                      aria-expanded={expandedIndicator === ind.id}
                      onClick={() => setExpandedIndicator(expandedIndicator === ind.id ? null : ind.id)}
                      onKeyDown={(e) => {
                        if (e.key !== 'Enter' && e.key !== ' ') return;
                        e.preventDefault();
                        setExpandedIndicator(expandedIndicator === ind.id ? null : ind.id);
                      }}
                      className={`p-4 border rounded-lg transition-all cursor-pointer group flex flex-col items-start relative overflow-hidden ${expandedIndicator === ind.id ? 'bg-slate-50 border-blue-300 shadow-md' : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'}`}
                    >
                      <div className="flex items-center justify-between w-full mb-2 relative z-10">
                        <span className="text-[9px] font-bold text-slate-600 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-sm tracking-widest shrink-0 uppercase">
                          Ind. {ind.id}
                        </span>
                        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${expandedIndicator === ind.id ? 'rotate-180 text-blue-600' : 'group-hover:text-slate-600'}`} />
                      </div>
                      <Prose className="text-sm font-bold text-slate-800 group-hover:text-slate-900 leading-snug relative z-10" lang={lang}>{tr({ fr: ind.fr, en: ind.en }, lang)}</Prose>
                      {(tr({ fr: ind.desc_fr, en: ind.desc_en }, lang)) && (
                        <Prose className="text-xs text-slate-500 mt-1.5 leading-relaxed relative z-10" lang={lang}>{tr({ fr: ind.desc_fr, en: ind.desc_en }, lang)}</Prose>
                      )}
                        
                      {/* depliable : la hauteur reelle est animee. L’ancien
                          max-h-96 imposait un plafond de 384 px — au-dela, la
                          fiche etait tronquee sans que rien ne le signale. */}
                      <div data-ouvert={expandedIndicator === ind.id ? 'true' : 'false'}
                           className={`depliable w-full overflow-hidden transition-all duration-500 relative z-10 print:!max-h-none print:!opacity-100 print:mt-4 print:pt-4 print:border-t print:border-slate-200 print:break-inside-avoid ${expandedIndicator === ind.id ? 'max-h-96 opacity-100 mt-4 pt-4 border-t border-slate-200' : 'max-h-0 opacity-0'}`}>
                        <div className="space-y-4">
                          <div>
                            <span className="surtitre flex items-center gap-1"><Search className="w-3 h-3" />{tr({ fr: "Méthodologie et collecte", en: "Methodology and collection" }, lang)}</span>
                            <Prose className="text-xs text-slate-700 leading-relaxed" lang={lang}>{tr({ fr: ind.method_fr, en: ind.method_en }, lang)}</Prose>
                          </div>
                          <div className="bg-white p-3 rounded-sm border border-slate-200">
                            <span className="surtitre flex items-center gap-1"><Lightbulb className="w-3 h-3 shrink-0" />{tr({ fr: "Le déplacement qu’il opère", en: "The shift it makes" }, lang)}</span>
                            <Prose className="text-xs text-slate-800 leading-relaxed" lang={lang}>{tr({ fr: ind.contrast_fr, en: ind.contrast_en }, lang)}</Prose>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Chapitre>
    </section>
);

// The three questions used in the original institutional reading path are
// retained as navigable signposts, grounded in today's documented corpus.
const METHOD_STAGES=[
 ['data-measurement','Production et concepts','Production and concepts'],
 ['data-coverage-review','Couverture et lacunes documentaires','Coverage and documentary gaps'],
 ['data-harmonisation','Harmonisation et indicateurs','Harmonisation and indicators']
];
function MethodStage({index,lang}){
 const L=faireL(lang),[id,fr,en]=METHOD_STAGES[index];
 return <p id={id} tabIndex={-1} className="data-method-stage"><span aria-hidden="true">{String(index+1).padStart(2,'0')}</span><span>{L(fr,en)}</span></p>;
}

const TabDataStats = ({ mode,go,text, lang, exportCensusCSV, expandedIndicator, setExpandedIndicator, exportIndicatorsCSV }) => {
  const L = faireL(lang);
  const reading=()=>{
    const hash=location.hash;
    if(['#national-sources','#national-lot-history'].includes(hash))return 'register';
    if(hash&&hash!=='#telechargements')return 'methods';
    return new URLSearchParams(location.search).get('sourceview')==='methods'?'methods':'register';
  };
  const [sourceReading,setSourceReading]=useState(reading);
  useEffect(()=>{
    if(mode==='data')return;
    const sync=()=>{
      // A delegated route click emits popstate before this page unmounts.
      // Never transfer source-view preferences to the destination page.
      if(!/\/(?:donnees|data)\/sources\/?$/.test(location.pathname)&&!(/\/(?:donnees|data)\/?$/.test(location.pathname)&&location.hash==='#data'))return;
      const view=reading();
      setSourceReading(view);
      // Both readings share the download anchor. Keep the active reading in
      // the address so back, reload and language changes don't switch views.
      const url=new URL(location.href);
      if(view==='methods')url.searchParams.set('sourceview','methods');
      else url.searchParams.delete('sourceview');
      if(url.href!==location.href)history.replaceState(history.state,'',url);
    };
    sync();window.addEventListener('hashchange',sync);window.addEventListener('popstate',sync);
    return()=>{window.removeEventListener('hashchange',sync);window.removeEventListener('popstate',sync);};
  },[mode]);
  const headline = [
    {val:base2010+'/54',lbl:L('Pays rattachés au cycle 2010','Countries assigned to the 2010 round'),sub:L('Compilation du Hub','Hub compilation')},
    {val:strict2010+'/54',lbl:L('Recensements datés de 2005 à 2014','Censuses dated 2005–2014'),sub:L('Fenêtre stricte','Strict window')},
    ...censusQuestionDepth.filter(q=>['arrival','reason'].includes(q.key)).map(q=>({val:q.states+'/'+base2010,lbl:tr(q.label,lang),sub:pourCent(q.pctRound,lang)})),

  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader
        badge={text.headers.data.badge}
        plate={"Pl. IV"}
        lang={lang}
        title={sectionIntro(mode==='data'?'data':'sources',lang).title}
        highlight={sectionIntro(mode==='data'?'data':'sources',lang).highlight}
        desc={sectionIntro(mode==='data'?'data':'sources',lang).desc}
        icon={mode==='data'?BarChart3:Database}
      />

      <DataSwitch mode={mode} lang={lang} go={go}/>
      {mode!=='data'&&<nav className="source-reading-views" aria-label={L('Base de données','Data register')}><a href="#national-sources" aria-current={sourceReading==='register'?'page':undefined}>{L('Registre par pays','Country register')}</a><a href="#source-methods" aria-current={sourceReading==='methods'?'page':undefined}>{L('Méthodes et couverture','Methods and coverage')}</a></nav>}
      {mode!=='data'&&sourceReading==='register'&&<NationalSourceRegistry lang={lang}/>}

      {mode==='data' ? <>
      <QuickContents lang={lang} group="comparison"/>
      <NationalComparisonExplorer lang={lang} exportRows={exportRows}/>
      <p className="orientation-lead" data-reading-bridge="comparison">{L("Une fois les mesures nationales rapprochées et leurs différences de définition explicitées, la comparaison d’indicateurs entre pays ouvre une autre question : quels phénomènes varient ensemble ? Ces associations peuvent orienter des hypothèses, mais leur validation requiert des observations supplémentaires et une analyse des mécanismes à l’œuvre.","Once national measures and their differences in definition are established, comparing indicators across countries opens a further question: which phenomena vary together? These associations may guide hypotheses, but testing them requires further observations and analysis of the mechanisms involved.")}</p>
      <EvidenceLab lang={lang} text={text} exportRows={exportRows} Exports={BarreSection}/>
      <EditorialDepth anchor="comparison-coverage" title={L('Couverture documentaire et enquête Afrobarometer','Documentary coverage and Afrobarometer survey')}><Coverage lang={lang} exportRows={exportRows}/><SurveyPanel lang={lang} exportRows={exportRows}/></EditorialDepth>
      </> : sourceReading==='methods'&&<section id="source-methods" tabIndex={-1}>
      <DossierIndex lang={lang} items={[...METHOD_STAGES,['telechargements','Téléchargements','Downloads']]}/>
      <MethodStage index={0} lang={lang}/>
      <DataStory lang={lang} mode={mode}/>
      <BarreSection lang={lang} report={{id:'data',items:indicatorThemes}} />


      {/* Le b.a.-ba, avant les chiffres. Cette section s’ouvrait sur « 47 Etats
          sur 54 ont recense » : un lecteur qui ignore ce que compte un
          recensement, et ce qu’il rate, lit des nombres sans grammaire. */}
      <Reperes
        lang={lang}
        titre={{ fr: "Sources et méthodes de mesure des migrations",
                 en: 'Sources and methods for measuring migration' }}
        chapeau={{
          fr: "Les agrégats mondiaux combinent observations nationales, données institutionnelles et estimations. Recensements, registres de séjour, enquêtes auprès des ménages et postes-frontières ne mesurent pas la même population, la même période ni le même événement.",
          en: 'Worldwide aggregates combine national observations, institutional data and estimates. Censuses, residence registers, household surveys and border posts do not measure the same population, period or event.'
        }}
        notions={[
          { mot: { fr: 'Stock', en: 'Stock' },
            sens: { fr: "Effectif à une date donnée. Les estimations internationales utilisent généralement le pays de naissance et, à défaut, parfois la citoyenneté.",
                    en: "Count at a reference date. International estimates generally use country of birth, sometimes citizenship if birthplace is unavailable." } },
          { mot: { fr: 'Flux', en: 'Flow' },
            sens: { fr: "Un flux migratoire international compte les changements de pays de résidence sur une période. Les registres de passage peuvent compter plusieurs voyages sans déménagement.",
                    en: "International migration flows count changes of country of residence during a period. Border records can count repeated trips without relocation." } },
          { mot: { fr: 'Année de référence (millésime)', en: 'Reference year' },
            sens: { fr: "Année de référence de la mesure, distincte de l’année de publication. Un rapport paru en 2024 peut présenter des stocks établis en 2020 ; les comparaisons doivent tenir compte de la période de référence.",
                    en: 'Reference year of the measurement, distinct from the publication year. A report issued in 2024 may contain stocks established in 2020; comparisons must account for the reference period.' } },
          { mot: { fr: 'Compilateur', en: 'Compiler' },
            sens: { fr: "Organisme qui rassemble, harmonise ou estime des données issues de sources nationales et institutionnelles, selon les méthodes propres à la série. La couverture et la comparabilité dépendent des observations disponibles et des traitements appliqués.",
                    en: 'Organisation that compiles, harmonises or estimates data from national and institutional sources using methods specific to the series. Coverage and comparability depend on the observations available and the processing applied.' } },
        ]}
        colonnes={[
          { fr: 'Source', en: 'Source' },
          { fr: 'Informations recueillies', en: 'Information collected' },
          { fr: 'Limites de couverture', en: 'Coverage limitations' },
        ]}
        lignes={[
          { source: { fr: 'Recensement', en: 'Census' },
            mesure: {fr:"Population dénombrée selon les règles de résidence ou de présence du recensement.",en:"Population counted under the census residence or presence rules."},
            angle: {fr:"Ménages entièrement partis et séjours entre deux dates de référence.",en:"Whole households that left and stays between reference dates."} },
          { source: { fr: 'Registres administratifs', en: 'Administrative registers' },
            mesure: {fr:"Titres délivrés ou renouvelés et personnes enregistrées selon le dispositif.",en:"Permits issued or renewed and people registered under the scheme."},
            angle: {fr:"Personnes hors du dispositif. Un renouvellement peut concerner une personne déjà présente.",en:"People outside the scheme. Renewals can concern existing residents."} },
          { source: { fr: 'Enquêtes auprès des ménages', en: 'Household surveys' },
            mesure: { fr: "Les motifs du départ, les conditions de vie, les sommes envoyées au pays.", en: 'Reasons for leaving, living conditions, sums sent home.' },
            angle: {fr:"Petits sous-groupes, ménages absents de la base de sondage et non-réponse.",en:"Small subgroups, households missing from the sampling frame and non-response."} },
          { source: { fr: 'Registres de frontière', en: 'Border records' },
            mesure: { fr: "Les passages enregistrés à un poste officiel.", en: 'Crossings recorded at an official post.' },
            angle: { fr: "Les passages non enregistrés, et le même voyageur compté à chaque aller-retour.", en: 'Unrecorded crossings, and the same traveller counted at every round trip.' } },
        ]}
        pied={{
          fr: "Vérifiez l’année de référence, la population et le territoire. La part des 47 questionnaires contenant une question diffère de la couverture rapportée aux 54 pays de la plateforme.",
          en: "Check year, population and territory. The share among 47 questionnaires differs from coverage relative to all 54 countries on the platform."
        }}
      >
        <h2 className="font-serif text-xl font-bold">{tr({"fr":"Rapport 2026 de l’OIM : périmètre et données","en":"Scope and data of the World Migration Report 2026"},lang)}</h2>
        <Prose lang={lang}>{tr({"fr":"Les chapitres 2 et 3 distinguent les effectifs résidents, les flux et les situations régionales. Pour l’Afrique, vérifiez le découpage retenu avant toute comparaison. Le rapport traite aussi des voies régulières, des réponses locales aux risques climatiques, du déplacement interne et du handicap. Chaque série conserve son année d’observation.","en":"Chapters 2 and 3 distinguish stocks, flows and regional patterns. Check regional definitions when comparing figures for Africa. The report also covers regular pathways, community responses to climate risks, internal displacement and disability. Reference years vary by series."},lang)}</Prose>
        <Sources lang={lang} items={[{label:"UNSD · Measuring international migration · annexe 3",url:"https://unstats.un.org/unsd/demographic-social/Standards-and-Methods/files/technical-report/national-reporting/MeasuringIntMig_GE_14Jun2022_Final.pdf#page=74"},{"label":"IOM — World Migration Report 2026","url":"https://publications.iom.int/books/world-migration-report-2026"}]} />
            </Reperes>

      <Prose lang={lang}>{L('Le registre récent et la compilation historique suivante répondent à des questions différentes. Les questionnaires du cycle 2010 permettent d’examiner comment les migrations étaient mesurées à cette période, sans évaluer la qualité des recensements actuels.','The recent register and the historical compilation below address different questions. The 2010-round questionnaires show how migration was measured at that time; they do not assess current census quality.')}</Prose>

      <BandeChiffres lang={lang}
        chiffres={headline.map(h => ({ valeur: h.val, quoi: h.lbl, source: h.sub }))} />

      <MethodStage index={1} lang={lang}/>
      <Reveal anchor="census-coverage" className="bg-white rounded-xl p-8 md:p-10 border border-slate-200 shadow-sm">
        <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900 mb-2">
          {L('Période de référence du cycle 2010', 'Reference period for the 2010 census round')}
        </h2>
        <div className="space-y-4 text-sm text-slate-700 leading-relaxed max-w-4xl text-start">
          <Prose lang={lang}>{L(
            "La participation à un recensement et le contenu de son questionnaire sont deux mesures distinctes. La série du Hub rattache 47 pays au cycle 2010. Elle inclut la Guinée équatoriale et la Sierra Leone, recensées en 2015. La fenêtre stricte de 2005 à 2014 conserve 45 pays sur 54. Les fréquences par question utilisent les 47 dossiers de la compilation.",
            "Census participation and questionnaire content are distinct measures. The Hub assigns 47 countries to the 2010 round, including Equatorial Guinea and Sierra Leone in 2015. A strict 2005–2014 window retains 45 of 54 countries. Question frequencies use all 47 records in the compilation."
          )}</Prose>
          <Prose lang={lang}>{L(
            "Un recensement décrit les résidents à une date donnée. Un ménage parti au complet peut échapper aux questions sur les anciens membres. Les retours survenus entre deux recensements peuvent aussi rester invisibles.",
            "A census describes residents at a reference date. If a whole household leaves, questions about former members can miss it. Return movements between two censuses can also go unrecorded."
          )}</Prose>
        </div>

        <div className="mt-6 aparte aparte--reserve flex items-start gap-3 max-w-4xl">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <Prose className="text-xs text-amber-900 leading-relaxed text-start" lang={lang}>{L(
              "Sept pays sont absents de la série du cycle 2010 — " + censusNoRound2010.join(", ") + ". Cette absence ne renseigne pas sur les enquêtes ou registres disponibles.",
              "Seven countries are absent from the 2010 series — " + censusNoRound2010En.join(", ") + ". This says nothing about the availability of surveys or registers."
            )}</Prose>
        </div>
        <AtlasJump lang={lang} layer="compte"/>
      </Reveal>

<EditorialDepth title={L("Calendrier des recensements et opérations tardives","Census timing and late operations")}>
      <Reveal delay={15}>
        <CensusRhythm lang={lang} />
      </Reveal>

      {/* Le retard n’est pas une absence : ce que l’audit des statuts a fait apparaitre. */}
      <Reveal delay={17}>
        <LateRound lang={lang} />
      </Reveal>

</EditorialDepth>


      {/* L'Afrique comparee. Le recit d'une Afrique « sans donnees » ne se
          refute pas par une affirmation contraire : il se verifie sur la seule
          mesure qui vaille ici — la part des pays d'une region disposant d'une
          source empirique. UN DESA la publie region par region ; on la pose
          telle quelle, y compris la ou elle place l'Afrique en dessous. */}
      <Reveal delay={40} className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900 mb-2">
          {L("La couverture statistique, région par région",
             "Statistical coverage, region by region")}
        </h2>
        <Prose className="text-sm text-slate-600 mb-5" lang={lang}>{L(
          "La couverture des sources peut être mesurée, y compris hors d’Afrique. UN DESA publie, pour chacune de ses régions, la part des pays disposant d’au moins une source empirique depuis 2010 sur trois points : le nombre total de migrants, leur répartition par sexe et leur pays d’origine. Ce sont trois mesures distinctes ; la dernière est indispensable pour construire une matrice origine–destination.",
          "Source coverage can be measured, including outside Africa. UN DESA publishes, for each of its regions, the share of countries holding at least one empirical source since 2010 on three points: the total number of migrants, their distribution by sex, and their country of origin. These are three distinct measures; the last is needed to construct an origin–destination matrix."
        )}</Prose>

        <ReservePerimetre lang={lang} />

        <CompareRegions
          lignes={COUVERTURE_STATISTIQUE} champ="origine" lang={lang}
          repere={COUVERTURE_STATISTIQUE.find(r => r.region === 'monde').origine}
          titre={L("Pays disposant d’une source sur le pays d’origine des migrants, depuis 2010",
                   "Countries with a data source on migrants’ country of origin, since 2010")}
        />

        <Prose className="text-sm text-slate-600 mt-5" lang={lang}>{L(
          "Le classement se déplace sur les deux autres mesures : 84 % des pays d’Afrique subsaharienne documentent le nombre total de migrants, contre 87 % dans le monde, et 65 % leur répartition par sexe, contre 71 %. L’écart est donc réel et de l’ordre de trois à six points, quand le déficit statistique africain est couramment présenté comme une absence de données — ce que ces trois mesures contredisent.",
          "The ranking shifts on the other two measures: 84 per cent of Sub-Saharan African countries document the total number of migrants, against 87 per cent worldwide, and 65 per cent their distribution by sex, against 71. The gap is therefore real and of the order of three to six points, whereas the African statistical deficit is commonly presented as an absence of data — which these three measures contradict."
        )}</Prose>

        <Sources lang={lang} items={[{ label: tr(SOURCE_MONDE.label, lang), url: SOURCE_MONDE.url }]}
                 note={L("Tableau 1 de la publication. La couverture décrit l’existence d’une source, pas sa qualité ni sa périodicité.",
                         "Table 1 of the publication. Coverage describes the existence of a source, not its quality or its periodicity.")} />
      </Reveal>

      {/* La norme onusienne : l’etalon contre lequel se mesure la regularite africaine. */}
      <Reveal delay={20}>
        <AfricanCounterpoint
          lang={lang}
          accent="var(--accent-2)"
          kicker={L("La norme de référence", "The reference standard")}
          title={L(
          "Critères de définition du recensement",
          "Criteria for defining a census"
          )}
          sources={[
            { label: L(
                "Nations unies, Département des affaires économiques et sociales, Division de statistique — « Principles and Recommendations for Population and Housing Censuses », Revision 3, New York, 2017 (ST/ESA/STAT/SER.M/67/Rev.3)",
                "United Nations, Department of Economic and Social Affairs, Statistics Division — \"Principles and Recommendations for Population and Housing Censuses\", Revision 3, New York, 2017 (ST/ESA/STAT/SER.M/67/Rev.3)"
              ), url: "https://unstats.un.org/unsd/demographic-social/Standards-and-Methods/files/Principles_and_Recommendations/Population-and-Housing-Censuses/Series_M67rev3-E.pdf" },
          ]}
        >
          <Prose className="text-start" lang={lang}>{L(
              "Un recensement obéit à une définition codifiée. Depuis 1958, les Nations unies en codifient la définition et en promeuvent des programmes décennaux mondiaux. La troisième révision de la norme, publiée en 2017, énumère cinq caractéristiques sans lesquelles une opération ne peut être qualifiée de recensement.",
              "A census follows a codified definition. Since 1958 the United Nations has codified its definition and promoted decennial worldwide census programmes. The standard’s third revision, published in 2017, lists five features without which an operation cannot be called a census."
            )}</Prose>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
            {(tr({ fr: [
              ["Dénombrement individuel", "chaque personne est comptée séparément, avec ses caractéristiques propres"],
              ["Universalité sur un territoire défini", "toute la population du territoire, sans exception"],
              ["Simultanéité", "tous rapportés à un même instant de référence"],
              ["Périodicité définie", "à intervalles réguliers, pour que les cycles soient comparables"],
              ["Capacité à produire des statistiques locales", "descendre sous le niveau national"],
            ], en: [
              ["Individual enumeration", "each person counted separately, with their own characteristics"],
              ["Universality within a defined territory", "the whole population of the territory, no exception"],
              ["Simultaneity", "all referred to one and the same reference moment"],
              ["Defined periodicity", "at regular intervals, so that rounds remain comparable"],
              ["Capacity to produce small-area statistics", "going below the national level"],
            ] }, lang)).map(([name, gloss], i) => (
              <div key={i} className="flex gap-2.5 py-2" style={{ borderBottom: '1px solid var(--rule)' }}>
                <span className="shrink-0 text-[11px] font-bold tabular-nums pt-px" style={{ color: 'var(--accent-2)' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-[13px] leading-snug">
                  <span className="font-semibold text-slate-800">{name}</span>
                  <span className="text-slate-500"> — {gloss}</span>
                </span>
              </div>
            ))}
          </div>

          <div className="aparte">
            <p className="surtitre">
              {L("Périodicité recommandée (§ 1.12 et 1.13)", "Recommended periodicity (§§ 1.12 and 1.13)")}
            </p>
            <Prose className="text-[13px] text-slate-600 leading-relaxed" lang={lang}>{L(
                "« Il est recommandé qu’un recensement national soit conduit au moins tous les dix ans. » La norme ajoute que les pays devraient s’efforcer de recenser lors des années se terminant par « 0 », ou au plus près, afin que les résultats restent comparables d’un pays à l’autre.",
                "\"It is recommended that a national census be taken at least every 10 years.\" The standard adds that countries should make all efforts to census in years ending in \"0\", or as close as possible, so that results remain comparable across countries."
              )}</Prose>
            <Prose className="text-xs text-slate-500 mt-3 leading-relaxed" lang={lang}>{L(
                "La recommandation décennale est un repère ; le graphique actualisé des intervalles par pays montre cependant des périodicités et des situations nationales différentes. La date d’une opération ne prouve pas que ses tableaux migratoires sont publiés.",
                "The decennial recommendation is a reference point; the updated chart of intervals by country shows varying national circumstances and frequency. A census date does not establish that migration tabulations have been published."
              )}</Prose>
          </div>

          <div>
            <p className="surtitre">
              {L(
                "Les caractéristiques de migration internationale prévues par la norme",
                "The international migration characteristics the standard provides for"
              )}
            </p>
            <ul className="space-y-1">
              {(tr({ fr: [
                ["Pays de naissance", true],
                ["Pays de citoyenneté", true],
                ["Année ou période d’arrivée dans le pays", true],
                ["Acquisition de la citoyenneté", false],
              ], en: [
                ["Country of birth", true],
                ["Country of citizenship", true],
                ["Year or period of arrival in the country", true],
                ["Acquisition of citizenship", false],
              ] }, lang)).map(([name, core], i) => (
                <li key={i} className="flex items-baseline justify-between gap-3 py-1.5 text-[13px]" style={{ borderBottom: '1px solid var(--rule)' }}>
                  <span className="text-slate-700">{name}</span>
                  <span className="surtitre shrink-0"
                        style={{ color: core ? 'var(--accent-2)' : 'var(--muted)' }}>
                    {core ? L("Thème central", "Core topic") : L("Thème additionnel", "Additional topic")}
                  </span>
                </li>
              ))}
            </ul>
            <Prose className="text-xs text-slate-500 mt-3 leading-relaxed text-start" lang={lang}>{L(
                "Trois de ces quatre caractéristiques sont des « thèmes centraux » recommandés par la norme internationale. Leur présence dans la norme ne garantit toutefois ni leur inclusion dans les questionnaires nationaux, ni la qualité de la collecte, du dépouillement ou de la publication. Pour situer les lacunes, il faut comparer les questionnaires effectivement utilisés et les tableaux diffusés.",
                "Three of these four characteristics are core topics recommended by the international standard. Their inclusion in that standard does not guarantee their inclusion in national questionnaires or the quality of collection, tabulation or publication. Identifying gaps requires comparing the questionnaires actually used with the tables released."
              )}</Prose>
          </div>
        </AfricanCounterpoint>
      </Reveal>


      <Reveal delay={40} className="bg-white rounded-xl p-8 md:p-10 border border-slate-200 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
          <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900">
            {L("Couverture des variables migratoires", "Coverage of migration variables")}
          </h2>
          <CsvButton atEnd onClick={exportCensusCSV} label={L("Variables migratoires (CSV)", "Migration variables (CSV)")} />
        </div>
        <Prose className="text-sm text-slate-500 leading-relaxed max-w-4xl mb-6" lang={lang}>{L(
            "Après avoir situé la couverture des recensements, examinons le contenu des questionnaires. Les fréquences indiquent la part des 47 recensements africains rattachés au cycle 2010 qui comportent chaque variable migratoire. La citoyenneté et le pays de naissance figurent souvent dans ces documents, contrairement au motif de la migration et à la date d’arrivée.",
            "Having established census coverage, we can examine what the questionnaires contain. The frequencies show the share of the 47 African censuses assigned to the 2010 round that include each migration variable. Citizenship and country of birth often appear in these documents, whereas reasons for migration and date of arrival appear less often."
          )}</Prose>

        <div className="mb-8">
          <p className="surtitre">
            {L("Couverture par cycle de recensement", "Coverage by census round")}
          </p>
          <div className="space-y-2.5">
            {censusRoundMeta.map((r) => {
              const pct = Math.round(1000*r.conducted/r.base)/10;
              // Le cycle 2030 vient de s’ouvrir : sa barre mesure une avancee, pas un manque.
              return (
                <div key={r.key} className="flex items-center gap-3">
                  <span className={`text-[11px] font-bold w-32 shrink-0 ${r.inProgress ? '' : 'text-slate-600'}`}
                        style={r.inProgress ? { color: 'var(--accent-2)' } : undefined}>
                    {tr(r.label, lang)} <span className="text-slate-400 font-normal">({r.span})</span>
                  </span>
                  <div className="flex-1 h-4 overflow-hidden relative"
                       style={r.inProgress
                         ? { background: 'repeating-linear-gradient(135deg, var(--paper-sunk) 0 5px, var(--paper-raised) 5px 10px)' }
                         : { backgroundColor: 'var(--paper-sunk)' }}>
                    <div className={`h-full bar-fill ${r.inProgress ? '' : 'bg-teal-600'}`}
                         style={{ width: `${pct}%`, ...(r.inProgress ? { backgroundColor: 'var(--accent-2)' } : null) }} />
                  </div>
                  <span className="text-xs font-bold text-slate-700 w-16 sm:w-24 text-end shrink-0 tabular-nums">
                    {r.conducted}/{r.base} · {pct.toLocaleString(lang)} %
                  </span>
                </div>
              );
            })}
          </div>
          <p className="text-[11px] mt-3 leading-relaxed" style={{ color: 'var(--label)' }}>
            <span className="inline-block w-3 h-2 me-1.5 align-middle rounded-sm"
                  style={{ background: 'repeating-linear-gradient(135deg, var(--paper-sunk) 0 3px, #FFF 3px 6px)', border: '1px solid var(--rule)' }} />
            {L("Le cycle 2030 vient de s’ouvrir (fenêtre 2025-2034) : sa barre ne compte encore que les opérations abouties en moins de deux ans, et elle continuera de monter jusqu’en 2034.",
               "The 2030 round has just opened (2025-2034 window): its bar so far counts only the operations completed in under two years, and it will keep rising until 2034.")}
          </p>
          <Prose className="text-[10px] text-slate-500 mt-1.5 leading-relaxed text-start" lang={lang}>{L("Le dénominateur varie selon le nombre d’États indépendants au moment de chaque cycle. En décembre 2026, les sources nationales ont permis de réconcilier les dates effectives et les opérations seulement programmées. Le corpus historique des questionnaires de 2010 reste distinct ; les recensements de 2015 sont traités selon leur date dans la fenêtre 2020. Le registre précise si les résultats migratoires sont effectivement publiés.",
               "The denominator varies by number of independent states at each round. In December 2026 national sources reconciled actual dates with merely scheduled operations. The historical 2010 questionnaire corpus remains distinct; 2015 censuses also fall in the 2020 chronological window. The register establishes whether migration results have actually been published.")}</Prose>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <p className="surtitre">
            {L("Variables migratoires des recensements (cycle 2010)", "Census migration variables (2010 round)")}
          </p>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold" style={{ color: 'var(--accent-2)' }}>
            <span className="inline-block w-2 h-2" style={{ backgroundColor: 'var(--accent-2)' }} />
            {L("Thème central de la norme UN DESA", "Core topic under the UN DESA standard")}
          </span>
        </div>
        <div className="space-y-3">
          {censusQuestionDepth.map((q) => (
            <div key={q.key} className="flex items-center gap-3">
              <span className="text-[11px] font-medium w-28 sm:w-56 shrink-0 leading-snug flex items-start gap-1.5"
                    style={{ color: q.core ? 'var(--accent-2)' : 'var(--ink-soft)' }}>
                {q.core && <span className="inline-block w-2 h-2 mt-1 shrink-0" style={{ backgroundColor: 'var(--accent-2)' }} />}
                {tr(q.label, lang)}
              </span>
              {/* Teinte unique : la grandeur est deja portee par la longueur. */}
              <div className="flex-1 h-4 overflow-hidden" style={{ backgroundColor: 'var(--paper-sunk)' }}>
                <div className="h-full bar-fill"
                     style={{ width: `${q.pctRound}%`, backgroundColor: 'var(--accent)' }} />
              </div>
              <span className="text-xs font-bold text-slate-700 w-16 sm:w-24 text-end shrink-0 tabular-nums">
                {q.states}/{base2010} · {q.pctRound.toLocaleString(lang)} %
              </span>
            </div>
          ))}
        </div>

        <div className="aparte mt-5">
          <p className="surtitre">
            {L("Ce que le croisement avec la norme révèle", "What the overlay with the standard reveals")}
          </p>
          <Prose className="text-[13px] text-slate-600 leading-relaxed text-start" lang={lang}>{L(
            "Dans les 47 dossiers, 42 mentionnent la citoyenneté (5 sans cette question), 40 le pays de naissance (7 sans cette question) et 7 la date d’arrivée (40 sans cette question). Sans date, on distingue mal une installation récente d’une installation ancienne. La présence d’une question ne suffit pas à établir le taux de réponse, la qualité du codage ou les raisons de son omission ailleurs.",
            "Among 47 records, 42 cover citizenship (5 without this question), 40 country of birth (7 without it) and 7 the date of arrival (40 without it). Without a date, recent and long-standing residence are hard to distinguish. Question presence alone cannot establish response rates, coding quality or reasons for omission elsewhere."
            )}</Prose>
        </div>
        <Sources lang={lang} items={[L(
            "Compilation de Y. Ben Mokhtar (2024) d’après l’UNSD. Pourcentages recalculés sur 47 dossiers et arrondis à une décimale. Plusieurs questions peuvent figurer dans un même questionnaire. Le codage détaillé par questionnaire reste à documenter.",
            "Y. Ben Mokhtar (2024), compiled from UNSD. Percentages recalculated over 47 records and rounded to one decimal. A questionnaire can cover several topics. Individual questionnaire coding remains undocumented here."
        )]}/>
      </Reveal>



      {/* SHaSA : la reponse africaine, endogene, a la question de l’harmonisation. */}
      <MethodStage index={2} lang={lang}/>
      <Reveal delay={30}>
        <AfricanCounterpoint
          lang={lang}
          kicker={L("La stratégie africaine", "The African strategy")}
          title={L(
          "Comment la stratégie SHaSA harmonise les statistiques africaines",
          "How the SHaSA strategy harmonises African statistics"
          )}
          sources={[
            { label: L(
                "Union africaine — Stratégie pour l’harmonisation des statistiques en Afrique (SHaSA)",
                "African Union — Strategy for the Harmonization of Statistics in Africa (SHaSA)"
              ), url: "https://au.int/en/ea/statistics/shasa" },
            { label: L(
                "STATAFRIC — Institut de statistique de l’Union africaine (Tunis), sur la mise en œuvre de SHaSA 2 (2017-2026)",
                "STATAFRIC — African Union Institute for Statistics (Tunis), on implementing SHaSA 2 (2017-2026)"
              ), url: "https://statafric.au.int/en/about-statafric" },
          ]}
        >
          <Prose className="text-start" lang={lang}>{L(
              "La Conférence des chefs d’État et de gouvernement de l’Union africaine adopte à Kampala, en juillet 2010, la Stratégie pour l’harmonisation des statistiques en Afrique. Elle porte sur ce qui précède le chiffre : les concepts et les définitions, l’adaptation des bonnes pratiques internationales, et l’usage de méthodologies communes de production et de diffusion. Elle est aujourd’hui dans sa deuxième phase, SHaSA 2, qui court de 2017 à 2026.",
              "The African Union Assembly of Heads of State and Government adopted the Strategy for the Harmonization of Statistics in Africa in Kampala, in July 2010. It addresses what comes before the figure: concepts and definitions, the adaptation of international good practice, and the use of common methodologies for producing and disseminating statistics. It is now in its second phase, SHaSA 2, running from 2017 to 2026."
            )}</Prose>

          <div>
            <p className="surtitre">
              {L("Les quatre thèmes stratégiques", "The four strategic themes")}
            </p>
            <ol className="space-y-2">
              {(tr({ fr: [
                "Produire des statistiques de qualité pour l’Afrique.",
                "Coordonner la production de statistiques de qualité pour l’Afrique.",
                "Bâtir une capacité institutionnelle durable au sein du système statistique africain.",
                "Promouvoir une culture de la décision fondée sur la qualité.",
              ], en: [
                "To produce quality statistics for Africa.",
                "To coordinate the production of quality statistics for Africa.",
                "To build sustainable institutional capacity in the African statistical system.",
                "To promote a culture of quality decision-making.",
              ] }, lang)).map((t, i) => (
                <li key={i} className="flex gap-3 text-[13px] leading-relaxed">
                  <span className="shrink-0 font-serif font-bold tabular-nums" style={{ color: 'var(--accent-deep)' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-slate-700">{t}</span>
                </li>
              ))}
            </ol>
          </div>

          <Prose className="text-start" lang={lang}>{L(
          "Ces domaines permettent de repérer les étapes pour lesquelles des informations manquent, de la collecte à la diffusion.",
          "These areas help identify gaps from collection to publication."
            )}</Prose>
        </AfricanCounterpoint>
      </Reveal>

      <p className="orientation-lead" data-chart-reading="census-to-indicators">{L('Les comparaisons précédentes distinguent la disponibilité d’une publication, le contenu effectif du questionnaire et l’harmonisation des valeurs. Le cadre d’indicateurs précise ensuite les notions à documenter pour mesurer ces phénomènes et établir des comparaisons.','The preceding comparisons distinguish publication availability, the actual contents of questionnaires and harmonisation of values. The indicator framework then clarifies which concepts need to be documented to measure and compare these phenomena.')}</p>
      <IndicatorsMatrix
        text={text} lang={lang}
        expandedIndicator={expandedIndicator} setExpandedIndicator={setExpandedIndicator}
        exportIndicatorsCSV={exportIndicatorsCSV}
      />
      </section>}
    </div>
  );
};

export default TabDataStats;
