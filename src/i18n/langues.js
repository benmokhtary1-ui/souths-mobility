export const LANGUES = {
  fr: { tag: 'fr-FR', dir: 'ltr', endonyme: 'Français',  nom: { fr: 'Français',  en: 'French' } },
  en: { tag: 'en-GB', dir: 'ltr', endonyme: 'English',   nom: { fr: 'Anglais',   en: 'English' } },
};

export const ACTIVES = Object.keys(LANGUES);
export const REPLI = ACTIVES;
export const LANGUE_DEFAUT = 'fr';
export const tagDe = (lang) => LANGUES[lang]?.tag || LANGUES[LANGUE_DEFAUT].tag;
