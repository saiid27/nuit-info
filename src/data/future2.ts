import { T, type Room } from "../types";

export const FUTURE_2: Room[] = [
  {
    year: 2037,
    wing: "future",
    title: T("La Pénicilline 2.0", "Penicillin 2.0"),
    tagline: T(
      "Les superbactéries reculent face à des antibiotiques conçus par IA et à des virus alliés.",
      "Superbugs retreat before AI-designed antibiotics and allied viruses.",
    ),
    intro: T(
      "On avait presque oublié : au début du siècle, les bactéries résistantes tuaient plus d'un million de personnes par an. Dans ce souvenir, des familles entières d'antibiotiques nouveaux, repérées par des IA parmi des milliards de molécules, sortent des laboratoires. Les phages, ces virus mangeurs de bactéries, deviennent des médicaments sur mesure.",
      "We had almost forgotten: early in the century, resistant bacteria killed over a million people a year. In this memory, whole new families of antibiotics, spotted by AIs among billions of molecules, leave the labs. Phages, those bacteria-eating viruses, become tailor-made medicines.",
    ),
    palette: { bg: ["#0b1404", "#24360b"], accent: "#bef264", accent2: "#fcd34d", ink: "#f7fee7" },
    scene: { kind: "bubbles", density: 1.3 },
    exhibits: [
      {
        kind: "health",
        title: T("Des antibiotiques venus des données", "Antibiotics from data"),
        text: T(
          "Dans la lignée de l'halicine (2020) et de l'abaucine (2023), trois nouvelles classes d'antibiotiques sont autorisées en dix ans, contre presque aucune dans les quarante années précédentes.",
          "Following halicin (2020) and abaucin (2023), three new antibiotic classes are approved in ten years, versus almost none in the previous forty.",
        ),
      },
      {
        kind: "health",
        title: T("La phagothérapie", "Phage therapy"),
        text: T(
          "Découverts en 1917 à l'Institut Pasteur par Félix d'Hérelle, les phages font leur grand retour, sélectionnés en quelques heures pour chaque infection.",
          "Discovered in 1917 at the Pasteur Institute by Félix d'Hérelle, phages make a comeback, selected within hours for each infection.",
        ),
      },
      {
        kind: "planet",
        title: T("Une seule santé", "One Health"),
        text: T(
          "Santé humaine, animale et environnementale sont enfin pilotées ensemble : moins d'antibiotiques dans les élevages, plus de surveillance des eaux usées.",
          "Human, animal and environmental health are finally managed together: fewer antibiotics in farming, more wastewater monitoring.",
        ),
      },
    ],
    n2i: { edition: 31, fictional: true, theme: T("Les microbes ont la parole", "Microbes have their say") },
    artifact: {
      type: "quiz",
      q: T(
        "En quelle année Alexander Fleming a-t-il découvert la pénicilline, par hasard ?",
        "In what year did Alexander Fleming discover penicillin, by accident?",
      ),
      options: [T("1898", "1898"), T("1928", "1928"), T("1953", "1953"), T("1971", "1971")],
      answer: 1,
      explain: T(
        "1928, une boîte de Petri oubliée pendant les vacances. Le sujet parle de « hasards heureux » : en voici le plus célèbre.",
        "1928, a Petri dish forgotten over the holidays. The brief talks about \"happy accidents\": here is the most famous one.",
      ),
    },
  },
  {
    year: 2038,
    wing: "future",
    twist: true,
    title: T("Le Bug de 2038", "The Year 2038 Bug"),
    tagline: T(
      "19 janvier, 03:14:07 UTC : le temps Unix déborde. La Nuit de l'Info change de date.",
      "19 January, 03:14:07 UTC: Unix time overflows. The Night of Info changes its date.",
    ),
    intro: T(
      "Ce souvenir clignote en rouge. Les vieux systèmes qui comptent le temps en secondes sur 32 bits depuis 1970 vont, à 03:14:07, revenir en… 1901. Pompes, ascenseurs, appareils médicaux, voitures : des millions d'objets oubliés. Alors, pour la première fois, la Nuit de l'Info se tient en janvier : la « Nuit du Grand Patch », avec des étudiants du monde entier, épaulés par des agents IA.",
      "This memory blinks red. Old systems that count time in seconds on 32 bits since 1970 will, at 03:14:07, jump back to… 1901. Pumps, lifts, medical devices, cars: millions of forgotten objects. So, for the first time, the Night of Info is held in January: the \"Night of the Great Patch\", with students from all over the world, backed by AI agents.",
    ),
    palette: { bg: ["#1a0000", "#3d0505"], accent: "#ff3b3b", accent2: "#00ff9c", ink: "#fff0f0" },
    scene: { kind: "rain", glyphs: "01" },
    exhibits: [
      {
        kind: "tech",
        title: T("2 147 483 647", "2,147,483,647"),
        text: T(
          "C'est le plus grand nombre qu'un entier signé de 32 bits peut contenir. Une seconde de plus, et le compteur bascule dans le négatif.",
          "It's the largest number a signed 32-bit integer can hold. One more second, and the counter flips negative.",
        ),
      },
      {
        kind: "ai",
        title: T("Humains + agents", "Humans + agents"),
        text: T(
          "Les agents IA scannent des milliards de lignes de vieux code ; les étudiants vérifient chaque correctif avant déploiement. Personne ne fait confiance aveuglément, et ça marche.",
          "AI agents scan billions of lines of old code; students check each fix before deployment. Nobody trusts blindly, and it works.",
        ),
      },
      {
        kind: "culture",
        title: T("Les archéologues du code", "Code archaeologists"),
        text: T(
          "Un nouveau métier naît : préserver, comprendre et réparer les logiciels anciens. Le code devient un patrimoine, comme les cathédrales de la salle 2019.",
          "A new profession is born: preserving, understanding and repairing old software. Code becomes heritage, like the cathedrals of room 2019.",
        ),
      },
    ],
    n2i: { edition: 32, fictional: true, theme: T("Édition spéciale : la Nuit du 19 janvier", "Special edition: the Night of 19 January") },
    artifact: {
      type: "bug2038",
      title: T("Regardez l'horloge déborder", "Watch the clock overflow"),
      hint: T(
        "Lancez le compte à rebours, puis appliquez le correctif à temps.",
        "Start the countdown, then apply the patch in time.",
      ),
      done: T(
        "Correctif 64 bits appliqué : la prochaine panne de ce type est prévue dans 292 milliards d'années. On a le temps.",
        "64-bit patch applied: the next failure of this kind is due in 292 billion years. We have time.",
      ),
    },
  },
  {
    year: 2039,
    wing: "future",
    title: T("Les Mots retrouvés", "Words Regained"),
    tagline: T(
      "Des interfaces cerveau-machine rendent la parole ; un équipage décolle pour Mars.",
      "Brain-computer interfaces restore speech; a crew lifts off for Mars.",
    ),
    intro: T(
      "Une voix s'élève dans cette salle, celle d'une femme qui n'avait plus parlé depuis quinze ans. Les interfaces cerveau-machine, expérimentales dans les années 2020, sont devenues des dispositifs médicaux remboursés. Et le 1ᵉʳ novembre, une fusée emporte six astronautes de quatre continents vers Mars.",
      "A voice rises in this room, a woman's who hadn't spoken in fifteen years. Brain-computer interfaces, experimental in the 2020s, have become reimbursed medical devices. And on 1 November, a rocket carries six astronauts from four continents toward Mars.",
    ),
    palette: { bg: ["#170614", "#3d0f36"], accent: "#f472b6", accent2: "#fdba74", ink: "#fff0fa" },
    scene: { kind: "constellation", density: 1.2 },
    exhibits: [
      {
        kind: "health",
        title: T("La parole décodée", "Speech decoded"),
        text: T(
          "Des électrodes souples lisent l'intention de parler et une voix de synthèse, entraînée sur d'anciens enregistrements, la prononce. Un consentement strict protège la « vie privée mentale ».",
          "Soft electrodes read the intent to speak, and a synthetic voice trained on old recordings pronounces it. Strict consent protects \"mental privacy\".",
        ),
      },
      {
        kind: "space",
        title: T("Départ pour Mars", "Departure for Mars"),
        text: T(
          "Six astronautes, dont un Émirien et une Nigériane, quittent l'orbite terrestre pour sept mois de voyage. Le signal radio mettra jusqu'à 22 minutes à leur parvenir.",
          "Six astronauts, including an Emirati man and a Nigerian woman, leave Earth orbit for a seven-month trip. Radio signals will take up to 22 minutes to reach them.",
        ),
      },
      {
        kind: "society",
        title: T("Les neurodroits", "Neurorights"),
        text: T(
          "Après le Chili, pionnier dès 2021, de nombreux pays inscrivent la protection des données cérébrales dans leur constitution.",
          "Following Chile, a pioneer as early as 2021, many countries write the protection of brain data into their constitutions.",
        ),
      },
    ],
    n2i: { edition: 33, fictional: true, theme: T("Des interfaces pour tous les corps", "Interfaces for every body") },
    artifact: {
      type: "quiz",
      q: T(
        "Pourquoi les astronautes martiens ne peuvent-ils pas avoir de visioconférence en direct avec la Terre ?",
        "Why can't Mars astronauts have a live video call with Earth?",
      ),
      options: [
        T("Pas assez de batterie", "Not enough battery"),
        T("La lumière met de 3 à 22 minutes pour faire le trajet", "Light takes 3 to 22 minutes to travel"),
        T("C'est interdit", "It's forbidden"),
        T("Les caméras gèlent", "Cameras freeze"),
      ],
      answer: 1,
      explain: T(
        "Rien ne va plus vite que la lumière. Sur Mars, il faut des systèmes autonomes et des messages asynchrones : un vrai sujet pour une Nuit de l'Info.",
        "Nothing goes faster than light. On Mars you need autonomous systems and asynchronous messages: a perfect Night of Info subject.",
      ),
    },
  },
  {
    year: 2040,
    wing: "future",
    title: T("Premiers pas sur Mars", "First Steps on Mars"),
    tagline: T(
      "Une empreinte dans la poussière rouge, et la Terre qui retient son souffle.",
      "A footprint in red dust, and Earth holding its breath.",
    ),
    intro: T(
      "Le 3 juin 2040, cinq milliards de personnes regardent un écran où rien ne se passe pendant vingt minutes, le temps que le signal arrive. Puis une botte s'enfonce dans le sol d'Arcadia Planitia, au-dessus de glace enfouie. Les premiers mots sont prononcés en trois langues. Et dans les tubes d'échantillons, quelque chose fait sourire les biologistes.",
      "On 3 June 2040, five billion people watch a screen where nothing happens for twenty minutes, while the signal travels. Then a boot sinks into the soil of Arcadia Planitia, above buried ice. The first words are spoken in three languages. And in the sample tubes, something makes biologists smile.",
    ),
    palette: { bg: ["#1f0603", "#5a1608"], accent: "#ff6b3d", accent2: "#ffe4c4", ink: "#fff1ea" },
    scene: { kind: "orbit", density: 1.3 },
    exhibits: [
      {
        kind: "space",
        title: T("L'empreinte", "The footprint"),
        text: T(
          "Soixante et onze ans après Apollo 11, l'humanité devient une espèce de deux planètes, pour quelques semaines du moins.",
          "Seventy-one years after Apollo 11, humanity becomes a two-planet species, for a few weeks at least.",
        ),
      },
      {
        kind: "science",
        title: T("Des indices de vie ancienne", "Hints of ancient life"),
        text: T(
          "Les analyses des roches confirment des structures très probablement biologiques, vieilles de 3,5 milliards d'années. « Très probablement » : la science reste prudente.",
          "Rock analyses confirm structures that are very probably biological, 3.5 billion years old. \"Very probably\": science stays cautious.",
        ),
      },
      {
        kind: "planet",
        title: T("Un été sans glace", "A summer without ice"),
        text: T(
          "Le même mois, l'Arctique connaît son premier jour presque sans banquise. Le contraste frappe : on sait aller sur Mars, il faut savoir protéger la Terre.",
          "The same month, the Arctic sees its first almost ice-free day. The contrast hits hard: we can reach Mars, we must learn to protect Earth.",
        ),
      },
    ],
    n2i: { edition: 34, fictional: true, theme: T("Coder pour une planète à 20 minutes-lumière", "Coding for a planet 20 light-minutes away") },
    artifact: {
      type: "quiz",
      q: T(
        "Pourquoi atterrir au-dessus de glace enfouie ?",
        "Why land above buried ice?",
      ),
      options: [
        T("Pour skier", "To ski"),
        T("Eau, oxygène et carburant sur place", "Water, oxygen and fuel on site"),
        T("Le sol est plus moelleux", "The ground is softer"),
        T("Pour mieux capter la radio", "For better radio reception"),
      ],
      answer: 1,
      explain: T(
        "Comme sur la Lune en 2027 : vivre sur place plutôt que tout emporter. Le principe du « village résistant », version spatiale.",
        "Like on the Moon in 2027: living off the land rather than carrying everything. The \"resistant village\" principle, space edition.",
      ),
    },
  },
  {
    year: 2041,
    wing: "future",
    twist: true,
    title: T("Le Mardi noir de la vérité", "Truth's Black Tuesday"),
    tagline: T(
      "Une fausse vidéo provoque trois heures de chaos mondial ; le web de la preuve naît des décombres.",
      "A fake video sparks three hours of global chaos; the web of proof rises from the rubble.",
    ),
    intro: T(
      "L'écran de cette salle diffuse une allocution, parfaitement réaliste, d'une cheffe d'État annonçant une guerre. Elle n'a jamais existé. En 2041, cette vidéo fait chuter les marchés et paniquer des millions de personnes pendant trois heures. Puis vient le sursaut : en un an, appareils photo, médias et plateformes adoptent la signature cryptographique, et la vérification s'apprend dès 8 ans.",
      "This room's screen shows a perfectly realistic address by a head of state announcing a war. It never existed. In 2041, the video crashes markets and panics millions for three hours. Then comes the rebound: within a year, cameras, media and platforms adopt cryptographic signatures, and verification is taught from age 8.",
    ),
    palette: { bg: ["#0d0d0d", "#262626"], accent: "#facc15", accent2: "#38bdf8", ink: "#fafafa" },
    scene: { kind: "pixels", density: 1.3 },
    exhibits: [
      {
        kind: "society",
        title: T("Trois heures de chaos", "Three hours of chaos"),
        text: T(
          "Ce sont des bibliothécaires, des journalistes et des contributeurs d'encyclopédies libres qui démontent la vidéo en premier, en croisant les sources. La salle 2023 avait préparé le terrain.",
          "Librarians, journalists and free-encyclopedia contributors are the first to debunk the video, by cross-checking sources. Room 2023 had prepared the ground.",
        ),
      },
      {
        kind: "tech",
        title: T("Le web de la preuve", "The web of proof"),
        text: T(
          "Chaque image porte une chaîne de signatures, de l'objectif à l'écran. Un contenu sans provenance n'est pas interdit, il est simplement signalé comme tel.",
          "Every image carries a chain of signatures, from lens to screen. Content without provenance isn't banned, just labelled as such.",
        ),
      },
      {
        kind: "culture",
        title: T("Le retour du « en vrai »", "The return of \"in real life\""),
        text: T(
          "Assemblées locales, débats en présence, journaux de quartier : par réaction, la confiance se reconstruit d'abord en face à face.",
          "Local assemblies, in-person debates, neighbourhood papers: in reaction, trust is rebuilt face to face first.",
        ),
      },
    ],
    n2i: { edition: 35, fictional: true, theme: T("Prouver que c'est vrai", "Proving it's true") },
    artifact: {
      type: "quiz",
      q: T(
        "En 2041, quel indice prouve le mieux qu'une vidéo est authentique ?",
        "In 2041, which clue best proves a video is authentic?",
      ),
      options: [
        T("Elle a l'air très réaliste", "It looks very realistic"),
        T("Elle a des millions de vues", "It has millions of views"),
        T("Une chaîne de signatures vérifiable jusqu'à la caméra", "A signature chain verifiable back to the camera"),
        T("Un ami l'a partagée", "A friend shared it"),
      ],
      answer: 2,
      explain: T(
        "Le réalisme ne prouve plus rien. La popularité non plus. Seule la provenance vérifiable, et le recoupement des sources, comptent.",
        "Realism proves nothing any more. Nor does popularity. Only verifiable provenance, and cross-checking sources, count.",
      ),
    },
  },
  {
    year: 2042,
    wing: "future",
    title: T("La Grande Muraille verte", "The Great Green Wall"),
    tagline: T(
      "Une forêt de 8 000 km traverse l'Afrique ; on retire enfin du carbone de l'air par milliards de tonnes.",
      "An 8,000 km forest crosses Africa; carbon is finally pulled from the air by the billion tonnes.",
    ),
    intro: T(
      "Le sable de cette salle se couvre de vert sous vos pas. Lancée en 2007, l'année de la première Nuit de l'Info, la Grande Muraille verte devait relier Dakar à Djibouti. Longtemps en retard, elle atteint ses 100 millions d'hectares restaurés en 2042, grâce aux agriculteurs, aux drones de semis et aux cartes satellites ouvertes. De la Mauritanie au Soudan, le Sahel reverdit.",
      "The sand in this room turns green beneath your feet. Launched in 2007, the year of the first Night of Info, the Great Green Wall was meant to link Dakar to Djibouti. Long behind schedule, it reaches its 100 million restored hectares in 2042, thanks to farmers, seeding drones and open satellite maps. From Mauritania to Sudan, the Sahel turns green again.",
    ),
    palette: { bg: ["#1a1305", "#2f3a0c"], accent: "#84cc16", accent2: "#fbbf24", ink: "#fbfde8" },
    scene: { kind: "aurora", density: 0.9 },
    exhibits: [
      {
        kind: "planet",
        title: T("100 millions d'hectares", "100 million hectares"),
        text: T(
          "Plus que la surface de l'Égypte. Ce ne sont pas des rangées d'arbres plantés, mais des mosaïques de jardins, de pâturages et de forêts gérés par les villages.",
          "More than the area of Egypt. Not rows of planted trees, but mosaics of gardens, pastures and forests managed by villages.",
        ),
      },
      {
        kind: "planet",
        title: T("Un milliard de tonnes retirées", "A billion tonnes removed"),
        text: T(
          "Biochar, minéralisation des roches, captage direct : pour la première fois, l'humanité retire une gigatonne de CO₂ en un an.",
          "Biochar, rock mineralisation, direct air capture: for the first time, humanity removes one gigatonne of CO₂ in a year.",
        ),
      },
      {
        kind: "tech",
        title: T("L'eau du soleil", "Water from the sun"),
        text: T(
          "Des usines de dessalement solaire alimentent les villes du golfe et du Maghreb sans brûler de pétrole.",
          "Solar desalination plants supply cities in the Gulf and the Maghreb without burning oil.",
        ),
      },
    ],
    n2i: { edition: 36, fictional: true, theme: T("Un arbre, un commit", "One tree, one commit") },
    artifact: {
      type: "compare",
      title: T("Un village du Sahel, avant / après", "A Sahel village, before / after"),
      beforeLabel: T("2007", "2007"),
      afterLabel: T("2042", "2042"),
      before: T(
        "Dunes qui avancent, puits à sec, jeunes qui partent faute de travail.",
        "Advancing dunes, dry wells, young people leaving for lack of work.",
      ),
      after: T(
        "Ombre, nappes rechargées, coopératives de gomme arabique et de moringa : on revient vivre au village.",
        "Shade, recharged aquifers, gum-arabic and moringa cooperatives: people come back to live in the village.",
      ),
    },
  },
  {
    year: 2043,
    wing: "future",
    title: T("La Mémoire retrouvée", "Memory Regained"),
    tagline: T(
      "La maladie d'Alzheimer est enfin stoppée ; on apprend à garder ce qui compte.",
      "Alzheimer's is finally halted; we learn to keep what matters.",
    ),
    intro: T(
      "Cette salle vous concerne directement : c'est la mémoire. En 2043, un simple test sanguin détecte la maladie d'Alzheimer quinze ans avant les symptômes, et une combinaison de traitements stoppe sa progression. Pour la première génération, le diagnostic n'est plus une condamnation. Vos propres souvenirs du futur, eux, s'effacent… à moins que vous ne terminiez ce musée.",
      "This room concerns you directly: it's about memory. In 2043, a simple blood test detects Alzheimer's fifteen years before symptoms, and a combination of treatments halts its progression. For the first generation, diagnosis is no longer a sentence. Your own memories of the future, however, are fading… unless you finish this museum.",
    ),
    palette: { bg: ["#0c0a1d", "#251f4d"], accent: "#c4b5fd", accent2: "#f9a8d4", ink: "#f6f3ff" },
    scene: { kind: "constellation", density: 0.8 },
    exhibits: [
      {
        kind: "health",
        title: T("Détecter tôt, agir tôt", "Detect early, act early"),
        text: T(
          "Les biomarqueurs sanguins des années 2020 deviennent un examen de routine à 50 ans, comme la tension artérielle.",
          "The blood biomarkers of the 2020s become a routine test at 50, like blood pressure.",
        ),
      },
      {
        kind: "ai",
        title: T("L'assistant de mémoire", "The memory assistant"),
        text: T(
          "Des assistants qui tournent sur l'appareil, sans cloud, aident les personnes âgées à se souvenir des rendez-vous, des visages et des histoires familiales, avec leur accord.",
          "On-device assistants, with no cloud, help older people remember appointments, faces and family stories, with their consent.",
        ),
      },
      {
        kind: "culture",
        title: T("Les archives de l'humanité", "Humanity's archives"),
        text: T(
          "Après les pertes de données du Grand Silence (salle 2029), bibliothèques et archives du web se décentralisent sur tous les continents. Rien d'important ne doit plus dépendre d'un seul serveur.",
          "After the data losses of the Great Silence (room 2029), libraries and web archives decentralise across every continent. Nothing important may depend on a single server again.",
        ),
      },
    ],
    n2i: { edition: 37, fictional: true, theme: T("Ce que nous voulons garder", "What we want to keep") },
    artifact: {
      type: "memory",
      title: T("Le jeu de la mémoire", "The memory game"),
      hint: T(
        "Retrouvez les paires : chaque invention avec son année.",
        "Find the pairs: each invention with its year.",
      ),
      done: T(
        "Mémoire restaurée. Ce que l'on relie, on s'en souvient.",
        "Memory restored. What we connect, we remember.",
      ),
    },
  },
  {
    year: 2044,
    wing: "future",
    title: T("Les Villes-éponges", "Sponge Cities"),
    tagline: T(
      "Des villes qui boivent la pluie et respirent la fraîcheur ; la chaleur tue de moins en moins.",
      "Cities that drink the rain and breathe coolness; heat kills less and less.",
    ),
    intro: T(
      "Il fait plus chaud qu'en 2024, et pourtant on a moins chaud dans cette salle. Toits blancs, forêts urbaines, rivières découvertes, sols perméables qui absorbent les orages comme une éponge : les villes se sont adaptées. Les vagues de chaleur continuent, mais les décès qu'elles causent ont été divisés par trois depuis 2026.",
      "It's hotter than in 2024, yet this room feels cooler. White roofs, urban forests, uncovered rivers, permeable ground that soaks up storms like a sponge: cities have adapted. Heatwaves continue, but the deaths they cause have been cut by three since 2026.",
    ),
    palette: { bg: ["#021a17", "#06433b"], accent: "#4ade80", accent2: "#7dd3fc", ink: "#ecfdf5" },
    scene: { kind: "waves", density: 0.8 },
    exhibits: [
      {
        kind: "planet",
        title: T("L'éponge urbaine", "The urban sponge"),
        text: T(
          "Inspirée des « villes-éponges » chinoises des années 2010, la méthode se généralise : jusqu'à 70 % de la pluie est absorbée ou réutilisée sur place.",
          "Inspired by China's \"sponge cities\" of the 2010s, the method spreads: up to 70% of rainfall is absorbed or reused on site.",
        ),
      },
      {
        kind: "tech",
        title: T("Chaque surface produit", "Every surface produces"),
        text: T(
          "Les cellules tandem pérovskite-silicium, légères et efficaces, recouvrent façades, abris de bus et fenêtres.",
          "Light, efficient perovskite-silicon tandem cells cover façades, bus shelters and windows.",
        ),
      },
      {
        kind: "society",
        title: T("Le droit à la fraîcheur", "The right to coolness"),
        text: T(
          "Plusieurs pays font de l'accès à un lieu frais un droit, comme l'accès à l'eau. Écoles et bibliothèques deviennent des refuges climatiques.",
          "Several countries make access to a cool place a right, like access to water. Schools and libraries become climate shelters.",
        ),
      },
    ],
    n2i: { edition: 38, fictional: true, theme: T("La fraîcheur est un droit", "Coolness is a right") },
    artifact: {
      type: "compare",
      title: T("Un après-midi de canicule", "A heatwave afternoon"),
      beforeLabel: T("2024", "2024"),
      afterLabel: T("2044", "2044"),
      before: T(
        "Bitume à 60 °C, cours d'école sans ombre, urgences débordées.",
        "Asphalt at 60°C, shadeless schoolyards, overflowing emergency rooms.",
      ),
      after: T(
        "Pelouses humides, canopée, fontaines : jusqu'à 8 °C de moins au sol. Les enfants jouent dehors.",
        "Damp lawns, tree canopy, fountains: up to 8°C cooler at ground level. Children play outside.",
      ),
    },
  },
  {
    year: 2045,
    wing: "future",
    twist: true,
    title: T("La Singularité n'a pas eu lieu", "The Singularity Never Came"),
    tagline: T(
      "On l'annonçait pour 2045. Elle n'est pas venue. À la place : la Pluralité.",
      "It was predicted for 2045. It never came. Instead: the Plurality.",
    ),
    intro: T(
      "En 2005, le futurologue Ray Kurzweil prédisait la « Singularité » pour 2045 : une super-intelligence unique qui dépasserait tout. Ce souvenir est le plus surprenant : elle n'est jamais arrivée. Il y a, à la place, des millions d'IA spécialisées, ouvertes, auditées, qui travaillent avec des humains. Et cette année-là, une équipe mixte, dont deux étudiants, démontre une conjecture mathématique vieille de près de deux siècles.",
      "In 2005, futurist Ray Kurzweil predicted the \"Singularity\" for 2045: a single superintelligence surpassing everything. This memory is the most surprising: it never arrived. Instead, there are millions of specialised, open, audited AIs working with humans. And that year, a mixed team, including two students, proves a mathematical conjecture almost two centuries old.",
    ),
    palette: { bg: ["#0d0b05", "#2b2410"], accent: "#fde68a", accent2: "#ffffff", ink: "#fffdf2" },
    scene: { kind: "aurora", density: 1.1 },
    exhibits: [
      {
        kind: "ai",
        title: T("La Pluralité", "The Plurality"),
        text: T(
          "Les systèmes les plus puissants sont gouvernés comme l'aviation ou le nucléaire : certifiés, audités, responsables. La diversité des IA s'est révélée plus sûre, et plus créative, qu'une seule.",
          "The most powerful systems are governed like aviation or nuclear power: certified, audited, accountable. A diversity of AIs proved safer, and more creative, than a single one.",
        ),
      },
      {
        kind: "science",
        title: T("Une preuve à quatre mains… et quatre IA", "A proof by four hands… and four AIs"),
        text: T(
          "Une conjecture posée en 1859 est démontrée, puis vérifiée ligne par ligne par un assistant de preuve formelle. Le mérite est partagé, et signé par tous.",
          "A conjecture posed in 1859 is proven, then checked line by line by a formal proof assistant. Credit is shared, and signed by all.",
        ),
      },
      {
        kind: "society",
        title: T("Le temps libéré", "Time set free"),
        text: T(
          "Dans de nombreux pays, la semaine de quatre jours devient la norme. Le temps gagné va d'abord à la famille, au bénévolat… et à l'apprentissage.",
          "In many countries, the four-day week becomes the norm. The time gained goes first to family, volunteering… and learning.",
        ),
      },
    ],
    n2i: { edition: 39, fictional: true, theme: T("Penser ensemble", "Thinking together") },
    artifact: {
      type: "quiz",
      q: T(
        "Selon vous, pourquoi plusieurs IA spécialisées seraient-elles plus sûres qu'une seule super-IA ?",
        "In your view, why might many specialised AIs be safer than a single super-AI?",
      ),
      options: [
        T("Elles se contrôlent et se corrigent mutuellement", "They check and correct each other"),
        T("Elles sont plus lentes", "They're slower"),
        T("Elles coûtent plus cher", "They cost more"),
        T("Elles ne parlent pas entre elles", "They don't talk to each other"),
      ],
      answer: 0,
      explain: T(
        "Comme en démocratie ou en science : la diversité et le contrôle mutuel limitent les erreurs d'un seul. Pas de point de défaillance unique.",
        "As in democracy or science: diversity and mutual checks limit the errors of any single one. No single point of failure.",
      ),
    },
  },
  {
    year: 2046,
    wing: "future",
    title: T("La Quarantième Nuit", "The Fortieth Night"),
    tagline: T(
      "L'humanité a appris à vivre intelligemment, et la Nuit de l'Info a un site sur la Lune.",
      "Humanity has learned to live wisely, and the Night of Info has a hub on the Moon.",
    ),
    intro: T(
      "Vous y êtes : le moment exact où le prompt vous a déposé. Décembre 2046, la 40ᵉ Nuit de l'Info. Des équipes codent à Nouakchott, Montréal, Sousse, Bordeaux, Dakar… et un petit groupe d'astronautes au camp de base lunaire. Le sujet national ? « Imaginez le musée des réussites de 2066. » Sur un mur, quelqu'un a accroché un musée fait en 2026. C'est le vôtre.",
      "You're here: the exact moment the prompt dropped you. December 2046, the 40th Night of Info. Teams code in Nouakchott, Montreal, Sousse, Bordeaux, Dakar… and a small group of astronauts at the lunar base camp. The national subject? \"Imagine the museum of achievements of 2066.\" On one wall, someone has hung a museum made in 2026. It's yours.",
    ),
    palette: { bg: ["#06092a", "#1b1458"], accent: "#ffd23f", accent2: "#ff9ff3", ink: "#fffbea" },
    scene: { kind: "starfield", density: 1.6 },
    exhibits: [
      {
        kind: "society",
        title: T("Vivre intelligemment", "Living wisely"),
        text: T(
          "Les émissions baissent depuis vingt ans, le réchauffement se stabilise autour de +1,8 °C, la mortalité infantile n'a jamais été aussi basse. Rien n'est parfait, mais la direction est la bonne.",
          "Emissions have been falling for twenty years, warming is levelling off around +1.8°C, child mortality has never been lower. Nothing is perfect, but the direction is right.",
        ),
      },
      {
        kind: "ai",
        title: T("L'IA, un service public", "AI as a public service"),
        text: T(
          "Comme l'eau et l'électricité : accessible, contrôlée démocratiquement, sobre en énergie. Personne ne demande plus « qui possède l'IA ? » mais « à quoi la consacrer ? ».",
          "Like water and electricity: accessible, democratically controlled, energy-frugal. Nobody asks \"who owns AI?\" any more, but \"what should we dedicate it to?\".",
        ),
      },
      {
        kind: "culture",
        title: T("Le hub lunaire", "The lunar hub"),
        text: T(
          "Quatre astronautes forment la première équipe hors de la Terre à participer à la Nuit de l'Info. Le lever du soleil, pour eux, n'arrivera que dans quatorze jours.",
          "Four astronauts form the first off-Earth team to take part in the Night of Info. For them, sunrise won't come for fourteen days.",
        ),
      },
    ],
    n2i: {
      edition: 40,
      fictional: true,
      theme: T("Imaginez le musée des réussites de 2066", "Imagine the museum of achievements of 2066"),
    },
    artifact: {
      type: "flip",
      title: T("Trois choses que 2046 doit à 2026", "Three things 2046 owes to 2026"),
      cards: [
        {
          front: T("Le code ouvert", "Open code"),
          back: T("Ce qui a été partagé a survécu ; ce qui était fermé a disparu avec ses serveurs.", "What was shared survived; what was closed vanished with its servers."),
        },
        {
          front: T("Les gestes sobres", "Frugal habits"),
          back: T("Réparer, alléger, réutiliser : les petites décisions des développeurs, multipliées par des millions.", "Repair, lighten, reuse: developers' small decisions, multiplied by millions."),
        },
        {
          front: T("Les nuits blanches", "Sleepless nights"),
          back: T("Des étudiants qui ont appris, une nuit par an, que coder ensemble pour une cause change les choses.", "Students who learned, one night a year, that coding together for a cause changes things."),
        },
      ],
    },
  },
];
