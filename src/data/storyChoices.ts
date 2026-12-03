import { T, type Choice, type L, type Trait } from "../types";

/** One option: trait, then label FR/EN/AR, then the guide's reply FR/EN/AR. */
const o = (trait: Trait, lf: string, le: string, la: string, rf: string, re: string, ra: string) => ({ trait, label: T(lf, le, la), reply: T(rf, re, ra) });
const C = (q: L, ...options: ReturnType<typeof o>[]): Choice => ({ q, options });

export const PROLOGUES: Record<string, L> = {
  machines: T(
    "Une voix douce sort de votre téléphone : « Je m'appelle ADA. Je viens de 2046, et je vais vous raconter comment je suis née. Mais attention : à chaque époque, c'est vous qui déciderez de la suite. »",
    "A soft voice comes from your phone: \"My name is ADA. I come from 2046, and I'll tell you how I was born. But careful: at every era, you decide what happens next.\"",
    "يخرج صوت ناعم من هاتفك: «اسمي آدا. جئتُ من 2046، وسأحكي لك كيف وُلدت. لكن انتبه: في كل حقبة، أنت من يقرر ما سيحدث بعد ذلك.»",
  ),
  health: T(
    "Une blouse blanche, un badge « Urgences, Tunis, 2046 ». « Je suis Lina. Ma garde commence. Venez avec moi : vous allez voir quarante ans de médecine en une nuit, et vous m'aiderez à choisir. »",
    "A white coat, a badge: \"Emergency, Tunis, 2046\". \"I'm Lina. My shift is starting. Come with me: you'll see forty years of medicine in one night, and you'll help me choose.\"",
    "معطف أبيض، وشارة «الطوارئ، تونس، 2046». «أنا لينا. مناوبتي تبدأ الآن. تعال معي: سترى أربعين عامًا من الطب في ليلة واحدة، وستساعدني على الاختيار.»",
  ),
  planet: T(
    "Vous sentez l'odeur du sel. Nour retire son masque de plongée : « L'océan se souvient de tout. Je vais vous montrer ses souvenirs. Et vous me direz ce que vous auriez fait. »",
    "You smell salt. Nour takes off her diving mask: \"The ocean remembers everything. I'll show you its memories. And you'll tell me what you would have done.\"",
    "تشمّ رائحة الملح. تخلع نور قناع الغوص: «المحيط يتذكر كل شيء. سأريك ذكرياته. وستخبرني بما كنت ستفعله.»",
  ),
  voices: T(
    "Une rédaction du Caire, la nuit. Samir pose un café devant vous : « Ce soir, on vérifie quarante ans d'histoire. À chaque scoop, je vous demanderai : on publie, on enquête, ou on protège ? »",
    "A Cairo newsroom at night. Samir puts a coffee in front of you: \"Tonight we fact-check forty years of history. At each scoop I'll ask you: do we publish, investigate, or protect?\"",
    "غرفة أخبار في القاهرة ليلًا. يضع سمير فنجان قهوة أمامك: «الليلة نتحقق من أربعين عامًا من التاريخ. عند كل سبق صحفي سأسألك: هل ننشر، أم نحقق، أم نحمي؟»",
  ),
  space: T(
    "Le compte à rebours s'arrête. La capitaine Yara vous tend un casque : « Mon carnet de bord commence quand j'avais six ans. Embarquez. Vous serez mon copilote… et mes décisions seront un peu les vôtres. »",
    "The countdown stops. Captain Yara hands you a helmet: \"My logbook starts when I was six. Climb aboard. You'll be my co-pilot… and my decisions will be partly yours.\"",
    "يتوقف العدّ التنازلي. تناولك القبطانة يارا خوذة: «يبدأ سجلّ رحلتي حين كنت في السادسة. اصعد. ستكون مساعدي في القيادة… وقراراتي ستكون قراراتك نوعًا ما.»",
  ),
  code: T(
    "Un petit robot pixelisé saute sur votre écran : « Salut ! Je suis Pixel. On va hacker le temps, gentiment. À chaque bug de l'histoire, tu choisis le correctif. »",
    "A little pixel robot jumps onto your screen: \"Hi! I'm Pixel. We're going to hack time, nicely. At every bug in history, you pick the fix.\"",
    "يقفز روبوت صغير من البكسلات على شاشتك: «مرحبًا! أنا بكسل. سنخترق الزمن، بلطف. عند كل علّة في التاريخ، أنت من يختار التصحيح.»",
  ),
  nights: T(
    "Hou hou. Une chouette se pose sur votre clavier, à 16h39 précises. « Je suis Noctua. J'ai assisté à toutes les Nuits. Raconte-moi la tienne pendant que je te raconte les miennes. »",
    "Hoo hoo. An owl lands on your keyboard at exactly 16:39. \"I'm Noctua. I've attended every Night. Tell me yours while I tell you mine.\"",
    "هو هو. تحطّ بومة على لوحة مفاتيحك عند الساعة 16:39 تمامًا. «أنا نوكتوا. حضرتُ كل الليالي. احكِ لي ليلتك بينما أحكي لك لياليّ.»",
  ),
};

export const STORY_CHOICES: Record<string, Record<number, Choice>> = {
  machines: {
    2006: C(
      T("Hinton est seul contre tous. Que lui dites-vous ?", "Hinton stands alone against everyone. What do you tell him?", "هينتون وحيد في مواجهة الجميع. ماذا تقول له؟"),
      o("curious", "« Montrez-moi comment ça marche. »", "\"Show me how it works.\"", "«أرني كيف يعمل.»", "Il sourit et dessine trois couches de neurones sur une serviette. Votre curiosité est son meilleur allié.", "He smiles and draws three layers of neurons on a napkin. Your curiosity is his best ally.", "يبتسم ويرسم ثلاث طبقات من الخلايا العصبية على منديل. فضولك هو أفضل حليف له."),
      o("build", "« Il vous faut plus de puissance de calcul. »", "\"You need more computing power.\"", "«تحتاج إلى قدرة حوسبة أكبر.»", "Vous avez raison avant tout le monde : six ans plus tard, ce seront des cartes graphiques.", "You're right before anyone else: six years later, it will be graphics cards.", "أنت محق قبل الجميع: بعد ست سنوات، ستكون الحلّ بطاقات الرسوميات."),
      o("care", "« Ne lâchez rien, mais pensez aux conséquences. »", "\"Don't give up, but think about the consequences.\"", "«لا تستسلم، لكن فكّر في العواقب.»", "Il s'en souviendra. Des années plus tard, il sera l'un des premiers à alerter sur les risques de l'IA.", "He'll remember. Years later he will be one of the first to warn about AI risks.", "سيتذكر ذلك. بعد سنوات، سيكون من أوائل من حذّروا من مخاطر الذكاء الاصطناعي."),
    ),
    2016: C(
      T("Le coup 37 vient d'être joué. Lee Sedol quitte la salle. Vous…", "Move 37 has just been played. Lee Sedol leaves the room. You…", "لُعبت النقلة 37 للتو. يغادر لي سيدول القاعة. أنت…"),
      o("curious", "Étudiez le coup pendant des heures", "Study the move for hours", "تدرس النقلة لساعات", "C'est ce qu'ont fait les joueurs de go : ils ont appris de la machine et joué mieux qu'avant.", "That's what go players did: they learned from the machine and played better than before.", "هذا ما فعله لاعبو الغو: تعلّموا من الآلة ولعبوا أفضل من قبل."),
      o("care", "Allez parler à Lee Sedol", "Go and talk to Lee Sedol", "تذهب للتحدث مع لي سيدول", "Il gagnera la 4ᵉ partie avec son propre « coup divin », le 78. L'humain n'a pas dit son dernier mot.", "He'll win game 4 with his own \"divine move\", move 78. Humans haven't had their last word.", "سيفوز بالمباراة الرابعة بنقلته «الإلهية» الخاصة، النقلة 78. لم يقل الإنسان كلمته الأخيرة."),
      o("build", "Codez votre propre IA de go", "Code your own go AI", "تبرمج ذكاءً اصطناعيًا خاصًا بك للغو", "Des projets ouverts comme Leela Zero naîtront ainsi, entraînés par des bénévoles du monde entier.", "Open projects like Leela Zero will be born that way, trained by volunteers worldwide.", "هكذا ستولد مشاريع مفتوحة مثل Leela Zero، يدرّبها متطوعون من أنحاء العالم."),
    ),
    2026: C(
      T("Un agent IA vous propose de coder tout votre projet de la Nuit. Vous…", "An AI agent offers to code your entire Night project. You…", "يعرض عليك وكيل ذكاء اصطناعي أن يبرمج مشروع ليلتك بالكامل. أنت…"),
      o("build", "Acceptez, mais relisez chaque ligne", "Accept, but review every line", "تقبل، لكن تراجع كل سطر", "Le bon réflexe : l'agent va vite, vous restez responsable. C'est exactement l'esprit de 2038.", "The right reflex: the agent is fast, you stay responsible. That's exactly the spirit of 2038.", "هذا هو التصرف الصحيح: الوكيل سريع، وأنت تبقى المسؤول. هذه بالضبط روح 2038."),
      o("curious", "Demandez-lui d'expliquer chaque choix", "Ask it to explain each choice", "تطلب منه شرح كل اختيار", "Vous apprenez plus en une nuit qu'en un semestre. L'IA devient un professeur, pas une béquille.", "You learn more in one night than in a semester. The AI becomes a teacher, not a crutch.", "تتعلّم في ليلة واحدة أكثر مما تتعلّمه في فصل دراسي. يصبح الذكاء الاصطناعي معلّمًا لا عكّازًا."),
      o("care", "Codez vous-même la partie accessibilité", "Hand-code the accessibility part yourself", "تبرمج بنفسك جزء إتاحة الوصول", "Vous testez avec un lecteur d'écran et trouvez trois bugs que l'agent n'avait pas vus.", "You test with a screen reader and find three bugs the agent had missed.", "تختبر بقارئ شاشة وتجد ثلاث علل لم يلحظها الوكيل."),
    ),
    2038: C(
      T("Il reste 4 minutes avant 03:14:07. Un système hospitalier n'est pas corrigé. Vous…", "4 minutes left before 03:14:07. A hospital system isn't patched. You…", "بقيت 4 دقائق قبل 03:14:07. نظام مستشفى لم يُصحَّح. أنت…"),
      o("build", "Écrivez le correctif à la main", "Write the patch by hand", "تكتب التصحيح يدويًا", "Ligne par ligne, avec un agent qui vérifie derrière vous. Patch déployé à 03:13:52.", "Line by line, with an agent checking behind you. Patch deployed at 03:13:52.", "سطرًا بسطر، مع وكيل يتحقق خلفك. نُشر التصحيح عند 03:13:52."),
      o("care", "Faites passer les machines en mode manuel", "Switch the machines to manual mode", "تحوّل الأجهزة إلى الوضع اليدوي", "Les infirmières prennent le relais pendant une heure. Aucun patient n'est en danger.", "Nurses take over for an hour. No patient is at risk.", "تتولى الممرضات المهمة لساعة. لا مريض في خطر."),
      o("curious", "Cherchez pourquoi il a été oublié", "Find out why it was forgotten", "تبحث لماذا نُسي", "Il n'était sur aucun inventaire. Votre enquête lance le grand recensement des logiciels oubliés.", "It wasn't on any inventory. Your investigation starts the great census of forgotten software.", "لم يكن مدرجًا في أي جرد. يطلق تحقيقك الإحصاء الكبير للبرمجيات المنسية."),
    ),
    2045: C(
      T("On vous propose de fusionner toutes les IA en une seule super-intelligence. Vous votez…", "You're offered to merge all AIs into one superintelligence. You vote…", "يُعرض عليك دمج كل أنظمة الذكاء الاصطناعي في ذكاء فائق واحد. تصوّت…"),
      o("care", "Non : trop de pouvoir en un seul point", "No: too much power in one place", "لا: سلطة كبيرة جدًا في نقطة واحدة", "La majorité vote comme vous. La Pluralité est née de ce refus.", "The majority votes like you. The Plurality was born from that refusal.", "تصوّت الأغلبية مثلك. وُلدت التعدّدية من هذا الرفض."),
      o("curious", "Pas avant une expérience contrôlée", "Not before a controlled experiment", "ليس قبل تجربة مضبوطة", "L'expérience montre qu'un ensemble d'IA qui se contredisent fait moins d'erreurs. Fin du débat.", "The experiment shows a set of AIs that challenge each other makes fewer mistakes. Debate over.", "تُظهر التجربة أن مجموعة من الأنظمة يعارض بعضها بعضًا ترتكب أخطاء أقل. انتهى الجدل."),
      o("build", "Construisez plutôt des ponts entre elles", "Build bridges between them instead", "تبني بدلًا من ذلك جسورًا بينها", "Vous inventez des protocoles pour que les IA coopèrent sans fusionner. On les utilise encore.", "You invent protocols so AIs cooperate without merging. They're still in use.", "تخترع بروتوكولات تتيح للأنظمة التعاون دون اندماج. لا تزال مستخدمة حتى اليوم."),
    ),
  },
  health: {
    2009: C(
      T("Une rumeur dit que le vaccin H1N1 est dangereux. Votre grand-mère infirmière vous demande quoi faire.", "A rumour says the H1N1 vaccine is dangerous. Your nurse grandmother asks what to do.", "تقول شائعة إن لقاح H1N1 خطير. تسألك جدتك الممرضة ماذا تفعل."),
      o("curious", "Lire les études avec elle", "Read the studies with her", "تقرأ الدراسات معها", "Vous trouvez les données ensemble. Elle les expliquera à tout l'hôpital.", "You find the data together. She'll explain it to the whole hospital.", "تجدان البيانات معًا. وستشرحها للمستشفى كله."),
      o("care", "Écouter les patients inquiets", "Listen to worried patients", "تصغي إلى المرضى القلقين", "On ne convainc personne en le méprisant. Elle passe la soirée à rassurer, un par un.", "You don't convince anyone by looking down on them. She spends the evening reassuring, one by one.", "لا تُقنع أحدًا باحتقاره. تقضي المساء في الطمأنة، واحدًا تلو الآخر."),
      o("build", "Créer une affiche claire pour la salle d'attente", "Make a clear poster for the waiting room", "تصمم ملصقًا واضحًا لقاعة الانتظار", "Trois dessins, cinq phrases. L'affiche restera au mur pendant dix ans.", "Three drawings, five sentences. The poster will stay on the wall for ten years.", "ثلاثة رسوم وخمس جمل. سيبقى الملصق على الجدار عشر سنوات."),
    ),
    2020: C(
      T("Mars 2020. Les hôpitaux saturent. Comment aidez-vous ?", "March 2020. Hospitals are overwhelmed. How do you help?", "مارس 2020. المستشفيات مكتظة. كيف تساعد؟"),
      o("build", "Imprimer des visières en 3D", "3D-print face shields", "تطبع أقنعة وجه ثلاثية الأبعاد", "Des milliers de makers ont fait pareil. Les soignants s'en souviennent.", "Thousands of makers did the same. Carers remember it.", "فعل آلاف الصانعين الشيء نفسه. والعاملون الصحيون يتذكرون ذلك."),
      o("care", "Faire les courses des voisins âgés", "Shop for elderly neighbours", "تتسوّق لجيرانك المسنين", "Le plus petit geste, et celui qui a peut-être sauvé le plus de vies.", "The smallest gesture, and maybe the one that saved the most lives.", "أصغر لفتة، وربما تلك التي أنقذت أكثر الأرواح."),
      o("curious", "Suivre la recherche sur les vaccins ARN", "Follow mRNA vaccine research", "تتابع أبحاث لقاحات الحمض النووي الريبي", "Vous découvrez Katalin Karikó, trente ans de patience. Elle devient votre héroïne.", "You discover Katalin Karikó, thirty years of patience. She becomes your hero.", "تكتشف كاتالين كاريكو، ثلاثين عامًا من الصبر. وتصبح بطلتك."),
    ),
    2028: C(
      T("Au Sahel, l'IA de poche hésite entre deux diagnostics. Lina vous regarde.", "In the Sahel, the pocket AI hesitates between two diagnoses. Lina looks at you.", "في الساحل، يتردد الذكاء الاصطناعي في الجيب بين تشخيصين. تنظر إليك لينا."),
      o("care", "Demander au patient ce qu'il ressent", "Ask the patient how he feels", "تسأل المريض عمّا يشعر به", "Le détail qu'il ajoute tranche le diagnostic. Écouter reste le premier geste médical.", "The detail he adds settles the diagnosis. Listening is still the first medical act.", "التفصيل الذي يضيفه يحسم التشخيص. الإصغاء يبقى أول فعل طبي."),
      o("curious", "Faire un test sanguin rapide", "Run a quick blood test", "تجري فحص دم سريعًا", "Résultat en 10 minutes. La machine propose, la preuve tranche.", "Result in 10 minutes. The machine proposes, the evidence decides.", "النتيجة في 10 دقائق. الآلة تقترح، والدليل يحسم."),
      o("build", "Signaler le cas pour améliorer le modèle", "Report the case to improve the model", "تبلّغ عن الحالة لتحسين النموذج", "Grâce à des milliers de signalements comme le vôtre, le modèle ne doutera plus l'année suivante.", "Thanks to thousands of reports like yours, the model won't hesitate next year.", "بفضل آلاف التبليغات مثل تبليغك، لن يتردد النموذج في العام التالي."),
    ),
    2037: C(
      T("Un nouvel antibiotique est découvert. Comment le protéger des résistances ?", "A new antibiotic is discovered. How do you protect it from resistance?", "اكتُشف مضاد حيوي جديد. كيف تحميه من المقاومة؟"),
      o("care", "Le réserver aux cas graves", "Reserve it for serious cases", "تخصصه للحالات الخطيرة", "C'est la règle adoptée partout. Il fonctionne encore en 2046.", "That's the rule adopted everywhere. It still works in 2046.", "هذه هي القاعدة المعتمدة في كل مكان. ولا يزال فعالًا في 2046."),
      o("build", "Le rendre abordable dans tous les pays", "Make it affordable in every country", "تجعله في متناول كل الدول", "Un brevet partagé permet de le produire à Dakar, Tunis et Dacca.", "A shared patent lets it be produced in Dakar, Tunis and Dhaka.", "تتيح براءة اختراع مشتركة إنتاجه في داكار وتونس ودكا."),
      o("curious", "Chercher déjà le suivant", "Start looking for the next one", "تبدأ بالبحث عن التالي", "Les bactéries s'adaptent toujours. Votre labo garde dix ans d'avance.", "Bacteria always adapt. Your lab stays ten years ahead.", "البكتيريا تتكيّف دائمًا. يبقى مختبرك متقدمًا بعشر سنوات."),
    ),
  },
  planet: {
    2009: C(
      T("Votre équipe de la Nuit doit choisir un projet Green IT.", "Your Night team must pick a Green IT project.", "على فريقك في الليلة اختيار مشروع للمعلوماتية الخضراء."),
      o("build", "Une plateforme de dons de vieux PC", "A platform to donate old PCs", "منصة للتبرع بالحواسيب القديمة", "Votre code tourne encore, recopié par trois générations d'étudiants.", "Your code still runs, copied by three generations of students.", "لا تزال شيفرتك تعمل، نسختها ثلاثة أجيال من الطلاب."),
      o("curious", "Mesurer l'énergie d'une page web", "Measure a web page's energy", "تقيس طاقة صفحة ويب", "Personne ne le faisait en 2009. Vous étiez en avance de dix ans.", "Nobody did that in 2009. You were ten years ahead.", "لم يكن أحد يفعل ذلك عام 2009. كنت متقدمًا بعشر سنوات."),
      o("care", "Une appli pour réparer plutôt que jeter", "An app to repair rather than throw away", "تطبيق للإصلاح بدل الرمي", "Elle inspirera les repair cafés de 2027.", "It will inspire the repair cafés of 2027.", "سيُلهم مقاهي الإصلاح عام 2027."),
    ),
    2018: C(
      T("Greta est assise seule devant le parlement. Vous passez devant. Vous…", "Greta sits alone outside parliament. You walk past. You…", "غريتا تجلس وحيدة أمام البرلمان. تمرّ بجانبها. أنت…"),
      o("care", "Vous asseyez à côté d'elle", "Sit down beside her", "تجلس بجانبها", "Le lendemain, vous êtes trois. Un an plus tard, des millions.", "The next day there are three of you. A year later, millions.", "في اليوم التالي، صرتم ثلاثة. وبعد عام، ملايين."),
      o("curious", "Lui demandez ses sources", "Ask her for her sources", "تسألها عن مصادرها", "Elle vous tend le dernier rapport du GIEC. « Écoutez les scientifiques. »", "She hands you the latest IPCC report. \"Listen to the scientists.\"", "تناولك أحدث تقرير للهيئة الحكومية الدولية. «أصغوا إلى العلماء.»"),
      o("build", "Rentrez coder un calculateur d'empreinte", "Go home and code a footprint calculator", "تعود لتبرمج حاسبة للبصمة", "Votre outil sera utilisé dans les lycées de toute l'Europe.", "Your tool will be used in high schools across Europe.", "ستُستخدم أداتك في الثانويات في أنحاء أوروبا."),
    ),
    2034: C(
      T("La fusion arrive. Un ministre propose d'arrêter les économies d'énergie. Vous répondez…", "Fusion is coming. A minister proposes ending energy saving. You answer…", "الاندماج قادم. يقترح وزير التوقف عن توفير الطاقة. تجيب…"),
      o("curious", "« Combien de centrales, et quand ? »", "\"How many plants, and when?\"", "«كم محطة، ومتى؟»", "Réponse honnête : pas avant des décennies. La sobriété reste indispensable.", "Honest answer: not for decades. Sufficiency is still essential.", "الجواب الصريح: ليس قبل عقود. يبقى الاعتدال ضروريًا."),
      o("care", "« Et les pays qui n'en auront pas ? »", "\"And the countries that won't have any?\"", "«وماذا عن الدول التي لن تملكها؟»", "La question change le débat : on parle enfin de justice énergétique.", "The question changes the debate: we finally talk about energy justice.", "يغيّر السؤال مجرى النقاش: نتحدث أخيرًا عن العدالة الطاقوية."),
      o("build", "« Investissons dans les réseaux et le stockage »", "\"Let's invest in grids and storage\"", "«لنستثمر في الشبكات والتخزين»", "Sans réseau, aucune énergie n'arrive. Votre proposition est adoptée.", "Without a grid, no energy arrives. Your proposal is adopted.", "دون شبكة، لا تصل أي طاقة. يُعتمد اقتراحك."),
    ),
    2040: C(
      T("Le jour même du premier pas sur Mars, l'Arctique perd sa glace. Que mettez-vous en une ?", "On the very day of the first step on Mars, the Arctic loses its ice. What goes on the front page?", "في يوم الخطوة الأولى على المريخ، يفقد القطب الشمالي جليده. ماذا تضع على الصفحة الأولى؟"),
      o("care", "L'Arctique", "The Arctic", "القطب الشمالي", "Le monde regarde Mars, vous lui rappelez la Terre. Le titre fait le tour du monde.", "The world looks at Mars, you remind it of Earth. The headline goes worldwide.", "العالم ينظر إلى المريخ، وأنت تذكّره بالأرض. يجوب العنوان العالم."),
      o("curious", "Les deux, côte à côte", "Both, side by side", "الاثنين، جنبًا إلى جنب", "Deux photos : une planète rouge, une planète bleue. On n'en a qu'une pour vivre.", "Two photos: a red planet, a blue planet. We only have one to live on.", "صورتان: كوكب أحمر وكوكب أزرق. ولدينا واحد فقط لنعيش عليه."),
      o("build", "Mars, avec ce qu'on y apprend pour la Terre", "Mars, with what it teaches us about Earth", "المريخ، مع ما يعلّمنا إياه عن الأرض", "Recycler l'eau, l'air, tout : les technologies martiennes serviront aux villes sèches.", "Recycling water, air, everything: Martian tech will serve dry cities.", "إعادة تدوير الماء والهواء وكل شيء: ستخدم تقنيات المريخ المدن الجافة."),
    ),
  },
  voices: {
    2007: C(
      T("Vous filmez un accident avec votre nouveau téléphone. Vous…", "You film an accident with your new phone. You…", "تصوّر حادثًا بهاتفك الجديد. أنت…"),
      o("care", "Rangez le téléphone et aidez", "Put the phone away and help", "تضع الهاتف جانبًا وتساعد", "Témoigner peut attendre. Aider, non.", "Bearing witness can wait. Helping can't.", "الشهادة يمكن أن تنتظر. أما المساعدة فلا."),
      o("curious", "Envoyez la vidéo à un journaliste", "Send the video to a journalist", "ترسل الفيديو إلى صحفي", "Il vérifie, floute les visages et publie. Le journalisme citoyen est né.", "He checks, blurs faces and publishes. Citizen journalism is born.", "يتحقق ويطمس الوجوه وينشر. وُلدت صحافة المواطن."),
      o("build", "Postez-la tout de suite", "Post it right away", "تنشره فورًا", "Elle devient virale… avec le visage d'une victime. Vous apprenez la leçon à vos dépens.", "It goes viral… showing a victim's face. You learn the lesson the hard way.", "ينتشر بسرعة… ويظهر فيه وجه ضحية. تتعلّم الدرس بالطريقة الصعبة."),
    ),
    2013: C(
      T("Après Snowden, votre rédaction doit protéger ses sources. Priorité ?", "After Snowden, your newsroom must protect its sources. Priority?", "بعد سنودن، على غرفة أخبارك حماية مصادرها. الأولوية؟"),
      o("build", "Installer une messagerie chiffrée", "Set up encrypted messaging", "تثبيت مراسلة مشفّرة", "Les lanceurs d'alerte peuvent enfin vous écrire en sécurité.", "Whistleblowers can finally write to you safely.", "صار بإمكان المبلّغين الكتابة إليك بأمان أخيرًا."),
      o("care", "Former toute l'équipe", "Train the whole team", "تدريب الفريق كله", "Le maillon faible n'est pas la technique, c'est l'humain pressé.", "The weak link isn't the tech, it's the rushed human.", "الحلقة الأضعف ليست التقنية، بل الإنسان المستعجل."),
      o("curious", "Enquêter sur qui collecte quoi", "Investigate who collects what", "التحقيق في من يجمع ماذا", "Votre série d'articles change deux lois.", "Your article series changes two laws.", "سلسلة مقالاتك تغيّر قانونين."),
    ),
    2023: C(
      T("Une photo choc arrive en rédaction. Elle est peut-être générée par IA.", "A shocking photo reaches the newsroom. It may be AI-generated.", "تصل صورة صادمة إلى غرفة الأخبار. قد تكون مولّدة بالذكاء الاصطناعي."),
      o("curious", "Chercher l'image d'origine", "Search for the original image", "تبحث عن الصورة الأصلية", "Recherche inversée : elle n'existait nulle part hier. Faux confirmé.", "Reverse search: it existed nowhere yesterday. Fake confirmed.", "بحث عكسي: لم تكن موجودة في أي مكان أمس. التزييف مؤكد."),
      o("care", "Ne pas publier tant qu'on doute", "Don't publish while in doubt", "لا تنشر ما دام الشك قائمًا", "Un concurrent publie et s'excuse le lendemain. Vous, non.", "A rival publishes and apologises next day. You don't have to.", "ينشرها منافس ويعتذر في اليوم التالي. أما أنت فلا."),
      o("build", "Écrire un article sur comment repérer les faux", "Write a piece on spotting fakes", "تكتب مقالًا عن كيفية كشف التزييف", "C'est votre article le plus lu de l'année.", "It's your most-read article of the year.", "إنه مقالك الأكثر قراءة هذا العام."),
    ),
    2041: C(
      T("Mardi noir. La fausse vidéo de guerre tourne depuis 20 minutes. Vous…", "Black Tuesday. The fake war video has been spreading for 20 minutes. You…", "الثلاثاء الأسود. ينتشر فيديو الحرب المزيّف منذ 20 دقيقة. أنت…"),
      o("curious", "Vérifiez la chaîne de signatures", "Check the signature chain", "تتحقق من سلسلة التواقيع", "Aucune signature. Vous publiez la preuve en 12 minutes.", "No signature. You publish the proof in 12 minutes.", "لا توقيع. تنشر الدليل في 12 دقيقة."),
      o("care", "Appelez la bibliothèque municipale", "Call the city library", "تتصل بالمكتبة البلدية", "Les bibliothécaires ont déjà trois indices. Ensemble, vous démontez le faux.", "The librarians already have three clues. Together you debunk the fake.", "لدى أمناء المكتبة ثلاثة أدلة بالفعل. معًا تفنّدون التزييف."),
      o("build", "Lancez une page de suivi en direct", "Launch a live tracking page", "تطلق صفحة متابعة مباشرة", "Des millions de lecteurs y trouvent du calme. La panique retombe.", "Millions of readers find calm there. The panic subsides.", "يجد ملايين القرّاء فيها الهدوء. ويخفت الذعر."),
    ),
  },
  space: {
    2006: C(
      T("Six ans, Pluton n'est plus une planète, vous pleurez. Votre mère vous dit…", "Age six, Pluto is no longer a planet, you're crying. Your mother tells you…", "في السادسة، لم يعد بلوتو كوكبًا، وأنت تبكي. تقول لك أمك…"),
      o("curious", "« Allons voir pourquoi au planétarium. »", "\"Let's find out why at the planetarium.\"", "«لنذهب ونكتشف السبب في القبة الفلكية.»", "Ce jour-là, vous apprenez que la science change d'avis. Et vous l'aimez pour ça.", "That day you learn science changes its mind. And you love it for that.", "في ذلك اليوم تتعلّم أن العلم يغيّر رأيه. وتحبه لهذا السبب."),
      o("care", "« Pluton est toujours là, elle n'a pas changé. »", "\"Pluto is still there, it hasn't changed.\"", "«بلوتو لا يزال هناك، لم يتغيّر.»", "Les mots changent, pas les mondes. Vous ne l'oublierez pas.", "Words change, worlds don't. You won't forget it.", "الكلمات تتغيّر، لا العوالم. لن تنسى ذلك."),
      o("build", "« Un jour, tu iras la voir de plus près. »", "\"One day you'll go and see it up close.\"", "«يومًا ما ستذهب لتراه عن قرب.»", "Vous fabriquez une fusée en carton le soir même.", "You build a cardboard rocket that very evening.", "تصنع صاروخًا من الكرتون في المساء نفسه."),
    ),
    2022: C(
      T("DART approche de l'astéroïde. On vous confie le dernier réglage.", "DART approaches the asteroid. You're given the final adjustment.", "يقترب دارت من الكويكب. يُعهد إليك بالضبط الأخير."),
      o("build", "Laissez la navigation autonome viser", "Let autonomous navigation aim", "تترك الملاحة الذاتية تصوّب", "À 11 millions de km, aucun humain ne pourrait réagir à temps. Impact parfait.", "At 11 million km, no human could react in time. Perfect impact.", "على بعد 11 مليون كم، لا يستطيع أي إنسان التفاعل في الوقت المناسب. اصطدام مثالي."),
      o("curious", "Gardez une caméra pour filmer l'impact", "Keep a camera to film the impact", "تحتفظ بكاميرا لتصوير الاصطدام", "Le petit cubesat italien LICIACube envoie les images du panache.", "The small Italian cubesat LICIACube sends back images of the plume.", "يرسل القمر الصغير الإيطالي LICIACube صور السحابة الناتجة."),
      o("care", "Vérifiez que rien ne menace la Terre après", "Check nothing threatens Earth afterwards", "تتحقق من أن لا شيء يهدد الأرض بعد ذلك", "Les calculs sont formels : aucun risque. Le test pouvait avoir lieu.", "The calculations are clear: no risk. The test could go ahead.", "الحسابات قاطعة: لا خطر. كان بالإمكان إجراء الاختبار."),
    ),
    2031: C(
      T("L'ISS va plonger dans le Pacifique. On vous laisse sauver un seul objet.", "The ISS is about to plunge into the Pacific. You may save one object.", "محطة الفضاء الدولية على وشك السقوط في المحيط الهادئ. يمكنك إنقاذ قطعة واحدة."),
      o("care", "Le carnet de dessins des enfants des astronautes", "The astronauts' children's drawing book", "دفتر رسومات أطفال الرواد", "Trente ans de dessins envoyés là-haut. Il est au musée de 2046.", "Thirty years of drawings sent up there. It's in the 2046 museum.", "ثلاثون عامًا من الرسومات أُرسلت إلى هناك. إنه في متحف 2046."),
      o("curious", "Les échantillons d'expériences", "The experiment samples", "عينات التجارب", "Des bactéries qui ont vécu dix ans en orbite. Les biologistes vous remercient.", "Bacteria that lived ten years in orbit. Biologists thank you.", "بكتيريا عاشت عشر سنوات في المدار. علماء الأحياء يشكرونك."),
      o("build", "Une pièce de la structure, pour la réutiliser", "A structural part, to reuse it", "قطعة من الهيكل لإعادة استخدامها", "Elle est intégrée à la station suivante. L'ISS continue, un peu.", "It's built into the next station. The ISS lives on, a little.", "تُدمج في المحطة التالية. تستمر المحطة الدولية، قليلًا."),
    ),
    2039: C(
      T("Avant le départ pour Mars, vous enregistrez un message pour la Terre. Vous dites…", "Before leaving for Mars, you record a message for Earth. You say…", "قبل الانطلاق نحو المريخ، تسجّل رسالة إلى الأرض. تقول…"),
      o("care", "« Prenez soin d'elle pendant notre absence. »", "\"Take care of her while we're gone.\"", "«اعتنوا بها في غيابنا.»", "Le message est diffusé dans toutes les écoles le jour de l'atterrissage.", "The message is played in every school on landing day.", "تُبثّ الرسالة في كل المدارس يوم الهبوط."),
      o("curious", "« Nous revenons avec des réponses. »", "\"We'll come back with answers.\"", "«سنعود ومعنا أجوبة.»", "Et peut-être avec des traces de vie. Vous ne le savez pas encore.", "And maybe with traces of life. You don't know it yet.", "وربما مع آثار حياة. لكنك لا تعرف ذلك بعد."),
      o("build", "« Le prochain équipage, ce sera vous. »", "\"The next crew will be you.\"", "«الطاقم التالي سيكون أنتم.»", "Dix ans plus tard, une élève qui l'a entendu sera astronaute.", "Ten years later, a pupil who heard it will become an astronaut.", "بعد عشر سنوات، ستصبح تلميذة سمعتها رائدة فضاء."),
    ),
  },
  code: {
    2008: C(
      T("Satoshi publie le livre blanc de Bitcoin. Pixel te demande : on fait quoi ?", "Satoshi publishes the Bitcoin white paper. Pixel asks: what do we do?", "ينشر ساتوشي الورقة البيضاء لبيتكوين. يسألك بكسل: ماذا نفعل؟"),
      o("curious", "Le lire en entier, ce soir", "Read all of it tonight", "نقرؤها كاملة الليلة", "Neuf pages. Tu comprends la blockchain avant tout le monde, et ses limites aussi.", "Nine pages. You understand blockchain before anyone else, and its limits too.", "تسع صفحات. تفهم سلسلة الكتل قبل الجميع، وحدودها أيضًا."),
      o("care", "Se demander combien d'énergie ça va consommer", "Wonder how much energy it will use", "نتساءل كم من الطاقة ستستهلك", "Excellente question. Il faudra quinze ans pour qu'on la prenne au sérieux.", "Excellent question. It will take fifteen years for people to take it seriously.", "سؤال ممتاز. سيستغرق الأمر خمسة عشر عامًا حتى يؤخذ بجدية."),
      o("build", "Coder un petit portefeuille", "Code a small wallet", "نبرمج محفظة صغيرة", "Ton premier projet open source. Trois étoiles sur la forge. C'est un début !", "Your first open-source project. Three stars on the forge. It's a start!", "أول مشروع مفتوح المصدر لك. ثلاث نجوم على المنصة. إنها بداية!"),
    ),
    2018: C(
      T("Ton appli collecte des données inutiles. Le RGPD arrive dans un mois.", "Your app collects useless data. GDPR arrives in a month.", "تطبيقك يجمع بيانات لا حاجة إليها. اللائحة الأوروبية تدخل حيز التنفيذ بعد شهر."),
      o("build", "Supprimer tout ce qui ne sert pas", "Delete everything that's not needed", "تحذف كل ما لا فائدة منه", "Moins de données, moins de risques, et une base trois fois plus légère.", "Less data, less risk, and a database three times lighter.", "بيانات أقل، مخاطر أقل، وقاعدة بيانات أخف بثلاث مرات."),
      o("care", "Demander leur avis aux utilisateurs", "Ask the users", "تسأل المستخدمين", "Ils te remercient de la question. La confiance, ça se construit.", "They thank you for asking. Trust is something you build.", "يشكرونك على السؤال. الثقة تُبنى."),
      o("curious", "Lire le règlement en entier", "Read the whole regulation", "تقرأ اللائحة كاملة", "99 articles. Tu deviens l'expert RGPD de toute l'équipe.", "99 articles. You become the whole team's GDPR expert.", "99 مادة. تصبح خبير اللائحة في فريقك كله."),
    ),
    2029: C(
      T("Grand Silence. Le serveur de ton club est tombé. Tu…", "Great Silence. Your club's server is down. You…", "الصمت الكبير. خادم ناديك متوقف. أنت…"),
      o("build", "Montes un réseau maillé avec trois vieux routeurs", "Set up a mesh network with three old routers", "تُنشئ شبكة متشابكة بثلاثة موجّهات قديمة", "Le quartier communique de nouveau en 4 heures. Pixel est fier de toi.", "The neighbourhood communicates again in 4 hours. Pixel is proud of you.", "يعود الحيّ للتواصل في 4 ساعات. بكسل فخور بك."),
      o("care", "Vas aider la mairie avec ta radio", "Go help the town hall with your radio", "تذهب لمساعدة البلدية بجهاز الراديو", "Tu relaies les messages des pompiers toute la nuit.", "You relay the firefighters' messages all night.", "تنقل رسائل الإطفائيين طوال الليل."),
      o("curious", "Notes tout ce qui a lâché, et pourquoi", "Note everything that failed, and why", "تدوّن كل ما تعطّل، ولماذا", "Ton rapport devient un guide de résilience utilisé dans 40 pays.", "Your report becomes a resilience guide used in 40 countries.", "يصبح تقريرك دليلًا للصمود يُستخدم في 40 دولة."),
    ),
    2038: C(
      T("Tu trouves un vieux programme en C de 1994, sans auteur. Tu…", "You find an old 1994 C program, no author. You…", "تجد برنامجًا قديمًا بلغة C من 1994، بلا مؤلف. أنت…"),
      o("care", "Documentes-le pour les suivants", "Document it for whoever comes next", "توثّقه لمن يأتي بعدك", "Tes commentaires sauveront quelqu'un en 2060.", "Your comments will save someone in 2060.", "تعليقاتك ستنقذ أحدهم عام 2060."),
      o("build", "Le patches et ajoutes des tests", "Patch it and add tests", "ترقّعه وتضيف اختبارات", "Il tourne toujours, maintenant avec 64 bits et 200 tests.", "It still runs, now with 64 bits and 200 tests.", "لا يزال يعمل، الآن بـ64 بت و200 اختبار."),
      o("curious", "Cherches qui l'a écrit", "Find out who wrote it", "تبحث عمّن كتبه", "Une retraitée de 74 ans. Elle vient expliquer son code en visio. Moment magique.", "A 74-year-old retiree. She explains her code on a video call. Magic moment.", "متقاعدة عمرها 74 عامًا. تشرح شيفرتها عبر مكالمة فيديو. لحظة ساحرة."),
    ),
  },
  nights: {
    2007: C(
      T("Première Nuit, 3 h du matin. Votre équipe s'endort. Vous…", "First Night, 3 a.m. Your team is falling asleep. You…", "الليلة الأولى، الثالثة فجرًا. فريقك يغفو. أنت…"),
      o("care", "Faites une pause crêpes pour tout le monde", "Make a pancake break for everyone", "تحضّر استراحة كريب للجميع", "Tradition lancée. On fait encore des crêpes en 2046.", "Tradition launched. There are still pancakes in 2046.", "انطلق التقليد. لا يزال الكريب حاضرًا في 2046."),
      o("build", "Codez la dernière fonctionnalité seul", "Code the last feature alone", "تبرمج الميزة الأخيرة وحدك", "Elle marche à 7h58. Le soleil se lève, vous rendez à temps.", "It works at 7:58. The sun rises, you submit on time.", "تعمل عند 7:58. تشرق الشمس، وتسلّم في الوقت."),
      o("curious", "Allez voir ce que font les autres équipes", "Go see what other teams are doing", "تذهب لترى ما تفعله الفرق الأخرى", "Vous vous faites des amis pour vingt ans.", "You make friends for twenty years.", "تكسب أصدقاء لعشرين عامًا."),
    ),
    2016: C(
      T("Le sujet : aider les réfugiés. Par où commencer ?", "The subject: helping refugees. Where to start?", "الموضوع: مساعدة اللاجئين. من أين نبدأ؟"),
      o("care", "Parler à une association sur place", "Talk to an association on site", "التحدث مع جمعية في الميدان", "Ils vous disent ce dont ils ont vraiment besoin : une traduction hors ligne.", "They tell you what they really need: offline translation.", "يخبرونك بما يحتاجونه فعلًا: ترجمة دون اتصال."),
      o("build", "Une carte des services d'accueil", "A map of reception services", "خريطة لخدمات الاستقبال", "Simple, rapide, utile. Le jury la note parmi les meilleures.", "Simple, fast, useful. The jury ranks it among the best.", "بسيطة وسريعة ومفيدة. يصنّفها التحكيم ضمن الأفضل."),
      o("curious", "Étudier les projets existants", "Study existing projects", "دراسة المشاريع الموجودة", "Vous évitez de réinventer la roue et contribuez à un projet libre.", "You avoid reinventing the wheel and contribute to a free project.", "تتجنب إعادة اختراع العجلة وتساهم في مشروع حر."),
    ),
    2026: C(
      T("20ᵉ Nuit. Le sujet du musée apparaît. Votre première idée ?", "20th Night. The museum subject appears. Your first idea?", "الليلة العشرون. يظهر موضوع المتحف. فكرتك الأولى؟"),
      o("curious", "Une salle par année, avec des sources", "One room per year, with sources", "قاعة لكل عام، مع المصادر", "Hou hou… c'est exactement le musée dans lequel vous êtes.", "Hoo hoo… that's exactly the museum you're standing in.", "هو هو… هذا بالضبط المتحف الذي تقف فيه."),
      o("build", "Des visites qui racontent une histoire", "Tours that tell a story", "جولات تحكي قصة", "Et vous voilà, en train d'en suivre une.", "And here you are, following one.", "وها أنت تتبع واحدة منها."),
      o("care", "Un musée lisible par tout le monde, en trois langues", "A museum everyone can read, in three languages", "متحف يقرؤه الجميع، بثلاث لغات", "Essayez le bouton ع en haut : c'était votre idée.", "Try the ع button at the top: that was your idea.", "جرّب زر «ع» في الأعلى: كانت تلك فكرتك."),
    ),
    2038: C(
      T("La Nuit du Grand Patch se tient en janvier. Vous rejoignez…", "The Night of the Great Patch is held in January. You join…", "تُقام ليلة الترقيع الكبير في يناير. تنضم إلى…"),
      o("build", "L'équipe des pompes à eau", "The water-pump team", "فريق مضخات المياه", "Une ville entière garde l'eau courante grâce à vous.", "A whole city keeps running water thanks to you.", "مدينة بأكملها تحتفظ بالمياه الجارية بفضلك."),
      o("care", "La hotline pour les petites associations", "The hotline for small associations", "الخط الساخن للجمعيات الصغيرة", "Personne n'y pensait. 3 000 associations sauvées.", "Nobody had thought of them. 3,000 associations saved.", "لم يفكر بها أحد. أُنقذت 3000 جمعية."),
      o("curious", "L'équipe qui cartographie le vieux code", "The team mapping old code", "الفريق الذي يرسم خرائط الشيفرة القديمة", "Votre carte devient le premier atlas du code mondial.", "Your map becomes the first atlas of the world's code.", "تصبح خريطتك أول أطلس لشيفرة العالم."),
    ),
    2046: C(
      T("40ᵉ Nuit. On vous invite à lancer le top départ. Vous dites…", "40th Night. You're invited to give the starting signal. You say…", "الليلة الأربعون. تُدعى لإعطاء إشارة الانطلاق. تقول…"),
      o("curious", "« Posez des questions que personne n'a posées. »", "\"Ask questions no one has asked.\"", "«اطرحوا أسئلة لم يطرحها أحد.»", "Six mille têtes se penchent sur leurs claviers.", "Six thousand heads bend over their keyboards.", "ستة آلاف رأس تنحني على لوحات المفاتيح."),
      o("care", "« Codez pour quelqu'un que vous ne rencontrerez jamais. »", "\"Code for someone you'll never meet.\"", "«برمجوا لشخص لن تلتقوه أبدًا.»", "La phrase est gravée au-dessus de la porte du hub lunaire.", "The sentence is engraved above the lunar hub's door.", "نُقشت الجملة فوق باب الموقع القمري."),
      o("build", "« Jusqu'au lever du soleil ! »", "\"Until sunrise!\"", "«حتى شروق الشمس!»", "Le cri historique, depuis 2007. La salle explose.", "The historic cry, since 2007. The room erupts.", "الهتاف التاريخي منذ 2007. تنفجر القاعة حماسًا."),
    ),
  },
};
