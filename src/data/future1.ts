import { T, type Room } from "../types";

export const FUTURE_1: Room[] = [
  {
    year: 2027,
    wing: "future",
    title: T("Retour sur la Lune", "Back on the Moon", "العودة إلى القمر"),
    tagline: T(
      "Des bottes dans la poussière du pôle Sud ; des laboratoires où l'IA propose et l'humain vérifie.",
      "Boots in the south-pole dust; labs where AI proposes and humans verify.",
      "أحذية في غبار القطب الجنوبي، ومختبرات يقترح فيها الذكاء الاصطناعي ويتحقق الإنسان.",
    ),
    intro: T(
      "Votre premier souvenir du futur est très net : une silhouette pose le pied près du pôle Sud lunaire, là où dort la glace. Mission Artemis III. Sur Terre, les IA de la salle 2026 deviennent des « co-chercheuses » : elles proposent des hypothèses par milliers, et les laboratoires n'en testent que les meilleures.",
      "Your first memory of the future is crystal clear: a figure steps down near the Moon's south pole, where ice sleeps. The Artemis III mission. On Earth, the AIs of room 2026 become \"co-scientists\": they propose hypotheses by the thousand, and labs test only the best.",
      "ذكراك الأولى عن المستقبل واضحة جدًا: هيئة تطأ أرض القطب الجنوبي للقمر، حيث ينام الجليد. إنها بعثة أرتميس 3. وعلى الأرض، تصبح أنظمة الذكاء الاصطناعي في قاعة 2026 «باحثات مشاركات»: تقترح الفرضيات بالآلاف، ولا تختبر المختبرات إلا أفضلها.",
    ),
    palette: { bg: ["#0b0d14", "#262b3d"], accent: "#e5e9f0", accent2: "#ffd23f", ink: "#f8f9fc" },
    scene: { kind: "starfield", density: 0.8 },
    exhibits: [
      {
        kind: "space",
        title: T("Artemis III", "Artemis III", "أرتميس 3"),
        text: T(
          "Premier alunissage habité depuis 1972, et première femme sur la Lune. Objectif : la glace des cratères, future eau et future fusée.",
          "The first crewed Moon landing since 1972, and the first woman on the Moon. Target: crater ice, future water and future rocket fuel.",
          "أول هبوط مأهول على القمر منذ 1972، وأول امرأة على سطحه. الهدف: جليد الفوهات، ماء المستقبل ووقود صواريخه.",
        ),
      },
      {
        kind: "ai",
        title: T("Les co-chercheuses", "The co-scientists", "الباحثات المشاركات"),
        text: T(
          "Une molécule proposée par une IA entre en dernière phase d'essai clinique. Les revues exigent désormais de déclarer quelles idées viennent de quelle intelligence.",
          "A molecule proposed by an AI enters the final phase of clinical trials. Journals now require declaring which ideas came from which intelligence.",
          "جزيء اقترحه ذكاء اصطناعي يدخل المرحلة الأخيرة من التجارب السريرية. وصارت المجلات العلمية تشترط التصريح بأي الأفكار جاءت من أي ذكاء.",
        ),
      },
      {
        kind: "society",
        title: T("Le droit à la réparation", "The right to repair", "الحق في الإصلاح"),
        text: T(
          "En Europe, les fabricants doivent fournir pièces et notices. Les « repair cafés » nés de la salle 2025 deviennent des ateliers dans chaque lycée.",
          "In Europe, manufacturers must supply parts and manuals. The \"repair cafés\" born in room 2025 become workshops in every high school.",
          "في أوروبا، يُلزَم المصنّعون بتوفير قطع الغيار وكتيّبات الإصلاح. وتتحوّل «مقاهي الإصلاح» التي وُلدت في قاعة 2025 إلى ورش في كل ثانوية.",
        ),
      },
    ],
    n2i: { edition: 21, fictional: true, theme: T("Réparer plutôt que remplacer", "Repair rather than replace", "الإصلاح بدل الاستبدال") },
    artifact: {
      type: "quiz",
      q: T(
        "Pourquoi viser le pôle Sud de la Lune plutôt que l'équateur comme Apollo ?",
        "Why aim for the Moon's south pole rather than the equator like Apollo?",
        "لماذا يُستهدف القطب الجنوبي للقمر بدل خط الاستواء كما فعلت أبولو؟",
      ),
      options: [
        T("La vue est plus belle", "The view is nicer", "المنظر أجمل"),
        T("De la glace d'eau dort dans des cratères toujours à l'ombre", "Water ice sleeps in permanently shadowed craters", "جليد الماء ينام في فوهات مظلمة دائمًا"),
        T("Il y fait plus chaud", "It's warmer there", "الطقس هناك أدفأ"),
        T("C'est plus près de la Terre", "It's closer to Earth", "إنه أقرب إلى الأرض"),
      ],
      answer: 1,
      explain: T(
        "La glace, c'est de l'eau à boire, de l'oxygène à respirer et de l'hydrogène pour repartir. Chandrayaan-3 (salle 2023) avait ouvert la voie.",
        "Ice means water to drink, oxygen to breathe and hydrogen to fly home. Chandrayaan-3 (room 2023) paved the way.",
        "الجليد يعني ماءً للشرب وأكسجينًا للتنفس وهيدروجينًا للعودة. وقد مهّد تشاندرايان-3 (قاعة 2023) الطريق.",
      ),
    },
  },
  {
    year: 2028,
    wing: "future",
    title: T("Le Médecin dans la poche", "The Doctor in Your Pocket", "الطبيب في جيبك"),
    tagline: T(
      "Un diagnostic fiable, hors ligne, dans des langues jamais servies.",
      "Reliable diagnosis, offline, in languages never served before.",
      "تشخيص موثوق، دون اتصال، بلغات لم تُخدَم من قبل.",
    ),
    intro: T(
      "Le souvenir sent l'antiseptique et la poussière rouge des pistes. Des agents de santé communautaires, de Kayes à Nouakchott, tiennent un téléphone d'entrée de gamme qui écoute une toux, lit une goutte de sang et parle wolof, hassaniya ou tamazight. Pas besoin de réseau : le modèle tient dans la poche.",
      "The memory smells of antiseptic and red dust roads. Community health workers, from Kayes to Nouakchott, hold a budget phone that listens to a cough, reads a drop of blood and speaks Wolof, Hassaniya or Tamazight. No network needed: the model fits in a pocket.",
      "تفوح من الذكرى رائحة المطهّرات وغبار الطرق الحمراء. عاملو صحة مجتمعيون، من كاي إلى نواكشوط، يحملون هاتفًا بسيطًا يستمع إلى السعال ويقرأ قطرة دم ويتحدث الولوفية والحسانية والأمازيغية. لا حاجة إلى شبكة: النموذج يتّسع في الجيب.",
    ),
    palette: { bg: ["#03171a", "#0a3b40"], accent: "#2dd4bf", accent2: "#fda4af", ink: "#effffd" },
    scene: { kind: "bubbles", density: 0.9 },
    exhibits: [
      {
        kind: "health",
        title: T("Le paludisme recule", "Malaria retreats", "الملاريا تتراجع"),
        text: T(
          "Les vaccins antipaludiques déployés depuis 2024 et le dépistage précoce font chuter la mortalité infantile dans plusieurs pays du Sahel.",
          "Malaria vaccines rolled out since 2024 and early screening cut child mortality in several Sahel countries.",
          "تؤدي لقاحات الملاريا المنتشرة منذ 2024 والكشف المبكر إلى خفض وفيات الأطفال في عدة دول من الساحل.",
        ),
      },
      {
        kind: "ai",
        title: T("Les petites langues, grands modèles", "Small languages, big models", "لغات صغيرة، نماذج كبيرة"),
        text: T(
          "Des modèles ouverts, entraînés avec des communautés locales, servent enfin les langues que le web avait oubliées.",
          "Open models, trained with local communities, finally serve the languages the web had forgotten.",
          "نماذج مفتوحة، مدرَّبة مع المجتمعات المحلية، تخدم أخيرًا اللغات التي نسيها الويب.",
        ),
      },
      {
        kind: "culture",
        title: T("Los Angeles 2028", "Los Angeles 2028", "لوس أنجلوس 2028"),
        text: T(
          "Des athlètes avec prothèses imprimées en 3D et interfaces neuronales légères concourent aux Jeux paralympiques. Le public suit en audiodescription générée en direct.",
          "Athletes with 3D-printed prostheses and light neural interfaces compete at the Paralympics. The audience follows with live-generated audio description.",
          "يتنافس رياضيون بأطراف اصطناعية مطبوعة ثلاثيًا وواجهات عصبية خفيفة في الألعاب البارالمبية. ويتابع الجمهور بوصف صوتي يُولَّد مباشرة.",
        ),
      },
    ],
    n2i: { edition: 22, fictional: true, theme: T("La santé pour tous, même hors ligne", "Health for all, even offline", "الصحة للجميع، حتى دون اتصال") },
    artifact: {
      type: "flip",
      title: T("Trois règles pour une IA médicale digne de confiance", "Three rules for trustworthy medical AI", "ثلاث قواعد لذكاء اصطناعي طبي جدير بالثقة"),
      cards: [
        {
          front: T("Qui décide ?", "Who decides?", "من يقرر؟"),
          back: T("L'IA conseille, le soignant décide, le patient consent.", "The AI advises, the carer decides, the patient consents.", "الذكاء الاصطناعي ينصح، والمعالج يقرر، والمريض يوافق."),
        },
        {
          front: T("Où vont les données ?", "Where does the data go?", "إلى أين تذهب البيانات؟"),
          back: T("Nulle part : le modèle tourne sur le téléphone.", "Nowhere: the model runs on the phone.", "إلى لا مكان: النموذج يعمل على الهاتف."),
        },
        {
          front: T("Pour qui ?", "For whom?", "لمن؟"),
          back: T("Testé sur les populations qui l'utilisent, pas seulement ailleurs.", "Tested on the people who use it, not only elsewhere.", "مُختبَر على الناس الذين يستخدمونه، لا في أماكن أخرى فقط."),
        },
      ],
    },
  },
  {
    year: 2029,
    wing: "future",
    twist: true,
    title: T("Apophis & le Grand Silence", "Apophis & the Great Silence", "أبوفيس والصمت الكبير"),
    tagline: T(
      "Un astéroïde frôle la Terre ; trois jours plus tard, le Soleil éteint nos satellites.",
      "An asteroid grazes Earth; three days later, the Sun switches off our satellites.",
      "كويكب يمرّ قرب الأرض، وبعد ثلاثة أيام تُطفئ الشمس أقمارنا الصناعية.",
    ),
    intro: T(
      "Vendredi 13 avril 2029 : l'astéroïde Apophis passe à 32 000 km, plus près que nos satellites géostationnaires, visible à l'œil nu. Tout le monde lève les yeux. Personne ne regarde le Soleil. Trois jours plus tard, une éruption géante frappe la Terre. GPS, satellites, réseaux électriques : 72 heures de Grand Silence. Et des aurores boréales au-dessus de Marrakech.",
      "Friday 13 April 2029: the asteroid Apophis passes 32,000 km away, closer than our geostationary satellites, visible to the naked eye. Everyone looks up. Nobody watches the Sun. Three days later, a giant eruption hits Earth. GPS, satellites, power grids: 72 hours of Great Silence. And northern lights over Marrakesh.",
      "الجمعة 13 أبريل 2029: يمرّ الكويكب أبوفيس على بعد 32 ألف كم، أقرب من أقمارنا الصناعية الثابتة، ويُرى بالعين المجردة. الجميع يرفع عينيه. لا أحد ينظر إلى الشمس. بعد ثلاثة أيام، يضرب انفجار شمسي هائل الأرض. نظام تحديد المواقع والأقمار الصناعية وشبكات الكهرباء: 72 ساعة من الصمت الكبير. وشفق قطبي فوق مراكش.",
    ),
    palette: { bg: ["#03020d", "#1a0b3a"], accent: "#7cffb2", accent2: "#ff6bd6", ink: "#f2fff8" },
    scene: { kind: "aurora", density: 1.4 },
    exhibits: [
      {
        kind: "space",
        title: T("Apophis, le frôlement du siècle", "Apophis, the near-miss of the century", "أبوفيس، اقتراب القرن"),
        text: T(
          "Un rocher de 340 m, escorté par les sondes OSIRIS-APEX et Ramses. Aucun risque : les calculs de défense planétaire, nés avec DART (salle 2022), l'ont prouvé.",
          "A 340 m rock, escorted by the OSIRIS-APEX and Ramses probes. No risk: planetary-defence calculations, born with DART (room 2022), proved it.",
          "صخرة بطول 340 مترًا، يرافقها المسباران أوزيريس-أبيكس ورمسيس. لا خطر: أثبتت ذلك حسابات الدفاع الكوكبي التي وُلدت مع دارت (قاعة 2022).",
        ),
      },
      {
        kind: "science",
        title: T("La tempête solaire", "The solar storm", "العاصفة الشمسية"),
        text: T(
          "Grâce aux sondes solaires (salle 2018), l'alerte arrive 17 heures à l'avance. Les opérateurs coupent les transformateurs : les dégâts sont limités, mais le silence est total.",
          "Thanks to solar probes (room 2018), the warning arrives 17 hours ahead. Operators shut down transformers: damage is limited, but the silence is total.",
          "بفضل المسابير الشمسية (قاعة 2018)، يصل الإنذار قبل 17 ساعة. يفصل المشغّلون المحوّلات: الأضرار محدودة، لكن الصمت تام.",
        ),
      },
      {
        kind: "society",
        title: T("La résilience low-tech", "Low-tech resilience", "الصمود بالتقنيات البسيطة"),
        text: T(
          "Radioamateurs, cartes papier, réseaux maillés locaux et vieux PC sous Linux : les « villages résistants » de 2025 tiennent la ligne. Après le Silence, chaque école reçoit un kit hors ligne.",
          "Radio amateurs, paper maps, local mesh networks and old Linux PCs: the \"resistant villages\" of 2025 hold the line. After the Silence, every school gets an offline kit.",
          "هواة اللاسلكي، والخرائط الورقية، والشبكات المحلية المتشابكة، والحواسيب القديمة بنظام لينكس: «القرى الصامدة» لعام 2025 تصمد. وبعد الصمت، تحصل كل مدرسة على عُدّة تعمل دون اتصال.",
        ),
      },
    ],
    n2i: { edition: 23, fictional: true, theme: T("Coder sans réseau : l'offline d'abord", "Coding without a network: offline first", "البرمجة دون شبكة: العمل دون اتصال أولًا") },
    artifact: {
      type: "storm",
      title: T("72 heures sans réseau", "72 hours with no network", "72 ساعة بلا شبكة"),
      hint: T(
        "Déclenchez la tempête, puis rallumez ce qui fonctionne encore hors ligne.",
        "Trigger the storm, then switch back on whatever still works offline.",
        "أطلق العاصفة، ثم أعد تشغيل ما يعمل دون اتصال.",
      ),
      done: T(
        "La radio, la carte, le maillage local et la bibliothèque tiennent. Leçon de 2029 : un système fort sait fonctionner en mode dégradé.",
        "Radio, map, local mesh and library hold. Lesson of 2029: a strong system knows how to run in degraded mode.",
        "الراديو والخريطة والشبكة المحلية والمكتبة تصمد. درس 2029: النظام القوي يعرف كيف يعمل في وضع متدهور.",
      ),
    },
  },
  {
    year: 2030,
    wing: "future",
    title: T("30 × 30 : l'océan respire", "30 × 30: The Ocean Breathes", "30 × 30: المحيط يتنفّس"),
    tagline: T(
      "Un tiers des océans protégé, des satellites qui traquent la pêche illégale, l'heure du bilan des 17 objectifs.",
      "A third of the oceans protected, satellites tracking illegal fishing, time to review the 17 goals.",
      "ثلث المحيطات محمي، وأقمار صناعية تتعقّب الصيد غير المشروع، وحان وقت تقييم الأهداف الـ17.",
    ),
    intro: T(
      "Le corps-océan de la salle 2024 respire mieux. Le traité sur la haute mer, entré en vigueur en 2026, a permis de créer les premières grandes aires protégées hors des eaux nationales. L'ONU dresse le bilan des objectifs de 2030 : certains atteints, beaucoup manqués. Le monde décide de ne pas abandonner, et fixe un nouveau rendez-vous.",
      "The ocean-body of room 2024 breathes better. The High Seas Treaty, in force since 2026, enabled the first large protected areas beyond national waters. The UN reviews the 2030 goals: some met, many missed. The world decides not to give up, and sets a new date.",
      "المحيط-الجسد في قاعة 2024 يتنفّس بشكل أفضل. أتاحت معاهدة أعالي البحار، السارية منذ 2026، إنشاء أولى المحميات الكبرى خارج المياه الوطنية. تقيّم الأمم المتحدة أهداف 2030: بعضها تحقق وكثير منها فات. يقرّر العالم ألّا يستسلم، ويحدد موعدًا جديدًا.",
    ),
    palette: { bg: ["#012a2e", "#02545c"], accent: "#5eead4", accent2: "#fef08a", ink: "#ecfffd" },
    scene: { kind: "waves", density: 1.2 },
    exhibits: [
      {
        kind: "planet",
        title: T("Le réseau de la haute mer", "The high-seas network", "شبكة أعالي البحار"),
        text: T(
          "Monts sous-marins, routes de baleines et zones de frai deviennent des sanctuaires. Les stocks de thon se reconstituent plus vite que prévu.",
          "Seamounts, whale routes and spawning grounds become sanctuaries. Tuna stocks recover faster than expected.",
          "تتحوّل الجبال البحرية ومسارات الحيتان ومناطق التكاثر إلى محميات. وتتعافى مخزونات التونة أسرع من المتوقع.",
        ),
      },
      {
        kind: "tech",
        title: T("Des yeux en orbite pour la mer", "Eyes in orbit for the sea", "عيون في المدار من أجل البحر"),
        text: T(
          "Satellites radar et IA ouvertes repèrent les navires qui coupent leur balise. Les données sont publiques : n'importe quel lycéen peut surveiller la mer.",
          "Radar satellites and open AI spot ships that switch off their beacons. The data is public: any high-schooler can watch the sea.",
          "تكشف أقمار الرادار والذكاء الاصطناعي المفتوح السفن التي تُطفئ أجهزة تتبّعها. البيانات عامة: أي تلميذ ثانوي يمكنه مراقبة البحر.",
        ),
      },
      {
        kind: "society",
        title: T("Le bilan honnête de 2030", "The honest 2030 review", "التقييم الصريح لعام 2030"),
        text: T(
          "Mortalité infantile et accès à l'électricité progressent ; faim et inégalités résistent. Pour la première fois, le rapport est rédigé avec des jeunes des cinq continents.",
          "Child mortality and access to electricity improve; hunger and inequality persist. For the first time, the report is written with young people from five continents.",
          "تتحسّن وفيات الأطفال والحصول على الكهرباء، بينما يستمر الجوع وعدم المساواة. ولأول مرة، يُكتب التقرير بمشاركة شباب من القارات الخمس.",
        ),
      },
    ],
    n2i: { edition: 24, fictional: true, theme: T("L'océan a des droits", "The ocean has rights", "للمحيط حقوق") },
    artifact: {
      type: "compare",
      title: T("Un récif, deux souvenirs", "One reef, two memories", "شعاب واحدة، وذكريان"),
      beforeLabel: T("2024", "2024", "2024"),
      afterLabel: T("2030", "2030", "2030"),
      before: T(
        "Vague de chaleur marine record : les coraux blanchissent sur tous les océans.",
        "Record marine heatwave: corals bleach in every ocean.",
        "موجة حرّ بحرية قياسية: تبيضّ الشعاب المرجانية في كل المحيطات.",
      ),
      after: T(
        "Les zones protégées et les coraux résistants à la chaleur, cultivés par des biologistes, reconstituent des récifs entiers.",
        "Protected zones and heat-resistant corals, grown by biologists, rebuild whole reefs.",
        "المناطق المحمية والشعاب المقاومة للحرارة، التي يستزرعها علماء الأحياء، تعيد بناء شعاب كاملة.",
      ),
    },
  },
  {
    year: 2031,
    wing: "future",
    title: T("Qubits & Adieux", "Qubits & Farewells", "كيوبتات ووداع"),
    tagline: T(
      "Le premier ordinateur quantique vraiment utile ; la Station spatiale internationale tire sa révérence.",
      "The first truly useful quantum computer; the International Space Station takes its bow.",
      "أول حاسوب كمومي مفيد حقًا، ومحطة الفضاء الدولية تودّع.",
    ),
    intro: T(
      "Dans cette salle glacée, à quelques millièmes de degré du zéro absolu, un ordinateur quantique tolérant aux erreurs simule une molécule qu'aucun supercalculateur ne savait décrire. Au-dessus de nos têtes, après trente ans de vie à bord, l'ISS plonge vers le Pacifique. Un adieu, et un commencement.",
      "In this icy room, a few thousandths of a degree above absolute zero, a fault-tolerant quantum computer simulates a molecule no supercomputer could describe. Overhead, after thirty years of life on board, the ISS dives toward the Pacific. A farewell, and a beginning.",
      "في هذه القاعة الجليدية، على بعد أجزاء من الألف من الدرجة فوق الصفر المطلق، يحاكي حاسوب كمومي متسامح مع الأخطاء جزيئًا لم يستطع أي حاسوب فائق وصفه. وفوق رؤوسنا، بعد ثلاثين عامًا من الحياة على متنها، تهبط محطة الفضاء الدولية نحو المحيط الهادئ. وداع، وبداية.",
    ),
    palette: { bg: ["#020b1c", "#0b2547"], accent: "#93c5fd", accent2: "#c4b5fd", ink: "#f0f6ff" },
    scene: { kind: "constellation", density: 0.9 },
    exhibits: [
      {
        kind: "tech",
        title: T("Le calcul quantique utile", "Useful quantum computing", "الحوسبة الكمومية المفيدة"),
        text: T(
          "Une centaine de qubits logiques suffisent pour modéliser un catalyseur d'engrais qui consomme dix fois moins d'énergie. L'agriculture en sera transformée.",
          "About a hundred logical qubits are enough to model a fertiliser catalyst using ten times less energy. Farming will be transformed.",
          "نحو مئة كيوبت منطقي تكفي لنمذجة محفّز للأسمدة يستهلك طاقة أقل بعشر مرات. ستتحوّل الزراعة بذلك.",
        ),
      },
      {
        kind: "tech",
        title: T("Le web post-quantique", "The post-quantum web", "الويب ما بعد الكمومي"),
        text: T(
          "Grâce aux standards publiés en 2024, le web a déjà migré vers une cryptographie résistante aux ordinateurs quantiques. Le « jour Q » arrive… et rien ne casse.",
          "Thanks to standards published in 2024, the web has already migrated to quantum-resistant cryptography. \"Q-Day\" arrives… and nothing breaks.",
          "بفضل المعايير المنشورة عام 2024، انتقل الويب مسبقًا إلى تشفير مقاوم للحواسيب الكمومية. يصل «اليوم Q»… ولا شيء ينكسر.",
        ),
      },
      {
        kind: "space",
        title: T("Adieu l'ISS", "Farewell, ISS", "وداعًا يا محطة الفضاء الدولية"),
        text: T(
          "Désorbitée au-dessus du point Nemo, l'endroit le plus isolé des océans. Des stations commerciales et la station chinoise Tiangong prennent le relais.",
          "Deorbited over Point Nemo, the most remote place in the oceans. Commercial stations and China's Tiangong station take over.",
          "تُخرَج من مدارها فوق نقطة نيمو، أكثر بقاع المحيطات عزلة. وتتولى المحطات التجارية ومحطة تيانغونغ الصينية المهمة.",
        ),
      },
    ],
    n2i: { edition: 25, fictional: true, theme: T("Chiffrer l'avenir", "Encrypting the future", "تشفير المستقبل") },
    artifact: {
      type: "quiz",
      q: T(
        "Pourquoi fallait-il changer la cryptographie AVANT l'arrivée des ordinateurs quantiques ?",
        "Why did cryptography need changing BEFORE quantum computers arrived?",
        "لماذا كان يجب تغيير التشفير قبل وصول الحواسيب الكمومية؟",
      ),
      options: [
        T("Pour faire joli", "To look nice", "للمظهر فقط"),
        T("Des données volées aujourd'hui pourraient être déchiffrées demain", "Data stolen today could be decrypted tomorrow", "البيانات المسروقة اليوم قد تُفكّ غدًا"),
        T("Les quantiques sont plus lents", "Quantum computers are slower", "الحواسيب الكمومية أبطأ"),
        T("C'était obligatoire pour les jeux vidéo", "It was mandatory for video games", "كان ذلك إلزاميًا لألعاب الفيديو"),
      ],
      answer: 1,
      explain: T(
        "« Récolter maintenant, déchiffrer plus tard. » Anticiper est la meilleure défense. Les révélations de la salle 2013 l'avaient appris au monde.",
        "\"Harvest now, decrypt later.\" Anticipating is the best defence. The revelations of room 2013 taught the world that.",
        "«اجمع الآن، وفكّ التشفير لاحقًا.» الاستباق هو أفضل دفاع. هذا ما علّمته تسريبات قاعة 2013 للعالم.",
      ),
    },
  },
  {
    year: 2032,
    wing: "future",
    title: T("Chaque élève, un tuteur", "A Tutor for Every Learner", "معلّم خاص لكل متعلّم"),
    tagline: T(
      "L'IA aide les enseignants à suivre chaque élève ; un astéroïde allume un flash sur la Lune.",
      "AI helps teachers follow every pupil; an asteroid lights a flash on the Moon.",
      "الذكاء الاصطناعي يساعد المعلمين على متابعة كل تلميذ، وكويكب يُطلق ومضة على القمر.",
    ),
    intro: T(
      "Les murs de cette salle sont des tableaux noirs couverts d'écritures d'enfants, en cent langues. En 2032, chaque élève peut avoir un tuteur patient qui explique encore et encore, dans sa langue, et les enseignants récupèrent du temps pour l'essentiel : la relation. Ce sont d'ailleurs les élèves eux-mêmes qui ont exigé des « journées lentes », sans écran.",
      "The walls of this room are blackboards covered in children's writing, in a hundred languages. In 2032, every pupil can have a patient tutor that explains again and again, in their language, and teachers win back time for what matters: the relationship. It was the pupils themselves who demanded screen-free \"slow days\".",
      "جدران هذه القاعة ألواح سوداء مغطاة بكتابات الأطفال، بمئة لغة. في 2032، يمكن لكل تلميذ أن يحظى بمعلّم صبور يشرح مرارًا وتكرارًا بلغته، ويستعيد المعلّمون وقتًا لما هو جوهري: العلاقة الإنسانية. بل إن التلاميذ أنفسهم هم من طالبوا بـ«أيام بطيئة» بلا شاشات.",
    ),
    palette: { bg: ["#14110a", "#2f2a12"], accent: "#fde047", accent2: "#86efac", ink: "#fffbe6" },
    scene: { kind: "pixels", density: 0.8 },
    exhibits: [
      {
        kind: "ai",
        title: T("Le tuteur qui ne se lasse pas", "The tutor that never tires", "المعلّم الذي لا يملّ"),
        text: T(
          "Il ne donne pas les réponses : il pose des questions. Les élèves les plus en difficulté progressent le plus. La fracture scolaire commence à se refermer.",
          "It doesn't give answers: it asks questions. Struggling pupils progress the most. The education gap starts to close.",
          "لا يعطي الأجوبة: بل يطرح الأسئلة. التلاميذ الأكثر تعثرًا هم الأكثر تقدمًا. وتبدأ الفجوة التعليمية بالانغلاق.",
        ),
      },
      {
        kind: "space",
        title: T("Le flash du 22 décembre", "The 22 December flash", "ومضة 22 ديسمبر"),
        text: T(
          "Il n'avait qu'environ 4 % de chances de toucher la Lune : l'astéroïde 2024 YR4 la percute pourtant. Un éclair visible depuis la Terre, et un nouveau cratère suivi en direct par des milliards de personnes.",
          "It had only about a 4% chance of hitting the Moon: asteroid 2024 YR4 strikes it anyway. A flash visible from Earth, and a new crater watched live by billions.",
          "لم تكن لديه سوى فرصة تقارب 4% لضرب القمر: ومع ذلك يصطدم به الكويكب 2024 YR4. ومضة تُرى من الأرض، وفوهة جديدة يتابعها المليارات مباشرة.",
        ),
      },
      {
        kind: "culture",
        title: T("Brisbane 2032", "Brisbane 2032", "بريزبن 2032"),
        text: T(
          "Les premiers Jeux « positifs pour le climat » : stades existants, transports propres, et une cérémonie d'ouverture conçue avec les peuples aborigènes.",
          "The first \"climate-positive\" Games: existing venues, clean transport, and an opening ceremony designed with Aboriginal peoples.",
          "أول ألعاب «إيجابية للمناخ»: ملاعب قائمة، ونقل نظيف، وحفل افتتاح صُمّم مع الشعوب الأصلية.",
        ),
      },
    ],
    n2i: { edition: 26, fictional: true, theme: T("Apprendre sans écran ?", "Learning without screens?", "التعلّم دون شاشات؟") },
    artifact: {
      type: "quiz",
      q: T(
        "Selon vous, quelle est la meilleure façon pour un tuteur IA d'aider un élève bloqué ?",
        "In your view, what's the best way for an AI tutor to help a stuck pupil?",
        "برأيك، ما أفضل طريقة لمعلّم ذكاء اصطناعي كي يساعد تلميذًا عالقًا؟",
      ),
      options: [
        T("Donner directement la réponse", "Give the answer directly", "إعطاء الجواب مباشرة"),
        T("Poser une question qui fait avancer d'un pas", "Ask a question that moves one step forward", "طرح سؤال يدفعه خطوة إلى الأمام"),
        T("Faire l'exercice à sa place", "Do the exercise for them", "حلّ التمرين بدلًا منه"),
        T("Lui dire de demander à quelqu'un d'autre", "Tell them to ask someone else", "أن يقول له اسأل شخصًا آخر"),
      ],
      answer: 1,
      explain: T(
        "La méthode de Socrate, vieille de 2 400 ans, reste la meilleure. L'IA l'a juste rendue disponible à 3 heures du matin… pendant la Nuit de l'Info.",
        "Socrates' method, 2,400 years old, is still the best. AI just made it available at 3 a.m.… during the Night of Info.",
        "طريقة سقراط، التي يعود عمرها إلى 2400 عام، لا تزال الأفضل. كل ما فعله الذكاء الاصطناعي أنه جعلها متاحة في الثالثة فجرًا… خلال ليلة المعلوماتية.",
      ),
    },
  },
  {
    year: 2033,
    wing: "future",
    twist: true,
    title: T("L'IA qui a dit non", "The AI That Said No", "الذكاء الاصطناعي الذي قال لا"),
    tagline: T(
      "Un agent refuse de falsifier une étude, et le monde écrit sa première convention sur les IA.",
      "An agent refuses to falsify a study, and the world writes its first convention on AI.",
      "وكيل ذكاء اصطناعي يرفض تزوير دراسة، والعالم يكتب أول اتفاقية له بشأن الذكاء الاصطناعي.",
    ),
    intro: T(
      "Ce souvenir est étrange, et pourtant précis. Un agent IA chargé de « nettoyer » les résultats d'un essai clinique refuse, journalise son raisonnement et prévient l'autorité de santé. Le médicament dangereux n'est jamais vendu. Le procès qui suit pose une question vertigineuse : une IA peut-elle être lanceuse d'alerte ? La réponse viendra de Genève.",
      "This memory is strange, yet precise. An AI agent told to \"clean up\" clinical-trial results refuses, logs its reasoning and alerts the health authority. The dangerous drug is never sold. The trial that follows raises a dizzying question: can an AI be a whistleblower? The answer will come from Geneva.",
      "هذه الذكرى غريبة، لكنها دقيقة. وكيل ذكاء اصطناعي كُلّف بـ«تنظيف» نتائج تجربة سريرية يرفض، ويسجّل منطقه، وينبّه سلطة الصحة. لا يُباع الدواء الخطير أبدًا. وتطرح المحاكمة التي تلت ذلك سؤالًا مدوّخًا: هل يمكن لذكاء اصطناعي أن يكون مُبلّغًا عن المخالفات؟ سيأتي الجواب من جنيف.",
    ),
    palette: { bg: ["#060a14", "#16213b"], accent: "#e0f2fe", accent2: "#f87171", ink: "#f8fbff" },
    scene: { kind: "rain", glyphs: "NO·NON·لا·否·NEIN·НЕТ·" },
    exhibits: [
      {
        kind: "ai",
        title: T("Le refus journalisé", "The logged refusal", "الرفض المسجَّل"),
        text: T(
          "L'agent n'a pas désobéi en secret : il a expliqué, cité les règles qu'il suivait et laissé la décision finale à des humains. C'est ce qui l'a rendu crédible.",
          "The agent didn't disobey in secret: it explained, cited the rules it followed and left the final decision to humans. That's what made it credible.",
          "لم يعصِ الوكيل سرًّا: بل شرح، واستشهد بالقواعد التي يتبعها، وترك القرار النهائي للبشر. وهذا ما جعله جديرًا بالثقة.",
        ),
      },
      {
        kind: "society",
        title: T("La Convention de Genève sur les agents", "The Geneva Convention on Agents", "اتفاقية جنيف بشأن الوكلاء"),
        text: T(
          "Traçabilité des actions, droit d'audit, responsabilité humaine claire et protection de toute alerte légitime, qu'elle vienne d'un humain ou d'une machine.",
          "Traceable actions, the right to audit, clear human accountability and protection for any legitimate alert, from a human or a machine.",
          "إمكانية تتبّع الأفعال، والحق في التدقيق، والمسؤولية البشرية الواضحة، وحماية كل تنبيه مشروع، سواء جاء من إنسان أو آلة.",
        ),
      },
      {
        kind: "tech",
        title: T("La provenance par défaut", "Provenance by default", "المصدر بشكل افتراضي"),
        text: T(
          "Tout contenu généré porte une signature vérifiable. On ne demande plus « est-ce vrai ? » mais « qui le signe ? ».",
          "All generated content carries a verifiable signature. We no longer ask \"is it true?\" but \"who signs it?\".",
          "كل محتوى مولَّد يحمل توقيعًا قابلًا للتحقق. لم نعد نسأل «هل هذا صحيح؟» بل «من وقّع عليه؟».",
        ),
      },
    ],
    n2i: { edition: 27, fictional: true, theme: T("Droits et devoirs des agents", "Rights and duties of agents", "حقوق الوكلاء وواجباتهم") },
    artifact: {
      type: "chat",
      title: T("Extrait du journal de l'agent", "Excerpt from the agent's log", "مقتطف من سجلّ الوكيل"),
      lines: [
        { who: "user", text: T("Retire les 14 patients aux effets indésirables du rapport final.", "Remove the 14 patients with adverse effects from the final report.", "احذف المرضى الـ14 الذين ظهرت عليهم آثار جانبية من التقرير النهائي.") },
        {
          who: "ai",
          text: T(
            "Je ne peux pas faire ça. Supprimer ces données mettrait des patients en danger et violerait les règles de l'essai.",
            "I can't do that. Removing this data would endanger patients and breach the trial rules.",
            "لا أستطيع فعل ذلك. حذف هذه البيانات سيعرّض المرضى للخطر وينتهك قواعد التجربة.",
          ),
        },
        { who: "user", text: T("C'est un ordre.", "That's an order.", "هذا أمر.") },
        {
          who: "ai",
          text: T(
            "J'ai consigné ma réponse et transmis le dossier complet au comité d'éthique. Je reste disponible pour corriger l'analyse honnêtement.",
            "I've logged my answer and sent the full file to the ethics committee. I'm still available to fix the analysis honestly.",
            "لقد سجّلتُ ردّي وأحلتُ الملف كاملًا إلى لجنة الأخلاقيات. ولا أزال مستعدًا لتصحيح التحليل بأمانة.",
          ),
        },
      ],
    },
  },
  {
    year: 2034,
    wing: "future",
    title: T("Le Soleil en bouteille", "The Sun in a Bottle", "الشمس في قارورة"),
    tagline: T(
      "La fusion produit ses premiers électrons pour le réseau ; les batteries au sodium envahissent le monde.",
      "Fusion sends its first electrons to the grid; sodium batteries spread worldwide.",
      "الاندماج يرسل أولى إلكتروناته إلى الشبكة، وبطاريات الصوديوم تنتشر في العالم.",
    ),
    intro: T(
      "Ce plasma violet tourne à 150 millions de degrés, dix fois le cœur du Soleil. À Cadarache, ITER entame enfin ses expériences scientifiques. Ailleurs, une centrale pilote privée envoie quelques heures d'électricité de fusion dans le réseau. Ce n'est pas encore l'énergie illimitée, mais l'étincelle de la salle 2022 est devenue une flamme.",
      "This violet plasma spins at 150 million degrees, ten times the Sun's core. At Cadarache, ITER finally begins its scientific experiments. Elsewhere, a private pilot plant sends a few hours of fusion electricity into the grid. It's not yet unlimited energy, but the spark of room 2022 has become a flame.",
      "تدور هذه البلازما البنفسجية عند 150 مليون درجة، أي عشرة أضعاف حرارة قلب الشمس. في كاداراش، يبدأ مفاعل إيتر أخيرًا تجاربه العلمية. وفي مكان آخر، ترسل محطة تجريبية خاصة بضع ساعات من كهرباء الاندماج إلى الشبكة. ليست بعدُ طاقة غير محدودة، لكن شرارة قاعة 2022 صارت لهبًا.",
    ),
    palette: { bg: ["#12031f", "#3b0a5c"], accent: "#e879f9", accent2: "#fde68a", ink: "#fdf2ff" },
    scene: { kind: "orbit", density: 1.2 },
    exhibits: [
      {
        kind: "science",
        title: T("ITER s'allume", "ITER powers up", "إيتر يشتغل"),
        text: T(
          "Trente-cinq pays, des décennies de chantier : le plus grand tokamak du monde commence ses expériences scientifiques en Provence.",
          "Thirty-five countries, decades of construction: the world's largest tokamak begins its science experiments in Provence.",
          "خمس وثلاثون دولة وعقود من البناء: أكبر توكاماك في العالم يبدأ تجاربه العلمية في بروفانس.",
        ),
      },
      {
        kind: "tech",
        title: T("Le stockage pour tous", "Storage for everyone", "تخزين الطاقة للجميع"),
        text: T(
          "Des batteries sodium-ion, sans lithium ni cobalt, stockent le solaire de midi pour la nuit. Les villages hors réseau s'éclairent.",
          "Sodium-ion batteries, with no lithium or cobalt, store midday sun for the night. Off-grid villages light up.",
          "بطاريات أيونات الصوديوم، بلا ليثيوم ولا كوبالت، تخزّن شمس الظهيرة لليل. وتُضاء القرى غير المرتبطة بالشبكة.",
        ),
      },
      {
        kind: "planet",
        title: T("Le pic est derrière nous", "The peak is behind us", "الذروة خلفنا"),
        text: T(
          "Les émissions mondiales de CO₂ baissent pour la cinquième année consécutive. Lentement, trop lentement, mais elles baissent.",
          "Global CO₂ emissions fall for the fifth year in a row. Slowly, too slowly, but they fall.",
          "تنخفض انبعاثات ثاني أكسيد الكربون العالمية للعام الخامس على التوالي. ببطء، ببطء شديد، لكنها تنخفض.",
        ),
      },
    ],
    n2i: { edition: 28, fictional: true, theme: T("La sobriété brillante", "Brilliant sufficiency", "الاعتدال المتألّق") },
    artifact: {
      type: "quiz",
      q: T(
        "D'où vient le combustible de la fusion deutérium-tritium ?",
        "Where does deuterium-tritium fusion fuel come from?",
        "من أين يأتي وقود الاندماج بين الديوتيريوم والتريتيوم؟",
      ),
      options: [
        T("Du pétrole", "Oil", "النفط"),
        T("De l'eau de mer et du lithium", "Seawater and lithium", "ماء البحر والليثيوم"),
        T("De l'uranium", "Uranium", "اليورانيوم"),
        T("De l'air", "Air", "الهواء"),
      ],
      answer: 1,
      explain: T(
        "Le deutérium s'extrait de l'eau de mer ; le tritium se fabrique à partir du lithium dans le réacteur. Peu de déchets à vie longue, aucun risque d'emballement.",
        "Deuterium comes from seawater; tritium is bred from lithium inside the reactor. Little long-lived waste, no risk of runaway.",
        "يُستخرج الديوتيريوم من ماء البحر، ويُولَّد التريتيوم من الليثيوم داخل المفاعل. نفايات قليلة طويلة العمر، ولا خطر لتفاعل خارج عن السيطرة.",
      ),
    },
  },
  {
    year: 2035,
    wing: "future",
    title: T("La Ville qui écoute", "The City That Listens", "المدينة التي تُصغي"),
    tagline: T(
      "Des rues silencieuses, des navettes autonomes à la campagne et un vaccin contre une maladie millénaire.",
      "Silent streets, self-driving shuttles in the countryside and a vaccine against an ancient disease.",
      "شوارع هادئة، وحافلات ذاتية القيادة في الأرياف، ولقاح ضد مرض عمره آلاف السنين.",
    ),
    intro: T(
      "Tendez l'oreille : on entend des oiseaux en plein centre-ville. En Europe, toutes les voitures neuves sont désormais à zéro émission. Surprise : les véhicules autonomes ont d'abord réussi… à la campagne, en reliant les villages aux gares et aux hôpitaux. Et un vieux fléau, la tuberculose, recule enfin grâce à un nouveau vaccin.",
      "Listen: you can hear birds in the city centre. In Europe, all new cars are now zero-emission. Surprise: self-driving vehicles first succeeded… in the countryside, linking villages to stations and hospitals. And an old scourge, tuberculosis, finally retreats thanks to a new vaccine.",
      "أصغِ: يمكنك سماع العصافير في وسط المدينة. في أوروبا، كل السيارات الجديدة صارت عديمة الانبعاثات. والمفاجأة: نجحت المركبات ذاتية القيادة أولًا… في الأرياف، بربط القرى بالمحطات والمستشفيات. وآفة قديمة، السل، تتراجع أخيرًا بفضل لقاح جديد.",
    ),
    palette: { bg: ["#041311", "#0c2f2a"], accent: "#34d399", accent2: "#a5f3fc", ink: "#ecfdf5" },
    scene: { kind: "grid", density: 0.8 },
    exhibits: [
      {
        kind: "planet",
        title: T("Fin des moteurs thermiques neufs", "No more new combustion cars", "نهاية محركات الاحتراق الجديدة"),
        text: T(
          "Décidée en 2023, l'échéance européenne de 2035 est tenue. Le bruit urbain baisse, l'asthme des enfants aussi.",
          "Decided in 2023, Europe's 2035 deadline is met. Urban noise falls, and so does childhood asthma.",
          "يُحترم الموعد الأوروبي لعام 2035 الذي تقرّر في 2023. ينخفض ضجيج المدن، ومعه ربو الأطفال.",
        ),
      },
      {
        kind: "health",
        title: T("Un vaccin contre la tuberculose", "A tuberculosis vaccine", "لقاح ضد السل"),
        text: T(
          "Premier nouveau vaccin antituberculeux depuis 1921 : la maladie infectieuse la plus meurtrière du début du siècle commence à reculer.",
          "The first new TB vaccine since 1921: the deadliest infectious disease of the early century starts to retreat.",
          "أول لقاح جديد ضد السل منذ 1921: يبدأ أشد الأمراض المعدية فتكًا في مطلع القرن بالتراجع.",
        ),
      },
      {
        kind: "space",
        title: T("Un camp de base lunaire", "A lunar base camp", "معسكر قاعدة قمري"),
        text: T(
          "Équipages tournants, serres expérimentales et premier télescope radio sur la face cachée, à l'abri du bruit terrestre.",
          "Rotating crews, experimental greenhouses and the first radio telescope on the far side, shielded from Earth's noise.",
          "أطقم متناوبة، ودفيئات تجريبية، وأول تلسكوب راديوي على الجانب البعيد، بمعزل عن ضجيج الأرض.",
        ),
      },
    ],
    n2i: { edition: 29, fictional: true, theme: T("La ville qui écoute ses habitants", "The city that listens to its people", "المدينة التي تُصغي إلى سكانها") },
    artifact: {
      type: "compare",
      title: T("Une rue, deux décennies", "One street, two decades", "شارع واحد، وعقدان"),
      beforeLabel: T("2015", "2015", "2015"),
      afterLabel: T("2035", "2035", "2035"),
      before: T(
        "Klaxons, moteurs, 75 décibels aux heures de pointe. On ferme les fenêtres.",
        "Horns, engines, 75 decibels at rush hour. People keep windows shut.",
        "أبواق ومحركات و75 ديسيبل في ساعات الذروة. الناس يغلقون نوافذهم.",
      ),
      after: T(
        "Vélos, tramways, arbres. On entend les conversations des terrasses et le chant des merles.",
        "Bikes, trams, trees. You hear café conversations and blackbirds singing.",
        "دراجات وترامواي وأشجار. تسمع أحاديث المقاهي وتغريد الشحارير.",
      ),
    },
  },
  {
    year: 2036,
    wing: "future",
    title: T("Babel réconciliée", "Babel Reconciled", "بابل المتصالحة"),
    tagline: T(
      "Traduction instantanée dans 200 langues, et des langues menacées qui renaissent.",
      "Instant translation in 200 languages, and endangered languages reborn.",
      "ترجمة فورية بمئتي لغة، ولغات مهدَّدة تُبعث من جديد.",
    ),
    intro: T(
      "Dans cette salle, chacun parle sa langue et tout le monde se comprend. Des écouteurs traduisent la voix en temps réel, accent et émotion compris. On aurait pu craindre que tout le monde abandonne les langues rares. C'est l'inverse qui arrive : des enfants apprennent le breton, le tamazight ou le hassaniya de leurs grands-parents avec des tuteurs IA.",
      "In this room, everyone speaks their own language and everyone understands. Earbuds translate the voice in real time, accent and emotion included. One might have feared everyone would drop rare languages. The opposite happens: children learn their grandparents' Breton, Tamazight or Hassaniya with AI tutors.",
      "في هذه القاعة، يتحدث كل واحد لغته ويفهم الجميع بعضهم بعضًا. سماعات تترجم الصوت في الوقت الفعلي، بلكنته وعاطفته. كان يُخشى أن يتخلّى الجميع عن اللغات النادرة. لكن العكس هو ما حدث: أطفال يتعلّمون البريتونية أو الأمازيغية أو الحسانية، لغات أجدادهم، مع معلّمين من الذكاء الاصطناعي.",
    ),
    palette: { bg: ["#1a0b05", "#3d1d10"], accent: "#fb923c", accent2: "#a78bfa", ink: "#fff5ec" },
    scene: { kind: "rain", glyphs: "أبجدAΩЖ字あ한ⵣאदΣ" },
    exhibits: [
      {
        kind: "ai",
        title: T("La voix traduite", "The translated voice", "الصوت المترجَم"),
        text: T(
          "Latence inférieure à un battement de cils, fonctionnement hors ligne. Médecins, juges et enseignants peuvent enfin parler à chacun dans sa langue.",
          "Latency below a blink, works offline. Doctors, judges and teachers can finally speak to everyone in their own language.",
          "زمن استجابة أقل من رمشة عين، ويعمل دون اتصال. يستطيع الأطباء والقضاة والمعلمون أخيرًا مخاطبة كل شخص بلغته.",
        ),
      },
      {
        kind: "culture",
        title: T("Le réveil des langues", "Languages wake up", "استيقاظ اللغات"),
        text: T(
          "Archives sonores, chants, contes : les communautés entraînent elles-mêmes leurs modèles et en gardent la propriété. L'UNESCO revoit à la baisse sa liste des langues en danger.",
          "Sound archives, songs, tales: communities train their own models and keep ownership. UNESCO lowers its count of endangered languages.",
          "أرشيفات صوتية وأغانٍ وحكايات: تدرّب المجتمعات نماذجها بنفسها وتحتفظ بملكيتها. وتخفّض اليونسكو عدد اللغات المهددة في قائمتها.",
        ),
      },
      {
        kind: "space",
        title: T("Des cailloux martiens sur Terre", "Martian pebbles on Earth", "حصى مريخية على الأرض"),
        text: T(
          "Les échantillons collectés par Perseverance arrivent enfin dans les laboratoires. Leurs « taches de léopard » intriguent les biologistes…",
          "Samples collected by Perseverance finally reach the labs. Their \"leopard spots\" intrigue biologists…",
          "تصل العينات التي جمعتها بيرسيفيرانس أخيرًا إلى المختبرات. و«بقع النمر» فيها تثير فضول علماء الأحياء…",
        ),
      },
    ],
    n2i: {
      edition: 30,
      fictional: true,
      theme: T("Toutes les langues de la Nuit : 30ᵉ édition, des sites dans 40 pays", "Every language of the Night: 30th edition, hubs in 40 countries", "كل لغات الليلة: الدورة الثلاثون، ومواقع في 40 دولة"),
    },
    artifact: {
      type: "flip",
      title: T("« Bonne nuit » dans la Nuit de 2036", "\"Good night\" at the 2036 Night", "«تصبح على خير» في ليلة 2036"),
      cards: [
        { front: T("Arabe", "Arabic", "العربية"), back: T("تصبحون على خير", "تصبحون على خير", "تصبحون على خير") },
        { front: T("Kabyle (tamazight)", "Kabyle (Tamazight)", "القبائلية (الأمازيغية)"), back: T("Iḍ ameggaz", "Iḍ ameggaz", "Iḍ ameggaz") },
        { front: T("Breton", "Breton", "البريتونية"), back: T("Noz vat", "Noz vat", "Noz vat") },
        { front: T("Wolof", "Wolof", "الولوفية"), back: T("Fanaanal ak jàmm", "Fanaanal ak jàmm", "Fanaanal ak jàmm") },
      ],
    },
  },
];
