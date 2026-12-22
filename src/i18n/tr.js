import { REPLI, LANGUE_DEFAUT, tagDe } from './langues.js';

export const tr = (valeur, lang = LANGUE_DEFAUT) => {
  if (valeur === null || valeur === undefined) return '';
  if (typeof valeur === 'string' || typeof valeur === 'number') return valeur;
  if (Array.isArray(valeur)) return valeur;
  if (typeof valeur !== 'object') return String(valeur);

  if (!REPLI.includes(lang)) lang = LANGUE_DEFAUT;
  if (valeur[lang] !== undefined && valeur[lang] !== null && valeur[lang] !== '') return valeur[lang];
  for (const r of REPLI) {
    if (valeur[r] !== undefined && valeur[r] !== null && valeur[r] !== '') return valeur[r];
  }
  return '';
};

export const faireL = (lang) => (fr, en) => tr({fr, en}, lang);

const CACHE_PR = new Map();
const reglesPluriel = (lang) => {
  const tag = tagDe(lang);
  if (!CACHE_PR.has(tag)) {
    try { CACHE_PR.set(tag, new Intl.PluralRules(tag)); }
    catch { CACHE_PR.set(tag, new Intl.PluralRules('en')); }
  }
  return CACHE_PR.get(tag);
};

export const pluriel = (n, lang, formes) => {
  if (!formes) return String(n);
  const categorie = reglesPluriel(lang).select(n);
  const gabarit = formes[categorie] ?? formes.other ?? formes.one ?? '';
  return String(gabarit).replace(/\{n\}/g, new Intl.NumberFormat(tagDe(lang)).format(n));
};

// Le catalogue principal — l'objet `t` — etait lu par un simple `t[lang]`.
// Une langue absente rendait alors `undefined`, et la premiere lecture
// (`text.headers…`) faisait tomber toute l'application : ecran blanc, pas un
// texte en anglais. Le repli doit valoir a chaque niveau, pas seulement pour
// les chaines terminales.
//
// D'ou ce mandataire : il empile les catalogues de la langue demandee puis des
// langues de repli, et resout chaque cle en descendant la pile. Les tableaux
// et les chaines sont rendus tels quels ; seuls les objets sont re-enveloppes.
export const catalogue = (t, lang = LANGUE_DEFAUT) => {
  const codes = lang === 'en' ? ['en','fr'] : REPLI;
  const pile = codes.map(c => t?.[c]).filter(Boolean);
  if (!pile.length) return {};

  const envelopper = (niveaux) => new Proxy(Object.create(null), {
    get(_, cle) {
      if (cle === Symbol.toPrimitive || cle === 'toJSON') return undefined;
      for (const n of niveaux) {
        const v = n?.[cle];
        if (v === undefined || v === null || v === '') continue;
        if (typeof v === 'object' && !Array.isArray(v)) {
          return envelopper(niveaux.map(x => x?.[cle]).filter(Boolean));
        }
        return v;
      }
      return undefined;
    },
    has(_, cle) { return niveaux.some(n => n && cle in n); },
    ownKeys() { return [...new Set(niveaux.flatMap(n => Object.keys(n || {})))]; },
    getOwnPropertyDescriptor() { return { enumerable: true, configurable: true }; },
  });

  return envelopper(pile);
};

export const appliquerLangue = (lang) => {
  if (typeof document === 'undefined') return;
  const racine = document.documentElement;
  racine.lang = REPLI.includes(lang) ? lang : LANGUE_DEFAUT;
  racine.dir = 'ltr';
};
