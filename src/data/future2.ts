import { T, type Room } from "../types";

export const FUTURE_2: Room[] = [
  {
    year: 2037,
    wing: "future",
    title: T("La Pénicilline 2.0", "Penicillin 2.0", "البنسلين 2.0"),
    tagline: T(
      "Les superbactéries reculent face à des antibiotiques conçus par IA et à des virus alliés.",
      "Superbugs retreat before AI-designed antibiotics and allied viruses.",
      "البكتيريا الخارقة تتراجع أمام مضادات حيوية صمّمها الذكاء الاصطناعي وفيروسات حليفة.",
    ),
    intro: T(
      "On avait presque oublié : au début du siècle, les bactéries résistantes tuaient plus d'un million de personnes par an. Dans ce souvenir, des familles entières d'antibiotiques nouveaux, repérées par des IA parmi des milliards de molécules, sortent des laboratoires. Les phages, ces virus mangeurs de bactéries, deviennent des médicaments sur mesure.",
      "We had almost forgotten: early in the century, resistant bacteria killed over a million people a year. In this memory, whole new families of antibiotics, spotted by AIs among billions of molecules, leave the labs. Phages, those bacteria-eating viruses, become tailor-made medicines.",
      "كدنا ننسى: في مطلع القرن، كانت البكتيريا المقاومة تقتل أكثر من مليون شخص سنويًا. في هذه الذكرى، تخرج من المختبرات عائلات كاملة من المضادات الحيوية الجديدة، اكتشفها الذكاء الاصطناعي من بين مليارات الجزيئات. وتصبح العاثيات، تلك الفيروسات آكلة البكتيريا، أدوية مصمَّمة حسب الطلب.",
    ),
    palette: { bg: ["#0b1404", "#24360b"], accent: "#bef264", accent2: "#fcd34d", ink: "#f7fee7" },
    scene: { kind: "bubbles", density: 1.3 },
    exhibits: [
      {
        kind: "health",
        title: T("Des antibiotiques venus des données", "Antibiotics from data", "مضادات حيوية من البيانات"),
        text: T(
          "Dans la lignée de l'halicine (2020) et de l'abaucine (2023), trois nouvelles classes d'antibiotiques sont autorisées en dix ans, contre presque aucune dans les quarante années précédentes.",
          "Following halicin (2020) and abaucin (2023), three new antibiotic classes are approved in ten years, versus almost none in the previous forty.",
          "على خطى الهاليسين (2020) والأباوسين (2023)، تُجاز ثلاث فئات جديدة من المضادات الحيوية في عشر سنوات، مقابل ما يكاد يكون لا شيء في الأربعين عامًا السابقة.",
        ),
      },
      {
        kind: "health",
        title: T("La phagothérapie", "Phage therapy", "العلاج بالعاثيات"),
        text: T(
          "Découverts en 1917 à l'Institut Pasteur par Félix d'Hérelle, les phages font leur grand retour, sélectionnés en quelques heures pour chaque infection.",
          "Discovered in 1917 at the Pasteur Institute by Félix d'Hérelle, phages make a comeback, selected within hours for each infection.",
          "اكتُشفت العاثيات عام 1917 في معهد باستور على يد فيليكس ديريل، وها هي تعود بقوة، تُختار في ساعات لكل عدوى.",
        ),
      },
      {
        kind: "planet",
        title: T("Une seule santé", "One Health", "صحة واحدة"),
        text: T(
          "Santé humaine, animale et environnementale sont enfin pilotées ensemble : moins d'antibiotiques dans les élevages, plus de surveillance des eaux usées.",
          "Human, animal and environmental health are finally managed together: fewer antibiotics in farming, more wastewater monitoring.",
          "تُدار صحة الإنسان والحيوان والبيئة أخيرًا معًا: مضادات حيوية أقل في تربية المواشي، ومراقبة أكبر لمياه الصرف.",
        ),
      },
    ],
    n2i: { edition: 31, fictional: true, theme: T("Les microbes ont la parole", "Microbes have their say", "للميكروبات كلمتها") },
    artifact: {
      type: "quiz",
      q: T(
        "En quelle année Alexander Fleming a-t-il découvert la pénicilline, par hasard ?",
        "In what year did Alexander Fleming discover penicillin, by accident?",
        "في أي عام اكتشف ألكسندر فليمنغ البنسلين صدفةً؟",
      ),
      options: [T("1898", "1898", "1898"), T("1928", "1928", "1928"), T("1953", "1953", "1953"), T("1971", "1971", "1971")],
      answer: 1,
      explain: T(
        "1928, une boîte de Petri oubliée pendant les vacances. Le sujet parle de « hasards heureux » : en voici le plus célèbre.",
        "1928, a Petri dish forgotten over the holidays. The brief talks about \"happy accidents\": here is the most famous one.",
        "1928، طبق بتري نُسي خلال العطلة. يتحدث الموضوع عن «الصدف السعيدة»: وهذه أشهرها.",
      ),
    },
  },
  {
    year: 2038,
    wing: "future",
    twist: true,
    title: T("Le Bug de 2038", "The Year 2038 Bug", "علّة عام 2038"),
    tagline: T(
      "19 janvier, 03:14:07 UTC : le temps Unix déborde. La Nuit de l'Info change de date.",
      "19 January, 03:14:07 UTC: Unix time overflows. The Night of Info changes its date.",
      "19 يناير، 03:14:07 بالتوقيت العالمي: يفيض زمن يونكس. وليلة المعلوماتية تغيّر موعدها.",
    ),
    intro: T(
      "Ce souvenir clignote en rouge. Les vieux systèmes qui comptent le temps en secondes sur 32 bits depuis 1970 vont, à 03:14:07, revenir en… 1901. Pompes, ascenseurs, appareils médicaux, voitures : des millions d'objets oubliés. Alors, pour la première fois, la Nuit de l'Info se tient en janvier : la « Nuit du Grand Patch », avec des étudiants du monde entier, épaulés par des agents IA.",
      "This memory blinks red. Old systems that count time in seconds on 32 bits since 1970 will, at 03:14:07, jump back to… 1901. Pumps, lifts, medical devices, cars: millions of forgotten objects. So, for the first time, the Night of Info is held in January: the \"Night of the Great Patch\", with students from all over the world, backed by AI agents.",
      "هذه الذكرى تومض بالأحمر. الأنظمة القديمة التي تعدّ الزمن بالثواني على 32 بتًا منذ 1970 ستعود عند الساعة 03:14:07 إلى… عام 1901. مضخات ومصاعد وأجهزة طبية وسيارات: ملايين الأشياء المنسية. لذا، ولأول مرة، تُقام ليلة المعلوماتية في يناير: «ليلة الترقيع الكبير»، بمشاركة طلاب من العالم أجمع، تدعمهم وكلاء ذكاء اصطناعي.",
    ),
    palette: { bg: ["#1a0000", "#3d0505"], accent: "#ff3b3b", accent2: "#00ff9c", ink: "#fff0f0" },
    scene: { kind: "rain", glyphs: "01" },
    exhibits: [
      {
        kind: "tech",
        title: T("2 147 483 647", "2,147,483,647", "2,147,483,647"),
        text: T(
          "C'est le plus grand nombre qu'un entier signé de 32 bits peut contenir. Une seconde de plus, et le compteur bascule dans le négatif.",
          "It's the largest number a signed 32-bit integer can hold. One more second, and the counter flips negative.",
          "إنه أكبر عدد يمكن أن يحمله عدد صحيح بإشارة من 32 بتًا. ثانية واحدة إضافية، وينقلب العدّاد إلى السالب.",
        ),
      },
      {
        kind: "ai",
        title: T("Humains + agents", "Humans + agents", "بشر + وكلاء"),
        text: T(
          "Les agents IA scannent des milliards de lignes de vieux code ; les étudiants vérifient chaque correctif avant déploiement. Personne ne fait confiance aveuglément, et ça marche.",
          "AI agents scan billions of lines of old code; students check each fix before deployment. Nobody trusts blindly, and it works.",
          "تمسح وكلاء الذكاء الاصطناعي مليارات الأسطر من الشيفرات القديمة، ويتحقق الطلاب من كل تصحيح قبل نشره. لا أحد يثق ثقة عمياء، وهذا ما ينجح.",
        ),
      },
      {
        kind: "culture",
        title: T("Les archéologues du code", "Code archaeologists", "علماء آثار الشيفرة"),
        text: T(
          "Un nouveau métier naît : préserver, comprendre et réparer les logiciels anciens. Le code devient un patrimoine, comme les cathédrales de la salle 2019.",
          "A new profession is born: preserving, understanding and repairing old software. Code becomes heritage, like the cathedrals of room 2019.",
          "تولد مهنة جديدة: حفظ البرمجيات القديمة وفهمها وإصلاحها. تصبح الشيفرة تراثًا، مثل كاتدرائيات قاعة 2019.",
        ),
      },
    ],
    n2i: { edition: 32, fictional: true, theme: T("Édition spéciale : la Nuit du 19 janvier", "Special edition: the Night of 19 January", "دورة خاصة: ليلة 19 يناير") },
    artifact: {
      type: "bug2038",
      title: T("Regardez l'horloge déborder", "Watch the clock overflow", "شاهد الساعة تفيض"),
      hint: T(
        "Lancez le compte à rebours, puis appliquez le correctif à temps.",
        "Start the countdown, then apply the patch in time.",
        "شغّل العدّ التنازلي، ثم طبّق التصحيح في الوقت المناسب.",
      ),
      done: T(
        "Correctif 64 bits appliqué : la prochaine panne de ce type est prévue dans 292 milliards d'années. On a le temps.",
        "64-bit patch applied: the next failure of this kind is due in 292 billion years. We have time.",
        "تم تطبيق تصحيح 64 بت: العطل القادم من هذا النوع متوقع بعد 292 مليار سنة. لدينا متّسع من الوقت.",
      ),
    },
  },
  {
    year: 2039,
    wing: "future",
    title: T("Les Mots retrouvés", "Words Regained", "الكلمات المستعادة"),
    tagline: T(
      "Des interfaces cerveau-machine rendent la parole ; un équipage décolle pour Mars.",
      "Brain-computer interfaces restore speech; a crew lifts off for Mars.",
      "واجهات الدماغ والحاسوب تعيد النطق، وطاقم ينطلق نحو المريخ.",
    ),
    intro: T(
      "Une voix s'élève dans cette salle, celle d'une femme qui n'avait plus parlé depuis quinze ans. Les interfaces cerveau-machine, expérimentales dans les années 2020, sont devenues des dispositifs médicaux remboursés. Et le 1ᵉʳ novembre, une fusée emporte six astronautes de quatre continents vers Mars.",
      "A voice rises in this room, a woman's who hadn't spoken in fifteen years. Brain-computer interfaces, experimental in the 2020s, have become reimbursed medical devices. And on 1 November, a rocket carries six astronauts from four continents toward Mars.",
      "يرتفع صوت في هذه القاعة، صوت امرأة لم تتكلم منذ خمسة عشر عامًا. واجهات الدماغ والحاسوب، التي كانت تجريبية في العشرينيات، صارت أجهزة طبية يغطيها التأمين. وفي الأول من نوفمبر، يحمل صاروخ ستة رواد من أربع قارات نحو المريخ.",
    ),
    palette: { bg: ["#170614", "#3d0f36"], accent: "#f472b6", accent2: "#fdba74", ink: "#fff0fa" },
    scene: { kind: "constellation", density: 1.2 },
    exhibits: [
      {
        kind: "health",
        title: T("La parole décodée", "Speech decoded", "النطق المفكوك"),
        text: T(
          "Des électrodes souples lisent l'intention de parler et une voix de synthèse, entraînée sur d'anciens enregistrements, la prononce. Un consentement strict protège la « vie privée mentale ».",
          "Soft electrodes read the intent to speak, and a synthetic voice trained on old recordings pronounces it. Strict consent protects \"mental privacy\".",
          "أقطاب كهربائية مرنة تقرأ نية الكلام، وصوت اصطناعي مدرَّب على تسجيلات قديمة ينطقه. وتحمي موافقة صارمة «الخصوصية الذهنية».",
        ),
      },
      {
        kind: "space",
        title: T("Départ pour Mars", "Departure for Mars", "الانطلاق نحو المريخ"),
        text: T(
          "Six astronautes, dont un Émirien et une Nigériane, quittent l'orbite terrestre pour sept mois de voyage. Le signal radio mettra jusqu'à 22 minutes à leur parvenir.",
          "Six astronauts, including an Emirati man and a Nigerian woman, leave Earth orbit for a seven-month trip. Radio signals will take up to 22 minutes to reach them.",
          "ستة رواد، بينهم إماراتي ونيجيرية، يغادرون مدار الأرض في رحلة تستغرق سبعة أشهر. ستستغرق إشارات الراديو حتى 22 دقيقة للوصول إليهم.",
        ),
      },
      {
        kind: "society",
        title: T("Les neurodroits", "Neurorights", "الحقوق العصبية"),
        text: T(
          "Après le Chili, pionnier dès 2021, de nombreux pays inscrivent la protection des données cérébrales dans leur constitution.",
          "Following Chile, a pioneer as early as 2021, many countries write the protection of brain data into their constitutions.",
          "على خطى تشيلي، الرائدة منذ 2021، تُدرج دول كثيرة حماية بيانات الدماغ في دساتيرها.",
        ),
      },
    ],
    n2i: { edition: 33, fictional: true, theme: T("Des interfaces pour tous les corps", "Interfaces for every body", "واجهات لكل الأجساد") },
    artifact: {
      type: "quiz",
      q: T(
        "Pourquoi les astronautes martiens ne peuvent-ils pas avoir de visioconférence en direct avec la Terre ?",
        "Why can't Mars astronauts have a live video call with Earth?",
        "لماذا لا يستطيع رواد المريخ إجراء مكالمة فيديو مباشرة مع الأرض؟",
      ),
      options: [
        T("Pas assez de batterie", "Not enough battery", "البطارية لا تكفي"),
        T("La lumière met de 3 à 22 minutes pour faire le trajet", "Light takes 3 to 22 minutes to travel", "يستغرق الضوء من 3 إلى 22 دقيقة للوصول"),
        T("C'est interdit", "It's forbidden", "إنه ممنوع"),
        T("Les caméras gèlent", "Cameras freeze", "الكاميرات تتجمد"),
      ],
      answer: 1,
      explain: T(
        "Rien ne va plus vite que la lumière. Sur Mars, il faut des systèmes autonomes et des messages asynchrones : un vrai sujet pour une Nuit de l'Info.",
        "Nothing goes faster than light. On Mars you need autonomous systems and asynchronous messages: a perfect Night of Info subject.",
        "لا شيء أسرع من الضوء. على المريخ تحتاج إلى أنظمة مستقلة ورسائل غير متزامنة: موضوع مثالي لليلة المعلوماتية.",
      ),
    },
  },
  {
    year: 2040,
    wing: "future",
    title: T("Premiers pas sur Mars", "First Steps on Mars", "الخطوات الأولى على المريخ"),
    tagline: T(
      "Une empreinte dans la poussière rouge, et la Terre qui retient son souffle.",
      "A footprint in red dust, and Earth holding its breath.",
      "أثر قدم في الغبار الأحمر، والأرض تحبس أنفاسها.",
    ),
    intro: T(
      "Le 3 juin 2040, cinq milliards de personnes regardent un écran où rien ne se passe pendant vingt minutes, le temps que le signal arrive. Puis une botte s'enfonce dans le sol d'Arcadia Planitia, au-dessus de glace enfouie. Les premiers mots sont prononcés en trois langues. Et dans les tubes d'échantillons, quelque chose fait sourire les biologistes.",
      "On 3 June 2040, five billion people watch a screen where nothing happens for twenty minutes, while the signal travels. Then a boot sinks into the soil of Arcadia Planitia, above buried ice. The first words are spoken in three languages. And in the sample tubes, something makes biologists smile.",
      "في 3 يونيو 2040، يشاهد خمسة مليارات شخص شاشة لا يحدث فيها شيء لعشرين دقيقة، ريثما تصل الإشارة. ثم يغوص حذاء في تربة سهل أركاديا، فوق جليد مدفون. تُنطق الكلمات الأولى بثلاث لغات. وفي أنابيب العينات، شيءٌ ما يرسم الابتسامة على وجوه علماء الأحياء.",
    ),
    palette: { bg: ["#1f0603", "#5a1608"], accent: "#ff6b3d", accent2: "#ffe4c4", ink: "#fff1ea" },
    scene: { kind: "orbit", density: 1.3 },
    exhibits: [
      {
        kind: "space",
        title: T("L'empreinte", "The footprint", "أثر القدم"),
        text: T(
          "Soixante et onze ans après Apollo 11, l'humanité devient une espèce de deux planètes, pour quelques semaines du moins.",
          "Seventy-one years after Apollo 11, humanity becomes a two-planet species, for a few weeks at least.",
          "بعد واحد وسبعين عامًا من أبولو 11، تصبح البشرية نوعًا يعيش على كوكبين، لبضعة أسابيع على الأقل.",
        ),
      },
      {
        kind: "science",
        title: T("Des indices de vie ancienne", "Hints of ancient life", "دلائل على حياة قديمة"),
        text: T(
          "Les analyses des roches confirment des structures très probablement biologiques, vieilles de 3,5 milliards d'années. « Très probablement » : la science reste prudente.",
          "Rock analyses confirm structures that are very probably biological, 3.5 billion years old. \"Very probably\": science stays cautious.",
          "تؤكد تحاليل الصخور وجود بنى يُرجَّح جدًا أنها بيولوجية، عمرها 3.5 مليار سنة. «يُرجَّح جدًا»: يبقى العلم حذرًا.",
        ),
      },
      {
        kind: "planet",
        title: T("Un été sans glace", "A summer without ice", "صيف بلا جليد"),
        text: T(
          "Le même mois, l'Arctique connaît son premier jour presque sans banquise. Le contraste frappe : on sait aller sur Mars, il faut savoir protéger la Terre.",
          "The same month, the Arctic sees its first almost ice-free day. The contrast hits hard: we can reach Mars, we must learn to protect Earth.",
          "في الشهر نفسه، يشهد القطب الشمالي أول يوم يكاد يخلو من الجليد البحري. التناقض صادم: نعرف كيف نصل إلى المريخ، وعلينا أن نتعلّم حماية الأرض.",
        ),
      },
    ],
    n2i: { edition: 34, fictional: true, theme: T("Coder pour une planète à 20 minutes-lumière", "Coding for a planet 20 light-minutes away", "البرمجة لكوكب يبعد 20 دقيقة ضوئية") },
    artifact: {
      type: "quiz",
      q: T(
        "Pourquoi atterrir au-dessus de glace enfouie ?",
        "Why land above buried ice?",
        "لماذا الهبوط فوق جليد مدفون؟",
      ),
      options: [
        T("Pour skier", "To ski", "للتزلّج"),
        T("Eau, oxygène et carburant sur place", "Water, oxygen and fuel on site", "الماء والأكسجين والوقود في الموقع"),
        T("Le sol est plus moelleux", "The ground is softer", "الأرض أنعم"),
        T("Pour mieux capter la radio", "For better radio reception", "لاستقبال أفضل للراديو"),
      ],
      answer: 1,
      explain: T(
        "Comme sur la Lune en 2027 : vivre sur place plutôt que tout emporter. Le principe du « village résistant », version spatiale.",
        "Like on the Moon in 2027: living off the land rather than carrying everything. The \"resistant village\" principle, space edition.",
        "كما على القمر عام 2027: العيش على موارد المكان بدل حمل كل شيء. مبدأ «القرية الصامدة» في نسخته الفضائية.",
      ),
    },
  },
  {
    year: 2041,
    wing: "future",
    twist: true,
    title: T("Le Mardi noir de la vérité", "Truth's Black Tuesday", "ثلاثاء الحقيقة الأسود"),
    tagline: T(
      "Une fausse vidéo provoque trois heures de chaos mondial ; le web de la preuve naît des décombres.",
      "A fake video sparks three hours of global chaos; the web of proof rises from the rubble.",
      "فيديو مزيّف يثير ثلاث ساعات من الفوضى العالمية، ومن الأنقاض يولد ويب الدليل.",
    ),
    intro: T(
      "L'écran de cette salle diffuse une allocution, parfaitement réaliste, d'une cheffe d'État annonçant une guerre. Elle n'a jamais existé. En 2041, cette vidéo fait chuter les marchés et paniquer des millions de personnes pendant trois heures. Puis vient le sursaut : en un an, appareils photo, médias et plateformes adoptent la signature cryptographique, et la vérification s'apprend dès 8 ans.",
      "This room's screen shows a perfectly realistic address by a head of state announcing a war. It never existed. In 2041, the video crashes markets and panics millions for three hours. Then comes the rebound: within a year, cameras, media and platforms adopt cryptographic signatures, and verification is taught from age 8.",
      "تعرض شاشة هذه القاعة خطابًا واقعيًا تمامًا لرئيسة دولة تعلن حربًا. لم يحدث قط. في 2041، يُسقط هذا الفيديو الأسواق ويثير هلع الملايين لثلاث ساعات. ثم تأتي الصحوة: في غضون عام، تعتمد الكاميرات ووسائل الإعلام والمنصات التوقيع التشفيري، ويُدرَّس التحقق ابتداءً من سن الثامنة.",
    ),
    palette: { bg: ["#0d0d0d", "#262626"], accent: "#facc15", accent2: "#38bdf8", ink: "#fafafa" },
    scene: { kind: "pixels", density: 1.3 },
    exhibits: [
      {
        kind: "society",
        title: T("Trois heures de chaos", "Three hours of chaos", "ثلاث ساعات من الفوضى"),
        text: T(
          "Ce sont des bibliothécaires, des journalistes et des contributeurs d'encyclopédies libres qui démontent la vidéo en premier, en croisant les sources. La salle 2023 avait préparé le terrain.",
          "Librarians, journalists and free-encyclopedia contributors are the first to debunk the video, by cross-checking sources. Room 2023 had prepared the ground.",
          "أمناء المكتبات والصحفيون والمساهمون في الموسوعات الحرة هم أول من فنّد الفيديو، بمقاطعة المصادر. وقد مهّدت قاعة 2023 الأرض لذلك.",
        ),
      },
      {
        kind: "tech",
        title: T("Le web de la preuve", "The web of proof", "ويب الدليل"),
        text: T(
          "Chaque image porte une chaîne de signatures, de l'objectif à l'écran. Un contenu sans provenance n'est pas interdit, il est simplement signalé comme tel.",
          "Every image carries a chain of signatures, from lens to screen. Content without provenance isn't banned, just labelled as such.",
          "كل صورة تحمل سلسلة من التواقيع، من العدسة إلى الشاشة. المحتوى بلا مصدر ليس محظورًا، بل يُوسَم ببساطة على هذا النحو.",
        ),
      },
      {
        kind: "culture",
        title: T("Le retour du « en vrai »", "The return of \"in real life\"", "عودة «الواقع الحقيقي»"),
        text: T(
          "Assemblées locales, débats en présence, journaux de quartier : par réaction, la confiance se reconstruit d'abord en face à face.",
          "Local assemblies, in-person debates, neighbourhood papers: in reaction, trust is rebuilt face to face first.",
          "مجالس محلية ونقاشات حضورية وصحف أحياء: كردّ فعل، تُبنى الثقة من جديد وجهًا لوجه أولًا.",
        ),
      },
    ],
    n2i: { edition: 35, fictional: true, theme: T("Prouver que c'est vrai", "Proving it's true", "إثبات أنه حقيقي") },
    artifact: {
      type: "quiz",
      q: T(
        "En 2041, quel indice prouve le mieux qu'une vidéo est authentique ?",
        "In 2041, which clue best proves a video is authentic?",
        "في 2041، ما الدليل الأفضل على أن فيديو ما أصلي؟",
      ),
      options: [
        T("Elle a l'air très réaliste", "It looks very realistic", "يبدو واقعيًا جدًا"),
        T("Elle a des millions de vues", "It has millions of views", "لديه ملايين المشاهدات"),
        T("Une chaîne de signatures vérifiable jusqu'à la caméra", "A signature chain verifiable back to the camera", "سلسلة تواقيع يمكن التحقق منها حتى الكاميرا"),
        T("Un ami l'a partagée", "A friend shared it", "شاركه صديق"),
      ],
      answer: 2,
      explain: T(
        "Le réalisme ne prouve plus rien. La popularité non plus. Seule la provenance vérifiable, et le recoupement des sources, comptent.",
        "Realism proves nothing any more. Nor does popularity. Only verifiable provenance, and cross-checking sources, count.",
        "الواقعية لم تعد تثبت شيئًا. ولا الشعبية. وحده المصدر القابل للتحقق، ومقاطعة المصادر، يُعتدّ بهما.",
      ),
    },
  },
  {
    year: 2042,
    wing: "future",
    title: T("La Grande Muraille verte", "The Great Green Wall", "السور الأخضر العظيم"),
    tagline: T(
      "Une forêt de 8 000 km traverse l'Afrique ; on retire enfin du carbone de l'air par milliards de tonnes.",
      "An 8,000 km forest crosses Africa; carbon is finally pulled from the air by the billion tonnes.",
      "غابة بطول 8000 كم تعبر أفريقيا، ويُسحب الكربون أخيرًا من الهواء بمليارات الأطنان.",
    ),
    intro: T(
      "Le sable de cette salle se couvre de vert sous vos pas. Lancée en 2007, l'année de la première Nuit de l'Info, la Grande Muraille verte devait relier Dakar à Djibouti. Longtemps en retard, elle atteint ses 100 millions d'hectares restaurés en 2042, grâce aux agriculteurs, aux drones de semis et aux cartes satellites ouvertes. De la Mauritanie au Soudan, le Sahel reverdit.",
      "The sand in this room turns green beneath your feet. Launched in 2007, the year of the first Night of Info, the Great Green Wall was meant to link Dakar to Djibouti. Long behind schedule, it reaches its 100 million restored hectares in 2042, thanks to farmers, seeding drones and open satellite maps. From Mauritania to Sudan, the Sahel turns green again.",
      "رمال هذه القاعة تكتسي بالخضرة تحت قدميك. أُطلق السور الأخضر العظيم عام 2007، عام أول ليلة للمعلوماتية، ليربط داكار بجيبوتي. وبعد تأخر طويل، يبلغ هدفه البالغ 100 مليون هكتار مستصلح عام 2042، بفضل المزارعين وطائرات البذر المسيّرة وخرائط الأقمار الصناعية المفتوحة. من موريتانيا إلى السودان، يخضرّ الساحل من جديد.",
    ),
    palette: { bg: ["#1a1305", "#2f3a0c"], accent: "#84cc16", accent2: "#fbbf24", ink: "#fbfde8" },
    scene: { kind: "aurora", density: 0.9 },
    exhibits: [
      {
        kind: "planet",
        title: T("100 millions d'hectares", "100 million hectares", "100 مليون هكتار"),
        text: T(
          "Plus que la surface de l'Égypte. Ce ne sont pas des rangées d'arbres plantés, mais des mosaïques de jardins, de pâturages et de forêts gérés par les villages.",
          "More than the area of Egypt. Not rows of planted trees, but mosaics of gardens, pastures and forests managed by villages.",
          "أكثر من مساحة مصر. ليست صفوفًا من الأشجار المغروسة، بل فسيفساء من الحدائق والمراعي والغابات تديرها القرى.",
        ),
      },
      {
        kind: "planet",
        title: T("Un milliard de tonnes retirées", "A billion tonnes removed", "مليار طن مسحوبة"),
        text: T(
          "Biochar, minéralisation des roches, captage direct : pour la première fois, l'humanité retire une gigatonne de CO₂ en un an.",
          "Biochar, rock mineralisation, direct air capture: for the first time, humanity removes one gigatonne of CO₂ in a year.",
          "الفحم الحيوي، وتمعدن الصخور، والالتقاط المباشر من الهواء: لأول مرة، تسحب البشرية غيغا طن من ثاني أكسيد الكربون في عام واحد.",
        ),
      },
      {
        kind: "tech",
        title: T("L'eau du soleil", "Water from the sun", "ماء من الشمس"),
        text: T(
          "Des usines de dessalement solaire alimentent les villes du golfe et du Maghreb sans brûler de pétrole.",
          "Solar desalination plants supply cities in the Gulf and the Maghreb without burning oil.",
          "تزوّد محطات تحلية تعمل بالطاقة الشمسية مدن الخليج والمغرب العربي دون حرق النفط.",
        ),
      },
    ],
    n2i: { edition: 36, fictional: true, theme: T("Un arbre, un commit", "One tree, one commit", "شجرة لكل التزام برمجي") },
    artifact: {
      type: "compare",
      title: T("Un village du Sahel, avant / après", "A Sahel village, before / after", "قرية في الساحل، قبل / بعد"),
      beforeLabel: T("2007", "2007", "2007"),
      afterLabel: T("2042", "2042", "2042"),
      before: T(
        "Dunes qui avancent, puits à sec, jeunes qui partent faute de travail.",
        "Advancing dunes, dry wells, young people leaving for lack of work.",
        "كثبان تزحف، وآبار جافة، وشباب يرحلون لانعدام العمل.",
      ),
      after: T(
        "Ombre, nappes rechargées, coopératives de gomme arabique et de moringa : on revient vivre au village.",
        "Shade, recharged aquifers, gum-arabic and moringa cooperatives: people come back to live in the village.",
        "ظلّ، وطبقات مياه جوفية متجدّدة، وتعاونيات للصمغ العربي والمورينغا: الناس يعودون للعيش في القرية.",
      ),
    },
  },
  {
    year: 2043,
    wing: "future",
    title: T("La Mémoire retrouvée", "Memory Regained", "الذاكرة المستعادة"),
    tagline: T(
      "La maladie d'Alzheimer est enfin stoppée ; on apprend à garder ce qui compte.",
      "Alzheimer's is finally halted; we learn to keep what matters.",
      "مرض ألزهايمر يُوقَف أخيرًا، ونتعلّم أن نحفظ ما يهم.",
    ),
    intro: T(
      "Cette salle vous concerne directement : c'est la mémoire. En 2043, un simple test sanguin détecte la maladie d'Alzheimer quinze ans avant les symptômes, et une combinaison de traitements stoppe sa progression. Pour la première génération, le diagnostic n'est plus une condamnation. Vos propres souvenirs du futur, eux, s'effacent… à moins que vous ne terminiez ce musée.",
      "This room concerns you directly: it's about memory. In 2043, a simple blood test detects Alzheimer's fifteen years before symptoms, and a combination of treatments halts its progression. For the first generation, diagnosis is no longer a sentence. Your own memories of the future, however, are fading… unless you finish this museum.",
      "هذه القاعة تعنيك مباشرة: إنها عن الذاكرة. في 2043، يكشف فحص دم بسيط مرض ألزهايمر قبل ظهور الأعراض بخمسة عشر عامًا، وتوقف مجموعة من العلاجات تقدّمه. لأول جيل، لم يعد التشخيص حكمًا نهائيًا. أما ذكرياتك أنت عن المستقبل فتتلاشى… ما لم تُكمل هذا المتحف.",
    ),
    palette: { bg: ["#0c0a1d", "#251f4d"], accent: "#c4b5fd", accent2: "#f9a8d4", ink: "#f6f3ff" },
    scene: { kind: "constellation", density: 0.8 },
    exhibits: [
      {
        kind: "health",
        title: T("Détecter tôt, agir tôt", "Detect early, act early", "الكشف المبكر، والتدخل المبكر"),
        text: T(
          "Les biomarqueurs sanguins des années 2020 deviennent un examen de routine à 50 ans, comme la tension artérielle.",
          "The blood biomarkers of the 2020s become a routine test at 50, like blood pressure.",
          "تصبح المؤشرات الحيوية في الدم التي ظهرت في العشرينيات فحصًا روتينيًا في سن الخمسين، مثل قياس ضغط الدم.",
        ),
      },
      {
        kind: "ai",
        title: T("L'assistant de mémoire", "The memory assistant", "مساعد الذاكرة"),
        text: T(
          "Des assistants qui tournent sur l'appareil, sans cloud, aident les personnes âgées à se souvenir des rendez-vous, des visages et des histoires familiales, avec leur accord.",
          "On-device assistants, with no cloud, help older people remember appointments, faces and family stories, with their consent.",
          "مساعدات تعمل على الجهاز نفسه، دون سحابة، تساعد كبار السن على تذكّر المواعيد والوجوه والحكايات العائلية، بموافقتهم.",
        ),
      },
      {
        kind: "culture",
        title: T("Les archives de l'humanité", "Humanity's archives", "أرشيف البشرية"),
        text: T(
          "Après les pertes de données du Grand Silence (salle 2029), bibliothèques et archives du web se décentralisent sur tous les continents. Rien d'important ne doit plus dépendre d'un seul serveur.",
          "After the data losses of the Great Silence (room 2029), libraries and web archives decentralise across every continent. Nothing important may depend on a single server again.",
          "بعد خسائر البيانات في الصمت الكبير (قاعة 2029)، تتوزّع المكتبات وأرشيفات الويب على كل القارات. لا شيء مهم يجب أن يعتمد بعد اليوم على خادم واحد.",
        ),
      },
    ],
    n2i: { edition: 37, fictional: true, theme: T("Ce que nous voulons garder", "What we want to keep", "ما نريد أن نحفظه") },
    artifact: {
      type: "memory",
      title: T("Le jeu de la mémoire", "The memory game", "لعبة الذاكرة"),
      hint: T(
        "Retrouvez les paires : chaque invention avec son année.",
        "Find the pairs: each invention with its year.",
        "اعثر على الأزواج: كل اختراع مع عامه.",
      ),
      done: T(
        "Mémoire restaurée. Ce que l'on relie, on s'en souvient.",
        "Memory restored. What we connect, we remember.",
        "تمت استعادة الذاكرة. ما نربطه، نتذكّره.",
      ),
    },
  },
  {
    year: 2044,
    wing: "future",
    title: T("Les Villes-éponges", "Sponge Cities", "المدن الإسفنجية"),
    tagline: T(
      "Des villes qui boivent la pluie et respirent la fraîcheur ; la chaleur tue de moins en moins.",
      "Cities that drink the rain and breathe coolness; heat kills less and less.",
      "مدن تشرب المطر وتتنفس البرودة، والحرّ يقتل أقل فأقل.",
    ),
    intro: T(
      "Il fait plus chaud qu'en 2024, et pourtant on a moins chaud dans cette salle. Toits blancs, forêts urbaines, rivières découvertes, sols perméables qui absorbent les orages comme une éponge : les villes se sont adaptées. Les vagues de chaleur continuent, mais les décès qu'elles causent ont été divisés par trois depuis 2026.",
      "It's hotter than in 2024, yet this room feels cooler. White roofs, urban forests, uncovered rivers, permeable ground that soaks up storms like a sponge: cities have adapted. Heatwaves continue, but the deaths they cause have been cut by three since 2026.",
      "الطقس أشد حرارة مما كان عليه في 2024، ومع ذلك نشعر ببرودة أكبر في هذه القاعة. أسطح بيضاء، وغابات حضرية، وأنهار مكشوفة، وأرض نفّاذة تمتص العواصف كالإسفنج: لقد تكيّفت المدن. تستمر موجات الحر، لكن الوفيات التي تسببها انخفضت إلى الثلث منذ 2026.",
    ),
    palette: { bg: ["#021a17", "#06433b"], accent: "#4ade80", accent2: "#7dd3fc", ink: "#ecfdf5" },
    scene: { kind: "waves", density: 0.8 },
    exhibits: [
      {
        kind: "planet",
        title: T("L'éponge urbaine", "The urban sponge", "الإسفنجة الحضرية"),
        text: T(
          "Inspirée des « villes-éponges » chinoises des années 2010, la méthode se généralise : jusqu'à 70 % de la pluie est absorbée ou réutilisée sur place.",
          "Inspired by China's \"sponge cities\" of the 2010s, the method spreads: up to 70% of rainfall is absorbed or reused on site.",
          "مستوحاة من «المدن الإسفنجية» الصينية في العقد الثاني من القرن، تنتشر الطريقة: يُمتص ما يصل إلى 70% من الأمطار أو يُعاد استخدامه في المكان.",
        ),
      },
      {
        kind: "tech",
        title: T("Chaque surface produit", "Every surface produces", "كل سطح ينتج"),
        text: T(
          "Les cellules tandem pérovskite-silicium, légères et efficaces, recouvrent façades, abris de bus et fenêtres.",
          "Light, efficient perovskite-silicon tandem cells cover façades, bus shelters and windows.",
          "خلايا ترادفية من البيروفسكايت والسيليكون، خفيفة وفعالة، تغطي الواجهات ومظلات الحافلات والنوافذ.",
        ),
      },
      {
        kind: "society",
        title: T("Le droit à la fraîcheur", "The right to coolness", "الحق في البرودة"),
        text: T(
          "Plusieurs pays font de l'accès à un lieu frais un droit, comme l'accès à l'eau. Écoles et bibliothèques deviennent des refuges climatiques.",
          "Several countries make access to a cool place a right, like access to water. Schools and libraries become climate shelters.",
          "تجعل عدة دول الوصول إلى مكان بارد حقًا، مثل الحق في الماء. وتصبح المدارس والمكتبات ملاجئ مناخية.",
        ),
      },
    ],
    n2i: { edition: 38, fictional: true, theme: T("La fraîcheur est un droit", "Coolness is a right", "البرودة حق") },
    artifact: {
      type: "compare",
      title: T("Un après-midi de canicule", "A heatwave afternoon", "ظهيرة في موجة حر"),
      beforeLabel: T("2024", "2024", "2024"),
      afterLabel: T("2044", "2044", "2044"),
      before: T(
        "Bitume à 60 °C, cours d'école sans ombre, urgences débordées.",
        "Asphalt at 60°C, shadeless schoolyards, overflowing emergency rooms.",
        "إسفلت بحرارة 60 درجة، وساحات مدارس بلا ظل، وأقسام طوارئ مكتظّة.",
      ),
      after: T(
        "Pelouses humides, canopée, fontaines : jusqu'à 8 °C de moins au sol. Les enfants jouent dehors.",
        "Damp lawns, tree canopy, fountains: up to 8°C cooler at ground level. Children play outside.",
        "مروج رطبة، وظلال أشجار، ونوافير: حرارة أقل بما يصل إلى 8 درجات عند مستوى الأرض. والأطفال يلعبون في الخارج.",
      ),
    },
  },
  {
    year: 2045,
    wing: "future",
    twist: true,
    title: T("La Singularité n'a pas eu lieu", "The Singularity Never Came", "التفرّد لم يحدث"),
    tagline: T(
      "On l'annonçait pour 2045. Elle n'est pas venue. À la place : la Pluralité.",
      "It was predicted for 2045. It never came. Instead: the Plurality.",
      "كان متوقعًا عام 2045. لكنه لم يأتِ. بدلًا منه: التعدّدية.",
    ),
    intro: T(
      "En 2005, le futurologue Ray Kurzweil prédisait la « Singularité » pour 2045 : une super-intelligence unique qui dépasserait tout. Ce souvenir est le plus surprenant : elle n'est jamais arrivée. Il y a, à la place, des millions d'IA spécialisées, ouvertes, auditées, qui travaillent avec des humains. Et cette année-là, une équipe mixte, dont deux étudiants, démontre une conjecture mathématique vieille de près de deux siècles.",
      "In 2005, futurist Ray Kurzweil predicted the \"Singularity\" for 2045: a single superintelligence surpassing everything. This memory is the most surprising: it never arrived. Instead, there are millions of specialised, open, audited AIs working with humans. And that year, a mixed team, including two students, proves a mathematical conjecture almost two centuries old.",
      "في 2005، تنبّأ المستقبلي راي كورزويل بـ«التفرّد» عام 2045: ذكاء فائق واحد يتجاوز كل شيء. هذه أكثر الذكريات إدهاشًا: لم يأتِ قط. بدلًا منه، هناك ملايين من أنظمة الذكاء الاصطناعي المتخصصة والمفتوحة والمدقَّقة التي تعمل مع البشر. وفي ذلك العام، يبرهن فريق مختلط، بينهم طالبان، على حدسية رياضية عمرها قرابة قرنين.",
    ),
    palette: { bg: ["#0d0b05", "#2b2410"], accent: "#fde68a", accent2: "#ffffff", ink: "#fffdf2" },
    scene: { kind: "aurora", density: 1.1 },
    exhibits: [
      {
        kind: "ai",
        title: T("La Pluralité", "The Plurality", "التعدّدية"),
        text: T(
          "Les systèmes les plus puissants sont gouvernés comme l'aviation ou le nucléaire : certifiés, audités, responsables. La diversité des IA s'est révélée plus sûre, et plus créative, qu'une seule.",
          "The most powerful systems are governed like aviation or nuclear power: certified, audited, accountable. A diversity of AIs proved safer, and more creative, than a single one.",
          "تُحكم أقوى الأنظمة كما يُحكم الطيران أو الطاقة النووية: معتمدة ومدقَّقة وخاضعة للمساءلة. وقد تبيّن أن تنوّع أنظمة الذكاء الاصطناعي أكثر أمانًا وإبداعًا من نظام واحد.",
        ),
      },
      {
        kind: "science",
        title: T("Une preuve à quatre mains… et quatre IA", "A proof by four hands… and four AIs", "برهان بأربع أيادٍ… وأربعة أنظمة ذكاء"),
        text: T(
          "Une conjecture posée en 1859 est démontrée, puis vérifiée ligne par ligne par un assistant de preuve formelle. Le mérite est partagé, et signé par tous.",
          "A conjecture posed in 1859 is proven, then checked line by line by a formal proof assistant. Credit is shared, and signed by all.",
          "تُبرهن حدسية طُرحت عام 1859، ثم يُتحقق منها سطرًا بسطر بواسطة مساعد برهان صوري. ويُتقاسم الفضل، ويوقّع عليه الجميع.",
        ),
      },
      {
        kind: "society",
        title: T("Le temps libéré", "Time set free", "الوقت المحرَّر"),
        text: T(
          "Dans de nombreux pays, la semaine de quatre jours devient la norme. Le temps gagné va d'abord à la famille, au bénévolat… et à l'apprentissage.",
          "In many countries, the four-day week becomes the norm. The time gained goes first to family, volunteering… and learning.",
          "في دول كثيرة، يصبح أسبوع العمل من أربعة أيام هو القاعدة. ويذهب الوقت المكتسب أولًا للعائلة والتطوع… والتعلّم.",
        ),
      },
    ],
    n2i: { edition: 39, fictional: true, theme: T("Penser ensemble", "Thinking together", "التفكير معًا") },
    artifact: {
      type: "quiz",
      q: T(
        "Selon vous, pourquoi plusieurs IA spécialisées seraient-elles plus sûres qu'une seule super-IA ?",
        "In your view, why might many specialised AIs be safer than a single super-AI?",
        "برأيك، لماذا قد تكون أنظمة ذكاء اصطناعي متخصصة ومتعددة أكثر أمانًا من ذكاء فائق واحد؟",
      ),
      options: [
        T("Elles se contrôlent et se corrigent mutuellement", "They check and correct each other", "يراقب بعضها بعضًا ويصحّحه"),
        T("Elles sont plus lentes", "They're slower", "إنها أبطأ"),
        T("Elles coûtent plus cher", "They cost more", "إنها أغلى"),
        T("Elles ne parlent pas entre elles", "They don't talk to each other", "لا يتحدث بعضها مع بعض"),
      ],
      answer: 0,
      explain: T(
        "Comme en démocratie ou en science : la diversité et le contrôle mutuel limitent les erreurs d'un seul. Pas de point de défaillance unique.",
        "As in democracy or science: diversity and mutual checks limit the errors of any single one. No single point of failure.",
        "كما في الديمقراطية أو العلم: التنوع والرقابة المتبادلة يحدّان من أخطاء الطرف الواحد. لا نقطة فشل وحيدة.",
      ),
    },
  },
  {
    year: 2046,
    wing: "future",
    title: T("La Quarantième Nuit", "The Fortieth Night", "الليلة الأربعون"),
    tagline: T(
      "L'humanité a appris à vivre intelligemment, et la Nuit de l'Info a un site sur la Lune.",
      "Humanity has learned to live wisely, and the Night of Info has a hub on the Moon.",
      "البشرية تعلّمت أن تعيش بحكمة، ولليلة المعلوماتية موقع على القمر.",
    ),
    intro: T(
      "Vous y êtes : le moment exact où le prompt vous a déposé. Décembre 2046, la 40ᵉ Nuit de l'Info. Des équipes codent à Nouakchott, Montréal, Sousse, Bordeaux, Dakar… et un petit groupe d'astronautes au camp de base lunaire. Le sujet national ? « Imaginez le musée des réussites de 2066. » Sur un mur, quelqu'un a accroché un musée fait en 2026. C'est le vôtre.",
      "You're here: the exact moment the prompt dropped you. December 2046, the 40th Night of Info. Teams code in Nouakchott, Montreal, Sousse, Bordeaux, Dakar… and a small group of astronauts at the lunar base camp. The national subject? \"Imagine the museum of achievements of 2066.\" On one wall, someone has hung a museum made in 2026. It's yours.",
      "ها أنت ذا: اللحظة نفسها التي أوصلك إليها الأمر. ديسمبر 2046، ليلة المعلوماتية الأربعون. فرق تبرمج في نواكشوط ومونتريال وسوسة وبوردو وداكار… ومجموعة صغيرة من الرواد في معسكر القاعدة القمري. والموضوع الوطني؟ «تخيّلوا متحف إنجازات عام 2066.» وعلى أحد الجدران، علّق أحدهم متحفًا صُنع عام 2026. إنه متحفك.",
    ),
    palette: { bg: ["#06092a", "#1b1458"], accent: "#ffd23f", accent2: "#ff9ff3", ink: "#fffbea" },
    scene: { kind: "starfield", density: 1.6 },
    exhibits: [
      {
        kind: "society",
        title: T("Vivre intelligemment", "Living wisely", "العيش بحكمة"),
        text: T(
          "Les émissions baissent depuis vingt ans, le réchauffement se stabilise autour de +1,8 °C, la mortalité infantile n'a jamais été aussi basse. Rien n'est parfait, mais la direction est la bonne.",
          "Emissions have been falling for twenty years, warming is levelling off around +1.8°C, child mortality has never been lower. Nothing is perfect, but the direction is right.",
          "الانبعاثات تنخفض منذ عشرين عامًا، والاحترار يستقر عند نحو +1.8 درجة، ووفيات الأطفال في أدنى مستوياتها على الإطلاق. لا شيء مثالي، لكن الاتجاه صحيح.",
        ),
      },
      {
        kind: "ai",
        title: T("L'IA, un service public", "AI as a public service", "الذكاء الاصطناعي خدمة عامة"),
        text: T(
          "Comme l'eau et l'électricité : accessible, contrôlée démocratiquement, sobre en énergie. Personne ne demande plus « qui possède l'IA ? » mais « à quoi la consacrer ? ».",
          "Like water and electricity: accessible, democratically controlled, energy-frugal. Nobody asks \"who owns AI?\" any more, but \"what should we dedicate it to?\".",
          "مثل الماء والكهرباء: متاح، وخاضع لرقابة ديمقراطية، ومقتصد في الطاقة. لم يعد أحد يسأل «من يملك الذكاء الاصطناعي؟» بل «لأي غاية نكرّسه؟».",
        ),
      },
      {
        kind: "culture",
        title: T("Le hub lunaire", "The lunar hub", "الموقع القمري"),
        text: T(
          "Quatre astronautes forment la première équipe hors de la Terre à participer à la Nuit de l'Info. Le lever du soleil, pour eux, n'arrivera que dans quatorze jours.",
          "Four astronauts form the first off-Earth team to take part in the Night of Info. For them, sunrise won't come for fourteen days.",
          "يشكّل أربعة رواد أول فريق خارج الأرض يشارك في ليلة المعلوماتية. أما شروق الشمس، فلن يأتيهم قبل أربعة عشر يومًا.",
        ),
      },
    ],
    n2i: {
      edition: 40,
      fictional: true,
      theme: T("Imaginez le musée des réussites de 2066", "Imagine the museum of achievements of 2066", "تخيّلوا متحف إنجازات عام 2066"),
    },
    artifact: {
      type: "flip",
      title: T("Trois choses que 2046 doit à 2026", "Three things 2046 owes to 2026", "ثلاثة أشياء يدين بها 2046 لعام 2026"),
      cards: [
        {
          front: T("Le code ouvert", "Open code", "الشيفرة المفتوحة"),
          back: T("Ce qui a été partagé a survécu ; ce qui était fermé a disparu avec ses serveurs.", "What was shared survived; what was closed vanished with its servers.", "ما تمّت مشاركته بقي؛ وما كان مغلقًا اختفى مع خوادمه."),
        },
        {
          front: T("Les gestes sobres", "Frugal habits", "عادات الاعتدال"),
          back: T("Réparer, alléger, réutiliser : les petites décisions des développeurs, multipliées par des millions.", "Repair, lighten, reuse: developers' small decisions, multiplied by millions.", "الإصلاح والتخفيف وإعادة الاستخدام: قرارات صغيرة للمطورين، مضروبة في الملايين."),
        },
        {
          front: T("Les nuits blanches", "Sleepless nights", "الليالي البيضاء"),
          back: T("Des étudiants qui ont appris, une nuit par an, que coder ensemble pour une cause change les choses.", "Students who learned, one night a year, that coding together for a cause changes things.", "طلاب تعلّموا، في ليلة كل عام، أن البرمجة معًا من أجل قضية تُحدث التغيير."),
        },
      ],
    },
  },
];
