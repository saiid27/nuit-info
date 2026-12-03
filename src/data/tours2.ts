import { T, type Choice, type L, type Tour, type Trait } from "../types";

const o = (trait: Trait, lf: string, le: string, la: string, rf: string, re: string, ra: string) => ({ trait, label: T(lf, le, la), reply: T(rf, re, ra) });
const C = (q: L, ...options: ReturnType<typeof o>[]): Choice => ({ q, options });

export const TOURS_2: Tour[] = [
  {
    id: "games",
    icon: "gamepad",
    color: "#ff7ab6",
    title: T("Jeux & Imaginaires", "Games & Imagination", "الألعاب والخيال"),
    subtitle: T(
      "Comment le jeu vidéo est passé du salon à l'école, à la science et à la Lune.",
      "How video games went from the living room to school, science and the Moon.",
      "كيف انتقلت ألعاب الفيديو من غرفة الجلوس إلى المدرسة والعلم والقمر.",
    ),
    guide: { name: T("Léa", "Léa", "ليا"), role: T("game designer dans un studio de Bordeaux, 2046", "game designer at a Bordeaux studio, 2046", "مصممة ألعاب في استوديو ببوردو، 2046") },
    prologue: T(
      "Une manette se met à vibrer dans vos mains. Sur l'écran : « Appuyez sur START pour traverser 40 ans. » Léa apparaît : « Dans ce jeu, chaque niveau est une année. Et c'est toi qui joues. »",
      "A controller starts vibrating in your hands. On screen: \"Press START to cross 40 years.\" Léa appears: \"In this game, every level is a year. And you're the player.\"",
      "تهتز يد التحكم بين يديك. على الشاشة: «اضغط START لتعبر 40 عامًا.» تظهر ليا: «في هذه اللعبة، كل مستوى عام. وأنت اللاعب.»",
    ),
    stops: [
      {
        year: 2006,
        text: T(
          "Niveau 1. Une console arrive avec une manette qu'on agite comme une raquette. Pour la première fois, des grands-parents jouent au bowling dans le salon.",
          "Level 1. A console arrives with a controller you swing like a racket. For the first time, grandparents bowl in the living room.",
          "المستوى 1. تصل منصة ألعاب بيد تحكم تلوّح بها كمضرب. لأول مرة، يلعب الأجداد البولينغ في غرفة الجلوس.",
        ),
        choice: C(
          T("Votre grand-père veut essayer. Vous…", "Your grandfather wants to try. You…", "جدّك يريد أن يجرّب. أنت…"),
          o("care", "Lui expliquez doucement les boutons", "Gently explain the buttons", "تشرح له الأزرار بلطف", "Il gagne la partie suivante. Le jeu vient de rassembler trois générations.", "He wins the next game. The game has just brought three generations together.", "يفوز بالجولة التالية. لقد جمعت اللعبة للتو ثلاثة أجيال."),
          o("curious", "Démontez la manette pour voir les capteurs", "Take the controller apart to see the sensors", "تفكك يد التحكم لترى المستشعرات", "Un accéléromètre et une caméra infrarouge. Vous voulez devenir ingénieur·e.", "An accelerometer and an infrared camera. You want to become an engineer.", "مقياس تسارع وكاميرا بالأشعة تحت الحمراء. تريد أن تصبح مهندسًا."),
          o("build", "Inventez un nouveau jeu avec", "Invent a new game with it", "تخترع لعبة جديدة بها", "Votre « bataille de casseroles » devient la règle de toutes les fêtes de famille.", "Your \"saucepan battle\" becomes the rule at every family party.", "تصبح «معركة القدور» التي ابتكرتها قاعدة في كل احتفال عائلي."),
        ),
      },
      {
        year: 2009,
        text: T(
          "Niveau 2. Un développeur suédois publie un jeu fait de cubes, sans but imposé. Des millions d'enfants construisent des cathédrales, des circuits, des villes entières.",
          "Level 2. A Swedish developer releases a game made of cubes, with no set goal. Millions of children build cathedrals, circuits, whole cities.",
          "المستوى 2. ينشر مطوّر سويدي لعبة مصنوعة من المكعبات، بلا هدف مفروض. يبني ملايين الأطفال كاتدرائيات ودوائر ومدنًا كاملة.",
        ),
        ask: {
          q: T("Quel jeu de cubes, né en 2009, servira plus tard dans les écoles ?", "Which cube game, born in 2009, will later be used in schools?", "ما لعبة المكعبات التي وُلدت عام 2009 وستُستخدم لاحقًا في المدارس؟"),
          options: [T("Minecraft", "Minecraft", "ماينكرافت"), T("Tetris", "Tetris", "تتريس"), T("Pac-Man", "Pac-Man", "باك مان")],
          answer: 0,
        },
      },
      {
        year: 2012,
        text: T(
          "Niveau 3. Le studio bordelais Asobo est partenaire de la Nuit de l'Info. Quelques années plus tard, il recréera la Terre entière dans un simulateur de vol, à partir de données satellites.",
          "Level 3. Bordeaux studio Asobo is a Night of Info partner. A few years later it will recreate the entire Earth in a flight simulator, from satellite data.",
          "المستوى 3. استوديو أسوبو من بوردو شريك في ليلة المعلوماتية. بعد سنوات قليلة، سيعيد بناء الأرض بأكملها في محاكي طيران، انطلاقًا من بيانات الأقمار الصناعية.",
        ),
      },
      {
        year: 2016,
        text: T(
          "Niveau 4. La réalité augmentée envahit les rues : des millions de joueurs sortent marcher pour attraper des créatures virtuelles.",
          "Level 4. Augmented reality floods the streets: millions of players go out walking to catch virtual creatures.",
          "المستوى 4. يغزو الواقع المعزَّز الشوارع: يخرج ملايين اللاعبين للمشي لاصطياد مخلوقات افتراضية.",
        ),
        choice: C(
          T("Une créature rare apparaît… au milieu d'un carrefour.", "A rare creature appears… in the middle of a crossroads.", "يظهر مخلوق نادر… في وسط تقاطع طرق."),
          o("care", "Vous attendez le feu vert", "You wait for the green light", "تنتظر الضوء الأخضر", "Sage. Un an plus tard, le sujet de la Nuit sera… la sécurité routière.", "Wise. A year later, the Night's subject will be… road safety.", "حكيم. بعد عام، سيكون موضوع الليلة… السلامة المرورية."),
          o("build", "Vous écrivez au studio pour déplacer les créatures", "You write to the studio to move creatures", "تكتب إلى الاستوديو لنقل المخلوقات", "Les studios apprennent à ne plus placer de lieux de jeu dangereux.", "Studios learn to stop placing dangerous game spots.", "تتعلّم الاستوديوهات التوقف عن وضع أماكن لعب خطرة."),
          o("curious", "Vous étudiez comment la carte est générée", "You study how the map is generated", "تدرس كيف تُولَّد الخريطة", "Elle vient de données collaboratives. Vous découvrez OpenStreetMap.", "It comes from crowd-sourced data. You discover OpenStreetMap.", "تأتي من بيانات تشاركية. تكتشف OpenStreetMap."),
        ),
      },
      {
        year: 2020,
        text: T(
          "Niveau 5. Confinement. Les amis se retrouvent dans des mondes virtuels ; un concert dans un jeu rassemble plus de 12 millions de spectateurs.",
          "Level 5. Lockdown. Friends meet in virtual worlds; a concert inside a game draws over 12 million viewers.",
          "المستوى 5. الحجر. يلتقي الأصدقاء في عوالم افتراضية، وتجمع حفلة داخل لعبة أكثر من 12 مليون متفرج.",
        ),
        ask: {
          q: T("Pourquoi les jeux en ligne ont-ils autant compté en 2020 ?", "Why did online games matter so much in 2020?", "لماذا كانت الألعاب عبر الإنترنت مهمة إلى هذا الحد عام 2020؟"),
          options: [T("Ils permettaient de se retrouver malgré le confinement", "They let people meet despite lockdown", "أتاحت اللقاء رغم الحجر"), T("Ils étaient obligatoires", "They were mandatory", "كانت إلزامية"), T("Ils soignaient le virus", "They cured the virus", "كانت تعالج الفيروس")],
          answer: 0,
        },
      },
      {
        year: 2022,
        text: T(
          "Niveau 6. Les IA génèrent des images en quelques secondes. Les illustratrices et illustrateurs se demandent : qui est l'artiste ?",
          "Level 6. AIs generate images in seconds. Illustrators ask: who is the artist?",
          "المستوى 6. تولّد أنظمة الذكاء الاصطناعي الصور في ثوانٍ. يتساءل الرسامون: من هو الفنان؟",
        ),
        choice: C(
          T("Votre studio veut remplacer la dessinatrice par une IA.", "Your studio wants to replace the illustrator with an AI.", "يريد استوديوك استبدال الرسامة بذكاء اصطناعي."),
          o("care", "Vous défendez la dessinatrice", "You stand up for the illustrator", "تدافع عن الرسامة", "Elle reste, et devient directrice artistique. Son style est inimitable.", "She stays, and becomes art director. Her style is inimitable.", "تبقى، وتصبح مديرة فنية. أسلوبها لا يمكن تقليده."),
          o("build", "Vous lui proposez d'utiliser l'IA comme brouillon", "You suggest she use AI for rough drafts", "تقترح عليها استخدام الذكاء الاصطناعي كمسودة", "Elle teste, garde ce qui l'aide, jette le reste. Elle décide.", "She tests it, keeps what helps, throws out the rest. She decides.", "تجرّب، وتحتفظ بما يفيدها، وترمي الباقي. هي من تقرر."),
          o("curious", "Vous demandez sur quelles images l'IA a appris", "You ask what images the AI learned from", "تسأل على أي صور تعلّم الذكاء الاصطناعي", "La question des droits d'auteur deviendra un grand débat juridique.", "The copyright question will become a major legal debate.", "ستصبح مسألة حقوق المؤلف جدلًا قانونيًا كبيرًا."),
        ),
      },
      {
        year: 2028,
        text: T(
          "Niveau 7. Les grands studios rendent tous leurs jeux jouables à une main, sans la vue ou sans l'ouïe. L'accessibilité devient un critère de note.",
          "Level 7. Major studios make all their games playable one-handed, without sight or without hearing. Accessibility becomes a review criterion.",
          "المستوى 7. تجعل الاستوديوهات الكبرى كل ألعابها قابلة للعب بيد واحدة، أو دون بصر أو سمع. وتصبح إتاحة الوصول معيارًا للتقييم.",
        ),
      },
      {
        year: 2036,
        text: T(
          "Niveau 8. Une partie en ligne réunit des joueurs de 30 pays, chacun parlant sa langue, traduite en direct. Les insultes, elles, ne sont pas traduites.",
          "Level 8. An online match brings together players from 30 countries, each speaking their own language, translated live. Insults, however, aren't translated.",
          "المستوى 8. تجمع مباراة عبر الإنترنت لاعبين من 30 دولة، كلٌّ يتكلم لغته مع ترجمة فورية. أما الشتائم فلا تُترجم.",
        ),
        choice: C(
          T("Votre équipe perd contre une équipe du Caire. Vous…", "Your team loses to a team from Cairo. You…", "يخسر فريقك أمام فريق من القاهرة. أنت…"),
          o("care", "Les félicitez en arabe, sans traducteur", "Congratulate them in Arabic, without the translator", "تهنئهم بالعربية دون مترجم", "« مبروك! » Ils répondent avec un cœur. Vous jouez ensemble depuis.", "\"مبروك!\" They reply with a heart. You've played together ever since.", "«مبروك!» يردّون بقلب. ومنذ ذلك الحين تلعبون معًا."),
          o("curious", "Leur demandez leur stratégie", "Ask them their strategy", "تسألهم عن استراتيجيتهم", "Ils vous l'expliquent pendant une heure. Vous gagnez la revanche.", "They explain it for an hour. You win the rematch.", "يشرحونها لك ساعة كاملة. وتفوز في مباراة الثأر."),
          o("build", "Proposez un tournoi entre vos deux écoles", "Propose a tournament between your two schools", "تقترح بطولة بين مدرستيكما", "Le tournoi devient annuel, entre 40 écoles.", "The tournament becomes annual, between 40 schools.", "تصبح البطولة سنوية بين 40 مدرسة."),
        ),
      },
      {
        year: 2041,
        text: T(
          "Niveau 9. Après le Mardi noir, le jeu le plus joué dans les écoles est un jeu d'enquête : repérer les faux, remonter les sources. Gagner, c'est vérifier.",
          "Level 9. After Black Tuesday, the most-played game in schools is an investigation game: spot fakes, trace sources. Winning means verifying.",
          "المستوى 9. بعد الثلاثاء الأسود، اللعبة الأكثر لعبًا في المدارس لعبة تحقيق: اكتشف التزييف وتتبّع المصادر. الفوز يعني التحقق.",
        ),
      },
      {
        year: 2046,
        text: T(
          "Dernier niveau. Sur le hub lunaire de la Nuit de l'Info, quatre astronautes codent un jeu à faible gravité. Le boss final ? Le lever du soleil, dans quatorze jours. Game over… ou plutôt, game on.",
          "Final level. At the Night of Info's lunar hub, four astronauts code a low-gravity game. The final boss? Sunrise, in fourteen days. Game over… or rather, game on.",
          "المستوى الأخير. في الموقع القمري لليلة المعلوماتية، يبرمج أربعة رواد لعبة بجاذبية منخفضة. الزعيم الأخير؟ شروق الشمس، بعد أربعة عشر يومًا. انتهت اللعبة… أو بالأحرى، بدأت اللعبة.",
        ),
      },
    ],
  },
  {
    id: "cities",
    icon: "city",
    color: "#34d399",
    title: T("Villes vivantes", "Living Cities", "مدن حيّة"),
    subtitle: T(
      "Se déplacer, respirer, se rafraîchir : comment nos villes ont appris à prendre soin de nous.",
      "Moving, breathing, cooling down: how our cities learned to take care of us.",
      "التنقّل والتنفّس والتبريد: كيف تعلّمت مدننا أن تعتني بنا.",
    ),
    guide: { name: T("Inès", "Inès", "إيناس"), role: T("urbaniste à Casablanca, 2046", "urban planner in Casablanca, 2046", "مخطِّطة حضرية في الدار البيضاء، 2046") },
    prologue: T(
      "Un tram silencieux s'arrête devant vous. Inès vous fait signe : « Monte. Cette ligne traverse quarante ans de villes. À chaque arrêt, tu deviendras urbaniste pour une décision. »",
      "A silent tram stops in front of you. Inès waves: \"Hop on. This line crosses forty years of cities. At each stop, you'll be the planner for one decision.\"",
      "يتوقف أمامك ترامواي صامت. تشير إليك إيناس: «اصعد. هذا الخط يعبر أربعين عامًا من المدن. عند كل محطة، ستصبح مخطِّطًا لقرار واحد.»",
    ),
    stops: [
      {
        year: 2007,
        text: T(
          "Premier arrêt. Une carte et un GPS tiennent dans la poche. On ne se perd plus… mais on lève moins les yeux.",
          "First stop. A map and GPS fit in your pocket. Nobody gets lost any more… but people look up less.",
          "المحطة الأولى. خريطة ونظام تحديد مواقع في الجيب. لم يعد أحد يضيع… لكن الناس صاروا يرفعون أعينهم أقل.",
        ),
      },
      {
        year: 2010,
        text: T(
          "Un volcan cloue les avions au sol. Les trains se remplissent, les voyageurs partagent leurs voitures. Cette année-là, la Nuit de l'Info code justement… le covoiturage.",
          "A volcano grounds the planes. Trains fill up, travellers share cars. That year, the Night of Info happens to code… carpooling.",
          "بركان يُبقي الطائرات على الأرض. تمتلئ القطارات ويتشارك المسافرون السيارات. وفي ذلك العام، تبرمج ليلة المعلوماتية… النقل التشاركي بالذات.",
        ),
        choice: C(
          T("Vous êtes bloqué·e à Paris, il faut rejoindre Marseille. Vous…", "You're stuck in Paris and need to reach Marseille. You…", "أنت عالق في باريس وعليك الوصول إلى مرسيليا. أنت…"),
          o("care", "Proposez votre voiture à trois inconnus", "Offer your car to three strangers", "تعرض سيارتك على ثلاثة غرباء", "Huit heures de route, trois nouveaux amis. L'un d'eux est votre futur associé.", "Eight hours on the road, three new friends. One of them becomes your business partner.", "ثماني ساعات على الطريق وثلاثة أصدقاء جدد. أحدهم سيصبح شريكك في العمل."),
          o("build", "Codez une appli de covoiturage d'urgence", "Code an emergency carpool app", "تبرمج تطبيقًا للنقل التشاركي الطارئ", "500 trajets partagés en une semaine. Votre code est réutilisé à la Nuit.", "500 shared trips in a week. Your code is reused at the Night.", "500 رحلة مشتركة في أسبوع. تُعاد استخدام شيفرتك في الليلة."),
          o("curious", "Prenez le train et observez le réseau", "Take the train and study the network", "تستقل القطار وتدرس الشبكة", "Vous comprenez que le rail est la colonne vertébrale d'une ville durable.", "You realise rail is the backbone of a sustainable city.", "تدرك أن السكك الحديدية هي العمود الفقري للمدينة المستدامة."),
        ),
      },
      {
        year: 2015,
        text: T(
          "À Paris, 196 délégations signent l'Accord. Les maires du monde promettent de faire leur part : les villes émettent plus de 70 % du CO₂.",
          "In Paris, 196 delegations sign the Agreement. Mayors worldwide pledge to do their part: cities emit over 70% of CO₂.",
          "في باريس، توقّع 196 وفدًا على الاتفاق. ويتعهد رؤساء البلديات حول العالم بأداء دورهم: فالمدن تُصدر أكثر من 70% من ثاني أكسيد الكربون.",
        ),
      },
      {
        year: 2017,
        text: T(
          "La Nuit de l'Info s'attaque à la sécurité routière : « En route pour la fête ! ». Des étudiants inventent des applis pour rentrer sans danger.",
          "The Night of Info tackles road safety: \"On the road to the party!\". Students invent apps to get home safely.",
          "تتصدى ليلة المعلوماتية للسلامة المرورية: «في الطريق إلى الحفلة!». يخترع الطلاب تطبيقات للعودة إلى المنزل بأمان.",
        ),
      },
      {
        year: 2020,
        text: T(
          "Confinement. Les rues se vident ; on entend les oiseaux. Plusieurs villes tracent en quelques nuits des pistes cyclables temporaires.",
          "Lockdown. Streets empty out; you hear birds. Several cities paint temporary bike lanes in a few nights.",
          "الحجر. تفرغ الشوارع، وتُسمع العصافير. ترسم عدة مدن مسارات مؤقتة للدراجات في ليالٍ قليلة.",
        ),
        choice: C(
          T("Le confinement s'achève. Faut-il garder les pistes cyclables provisoires ?", "Lockdown ends. Should the temporary bike lanes stay?", "ينتهي الحجر. هل يجب الإبقاء على مسارات الدراجات المؤقتة؟"),
          o("build", "Oui, et les rendre permanentes", "Yes, and make them permanent", "نعم، وجعلها دائمة", "C'est ce que feront plusieurs grandes villes. Le vélo y explose.", "That's what several big cities will do. Cycling booms there.", "هذا ما ستفعله عدة مدن كبرى. ويزدهر فيها ركوب الدراجات."),
          o("curious", "Compter d'abord qui les utilise", "First count who uses them", "عدّ مستخدميها أولًا", "Les capteurs montrent une hausse de 60 % des cyclistes. La preuve convainc.", "Sensors show a 60% rise in cyclists. The evidence convinces.", "تُظهر المستشعرات ارتفاعًا بنسبة 60% في عدد راكبي الدراجات. الدليل يُقنع."),
          o("care", "Demander aux commerçants et aux habitants", "Ask shopkeepers and residents", "تسأل التجار والسكان", "Ils veulent aussi des bancs et des arbres. Le projet s'enrichit.", "They also want benches and trees. The project gets better.", "يريدون أيضًا مقاعد وأشجارًا. ويغتني المشروع."),
        ),
      },
      {
        year: 2024,
        text: T(
          "Paris accueille les Jeux. Après un siècle d'interdiction, on nage de nouveau dans la Seine pour des épreuves olympiques, grâce à de gros travaux d'assainissement.",
          "Paris hosts the Games. After a century-long ban, people swim in the Seine again for Olympic events, thanks to major clean-up works.",
          "تستضيف باريس الألعاب. بعد قرن من الحظر، يُسبح مجددًا في نهر السين في منافسات أولمبية، بفضل أشغال تطهير كبرى.",
        ),
        ask: {
          q: T("Dans quel fleuve des épreuves olympiques de nage ont-elles eu lieu en 2024 ?", "In which river did Olympic swimming events take place in 2024?", "في أي نهر أُقيمت منافسات سباحة أولمبية عام 2024؟"),
          options: [T("La Seine", "The Seine", "السين"), T("Le Rhin", "The Rhine", "الراين"), T("La Loire", "The Loire", "اللوار")],
          answer: 0,
        },
      },
      {
        year: 2029,
        text: T(
          "Grand Silence. Plus de GPS, plus de feux connectés. Les villes qui avaient gardé des cartes papier et des agents de circulation s'en sortent le mieux.",
          "Great Silence. No GPS, no connected traffic lights. Cities that kept paper maps and traffic officers cope best.",
          "الصمت الكبير. لا نظام تحديد مواقع ولا إشارات مرور متصلة. المدن التي احتفظت بالخرائط الورقية وشرطة المرور هي الأقدر على الصمود.",
        ),
        ask: {
          q: T("Quelle leçon les urbanistes tirent-ils du Grand Silence ?", "What lesson do planners draw from the Great Silence?", "ما الدرس الذي يستخلصه المخطِّطون من الصمت الكبير؟"),
          options: [T("Une ville doit pouvoir fonctionner en mode dégradé", "A city must be able to run in degraded mode", "يجب أن تتمكن المدينة من العمل في وضع متدهور"), T("Il faut plus d'écrans", "We need more screens", "نحتاج إلى مزيد من الشاشات"), T("Il faut supprimer les cartes", "Maps should be abolished", "يجب إلغاء الخرائط")],
          answer: 0,
        },
      },
      {
        year: 2035,
        text: T(
          "Les voitures neuves sont électriques, les rues plus calmes. Les navettes autonomes relient d'abord les villages aux gares, pas les centres-villes.",
          "New cars are electric, streets are calmer. Self-driving shuttles first link villages to stations, not city centres.",
          "السيارات الجديدة كهربائية، والشوارع أهدأ. تربط الحافلات ذاتية القيادة القرى بالمحطات أولًا، لا وسط المدن.",
        ),
        choice: C(
          T("Votre rue se libère des voitures. Qu'en faites-vous ?", "Your street is freed from cars. What do you do with it?", "تتحرر شارعك من السيارات. ماذا تفعل به؟"),
          o("care", "Une cour pour les enfants, à l'ombre", "A shaded playground for children", "ساحة مظللة للأطفال", "Les parents disent que c'est la meilleure décision de la décennie.", "Parents say it's the best decision of the decade.", "يقول الآباء إنه أفضل قرار في العقد."),
          o("build", "Un jardin potager partagé", "A shared vegetable garden", "حديقة خضروات مشتركة", "Tomates, menthe, voisins qui se parlent enfin.", "Tomatoes, mint, neighbours finally talking to each other.", "طماطم ونعناع وجيران يتحدثون أخيرًا."),
          o("curious", "Un lieu de mesure de l'air et du bruit", "A spot to measure air and noise", "مكان لقياس الهواء والضجيج", "Vos données convainquent la ville d'étendre le projet à 200 rues.", "Your data convinces the city to extend the project to 200 streets.", "تُقنع بياناتك المدينة بتوسيع المشروع إلى 200 شارع."),
        ),
      },
      {
        year: 2042,
        text: T(
          "Au Sahel, la Grande Muraille verte achevée fait revenir les jeunes dans les villages. La ville la plus durable est parfois celle qu'on n'est pas obligé de rejoindre.",
          "In the Sahel, the completed Great Green Wall brings young people back to villages. The most sustainable city is sometimes the one you don't have to move to.",
          "في الساحل، يعيد السور الأخضر العظيم المكتمل الشباب إلى القرى. أحيانًا تكون المدينة الأكثر استدامة هي التي لا تُضطر إلى الانتقال إليها.",
        ),
      },
      {
        year: 2044,
        text: T(
          "Les villes-éponges boivent la pluie et soufflent la fraîcheur. Ici, à Casablanca, on a planté un arbre pour chaque habitant.",
          "Sponge cities drink the rain and breathe out coolness. Here in Casablanca, we planted one tree per resident.",
          "المدن الإسفنجية تشرب المطر وتنفث البرودة. هنا في الدار البيضاء، زرعنا شجرة لكل ساكن.",
        ),
        choice: C(
          T("Canicule de 2044. La mairie vous demande une priorité.", "2044 heatwave. The town hall asks you for a priority.", "موجة حر 2044. تطلب منك البلدية أولوية."),
          o("care", "Ouvrir écoles et bibliothèques la nuit, au frais", "Open schools and libraries at night, cool", "فتح المدارس والمكتبات ليلًا، في البرودة", "Personne âgée ne reste seule chez elle. Zéro décès dans votre quartier.", "No elderly person stays home alone. Zero deaths in your neighbourhood.", "لا يبقى أي مسنّ وحيدًا في بيته. صفر وفيات في حيّك."),
          o("build", "Peindre tous les toits en blanc", "Paint every roof white", "طلاء كل الأسطح بالأبيض", "La température au sol baisse de 4 °C en une semaine.", "Ground temperature drops 4°C in a week.", "تنخفض الحرارة عند مستوى الأرض 4 درجات في أسبوع."),
          o("curious", "Cartographier les îlots de chaleur", "Map the heat islands", "رسم خرائط الجزر الحرارية", "Votre carte guide la plantation des 10 000 prochains arbres.", "Your map guides the planting of the next 10,000 trees.", "تُرشد خريطتك زراعة الأشجار العشرة آلاف التالية."),
        ),
      },
      {
        year: 2046,
        text: T(
          "Terminus. Les villes de 2046 ne sont pas parfaites, mais elles écoutent. Et elles ont été dessinées par des gens comme toi, une décision après l'autre.",
          "Last stop. The cities of 2046 aren't perfect, but they listen. And they were drawn by people like you, one decision after another.",
          "المحطة الأخيرة. مدن 2046 ليست مثالية، لكنها تُصغي. وقد رسمها أناس مثلك، قرارًا بعد قرار.",
        ),
      },
    ],
  },
  {
    id: "women",
    icon: "sparkle",
    color: "#c4b5fd",
    title: T("Celles qui ont ouvert la voie", "Those Who Led the Way", "اللواتي فتحن الطريق"),
    subtitle: T(
      "Chercheuses, militantes, astronautes : quarante ans de femmes qui ont changé la science et le monde.",
      "Researchers, activists, astronauts: forty years of women who changed science and the world.",
      "باحثات، ناشطات، رائدات فضاء: أربعون عامًا من نساء غيّرن العلم والعالم.",
    ),
    guide: { name: T("Professeure Amira", "Professor Amira", "الأستاذة أميرة"), role: T("astrophysicienne à Rabat, 2046", "astrophysicist in Rabat, 2046", "عالمة فيزياء فلكية في الرباط، 2046") },
    prologue: T(
      "Dans un amphithéâtre vide, une femme efface un tableau couvert d'équations. « Je suis Amira. Mes étudiantes me demandent souvent : qui étaient nos modèles ? Viens, je vais te les présenter. Et tu me diras ce que tu aurais fait à leur place. »",
      "In an empty lecture hall, a woman wipes a board covered in equations. \"I'm Amira. My students often ask me: who were our role models? Come, I'll introduce them. And you'll tell me what you'd have done in their place.\"",
      "في مدرّج فارغ، تمسح امرأة سبورة مغطاة بالمعادلات. «أنا أميرة. كثيرًا ما تسألني طالباتي: من كانت قدواتنا؟ تعال، سأعرّفك بهن. وستخبرني بما كنت ستفعله مكانهن.»",
    ),
    stops: [
      {
        year: 2009,
        text: T(
          "Fei-Fei Li, chercheuse arrivée de Chine aux États-Unis à 15 ans, lance ImageNet. On lui disait que les données n'intéressaient personne.",
          "Fei-Fei Li, a researcher who came from China to the US at 15, launches ImageNet. People told her nobody cared about data.",
          "في-في لي، الباحثة التي هاجرت من الصين إلى الولايات المتحدة في الخامسة عشرة، تطلق إيميج نت. قيل لها إن البيانات لا تهم أحدًا.",
        ),
        choice: C(
          T("Son financement est refusé. Que lui conseillez-vous ?", "Her funding is rejected. What do you advise her?", "رُفض تمويلها. بماذا تنصحها؟"),
          o("build", "Recruter des milliers d'annotateurs en ligne", "Recruit thousands of online annotators", "تجنيد آلاف المصنِّفين عبر الإنترنت", "C'est exactement ce qu'elle a fait. 14 millions d'images étiquetées.", "That's exactly what she did. 14 million labelled images.", "هذا بالضبط ما فعلته. 14 مليون صورة موسومة."),
          o("curious", "Prouver l'idée sur un petit jeu de données", "Prove the idea on a small dataset", "إثبات الفكرة على مجموعة بيانات صغيرة", "Une bonne preuve de concept ouvre beaucoup de portes.", "A good proof of concept opens many doors.", "إثبات جيد للمفهوم يفتح أبوابًا كثيرة."),
          o("care", "Trouver d'autres chercheurs qui y croient", "Find other researchers who believe in it", "إيجاد باحثين آخرين يؤمنون بالفكرة", "Une communauté naît, et un concours annuel qui changera l'IA.", "A community is born, and a yearly competition that will change AI.", "تولد جماعة، ومسابقة سنوية ستغيّر الذكاء الاصطناعي."),
        ),
      },
      {
        year: 2012,
        text: T(
          "La Française Emmanuelle Charpentier et l'Américaine Jennifer Doudna publient CRISPR-Cas9. Cette même année, l'association Femmes du numérique est partenaire de la Nuit de l'Info.",
          "France's Emmanuelle Charpentier and America's Jennifer Doudna publish CRISPR-Cas9. That same year, the association Femmes du numérique partners with the Night of Info.",
          "تنشر الفرنسية إيمانويل شاربنتييه والأمريكية جينيفر دودنا تقنية كريسبر-كاس9. وفي العام نفسه، تصبح جمعية «نساء الرقمي» شريكة لليلة المعلوماتية.",
        ),
      },
      {
        year: 2014,
        text: T(
          "Malala Yousafzai, 17 ans, reçoit le prix Nobel de la paix. Son combat : que chaque fille puisse aller à l'école.",
          "Malala Yousafzai, 17, receives the Nobel Peace Prize. Her fight: that every girl can go to school.",
          "تتسلّم ملالا يوسفزاي، ابنة السابعة عشرة، جائزة نوبل للسلام. معركتها: أن تذهب كل فتاة إلى المدرسة.",
        ),
        ask: {
          q: T("Pour quel droit Malala s'est-elle battue ?", "What right did Malala fight for?", "من أجل أي حق ناضلت ملالا؟"),
          options: [T("L'éducation des filles", "Girls' education", "تعليم الفتيات"), T("Le droit de vote", "The right to vote", "حق التصويت"), T("Internet gratuit", "Free internet", "إنترنت مجاني")],
          answer: 0,
        },
      },
      {
        year: 2019,
        text: T(
          "La première image d'un trou noir. Parmi les centaines de chercheurs, la jeune informaticienne Katie Bouman a co-développé des algorithmes d'imagerie. Sa photo, émerveillée, fait le tour du monde.",
          "The first image of a black hole. Among hundreds of researchers, young computer scientist Katie Bouman co-developed imaging algorithms. Her amazed photo goes around the world.",
          "أول صورة لثقب أسود. من بين مئات الباحثين، شاركت عالمة الحاسوب الشابة كيتي بومان في تطوير خوارزميات التصوير. وتجوب صورتها المندهشة العالم.",
        ),
      },
      {
        year: 2020,
        text: T(
          "Katalin Karikó a passé trente ans sur l'ARN messager, rétrogradée, sans financement. En 2020, ses travaux sauvent des millions de vies. Nobel en 2023.",
          "Katalin Karikó spent thirty years on mRNA, demoted, unfunded. In 2020 her work saves millions of lives. Nobel in 2023.",
          "قضت كاتالين كاريكو ثلاثين عامًا على الحمض النووي الريبي المرسال، مُخفَّضة الرتبة وبلا تمويل. في 2020 تنقذ أبحاثها ملايين الأرواح. ونوبل عام 2023.",
        ),
        choice: C(
          T("À sa place, rétrogradée en 1995, qu'auriez-vous fait ?", "In her place, demoted in 1995, what would you have done?", "لو كنت مكانها، وقد خُفّضت رتبتها عام 1995، ماذا كنت ستفعل؟"),
          o("curious", "Continuer, parce que la question est passionnante", "Keep going, because the question is fascinating", "أواصل، لأن السؤال مثير", "C'est sa réponse à elle. La curiosité tient plus longtemps que la gloire.", "That was her own answer. Curiosity lasts longer than fame.", "هذا كان جوابها هي. الفضول يدوم أطول من المجد."),
          o("build", "Chercher un partenaire pour avancer à deux", "Find a partner to move forward together", "أبحث عن شريك لنتقدم معًا", "Elle rencontre Drew Weissman à la photocopieuse. Le duo du siècle.", "She meets Drew Weissman at the photocopier. The duo of the century.", "تلتقي درو وايسمان عند آلة النسخ. ثنائي القرن."),
          o("care", "Penser aux patients qui en auraient besoin un jour", "Think of the patients who'd need it one day", "أفكر في المرضى الذين سيحتاجونه يومًا", "Elle disait vouloir « aider les gens ». Ils étaient des milliards.", "She said she wanted to \"help people\". There were billions of them.", "كانت تقول إنها تريد «مساعدة الناس». وكانوا مليارات."),
        ),
      },
      {
        year: 2026,
        text: T(
          "Christina Koch fait le tour de la Lune avec Artemis II : aucune femme n'était jamais allée si loin de la Terre.",
          "Christina Koch loops around the Moon on Artemis II: no woman had ever travelled that far from Earth.",
          "تدور كريستينا كوك حول القمر مع أرتميس 2: لم تذهب أي امرأة قبلها إلى هذا البعد عن الأرض.",
        ),
        ask: {
          q: T("Quel record Christina Koch bat-elle en 2026 ?", "What record does Christina Koch set in 2026?", "ما الرقم القياسي الذي تحققه كريستينا كوك عام 2026؟"),
          options: [T("Première femme à voyager jusqu'à la Lune", "First woman to travel to the Moon", "أول امرأة تسافر حتى القمر"), T("Première femme pilote d'avion", "First woman aeroplane pilot", "أول امرأة تقود طائرة"), T("Première femme dans l'espace", "First woman in space", "أول امرأة في الفضاء")],
          answer: 0,
        },
      },
      {
        year: 2027,
        text: T(
          "Artemis III : pour la première fois, une femme marche sur la Lune. Le monde entier regarde ses premiers pas.",
          "Artemis III: for the first time, a woman walks on the Moon. The whole world watches her first steps.",
          "أرتميس 3: لأول مرة، تمشي امرأة على القمر. ويشاهد العالم كله خطواتها الأولى.",
        ),
        choice: C(
          T("Elle vous demande d'écrire sa première phrase. Vous proposez…", "She asks you to write her first sentence. You suggest…", "تطلب منك كتابة جملتها الأولى. تقترح…"),
          o("care", "« Pour toutes celles à qui l'on a dit non. »", "\"For every girl who was told no.\"", "«من أجل كل فتاة قيل لها لا.»", "La phrase est imprimée sur les cahiers de millions d'écolières.", "The sentence is printed on millions of schoolgirls' notebooks.", "تُطبع الجملة على دفاتر ملايين التلميذات."),
          o("curious", "« Regardez cette glace : elle a quatre milliards d'années. »", "\"Look at this ice: it's four billion years old.\"", "«انظروا إلى هذا الجليد: عمره أربعة مليارات سنة.»", "Une phrase de scientifique. Elle éclate de rire et la garde.", "A scientist's sentence. She laughs and keeps it.", "جملة عالِمة. تنفجر ضاحكة وتحتفظ بها."),
          o("build", "« Nous sommes venues pour rester. »", "\"We came here to stay.\"", "«جئنا لنبقى.»", "Le nom du futur camp de base est trouvé.", "The future base camp has its name.", "وُجد اسم معسكر القاعدة المستقبلي."),
        ),
      },
      {
        year: 2028,
        text: T(
          "Au Sahel, la majorité des agents de santé communautaires sont des femmes. Avec le médecin de poche, ce sont elles qui font reculer le paludisme.",
          "In the Sahel, most community health workers are women. With the pocket doctor, they are the ones pushing malaria back.",
          "في الساحل، معظم العاملين الصحيين المجتمعيين نساء. ومع الطبيب في الجيب، هنّ من يدحرن الملاريا.",
        ),
      },
      {
        year: 2040,
        text: T(
          "Sur Mars, la capitaine Yara prononce les premiers mots en arabe, en français puis en anglais. Ce jour-là, à Rabat, j'ai donné mon premier cours d'astrophysique devant l'écran géant.",
          "On Mars, Captain Yara speaks the first words in Arabic, French and then English. That day in Rabat, I gave my first astrophysics lecture in front of the giant screen.",
          "على المريخ، تنطق القبطانة يارا الكلمات الأولى بالعربية ثم الفرنسية ثم الإنجليزية. في ذلك اليوم، في الرباط، ألقيتُ أول محاضرة لي في الفيزياء الفلكية أمام الشاشة العملاقة.",
        ),
        choice: C(
          T("Une élève vous dit : « Les sciences, ce n'est pas pour moi. » Vous répondez…", "A pupil tells you: \"Science isn't for me.\" You answer…", "تقول لك تلميذة: «العلوم ليست لي.» تجيب…"),
          o("care", "« Qui t'a dit ça ? Parlons-en. »", "\"Who told you that? Let's talk.\"", "«من قال لك ذلك؟ لنتحدث.»", "Derrière la phrase, il y avait un professeur découragé. Elle s'inscrit en physique.", "Behind the sentence was a discouraging teacher. She signs up for physics.", "وراء الجملة كان معلّم مُحبِط. تسجّل في الفيزياء."),
          o("curious", "« Pose-moi la question qui te trotte dans la tête. »", "\"Ask me the question that's on your mind.\"", "«اسأليني السؤال الذي يدور في رأسك.»", "« Pourquoi Mars est rouge ? » Une heure plus tard, elle veut tout savoir.", "\"Why is Mars red?\" An hour later, she wants to know everything.", "«لماذا المريخ أحمر؟» بعد ساعة، تريد أن تعرف كل شيء."),
          o("build", "« Viens construire une fusée au club samedi. »", "\"Come build a rocket at the club on Saturday.\"", "«تعالي نبني صاروخًا في النادي يوم السبت.»", "Sa fusée monte à 300 mètres. Elle ne dira plus jamais cette phrase.", "Her rocket climbs 300 metres. She'll never say that sentence again.", "يرتفع صاروخها 300 متر. ولن تقول تلك الجملة أبدًا بعد ذلك."),
        ),
      },
      {
        year: 2046,
        text: T(
          "40ᵉ Nuit de l'Info : pour la première fois, autant de participantes que de participants. Ce n'est pas une fin, c'est une normalité. Et c'est la plus belle des réussites.",
          "40th Night of Info: for the first time, as many women as men take part. It's not an end point, it's normality. And it's the finest achievement of all.",
          "الليلة الأربعون للمعلوماتية: لأول مرة، عدد المشاركات يساوي عدد المشاركين. ليست نهاية، بل وضعًا طبيعيًا. وهو أجمل الإنجازات.",
        ),
      },
    ],
  },
  {
    id: "south",
    icon: "sun",
    color: "#fbbf24",
    title: T("Soleils du Sud", "Suns of the South", "شموس الجنوب"),
    subtitle: T(
      "De l'argent mobile au Kenya au hub de Nouakchott : l'Afrique et le monde arabe qui innovent.",
      "From mobile money in Kenya to the Nouakchott hub: Africa and the Arab world innovating.",
      "من المال عبر الهاتف في كينيا إلى موقع نواكشوط: أفريقيا والعالم العربي يبتكران.",
    ),
    guide: { name: T("Moussa", "Moussa", "موسى"), role: T("ingénieur à Nouakchott, ancien de la Nuit de l'Info, 2046", "engineer in Nouakchott, Night of Info alumnus, 2046", "مهندس في نواكشوط، من قدامى ليلة المعلوماتية، 2046") },
    prologue: T(
      "Le vent du désert fait claquer une tente. À l'intérieur, des écrans et du thé à la menthe. Moussa vous sert un verre : « Chez nous, on dit que le premier verre est amer comme la vie. Écoute l'histoire, et choisis avec moi. »",
      "The desert wind snaps at a tent. Inside: screens and mint tea. Moussa pours you a glass: \"Here we say the first glass is bitter like life. Listen to the story, and choose with me.\"",
      "تضرب ريح الصحراء خيمة. في الداخل: شاشات وشاي بالنعناع. يصبّ لك موسى كأسًا: «نقول عندنا إن الكأس الأولى مُرّة كالحياة. استمع إلى الحكاية، واختر معي.»",
    ),
    stops: [
      {
        year: 2007,
        text: T(
          "Au Kenya, M-Pesa permet d'envoyer de l'argent par simple SMS, sans compte bancaire. Des millions de familles y gagnent l'accès à une banque… dans un téléphone basique.",
          "In Kenya, M-Pesa lets people send money by simple text message, with no bank account. Millions of families gain banking… on a basic phone.",
          "في كينيا، يتيح M-Pesa إرسال المال برسالة نصية بسيطة، دون حساب مصرفي. ملايين العائلات تحصل على خدمات مصرفية… على هاتف بسيط.",
        ),
        choice: C(
          T("Votre tante veut envoyer de l'argent au village. Vous…", "Your aunt wants to send money to the village. You…", "تريد عمتك إرسال المال إلى القرية. أنت…"),
          o("care", "Lui apprenez à utiliser le service", "Teach her to use the service", "تعلّمها استخدام الخدمة", "Elle devient la référence du quartier. Tout le monde vient la voir.", "She becomes the neighbourhood expert. Everyone comes to see her.", "تصبح المرجع في الحي. والجميع يأتي إليها."),
          o("build", "Ouvrez un point de dépôt dans votre boutique", "Open a cash-in point in your shop", "تفتح نقطة إيداع في متجرك", "Votre boutique devient le cœur économique du village.", "Your shop becomes the village's economic heart.", "يصبح متجرك القلب الاقتصادي للقرية."),
          o("curious", "Cherchez comment ça marche sans internet", "Find out how it works without internet", "تبحث كيف يعمل دون إنترنت", "Par SMS et USSD : une technologie simple qui change tout. Leçon retenue.", "Over SMS and USSD: simple tech that changes everything. Lesson learned.", "عبر الرسائل النصية وUSSD: تقنية بسيطة تغيّر كل شيء. درس محفوظ."),
        ),
      },
      {
        year: 2011,
        text: T(
          "De Tunis au Caire, une génération connectée réclame dignité et liberté. Les réseaux sociaux portent leur voix au monde entier. Les années suivantes seront difficiles, mais la parole a été prise.",
          "From Tunis to Cairo, a connected generation demands dignity and freedom. Social networks carry their voices worldwide. The years that follow will be hard, but they have spoken.",
          "من تونس إلى القاهرة، يطالب جيل متصل بالكرامة والحرية. تحمل الشبكات الاجتماعية أصواتهم إلى العالم كله. ستكون السنوات التالية صعبة، لكن الكلمة قد قيلت.",
        ),
      },
      {
        year: 2014,
        text: T(
          "Ebola frappe la Guinée, la Sierra Leone et le Liberia. Des soignants locaux, souvent oubliés des récits, sont en première ligne, et beaucoup y laissent la vie.",
          "Ebola hits Guinea, Sierra Leone and Liberia. Local carers, often left out of the stories, are on the front line, and many lose their lives.",
          "يضرب الإيبولا غينيا وسيراليون وليبيريا. العاملون الصحيون المحليون، المنسيّون غالبًا من الروايات، في الخط الأول، ويفقد كثيرون منهم حياتهم.",
        ),
      },
      {
        year: 2016,
        text: T(
          "Au Maroc, la centrale solaire Noor Ouarzazate entre en service : des milliers de miroirs dans le désert, l'un des plus grands complexes solaires au monde.",
          "In Morocco, the Noor Ouarzazate solar plant comes online: thousands of mirrors in the desert, one of the world's largest solar complexes.",
          "في المغرب، تدخل محطة نور ورزازات الشمسية الخدمة: آلاف المرايا في الصحراء، ومن أكبر المجمّعات الشمسية في العالم.",
        ),
        choice: C(
          T("Le soleil ne manque pas. Que faire de cette énergie ?", "There's plenty of sun. What should be done with this energy?", "الشمس وفيرة. ماذا نفعل بهذه الطاقة؟"),
          o("care", "Électrifier d'abord les villages isolés", "Electrify remote villages first", "كهربة القرى المعزولة أولًا", "Une école de l'Atlas a la lumière le soir. Les élèves peuvent réviser.", "A school in the Atlas has light in the evening. Pupils can study.", "مدرسة في الأطلس صارت مضاءة مساءً. يستطيع التلاميذ المراجعة."),
          o("build", "Construire une industrie solaire locale", "Build a local solar industry", "بناء صناعة شمسية محلية", "Des usines de panneaux ouvrent à Tanger et Tunis. Des milliers d'emplois.", "Panel factories open in Tangier and Tunis. Thousands of jobs.", "تُفتح مصانع للألواح في طنجة وتونس. آلاف الوظائف."),
          o("curious", "Étudier le stockage pour la nuit", "Research storage for the night", "دراسة التخزين من أجل الليل", "Les sels fondus gardent la chaleur la nuit. Noor produit même après le coucher du soleil.", "Molten salts keep the heat overnight. Noor produces even after sunset.", "تحتفظ الأملاح المنصهرة بالحرارة ليلًا. تنتج نور حتى بعد الغروب."),
        ),
      },
      {
        year: 2021,
        text: T(
          "La sonde émiratie Hope se met en orbite autour de Mars : la première mission interplanétaire du monde arabe, menée par une équipe très jeune et à forte présence féminine.",
          "The Emirati Hope probe enters orbit around Mars: the Arab world's first interplanetary mission, led by a very young team with many women.",
          "يدخل مسبار الأمل الإماراتي مدار المريخ: أول بعثة عربية بين الكواكب، يقودها فريق شاب جدًا وبحضور نسائي قوي.",
        ),
        ask: {
          q: T("Comment s'appelle la première sonde arabe envoyée vers Mars ?", "What is the name of the first Arab probe sent to Mars?", "ما اسم أول مسبار عربي أُرسل إلى المريخ؟"),
          options: [T("Hope (Al-Amal)", "Hope (Al-Amal)", "الأمل"), T("Noor", "Noor", "نور"), T("Siraj", "Siraj", "سراج")],
          answer: 0,
        },
      },
      {
        year: 2023,
        text: T(
          "Une thérapie CRISPR est autorisée contre la drépanocytose, maladie qui touche surtout l'Afrique et le Moyen-Orient. Le défi suivant : qu'elle arrive jusqu'ici, à un prix juste.",
          "A CRISPR therapy is approved for sickle-cell disease, which mostly affects Africa and the Middle East. The next challenge: getting it here, at a fair price.",
          "يُجاز علاج بتقنية كريسبر لفقر الدم المنجلي، وهو مرض يصيب أفريقيا والشرق الأوسط خصوصًا. التحدي التالي: أن يصل إلى هنا، بسعر عادل.",
        ),
      },
      {
        year: 2025,
        text: T(
          "La Nuit de l'Info : l'équipe Siraj (« lampe » en arabe), de l'Institut supérieur du numérique de Nouakchott, remporte le défi national. J'étais dans la salle. On a crié jusqu'au lever du soleil.",
          "The Night of Info: team Siraj (\"lamp\" in Arabic), from Nouakchott's Higher Institute of Digital Technology, wins the national challenge. I was in the room. We cheered until sunrise.",
          "ليلة المعلوماتية: فريق «سراج» من المعهد العالي للرقمنة في نواكشوط يفوز بالتحدي الوطني. كنتُ في القاعة. هتفنا حتى شروق الشمس.",
        ),
        choice: C(
          T("Le lendemain de la victoire, que faites-vous de l'élan ?", "The day after the win, what do you do with the momentum?", "في اليوم التالي للفوز، ماذا تفعل بهذا الزخم؟"),
          o("build", "Créer un club de code dans chaque lycée de la ville", "Start a code club in every high school in town", "إنشاء نادٍ للبرمجة في كل ثانوية بالمدينة", "Dix ans plus tard, Nouakchott accueille un des plus grands hubs de la Nuit.", "Ten years later, Nouakchott hosts one of the Night's biggest hubs.", "بعد عشر سنوات، تستضيف نواكشوط أحد أكبر مواقع الليلة."),
          o("care", "Partager le code et la méthode en arabe et en français", "Share the code and method in Arabic and French", "مشاركة الشيفرة والمنهج بالعربية والفرنسية", "Des équipes de Dakar à Sousse s'en inspirent l'année suivante.", "Teams from Dakar to Sousse draw on it the next year.", "تستلهم فرق من داكار إلى سوسة منه في العام التالي."),
          o("curious", "Analyser ce qui a fait la différence", "Analyse what made the difference", "تحليل ما صنع الفرق", "Réponse : tester avec de vrais utilisateurs dès 2 h du matin.", "Answer: testing with real users from 2 a.m.", "الجواب: الاختبار مع مستخدمين حقيقيين منذ الثانية فجرًا."),
        ),
      },
      {
        year: 2028,
        text: T(
          "Le médecin de poche parle hassaniya, wolof et tamazight. Ce sont des ingénieurs et des soignants d'ici qui ont entraîné les modèles.",
          "The pocket doctor speaks Hassaniya, Wolof and Tamazight. Engineers and carers from here trained the models.",
          "الطبيب في الجيب يتحدث الحسانية والولوفية والأمازيغية. مهندسون ومعالجون من هنا هم من درّبوا النماذج.",
        ),
      },
      {
        year: 2039,
        text: T(
          "Un astronaute émirien et une astronaute nigériane embarquent pour Mars. Dans les écoles du continent, on suit le décollage en direct.",
          "An Emirati astronaut and a Nigerian astronaut board for Mars. In schools across the continent, the launch is watched live.",
          "رائد فضاء إماراتي ورائدة فضاء نيجيرية يصعدان إلى المريخ. وفي مدارس القارة، يُتابَع الإقلاع مباشرة.",
        ),
      },
      {
        year: 2042,
        text: T(
          "La Grande Muraille verte, de Dakar à Djibouti, atteint ses 100 millions d'hectares. Lancée en 2007, l'année de la première Nuit.",
          "The Great Green Wall, from Dakar to Djibouti, reaches 100 million hectares. Launched in 2007, the year of the first Night.",
          "يبلغ السور الأخضر العظيم، من داكار إلى جيبوتي، 100 مليون هكتار. أُطلق عام 2007، عام الليلة الأولى.",
        ),
        choice: C(
          T("Votre village reçoit 10 hectares à restaurer. Vous plantez…", "Your village gets 10 hectares to restore. You plant…", "تحصل قريتك على 10 هكتارات لاستصلاحها. تزرع…"),
          o("curious", "Ce que les anciens plantaient avant la sécheresse", "What the elders planted before the drought", "ما كان يزرعه الأجداد قبل الجفاف", "Acacias, jujubiers, mil : la sagesse locale bat les modèles importés.", "Acacias, jujubes, millet: local wisdom beats imported models.", "أكاسيا وسدر ودخن: الحكمة المحلية تتفوق على النماذج المستوردة."),
          o("build", "Un verger de moringa et une coopérative", "A moringa orchard and a cooperative", "بستان مورينغا وتعاونية", "Les femmes du village gèrent la coopérative. Les revenus triplent.", "The village women run the cooperative. Income triples.", "تدير نساء القرية التعاونية. وتتضاعف المداخيل ثلاث مرات."),
          o("care", "D'abord de l'ombre pour l'école", "Shade for the school first", "الظل للمدرسة أولًا", "Les enfants font classe dehors sous les arbres. Le meilleur investissement.", "Children hold class outside under the trees. The best investment.", "يدرس الأطفال في الخارج تحت الأشجار. أفضل استثمار."),
        ),
      },
      {
        year: 2046,
        text: T(
          "40ᵉ Nuit. Le hub de Nouakchott compte 600 participants. La lampe allumée en 2025 éclaire maintenant tout un pays. Bois ton troisième verre : il est doux comme la mort, disent les anciens… moi je dis, doux comme l'avenir.",
          "40th Night. The Nouakchott hub has 600 participants. The lamp lit in 2025 now lights a whole country. Drink your third glass: the elders say it's sweet as death… I say it's sweet as the future.",
          "الليلة الأربعون. يضم موقع نواكشوط 600 مشارك. السراج الذي أُشعل عام 2025 يضيء الآن بلدًا بأكمله. اشرب كأسك الثالثة: يقول الأجداد إنها حلوة كالموت… وأنا أقول إنها حلوة كالمستقبل.",
        ),
      },
    ],
  },
];
