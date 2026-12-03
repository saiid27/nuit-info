import { T, type Room } from "../types";

const wiki = (title: string) => ({ label: `Wikipedia — ${title.replace(/_/g, " ")}`, url: `https://en.wikipedia.org/wiki/${title}` });

export const PAST_2: Room[] = [
  {
    year: 2017,
    wing: "past",
    title: T("L'Attention suffit", "Attention Is All You Need", "الانتباه هو كل ما تحتاجه"),
    tagline: T(
      "Huit chercheurs inventent le Transformer ; deux étoiles fusionnent et fabriquent de l'or.",
      "Eight researchers invent the Transformer; two stars merge and forge gold.",
      "ثمانية باحثين يبتكرون المحوّل (Transformer)، ونجمان يندمجان فيصنعان الذهب.",
    ),
    intro: T(
      "Chaque mot de cette salle regarde tous les autres : c'est le principe de l'« attention ». En juin 2017, un article de Google au titre insolent propose le Transformer, l'architecture qui donnera le « T » de GPT. En décembre, AlphaZero apprend les échecs seul, en quelques heures. Et la Nuit de l'Info code pour la sécurité routière… avec, parmi ses partenaires, la Fédération française des échecs.",
      "Every word in this room looks at every other one: that's the principle of \"attention\". In June 2017, a Google paper with a cheeky title proposes the Transformer, the architecture that will give GPT its \"T\". In December, AlphaZero teaches itself chess in a few hours. And the Night of Info codes for road safety… with the French Chess Federation among its partners.",
      "كل كلمة في هذه القاعة تنظر إلى كل الكلمات الأخرى: هذا هو مبدأ «الانتباه». في يونيو 2017، تقترح ورقة بحثية من غوغل بعنوان جريء بنية «المحوّل»، التي ستمنح GPT حرف الـT. وفي ديسمبر، يعلّم ألفا زيرو نفسه الشطرنج في بضع ساعات. أما ليلة المعلوماتية فتبرمج من أجل السلامة المرورية… ومن بين شركائها الاتحاد الفرنسي للشطرنج.",
    ),
    palette: { bg: ["#140a02", "#3d1f05"], accent: "#ffa94d", accent2: "#63e6be", ink: "#fff5e8" },
    scene: { kind: "constellation", density: 1.1 },
    exhibits: [
      {
        kind: "ai",
        date: "juin 2017",
        title: T("Le Transformer", "The Transformer", "المحوّل"),
        text: T(
          "« Attention Is All You Need » remplace les réseaux récurrents par un mécanisme où chaque mot pèse l'importance des autres. Toute l'IA générative en découle.",
          "\"Attention Is All You Need\" replaces recurrent networks with a mechanism where each word weighs the importance of the others. All of generative AI flows from it.",
          "تستبدل ورقة «الانتباه هو كل ما تحتاجه» الشبكات المتكررة بآلية تزن فيها كل كلمة أهمية الكلمات الأخرى. ومنها ينبثق كل الذكاء الاصطناعي التوليدي.",
        ),
      },
      {
        kind: "ai",
        date: "décembre 2017",
        title: T("AlphaZero", "AlphaZero", "ألفا زيرو"),
        text: T(
          "Sans aucune partie humaine en exemple, il apprend le go, les échecs et le shogi en jouant contre lui-même, et bat les meilleurs programmes.",
          "With no human games as examples, it learns go, chess and shogi by playing itself, and beats the best programs.",
          "دون أي مباراة بشرية كمثال، يتعلّم الغو والشطرنج والشوغي باللعب ضد نفسه، ويهزم أفضل البرامج.",
        ),
      },
      {
        kind: "science",
        date: "17 août 2017",
        title: T("Une collision d'étoiles", "A collision of stars", "تصادم نجمين"),
        text: T(
          "Pour la première fois, la fusion de deux étoiles à neutrons est vue en ondes gravitationnelles et en lumière. On comprend d'où vient une partie de l'or de l'Univers.",
          "For the first time, a merger of two neutron stars is seen in both gravitational waves and light. We learn where some of the Universe's gold comes from.",
          "لأول مرة، يُرصد اندماج نجمين نيوترونيين بموجات الجاذبية وبالضوء معًا. ونفهم من أين يأتي جزء من ذهب الكون.",
        ),
      },
      {
        kind: "society",
        date: "octobre 2017",
        title: T("#MeToo", "#MeToo", "#أنا_أيضًا"),
        text: T(
          "Un mot-dièse libère la parole de millions de femmes dans le monde. Les réseaux sociaux deviennent un outil de justice, et de débat.",
          "A hashtag frees the voices of millions of women worldwide. Social networks become a tool of justice, and of debate.",
          "وسم واحد يطلق أصوات ملايين النساء حول العالم. تصبح الشبكات الاجتماعية أداة للعدالة، وللجدل أيضًا.",
        ),
      },
    ],
    n2i: {
      edition: 11,
      theme: T("En route pour la fête ! (prévention routière)", "On the road to the party! (road safety)", "في الطريق إلى الحفلة! (الوقاية المرورية)"),
      original: "En route pour la fête !",
      night: "7 déc. 16h38 → 8 déc. 8h06",
      stats: { participants: 3325, teams: 462, hubs: 47, schools: 109, challenges: 51, partners: 51 },
      partners: ["Ubisoft Bordeaux", "Sopra Steria", "Altran", "Outscale", "Fédération Française des Échecs", "Human Coders", "LCL", "Viveris"],
      winner: "Error 418",
    },
    artifact: {
      type: "quiz",
      q: T("Que signifie le « T » de GPT ?", "What does the \"T\" in GPT stand for?", "ماذا يعني حرف «T» في GPT؟"),
      options: [T("Turing", "Turing", "تورينغ"), T("Transformer", "Transformer", "المحوّل (Transformer)"), T("Text", "Text", "نص"), T("Token", "Token", "رمز")],
      answer: 1,
      explain: T(
        "Generative Pre-trained Transformer. L'architecture de 2017 est le moteur de presque toutes les IA de l'aile suivante.",
        "Generative Pre-trained Transformer. The 2017 architecture powers almost every AI in the next wing.",
        "المحوّل التوليدي المدرَّب مسبقًا. بنية عام 2017 هي محرّك كل أنظمة الذكاء الاصطناعي تقريبًا في الجناح التالي.",
      ),
    },
    sources: [wiki("Attention_Is_All_You_Need"), wiki("AlphaZero"), wiki("GW170817")],
  },
  {
    year: 2018,
    wing: "past",
    title: T("Mes données, mes droits", "My Data, My Rights", "بياناتي، حقوقي"),
    tagline: T(
      "Le RGPD entre en vigueur, une lycéenne fait grève pour le climat, les pères du deep learning sont couronnés.",
      "GDPR takes effect, a schoolgirl strikes for the climate, the fathers of deep learning are crowned.",
      "اللائحة الأوروبية لحماية البيانات تدخل حيّز التنفيذ، وتلميذة تُضرب من أجل المناخ، وآباء التعلّم العميق يُتوَّجون.",
    ),
    intro: T(
      "Les étoiles dorées de cette salle forment un drapeau européen. Le 25 mai 2018, le RGPD s'applique : chaque personne obtient des droits sur ses données. En août, Greta Thunberg, 15 ans, s'assoit seule devant le parlement suédois. Et les modèles de langage apprennent à lire avant d'apprendre à faire.",
      "The golden stars of this room form a European flag. On 25 May 2018, GDPR applies: every person gains rights over their data. In August, 15-year-old Greta Thunberg sits alone outside the Swedish parliament. And language models learn to read before learning to do.",
      "النجوم الذهبية في هذه القاعة ترسم علمًا أوروبيًا. في 25 مايو 2018، تُطبَّق اللائحة العامة لحماية البيانات: يحصل كل شخص على حقوق على بياناته. وفي أغسطس، تجلس غريتا تونبرغ، ابنة الخامسة عشرة، وحيدة أمام البرلمان السويدي. وتتعلّم النماذج اللغوية القراءة قبل أن تتعلّم العمل.",
    ),
    palette: { bg: ["#020a2b", "#0a2470"], accent: "#ffd700", accent2: "#7cc4ff", ink: "#f2f6ff" },
    scene: { kind: "starfield" },
    exhibits: [
      {
        kind: "society",
        date: "25 mai 2018",
        title: T("Le RGPD s'applique", "GDPR takes effect", "تطبيق اللائحة العامة لحماية البيانات"),
        text: T(
          "Consentement, droit d'accès, droit à l'effacement, portabilité : l'Europe exporte au monde entier une idée simple, vos données vous appartiennent.",
          "Consent, right of access, right to erasure, portability: Europe exports a simple idea to the whole world, your data belongs to you.",
          "الموافقة، حق الاطلاع، حق المحو، قابلية النقل: تصدّر أوروبا إلى العالم كله فكرة بسيطة، بياناتك ملك لك.",
        ),
      },
      {
        kind: "ai",
        date: "2018",
        title: T("GPT-1, BERT et un prix Turing", "GPT-1, BERT and a Turing Award", "GPT-1 وBERT وجائزة تورينغ"),
        text: T(
          "Les modèles pré-entraînés sur d'immenses textes s'imposent. Le prix Turing 2018 récompense Yoshua Bengio, Geoffrey Hinton et le Français Yann LeCun.",
          "Models pre-trained on huge amounts of text take over. The 2018 Turing Award honours Yoshua Bengio, Geoffrey Hinton and France's Yann LeCun.",
          "تفرض النماذج المدرَّبة مسبقًا على نصوص هائلة نفسها. وتكرّم جائزة تورينغ لعام 2018 يوشوا بنجيو وجيفري هينتون والفرنسي يان لوكان.",
        ),
      },
      {
        kind: "planet",
        date: "août–octobre 2018",
        title: T("Grève pour le climat et rapport 1,5 °C", "Climate strike and the 1.5°C report", "إضراب من أجل المناخ وتقرير 1.5 درجة"),
        text: T(
          "La grève scolaire de Greta Thunberg deviendra un mouvement mondial. En octobre, le GIEC détaille ce que change un demi-degré de plus.",
          "Greta Thunberg's school strike will become a worldwide movement. In October, the IPCC details what half a degree more changes.",
          "سيتحوّل إضراب غريتا تونبرغ المدرسي إلى حركة عالمية. وفي أكتوبر، تفصّل الهيئة الحكومية الدولية المعنية بتغيّر المناخ ما يغيّره نصف درجة إضافية.",
        ),
      },
      {
        kind: "space",
        date: "12 août 2018",
        title: T("Toucher le Soleil", "Touching the Sun", "لمس الشمس"),
        text: T(
          "La sonde Parker Solar Probe décolle pour plonger dans la couronne solaire. Comprendre les tempêtes solaires protégera nos réseaux… retenez-le.",
          "The Parker Solar Probe lifts off to dive into the solar corona. Understanding solar storms will protect our grids… remember that.",
          "ينطلق مسبار باركر الشمسي ليغوص في الهالة الشمسية. فهم العواصف الشمسية سيحمي شبكاتنا… تذكّر ذلك.",
        ),
      },
    ],
    n2i: {
      edition: 12,
      theme: T(
        "L'assistance numérique d'un explorateur en conditions extrêmes",
        "Digital assistance for an explorer in extreme conditions",
        "المساعدة الرقمية لمستكشف في ظروف قاسية",
      ),
      original: "L'assistance numérique d'un explorateur en conditions extrêmes",
      night: "6 déc. 16h39 → 7 déc. 8h05",
      stats: { participants: 4023, teams: 554, hubs: 56, schools: 124, challenges: 50, partners: 46 },
      partners: ["Decathlon", "CGI", "Sopra Steria", "Ubisoft Bordeaux", "INRIA", "Altran", "Alten", "Sogeti", "Outscale"],
      winner: "Un clavier AZERTY en vaut 2",
    },
    artifact: {
      type: "flip",
      title: T("Vos super-pouvoirs RGPD", "Your GDPR superpowers", "قواك الخارقة بموجب اللائحة الأوروبية"),
      cards: [
        {
          front: T("Droit d'accès", "Right of access", "حق الاطلاع"),
          back: T("Demander à une entreprise toutes les données qu'elle a sur vous.", "Ask a company for all the data it holds about you.", "أن تطلب من شركة كل البيانات التي تملكها عنك."),
        },
        {
          front: T("Droit à l'effacement", "Right to erasure", "حق المحو"),
          back: T("Faire supprimer vos données quand elles ne sont plus nécessaires.", "Have your data deleted when it is no longer needed.", "أن تُحذف بياناتك عندما لا تعود ضرورية."),
        },
        {
          front: T("Portabilité", "Portability", "قابلية النقل"),
          back: T("Récupérer vos données pour les emporter ailleurs.", "Get your data back to take it elsewhere.", "أن تستعيد بياناتك لتنقلها إلى مكان آخر."),
        },
        {
          front: T("Privacy by design", "Privacy by design", "الخصوصية منذ التصميم"),
          back: T("Les développeurs doivent protéger la vie privée dès la conception. Oui, vous, cette nuit !", "Developers must protect privacy from the design stage. Yes, you, tonight!", "على المطورين حماية الخصوصية منذ مرحلة التصميم. نعم، أنت، هذه الليلة!"),
        },
      ],
    },
    sources: [wiki("General_Data_Protection_Regulation"), wiki("Turing_Award"), wiki("Parker_Solar_Probe")],
  },
  {
    year: 2019,
    wing: "past",
    title: T("Voir l'invisible", "Seeing the Invisible", "رؤية ما لا يُرى"),
    tagline: T(
      "Le premier portrait d'un trou noir, une cathédrale en flammes, une machine quantique.",
      "The first portrait of a black hole, a cathedral in flames, a quantum machine.",
      "أول صورة لثقب أسود، وكاتدرائية تحترق، وآلة كمومية.",
    ),
    intro: T(
      "Au centre de cette salle, un anneau orange flotte dans le noir. Le 10 avril 2019, huit radiotélescopes reliés en un « télescope de la taille de la Terre » montrent pour la première fois un trou noir. Cinq jours plus tard, Notre-Dame de Paris brûle sous les yeux du monde. Une année pour apprendre à regarder ce qui compte.",
      "In the middle of this room, an orange ring floats in the dark. On 10 April 2019, eight radio telescopes linked into an \"Earth-sized telescope\" show a black hole for the first time. Five days later, Notre-Dame de Paris burns before the world's eyes. A year to learn to look at what matters.",
      "في وسط هذه القاعة، تطفو حلقة برتقالية في الظلام. في 10 أبريل 2019، تُظهر ثمانية تلسكوبات راديوية مرتبطة في «تلسكوب بحجم الأرض» ثقبًا أسود لأول مرة. وبعد خمسة أيام، تحترق كاتدرائية نوتردام في باريس أمام أعين العالم. عام لنتعلّم النظر إلى ما يهم.",
    ),
    palette: { bg: ["#050302", "#1f0e05"], accent: "#ff9f1c", accent2: "#ffd8a8", ink: "#fff4e6" },
    scene: { kind: "orbit" },
    exhibits: [
      {
        kind: "science",
        date: "10 avril 2019",
        title: T("Le trou noir M87*", "The M87* black hole", "الثقب الأسود M87*"),
        text: T(
          "L'Event Horizon Telescope reconstitue l'ombre d'un trou noir de 6,5 milliards de masses solaires, grâce à des algorithmes d'imagerie et à 5 pétaoctets de données.",
          "The Event Horizon Telescope reconstructs the shadow of a black hole of 6.5 billion solar masses, thanks to imaging algorithms and 5 petabytes of data.",
          "يعيد تلسكوب أفق الحدث بناء ظل ثقب أسود كتلته 6.5 مليار كتلة شمسية، بفضل خوارزميات التصوير و5 بيتابايت من البيانات.",
        ),
      },
      {
        kind: "culture",
        date: "15 avril 2019",
        title: T("Notre-Dame en flammes", "Notre-Dame in flames", "نوتردام تحترق"),
        text: T(
          "La flèche s'effondre. Des relevés laser 3D réalisés avant l'incendie aideront à reconstruire la cathédrale, rouverte en décembre 2024.",
          "The spire collapses. 3D laser scans made before the fire will help rebuild the cathedral, reopened in December 2024.",
          "ينهار البرج. ستساعد المسوحات الليزرية ثلاثية الأبعاد التي أُجريت قبل الحريق على إعادة بناء الكاتدرائية، التي أُعيد افتتاحها في ديسمبر 2024.",
        ),
      },
      {
        kind: "tech",
        date: "octobre 2019",
        title: T("La « suprématie quantique »", "\"Quantum supremacy\"", "«التفوّق الكمومي»"),
        text: T(
          "Le processeur Sycamore de Google réalise en 200 secondes un calcul très spécialisé, présenté comme hors de portée des supercalculateurs classiques. Le débat est lancé.",
          "Google's Sycamore processor performs a highly specialised calculation in 200 seconds, presented as out of reach for classical supercomputers. The debate begins.",
          "ينجز معالج سيكامور من غوغل في 200 ثانية حسابًا متخصصًا للغاية، قُدّم على أنه بعيد عن متناول الحواسيب الفائقة التقليدية. ويبدأ الجدل.",
        ),
      },
      {
        kind: "ai",
        date: "février 2019",
        title: T("GPT-2, trop dangereux ?", "GPT-2, too dangerous?", "GPT-2، خطير أكثر من اللازم؟"),
        text: T(
          "OpenAI publie son modèle par étapes, craignant la désinformation. Pour la première fois, on débat publiquement de la sortie d'une IA.",
          "OpenAI releases its model in stages, fearing disinformation. For the first time, the release of an AI is publicly debated.",
          "تنشر OpenAI نموذجها على مراحل خوفًا من التضليل. لأول مرة، يجري نقاش علني حول إطلاق نظام ذكاء اصطناعي.",
        ),
      },
    ],
    n2i: {
      edition: 13,
      theme: T(
        "Augmenter le pouvoir d'agir des étudiant·e·s en situation de précarité",
        "Empowering students living in precarity",
        "تعزيز قدرة الطلاب الذين يعيشون أوضاعًا هشّة على الفعل",
      ),
      original: "Augmenter le pouvoir d'agir des étudiant·e·s en situation de précarité",
      night: "5 déc. 16h39 → 6 déc. 8h03",
      stats: { participants: 4185, teams: 582, hubs: 55, schools: 107, challenges: 52, partners: 50 },
      partners: ["Atos", "CGI", "Sopra Steria", "Ubisoft", "Leroy Merlin", "Decathlon", "VMware France", "CS Group", "Altran"],
      winner: "A.F.Kay (Université Savoie Mont Blanc)",
    },
    artifact: {
      type: "focus",
      title: T("Faites la mise au point sur le trou noir", "Bring the black hole into focus", "اضبط التركيز على الثقب الأسود"),
      hint: T(
        "Ajoutez des radiotélescopes : plus le « télescope Terre » est complet, plus l'image est nette.",
        "Add radio telescopes: the more complete the \"Earth telescope\", the sharper the image.",
        "أضف تلسكوبات راديوية: كلما اكتمل «تلسكوب الأرض»، ازدادت الصورة وضوحًا.",
      ),
      done: T(
        "Huit observatoires, quatre continents, un algorithme : voici M87*. Ce que personne ne peut voir seul, on peut le voir ensemble.",
        "Eight observatories, four continents, one algorithm: here is M87*. What no one can see alone, we can see together.",
        "ثمانية مراصد، أربع قارات، خوارزمية واحدة: ها هو M87*. ما لا يستطيع أحد رؤيته وحده، يمكننا رؤيته معًا.",
      ),
    },
    sources: [wiki("Event_Horizon_Telescope"), wiki("Notre-Dame_de_Paris_fire"), wiki("Quantum_supremacy")],
  },
  {
    year: 2020,
    wing: "past",
    title: T("Le Grand Confinement", "The Great Lockdown", "الإغلاق الكبير"),
    tagline: T(
      "Un virus arrête le monde ; la science répond en moins d'un an.",
      "A virus stops the world; science answers in less than a year.",
      "فيروس يوقف العالم، والعلم يجيب في أقل من عام.",
    ),
    intro: T(
      "Cette salle est silencieuse, et c'est voulu. En 2020, la moitié de l'humanité vit confinée. Écoles, bureaux, concerts et même la Nuit de l'Info passent derrière des écrans. Mais regardez les murs : des vaccins à ARN messager conçus en quelques jours, autorisés en moins d'un an, et une IA qui résout un problème vieux de cinquante ans.",
      "This room is silent, on purpose. In 2020, half of humanity lives in lockdown. Schools, offices, concerts and even the Night of Info move behind screens. But look at the walls: mRNA vaccines designed in days, authorised in under a year, and an AI that solves a fifty-year-old problem.",
      "هذه القاعة صامتة، وذلك مقصود. في عام 2020، يعيش نصف البشرية في الحجر. تنتقل المدارس والمكاتب والحفلات وحتى ليلة المعلوماتية إلى ما وراء الشاشات. لكن انظر إلى الجدران: لقاحات بالحمض النووي الريبي المرسال صُمّمت في أيام وأُجيزت في أقل من عام، وذكاء اصطناعي يحلّ مسألة عمرها خمسون عامًا.",
    ),
    palette: { bg: ["#100714", "#2c0f2d"], accent: "#ff5d8f", accent2: "#6ee7ff", ink: "#fff0f6" },
    scene: { kind: "bubbles", density: 0.6 },
    exhibits: [
      {
        kind: "health",
        date: "11 mars 2020",
        title: T("La pandémie de COVID-19", "The COVID-19 pandemic", "جائحة كوفيد-19"),
        text: T(
          "L'OMS déclare la pandémie. Des millions de morts, des soignants épuisés, mais aussi une solidarité inédite et un partage mondial des données génétiques du virus.",
          "The WHO declares a pandemic. Millions of deaths, exhausted carers, but also unprecedented solidarity and worldwide sharing of the virus's genetic data.",
          "تعلن منظمة الصحة العالمية الجائحة. ملايين الوفيات وعاملون صحيون منهكون، لكن أيضًا تضامن غير مسبوق وتبادل عالمي لبيانات الفيروس الجينية.",
        ),
      },
      {
        kind: "health",
        date: "décembre 2020",
        title: T("Les vaccins à ARN messager", "mRNA vaccines", "لقاحات الحمض النووي الريبي المرسال"),
        text: T(
          "Fruit de trente ans de recherche de Katalin Karikó et Drew Weissman (Nobel 2023), les premiers vaccins à ARNm sont autorisés moins d'un an après l'apparition du virus.",
          "The fruit of thirty years of research by Katalin Karikó and Drew Weissman (Nobel 2023), the first mRNA vaccines are authorised less than a year after the virus appeared.",
          "ثمرة ثلاثين عامًا من أبحاث كاتالين كاريكو ودرو وايسمان (نوبل 2023)، تُجاز أولى لقاحات الحمض النووي الريبي المرسال بعد أقل من عام على ظهور الفيروس.",
        ),
      },
      {
        kind: "ai",
        date: "novembre 2020",
        title: T("AlphaFold 2", "AlphaFold 2", "ألفا فولد 2"),
        text: T(
          "Prédire la forme 3D d'une protéine à partir de sa séquence : un défi de cinquante ans, résolu avec une précision proche de l'expérience au concours CASP14.",
          "Predicting a protein's 3D shape from its sequence: a fifty-year challenge, solved with near-experimental accuracy at the CASP14 competition.",
          "التنبؤ بالشكل ثلاثي الأبعاد لبروتين انطلاقًا من تسلسله: تحدٍّ عمره خمسون عامًا، حُلّ بدقة تقارب التجربة في مسابقة CASP14.",
        ),
      },
      {
        kind: "tech",
        date: "2020",
        title: T("Le monde en visio", "The world on video call", "العالم عبر مكالمات الفيديو"),
        text: T(
          "Télétravail, école à distance, apéros en ligne : le numérique devient l'infrastructure vitale. Les inégalités d'accès sautent aux yeux.",
          "Remote work, remote school, online get-togethers: digital becomes vital infrastructure. Unequal access becomes glaring.",
          "العمل عن بعد، والدراسة عن بعد، واللقاءات عبر الإنترنت: يصبح الرقمي بنية تحتية حيوية. ويصبح التفاوت في الوصول صارخًا.",
        ),
      },
    ],
    n2i: {
      edition: 14,
      theme: T(
        "Suivre l'activité des surfeurs et leur exposition à leur milieu",
        "Tracking surfers' activity and their exposure to the environment",
        "تتبّع نشاط راكبي الأمواج ومدى تعرّضهم لبيئتهم",
      ),
      original: "Suivre l'activité des surfeurs et l'exposition à leur milieu",
      night: "3 déc. 16h39 → 4 déc. 8h02",
      stats: { participants: 1308, teams: 226, hubs: 33, schools: 69, challenges: 30, partners: 26 },
      partners: ["Ubisoft", "Sopra Steria", "Leroy Merlin / Adeo", "3DS Outscale", "AFIA", "Femmes Ingénieures", "Altran", "Viveris"],
      winner: "JAUNE (Besançon)",
    },
    artifact: {
      type: "counter",
      title: T("La courbe des Nuitudiants", "The Nuitudiants curve", "منحنى طلاب الليلة"),
      hint: T(
        "Touchez chaque année pour voir combien de participants ont passé la nuit à coder.",
        "Touch each year to see how many participants spent the night coding.",
        "المس كل عام لترى كم مشاركًا قضى الليلة في البرمجة.",
      ),
      done: T(
        "En 2020, la courbe plonge, de 4 185 à 1 308, puis repart plus haut que jamais. La résilience, en un graphique.",
        "In 2020 the curve plunges, from 4,185 to 1,308, then climbs higher than ever. Resilience, in one chart.",
        "في 2020 يهبط المنحنى من 4185 إلى 1308، ثم يرتفع أعلى من أي وقت مضى. الصمود، في رسم بياني واحد.",
      ),
    },
    sources: [wiki("COVID-19_pandemic"), wiki("MRNA_vaccine"), wiki("AlphaFold")],
  },
  {
    year: 2021,
    wing: "past",
    title: T("Les Ailes de Mars", "Wings on Mars", "أجنحة على المريخ"),
    tagline: T(
      "Un hélicoptère vole sur une autre planète ; un télescope en or part au-delà de la Lune.",
      "A helicopter flies on another planet; a golden telescope leaves for beyond the Moon.",
      "مروحية تطير على كوكب آخر، وتلسكوب ذهبي ينطلق إلى ما وراء القمر.",
    ),
    intro: T(
      "La lumière ici est rouille et poussière. Le 19 avril 2021, Ingenuity, 1,8 kg, réalise le premier vol motorisé sur une autre planète. Le jour de Noël, Ariane 5 emporte depuis Kourou le télescope James-Webb. Sur Terre, les vaccins arrivent, et une IA commence à écrire du code à côté des développeurs.",
      "The light here is rust and dust. On 19 April 2021, the 1.8 kg Ingenuity makes the first powered flight on another planet. On Christmas Day, Ariane 5 carries the James Webb telescope up from Kourou. On Earth, vaccines arrive, and an AI starts writing code alongside developers.",
      "الضوء هنا بلون الصدأ والغبار. في 19 أبريل 2021، تنجز «إنجينويتي»، التي تزن 1.8 كغ، أول طيران بمحرك على كوكب آخر. وفي يوم عيد الميلاد، يحمل صاروخ أريان 5 من كورو تلسكوب جيمس ويب. وعلى الأرض، تصل اللقاحات، ويبدأ ذكاء اصطناعي في كتابة الشيفرة إلى جانب المطورين.",
    ),
    palette: { bg: ["#1a0802", "#4a1c0a"], accent: "#ff7b3a", accent2: "#ffe0b2", ink: "#fff3ea" },
    scene: { kind: "orbit" },
    exhibits: [
      {
        kind: "space",
        date: "19 avril 2021",
        title: T("Ingenuity", "Ingenuity", "إنجينويتي"),
        text: T(
          "Prévu pour 5 vols, l'hélicoptère en fera 72. Il emporte un morceau de toile du Flyer des frères Wright, le premier avion de 1903.",
          "Planned for 5 flights, the helicopter will make 72. It carries a piece of fabric from the Wright brothers' Flyer, the first aeroplane of 1903.",
          "كان مخططًا لها 5 رحلات، لكن المروحية ستنجز 72 رحلة. تحمل قطعة من قماش طائرة الأخوين رايت، أول طائرة عام 1903.",
        ),
      },
      {
        kind: "space",
        date: "25 décembre 2021",
        title: T("James-Webb décolle", "James Webb lifts off", "انطلاق جيمس ويب"),
        text: T(
          "Fruit d'une coopération NASA–ESA–ASC, le télescope au miroir doré part vers le point L2, à 1,5 million de km, pour voir les premières galaxies.",
          "A NASA–ESA–CSA collaboration, the gold-mirrored telescope heads for the L2 point, 1.5 million km away, to see the first galaxies.",
          "ثمرة تعاون بين ناسا ووكالة الفضاء الأوروبية والكندية، يتجه التلسكوب ذو المرآة الذهبية إلى النقطة L2 على بعد 1.5 مليون كم ليرى أولى المجرات.",
        ),
      },
      {
        kind: "ai",
        date: "2021",
        title: T("L'IA qui code", "AI that codes", "الذكاء الاصطناعي الذي يبرمج"),
        text: T(
          "GitHub Copilot propose des lignes de code en temps réel. AlphaFold publie en accès libre des centaines de milliers de structures de protéines.",
          "GitHub Copilot suggests lines of code in real time. AlphaFold openly publishes hundreds of thousands of protein structures.",
          "يقترح GitHub Copilot أسطرًا من الشيفرة في الوقت الفعلي. وينشر ألفا فولد مجانًا مئات الآلاف من بنى البروتينات.",
        ),
      },
      {
        kind: "planet",
        date: "août 2021",
        title: T("Une influence « sans équivoque »", "An \"unequivocal\" influence", "تأثير «لا لبس فيه»"),
        text: T(
          "Le GIEC affirme que l'influence humaine sur le réchauffement est sans équivoque. La COP26 de Glasgow évoque pour la première fois la sortie du charbon.",
          "The IPCC states that human influence on warming is unequivocal. COP26 in Glasgow mentions phasing down coal for the first time.",
          "تؤكد الهيئة الحكومية الدولية المعنية بتغيّر المناخ أن التأثير البشري على الاحترار لا لبس فيه. وتذكر قمة COP26 في غلاسكو لأول مرة التخلص التدريجي من الفحم.",
        ),
      },
    ],
    n2i: {
      edition: 15,
      theme: T(
        "L'informatique à l'aide de l'histoire des sauvetages en mer",
        "Computing to the rescue of the history of sea rescues",
        "المعلوماتية في خدمة تاريخ عمليات الإنقاذ البحري",
      ),
      original: "L'informatique à l'aide de l'histoire des sauvetages en mer",
      night: "2 déc. 16h40 → 3 déc. 8h00",
      stats: { participants: 3637, teams: 525, hubs: 56, schools: 114, challenges: 40, partners: 34 },
      partners: ["Ubisoft", "Sopra Steria", "PwC", "Decathlon", "CGI", "CS Group", "3DS Outscale", "AFIA"],
      winner: "Cyberahttack (ENSIBS)",
    },
    artifact: {
      type: "quiz",
      q: T(
        "Quel objet historique Ingenuity a-t-il emporté sur Mars ?",
        "What historic object did Ingenuity carry to Mars?",
        "ما القطعة التاريخية التي حملتها إنجينويتي إلى المريخ؟",
      ),
      options: [
        T("Une page de Jules Verne", "A page by Jules Verne", "صفحة من جول فيرن"),
        T("Un morceau du Flyer des frères Wright", "A piece of the Wright brothers' Flyer", "قطعة من طائرة الأخوين رايت"),
        T("Une pierre lunaire", "A Moon rock", "صخرة قمرية"),
        T("Une puce de l'iPhone", "An iPhone chip", "شريحة من الآيفون"),
      ],
      answer: 1,
      explain: T(
        "118 ans séparent le premier vol motorisé sur Terre et le premier sur Mars. Le même petit carré de tissu a vécu les deux.",
        "118 years separate the first powered flight on Earth and the first on Mars. The same small square of fabric lived through both.",
        "118 عامًا تفصل بين أول طيران بمحرك على الأرض وأول طيران على المريخ. وقد عاشت القطعة الصغيرة نفسها من القماش كليهما.",
      ),
    },
    sources: [wiki("Ingenuity_(helicopter)"), wiki("James_Webb_Space_Telescope"), wiki("GitHub_Copilot")],
  },
  {
    year: 2022,
    wing: "past",
    title: T("La Machine qui parle", "The Machine That Talks", "الآلة التي تتكلم"),
    tagline: T(
      "ChatGPT surgit ; un laser allume une étoile ; un vaisseau dévie un astéroïde.",
      "ChatGPT bursts in; a laser lights a star; a spacecraft nudges an asteroid.",
      "ChatGPT يظهر فجأة، وليزر يُشعل نجمًا، ومركبة تحرف كويكبًا.",
    ),
    intro: T(
      "Asseyez-vous devant le terminal au fond de la salle et posez une question. Le 30 novembre 2022, ChatGPT est ouvert au public, et en deux mois, cent millions de personnes conversent avec une IA. Trois jours après la Nuit de l'Info, un laboratoire américain obtient l'ignition de fusion. L'année d'une guerre en Europe, et de huit milliards d'humains.",
      "Sit at the terminal at the back of the room and ask a question. On 30 November 2022, ChatGPT opens to the public, and within two months a hundred million people are chatting with an AI. Three days after the Night of Info, a US lab achieves fusion ignition. The year of a war in Europe, and of eight billion humans.",
      "اجلس أمام الطرفية في عمق القاعة واطرح سؤالًا. في 30 نوفمبر 2022، يُفتح ChatGPT للجمهور، وفي غضون شهرين يتحاور مئة مليون شخص مع ذكاء اصطناعي. وبعد ثلاثة أيام من ليلة المعلوماتية، يحقق مختبر أمريكي الاشتعال الاندماجي. إنه عام حرب في أوروبا، وعام ثمانية مليارات إنسان.",
    ),
    palette: { bg: ["#03130f", "#0b3a30"], accent: "#19c37d", accent2: "#e6fff6", ink: "#eafff7" },
    scene: { kind: "rain", glyphs: "abcdefghijklmnopqrstuvwxyz?!.,ابتثجحخدذرزسشصضطظعغفقكلمنهوي" },
    exhibits: [
      {
        kind: "ai",
        date: "30 novembre 2022",
        title: T("ChatGPT", "ChatGPT", "ChatGPT"),
        text: T(
          "Un modèle de langage affiné avec des retours humains, accessible à tous dans une simple fenêtre de discussion. L'adoption la plus rapide de l'histoire du numérique.",
          "A language model fine-tuned with human feedback, open to all in a simple chat window. The fastest adoption in digital history.",
          "نموذج لغوي مضبوط بملاحظات بشرية، متاح للجميع في نافذة محادثة بسيطة. أسرع انتشار في تاريخ الرقمي.",
        ),
      },
      {
        kind: "ai",
        date: "2022",
        title: T("Les images naissent des mots", "Images born from words", "صور تولد من الكلمات"),
        text: T(
          "DALL·E 2, Midjourney et Stable Diffusion (en accès ouvert) transforment une phrase en image. Les artistes s'inquiètent, s'emparent de l'outil, ou les deux.",
          "DALL·E 2, Midjourney and Stable Diffusion (openly released) turn a sentence into an image. Artists worry, embrace the tool, or both.",
          "تحوّل DALL·E 2 وMidjourney وStable Diffusion (المتاح مفتوحًا) جملة إلى صورة. يقلق الفنانون، أو يتبنّون الأداة، أو الاثنان معًا.",
        ),
      },
      {
        kind: "science",
        date: "5 décembre 2022",
        title: T("L'ignition de fusion", "Fusion ignition", "الاشتعال الاندماجي"),
        text: T(
          "Au NIF, 192 lasers compriment une capsule d'hydrogène : pour la première fois, la réaction libère plus d'énergie que celle apportée par les lasers.",
          "At NIF, 192 lasers compress a hydrogen capsule: for the first time, the reaction releases more energy than the lasers delivered.",
          "في منشأة NIF، يضغط 192 ليزرًا كبسولة هيدروجين: لأول مرة، يطلق التفاعل طاقة أكبر مما قدّمته أشعة الليزر.",
        ),
      },
      {
        kind: "space",
        date: "26 septembre 2022",
        title: T("DART dévie un astéroïde", "DART nudges an asteroid", "دارت يحرف كويكبًا"),
        text: T(
          "La NASA percute volontairement Dimorphos et raccourcit son orbite de 32 minutes. Première démonstration de défense planétaire.",
          "NASA deliberately rams Dimorphos and shortens its orbit by 32 minutes. The first demonstration of planetary defence.",
          "تصطدم ناسا عمدًا بالكويكب ديمورفوس وتقصّر مداره 32 دقيقة. أول عرض عملي للدفاع الكوكبي.",
        ),
      },
    ],
    n2i: {
      edition: 16,
      theme: T("SexInfo, la prévention par le jeu", "SexInfo, prevention through play", "SexInfo، الوقاية عبر اللعب"),
      original: "SexInfo, La prévention par le jeu",
      night: "1ᵉʳ déc. 16h35 → 2 déc. 8h00",
      stats: { participants: 4615, teams: 694, hubs: 62, schools: 130, challenges: 52, partners: 49 },
      partners: ["Capgemini Engineering", "Airbus DS", "Accenture", "Ubisoft", "Inetum", "Crédit Agricole Technologies", "Decathlon Technology", "Sopra Steria"],
      winner: "Sliding Penguins (Laval)",
    },
    artifact: {
      type: "chat",
      title: T("Le terminal de 2022", "The 2022 terminal", "طرفية عام 2022"),
      lines: [
        { who: "user", text: T("Explique-moi la Nuit de l'Info en une phrase.", "Explain the Night of Info in one sentence.", "اشرح لي ليلة المعلوماتية في جملة واحدة.") },
        {
          who: "ai",
          text: T(
            "C'est une nuit où des milliers d'étudiants codent, du coucher au lever du soleil, une application pour une cause commune.",
            "It's a night when thousands of students code, from sunset to sunrise, an app for a shared cause.",
            "إنها ليلة يبرمج فيها آلاف الطلاب، من الغروب إلى الشروق، تطبيقًا من أجل قضية مشتركة.",
          ),
        },
        { who: "user", text: T("Et dans vingt ans ?", "And in twenty years?", "وبعد عشرين عامًا؟") },
        {
          who: "ai",
          text: T(
            "Je ne peux pas prédire l'avenir… mais quelqu'un, en 2026, prétendra l'avoir vu.",
            "I can't predict the future… but someone, in 2026, will claim to have seen it.",
            "لا أستطيع التنبؤ بالمستقبل… لكن شخصًا ما، في 2026، سيدّعي أنه رآه.",
          ),
        },
      ],
    },
    sources: [wiki("ChatGPT"), wiki("National_Ignition_Facility"), wiki("Double_Asteroid_Redirection_Test")],
  },
  {
    year: 2023,
    wing: "past",
    title: T("Le Vrai du Faux", "True or False", "الصحيح من الزائف"),
    tagline: T(
      "L'IA générative explose, les deepfakes aussi ; il faut réapprendre à vérifier.",
      "Generative AI explodes, and so do deepfakes; we must learn to check again.",
      "الذكاء الاصطناعي التوليدي ينفجر، وكذلك التزييف العميق؛ علينا أن نتعلّم التحقق من جديد.",
    ),
    intro: T(
      "Attention, cette salle glitche. Certaines images sur les murs sont fausses. En 2023, une photo du pape en doudoune blanche fait le tour du monde : elle a été générée par une IA. Les modèles se multiplient, Paris voit naître Mistral AI, et la Nuit de l'Info choisit un sujet parfait : le climat, le vrai du faux.",
      "Careful, this room glitches. Some images on the walls are fake. In 2023, a photo of the Pope in a white puffer jacket goes around the world: it was AI-generated. Models multiply, Paris sees Mistral AI born, and the Night of Info picks the perfect subject: climate, true or false.",
      "انتبه، هذه القاعة تعاني من خلل بصري. بعض الصور على الجدران زائفة. في 2023، تجوب العالمَ صورةٌ للبابا بسترة منفوخة بيضاء: لقد ولّدها ذكاء اصطناعي. تتكاثر النماذج، وتشهد باريس ولادة Mistral AI، وتختار ليلة المعلوماتية موضوعًا مثاليًا: المناخ، الصحيح من الزائف.",
    ),
    palette: { bg: ["#12021f", "#2e0a4f"], accent: "#ff3df2", accent2: "#3dfcff", ink: "#fbefff" },
    scene: { kind: "pixels" },
    exhibits: [
      {
        kind: "ai",
        date: "2023",
        title: T("L'année des grands modèles", "The year of large models", "عام النماذج الكبيرة"),
        text: T(
          "GPT-4, Claude, Llama en poids ouverts, et à Paris, Mistral AI : la course mondiale aux modèles de langage commence, avec un enjeu de souveraineté européenne.",
          "GPT-4, Claude, open-weight Llama, and in Paris, Mistral AI: the global language-model race begins, with European sovereignty at stake.",
          "GPT-4 وClaude وLlama مفتوح الأوزان، وفي باريس Mistral AI: يبدأ السباق العالمي على النماذج اللغوية، والسيادة الأوروبية على المحك.",
        ),
      },
      {
        kind: "society",
        date: "novembre 2023",
        title: T("Bletchley Park", "Bletchley Park", "بلتشلي بارك"),
        text: T(
          "Là où Alan Turing cassait Enigma, 28 pays et l'UE signent la première déclaration commune sur les risques de l'IA de pointe.",
          "Where Alan Turing broke Enigma, 28 countries and the EU sign the first joint declaration on frontier-AI risks.",
          "حيث فكّ آلان تورينغ شيفرة إنيغما، توقّع 28 دولة والاتحاد الأوروبي أول إعلان مشترك بشأن مخاطر الذكاء الاصطناعي المتقدم.",
        ),
      },
      {
        kind: "health",
        date: "novembre–décembre 2023",
        title: T("Casgevy, CRISPR soigne", "Casgevy, CRISPR heals", "كاسجيفي، كريسبر يشفي"),
        text: T(
          "Onze ans après la salle 2012, la première thérapie par CRISPR est autorisée contre la drépanocytose, une maladie très présente en Afrique et au Moyen-Orient.",
          "Eleven years after room 2012, the first CRISPR therapy is approved against sickle-cell disease, a condition common in Africa and the Middle East.",
          "بعد أحد عشر عامًا من قاعة 2012، يُجاز أول علاج بتقنية كريسبر لفقر الدم المنجلي، وهو مرض منتشر في أفريقيا والشرق الأوسط.",
        ),
      },
      {
        kind: "space",
        date: "23 août 2023",
        title: T("Chandrayaan-3", "Chandrayaan-3", "تشاندرايان-3"),
        text: T(
          "L'Inde devient le premier pays à se poser près du pôle Sud de la Lune, pour un budget inférieur à celui de nombreux films hollywoodiens.",
          "India becomes the first country to land near the Moon's south pole, on a budget smaller than many Hollywood films.",
          "تصبح الهند أول دولة تهبط قرب القطب الجنوبي للقمر، بميزانية أقل من ميزانية كثير من أفلام هوليوود.",
        ),
      },
    ],
    n2i: {
      edition: 17,
      theme: T(
        "Faire face au changement climatique : le vrai du faux",
        "Facing climate change: telling true from false",
        "مواجهة تغيّر المناخ: التمييز بين الصحيح والزائف",
      ),
      original: "Faire face au changement climatique : le vrai du faux",
      night: "7 déc. 16h38 → 8 déc. 8h06",
      stats: { participants: 5213, teams: 744, hubs: 62, schools: 141, challenges: 47, partners: 43 },
      partners: ["Wikimedia France", "Capgemini", "Airbus DS", "CS Group", "Ubisoft", "RGPDExpress", "Camptocamp", "École Polytechnique de Sousse"],
      winner: "Ratiscrum V3",
    },
    artifact: {
      type: "flip",
      title: T("Vrai ou faux ? Retournez pour vérifier", "True or false? Flip to check", "صحيح أم زائف؟ اقلب للتحقق"),
      cards: [
        {
          front: T("« Le climat a toujours changé, donc ce n'est pas nous. »", "\"The climate has always changed, so it's not us.\"", "«المناخ تغيّر دائمًا، إذن لسنا السبب.»"),
          back: T("FAUX. Il a changé, mais jamais aussi vite ; l'influence humaine est « sans équivoque » (GIEC).", "FALSE. It changed, but never this fast; human influence is \"unequivocal\" (IPCC).", "زائف. لقد تغيّر، لكن ليس بهذه السرعة أبدًا؛ التأثير البشري «لا لبس فيه» (الهيئة الحكومية الدولية)."),
        },
        {
          front: T("« 2023 a été l'année la plus chaude jamais mesurée. »", "\"2023 was the hottest year ever measured.\"", "«كان عام 2023 الأشد حرارة على الإطلاق.»"),
          back: T("VRAI… jusqu'à ce que 2024 le dépasse.", "TRUE… until 2024 beat it.", "صحيح… إلى أن تجاوزه عام 2024."),
        },
        {
          front: T("« Une image très réaliste est forcément une vraie photo. »", "\"A very realistic image must be a real photo.\"", "«الصورة الواقعية جدًا هي بالضرورة صورة حقيقية.»"),
          back: T("FAUX. Vérifiez la source, l'auteur, la date, et cherchez l'image ailleurs.", "FALSE. Check the source, author, date, and search for the image elsewhere.", "زائف. تحقّق من المصدر والمؤلف والتاريخ، وابحث عن الصورة في مكان آخر."),
        },
      ],
    },
    sources: [wiki("Mistral_AI"), wiki("AI_Safety_Summit_2023"), wiki("Exagamglogene_autotemcel")],
  },
  {
    year: 2024,
    wing: "past",
    title: T("Les Nobel de l'IA", "AI's Nobel Year", "عام نوبل للذكاء الاصطناعي"),
    tagline: T(
      "Deux prix Nobel pour l'IA, une loi européenne, des Jeux pour tous, et un océan qui chauffe.",
      "Two Nobel Prizes for AI, a European law, Games for all, and a warming ocean.",
      "جائزتا نوبل للذكاء الاصطناعي، وقانون أوروبي، وألعاب للجميع، ومحيط يزداد حرارة.",
    ),
    intro: T(
      "Vous êtes sous l'eau. La Nuit de l'Info de 2024 demandait : « Et si l'océan était un corps humain ? » Cette année-là, l'océan bat des records de chaleur et 2024 devient la première année civile au-dessus de +1,5 °C. Mais à Stockholm, deux prix Nobel saluent l'IA ; à Paris, les Jeux olympiques et paralympiques rassemblent le monde, et Notre-Dame rouvre ses portes.",
      "You are underwater. The 2024 Night of Info asked: \"What if the ocean were a human body?\" That year the ocean breaks heat records and 2024 becomes the first calendar year above +1.5°C. But in Stockholm, two Nobel Prizes honour AI; in Paris, the Olympic and Paralympic Games bring the world together, and Notre-Dame reopens its doors.",
      "أنت تحت الماء. سألت ليلة المعلوماتية عام 2024: «ماذا لو كان المحيط جسدًا بشريًا؟» في ذلك العام، يحطم المحيط أرقامًا قياسية في الحرارة ويصبح 2024 أول عام تقويمي يتجاوز +1.5 درجة. لكن في ستوكهولم، تكرّم جائزتا نوبل الذكاء الاصطناعي؛ وفي باريس، تجمع الألعاب الأولمبية والبارالمبية العالم، وتعيد نوتردام فتح أبوابها.",
    ),
    palette: { bg: ["#011627", "#053b5e"], accent: "#2ec4ff", accent2: "#ffd166", ink: "#eaf8ff" },
    scene: { kind: "waves" },
    exhibits: [
      {
        kind: "ai",
        date: "octobre 2024",
        title: T("Deux Nobel pour l'IA", "Two Nobels for AI", "جائزتا نوبل للذكاء الاصطناعي"),
        text: T(
          "Physique : John Hopfield et Geoffrey Hinton pour les réseaux de neurones. Chimie : David Baker, Demis Hassabis et John Jumper pour la conception et la prédiction des protéines (AlphaFold).",
          "Physics: John Hopfield and Geoffrey Hinton for neural networks. Chemistry: David Baker, Demis Hassabis and John Jumper for protein design and prediction (AlphaFold).",
          "الفيزياء: جون هوبفيلد وجيفري هينتون عن الشبكات العصبية. الكيمياء: ديفيد بيكر وديميس هاسابيس وجون جمبر عن تصميم البروتينات والتنبؤ ببنيتها (ألفا فولد).",
        ),
      },
      {
        kind: "society",
        date: "1ᵉʳ août 2024",
        title: T("L'AI Act européen", "The European AI Act", "قانون الذكاء الاصطناعي الأوروبي"),
        text: T(
          "La première grande loi sur l'IA entre en vigueur : elle classe les usages par niveau de risque et interdit certaines pratiques, comme la notation sociale.",
          "The first major AI law enters into force: it ranks uses by risk level and bans some practices, such as social scoring.",
          "يدخل أول قانون كبير للذكاء الاصطناعي حيّز التنفيذ: يصنّف الاستخدامات حسب مستوى المخاطر ويحظر بعض الممارسات، مثل التنقيط الاجتماعي.",
        ),
      },
      {
        kind: "culture",
        date: "été 2024",
        title: T("Paris 2024", "Paris 2024", "باريس 2024"),
        text: T(
          "Les Jeux olympiques et paralympiques font de l'accessibilité un sujet national. En décembre, Notre-Dame, reconstruite en cinq ans, rouvre.",
          "The Olympic and Paralympic Games make accessibility a national topic. In December, Notre-Dame, rebuilt in five years, reopens.",
          "تجعل الألعاب الأولمبية والبارالمبية إتاحة الوصول قضية وطنية. وفي ديسمبر، تعيد نوتردام، التي أُعيد بناؤها في خمس سنوات، فتح أبوابها.",
        ),
      },
      {
        kind: "planet",
        date: "2024",
        title: T("Le seuil de +1,5 °C franchi sur un an", "+1.5°C crossed over a year", "تجاوز عتبة +1.5 درجة على مدى عام"),
        text: T(
          "Selon Copernicus, 2024 est la première année civile au-dessus de +1,5 °C par rapport à l'ère préindustrielle. Un avertissement, pas encore l'échec de l'Accord de Paris, qui se mesure sur vingt ans.",
          "According to Copernicus, 2024 is the first calendar year above +1.5°C versus pre-industrial times. A warning, not yet the failure of the Paris Agreement, which is measured over twenty years.",
          "وفقًا لكوبرنيكوس، 2024 هو أول عام تقويمي يتجاوز +1.5 درجة مقارنة بما قبل الثورة الصناعية. إنذار، وليس بعدُ فشلًا لاتفاق باريس الذي يُقاس على مدى عشرين عامًا.",
        ),
      },
    ],
    n2i: {
      edition: 18,
      theme: T("Et si l'océan était un corps humain ?", "What if the ocean were a human body?", "ماذا لو كان المحيط جسدًا بشريًا؟"),
      original: "Et si l'océan était un corps humain ?",
      night: "5 déc. 16h39 → 6 déc. 8h04",
      stats: { participants: 6027, teams: 904, hubs: 72, schools: 160, challenges: 44, partners: 40 },
      partners: ["MAIF", "CGI", "Capgemini", "Sopra Steria", "Zenika", "3DS Outscale", "AFIA", "La French Tech"],
      winner: "BDC (Grenoble)",
    },
    artifact: {
      type: "quiz",
      q: T(
        "Dans « l'océan-corps », quel organe joue le rôle des poumons de la planète ?",
        "In the \"ocean-body\", what plays the role of the planet's lungs?",
        "في «المحيط-الجسد»، ما الذي يؤدي دور رئتَي الكوكب؟",
      ),
      options: [
        T("Les récifs coralliens", "Coral reefs", "الشعاب المرجانية"),
        T("Le phytoplancton", "Phytoplankton", "العوالق النباتية"),
        T("Les baleines", "Whales", "الحيتان"),
        T("Les courants marins", "Ocean currents", "التيارات البحرية"),
      ],
      answer: 1,
      explain: T(
        "Le phytoplancton produit environ la moitié de l'oxygène de la Terre. Les courants, eux, seraient la circulation sanguine.",
        "Phytoplankton produces about half of Earth's oxygen. The currents would be the blood circulation.",
        "تنتج العوالق النباتية نحو نصف أكسجين الأرض. أما التيارات فستكون الدورة الدموية.",
      ),
    },
    sources: [wiki("2024_Nobel_Prize_in_Physics"), wiki("Artificial_Intelligence_Act"), wiki("2024_Summer_Olympics")],
  },
  {
    year: 2025,
    wing: "past",
    title: T("Le Village résistant", "The Resistant Village", "القرية الصامدة"),
    tagline: T(
      "L'IA apprend à raisonner, l'Europe parle souveraineté, et les écoles résistent aux géants.",
      "AI learns to reason, Europe talks sovereignty, and schools stand up to the giants.",
      "الذكاء الاصطناعي يتعلّم الاستدلال، وأوروبا تتحدث عن السيادة، والمدارس تصمد أمام العمالقة.",
    ),
    intro: T(
      "Un petit village d'irréductibles, entouré de gratte-ciel. C'est l'image qu'a choisie la Nuit de l'Info 2025 pour défendre un numérique inclusif, responsable et durable dans les écoles. Cette année-là, un modèle open source chinois secoue la Bourse, Paris accueille un sommet mondial sur l'IA, la fin de Windows 10 pousse des millions de PC vers Linux… et une équipe de Nouakchott remporte le défi national.",
      "A small village of indomitables, surrounded by skyscrapers. That's the image the 2025 Night of Info chose to defend inclusive, responsible and sustainable digital tech in schools. That year, a Chinese open model shakes the stock market, Paris hosts a global AI summit, the end of Windows 10 pushes millions of PCs toward Linux… and a team from Nouakchott wins the national challenge.",
      "قرية صغيرة من الصامدين، تحيط بها ناطحات السحاب. هذه هي الصورة التي اختارتها ليلة المعلوماتية 2025 للدفاع عن رقمي شامل ومسؤول ومستدام في المدارس. في ذلك العام، يهزّ نموذج صيني مفتوح المصدر البورصة، وتستضيف باريس قمة عالمية للذكاء الاصطناعي، وتدفع نهاية ويندوز 10 ملايين الحواسيب نحو لينكس… ويفوز فريق من نواكشوط بالتحدي الوطني.",
    ),
    palette: { bg: ["#0a1405", "#22380f"], accent: "#a3e635", accent2: "#fbbf24", ink: "#f7ffe8" },
    scene: { kind: "grid" },
    exhibits: [
      {
        kind: "ai",
        date: "janvier 2025",
        title: T("Les IA qui raisonnent", "AIs that reason", "ذكاء اصطناعي يستدل"),
        text: T(
          "Les modèles « de raisonnement » réfléchissent étape par étape. DeepSeek-R1, publié en poids ouverts, montre qu'on peut rivaliser avec les géants pour bien moins cher.",
          "\"Reasoning\" models think step by step. DeepSeek-R1, released with open weights, shows you can rival the giants for far less.",
          "نماذج «الاستدلال» تفكّر خطوة بخطوة. ويُظهر DeepSeek-R1، المنشور بأوزان مفتوحة، أنه يمكن منافسة العمالقة بتكلفة أقل بكثير.",
        ),
      },
      {
        kind: "society",
        date: "février 2025",
        title: T("Le Sommet pour l'action sur l'IA", "The AI Action Summit", "قمة العمل بشأن الذكاء الاصطناعي"),
        text: T(
          "Paris réunit des dizaines de pays autour d'une IA « ouverte, inclusive et durable ». La souveraineté numérique devient un mot du quotidien.",
          "Paris gathers dozens of countries around \"open, inclusive and sustainable\" AI. Digital sovereignty becomes an everyday word.",
          "تجمع باريس عشرات الدول حول ذكاء اصطناعي «مفتوح وشامل ومستدام». تصبح السيادة الرقمية كلمة يومية.",
        ),
      },
      {
        kind: "tech",
        date: "14 octobre 2025",
        title: T("La fin de Windows 10", "The end of Windows 10", "نهاية ويندوز 10"),
        text: T(
          "Des centaines de millions de PC encore fonctionnels risquent la poubelle. Écoles et associations les sauvent en installant Linux : exactement l'esprit du village résistant.",
          "Hundreds of millions of working PCs risk the bin. Schools and associations save them by installing Linux: exactly the spirit of the resistant village.",
          "مئات الملايين من الحواسيب التي لا تزال تعمل مهدّدة بالرمي. تنقذها المدارس والجمعيات بتثبيت لينكس: هذه بالضبط روح القرية الصامدة.",
        ),
      },
      {
        kind: "health",
        date: "mai 2025",
        title: T("Une thérapie génique sur mesure", "A tailor-made gene therapy", "علاج جيني مصمَّم حسب الطلب"),
        text: T(
          "Aux États-Unis, un bébé atteint d'une maladie rare reçoit le premier traitement d'édition génétique conçu pour lui seul, en quelques mois.",
          "In the US, a baby with a rare disease receives the first gene-editing treatment designed for him alone, in a few months.",
          "في الولايات المتحدة، يتلقى رضيع مصاب بمرض نادر أول علاج بالتحرير الجيني صُمّم له وحده، في غضون أشهر.",
        ),
      },
    ],
    n2i: {
      edition: 19,
      theme: T(
        "Le Village numérique résistant : comment les établissements scolaires peuvent tenir tête aux Big Tech ?",
        "The resistant digital village: how can schools stand up to Big Tech?",
        "القرية الرقمية الصامدة: كيف يمكن للمؤسسات التعليمية أن تصمد أمام عمالقة التكنولوجيا؟",
      ),
      original: "Le Village Numérique Résistant : Comment les établissements scolaires peuvent tenir tête aux Big Tech ?",
      night: "4 déc. 16h34 → 5 déc. 8h04",
      stats: { participants: 6177, teams: 903, hubs: 79, schools: 175, challenges: 42, partners: 39 },
      partners: ["AI4Good", "Capgemini", "Sopra Steria", "Decathlon Digital", "NEVERHACK", "Numérique Essentiel", "Epitech", "42 Lyon"],
      winner: "Siraj (SupNum, Nouakchott)",
    },
    artifact: {
      type: "compare",
      title: T("Un PC de 2015, deux destins", "A 2015 PC, two fates", "حاسوب من 2015، ومصيران"),
      beforeLabel: T("Jeté", "Thrown away", "مرمي"),
      afterLabel: T("Résistant", "Resistant", "صامد"),
      before: T(
        "« Incompatible ». Il rejoint des millions de tonnes de déchets électroniques, et l'école rachète du matériel neuf.",
        "\"Incompatible\". It joins millions of tonnes of e-waste, and the school buys new hardware.",
        "«غير متوافق». ينضم إلى ملايين الأطنان من النفايات الإلكترونية، وتشتري المدرسة أجهزة جديدة.",
      ),
      after: T(
        "Un Linux léger, des logiciels libres, et des élèves qui apprennent à réparer : il repart pour cinq ans de cours.",
        "A lightweight Linux, free software, and students learning to repair: it's good for five more years of lessons.",
        "نظام لينكس خفيف، وبرمجيات حرة، وتلاميذ يتعلّمون الإصلاح: ينطلق لخمس سنوات أخرى من الدروس.",
      ),
    },
    sources: [wiki("DeepSeek"), wiki("AI_Action_Summit"), wiki("Windows_10")],
  },
  {
    year: 2026,
    wing: "past",
    title: T("La Vingtième Nuit", "The Twentieth Night", "الليلة العشرون"),
    tagline: T(
      "Des humains retournent autour de la Lune ; les IA deviennent des agents ; un portail s'ouvre.",
      "Humans return around the Moon; AIs become agents; a portal opens.",
      "البشر يعودون إلى مدار القمر، والذكاء الاصطناعي يصبح وكلاء، وبوابة تنفتح.",
    ),
    intro: T(
      "Vous êtes revenu au point de départ. En avril 2026, quatre astronautes d'Artemis II font le tour de la Lune, une première depuis 1972. Les IA ne se contentent plus de répondre : elles agissent, et l'Europe applique sa loi sur l'IA. Ce soir, 3 décembre à 16h39, la 20ᵉ Nuit de l'Info commence, et quelqu'un tape un prompt au hasard…",
      "You're back where it began. In April 2026, the four Artemis II astronauts loop around the Moon, a first since 1972. AIs no longer just answer: they act, and Europe applies its AI law. Tonight, 3 December at 16:39, the 20th Night of Info begins, and someone types a random prompt…",
      "لقد عدتَ إلى نقطة البداية. في أبريل 2026، يدور رواد أرتميس 2 الأربعة حول القمر، لأول مرة منذ 1972. لم يعد الذكاء الاصطناعي يكتفي بالإجابة: صار يتصرّف، وتطبّق أوروبا قانونها للذكاء الاصطناعي. الليلة، 3 ديسمبر عند 16:39، تبدأ ليلة المعلوماتية العشرون، ويكتب أحدهم أمرًا عشوائيًا…",
    ),
    palette: { bg: ["#06092a", "#16205e"], accent: "#ffd23f", accent2: "#7ef9ff", ink: "#fffbea" },
    scene: { kind: "starfield", density: 1.4 },
    exhibits: [
      {
        kind: "space",
        date: "avril 2026",
        title: T("Artemis II", "Artemis II", "أرتميس 2"),
        text: T(
          "Reid Wiseman, Victor Glover, Christina Koch et le Canadien Jeremy Hansen survolent la Lune : premier équipage au-delà de l'orbite terrestre depuis Apollo 17.",
          "Reid Wiseman, Victor Glover, Christina Koch and Canada's Jeremy Hansen fly around the Moon: the first crew beyond Earth orbit since Apollo 17.",
          "ريد وايزمان وفيكتور غلوفر وكريستينا كوك والكندي جيريمي هانسن يحلّقون حول القمر: أول طاقم يتجاوز مدار الأرض منذ أبولو 17.",
        ),
      },
      {
        kind: "ai",
        date: "2026",
        title: T("L'ère des agents", "The age of agents", "عصر الوكلاء"),
        text: T(
          "Les assistants exécutent des tâches en plusieurs étapes : coder, chercher, réserver, corriger. La question n'est plus « que sait l'IA ? » mais « que doit-on la laisser faire ? »",
          "Assistants carry out multi-step tasks: coding, researching, booking, fixing. The question is no longer \"what does AI know?\" but \"what should we let it do?\"",
          "تنفّذ المساعدات مهامّ متعددة الخطوات: البرمجة، البحث، الحجز، التصحيح. لم يعد السؤال «ماذا يعرف الذكاء الاصطناعي؟» بل «ماذا يجب أن نسمح له بفعله؟»",
        ),
      },
      {
        kind: "society",
        date: "août 2026",
        title: T("L'AI Act s'applique", "The AI Act applies", "تطبيق قانون الذكاء الاصطناعي"),
        text: T(
          "La plupart des obligations européennes deviennent applicables : transparence des contenus générés, règles pour les systèmes à haut risque.",
          "Most European obligations become applicable: transparency for generated content, rules for high-risk systems.",
          "تصبح معظم الالتزامات الأوروبية سارية: الشفافية في المحتوى المولَّد، وقواعد للأنظمة عالية المخاطر.",
        ),
      },
      {
        kind: "culture",
        date: "février & juin–juillet 2026",
        title: T("Le monde joue ensemble", "The world plays together", "العالم يلعب معًا"),
        text: T(
          "Jeux d'hiver de Milan-Cortina, puis première Coupe du monde de football à 48 équipes, organisée par trois pays d'Amérique du Nord.",
          "The Milan-Cortina Winter Games, then the first 48-team football World Cup, hosted by three North American countries.",
          "ألعاب ميلانو-كورتينا الشتوية، ثم أول كأس عالم لكرة القدم بمشاركة 48 منتخبًا، تستضيفها ثلاث دول في أمريكا الشمالية.",
        ),
      },
    ],
    n2i: {
      edition: 20,
      theme: T(
        "20ᵉ édition : trois sujets, dont « votre musée des réussites de l'Humanité »",
        "20th edition: three subjects, including \"your museum of humanity's achievements\"",
        "الدورة العشرون: ثلاثة مواضيع، منها «متحفك لإنجازات البشرية»",
      ),
      original: "La Nuit de l'Info 2026… « la 20ème édition » !",
      night: "3 déc. 16h39 → 4 déc. 8h01",
    },
    artifact: {
      type: "dial",
      title: T("Le cadran du prompt", "The prompt dial", "قرص الأمر"),
      hint: T(
        "Tournez le cadran jusqu'à 2046 pour revivre le saut dans le temps.",
        "Turn the dial to 2046 to relive the jump through time.",
        "أدِر القرص حتى 2046 لتعيش القفزة عبر الزمن من جديد.",
      ),
      done: T(
        "2046 atteint. Le portail vers l'aile des Souvenirs du Futur est ouvert.",
        "2046 reached. The portal to the Wing of Future Memories is open.",
        "تم بلوغ 2046. البوابة نحو جناح ذكريات المستقبل مفتوحة.",
      ),
    },
    sources: [wiki("Artemis_II"), wiki("Artificial_Intelligence_Act"), wiki("2026_FIFA_World_Cup")],
  },
];
