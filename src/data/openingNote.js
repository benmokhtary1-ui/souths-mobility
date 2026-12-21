// One text for the landing page and the downloadable brief. Keep each
// reference beside the argument it supports, including the Hub's own ratio.
import {INTRA_AFRICAIN_UA as intra, SOURCE_MONDE} from './mondeData.js';

const references = {
  accra: {
    label:'Ghana Statistical Service · 2021 PHC · Thematic Report on Migration · Table 4.3',
    url:'https://statsghana.gov.gh/gssmain/fileUpload/pressrelease/Thematic%20Report%20on%20Migration_09032022.pdf'
  },
  stock: {
    label:'UN DESA · International Migrant Stock ' + intra.annee + ' · Destination and origin',
    url:SOURCE_MONDE.url
  },
  protocol: {
    label:'Union africaine · Protocole sur la libre circulation · 2018',
    url:'https://au.int/en/treaties/protocol-treaty-establishing-african-economic-community-relating-free-movement-persons'
  },
  survey: {
    label:'Afrobarometer · African Insights 2026 · Beyond Borders · Fig. 7–8',
    url:'https://www.afrobarometer.org/feature/african-insights-2026-beyond-borders-citizen-perspectives-on-a-shifting-global-order/'
  }
};

export function openingNote(lang='fr') {
  const format = new Intl.NumberFormat(lang==='ar'?'ar-u-nu-latn':lang,{maximumFractionDigits:1});
  const total = format.format(intra.partants/1e6);
  const within = format.format(intra.dansUnAutreEtatUA/1e6);
  const pct = format.format(intra.dansUnAutreEtatUA/intra.partants*100);
  const year = intra.annee;
  const accra = format.format(1492378);
  const protocol = {...references.protocol, label:lang==='fr'?references.protocol.label:
    lang==='ar'?'الاتحاد الأفريقي · بروتوكول حرية التنقل · 2018':'African Union · Free Movement Protocol · 2018'};
  const texts = {
    fr: {
      label:'Note d’ouverture',
      title:'Deux arrivées à Accra',
      lead:'Imaginons deux personnes qui quittent leur ville natale pour s’installer à Accra. L’une vient de Kumasi, au Ghana, l’autre de Lomé, au Togo. Une seule a franchi une frontière nationale. Pour la ville qui doit prévoir des logements et des transports, les deux comptent.',
      chapters:[
        {
          title:'Ce que la ville voit',
          paragraphs:[
            `En 2021, le Ghana Statistical Service a recensé dans la région du Grand Accra ${accra} personnes nées dans une autre région du Ghana. Ce chiffre dit l’importance des migrations internes. Il ne dit ni quand ces personnes sont arrivées, ni combien de fois elles ont déménagé.`,
            'Si la ville s’en tenait aux seules statistiques internationales, l’arrivée depuis Kumasi lui échapperait. C’est le point de départ du Hub. Quelles données faut-il réunir pour répondre aux questions que se posent les habitants, les collectivités et les chercheurs du continent ?'
          ],
          refs:[references.accra]
        },
        {
          title:'Où vit-on quand on quitte son pays ?',
          paragraphs:[
            `En ${year}, sur les ${total} millions de migrants internationaux originaires des 54 pays étudiés, ${within} millions vivaient dans un autre de ces pays, soit ${pct} %. Nous avons calculé cette part à partir des estimations des Nations unies par pays d’origine et de résidence.`,
            'Plus d’une personne sur deux résidait donc sur le continent. Cette photographie des lieux de résidence ne permet pas de compter les allers-retours. Combien de personnes traversent régulièrement une frontière pour étudier, commercer ou retrouver leur famille sans changer de domicile ?'
          ],
          refs:[references.stock]
        },
        {
          title:'Du droit de circuler au passage de la frontière',
          paragraphs:[
            'Le protocole adopté par l’Union africaine en 2018 distingue l’entrée, la résidence et l’établissement. Une dispense de visa suffit-elle pour ouvrir un commerce à destination ? La réponse dépend aussi des accords régionaux, du droit national et des démarches qu’exigent les administrations.',
            'Dans les 38 pays étudiés par Afrobarometer en 2024 et 2025, 56 % des personnes interrogées en moyenne soutiennent la libre circulation dans leur sous-région. À une autre question, 63 % jugent difficile de franchir les frontières pour travailler ou commercer. Ces réponses éclairent les attentes et les obstacles perçus. Pour en connaître les causes, il faut aussi enquêter aux postes-frontières.'
          ],
          refs:[protocol,references.survey]
        },
        {
          title:'Des savoirs à mettre en commun',
          paragraphs:[
            'African Mobility Hub réunit en accès libre des recensements, des enquêtes, des textes juridiques et des travaux de recherche. Une journaliste peut remonter à la source d’un chiffre, une association documenter un obstacle et une équipe de recherche comparer les réponses de plusieurs pays à un même enjeu.',
            'Notre ambition est de faire travailler ensemble celles et ceux qui produisent ces savoirs en Afrique et dans ses diasporas. Une enquête locale, une définition mieux adaptée ou un chiffre rectifié peuvent changer la lecture d’un phénomène à l’échelle du continent. C’est aussi ainsi que les sociétés africaines prennent part à la définition des politiques qui les concernent.'
          ],
          refs:[]
        }
      ]
    },
    en: {
      label:'Opening note',
      title:'Two arrivals in Accra',
      lead:'Imagine two people leaving their home towns to settle in Accra. One comes from Kumasi in Ghana, the other from Lomé in Togo. Only one has crossed a national border. For a city planning housing and transport, both count.',
      chapters:[
        {
          title:'What the city sees',
          paragraphs:[
            `In 2021 the Ghana Statistical Service counted ${accra} people in Greater Accra who were born in another region of Ghana. The figure shows the scale of internal migration. It tells us neither when people arrived nor how often they moved.`,
            'A city relying solely on international migration statistics would miss the arrival from Kumasi. That is where the Hub starts. What data do we need to answer the questions that residents, local authorities and researchers across Africa are asking?'
          ],
          refs:[references.accra]
        },
        {
          title:'Where do people live after leaving their country?',
          paragraphs:[
            `In ${year}, of the ${total} million international migrants from the 54 countries covered here, ${within} million lived in another of those countries. We calculated this share (${pct}%) from United Nations estimates by country of origin and residence.`,
            'More than half lived on the continent. This snapshot of residence cannot capture repeated journeys. How many people regularly cross a border to study, trade or visit family while keeping their home on the other side?'
          ],
          refs:[references.stock]
        },
        {
          title:'From a right to a border crossing',
          paragraphs:[
            'The protocol adopted by the African Union in 2018 distinguishes entry, residence and establishment. Does a visa exemption entitle someone to open a shop abroad? Regional agreements, national law and local administrative procedures also shape the answer.',
            'Across the 38 countries Afrobarometer surveyed in 2024 and 2025, an average of 56% of respondents supported free movement in their subregion. In a separate question, 63% said crossing borders for work or trade was difficult. These responses tell us about preferences and perceived barriers. Understanding the causes also requires fieldwork at border posts.'
          ],
          refs:[protocol,references.survey]
        },
        {
          title:'Building shared knowledge',
          paragraphs:[
            'African Mobility Hub brings census data, surveys, legal texts and research together in one open resource. A journalist can trace a figure to its source, a community organisation can document a barrier and researchers can compare how countries address a shared concern.',
            'We want people who produce knowledge in Africa and its diasporas to work together. A local survey, a more appropriate definition or a corrected figure can change how we understand mobility across the continent. This is one way African societies can shape the policies that affect them.'
          ],
          refs:[]
        }
      ]
    },
    ar: {
      label:'كلمة افتتاحية',
      title:'شخصان يصلان إلى أكرا',
      lead:'لنتخيّل شخصين غادرا مدينتي مولدهما للاستقرار في أكرا. جاء أحدهما من كوماسي في غانا والآخر من لومي في توغو. عبر أحدهما فقط حدودًا دولية. أمّا المدينة التي تخطّط للسكن والنقل فعليها أن تأخذ كليهما في الحسبان.',
      chapters:[
        {
          title:'ما تراه المدينة',
          paragraphs:[
            `في عام 2021 أحصى جهاز الإحصاء الغاني في إقليم أكرا الكبرى ${accra} شخصًا وُلدوا في أقاليم أخرى من غانا. يبيّن هذا الرقم حجم الهجرة الداخلية، لكنه لا يحدّد متى وصل هؤلاء الأشخاص ولا عدد المرات التي غيّروا فيها مسكنهم.`,
            'لو اكتفت المدينة بإحصاءات الهجرة الدولية لغاب عنها القادم من كوماسي. من هنا تنطلق المنصة. ما البيانات التي نحتاج إلى جمعها للإجابة عن أسئلة السكان والسلطات المحلية والباحثين في القارة؟'
          ],
          refs:[references.accra]
        },
        {
          title:'أين يعيش من يغادر بلده؟',
          paragraphs:[
            `في عام ${year} بلغ عدد المهاجرين الدوليين من البلدان الـ54 المشمولة بالدراسة ${total} مليونًا، منهم ${within} مليونًا يعيشون في بلد آخر من هذه البلدان. حسبنا هذه النسبة البالغة ${pct}% استنادًا إلى تقديرات الأمم المتحدة حسب بلد المنشأ وبلد الإقامة.`,
            'أي إنّ أكثر من النصف يقيمون في القارة. ولا تتيح لنا بيانات الإقامة في تاريخ محدّد إحصاء الرحلات المتكرّرة. كم شخصًا يعبر الحدود بانتظام للدراسة أو التجارة أو زيارة الأسرة ويحتفظ بمسكنه على الجانب الآخر؟'
          ],
          refs:[references.stock]
        },
        {
          title:'من حق التنقّل إلى عبور الحدود',
          paragraphs:[
            'يميّز البروتوكول الذي اعتمده الاتحاد الأفريقي عام 2018 بين حق الدخول وحق الإقامة وحق التأسيس. هل يكفي الإعفاء من التأشيرة لفتح متجر في بلد آخر؟ تتوقّف الإجابة أيضًا على الاتفاقيات الإقليمية والقوانين الوطنية والإجراءات الإدارية.',
            'في البلدان الـ38 التي شملتها استطلاعات أفروباروميتر عامي 2024 و2025، أيّد 56% من المستجوبين في المتوسط حرية التنقّل داخل منطقتهم الفرعية. وفي سؤال آخر، رأى 63% أن عبور الحدود للعمل أو التجارة صعب. تعكس الإجابات التطلعات والعوائق المتصوّرة، ويقتضي فهم أسبابها بحثًا ميدانيًا عند المعابر الحدودية.'
          ],
          refs:[protocol,references.survey]
        },
        {
          title:'بناء معرفة مشتركة',
          paragraphs:[
            'تتيح المنصة مجانًا بيانات التعدادات والاستطلاعات والنصوص القانونية والأبحاث. يمكن لصحفية أن تتتبّع مصدر رقم، ولجمعية أن توثّق عقبة، ولفريق بحث أن يقارن بين استجابات بلدان مختلفة لتحدٍّ مشترك.',
            'نطمح إلى جمع منتجي المعرفة في أفريقيا وفي الشتات للعمل معًا. فقد يغيّر بحث محلي أو تعريف أدقّ أو تصحيح رقم فهمنا للتنقّل على مستوى القارة. وبذلك تساهم المجتمعات الأفريقية في صياغة السياسات التي تمسّها.'
          ],
          refs:[]
        }
      ]
    }
  };
  return texts[lang] || texts.fr;
}
