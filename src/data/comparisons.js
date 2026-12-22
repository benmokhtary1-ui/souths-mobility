import {voices,voicesURL,diagnostic} from './africanEvidence.js';
import {visaSource} from './visa2026.js';
import {UNHCR_SOURCE} from '../unhcrData.js';
import {SOURCE_MONDE} from './mondeData.js';
import {scopeCountries} from './atlasScope.js';

const worldBank='https://data.worldbank.org/indicator/BX.TRF.PWKR.DT.GD.ZS';
export const measures={
  support:['Libre circulation · %','Free movement · %','حرية التنقل',c=>voices[c.iso2]?.support,voicesURL,'2024–25'],
  easy:['Passage jugé facile · %','Crossing seen as easy · %','سهولة العبور',c=>voices[c.iso2]?.easy,voicesURL,'2024–25'],
  lot:['Ont beaucoup envisagé d’émigrer · %','Thought a lot about emigrating · %','التفكير كثيرًا في الهجرة',c=>voices[c.iso2]?.lot,voicesURL,'2024–25'],
  share:['Migrants · % population','Migrants · % population','المهاجرون من السكان',c=>parseFloat(c.evolution),SOURCE_MONDE.url,2024],
  stock:['Migrants · personnes','Migrants · people','عدد المهاجرين',c=>c.stock==null || c.stock===''?null:Number(c.stock),SOURCE_MONDE.url,2024],
  women:['Femmes · % des migrants','Women · % of migrants','النساء من المهاجرين',c=>parseFloat(c.female),SOURCE_MONDE.url,2024],
  visa:['Visas · /100','Visas · /100','التأشيرات',c=>c.avoi,visaSource,2026],
  cash:['Transferts reçus · % PIB','Remittances · % GDP','التحويلات من الناتج المحلي',c=>c.remittances_year===2024?c.remittances:null,worldBank,2024],
  refuge:['Réfugiés accueillis · personnes','Hosted refugees · people','عدد اللاجئين المستضافين',c=>c.refugees_hosted,UNHCR_SOURCE.url,2024]
};
export const pairs=[
  ['support','easy','Le premier indicateur mesure le soutien à la libre circulation. Le second mesure la facilité perçue du passage de la frontière. Les moyennes nationales ne disent pas si les mêmes personnes ont donné les deux réponses.','The first measure concerns support for free movement. The second asks how easy it seems to cross a border. National averages cannot tell us whether the same people gave both answers.','لا تكشف النسب الوطنية ما إذا كان الأشخاص أنفسهم قد أعطوا الإجابتين.'],
  ['support','visa','Les habitants parlent de leur région. L’indice mesure les formalités imposées aux ressortissants de 53 autres pays africains. Les populations, le sens du passage et les dates diffèrent.','Residents discuss their region. The index measures entry rules for 53 other African nationalities. Direction, populations and dates differ.','يختلف اتجاه التنقل والفترة الزمنية والفئة المعنية بين الرأي وقواعد الدخول.'],
  ['stock','refuge','Les deux effectifs dépendent de la taille des pays. Une personne réfugiée peut aussi figurer dans le stock migratoire. Ne pas additionner ces colonnes.','Both counts depend on country size. Refugees may already be included in migrant stocks. Do not add the columns.','يتأثر العددان بحجم البلد وقد يشمل رصيد المهاجرين لاجئين. لا تجمع العمودين.'],
  ['share','refuge','Le passage à une part de population sur un seul axe modifie la comparaison. Les réfugiés restent en effectif brut. Il faudrait deux dénominateurs harmonisés pour comparer des taux.','Only one axis is population-adjusted. Refugees are still counted in persons. Comparing rates requires harmonised denominators.','محور واحد فقط منسوب إلى السكان. مقارنة المعدلات تستلزم توحيد المقامات.'],
  ['lot','cash','Les envois peuvent provenir de personnes établies depuis longtemps. Le ratio dépend aussi du PIB, des circuits de transfert observés et du taux de change. Seules les données de 2024 sont retenues pour les transferts.','Long-established migrants may send funds. GDP, recorded channels and exchange rates also affect this ratio. Only 2024 remittances are used.','تتأثر النسبة بالناتج المحلي وسعر الصرف وقنوات التحويل المرصودة. تقتصر التحويلات على عام 2024.'],
  ['women','share','Les deux parts ont des dénominateurs différents. La composition des résidents ne renseigne pas à elle seule sur la liberté de partir, le travail domestique ou les conditions d’emploi.','These shares have different denominators. Resident composition alone cannot establish freedom to move, domestic work or employment conditions.','تختلف المقامات ولا تسمح النسب باستنتاج ظروف العمل أو حرية التنقل.'],
  ['visa','share','Une règle observée en 2026 ne peut expliquer à elle seule un stock de 2024. Il faudrait suivre les changements de règles et les entrées ultérieures par nationalité.','A 2026 rule cannot explain a 2024 stock by itself. Follow policy changes and subsequent entries by nationality.','لا تفسر قاعدة عام 2026 رصيد عام 2024. يلزم تتبع القواعد وحالات الدخول اللاحقة حسب الجنسية.']
];

// One sample and one missing-data rule for the plot, the PDF and the CSV.
export function comparison(pair,region,lang,spot){
  const [x,y,fr,en,ar]=pairs[pair];
  const label=k=>measures[k][lang==='en'?1:lang==='ar'?2:0]+' · '+measures[k][5];
  const number=v=>Number.isFinite(v)?v:null;
  const rows=scopeCountries(region).map(c=>({
    iso:c.iso2,name:c.name[lang]||c.name.fr,x:number(measures[x][3](c)),y:number(measures[y][3](c))
  }));
  const {valid,rho,tests,range}=diagnostic(rows);
  const hit=valid.find(r=>r.iso===spot)||valid[0];
  const params=new URLSearchParams({comparaison:x+'-'+y,zone:region,...(hit?{pays:hit.iso}:{})});
  const path='/'+lang+'/'+(lang==='en'?'data':'donnees')+'?'+params+'#comparateur';
  return {x,y,fr,en,ar,label,rows,valid,hit,path,rho:valid.length>=8?rho:null,
    tests:valid.length>=9?tests:[],range:valid.length>=9?range:null};
}
