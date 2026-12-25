// Two aggregate results recomputed from the frozen official extracts in
// scripts/fixtures. The 54-country scope is the Hub's, not an alternate
// estimate of every territory in Africa. No country observation is replaced.
export const refugeeOrigins2025={
 year:2025,total:11147493,inScope:10120244,europe:841303,other:185946,scope:54,
 source:'https://api.unhcr.org/population/v1/population/?yearFrom=2025&yearTo=2025&coa_all=true&coo_all=true&limit=10000',
 definition:'https://www.unhcr.org/refugee-statistics/insights/explainers/forcibly-displaced-api.html',
 geography:'https://unstats.un.org/unsd/methodology/m49/overview/'
};
export const remittanceODA2023={
 year:2023,common:44,scope:54,remittances:89014171065.20,oda:54755703796.39,remittancesHigher:16,
 remittancesSource:'https://api.worldbank.org/v2/country/all/indicator/BX.TRF.PWKR.CD.DT?date=2021:2025&format=json&per_page=2000',
 odaSource:'https://api.worldbank.org/v2/country/all/indicator/DT.ODA.ODAT.CD?date=2021:2025&format=json&per_page=2000'
};
