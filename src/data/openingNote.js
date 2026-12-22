// Shared by the home page and its PDF. The ratio is the Hub's calculation
// on the bilateral UN DESA matrix for the 54 countries covered here.
import {INTRA_AFRICAIN_UA as intra, SOURCE_MONDE} from './mondeData.js';
import {voices} from './africanEvidence.js';

const references = {
  stock: ['UN DESA · International Migrant Stock '+intra.annee+' · Destination and origin',SOURCE_MONDE.url],
  refugees: [
    ['OUA · Convention sur les réfugiés · 1969 · art. I, § 2','OAU · Refugee Convention · 1969 · Art. I(2)','منظمة الوحدة الأفريقية · اتفاقية اللاجئين · 1969 · المادة الأولى، الفقرة 2'],
    'https://au.int/en/treaties/oau-convention-governing-specific-aspects-refugee-problems-africa',
    'https://au.int/fr/treaties/convention-de-loua-regissant-les-aspects-propres-aux-problemes-des-refugies-en-afrique'
  ],
  kampala: [
    ['Union africaine · Convention de Kampala · 2009','African Union · Kampala Convention · 2009','الاتحاد الأفريقي · اتفاقية كمبالا · 2009'],
    'https://au.int/en/treaties/african-union-convention-protection-and-assistance-internally-displaced-persons-africa',
    'https://au.int/fr/treaties/convention-de-lunion-africaine-sur-la-protection-et-lassistance-aux-personnes-deplacees-en'
  ],
  agenda: [
    ['Union africaine · Agenda 2063 · Aspiration 2','African Union · Agenda 2063 · Aspiration 2','الاتحاد الأفريقي · أجندة 2063 · الطموح الثاني'],
    'https://au.int/en/agenda2063/aspirations','https://au.int/fr/agenda2063/aspirations'
  ],
  protocol: [
    ['Union africaine · Protocole sur la libre circulation · 2018','African Union · Free Movement Protocol · 2018','الاتحاد الأفريقي · بروتوكول حرية التنقل · 2018'],
    'https://au.int/en/treaties/protocol-treaty-establishing-african-economic-community-relating-free-movement-persons',
    'https://au.int/fr/treaties/protocole-au-traite-instituant-la-communaute-economique-africaine-relatif-la-libre'
  ],
  survey: ['Afrobarometer · African Insights 2026 · Beyond Borders · Fig. 7–8',
    'https://www.afrobarometer.org/feature/african-insights-2026-beyond-borders-citizen-perspectives-on-a-shifting-global-order/'],
  observatory: [
    ['Observatoire africain des migrations · Mandat et missions','African Migration Observatory · Mandate and objectives','المرصد الأفريقي للهجرة · المهام والأهداف'],
    'https://amo.au.int/index.php/en/about','https://amo.au.int/fr/node/4'
  ]
};

export function openingNote(language='fr') {
  const lang=['fr','en','ar'].includes(language)?language:'fr';
  const index=['fr','en','ar'].indexOf(lang);
  const refs=(...ids)=>ids.map(id=>{
    const [label,url,fr]=references[id];
    return {label:Array.isArray(label)?label[index]:label,url:lang==='fr' && fr?fr:url};
  });
  const format=new Intl.NumberFormat(lang==='ar'?'ar-u-nu-latn':lang,{maximumFractionDigits:1});
  const total=format.format(intra.partants/1e6);
  const within=format.format(intra.dansUnAutreEtatUA/1e6);
  const pct=format.format(intra.dansUnAutreEtatUA/intra.partants*100);
  const year=intra.annee;
  const n=Object.keys(voices).length;
  // Published multi-country results, not reconstructed from rounded national percentages.
  const support=56, difficult=63;
  const texts={
    fr:{
      label:'Note d’ouverture',
      title:'Les mobilités au cœur du projet africain',
      lead:'Que signifie, pour une Africaine ou un Africain, pouvoir construire sa vie à l’échelle du continent ? Notre ambition est panafricaine. Les sociétés africaines doivent pouvoir définir les questions que l’on pose sur leurs mobilités, produire les savoirs qui les éclairent et décider des politiques qui en découlent.',
      chapters:[
        {
          id:'geography',title:'Des vies entre plusieurs lieux',
          paragraphs:[
            'Les migrations internes redessinent les liens entre villes et campagnes. La transhumance et le commerce transfrontalier font vivre des régions entières. Les diasporas relient l’Afrique au reste du monde par les solidarités familiales, les investissements et la circulation des savoirs.',
            `En ${year}, sur les ${total} millions de migrants internationaux originaires des 54 pays étudiés, ${within} millions vivaient dans un autre de ces pays, soit ${pct} %. Ce calcul du Hub, fondé sur les estimations des Nations unies, situe les personnes selon leur lieu de résidence. Les migrations internes et les allers-retours sans changement de résidence échappent à ce décompte.`
          ]
        },
        {
          id:'rights',title:'Des droits pensés en Afrique',
          paragraphs:[
            'En 1969, les États africains ont élargi la définition du réfugié. La convention de l’Organisation de l’unité africaine protège notamment les personnes contraintes de chercher refuge hors de leur pays à la suite d’événements qui troublent gravement l’ordre public.',
            'En 2009, la Convention de Kampala a précisé les obligations des États parties envers les personnes déplacées à l’intérieur de leur pays. Une même crise peut ainsi séparer des familles dont les membres relèvent de protections différentes selon qu’ils ont franchi ou non une frontière.'
          ]
        },
        {
          id:'integration',title:'Comment se vit l’intégration africaine ?',
          paragraphs:[
            'Avec l’Agenda 2063, l’Union africaine fait de la libre circulation une ambition continentale. Son protocole de 2018 distingue l’entrée, la résidence et l’établissement. Pour qui souhaite exercer un métier dans un pays voisin, tout dépend aussi des accords régionaux, des lois nationales et des démarches exigées sur place.',
            `Dans les ${n} pays couverts par Afrobarometer en 2024 et 2025, ${support} % des répondants soutiennent, en moyenne, la libre circulation dans leur sous-région. À une autre question, ${difficult} % jugent difficile de franchir les frontières pour travailler ou commercer. Pour situer les obstacles, il faut aussi écouter les voyageurs et les agents aux frontières.`
          ]
        },
        {
          id:'knowledge',title:'Faire des savoirs africains un bien commun',
          paragraphs:[
            'Un recensement national situe les populations. Une enquête de terrain peut expliquer pourquoi certaines personnes partent et d’autres restent, par choix ou faute de moyens. À l’échelle du continent, l’Observatoire africain des migrations travaille avec les instituts nationaux de statistique pour rendre leurs données comparables.',
            'Initiative indépendante, African Mobility Hub réunit en accès libre données, textes juridiques et recherches. Chacun peut vérifier un chiffre, documenter un obstacle ou éclairer une décision. En rapprochant chercheurs, associations et institutions d’Afrique et de ses diasporas, nous voulons que les questions soulevées localement orientent la recherche et le débat public à l’échelle du continent.'
          ]
        }
      ]
    },
    en:{
      label:'Opening note',
      title:'Mobility at the heart of Africa’s shared future',
      lead:'What does it mean for Africans to be able to build a life across the continent? Our starting point is pan-African. African societies should be able to set the questions we ask about mobility, produce the knowledge to answer them and shape the policies that follow.',
      chapters:[
        {
          id:'geography',title:'Lives that span several places',
          paragraphs:[
            'Internal migration reshapes ties between cities and rural communities. Seasonal livestock movements and cross-border trade sustain livelihoods across entire regions. Diasporas connect Africa to the rest of the world through family support, investment and the exchange of knowledge.',
            `In ${year}, ${within} million of the ${total} million international migrants from the 54 countries studied lived in another of those countries. The Hub calculated this share (${pct}%) from United Nations estimates by origin and residence. The figures leave out moves within a country and repeated journeys that involve no change of residence.`
          ]
        },
        {
          id:'rights',title:'How Africa has shaped protection',
          paragraphs:[
            'Africa has helped broaden the scope of international protection. In 1969, the Organisation of African Unity extended the refugee definition to cover people forced to seek refuge outside their country by circumstances including events that seriously disturb public order.',
            'In 2009, the Kampala Convention set out obligations for states parties towards people displaced within their own country. A single crisis can split a family across a border. The legal protections available to its members can differ depending on who crossed it.'
          ]
        },
        {
          id:'integration',title:'What does African integration mean in daily life?',
          paragraphs:[
            'The African Union’s Agenda 2063 makes free movement a continental priority. Its 2018 protocol distinguishes entry, residence and establishment. For someone planning to work in a neighbouring country, regional agreements, national law and local administrative procedures also matter.',
            `Across the ${n} countries Afrobarometer surveyed in 2024 and 2025, an average of ${support}% of respondents supported free movement within their region. In a separate question, ${difficult}% said crossing borders to work or trade was difficult. Where do people encounter barriers? Travellers and the officials who apply the rules can help answer that question.`
          ]
        },
        {
          id:'knowledge',title:'Sharing knowledge across Africa',
          paragraphs:[
            'A national census shows where people live. Field research can help explain why some leave and others stay, by choice or for lack of means. Across the continent, the African Migration Observatory works with national statistical offices to make their data comparable.',
            'African Mobility Hub is an independent initiative. We bring together open data, legal texts and research so local authorities can inform decisions, associations can document barriers and anyone can check a figure. We want researchers, practitioners and institutions across Africa and its diasporas to work together so a question raised locally can shape research and public debate across the continent.'
          ]
        }
      ]
    },
    ar:{
      label:'كلمة افتتاحية',
      title:'التنقّل في صميم المشروع الأفريقي',
      lead:'ماذا يعني أن يكون في وسع الأفريقيات والأفريقيين بناء حياتهم على امتداد القارة؟ ننطلق من رؤية وحدوية أفريقية تؤكد حق المجتمعات الأفريقية في تحديد الأسئلة التي تطرحها حول تنقّلاتها وإنتاج المعارف التي تساعد على فهمها وصياغة السياسات المترتبة عليها.',
      chapters:[
        {
          id:'geography',title:'حياة تتوزّع بين أماكن عدّة',
          paragraphs:[
            'تعيد الهجرة الداخلية تشكيل الروابط بين المدن والأرياف. ويشكّل الترحال الموسمي للرعاة والتجارة عبر الحدود مصدر رزق في مناطق بأكملها. وتربط الجاليات الأفريقية القارة ببقية العالم عبر التضامن الأسري والاستثمار وتبادل المعارف.',
            `في عام ${year}، كان ${within} مليوناً من أصل ${total} مليون مهاجر دولي من البلدان الأفريقية الـ54 المشمولة بالدراسة يقيمون في بلد آخر منها، أي ${pct}%. حسبت المنصة هذه النسبة استناداً إلى تقديرات الأمم المتحدة بحسب بلد المنشأ والإقامة. ولا يشمل هذا الإحصاء الهجرة الداخلية ولا التنقّلات المتكرّرة التي لا يصاحبها تغيير في بلد الإقامة.`
          ]
        },
        {
          id:'rights',title:'إسهام أفريقيا في تطوير حق الحماية',
          paragraphs:[
            'أسهمت أفريقيا في توسيع نطاق الحماية الدولية. ففي عام 1969 وسّعت منظمة الوحدة الأفريقية تعريف اللاجئ ليشمل من يضطرون إلى التماس اللجوء خارج بلدهم، لأسباب منها أحداث تخلّ بالنظام العام إخلالاً جسيماً.',
            'وفي عام 2009 حدّدت اتفاقية كمبالا التزامات الدول الأطراف تجاه النازحين داخل بلدانهم. وقد تفرّق الأزمة الواحدة بين أفراد أسرة واحدة فيخضعون لأطر حماية قانونية مختلفة تبعاً لعبورهم الحدود أو بقائهم داخل البلد.'
          ]
        },
        {
          id:'integration',title:'كيف يعيش الناس التكامل الأفريقي؟',
          paragraphs:[
            'جعل الاتحاد الأفريقي حرية التنقّل هدفاً قارياً في أجندة 2063. ويميّز بروتوكول عام 2018 بين الدخول والإقامة والتأسيس. ومن يرغب في العمل في بلد مجاور تعنيه أيضاً الاتفاقيات الإقليمية والقوانين الوطنية والإجراءات الإدارية المحلية.',
            `في البلدان الـ${n} التي شملتها استطلاعات أفروباروميتر عامي 2024 و2025، أيّد في المتوسط ${support}% من المستجيبين حرية التنقّل داخل منطقتهم. وفي سؤال آخر، رأى ${difficult}% أن عبور الحدود للعمل أو التجارة صعب. أين تكمن العوائق؟ يساهم المسافرون والموظفون المكلّفون بتطبيق القواعد في الإجابة عن هذا السؤال.`
          ]
        },
        {
          id:'knowledge',title:'المعرفة الأفريقية ملك للجميع',
          paragraphs:[
            'يحدّد التعداد الوطني أماكن إقامة السكان. ويمكن للبحث الميداني أن يفسّر لماذا يغادر البعض ويبقى آخرون، باختيارهم أو لقلّة الإمكانات. وعلى مستوى القارة، يعمل المرصد الأفريقي للهجرة مع المعاهد الوطنية للإحصاء لتعزيز قابلية بياناتها للمقارنة.',
            'منصة African Mobility Hub مبادرة مستقلة تتيح للجميع البيانات والنصوص القانونية والأبحاث. تستطيع الجماعات المحلية الاستناد إليها لاتخاذ قرار، والجمعيات توثيق عقبة، وأي شخص التحقّق من رقم. ونسعى إلى جمع الباحثين والعاملين في الميدان والمؤسسات في أفريقيا وفي جالياتها، كي تساهم الأسئلة التي تُطرح محلياً في توجيه البحث والنقاش العام على صعيد القارة.'
          ]
        }
      ]
    }
  };
  const sources={
    geography:refs('stock'),rights:refs('refugees','kampala'),
    integration:refs('agenda','protocol','survey'),knowledge:refs('observatory')
  };
  const note=texts[lang];
  return {...note,chapters:note.chapters.map(c=>({...c,refs:sources[c.id]}))};
}
