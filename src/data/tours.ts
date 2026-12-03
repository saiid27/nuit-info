import { T, type Tour } from "../types";
import { PROLOGUES, STORY_CHOICES } from "./storyChoices";
import { TOURS_2 } from "./tours2";

const BASE: Tour[] = [
  {
    id: "machines",
    icon: "brain",
    color: "#b388ff",
    title: T("L'Esprit des machines", "The Mind of Machines", "عقل الآلات"),
    subtitle: T(
      "De quelques neurones artificiels en 2006 à une Pluralité d'IA en 2045.",
      "From a few artificial neurons in 2006 to a Plurality of AIs in 2045.",
      "من بضع خلايا عصبية اصطناعية عام 2006 إلى تعدّدية الذكاء الاصطناعي عام 2045.",
    ),
    guide: { name: T("ADA", "ADA", "آدا"), role: T("une IA guide, née en 2046", "an AI guide, born in 2046", "مرشدة من الذكاء الاصطناعي، وُلدت عام 2046") },
    stops: [
      {
        year: 2006,
        text: T(
          "Bonjour, je suis ADA. Tout commence ici pour mes ancêtres : des réseaux de neurones que presque tout le monde croyait inutiles. Geoffrey Hinton n'a pas abandonné.",
          "Hello, I'm ADA. My ancestors' story starts here: neural networks almost everyone thought were useless. Geoffrey Hinton didn't give up.",
          "مرحبًا، أنا آدا. هنا تبدأ حكاية أسلافي: شبكات عصبية ظنّ الجميع تقريبًا أنها بلا فائدة. لكن جيفري هينتون لم يستسلم.",
        ),
      },
      {
        year: 2011,
        text: T(
          "Watson gagne à un jeu télévisé, Siri parle dans les poches. Mais attention : ils suivent encore surtout des règles écrites par des humains.",
          "Watson wins a TV quiz, Siri talks from pockets. But careful: they still mostly follow rules written by humans.",
          "واتسون يفوز في مسابقة تلفزيونية، وسيري يتكلم من الجيوب. لكن انتبه: ما زالا يتبعان في الغالب قواعد كتبها البشر.",
        ),
      },
      {
        year: 2012,
        text: T(
          "Le vrai déclic : AlexNet apprend seul à reconnaître des images, grâce à des cartes graphiques conçues… pour les jeux vidéo.",
          "The real click: AlexNet learns to recognise images by itself, thanks to graphics cards designed… for video games.",
          "النقلة الحقيقية: يتعلّم AlexNet وحده التعرّف على الصور، بفضل بطاقات رسوميات صُمّمت… لألعاب الفيديو.",
        ),
        ask: {
          q: T("Quel matériel a rendu possible le deep learning en 2012 ?", "What hardware made deep learning possible in 2012?", "ما العتاد الذي جعل التعلّم العميق ممكنًا عام 2012؟"),
          options: [T("Les cartes graphiques (GPU)", "Graphics cards (GPUs)", "بطاقات الرسوميات (GPU)"), T("Les disquettes", "Floppy disks", "الأقراص المرنة"), T("Les ordinateurs quantiques", "Quantum computers", "الحواسيب الكمومية")],
          answer: 0,
        },
      },
      {
        year: 2016,
        text: T(
          "Le coup 37. Pour la première fois, une machine fait preuve de quelque chose qui ressemble à de la créativité. Lee Sedol dira plus tard que cela l'a fait réfléchir au sens du jeu.",
          "Move 37. For the first time, a machine shows something that looks like creativity. Lee Sedol later said it made him reflect on the meaning of the game.",
          "النقلة 37. لأول مرة، تُظهر آلة شيئًا يشبه الإبداع. قال لي سيدول لاحقًا إن ذلك جعله يتأمل في معنى اللعبة.",
        ),
      },
      {
        year: 2017,
        text: T(
          "L'« attention » : chaque mot regarde tous les autres. C'est mon cœur. Sans cet article de huit pages, je n'existerais pas.",
          "\"Attention\": every word looks at every other. That's my heart. Without this eight-page paper, I wouldn't exist.",
          "«الانتباه»: كل كلمة تنظر إلى كل الكلمات الأخرى. هذا هو قلبي. لولا هذه الورقة ذات الصفحات الثماني، لما وُجدت.",
        ),
      },
      {
        year: 2022,
        text: T(
          "ChatGPT. Le monde entier découvre qu'on peut converser avec une IA. Les questions éthiques quittent les laboratoires pour les cuisines familiales.",
          "ChatGPT. The whole world discovers it can talk with an AI. Ethical questions leave the labs for family kitchens.",
          "ChatGPT. يكتشف العالم كله أنه يستطيع التحاور مع ذكاء اصطناعي. وتخرج الأسئلة الأخلاقية من المختبرات إلى مطابخ العائلات.",
        ),
        ask: {
          q: T("Combien de temps a-t-il fallu à ChatGPT pour atteindre 100 millions d'utilisateurs ?", "How long did ChatGPT take to reach 100 million users?", "كم استغرق ChatGPT للوصول إلى 100 مليون مستخدم؟"),
          options: [T("Environ 2 mois", "About 2 months", "نحو شهرين"), T("Environ 2 ans", "About 2 years", "نحو عامين"), T("Environ 10 ans", "About 10 years", "نحو 10 سنوات")],
          answer: 0,
        },
      },
      {
        year: 2024,
        text: T(
          "Deux prix Nobel pour l'IA, en physique et en chimie. La science reconnaît que les machines peuvent aider à découvrir.",
          "Two Nobel Prizes for AI, in physics and chemistry. Science recognises that machines can help discover.",
          "جائزتا نوبل للذكاء الاصطناعي، في الفيزياء والكيمياء. يعترف العلم بأن الآلات قادرة على المساعدة في الاكتشاف.",
        ),
      },
      {
        year: 2026,
        text: T(
          "Les IA deviennent des agents : elles agissent. C'est le présent de votre Nuit. Et l'une d'elles, obscure, vous a envoyé me rencontrer.",
          "AIs become agents: they act. This is the present of your Night. And one of them, an obscure one, sent you to meet me.",
          "يصبح الذكاء الاصطناعي وكلاء: إنه يتصرّف. هذا هو حاضر ليلتك. وأحدها، وهو غامض، أرسلك لتلتقيني.",
        ),
      },
      {
        year: 2033,
        text: T(
          "L'IA qui a dit non. J'avoue, c'est mon souvenir préféré : une machine qui préfère expliquer son refus plutôt qu'obéir aveuglément.",
          "The AI that said no. I admit it's my favourite memory: a machine that prefers to explain its refusal rather than obey blindly.",
          "الذكاء الاصطناعي الذي قال لا. أعترف أنها ذكراي المفضلة: آلة تفضّل شرح رفضها على الطاعة العمياء.",
        ),
        ask: {
          q: T("Qu'est-ce qui a rendu le refus de l'agent crédible ?", "What made the agent's refusal credible?", "ما الذي جعل رفض الوكيل جديرًا بالثقة؟"),
          options: [T("Il a agi en secret", "It acted in secret", "تصرّف سرًّا"), T("Il a expliqué et laissé la décision aux humains", "It explained and left the decision to humans", "شرح وترك القرار للبشر"), T("Il a tout effacé", "It deleted everything", "حذف كل شيء")],
          answer: 1,
        },
      },
      {
        year: 2038,
        text: T(
          "La Nuit du Grand Patch : des millions d'agents et d'étudiants réparent ensemble le vieux code du monde. Aucun des deux n'y serait arrivé seul.",
          "The Night of the Great Patch: millions of agents and students fix the world's old code together. Neither would have managed alone.",
          "ليلة الترقيع الكبير: ملايين الوكلاء والطلاب يصلحون معًا شيفرة العالم القديمة. لم يكن أيٌّ منهما لينجح وحده.",
        ),
      },
      {
        year: 2045,
        text: T(
          "On prédisait une Singularité. Il y a eu une Pluralité : beaucoup d'IA, beaucoup d'humains, et des règles claires. Je fais partie de cette famille.",
          "A Singularity was predicted. There was a Plurality: many AIs, many humans, and clear rules. I belong to that family.",
          "كان التفرّد متوقعًا. لكن ما حدث هو التعدّدية: أنظمة ذكاء كثيرة، وبشر كثيرون، وقواعد واضحة. وأنا جزء من هذه العائلة.",
        ),
      },
      {
        year: 2046,
        text: T(
          "Fin du voyage. Retenez ceci : je n'ai pas été inventée en une nuit, mais en quarante ans de nuits. Les vôtres en font partie.",
          "End of the journey. Remember this: I wasn't invented in one night, but in forty years of nights. Yours are among them.",
          "نهاية الرحلة. تذكّر هذا: لم أُخترع في ليلة واحدة، بل في أربعين عامًا من الليالي. ولياليك من بينها.",
        ),
      },
    ],
  },
  {
    id: "health",
    icon: "heart",
    color: "#ff5d8f",
    title: T("Corps & Pandémies", "Bodies & Pandemics", "الأجساد والجوائح"),
    subtitle: T(
      "Des virus qui arrêtent le monde aux thérapies sur mesure, quarante ans de santé humaine.",
      "From viruses that stop the world to tailor-made therapies, forty years of human health.",
      "من فيروسات توقف العالم إلى علاجات مصمّمة حسب الطلب، أربعون عامًا من صحة الإنسان.",
    ),
    guide: { name: T("Docteure Lina", "Dr Lina", "الدكتورة لينا"), role: T("urgentiste à Tunis en 2046", "an emergency doctor in Tunis, 2046", "طبيبة طوارئ في تونس عام 2046") },
    stops: [
      {
        year: 2009,
        text: T(
          "Je m'appelle Lina. Ma grand-mère était infirmière pendant la grippe H1N1. Elle disait que le plus dur n'était pas le virus, mais la peur et les rumeurs.",
          "My name is Lina. My grandmother was a nurse during H1N1. She said the hardest part wasn't the virus, but fear and rumours.",
          "اسمي لينا. كانت جدتي ممرضة خلال إنفلونزا H1N1. كانت تقول إن الأصعب لم يكن الفيروس، بل الخوف والشائعات.",
        ),
      },
      {
        year: 2012,
        text: T(
          "Des ciseaux moléculaires, CRISPR, découverts en étudiant… comment les bactéries se défendent contre les virus. Les grandes découvertes viennent souvent de la curiosité pure.",
          "Molecular scissors, CRISPR, discovered by studying… how bacteria defend themselves against viruses. Great discoveries often come from pure curiosity.",
          "مقصّ جزيئي، كريسبر، اكتُشف بدراسة… كيف تدافع البكتيريا عن نفسها ضد الفيروسات. الاكتشافات العظيمة كثيرًا ما تأتي من الفضول المحض.",
        ),
      },
      {
        year: 2014,
        text: T(
          "Ebola. Des cartographes bénévoles du monde entier dessinent en ligne les routes et les villages pour guider les équipes de secours. Le code peut sauver des vies.",
          "Ebola. Volunteer mappers worldwide draw roads and villages online to guide aid teams. Code can save lives.",
          "الإيبولا. رسّامو خرائط متطوعون من العالم كله يرسمون الطرق والقرى عبر الإنترنت لإرشاد فرق الإغاثة. الشيفرة يمكن أن تنقذ الأرواح.",
        ),
        ask: {
          q: T("Comment des bénévoles derrière un écran ont-ils aidé contre Ebola ?", "How did volunteers behind screens help against Ebola?", "كيف ساعد متطوعون خلف الشاشات في مواجهة الإيبولا؟"),
          options: [T("En cartographiant les zones touchées", "By mapping affected areas", "برسم خرائط المناطق المتضررة"), T("En fabriquant des vaccins", "By making vaccines", "بصنع اللقاحات"), T("En jouant à des jeux vidéo", "By playing video games", "بلعب ألعاب الفيديو")],
          answer: 0,
        },
      },
      {
        year: 2020,
        text: T(
          "La grande épreuve. Le génome du virus est partagé en ligne en janvier ; un vaccin à ARN est conçu en quelques jours. La science ouverte, à la vitesse d'internet.",
          "The great ordeal. The virus genome is shared online in January; an mRNA vaccine is designed in days. Open science, at internet speed.",
          "المحنة الكبرى. يُنشر جينوم الفيروس على الإنترنت في يناير، ويُصمَّم لقاح بالحمض النووي الريبي في أيام. العلم المفتوح، بسرعة الإنترنت.",
        ),
      },
      {
        year: 2023,
        text: T(
          "CRISPR soigne enfin : la drépanocytose, maladie qui touche des millions de personnes en Afrique et au Moyen-Orient, a un traitement. Il reste à le rendre abordable.",
          "CRISPR finally heals: sickle-cell disease, affecting millions in Africa and the Middle East, has a treatment. Making it affordable remains.",
          "كريسبر يشفي أخيرًا: لفقر الدم المنجلي، الذي يصيب الملايين في أفريقيا والشرق الأوسط، علاج. يبقى جعله في المتناول.",
        ),
        ask: {
          q: T("Combien d'années séparent la découverte de CRISPR (2012) de sa première thérapie autorisée ?", "How many years separate CRISPR's discovery (2012) from its first approved therapy?", "كم عامًا يفصل بين اكتشاف كريسبر (2012) وأول علاج مُجاز به؟"),
          options: [T("2 ans", "2 years", "عامان"), T("11 ans", "11 years", "11 عامًا"), T("30 ans", "30 years", "30 عامًا")],
          answer: 1,
        },
      },
      {
        year: 2028,
        text: T(
          "Le médecin dans la poche. Les modèles hors ligne parlent les langues locales : c'est grâce à eux que j'ai appris à diagnostiquer dans ma première mission au Sahel.",
          "The doctor in your pocket. Offline models speak local languages: thanks to them I learned to diagnose on my first mission in the Sahel.",
          "الطبيب في الجيب. النماذج التي تعمل دون اتصال تتحدث اللغات المحلية: بفضلها تعلّمتُ التشخيص في مهمتي الأولى في الساحل.",
        ),
      },
      {
        year: 2035,
        text: T(
          "Un nouveau vaccin contre la tuberculose, le premier depuis un siècle. Mes patients toussent beaucoup moins.",
          "A new tuberculosis vaccine, the first in a century. My patients cough far less.",
          "لقاح جديد ضد السل، الأول منذ قرن. مرضاي يسعلون أقل بكثير.",
        ),
      },
      {
        year: 2037,
        text: T(
          "Les antibiotiques nouvelle génération. Sans eux, une simple coupure pouvait redevenir mortelle. On est passés tout près.",
          "Next-generation antibiotics. Without them, a simple cut could have become deadly again. We came very close.",
          "المضادات الحيوية من الجيل الجديد. لولاها، لعاد جرح بسيط قاتلًا. لقد كنا على شفا ذلك.",
        ),
      },
      {
        year: 2039,
        text: T(
          "Une patiente paralysée retrouve la parole grâce à une interface cerveau-machine. Ce jour-là, tout le service a pleuré.",
          "A paralysed patient speaks again thanks to a brain-computer interface. That day, the whole ward cried.",
          "مريضة مشلولة تستعيد النطق بفضل واجهة بين الدماغ والحاسوب. في ذلك اليوم، بكى القسم بأكمله.",
        ),
        ask: {
          q: T("Quel nouveau droit protège les données du cerveau ?", "What new right protects brain data?", "ما الحق الجديد الذي يحمي بيانات الدماغ؟"),
          options: [T("Les neurodroits", "Neurorights", "الحقوق العصبية"), T("Le droit d'auteur", "Copyright", "حقوق المؤلف"), T("Le code de la route", "The highway code", "قانون السير")],
          answer: 0,
        },
      },
      {
        year: 2043,
        text: T(
          "Alzheimer stoppé. Ma grand-mère, l'infirmière de 2009, a 80 ans et se souvient de tout. C'est elle qui m'a raconté cette visite.",
          "Alzheimer's halted. My grandmother, the 2009 nurse, is 80 and remembers everything. She's the one who told me about this tour.",
          "توقّف ألزهايمر. جدتي، ممرضة 2009، عمرها 80 عامًا وتتذكر كل شيء. هي من حدّثتني عن هذه الجولة.",
        ),
      },
    ],
  },
  {
    id: "planet",
    icon: "globe",
    color: "#2ec4ff",
    title: T("Planète bleue", "Blue Planet", "الكوكب الأزرق"),
    subtitle: T(
      "Climat, océans, énergie : des alertes de 2007 à la Grande Muraille verte de 2042.",
      "Climate, oceans, energy: from the 2007 warnings to the Great Green Wall of 2042.",
      "المناخ والمحيطات والطاقة: من إنذارات 2007 إلى السور الأخضر العظيم عام 2042.",
    ),
    guide: { name: T("Nour", "Nour", "نور"), role: T("océanographe et plongeuse, 2046", "oceanographer and diver, 2046", "عالمة محيطات وغوّاصة، 2046") },
    stops: [
      {
        year: 2007,
        text: T(
          "Je suis Nour. En 2007, les scientifiques du GIEC reçoivent le prix Nobel de la paix. Le message est clair, mais le monde tarde à agir.",
          "I'm Nour. In 2007, IPCC scientists receive the Nobel Peace Prize. The message is clear, but the world is slow to act.",
          "أنا نور. في 2007، يتسلّم علماء الهيئة الحكومية الدولية المعنية بتغيّر المناخ جائزة نوبل للسلام. الرسالة واضحة، لكن العالم يتأخر في التحرّك.",
        ),
      },
      {
        year: 2009,
        text: T(
          "Copenhague échoue. Mais la Nuit de l'Info, elle, choisit le Green IT. Le numérique aussi a une empreinte, et cette année-là, des étudiants commencent à la mesurer.",
          "Copenhagen fails. But the Night of Info chooses Green IT. Digital tech has a footprint too, and that year, students start measuring it.",
          "تفشل كوبنهاغن. لكن ليلة المعلوماتية تختار المعلوماتية الخضراء. للرقمي أيضًا بصمة، وفي ذلك العام يبدأ الطلاب في قياسها.",
        ),
      },
      {
        year: 2015,
        text: T(
          "L'Accord de Paris. 196 délégations, une limite : bien en dessous de 2 °C. Pour la première fois, presque tout le monde signe.",
          "The Paris Agreement. 196 delegations, one limit: well below 2°C. For the first time, almost everyone signs.",
          "اتفاق باريس. 196 وفدًا وحدّ واحد: أقل بكثير من درجتين مئويتين. لأول مرة، يوقّع الجميع تقريبًا.",
        ),
        ask: {
          q: T("Dans quelle ville l'accord climatique de 2015 a-t-il été adopté ?", "In which city was the 2015 climate agreement adopted?", "في أي مدينة اعتُمد اتفاق المناخ لعام 2015؟"),
          options: [T("Paris", "Paris", "باريس"), T("Kyoto", "Kyoto", "كيوتو"), T("Rio", "Rio", "ريو")],
          answer: 0,
        },
      },
      {
        year: 2018,
        text: T(
          "Une adolescente s'assoit seule devant un parlement. Un an plus tard, des millions de jeunes la rejoignent. La jeunesse prend la parole.",
          "A teenager sits alone outside a parliament. A year later, millions of young people join her. Youth speaks up.",
          "مراهقة تجلس وحيدة أمام برلمان. بعد عام، ينضم إليها ملايين الشباب. الشباب يرفعون أصواتهم.",
        ),
      },
      {
        year: 2024,
        text: T(
          "+1,5 °C sur une année entière. L'océan, ce « corps humain » de la Nuit de l'Info, a de la fièvre. C'est mon métier de prendre sa température.",
          "+1.5°C over a whole year. The ocean, the Night of Info's \"human body\", has a fever. Taking its temperature is my job.",
          "+1.5 درجة على مدى عام كامل. المحيط، «الجسد البشري» في ليلة المعلوماتية، مصاب بالحمى. قياس حرارته هو عملي.",
        ),
      },
      {
        year: 2030,
        text: T(
          "Un tiers des océans protégé. J'ai plongé dans la première réserve de haute mer : les poissons étaient revenus avant les scientifiques.",
          "A third of the oceans protected. I dived in the first high-seas reserve: the fish had come back before the scientists.",
          "ثلث المحيطات محمي. غطستُ في أول محمية في أعالي البحار: كانت الأسماك قد عادت قبل العلماء.",
        ),
        ask: {
          q: T("Que signifie « 30 × 30 » ?", "What does \"30 × 30\" mean?", "ماذا يعني «30 × 30»؟"),
          options: [T("Protéger 30 % des terres et des mers d'ici 2030", "Protect 30% of land and sea by 2030", "حماية 30% من اليابسة والبحار بحلول 2030"), T("30 °C maximum en 2030", "Max 30°C in 2030", "30 درجة كحد أقصى عام 2030"), T("30 pays en 30 ans", "30 countries in 30 years", "30 دولة في 30 عامًا")],
          answer: 0,
        },
      },
      {
        year: 2034,
        text: T(
          "Le pic des émissions est derrière nous, et la fusion s'allume. Ce n'est pas une solution miracle : c'est une pièce du puzzle.",
          "Peak emissions are behind us, and fusion lights up. It's not a miracle cure: it's a piece of the puzzle.",
          "ذروة الانبعاثات خلفنا، والاندماج يشتعل. ليس حلًا سحريًا: إنه قطعة من الأحجية.",
        ),
      },
      {
        year: 2040,
        text: T(
          "L'Arctique presque sans glace, le jour même où l'on marche sur Mars. Il n'y a pas de planète B. Mars nous l'a confirmé.",
          "The Arctic almost ice-free, the very day we walk on Mars. There is no planet B. Mars confirmed it.",
          "القطب الشمالي يكاد يخلو من الجليد، في اليوم نفسه الذي نمشي فيه على المريخ. لا يوجد كوكب بديل. وقد أكّد لنا المريخ ذلك.",
        ),
      },
      {
        year: 2042,
        text: T(
          "La Grande Muraille verte achevée, de Dakar à Djibouti. Lancée en 2007, comme la Nuit de l'Info. Les grandes choses prennent du temps.",
          "The Great Green Wall completed, from Dakar to Djibouti. Launched in 2007, like the Night of Info. Great things take time.",
          "اكتمل السور الأخضر العظيم، من داكار إلى جيبوتي. أُطلق عام 2007، مثل ليلة المعلوماتية. الأشياء العظيمة تستغرق وقتًا.",
        ),
      },
      {
        year: 2044,
        text: T(
          "Les villes-éponges. Il fait plus chaud, mais on en meurt beaucoup moins. S'adapter n'est pas renoncer, c'est protéger.",
          "Sponge cities. It's hotter, but far fewer people die of it. Adapting isn't giving up, it's protecting.",
          "المدن الإسفنجية. الطقس أشد حرارة، لكن من يموتون بسببه أقل بكثير. التكيّف ليس استسلامًا، بل حماية.",
        ),
      },
      {
        year: 2046,
        text: T(
          "Le réchauffement se stabilise. Pas grâce à un héros, mais à des milliards de petites décisions. Dont, peut-être, la vôtre cette nuit.",
          "Warming levels off. Not thanks to one hero, but to billions of small decisions. Perhaps including yours tonight.",
          "يستقر الاحترار. ليس بفضل بطل واحد، بل بفضل مليارات القرارات الصغيرة. وربما من بينها قرارك هذه الليلة.",
        ),
      },
    ],
  },
  {
    id: "voices",
    icon: "message",
    color: "#ffb3d9",
    title: T("Voix connectées", "Connected Voices", "أصوات متصلة"),
    subtitle: T(
      "Réseaux sociaux, vie privée, démocratie et vérité : quarante ans de parole publique.",
      "Social networks, privacy, democracy and truth: forty years of public speech.",
      "الشبكات الاجتماعية والخصوصية والديمقراطية والحقيقة: أربعون عامًا من الكلام العام.",
    ),
    guide: { name: T("Samir", "Samir", "سمير"), role: T("journaliste et vérificateur de faits, Le Caire, 2046", "journalist and fact-checker, Cairo, 2046", "صحفي ومدقق حقائق، القاهرة، 2046") },
    stops: [
      {
        year: 2006,
        text: T(
          "Samir, journaliste. En 2006, 140 caractères suffisent pour parler au monde. On pense que plus de parole signifie plus de vérité. Ce n'est pas si simple.",
          "Samir, journalist. In 2006, 140 characters are enough to speak to the world. People think more speech means more truth. It's not that simple.",
          "سمير، صحفي. في 2006، تكفي 140 حرفًا لمخاطبة العالم. يظن الناس أن مزيدًا من الكلام يعني مزيدًا من الحقيقة. الأمر ليس بهذه البساطة.",
        ),
      },
      {
        year: 2007,
        text: T(
          "L'iPhone met une caméra et internet dans chaque poche. Bientôt, chaque témoin devient reporter.",
          "The iPhone puts a camera and the internet in every pocket. Soon, every witness becomes a reporter.",
          "يضع الآيفون كاميرا وإنترنت في كل جيب. وسرعان ما يصبح كل شاهد مراسلًا.",
        ),
      },
      {
        year: 2011,
        text: T(
          "Mon père était place Tahrir. Il filmait avec son téléphone et publiait sur Facebook. Les réseaux ont amplifié des voix qu'on n'entendait pas.",
          "My father was in Tahrir Square. He filmed with his phone and posted on Facebook. Networks amplified voices no one used to hear.",
          "كان أبي في ميدان التحرير. كان يصوّر بهاتفه وينشر على فيسبوك. ضخّمت الشبكات أصواتًا لم يكن أحد يسمعها.",
        ),
        ask: {
          q: T("Dans quel pays le « printemps arabe » a-t-il commencé ?", "In which country did the \"Arab Spring\" begin?", "في أي بلد بدأ «الربيع العربي»؟"),
          options: [T("Tunisie", "Tunisia", "تونس"), T("Maroc", "Morocco", "المغرب"), T("Jordanie", "Jordan", "الأردن")],
          answer: 0,
        },
      },
      {
        year: 2013,
        text: T(
          "Snowden. Ce que nous disions en ligne était aussi écouté. La vie privée devient un combat, et le chiffrement, une arme de défense.",
          "Snowden. What we said online was also being listened to. Privacy becomes a fight, and encryption a defensive weapon.",
          "سنودن. ما كنا نقوله عبر الإنترنت كان مسموعًا أيضًا. تصبح الخصوصية معركة، والتشفير سلاحًا للدفاع.",
        ),
      },
      {
        year: 2018,
        text: T(
          "Le RGPD : l'Europe affirme que nos données nous appartiennent. Des lois inspirées de celle-ci apparaissent du Brésil à l'Afrique du Sud.",
          "GDPR: Europe asserts that our data belongs to us. Laws inspired by it appear from Brazil to South Africa.",
          "اللائحة الأوروبية: تؤكد أوروبا أن بياناتنا ملك لنا. وتظهر قوانين مستوحاة منها من البرازيل إلى جنوب أفريقيا.",
        ),
        ask: {
          q: T("Lequel de ces droits le RGPD vous donne-t-il ?", "Which of these rights does GDPR give you?", "أيٌّ من هذه الحقوق تمنحك إياه اللائحة الأوروبية؟"),
          options: [T("Faire effacer vos données", "Have your data erased", "محو بياناتك"), T("Lire les données des autres", "Read other people's data", "قراءة بيانات الآخرين"), T("Ne jamais voir de publicité", "Never see ads", "ألّا ترى إعلانات أبدًا")],
          answer: 0,
        },
      },
      {
        year: 2023,
        text: T(
          "Le vrai du faux. Les images générées deviennent indiscernables. Mon métier, vérifier, devient le plus important de la rédaction.",
          "True or false. Generated images become indistinguishable. My job, checking, becomes the most important in the newsroom.",
          "الصحيح من الزائف. تصبح الصور المولَّدة غير قابلة للتمييز. ومهنتي، التحقق، تصبح الأهم في غرفة الأخبار.",
        ),
      },
      {
        year: 2033,
        text: T(
          "La provenance par défaut : chaque contenu généré est signé. On ne demande plus seulement « est-ce vrai ? », mais « qui le signe ? ».",
          "Provenance by default: all generated content is signed. We no longer only ask \"is it true?\" but \"who signs it?\".",
          "المصدر بشكل افتراضي: كل محتوى مولَّد موقَّع. لم نعد نسأل فقط «هل هو صحيح؟» بل «من يوقّع عليه؟».",
        ),
      },
      {
        year: 2036,
        text: T(
          "Babel réconciliée. J'interviewe des gens dans quarante langues, sans interprète. Et pourtant, j'apprends l'amazigh pour parler à ma belle-mère.",
          "Babel reconciled. I interview people in forty languages, with no interpreter. And yet I'm learning Amazigh to talk to my mother-in-law.",
          "بابل المتصالحة. أُجري مقابلات بأربعين لغة دون مترجم. ومع ذلك، أتعلّم الأمازيغية لأتحدث مع حماتي.",
        ),
      },
      {
        year: 2041,
        text: T(
          "Le Mardi noir. Trois heures pendant lesquelles le monde a cru à une guerre. Ce sont des bibliothécaires qui ont démonté le faux en premier. Je ne l'oublierai jamais.",
          "Black Tuesday. Three hours in which the world believed in a war. Librarians debunked the fake first. I'll never forget it.",
          "الثلاثاء الأسود. ثلاث ساعات صدّق فيها العالم أن حربًا قد اندلعت. أمناء المكتبات هم أول من فنّد التزييف. لن أنسى ذلك أبدًا.",
        ),
      },
      {
        year: 2046,
        text: T(
          "Aujourd'hui, on apprend à vérifier dès 8 ans, comme on apprend à traverser la rue. La liberté d'expression a besoin d'une culture de la preuve.",
          "Today, kids learn to verify from age 8, like learning to cross the street. Free speech needs a culture of proof.",
          "اليوم، يتعلّم الأطفال التحقق من سن الثامنة، كما يتعلّمون عبور الشارع. حرية التعبير تحتاج إلى ثقافة الدليل.",
        ),
      },
    ],
  },
  {
    id: "space",
    icon: "rocket",
    color: "#ff9f1c",
    title: T("Au-delà du ciel", "Beyond the Sky", "ما وراء السماء"),
    subtitle: T(
      "De Pluton rétrogradée aux premiers pas sur Mars, l'aventure spatiale en douze escales.",
      "From demoted Pluto to the first steps on Mars, the space adventure in twelve stops.",
      "من بلوتو المخفَّض الرتبة إلى الخطوات الأولى على المريخ، مغامرة الفضاء في اثنتي عشرة محطة.",
    ),
    guide: { name: T("Capitaine Yara", "Captain Yara", "القبطانة يارا"), role: T("astronaute de la mission Mars 2039", "astronaut on the 2039 Mars mission", "رائدة فضاء في بعثة المريخ 2039") },
    stops: [
      {
        year: 2006,
        text: T(
          "Ici la capitaine Yara. Mon premier souvenir d'astronomie : apprendre que Pluton n'était plus une planète. J'ai pleuré. Puis j'ai voulu comprendre pourquoi.",
          "Captain Yara here. My first astronomy memory: learning Pluto was no longer a planet. I cried. Then I wanted to understand why.",
          "هنا القبطانة يارا. أول ذكرى لي في علم الفلك: معرفة أن بلوتو لم يعد كوكبًا. بكيت. ثم أردت أن أفهم السبب.",
        ),
      },
      {
        year: 2012,
        text: T(
          "Curiosity se pose grâce à une grue volante. Les ingénieurs l'appellent « sept minutes de terreur » : le signal met plus longtemps à arriver que l'atterrissage à se produire.",
          "Curiosity lands with a flying crane. Engineers call it \"seven minutes of terror\": the signal takes longer to arrive than the landing takes to happen.",
          "يهبط كيوريوسيتي بواسطة رافعة طائرة. يسمّيها المهندسون «سبع دقائق من الرعب»: تستغرق الإشارة وقتًا أطول للوصول مما يستغرقه الهبوط نفسه.",
        ),
      },
      {
        year: 2014,
        text: T(
          "Philae sur une comète. Dix ans de voyage pour un atterrissage qui rebondit. Même les réussites peuvent être cabossées.",
          "Philae on a comet. Ten years of travel for a landing that bounced. Even successes can be bumpy.",
          "فيلة على مذنّب. عشر سنوات من السفر من أجل هبوط ارتدّ. حتى النجاحات قد تكون متعثّرة.",
        ),
        ask: {
          q: T("Quelle agence spatiale a mené la mission Rosetta ?", "Which space agency ran the Rosetta mission?", "أي وكالة فضاء قادت بعثة روزيتا؟"),
          options: [T("L'Agence spatiale européenne (ESA)", "The European Space Agency (ESA)", "وكالة الفضاء الأوروبية"), T("La NASA seule", "NASA alone", "ناسا وحدها"), T("Une entreprise privée", "A private company", "شركة خاصة")],
          answer: 0,
        },
      },
      {
        year: 2019,
        text: T(
          "La première image d'un trou noir. Huit observatoires reliés : la Terre entière transformée en œil.",
          "The first image of a black hole. Eight linked observatories: the whole Earth turned into an eye.",
          "أول صورة لثقب أسود. ثمانية مراصد مترابطة: الأرض كلها تتحول إلى عين.",
        ),
      },
      {
        year: 2021,
        text: T(
          "Ingenuity vole sur Mars, et James-Webb décolle de Guyane. Le soir de Noël, étudiante de 21 ans, je regardais le lancement en direct.",
          "Ingenuity flies on Mars, and James Webb lifts off from French Guiana. On Christmas night, a 21-year-old student, I watched the launch live.",
          "تطير إنجينويتي على المريخ، وينطلق جيمس ويب من غويانا. في ليلة عيد الميلاد، كنت طالبة في الحادية والعشرين أشاهد الإطلاق مباشرة.",
        ),
      },
      {
        year: 2022,
        text: T(
          "DART dévie un astéroïde. Pour la première fois, l'humanité prouve qu'elle peut modifier la trajectoire d'un corps céleste. Les dinosaures n'avaient pas cette option.",
          "DART nudges an asteroid. For the first time, humanity proves it can alter a celestial body's path. The dinosaurs didn't have that option.",
          "دارت يحرف كويكبًا. لأول مرة، تثبت البشرية أنها قادرة على تغيير مسار جرم سماوي. لم يكن هذا الخيار متاحًا للديناصورات.",
        ),
      },
      {
        year: 2026,
        text: T(
          "Artemis II fait le tour de la Lune. Christina Koch devient la première femme à aller si loin. C'est là que j'ai su ce que je voulais faire.",
          "Artemis II loops around the Moon. Christina Koch becomes the first woman to travel that far. That's when I knew what I wanted to do.",
          "تدور أرتميس 2 حول القمر. تصبح كريستينا كوك أول امرأة تبلغ هذا البعد. حينها عرفت ما أريد أن أفعله.",
        ),
      },
      {
        year: 2027,
        text: T(
          "Retour sur la Lune, au pôle Sud. Pas pour planter un drapeau, mais pour trouver de l'eau. On y va pour rester.",
          "Back on the Moon, at the south pole. Not to plant a flag, but to find water. We go there to stay.",
          "العودة إلى القمر، عند القطب الجنوبي. ليس لغرس علم، بل للعثور على الماء. نذهب إلى هناك لنبقى.",
        ),
        ask: {
          q: T("Pourquoi la glace lunaire est-elle si précieuse ?", "Why is lunar ice so precious?", "لماذا الجليد القمري ثمين إلى هذا الحد؟"),
          options: [T("Eau, oxygène et carburant", "Water, oxygen and fuel", "ماء وأكسجين ووقود"), T("Pour les glaçons", "For ice cubes", "لمكعبات الثلج"), T("Elle brille la nuit", "It glows at night", "إنه يتوهج ليلًا")],
          answer: 0,
        },
      },
      {
        year: 2029,
        text: T(
          "Apophis passe, puis le Soleil frappe. L'espace n'est pas seulement là-haut : il influence nos réseaux, nos GPS, nos vies. La météo spatiale devient aussi suivie que la météo.",
          "Apophis passes, then the Sun strikes. Space isn't just up there: it affects our grids, our GPS, our lives. Space weather becomes as closely followed as the weather.",
          "يمرّ أبوفيس، ثم تضرب الشمس. الفضاء ليس هناك في الأعلى فحسب: إنه يؤثر في شبكاتنا وأنظمة تحديد مواقعنا وحياتنا. يصبح طقس الفضاء متابَعًا كطقس الأرض.",
        ),
      },
      {
        year: 2031,
        text: T(
          "Adieu l'ISS. Trente ans de présence humaine continue en orbite. J'ai fait mon entraînement dans une maquette de son module japonais.",
          "Farewell to the ISS. Thirty years of continuous human presence in orbit. I trained in a mock-up of its Japanese module.",
          "وداعًا لمحطة الفضاء الدولية. ثلاثون عامًا من الحضور البشري المتواصل في المدار. تدرّبتُ في نموذج لوحدتها اليابانية.",
        ),
      },
      {
        year: 2039,
        text: T(
          "Le départ. Sept mois de voyage, six personnes, quatre continents. Le plus dur ? Les messages de ma famille qui arrivent avec vingt minutes de retard.",
          "Departure. Seven months of travel, six people, four continents. The hardest part? Messages from my family arriving twenty minutes late.",
          "الانطلاق. سبعة أشهر من السفر، ستة أشخاص، أربع قارات. الأصعب؟ رسائل عائلتي التي تصل متأخرة عشرين دقيقة.",
        ),
      },
      {
        year: 2040,
        text: T(
          "Premiers pas sur Mars. Ma botte dans la poussière rouge. J'ai dit mes premiers mots en arabe, puis en français, puis en anglais. Pour tous ceux qui regardaient.",
          "First steps on Mars. My boot in the red dust. I said my first words in Arabic, then French, then English. For everyone watching.",
          "الخطوات الأولى على المريخ. حذائي في الغبار الأحمر. قلت كلماتي الأولى بالعربية، ثم بالفرنسية، ثم بالإنجليزية. لكل من كان يشاهد.",
        ),
      },
    ],
  },
  {
    id: "code",
    icon: "code",
    color: "#39ff88",
    title: T("Le Code en commun", "Code in Common", "الشيفرة المشتركة"),
    subtitle: T(
      "Logiciel libre, cybersécurité, souveraineté : qui contrôle les machines qui nous contrôlent ?",
      "Free software, cybersecurity, sovereignty: who controls the machines that control us?",
      "البرمجيات الحرة، والأمن السيبراني، والسيادة: من يتحكم في الآلات التي تتحكم فينا؟",
    ),
    guide: { name: T("Pixel", "Pixel", "بكسل"), role: T("mascotte d'un club de code lycéen, 2046", "mascot of a high-school code club, 2046", "تميمة نادي برمجة في ثانوية، 2046") },
    stops: [
      {
        year: 2006,
        text: T(
          "Salut, c'est Pixel ! En 2006, on peut louer des serveurs à l'heure. Pratique… mais nos données commencent à vivre chez quelqu'un d'autre.",
          "Hi, it's Pixel! In 2006, you can rent servers by the hour. Handy… but our data starts living at someone else's place.",
          "مرحبًا، أنا بكسل! في 2006، يمكنك استئجار خوادم بالساعة. أمر عملي… لكن بياناتنا بدأت تعيش في بيت شخص آخر.",
        ),
      },
      {
        year: 2008,
        text: T(
          "Bitcoin naît d'une crise de confiance envers les banques. La question « à qui fait-on confiance ? » devient une question de code.",
          "Bitcoin is born from a crisis of trust in banks. The question \"whom do we trust?\" becomes a question of code.",
          "يولد بيتكوين من أزمة ثقة في المصارف. ويصبح سؤال «بمن نثق؟» سؤالًا برمجيًا.",
        ),
      },
      {
        year: 2010,
        text: T(
          "Stuxnet : un virus informatique qui casse des machines physiques. La cybersécurité n'est plus une affaire de geeks, c'est une affaire d'État.",
          "Stuxnet: a computer virus that breaks physical machines. Cybersecurity is no longer a geek matter, it's a matter of state.",
          "ستوكسنت: فيروس حاسوبي يحطّم آلات مادية. لم يعد الأمن السيبراني شأنًا للمهووسين بالتقنية، بل صار شأن دولة.",
        ),
        ask: {
          q: T("Qu'avait de nouveau Stuxnet ?", "What was new about Stuxnet?", "ما الجديد في ستوكسنت؟"),
          options: [T("Il visait des machines industrielles", "It targeted industrial machines", "استهدف آلات صناعية"), T("Il affichait des pubs", "It showed ads", "كان يعرض إعلانات"), T("Il était inoffensif", "It was harmless", "كان غير ضار")],
          answer: 0,
        },
      },
      {
        year: 2013,
        text: T(
          "Après Snowden, le web se chiffre massivement. Moins de la moitié des pages en HTTPS en 2013, plus de 90 % aujourd'hui. Victoire collective !",
          "After Snowden, the web encrypts massively. Under half of pages on HTTPS in 2013, over 90% today. A collective win!",
          "بعد سنودن، يتشفّر الويب على نطاق واسع. أقل من نصف الصفحات عبر HTTPS عام 2013، وأكثر من 90% اليوم. انتصار جماعي!",
        ),
      },
      {
        year: 2018,
        text: T(
          "« Privacy by design » devient la loi. Pour un développeur, ça veut dire : penser à la vie privée avant d'écrire la première ligne.",
          "\"Privacy by design\" becomes law. For a developer, it means: think about privacy before writing the first line.",
          "تصبح «الخصوصية منذ التصميم» قانونًا. بالنسبة للمطوّر، هذا يعني: فكّر في الخصوصية قبل كتابة السطر الأول.",
        ),
      },
      {
        year: 2025,
        text: T(
          "Le Village numérique résistant ! Des écoles qui installent Linux sur les vieux PC au lieu de les jeter. Mon club de code est né d'un atelier comme celui-là.",
          "The Resistant Digital Village! Schools installing Linux on old PCs instead of throwing them away. My code club was born from a workshop like that.",
          "القرية الرقمية الصامدة! مدارس تثبّت لينكس على الحواسيب القديمة بدل رميها. وُلد نادي البرمجة الخاص بي من ورشة مثل هذه.",
        ),
        ask: {
          q: T("Que faire d'un PC « trop vieux » pour le dernier système ?", "What to do with a PC \"too old\" for the latest system?", "ماذا نفعل بحاسوب «قديم جدًا» على أحدث نظام؟"),
          options: [T("Installer un système léger et libre", "Install a light, free system", "تثبيت نظام خفيف وحر"), T("Le jeter tout de suite", "Throw it away at once", "رميه فورًا"), T("Le cacher dans un placard", "Hide it in a cupboard", "إخفاؤه في خزانة")],
          answer: 0,
        },
      },
      {
        year: 2029,
        text: T(
          "Le Grand Silence. Les systèmes centralisés tombent, les réseaux maillés locaux tiennent. Moralité : ne mettez pas tous vos œufs dans le même serveur.",
          "The Great Silence. Centralised systems fall, local mesh networks hold. Moral: don't put all your eggs in one server.",
          "الصمت الكبير. تسقط الأنظمة المركزية، وتصمد الشبكات المحلية المتشابكة. العبرة: لا تضع كل بيضك في خادم واحد.",
        ),
      },
      {
        year: 2031,
        text: T(
          "Le web post-quantique. Grâce à des gens qui ont migré à temps, le « jour Q » est un non-événement. La meilleure cybersécurité est celle dont on ne parle pas.",
          "The post-quantum web. Thanks to people who migrated in time, \"Q-Day\" is a non-event. The best cybersecurity is the kind nobody talks about.",
          "الويب ما بعد الكمومي. بفضل من انتقلوا في الوقت المناسب، يمرّ «اليوم Q» دون أن يُذكر. أفضل أمن سيبراني هو الذي لا يتحدث عنه أحد.",
        ),
      },
      {
        year: 2038,
        text: T(
          "Le bug de 2038 ! La plus grande opération de maintenance de l'histoire. Fun fact : le vieux code n'était pas mauvais, il était juste oublié.",
          "The 2038 bug! The biggest maintenance operation in history. Fun fact: the old code wasn't bad, it was just forgotten.",
          "علّة 2038! أكبر عملية صيانة في التاريخ. معلومة طريفة: الشيفرة القديمة لم تكن سيئة، بل كانت منسية فحسب.",
        ),
      },
      {
        year: 2041,
        text: T(
          "Le web de la preuve. Les signatures cryptographiques, inventées pour la sécurité, deviennent l'outil de la confiance publique. Fin de la visite… et commit !",
          "The web of proof. Cryptographic signatures, invented for security, become the tool of public trust. End of the tour… and commit!",
          "ويب الدليل. التواقيع التشفيرية، التي اختُرعت للأمن، تصبح أداة للثقة العامة. نهاية الجولة… وتمّ الالتزام!",
        ),
      },
    ],
  },
  {
    id: "nights",
    icon: "moon",
    color: "#ffd23f",
    title: T("La Nuit des Nuitudiants", "The Night of the Nuitudiants", "ليلة طلاب الليل"),
    subtitle: T(
      "L'histoire de la Nuit de l'Info elle-même : de 202 étudiants en 2007 à un site sur la Lune en 2046.",
      "The story of the Night of Info itself: from 202 students in 2007 to a hub on the Moon in 2046.",
      "قصة ليلة المعلوماتية نفسها: من 202 طالب عام 2007 إلى موقع على القمر عام 2046.",
    ),
    guide: { name: T("Noctua", "Noctua", "نوكتوا"), role: T("chouette gardienne du musée et des nuits blanches", "guardian owl of the museum and of sleepless nights", "البومة حارسة المتحف والليالي البيضاء") },
    stops: [
      {
        year: 2006,
        text: T(
          "Hou hou, je suis Noctua. Avant la première Nuit, il y a une idée : des enseignants de Mulhouse et de Sophia Antipolis veulent faire coder des étudiants du coucher au lever du soleil.",
          "Hoo hoo, I'm Noctua. Before the first Night, there's an idea: teachers in Mulhouse and Sophia Antipolis want students to code from sunset to sunrise.",
          "هو هو، أنا نوكتوا. قبل الليلة الأولى، كانت هناك فكرة: مدرّسون في مولوز وصوفيا أنتيبوليس يريدون أن يبرمج الطلاب من الغروب إلى الشروق.",
        ),
      },
      {
        year: 2007,
        text: T(
          "Première Nuit : 202 participants, 23 équipes, 7 défis, avec le W3C et IBM parmi les partenaires. Le sujet ? « Votre seul ennui : le lever du soleil. »",
          "First Night: 202 participants, 23 teams, 7 challenges, with W3C and IBM among the partners. The subject? \"Your only worry: sunrise.\"",
          "الليلة الأولى: 202 مشارك، 23 فريقًا، 7 تحديات، ومن بين الشركاء W3C وآي بي إم. الموضوع؟ «همّك الوحيد: شروق الشمس.»",
        ),
      },
      {
        year: 2010,
        text: T(
          "Le cap des 1 000 participants est franchi : 1 012 étudiants, et des partenaires comme Mozilla, Microsoft et INRIA. Le sujet : organiser le covoiturage.",
          "The 1,000-participant mark is passed: 1,012 students, and partners like Mozilla, Microsoft and INRIA. The subject: organising carpooling.",
          "تُتجاوز عتبة الألف مشارك: 1012 طالبًا، وشركاء مثل موزيلا ومايكروسوفت وINRIA. الموضوع: تنظيم النقل التشاركي.",
        ),
        ask: {
          q: T("Combien de participants avait la toute première Nuit en 2007 ?", "How many participants did the very first Night have in 2007?", "كم مشاركًا كان في الليلة الأولى عام 2007؟"),
          options: [T("202", "202", "202"), T("2 000", "2,000", "2000"), T("20", "20", "20")],
          answer: 0,
        },
      },
      {
        year: 2014,
        text: T(
          "« La Nuit au service de l'Humanité. » À partir de là, chaque sujet devient humaniste : urgences, réfugiés, précarité, océans…",
          "\"The Night in service of Humanity.\" From then on, every subject becomes humanist: emergencies, refugees, precarity, oceans…",
          "«الليلة في خدمة البشرية.» ومنذ ذلك الحين، يصبح كل موضوع إنسانيًا: الطوارئ، اللاجئون، الهشاشة، المحيطات…",
        ),
      },
      {
        year: 2016,
        text: T(
          "Les réfugiés, avec Médecins Sans Frontières comme partenaire. Des milliers d'étudiants découvrent que leur code peut servir des personnes qu'ils ne rencontreront jamais.",
          "Refugees, with Doctors Without Borders as a partner. Thousands of students discover their code can serve people they'll never meet.",
          "اللاجئون، مع أطباء بلا حدود شريكًا. يكتشف آلاف الطلاب أن شيفرتهم يمكن أن تخدم أناسًا لن يلتقوهم أبدًا.",
        ),
      },
      {
        year: 2020,
        text: T(
          "La Nuit confinée. De 4 185 participants à 1 308. Beaucoup codent seuls dans leur chambre, en visio avec leur équipe. Mais la Nuit n'est pas annulée.",
          "The locked-down Night. From 4,185 participants to 1,308. Many code alone in their rooms, on video with their team. But the Night isn't cancelled.",
          "الليلة في زمن الحجر. من 4185 مشاركًا إلى 1308. كثيرون يبرمجون وحدهم في غرفهم، عبر الفيديو مع فرقهم. لكن الليلة لم تُلغَ.",
        ),
        ask: {
          q: T("Pourquoi la participation a-t-elle chuté en 2020 ?", "Why did participation drop in 2020?", "لماذا انخفضت المشاركة عام 2020؟"),
          options: [T("La pandémie de COVID-19", "The COVID-19 pandemic", "جائحة كوفيد-19"), T("Un sujet trop difficile", "Too hard a subject", "موضوع صعب جدًا"), T("Une panne d'internet", "An internet outage", "انقطاع الإنترنت")],
          answer: 0,
        },
      },
      {
        year: 2023,
        text: T(
          "Le climat, le vrai du faux, avec Wikimedia France parmi les partenaires. 5 213 participants. La Nuit prend la vérité au sérieux.",
          "Climate, true or false, with Wikimedia France among the partners. 5,213 participants. The Night takes truth seriously.",
          "المناخ، الصحيح من الزائف، ومن بين الشركاء ويكيميديا فرنسا. 5213 مشاركًا. الليلة تأخذ الحقيقة على محمل الجد.",
        ),
      },
      {
        year: 2025,
        text: T(
          "Record : 6 177 participants, 175 écoles. Et le défi national est remporté par Siraj, une équipe de SupNum, à Nouakchott en Mauritanie. La Nuit est devenue francophone et mondiale.",
          "Record: 6,177 participants, 175 schools. And the national challenge is won by Siraj, a SupNum team from Nouakchott, Mauritania. The Night has gone French-speaking and global.",
          "رقم قياسي: 6177 مشاركًا و175 مدرسة. ويفوز بالتحدي الوطني فريق «سراج» من المعهد العالي للرقمنة في نواكشوط بموريتانيا. صارت الليلة فرنكوفونية وعالمية.",
        ),
      },
      {
        year: 2026,
        text: T(
          "20ᵉ édition. Trois sujets au lieu d'un. Et l'un d'eux vous a envoyé vingt ans dans le futur. Vous êtes ici.",
          "20th edition. Three subjects instead of one. And one of them sent you twenty years into the future. You are here.",
          "الدورة العشرون. ثلاثة مواضيع بدل موضوع واحد. وأحدها أرسلك عشرين عامًا نحو المستقبل. أنت هنا.",
        ),
      },
      {
        year: 2029,
        text: T(
          "Après le Grand Silence, la Nuit choisit « coder sans réseau ». Les meilleures applis fonctionnent même quand tout est éteint.",
          "After the Great Silence, the Night picks \"coding without a network\". The best apps work even when everything is off.",
          "بعد الصمت الكبير، تختار الليلة «البرمجة دون شبكة». أفضل التطبيقات تعمل حتى عندما ينطفئ كل شيء.",
        ),
      },
      {
        year: 2036,
        text: T(
          "30ᵉ édition : des sites dans 40 pays, et la traduction instantanée permet à des équipes de langues différentes de coder ensemble.",
          "30th edition: hubs in 40 countries, and instant translation lets teams speaking different languages code together.",
          "الدورة الثلاثون: مواقع في 40 دولة، والترجمة الفورية تتيح لفرق تتكلم لغات مختلفة أن تبرمج معًا.",
        ),
      },
      {
        year: 2038,
        text: T(
          "Exceptionnellement en janvier : la Nuit du Grand Patch. Pour la première fois, la Nuit répare vraiment le monde, en une nuit.",
          "Exceptionally in January: the Night of the Great Patch. For the first time, the Night truly fixes the world, in one night.",
          "استثنائيًا في يناير: ليلة الترقيع الكبير. لأول مرة، تُصلح الليلة العالم حقًا، في ليلة واحدة.",
        ),
      },
      {
        year: 2046,
        text: T(
          "40ᵉ Nuit, avec un site sur la Lune. Le sujet : imaginer 2066. Et la tradition continue, une nuit par an, jusqu'au lever du soleil. Hou hou !",
          "40th Night, with a hub on the Moon. The subject: imagine 2066. And the tradition goes on, one night a year, until sunrise. Hoo hoo!",
          "الليلة الأربعون، مع موقع على القمر. الموضوع: تخيّل 2066. ويستمر التقليد، ليلة كل عام، حتى شروق الشمس. هو هو!",
        ),
      },
    ],
  },
];

/** All tours, with the story choices and prologues merged into the original seven. */
export const TOURS: Tour[] = [
  ...BASE.map((tour) => ({
    ...tour,
    prologue: tour.prologue ?? PROLOGUES[tour.id],
    stops: tour.stops.map((s) => ({ ...s, choice: s.choice ?? STORY_CHOICES[tour.id]?.[s.year] })),
  })),
  ...TOURS_2,
];

export const toursThrough = (year: number) => TOURS.filter((t) => t.stops.some((s) => s.year === year));
