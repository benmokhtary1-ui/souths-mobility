import {pairedCountryFields} from './pairedIndicators.js';
import {latestRemittance} from './remittanceOverview.js';
import { recordedDeposits } from './treatyLists.js';
import { visa2026 } from './visa2026.js';
import { genericDesc } from './genericDesc.js';
import { unhcrByCountry } from '../unhcrData.js';

// Base pays de la plateforme : 54 États, cinq régions selon le découpage
// officiel de l’Union africaine (et non la nomenclature M49 des Nations unies).
//
// Provenance des champs — voir aussi src/data/SCHEMA.md :
//   stock, female, evolution ......... UN DESA, International Migrant Stock 2024
//   Le périmètre intra-africain est calculé sur la matrice bilatérale, uniquement au niveau continental.
//   avoi ............................. BAD & CUA, Africa Visa Openness Index 2026, annexe 2, score × 100
//   remittances ...................... Banque mondiale
//   idp_conflict, idp_disaster ....... IDMC, GRID 2026 (fin 2025)
//   refugees_hosted .................. HCR, Refugee Data Finder 2024 (surcharge en bas de fichier)
//   normlex .......................... OIT, base NORMLEX
//   au_treaties ...................... listes officielles de statut de l’UA

// Descriptifs communs a plusieurs pays : ils etaient repandus par diffusion
// (...genericDesc) depuis App.jsx. Sortis avec la base, sinon la base ne peut
// pas vivre seule — et le defaut ne se voit qu a l execution, pas au build.


export const countryData = {
  "af_med": [
    { 
      "id": "12", "name": { "fr": "Algérie", "en": "Algeria" }, "flag": "🇩🇿", "iso2": "dz", "aid": 0.1, "stock": "259458", "female": "47.2", 
      "history": [ { "year": 1990, "value": "273954" }, { "year": 2024, "value": "259458" } ], "labour_participation": "40.9", "labour_participation_year": 2022, "evolution": "0.6", 
      "idp_conflict": null, "idp_disaster": 10, "refugees_hosted": 0, "avoi_2024": 11, 
      "normlex": {"fundamental": 9, "governance": 3, "technical": 48, "total": 60, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A102908"},
      "au_treaties": recordedDeposits("dz"),
      ...genericDesc 
    },
    { 
      "id": "818", "name": { "fr": "Égypte", "en": "Egypt" }, "flag": "🇪🇬", "iso2": "eg", "aid": 1.5, "stock": "1139820", "female": "47.1", 
      "history": [ { "year": 1990, "value": "144713" }, { "year": 2024, "value": "1139820" } ], "labour_participation": "59.9", "labour_participation_year": 2022, "evolution": "1.0", 
      "idp_conflict": null, "idp_disaster": null, "refugees_hosted": 834200, "avoi_2024": 11, 
      "normlex": {"fundamental": 8, "governance": 3, "technical": 54, "total": 65, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A102915"},
      "au_treaties": recordedDeposits("eg"),
      ...genericDesc,
      "origDest": {"fr": "À mi-2024, UN DESA estime à 1 498 313 le stock de migrants d’origine égyptienne en Arabie saoudite. Il s’agit d’un stock de résidents, pas d’un effectif de travailleurs.", "en": "At mid-2024, UN DESA estimates 1,498,313 migrants of Egyptian origin residing in Saudi Arabia. This is a resident stock, not a count of workers."},
      "origDestSources": [{"label": "UN DESA 2024 · Table 1", "url": "https://www.un.org/development/desa/pd/content/international-migrant-stock"}],
      "impact": {"fr": "Les transferts personnels reçus sont passés de 19,5 milliards USD en 2023 à 41,5 milliards USD en 2025, selon la série WDI (dollars courants).", "en": "Personal remittances received rose from USD 19.5 billion in 2023 to USD 41.5 billion in 2025, according to WDI (current dollars)."},
      "impactSources": [{"label": "World Bank · WDI · BX.TRF.PWKR.CD.DT", "url": "https://data.worldbank.org/indicator/BX.TRF.PWKR.CD.DT"}]
    },
    { 
      "id": "434", "name": { "fr": "Libye", "en": "Libya" }, "flag": "🇱🇾", "iso2": "ly", "aid": 2.1, "stock": "897751", "female": "28.2", 
      "history": [ { "year": 1990, "value": "457075" }, { "year": 2024, "value": "897751" } ], "labour_participation": "61.2", "labour_participation_year": 2022, "evolution": "12.2", 
      "idp_conflict": 85000, "idp_disaster": 21000, "refugees_hosted": 551700, "avoi_2024": 4, 
      "normlex": {"fundamental": 8, "governance": 2, "technical": 19, "total": 29, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103130"},
      "au_treaties": recordedDeposits("ly"),
      ...genericDesc 
    },
    { 
      "id": "504", "name": { "fr": "Maroc", "en": "Morocco" }, "flag": "🇲🇦", "iso2": "ma", "aid": 1.2, "stock": "111069", "female": "48.5", 
      "history": [ { "year": 1990, "value": "54895" }, { "year": 2024, "value": "111069" } ], "labour_participation": "46.3", "labour_participation_year": 2022, "evolution": "0.3", 
      "idp_conflict": null, "idp_disaster": null, "refugees_hosted": 0, "avoi_2024": 15, 
      "normlex": {"fundamental": 8, "governance": 4, "technical": 53, "total": 65, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A102993"},
      "au_treaties": recordedDeposits("ma"),
      ...genericDesc,
      "origDest": {"fr": "En 2024, UN DESA estime à 3 627 829 le stock mondial de migrants d’origine marocaine, dont 1 066 129 en France, 1 088 408 en Espagne et 472 734 en Italie (72,4 % ensemble). Ce périmètre ne correspond pas à celui des inscriptions consulaires.", "en": "In 2024, UN DESA estimates the global stock of migrants of Moroccan origin at 3,627,829, including 1,066,129 in France, 1,088,408 in Spain and 472,734 in Italy (72.4% combined). This scope differs from consular registrations."},
      "origDestSources": [{"label": "UN DESA 2024 · Table 1", "url": "https://www.un.org/development/desa/pd/content/international-migrant-stock"}]
    },
    {
      "id": "788", "name": { "fr": "Tunisie", "en": "Tunisia" }, "flag": "🇹🇳", "iso2": "tn", "aid": 1.8, "stock": "63201", "female": "47.7", 
      "history": [ { "year": 1990, "value": "37984" }, { "year": 2024, "value": "63201" } ], "labour_participation": "52.4", "labour_participation_year": 2022, "evolution": "0.5", 
      "idp_conflict": null, "idp_disaster": null, "refugees_hosted": 0, "avoi_2024": 40, 
      "normlex": {"fundamental": 9, "governance": 3, "technical": 53, "total": 65, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A102986"},
      "au_treaties": recordedDeposits("tn"),
      ...genericDesc 
    },
    { 
      "id": "478", "name": { "fr": "Mauritanie", "en": "Mauritania" }, "flag": "🇲🇷", "iso2": "mr", "aid": 5.5, "stock": "195937", "female": "43.4", 
      "history": [ { "year": 1990, "value": "111650" }, { "year": 2024, "value": "195937" } ], "labour_participation": "68.3", "labour_participation_year": 2022, "evolution": "3.8", 
      "idp_conflict": null, "idp_disaster": null, "refugees_hosted": 0, "avoi_2024": 83, 
      "normlex": {"fundamental": 9, "governance": 3, "technical": 34, "total": 46, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103075"},
      "au_treaties": recordedDeposits("mr"),
      ...genericDesc 
    }
  ],
  "af_west": [
    { 
      "id": "204", "name": { "fr": "Bénin", "en": "Benin" }, "flag": "🇧🇯", "iso2": "bj", "aid": 4.1, "stock": "418202", "female": "52.9", 
      "history": [ { "year": 1990, "value": "76751" }, { "year": 2024, "value": "418202" } ], "labour_participation": "64.4", "labour_participation_year": 2022, "evolution": "2.9", 
      "idp_conflict": 26000, "idp_disaster": 1100, "refugees_hosted": 0, "avoi_2024": 100, 
      "normlex": {"fundamental": 8, "governance": 2, "technical": 22, "total": 32, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103028"},
      "au_treaties": recordedDeposits("bj"),
      ...genericDesc 
    },
    { 
      "id": "854", "name": { "fr": "Burkina Faso", "en": "Burkina Faso" }, "flag": "🇧🇫", "iso2": "bf", "aid": 6.2, "stock": "739820", "female": "52.4", 
      "history": [ { "year": 1990, "value": "349652" }, { "year": 2024, "value": "739820" } ], "labour_participation": "64.1", "labour_participation_year": 2022, "evolution": "3.1", 
      "idp_conflict": 2063000, "idp_disaster": 210, "refugees_hosted": 0, "avoi_2024": 32, 
      "normlex": {"fundamental": 9, "governance": 4, "technical": 31, "total": 44, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103033"},
      "au_treaties": recordedDeposits("bf"),
      ...genericDesc 
    },
    { 
      "id": "132", "name": { "fr": "Cabo Verde", "en": "Cabo Verde" }, "flag": "🇨🇻", "iso2": "cv", "aid": 8.1, "stock": "16515", "female": "49.4", 
      "history": [ { "year": 1990, "value": "8931" }, { "year": 2024, "value": "16515" } ], "labour_participation": "72.2", "labour_participation_year": 2022, "evolution": "3.1", 
      "idp_conflict": null, "idp_disaster": null, "refugees_hosted": 0, "avoi_2024": 86, 
      "normlex": {"fundamental": 9, "governance": 2, "technical": 5, "total": 16, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103096"},
      "au_treaties": recordedDeposits("cv"),
      ...genericDesc 
    },
    { 
      "id": "384", "name": { "fr": "Côte d’Ivoire", "en": "Côte d’Ivoire" }, "flag": "🇨🇮", "iso2": "ci", "aid": 1.5, "stock": "2880839", "female": "40.0", 
      "history": [ { "year": 1990, "value": "1822374" }, { "year": 2024, "value": "2880839" } ], "labour_participation": "74.1", "labour_participation_year": 2022, "evolution": "9.0", 
      "idp_conflict": null, "idp_disaster": null, "refugees_hosted": 0, "avoi_2024": 42, 
      "normlex": {"fundamental": 11, "governance": 4, "technical": 34, "total": 49, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103023"},
      "au_treaties": recordedDeposits("ci"),
      ...genericDesc 
    },
    { 
      "id": "270", "name": { "fr": "Gambie", "en": "Gambia" }, "flag": "🇬🇲", "iso2": "gm", "aid": 10.5, "stock": "236137", "female": "47.2", 
      "history": [ { "year": 1990, "value": "118123" }, { "year": 2024, "value": "236137" } ], "labour_participation": "72.9", "labour_participation_year": 2022, "evolution": "8.6", 
      "idp_conflict": null, "idp_disaster": 250, "refugees_hosted": 0, "avoi_2024": 100, 
      "normlex": {"fundamental": 8, "governance": 0, "technical": 1, "total": 9, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103226"},
      "au_treaties": recordedDeposits("gm"),
      ...genericDesc 
    },
    { 
      "id": "288", "name": { "fr": "Ghana", "en": "Ghana" }, "flag": "🇬🇭", "iso2": "gh", "aid": 2.5, "stock": "532286", "female": "46.6", 
      "history": [ { "year": 1990, "value": "164851" }, { "year": 2024, "value": "532286" } ], "labour_participation": "64.4", "labour_participation_year": 2022, "evolution": "1.5", 
      "idp_conflict": 3900, "idp_disaster": null, "refugees_hosted": 0, "avoi_2024": 87, 
      "normlex": {"fundamental": 8, "governance": 2, "technical": 42, "total": 52, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103231"},
      "au_treaties": recordedDeposits("gh"),
      ...genericDesc 
    },
    { 
      "id": "324", "name": { "fr": "Guinée", "en": "Guinea" }, "flag": "🇬🇳", "iso2": "gn", "aid": 4.8, "stock": "117416", "female": "41.2", 
      "history": [ { "year": 1990, "value": "403621" }, { "year": 2024, "value": "117416" } ], "labour_participation": "44.0", "labour_participation_year": 2022, "evolution": "0.8", 
      "idp_conflict": null, "idp_disaster": 130, "refugees_hosted": 0, "avoi_2024": 38, 
      "normlex": {"fundamental": 9, "governance": 3, "technical": 50, "total": 62, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103018"},
      "au_treaties": recordedDeposits("gn"),
      ...genericDesc 
    },
    { 
      "id": "624", "name": { "fr": "Guinée-Bissau", "en": "Guinea-Bissau" }, "flag": "🇬🇼", "iso2": "gw", "aid": 9.1, "stock": "15064", "female": "50.6", 
      "history": [ { "year": 1990, "value": "15368" }, { "year": 2024, "value": "15064" } ], "labour_participation": "61.3", "labour_participation_year": 2022, "evolution": "0.7", 
      "idp_conflict": null, "idp_disaster": 700, "refugees_hosted": 0, "avoi_2024": 85, 
      "normlex": {"fundamental": 8, "governance": 1, "technical": 25, "total": 34, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103065"},
      "au_treaties": recordedDeposits("gw"),
      ...genericDesc 
    },
    { 
      "id": "430", "name": { "fr": "Libéria", "en": "Liberia" }, "flag": "🇱🇷", "iso2": "lr", "aid": 15.5, "stock": "72423", "female": "42.4", 
      "history": [ { "year": 1990, "value": "94964" }, { "year": 2024, "value": "72423" } ], "labour_participation": "60.3", "labour_participation_year": 2022, "evolution": "1.3", 
      "idp_conflict": null, "idp_disaster": null, "refugees_hosted": 0, "avoi_2024": 26, 
      "normlex": {"fundamental": 8, "governance": 2, "technical": 17, "total": 27, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A102742"},
      "au_treaties": recordedDeposits("lr"),
      ...genericDesc 
    },
    { 
      "id": "466", "name": { "fr": "Mali", "en": "Mali" }, "flag": "🇲🇱", "iso2": "ml", "aid": 7.2, "stock": "545323", "female": "49.3", 
      "history": [ { "year": 1990, "value": "160736" }, { "year": 2024, "value": "545323" } ], "labour_participation": "76.0", "labour_participation_year": 2022, "evolution": "2.2", 
      "idp_conflict": 409000, "idp_disaster": 5900, "refugees_hosted": 0, "avoi_2024": 39, 
      "normlex": {"fundamental": 10, "governance": 3, "technical": 23, "total": 36, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=1000%3A11200%3A0%3A%3ANO%3A11200%3AP11200_COUNTRY_ID%3A103081"},
      "au_treaties": recordedDeposits("ml"),
      ...genericDesc 
    },
    { 
      "id": "562", "name": { "fr": "Niger", "en": "Niger" }, "flag": "🇳🇪", "iso2": "ne", "aid": 9.8, "stock": "449236", "female": "53.5", 
      "history": [ { "year": 1990, "value": "115464" }, { "year": 2024, "value": "449236" } ], "labour_participation": "50.1", "labour_participation_year": 2022, "evolution": "1.7", 
      "idp_conflict": 392000, "idp_disaster": 25000, "refugees_hosted": 0, "avoi_2024": 34, 
      "normlex": {"fundamental": 11, "governance": 3, "technical": 29, "total": 43, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103254"},
      "au_treaties": recordedDeposits("ne"),
      ...genericDesc 
    },
    { 
      "id": "566", "name": { "fr": "Nigéria", "en": "Nigeria" }, "flag": "🇳🇬", "iso2": "ng", "aid": 0.8, "stock": "1403281", "female": "45.5", 
      "history": [ { "year": 1990, "value": "456621" }, { "year": 2024, "value": "1403281" } ], "labour_participation": "84.7", "labour_participation_year": 2022, "evolution": "0.6", 
      "idp_conflict": 3496000, "idp_disaster": 170000, "refugees_hosted": 0, "avoi_2024": 86, 
      "normlex": {"fundamental": 10, "governance": 2, "technical": 32, "total": 44, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103259"},
      "au_treaties": recordedDeposits("ng"),
      ...genericDesc,
      "origDest": {"fr": "En 2024, UN DESA estime à 188 266 le nombre de migrants d’origine nigériane au Cameroun et à 199 722 au Niger, soit 387 988 ensemble, contre 324 007 au Royaume-Uni. Ce regroupement de deux destinations ne constitue pas un classement individuel.", "en": "In 2024, UN DESA estimates 188,266 migrants of Nigerian origin in Cameroon and 199,722 in Niger, or 387,988 combined, compared with 324,007 in the United Kingdom. Combining destinations does not establish their individual ranks."},
      "origDestSources": [{"label": "UN DESA 2024 · Table 1", "url": "https://www.un.org/development/desa/pd/content/international-migrant-stock"}],
      "impact": {"fr": "Les transferts personnels reçus s’élèvent à 22,8 milliards USD en 2025 selon WDI (dollars courants).", "en": "Personal remittances received amounted to USD 22.8 billion in 2025 according to WDI (current dollars)."},
      "impactSources": [{"label": "World Bank · WDI · BX.TRF.PWKR.CD.DT", "url": "https://data.worldbank.org/indicator/BX.TRF.PWKR.CD.DT"}]
    },
    { 
      "id": "686", "name": { "fr": "Sénégal", "en": "Senegal" }, "flag": "🇸🇳", "iso2": "sn", "aid": 4.2, "stock": "281867", "female": "47.0", 
      "history": [ { "year": 1990, "value": "270410" }, { "year": 2024, "value": "281867" } ], "labour_participation": "55.7", "labour_participation_year": 2022, "evolution": "1.5", 
      "idp_conflict": null, "idp_disaster": null, "refugees_hosted": 0, "avoi_2024": 79, 
      "normlex": {"fundamental": 10, "governance": 3, "technical": 31, "total": 44, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103013"},
      "au_treaties": recordedDeposits("sn"),
      ...genericDesc 
    },
    { 
      "id": "694", "name": { "fr": "Sierra Leone", "en": "Sierra Leone" }, "flag": "🇸🇱", "iso2": "sl", "aid": 8.5, "stock": "49997", "female": "43.4", 
      "history": [ { "year": 1990, "value": "222148" }, { "year": 2024, "value": "49997" } ], "labour_participation": "68.7", "labour_participation_year": 2022, "evolution": "0.6", 
      "idp_conflict": null, "idp_disaster": 4500, "refugees_hosted": 0, "avoi_2024": 81, 
      "normlex": {"fundamental": 11, "governance": 2, "technical": 33, "total": 46, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103269"},
      "au_treaties": recordedDeposits("sl"),
      ...genericDesc 
    },
    { 
      "id": "768", "name": { "fr": "Togo", "en": "Togo" }, "flag": "🇹🇬", "iso2": "tg", "aid": 4.5, "stock": "281994", "female": "49.3", 
      "history": [ { "year": 1990, "value": "84844" }, { "year": 2024, "value": "281994" } ], "labour_participation": "59.0", "labour_participation_year": 2022, "evolution": "3.0", 
      "idp_conflict": null, "idp_disaster": null, "refugees_hosted": 0, "avoi_2024": 28, 
      "normlex": {"fundamental": 9, "governance": 4, "technical": 15, "total": 28, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103050"},
      "au_treaties": recordedDeposits("tg"),
      ...genericDesc 
    }
  ],
  "af_central": [
    { 
      "id": "120", "name": { "fr": "Cameroun", "en": "Cameroon" }, "flag": "🇨🇲", "iso2": "cm", "aid": 2.1, "stock": "642948", "female": "50.6", 
      "history": [ { "year": 1990, "value": "265967" }, { "year": 2024, "value": "642948" } ], "labour_participation": "84.2", "labour_participation_year": 2022, "evolution": "2.2", 
      "idp_conflict": 954000, "idp_disaster": 50000, "refugees_hosted": 0, "avoi_2024": 11, 
      "normlex": {"fundamental": 9, "governance": 3, "technical": 39, "total": 51, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103038"},
      "au_treaties": recordedDeposits("cm"),
      ...genericDesc 
    },
    { 
      "id": "140", "name": { "fr": "Centrafrique", "en": "Central African Republic" }, "flag": "🇨🇫", "iso2": "cf", "aid": 12.5, "stock": "94556", "female": "47.6", 
      "history": [ { "year": 1990, "value": "67234" }, { "year": 2024, "value": "94556" } ], "labour_participation": "77.2", "labour_participation_year": 2022, "evolution": "1.8", 
      "idp_conflict": 427000, "idp_disaster": null, "refugees_hosted": 0, "avoi_2024": 25, 
      "normlex": {"fundamental": 9, "governance": 3, "technical": 35, "total": 47, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103381"},
      "au_treaties": recordedDeposits("cf"),
      ...genericDesc 
    },
    { 
      "id": "148", "name": { "fr": "Tchad", "en": "Chad" }, "flag": "🇹🇩", "iso2": "td", "aid": 5.5, "stock": "1269673", "female": "55.6", 
      "history": [ { "year": 1990, "value": "74342" }, { "year": 2024, "value": "1269673" } ], "labour_participation": "60.5", "labour_participation_year": 2022, "evolution": "6.3", 
      "idp_conflict": 593000, "idp_disaster": 48000, "refugees_hosted": 1500000, "avoi_2024": 28, 
      "normlex": {"fundamental": 8, "governance": 3, "technical": 17, "total": 28, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103386"},
      "au_treaties": recordedDeposits("td"),
      ...genericDesc 
    },
    { 
      "id": "178", "name": { "fr": "Congo", "en": "Congo" }, "flag": "🇨🇬", "iso2": "cg", "aid": 2.5, "stock": "385589", "female": "45.5", 
      "history": [ { "year": 1990, "value": "129391" }, { "year": 2024, "value": "385589" } ], "labour_participation": "60.6", "labour_participation_year": 2022, "evolution": "6.1", 
      "idp_conflict": null, "idp_disaster": 8, "refugees_hosted": 0, "avoi_2024": 22, 
      "normlex": {"fundamental": 9, "governance": 3, "technical": 23, "total": 35, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103376"},
      "au_treaties": recordedDeposits("cg"),
      ...genericDesc 
    },
    { 
      "id": "180", "name": { "fr": "R.D. Congo", "en": "DR Congo" }, "flag": "🇨🇩", "iso2": "cd", "aid": 6.5, "stock": "1085090", "female": "51.8", 
      "history": [ { "year": 1990, "value": "754194" }, { "year": 2024, "value": "1085090" } ], "labour_participation": "62.3", "labour_participation_year": 2022, "evolution": "1.0", 
      "idp_conflict": 4276000, "idp_disaster": 630000, "refugees_hosted": 0, "avoi_2024": 12, 
      "normlex": {"fundamental": 8, "governance": 2, "technical": 27, "total": 37, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A102981"},
      "au_treaties": recordedDeposits("cd"),
      ...genericDesc,
      "origDest": {"fr": "Début 2026, le HCR rapporte plus de 661 000 réfugiés et demandeurs d’asile originaires de RDC en Ouganda, son principal pays d’accueil. Les deux statuts sont ici comptabilisés ensemble.", "en": "In early 2026, UNHCR reports over 661,000 refugees and asylum-seekers from DRC in Uganda, their leading host country. Both statuses are counted together here."},
      "origDestSources": [{"label": "UNHCR · Uganda, DRC situation", "url": "https://data.unhcr.org/en/country/uga"}]
    },
    {
      "id": "226", "name": { "fr": "Guinée Équatoriale", "en": "Equatorial Guinea" }, "flag": "🇬🇶", "iso2": "gq", "aid": 0.5, "stock": "248930", "female": "22.9", 
      "history": [ { "year": 1990, "value": "2740" }, { "year": 2024, "value": "248930" } ], "labour_participation": "78.0", "labour_participation_year": 2022, "evolution": "13.2", 
      "idp_conflict": null, "idp_disaster": null, "refugees_hosted": 0, "avoi_2024": 4, 
      "normlex": {"fundamental": 8, "governance": 0, "technical": 6, "total": 14, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=1000%3A11200%3A0%3A%3ANO%3A11200%3AP11200_COUNTRY_ID%3A103117"},
      "au_treaties": recordedDeposits("gq"),
      ...genericDesc 
    },
    { 
      "id": "266", "name": { "fr": "Gabon", "en": "Gabon" }, "flag": "🇬🇦", "iso2": "ga", "aid": 0.8, "stock": "449746", "female": "35.7", 
      "history": [ { "year": 1990, "value": "128188" }, { "year": 2024, "value": "449746" } ], "labour_participation": "64.7", "labour_participation_year": 2022, "evolution": "17.7", 
      "idp_conflict": null, "idp_disaster": 1500, "refugees_hosted": 0, "avoi_2024": 17, 
      "normlex": {"fundamental": 9, "governance": 3, "technical": 30, "total": 42, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103391"},
      "au_treaties": recordedDeposits("ga"),
      ...genericDesc 
    },
    { 
      "id": "678", "name": { "fr": "Sao Tomé-et-Principe", "en": "Sao Tome and Principe" }, "flag": "🇸🇹", "iso2": "st", "aid": 10.5, "stock": "1955", "female": "50.1", 
      "history": [ { "year": 1990, "value": "5582" }, { "year": 2024, "value": "1955" } ], "labour_participation": "51.3", "labour_participation_year": 2022, "evolution": "0.8", 
      "idp_conflict": null, "idp_disaster": null, "refugees_hosted": 0, "avoi_2024": 15, 
      "normlex": {"fundamental": 10, "governance": 2, "technical": 13, "total": 25, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103341"},
      "au_treaties": recordedDeposits("st"),
      ...genericDesc 
    },
    { 
      "id": "108", "name": { "fr": "Burundi", "en": "Burundi" }, "flag": "🇧🇮", "iso2": "bi", "aid": 15.5, "stock": "387101", "female": "50.7", 
      "history": [ { "year": 1990, "value": "333110" }, { "year": 2024, "value": "387101" } ], "labour_participation": "69.7", "labour_participation_year": 2022, "evolution": "2.8", 
      "idp_conflict": 6800, "idp_disaster": 82000, "refugees_hosted": 0, "avoi_2024": 82, 
      "normlex": {"fundamental": 8, "governance": 2, "technical": 21, "total": 31, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103466"},
      "au_treaties": recordedDeposits("bi"),
      ...genericDesc 
    },
  ],
  "af_east": [
    { 
      "id": "646", "name": { "fr": "Rwanda", "en": "Rwanda" }, "flag": "🇷🇼", "iso2": "rw", "aid": 12.5, "stock": "513316", "female": "49.4", 
      "history": [ { "year": 1990, "value": "160024" }, { "year": 2024, "value": "513316" } ], "labour_participation": "63.2", "labour_participation_year": 2022, "evolution": "3.6", 
      "idp_conflict": null, "idp_disaster": 81, "refugees_hosted": 0, "avoi_2024": 100, 
      "normlex": {"fundamental": 10, "governance": 3, "technical": 22, "total": 35, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_INSTRUMENT_SORT%2CP11200_COUNTRY_ID%3A2%2C103460"},
      "au_treaties": recordedDeposits("rw"),
      ...genericDesc 
    },
    { 
      "id": "174", "name": { "fr": "Comores", "en": "Comoros" }, "flag": "🇰🇲", "iso2": "km", "aid": 10.2, "stock": "12449", "female": "51.6", 
      "history": [ { "year": 1990, "value": "14079" }, { "year": 2024, "value": "12449" } ], "labour_participation": "36.7", "labour_participation_year": 2022, "evolution": "1.4", 
      "idp_conflict": null, "idp_disaster": null, "refugees_hosted": 0, "avoi_2024": 80, 
      "normlex": {"fundamental": 9, "governance": 3, "technical": 26, "total": 38, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103360"},
      "au_treaties": recordedDeposits("km"),
      ...genericDesc 
    },
    { 
      "id": "262", "name": { "fr": "Djibouti", "en": "Djibouti" }, "flag": "🇩🇯", "iso2": "dj", "aid": 8.5, "stock": "125996", "female": "47.5", 
      "history": [ { "year": 1990, "value": "122221" }, { "year": 2024, "value": "125996" } ], "labour_participation": "44.1", "labour_participation_year": 2022, "evolution": "10.8", 
      "idp_conflict": null, "idp_disaster": null, "refugees_hosted": 0, "avoi_2024": 80, 
      "normlex": {"fundamental": 9, "governance": 3, "technical": 58, "total": 70, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103044"},
      "au_treaties": recordedDeposits("dj"),
      ...genericDesc 
    },
    { 
      "id": "232", "name": { "fr": "Érythrée", "en": "Eritrea" }, "flag": "🇪🇷", "iso2": "er", "aid": 5.5, "stock": "12512", "female": "43.9", 
      "history": [ { "year": 1990, "value": "11848" }, { "year": 2024, "value": "12512" } ], "labour_participation": "80.6", "labour_participation_year": 2022, "evolution": "0.4", 
      "idp_conflict": null, "idp_disaster": null, "refugees_hosted": 0, "avoi_2024": 7, 
      "normlex": {"fundamental": 8, "governance": 0, "technical": 0, "total": 8, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103282"},
      "au_treaties": recordedDeposits("er"),
      ...genericDesc 
    },
    { 
      "id": "231", "name": { "fr": "Éthiopie", "en": "Ethiopia" }, "flag": "🇪🇹", "iso2": "et", "aid": 3.5, "stock": "1168455", "female": "49.7", 
      "history": [ { "year": 1990, "value": "875325" }, { "year": 2024, "value": "1168455" } ], "labour_participation": "65.1", "labour_participation_year": 2022, "evolution": "0.9", 
      "idp_conflict": 2378000, "idp_disaster": 757000, "refugees_hosted": 521400, "avoi_2024": 73, 
      "normlex": {"fundamental": 9, "governance": 1, "technical": 13, "total": 23, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A102950"},
      "au_treaties": recordedDeposits("et"),
      ...genericDesc 
    },
    { 
      "id": "404", "name": { "fr": "Kenya", "en": "Kenya" }, "flag": "🇰🇪", "iso2": "ke", "aid": 2.8, "stock": "992536", "female": "49.5", 
      "history": [ { "year": 1990, "value": "298089" }, { "year": 2024, "value": "992536" } ], "labour_participation": "64.3", "labour_participation_year": 2022, "evolution": "1.8", 
      "idp_conflict": 10000, "idp_disaster": 3800, "refugees_hosted": 0, "avoi_2024": 11, 
      "normlex": {"fundamental": 7, "governance": 3, "technical": 42, "total": 52, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103315"},
      "au_treaties": recordedDeposits("ke"),
      ...genericDesc 
    },
    { 
      "id": "450", "name": { "fr": "Madagascar", "en": "Madagascar" }, "flag": "🇲🇬", "iso2": "mg", "aid": 4.5, "stock": "38625", "female": "43.0", 
      "history": [ { "year": 1990, "value": "23917" }, { "year": 2024, "value": "38625" } ], "labour_participation": "71.2", "labour_participation_year": 2022, "evolution": "0.1", 
      "idp_conflict": null, "idp_disaster": 70000, "refugees_hosted": 0, "avoi_2024": 79, 
      "normlex": {"fundamental": 11, "governance": 4, "technical": 38, "total": 53, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A102955"},
      "au_treaties": recordedDeposits("mg"),
      ...genericDesc 
    },
    { 
      "id": "480", "name": { "fr": "Maurice", "en": "Mauritius" }, "flag": "🇲🇺", "iso2": "mu", "aid": 0.5, "stock": "29142", "female": "44.6", 
      "history": [ { "year": 1990, "value": "3613" }, { "year": 2024, "value": "29142" } ], "labour_participation": "73.4", "labour_participation_year": 2022, "evolution": "2.3", 
      "idp_conflict": null, "idp_disaster": null, "refugees_hosted": 0, "avoi_2024": 83, 
      "normlex": {"fundamental": 10, "governance": 2, "technical": 40, "total": 52, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103106"},
      "au_treaties": recordedDeposits("mu"),
      ...genericDesc 
    },
    { 
      "id": "690", "name": { "fr": "Seychelles", "en": "Seychelles" }, "flag": "🇸🇨", "iso2": "sc", "aid": 1.5, "stock": "13261", "female": "30.0", 
      "history": [ { "year": 1990, "value": "3721" }, { "year": 2024, "value": "13261" } ], "labour_participation": null, "labour_participation_year": null, "evolution": "10.2", 
      "idp_conflict": null, "idp_disaster": null, "refugees_hosted": 0, "avoi_2024": 100,
      "normlex": {"fundamental": 9, "governance": 2, "technical": 27, "total": 38, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103090"},
      "au_treaties": recordedDeposits("sc"),
      ...genericDesc 
    },
    { 
      "id": "706", "name": { "fr": "Somalie", "en": "Somalia" }, "flag": "🇸🇴", "iso2": "so", "aid": 15.5, "stock": "77972", "female": "44.9", 
      "history": [ { "year": 1990, "value": "478294" }, { "year": 2024, "value": "77972" } ], "labour_participation": "41.2", "labour_participation_year": 2022, "evolution": "0.4", 
      "idp_conflict": 3347000, "idp_disaster": null, "refugees_hosted": 0, "avoi_2024": 79, 
      "normlex": {"fundamental": 8, "governance": 1, "technical": 17, "total": 26, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103244"},
      "au_treaties": recordedDeposits("so"),
      ...genericDesc,
      "origDest": {"fr": "Fin 2025, le Kenya comptait 319 471 réfugiés somaliens ; avec les demandeurs d’asile, le total enregistré était de 459 131, dont 393 605 à Dadaab (HCR/Gouvernement du Kenya, tableau de juin 2026, séries historiques).", "en": "At end-2025, Kenya had 319,471 Somali refugees; including asylum-seekers, the registered total was 459,131, of whom 393,605 were in Dadaab (UNHCR/Government of Kenya, June 2026 historical tables)."},
      "origDestSources": [{"label": "UNHCR / Government of Kenya · Statistics Package, June 2026, pp. 3–4", "url": "https://www.unhcr.org/docs/ke/docs/ke/2026-09/Kenya%20Statistics%20Package%20-%2030%20June%202026.pdf#page=4"}]
    },
    {
      "id": "728", "name": { "fr": "Soudan du Sud", "en": "South Sudan" }, "flag": "🇸🇸", "iso2": "ss", "aid": 20.5, "stock": "914001", "female": "49.7", 
      "history": [ { "year": 1990, "value": "652365" }, { "year": 2024, "value": "914001" } ], "labour_participation": "76.8", "labour_participation_year": 2022, "evolution": "7.7", 
      "idp_conflict": 945000, "idp_disaster": 630000, "refugees_hosted": 571100, "avoi_2024": 9, 
      "normlex": {"fundamental": 7, "governance": 0, "technical": 0, "total": 7, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A2697100"},
      "au_treaties": recordedDeposits("ss"),
      ...genericDesc 
    },
    { 
      "id": "729", "name": { "fr": "Soudan", "en": "Sudan" }, "flag": "🇸🇩", "iso2": "sd", "aid": 5.5, "stock": "2397113", "female": "50.3", 
      "history": [ { "year": 1990, "value": "1402896" }, { "year": 2024, "value": "2397113" } ], "labour_participation": "28.9", "labour_participation_year": 2022, "evolution": "4.8", 
      "idp_conflict": 9117000, "idp_disaster": null, "refugees_hosted": 635000, "avoi_2024": 3, 
      "normlex": {"fundamental": 9, "governance": 3, "technical": 7, "total": 19, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103176"},
      "au_treaties": recordedDeposits("sd"),
      ...genericDesc 
    },
    { 
      "id": "834", "name": { "fr": "Tanzanie", "en": "Tanzania" }, "flag": "🇹🇿", "iso2": "tz", "aid": 3.5, "stock": "462371", "female": "50.0", 
      "history": [ { "year": 1990, "value": "574025" }, { "year": 2024, "value": "462371" } ], "labour_participation": "78.6", "labour_participation_year": 2022, "evolution": "0.7", 
      "idp_conflict": null, "idp_disaster": 6300, "refugees_hosted": 0, "avoi_2024": 71, 
      "normlex": {"fundamental": 8, "governance": 1, "technical": 28, "total": 37, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103476"},
      "au_treaties": recordedDeposits("tz"),
      ...genericDesc 
    },
    { 
      "id": "800", "name": { "fr": "Ouganda", "en": "Uganda" }, "flag": "🇺🇬", "iso2": "ug", "aid": 6.5, "stock": "2057759", "female": "55.0", 
      "history": [ { "year": 1990, "value": "560570" }, { "year": 2024, "value": "2057759" } ], "labour_participation": "68.9", "labour_participation_year": 2022, "evolution": "4.1", 
      "idp_conflict": 2000, "idp_disaster": 20000, "refugees_hosted": 1900000, "avoi_2024": 40, 
      "normlex": {"fundamental": 8, "governance": 3, "technical": 21, "total": 32, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103324"},
      "au_treaties": recordedDeposits("ug"),
      ...genericDesc 
    }
  ],
  "af_south": [
    { 
      "id": "24", "name": { "fr": "Angola", "en": "Angola" }, "flag": "🇦🇴", "iso2": "ao", "aid": 0.5, "stock": "676507", "female": "49.5", 
      "history": [ { "year": 1990, "value": "33517" }, { "year": 2024, "value": "676507" } ], "labour_participation": "80.3", "labour_participation_year": 2022, "evolution": "1.8", 
      "idp_conflict": null, "idp_disaster": 27000, "refugees_hosted": 0, "avoi_2024": 36, 
      "normlex": {"fundamental": 10, "governance": 3, "technical": 30, "total": 43, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A102999"},
      "au_treaties": recordedDeposits("ao"),
      ...genericDesc 
    },
    { 
      "id": "454", "name": { "fr": "Malawi", "en": "Malawi" }, "flag": "🇲🇼", "iso2": "mw", "aid": 9.5, "stock": "186719", "female": "51.1", 
      "history": [ { "year": 1990, "value": "1127724" }, { "year": 2024, "value": "186719" } ], "labour_participation": "70.2", "labour_participation_year": 2022, "evolution": "0.9", 
      "idp_conflict": null, "idp_disaster": 24000, "refugees_hosted": 0, "avoi_2024": 47, 
      "normlex": {"fundamental": 11, "governance": 3, "technical": 19, "total": 33, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103101"},
      "au_treaties": recordedDeposits("mw"),
      ...genericDesc 
    },
    { 
      "id": "508", "name": { "fr": "Mozambique", "en": "Mozambique" }, "flag": "🇲🇿", "iso2": "mz", "aid": 10.5, "stock": "353143", "female": "51.2", 
      "history": [ { "year": 1990, "value": "122332" }, { "year": 2024, "value": "353143" } ], "labour_participation": "82.7", "labour_participation_year": 2022, "evolution": "1.0", 
      "idp_conflict": 465000, "idp_disaster": 144000, "refugees_hosted": 0, "avoi_2024": 82, 
      "normlex": {"fundamental": 11, "governance": 3, "technical": 12, "total": 26, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A102964"},
      "au_treaties": recordedDeposits("mz"),
      ...genericDesc 
    },
    { 
      "id": "894", "name": { "fr": "Zambie", "en": "Zambia" }, "flag": "🇿🇲", "iso2": "zm", "aid": 4.5, "stock": "249205", "female": "48.1", 
      "history": [ { "year": 1990, "value": "279463" }, { "year": 2024, "value": "249205" } ], "labour_participation": "66.6", "labour_participation_year": 2022, "evolution": "1.2", 
      "idp_conflict": null, "idp_disaster": 2300, "refugees_hosted": 0, "avoi_2024": 43, 
      "normlex": {"fundamental": 10, "governance": 4, "technical": 35, "total": 49, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103264"},
      "au_treaties": recordedDeposits("zm"),
      ...genericDesc 
    },
    { 
      "id": "716", "name": { "fr": "Zimbabwe", "en": "Zimbabwe" }, "flag": "🇿🇼", "iso2": "zw", "aid": 5.5, "stock": "429108", "female": "43.2", 
      "history": [ { "year": 1990, "value": "634621" }, { "year": 2024, "value": "429108" } ], "labour_participation": "69.7", "labour_participation_year": 2022, "evolution": "2.6", 
      "idp_conflict": null, "idp_disaster": 2200, "refugees_hosted": 0, "avoi_2024": 47, 
      "normlex": {"fundamental": 10, "governance": 3, "technical": 14, "total": 27, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103183"},
      "au_treaties": recordedDeposits("zw"),
      ...genericDesc,
      "origDest": {"fr": "Le RGPH 2022 de ZIMSTAT rapporte 773 246 émigrés en Afrique du Sud sur 908 914 recensés, soit 85,1 %. En juillet 2024, l’OIM a observé 32 309 mouvements sur le corridor Afrique du Sud–Zimbabwe, soit 92 % des mouvements suivis par ce dispositif, et non l’ensemble des passages frontaliers officiels.", "en": "ZIMSTAT’s 2022 census reports 773,246 emigrants in South Africa out of 908,914 recorded, or 85.1%. In July 2024, IOM observed 32,309 movements on the South Africa–Zimbabwe corridor, 92% of movements monitored by that system, not all official border crossings."},
      "origDestSources": [{"label": "ZIMSTAT · RGPH 2022, Table 3.4", "url": "https://www.zimstat.co.zw/wp-content/uploads/Demography/Census/2022_PHC_Report_27012023_Final.pdf#page=53"}, {"label": "IOM DTM · July 2024", "url": "https://dtm.iom.int/reports/zimbabwe-flow-monitoring-report-july-2024"}]
    },
    {
      "id": "72", "name": { "fr": "Botswana", "en": "Botswana" }, "flag": "🇧🇼", "iso2": "bw", "aid": 0.8, "stock": "116402", "female": "43.0", 
      "history": [ { "year": 1990, "value": "27510" }, { "year": 2024, "value": "116402" } ], "labour_participation": "76.6", "labour_participation_year": 2022, "evolution": "4.6", 
      "idp_conflict": null, "idp_disaster": 7, "refugees_hosted": 0, "avoi_2024": 32, 
      "normlex": {"fundamental": 8, "governance": 3, "technical": 6, "total": 17, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103303"},
      "au_treaties": recordedDeposits("bw"),
      ...genericDesc 
    },
    { 
      "id": "748", "name": { "fr": "Eswatini", "en": "Eswatini" }, "flag": "🇸🇿", "iso2": "sz", "aid": 5.5, "stock": "33268", "female": "48.5", 
      "history": [ { "year": 1990, "value": "74991" }, { "year": 2024, "value": "33268" } ], "labour_participation": "67.7", "labour_participation_year": 2022, "evolution": "2.7", 
      "idp_conflict": null, "idp_disaster": 8, "refugees_hosted": 0, "avoi_2024": 32, 
      "normlex": {"fundamental": 8, "governance": 2, "technical": 23, "total": 33, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103336"},
      "au_treaties": recordedDeposits("sz"),
      ...genericDesc 
    },
    { 
      "id": "426", "name": { "fr": "Lesotho", "en": "Lesotho" }, "flag": "🇱🇸", "iso2": "ls", "aid": 8.5, "stock": "15039", "female": "45.8", 
      "history": [ { "year": 1990, "value": "8240" }, { "year": 2024, "value": "15039" } ], "labour_participation": "63.8", "labour_participation_year": 2022, "evolution": "0.6", 
      "idp_conflict": null, "idp_disaster": null, "refugees_hosted": 0, "avoi_2024": 30, 
      "normlex": {"fundamental": 11, "governance": 2, "technical": 14, "total": 27, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A103188"},
      "au_treaties": recordedDeposits("ls"),
      ...genericDesc 
    },
    { 
      "id": "516", "name": { "fr": "Namibie", "en": "Namibia" }, "flag": "🇳🇦", "iso2": "na", "aid": 1.5, "stock": "116035", "female": "46.0", 
      "history": [ { "year": 1990, "value": "120641" }, { "year": 2024, "value": "116035" } ], "labour_participation": "70.3", "labour_participation_year": 2022, "evolution": "3.8", 
      "idp_conflict": null, "idp_disaster": 1300, "refugees_hosted": 0, "avoi_2024": 65, 
      "normlex": {"fundamental": 9, "governance": 3, "technical": 7, "total": 19, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_INSTRUMENT_SORT%2CP11200_COUNTRY_ID%3A2%2C103008"},
      "au_treaties": recordedDeposits("na"),
      ...genericDesc 
    },
    { 
      "id": "710", "name": { "fr": "Afrique du Sud", "en": "South Africa" }, "flag": "🇿🇦", "iso2": "za", "aid": 0.5, "stock": "2631100", "female": "41.9", 
      "history": [ { "year": 1990, "value": "1285707" }, { "year": 2024, "value": "2631100" } ], "labour_participation": "72.5", "labour_participation_year": 2022, "evolution": "4.1", 
      "idp_conflict": null, "idp_disaster": 28000, "refugees_hosted": 0, "avoi_2024": 38, 
      "normlex": {"fundamental": 9, "governance": 2, "technical": 17, "total": 28, "link": "https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A11200%3A0%3A%3ANO%3A%3AP11200_COUNTRY_ID%3A102888"},
      "au_treaties": recordedDeposits("za"),
      ...genericDesc 
    }
  ]
};

// ---------------------------------------------------------------------------
// LES RÉFUGIÉS ACCUEILLIS SE LISENT CHEZ LE HCR, ET NULLE PART AILLEURS
//
// Le champ `refugees_hosted` écrit à la main portait un zéro pour QUARANTE-TROIS
// des cinquante-quatre États — Kenya, R.D. Congo, Cameroun, Niger compris,
// quand le HCR leur compte respectivement 604 257, 517 404, 427 706 et 369 836
// réfugiés. Un zéro publié n'est pas une absence de donnée : c'est une
// affirmation, et celle-là était fausse. Elle colorait la carte « Qui héberge
// les réfugiés ? », classait ces États au dernier rang de la question, et
// s'imprimait telle quelle sur le dossier destiné à être cité.
//
// Les onze valeurs non nulles ne valaient pas mieux : elles ne concordaient avec
// aucun millésime du HCR — l'Égypte à 834 200 quand le HCR en compte 238 014,
// l'Éthiopie à 521 400 quand il en compte 1 008 826. Un champ sans date ni
// périmètre ne se corrige pas valeur par valeur : il se rebranche sur sa source.
//
// Il se lit donc désormais dans `unhcrData.js`, millésime 2024, définition du
// HCR : réfugiés sous mandat, par pays d'asile. Une source, une date, un
// périmètre.
//
// Et l'absence garde son sens. Le fichier du HCR le dit lui-même : « l'absence
// d'un pays signifie non rapporté, pas nécessairement zéro ». Un pays que le HCR
// ne rapporte pas reçoit donc `null` — que les vues rendent par un tiret — et
// non un zéro qui affirmerait un fait qu'aucune institution ne publie. Deux
// États sont dans ce cas, les Seychelles et Sao Tomé-et-Principe ; deux autres,
// le Cabo Verde et la Sierra Leone, portent un zéro que le HCR publie vraiment.
for (const region of Object.values(countryData)) {
  for (const pays of region) {
    Object.assign(pays,latestRemittance(pays.iso2));
    const visa = visa2026[pays.iso2];
    pays.avoi = Number((visa.score * 100).toFixed(1));
    const releve = pays.iso2 ? unhcrByCountry[pays.iso2] : null;
    const an = releve && releve['2024'];
    pays.refugees_hosted = an && typeof an.refugees === 'number' ? an.refugees : null;
    pays.refugees_hosted_annee = an ? 2024 : null;
    Object.assign(pays,pairedCountryFields(pays));
  }
}
