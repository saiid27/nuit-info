import { T, type Room } from "../types";

const wiki = (title: string) => ({ label: `Wikipedia — ${title.replace(/_/g, " ")}`, url: `https://en.wikipedia.org/wiki/${title}` });

export const PAST_1: Room[] = [
  {
    year: 2006,
    wing: "past",
    title: T("L'Aube du nuage", "Dawn of the Cloud"),
    tagline: T(
      "Les neurones artificiels se réveillent, l'informatique s'envole dans le nuage.",
      "Artificial neurons wake up, computing takes off into the cloud.",
    ),
    intro: T(
      "Bienvenue dans la salle zéro. En 2006, personne ne parle encore d'« IA » au quotidien, mais tout se met en place : la puissance de calcul devient louable, les réseaux sociaux s'ouvrent à tous, et une poignée de chercheurs relance les réseaux de neurones. À Mulhouse et à Sophia Antipolis, des enseignants rêvent déjà d'une nuit entière à coder.",
      "Welcome to room zero. In 2006 nobody talks about \"AI\" in daily life, yet everything is falling into place: computing power becomes rentable, social networks open to everyone, and a handful of researchers revive neural networks. In Mulhouse and Sophia Antipolis, teachers already dream of a whole night of coding.",
    ),
    palette: { bg: ["#04122b", "#0a2f55"], accent: "#5fd4ff", accent2: "#ffd23f", ink: "#eaf6ff" },
    scene: { kind: "constellation", density: 0.7 },
    exhibits: [
      {
        kind: "ai",
        date: "2006",
        title: T("Le retour des réseaux profonds", "Deep networks return"),
        text: T(
          "Geoffrey Hinton et ses collègues montrent comment entraîner des « deep belief nets » couche par couche. Le terme deep learning va bientôt renaître.",
          "Geoffrey Hinton and colleagues show how to train \"deep belief nets\" layer by layer. The term deep learning is about to be reborn.",
        ),
      },
      {
        kind: "tech",
        date: "mars–août 2006",
        title: T("Le calcul devient un service", "Computing becomes a service"),
        text: T(
          "Amazon Web Services lance S3 puis EC2 : n'importe qui peut louer des serveurs à l'heure. Le cloud qui fera tourner les IA de demain est né.",
          "Amazon Web Services launches S3, then EC2: anyone can rent servers by the hour. The cloud that will run tomorrow's AI is born.",
        ),
      },
      {
        kind: "society",
        date: "2006",
        title: T("140 caractères pour le monde", "140 characters for the world"),
        text: T(
          "Twitter est lancé, Facebook s'ouvre à tous les plus de 13 ans et Google rachète YouTube. Le web devient une place publique.",
          "Twitter launches, Facebook opens to everyone over 13 and Google buys YouTube. The web becomes a public square.",
        ),
      },
      {
        kind: "space",
        date: "24 août 2006",
        title: T("Pluton rétrogradée", "Pluto demoted"),
        text: T(
          "L'Union astronomique internationale redéfinit le mot « planète ». Pluton devient planète naine… alors que la sonde New Horizons, lancée en janvier, file déjà vers elle.",
          "The International Astronomical Union redefines the word \"planet\". Pluto becomes a dwarf planet… while the New Horizons probe, launched in January, is already racing toward it.",
        ),
      },
    ],
    n2i: {
      edition: 0,
      theme: T(
        "La veille : l'idée d'une nuit de défis, entre Mulhouse et Sophia Antipolis",
        "The eve: the idea of a night of challenges, between Mulhouse and Sophia Antipolis",
      ),
    },
    artifact: {
      type: "quiz",
      q: T(
        "En 2006, combien de planètes compte officiellement le Système solaire après le vote de l'UAI ?",
        "In 2006, after the IAU vote, how many official planets does the Solar System have?",
      ),
      options: [T("7", "7"), T("8", "8"), T("9", "9"), T("12", "12")],
      answer: 1,
      explain: T(
        "Huit. Pluton rejoint la catégorie des planètes naines. Une piqûre de rappel : la science change d'avis quand les preuves changent.",
        "Eight. Pluto joins the dwarf planets. A good reminder: science changes its mind when the evidence changes.",
      ),
    },
    sources: [wiki("Deep_belief_network"), wiki("Amazon_Web_Services"), wiki("IAU_definition_of_planet")],
  },
  {
    year: 2007,
    wing: "past",
    title: T("La Révolution de poche", "The Pocket Revolution"),
    tagline: T(
      "Un écran, zéro clavier, et la première Nuit de l'Info.",
      "One screen, no keyboard, and the first Night of Info.",
    ),
    intro: T(
      "Le 9 janvier, un téléphone sans clavier fait rire certains concurrents. Onze mois plus tard, 202 étudiants restent éveillés toute une nuit pour relever sept défis. Ils ne le savent pas encore, mais ils viennent de fonder une tradition qui durera au moins quarante ans.",
      "On 9 January, a phone with no keyboard makes some rivals laugh. Eleven months later, 202 students stay awake all night to take on seven challenges. They don't know it yet, but they have just founded a tradition that will last at least forty years.",
    ),
    palette: { bg: ["#0b0b10", "#2a2d36"], accent: "#c9d6e3", accent2: "#5ac8fa", ink: "#f5f7fa" },
    scene: { kind: "grid" },
    exhibits: [
      {
        kind: "tech",
        date: "9 janvier 2007",
        title: T("L'iPhone", "The iPhone"),
        text: T(
          "Écran multi-touch, internet « dans la poche ». Le smartphone devient l'ordinateur le plus répandu de l'histoire.",
          "Multi-touch screen, the internet \"in your pocket\". The smartphone becomes the most widespread computer in history.",
        ),
      },
      {
        kind: "tech",
        date: "novembre 2007",
        title: T("Android et l'Open Handset Alliance", "Android and the Open Handset Alliance"),
        text: T(
          "Google annonce un système mobile ouvert. Des milliards de téléphones abordables suivront, en Afrique, en Asie, partout.",
          "Google announces an open mobile system. Billions of affordable phones will follow, in Africa, in Asia, everywhere.",
        ),
      },
      {
        kind: "society",
        date: "avril–août 2007",
        title: T("Premiers signaux d'alerte", "First warning signs"),
        text: T(
          "L'Estonie subit l'une des premières cyberattaques visant tout un pays, et la crise des subprimes éclate aux États-Unis.",
          "Estonia suffers one of the first cyberattacks targeting a whole country, and the subprime crisis erupts in the United States.",
        ),
      },
      {
        kind: "planet",
        date: "octobre 2007",
        title: T("Le climat reçoit un Nobel", "Climate gets a Nobel"),
        text: T(
          "Le GIEC publie son 4ᵉ rapport et partage le prix Nobel de la paix avec Al Gore : le réchauffement est « sans équivoque ».",
          "The IPCC publishes its 4th report and shares the Nobel Peace Prize with Al Gore: warming is \"unequivocal\".",
        ),
      },
    ],
    n2i: {
      edition: 1,
      theme: T(
        "Le défi d'une nuit, un projet de folie, votre seul ennui : le lever du soleil",
        "The challenge of one night, a crazy project, your only worry: sunrise",
      ),
      original: "Le défi d'une nuit, un projet de folie, votre seul ennui : le lever du soleil",
      night: "6 déc. 16h37 → 7 déc. 8h00",
      stats: { participants: 202, teams: 23, hubs: 9, challenges: 7 },
      partners: ["W3C", "IBM", "CS (C-S)", "Softeam", "Polytech'Sophia", "ENSISA", "UHA", "Activis"],
    },
    artifact: {
      type: "unlock",
      title: T("Faites glisser pour déverrouiller 2007", "Slide to unlock 2007"),
      hint: T("Glissez le bouton jusqu'au bout", "Slide the button all the way"),
      done: T(
        "Déverrouillé. Ce geste, breveté en 2007, deviendra l'un des plus répétés de l'humanité.",
        "Unlocked. This gesture, patented in 2007, will become one of humanity's most repeated.",
      ),
    },
    sources: [wiki("IPhone_(1st_generation)"), wiki("Android_(operating_system)"), wiki("2007_cyberattacks_on_Estonia")],
  },
  {
    year: 2008,
    wing: "past",
    title: T("Krach & Code", "Crash & Code"),
    tagline: T(
      "La finance s'effondre, les applications et une monnaie mystérieuse apparaissent.",
      "Finance collapses; apps and a mysterious currency appear.",
    ),
    intro: T(
      "Les murs de cette salle tremblent : Lehman Brothers vient de tomber. Mais regardez de plus près : au même moment, une boutique d'applications ouvre avec 500 programmes, le plus grand instrument scientifique du monde s'allume, et un auteur anonyme publie neuf pages qui inventent une monnaie sans banque.",
      "The walls of this room are shaking: Lehman Brothers has just fallen. But look closer: at the same moment, an app store opens with 500 programs, the world's largest scientific instrument switches on, and an anonymous author publishes nine pages inventing money without banks.",
    ),
    palette: { bg: ["#1a0306", "#3b0b10"], accent: "#ff4d5e", accent2: "#f7c948", ink: "#fff1f1" },
    scene: { kind: "rain", glyphs: "01₿$€¥%↓↑" },
    exhibits: [
      {
        kind: "society",
        date: "15 septembre 2008",
        title: T("La crise financière mondiale", "The global financial crisis"),
        text: T(
          "La faillite de Lehman Brothers déclenche la pire crise depuis 1929. Des millions de personnes perdent emploi et logement.",
          "Lehman Brothers' bankruptcy triggers the worst crisis since 1929. Millions lose their jobs and homes.",
        ),
      },
      {
        kind: "tech",
        date: "juillet–septembre 2008",
        title: T("L'économie des applications", "The app economy"),
        text: T(
          "L'App Store ouvre avec environ 500 applications ; le premier téléphone Android sort en septembre. Coder devient un métier de poche.",
          "The App Store opens with about 500 apps; the first Android phone ships in September. Coding becomes a pocket-sized job.",
        ),
      },
      {
        kind: "tech",
        date: "31 octobre 2008",
        title: T("Le livre blanc de Bitcoin", "The Bitcoin white paper"),
        text: T(
          "Satoshi Nakamoto, dont l'identité reste inconnue, décrit une « monnaie électronique pair-à-pair ». La blockchain est née d'une crise de confiance.",
          "Satoshi Nakamoto, whose identity remains unknown, describes \"peer-to-peer electronic cash\". The blockchain is born from a crisis of trust.",
        ),
      },
      {
        kind: "science",
        date: "10 septembre 2008",
        title: T("Le LHC s'allume", "The LHC switches on"),
        text: T(
          "Au CERN, près de Genève, le Grand collisionneur de hadrons fait circuler son premier faisceau dans un anneau de 27 km.",
          "At CERN near Geneva, the Large Hadron Collider circulates its first beam around a 27 km ring.",
        ),
      },
    ],
    n2i: {
      edition: 2,
      theme: T("Nuit « sociable », communicante et innovante !", "A \"sociable\", communicating and innovative Night!"),
      original: "Nuit \"sociable\", communicante et innovante !",
      night: "4 déc. 16h54 → 5 déc. 8h32",
      stats: { participants: 231, teams: 33, hubs: 8, challenges: 9 },
      partners: ["CS Communication & Systèmes", "Rhénatic", "Netfective", "Evaluant"],
    },
    artifact: {
      type: "quiz",
      q: T(
        "Combien d'applications l'App Store proposait-il à son ouverture en juillet 2008 ?",
        "How many apps did the App Store offer when it opened in July 2008?",
      ),
      options: [T("Environ 50", "About 50"), T("Environ 500", "About 500"), T("Environ 5 000", "About 5,000"), T("Environ 50 000", "About 50,000")],
      answer: 1,
      explain: T(
        "Environ 500. Quelques années plus tard, il y en aura des millions, et une génération de développeurs.",
        "About 500. A few years later there will be millions, and a whole generation of developers.",
      ),
    },
    sources: [wiki("Bankruptcy_of_Lehman_Brothers"), wiki("App_Store_(Apple)"), wiki("Bitcoin")],
  },
  {
    year: 2009,
    wing: "past",
    title: T("Vert & Viral", "Green & Viral"),
    tagline: T(
      "Une pandémie, un sommet pour le climat, et une base d'images qui changera l'IA.",
      "A pandemic, a climate summit, and an image database that will change AI.",
    ),
    intro: T(
      "Dans cette salle, des bulles vertes flottent comme des virus… ou comme des feuilles. 2009 est l'année où le monde apprend à suivre une pandémie en direct, où l'on espère beaucoup de Copenhague, et où une chercheuse étiquette patiemment des millions d'images. La Nuit de l'Info, elle, choisit le Green IT.",
      "In this room, green bubbles float like viruses… or like leaves. 2009 is the year the world learns to track a pandemic live, hopes a lot from Copenhagen, and a researcher patiently labels millions of images. The Night of Info, for its part, chooses Green IT.",
    ),
    palette: { bg: ["#021a12", "#0b3b2a"], accent: "#3ddc97", accent2: "#c6f36b", ink: "#effff7" },
    scene: { kind: "bubbles" },
    exhibits: [
      {
        kind: "ai",
        date: "2009",
        title: T("ImageNet", "ImageNet"),
        text: T(
          "Fei-Fei Li et son équipe présentent une base de millions d'images étiquetées. Sans ces données, pas de révolution de la vision par ordinateur.",
          "Fei-Fei Li and her team present a database of millions of labelled images. Without this data, there is no computer-vision revolution.",
        ),
      },
      {
        kind: "health",
        date: "11 juin 2009",
        title: T("La grippe H1N1", "The H1N1 flu"),
        text: T(
          "L'OMS déclare la première pandémie du XXIᵉ siècle. Le monde teste ses plans de vaccination, une répétition pour 2020.",
          "The WHO declares the first pandemic of the 21st century. The world tests its vaccination plans, a rehearsal for 2020.",
        ),
      },
      {
        kind: "planet",
        date: "décembre 2009",
        title: T("Copenhague, l'espoir déçu", "Copenhagen, hope let down"),
        text: T(
          "La COP15 se termine sans traité contraignant. La leçon servira six ans plus tard, à Paris.",
          "COP15 ends without a binding treaty. The lesson will serve six years later, in Paris.",
        ),
      },
      {
        kind: "space",
        date: "mars 2009",
        title: T("Kepler, chasseur de mondes", "Kepler, world hunter"),
        text: T(
          "Le télescope spatial Kepler part chercher des planètes autour d'autres étoiles. Il en confirmera des milliers.",
          "The Kepler space telescope sets off to find planets around other stars. It will confirm thousands.",
        ),
      },
    ],
    n2i: {
      edition: 3,
      theme: T(
        "Développement durable et Green IT : un réseau social pour récupérer et valoriser les déchets informatiques",
        "Sustainability and Green IT: a social network to recover and reuse computer waste",
      ),
      original: "Développement durable, recyclage, réseaux sociaux & GreenIT : réseau social de récupération et valorisation des déchets informatiques",
      night: "3 déc. 16h39 → 4 déc. 8h02",
      stats: { participants: 584, teams: 79 },
      partners: ["Thales", "Capgemini", "IBM", "SAP", "Sun", "Apple", "Sogeti", "Logica", "Ankama", "ActiveEon"],
    },
    artifact: {
      type: "flip",
      title: T("Trois réflexes Green IT nés en 2009, toujours valables", "Three Green IT habits born in 2009, still valid"),
      cards: [
        {
          front: T("Le geste le plus vert ?", "The greenest move?"),
          back: T("Garder son appareil plus longtemps : la fabrication pèse le plus lourd.", "Keep your device longer: manufacturing weighs the most."),
        },
        {
          front: T("Un vieux PC ?", "An old PC?"),
          back: T("Le réparer, le reconditionner, le donner, avant de le recycler.", "Repair it, refurbish it, donate it, before recycling it."),
        },
        {
          front: T("Un site web lourd ?", "A heavy website?"),
          back: T("Moins de données transférées = moins d'énergie et plus d'accessibilité.", "Less data transferred = less energy and more accessibility."),
        },
      ],
    },
    sources: [wiki("ImageNet"), wiki("2009_swine_flu_pandemic"), wiki("Kepler_space_telescope")],
  },
  {
    year: 2010,
    wing: "past",
    title: T("Le Ciel se ferme, les écrans s'ouvrent", "Skies close, screens open"),
    tagline: T(
      "Un volcan cloue l'Europe au sol ; tablettes, photos et cyberarmes prennent leur envol.",
      "A volcano grounds Europe; tablets, photos and cyberweapons take flight.",
    ),
    intro: T(
      "Levez les yeux : le plafond de cette salle est couvert de cendres. En avril, un volcan islandais au nom imprononçable vide le ciel européen. Les gens restent bloqués, et racontent tout sur leurs nouveaux écrans. La Nuit de l'Info franchit les 1 000 participants et s'attaque… au covoiturage.",
      "Look up: this room's ceiling is covered in ash. In April, an Icelandic volcano with an unpronounceable name empties Europe's skies. People are stranded, and tell everything on their new screens. The Night of Info passes 1,000 participants and tackles… carpooling.",
    ),
    palette: { bg: ["#16120f", "#3a2b22"], accent: "#ff8c42", accent2: "#9ad1ff", ink: "#fff4ea" },
    scene: { kind: "pixels" },
    exhibits: [
      {
        kind: "society",
        date: "avril 2010",
        title: T("Eyjafjallajökull", "Eyjafjallajökull"),
        text: T(
          "Le nuage de cendres annule environ 100 000 vols en quelques jours : la plus grande fermeture de l'espace aérien depuis la Seconde Guerre mondiale.",
          "The ash cloud cancels around 100,000 flights in a few days: the biggest airspace shutdown since World War II.",
        ),
      },
      {
        kind: "tech",
        date: "2010",
        title: T("iPad et Instagram", "iPad and Instagram"),
        text: T(
          "La tablette s'invite au salon, et une appli de photos carrées attire un million d'utilisateurs en deux mois.",
          "The tablet enters the living room, and a square-photo app draws a million users in two months.",
        ),
      },
      {
        kind: "tech",
        date: "juin 2010",
        title: T("Stuxnet", "Stuxnet"),
        text: T(
          "Découverte du premier logiciel malveillant conçu pour saboter des machines industrielles. Le code peut désormais casser du métal.",
          "Discovery of the first malware designed to sabotage industrial machines. Code can now break metal.",
        ),
      },
      {
        kind: "ai",
        date: "2010",
        title: T("DeepMind est fondée", "DeepMind is founded"),
        text: T(
          "À Londres, une petite start-up se donne pour mission de « résoudre l'intelligence ». On la retrouvera en 2016… et en 2024.",
          "In London, a small start-up sets out to \"solve intelligence\". We'll meet it again in 2016… and in 2024.",
        ),
      },
    ],
    n2i: {
      edition: 4,
      theme: T(
        "Développement durable : organiser le covoiturage au sein d'une communauté universitaire",
        "Sustainability: organising carpooling within a university community",
      ),
      original: "Développement durable : l'organisation du co-voiturage au sein d'une communauté universitaire",
      night: "2 déc. 16h40 → 3 déc. 8h00",
      stats: { participants: 1012, teams: 115, hubs: 18, challenges: 29 },
      partners: ["Microsoft", "Mozilla", "INRIA", "IBM", "Oracle", "SAP", "Thales", "Capgemini", "Zenika", "Sensio Labs"],
    },
    artifact: {
      type: "quiz",
      q: T(
        "Pourquoi environ 100 000 vols ont-ils été annulés en Europe en avril 2010 ?",
        "Why were about 100,000 flights cancelled in Europe in April 2010?",
      ),
      options: [
        T("Une panne informatique géante", "A giant computer outage"),
        T("Une grève générale", "A general strike"),
        T("Un nuage de cendres volcaniques", "A volcanic ash cloud"),
        T("Une tempête solaire", "A solar storm"),
      ],
      answer: 2,
      explain: T(
        "Les cendres de l'Eyjafjallajökull peuvent faire fondre le verre dans les moteurs. Retenez l'idée de tempête solaire : elle reviendra dans l'aile du futur…",
        "Eyjafjallajökull's ash can melt into glass inside engines. Remember the solar storm idea: it will come back in the future wing…",
      ),
    },
    sources: [wiki("Air_travel_disruption_after_the_2010_Eyjafjallajökull_eruption"), wiki("Stuxnet"), wiki("Google_DeepMind")],
  },
  {
    year: 2011,
    wing: "past",
    title: T("Le Printemps des voix", "Spring of Voices"),
    tagline: T(
      "Des places publiques s'éveillent, une machine gagne un jeu télévisé, un assistant parle dans nos poches.",
      "Public squares awaken, a machine wins a TV quiz, an assistant speaks from our pockets.",
    ),
    intro: T(
      "Cette salle sent le jasmin. De Tunis au Caire, des millions de voix se lèvent et les réseaux sociaux deviennent des porte-voix. La même année, une machine bat des champions de quiz et un assistant vocal apprend à répondre. Puis la terre tremble au Japon, et l'énergie du monde est remise en question.",
      "This room smells of jasmine. From Tunis to Cairo, millions of voices rise and social networks become megaphones. The same year, a machine beats quiz champions and a voice assistant learns to answer. Then the earth shakes in Japan, and the world's energy is questioned.",
    ),
    palette: { bg: ["#1c0b24", "#4a1d3f"], accent: "#ffb3d9", accent2: "#ffe08a", ink: "#fff3fb" },
    scene: { kind: "constellation", density: 1 },
    exhibits: [
      {
        kind: "society",
        date: "décembre 2010 – 2011",
        title: T("Les printemps arabes", "The Arab Spring"),
        text: T(
          "Commencées en Tunisie, les révoltes gagnent l'Égypte et la région. Facebook et Twitter servent à s'organiser et à témoigner, pour le meilleur et pour le plus difficile.",
          "Starting in Tunisia, the uprisings spread to Egypt and across the region. Facebook and Twitter are used to organise and bear witness, for better and for harder.",
        ),
      },
      {
        kind: "ai",
        date: "février 2011",
        title: T("Watson gagne à Jeopardy!", "Watson wins Jeopardy!"),
        text: T(
          "Le système d'IBM bat deux champions humains en comprenant des questions pleines de jeux de mots.",
          "IBM's system beats two human champions by understanding questions full of wordplay.",
        ),
      },
      {
        kind: "ai",
        date: "octobre 2011",
        title: T("Siri", "Siri"),
        text: T(
          "Le premier assistant vocal grand public arrive sur l'iPhone 4S. Parler à une machine devient normal.",
          "The first mainstream voice assistant arrives on the iPhone 4S. Talking to a machine becomes normal.",
        ),
      },
      {
        kind: "planet",
        date: "11 mars 2011",
        title: T("Tōhoku et Fukushima", "Tōhoku and Fukushima"),
        text: T(
          "Un séisme et un tsunami dévastent le Japon et provoquent l'accident nucléaire de Fukushima. Plusieurs pays revoient leur politique énergétique. En octobre, nous sommes 7 milliards.",
          "An earthquake and tsunami devastate Japan and cause the Fukushima nuclear accident. Several countries rethink their energy policy. In October, we are 7 billion.",
        ),
      },
    ],
    n2i: {
      edition: 5,
      theme: T("Réseau social, quand tu t'offres à nous !", "Social network, when you offer yourself to us!"),
      original: "Réseau social, quand tu t'offres à nous !",
      night: "1ᵉʳ déc. 16h41 → 2 déc. 7h59",
      stats: { participants: 1361, teams: 144, hubs: 22, challenges: 30 },
      partners: ["Google", "Microsoft", "W3C", "INRIA", "Oracle", "Sopra Group", "Capgemini", "Thales", "SAP"],
      winner: "Noctan'bulls",
    },
    artifact: {
      type: "quiz",
      q: T(
        "Quelle était la grande difficulté de Watson à Jeopardy! ?",
        "What was Watson's big challenge at Jeopardy!?",
      ),
      options: [
        T("Calculer très vite", "Calculating very fast"),
        T("Comprendre le langage naturel et ses pièges", "Understanding natural language and its traps"),
        T("Appuyer sur le buzzer", "Pressing the buzzer"),
        T("Reconnaître des images", "Recognising images"),
      ],
      answer: 1,
      explain: T(
        "Le langage humain : ambigu, ironique, plein de sous-entendus. Le défi qui occupera l'IA pendant les dix années suivantes.",
        "Human language: ambiguous, ironic, full of hints. The challenge that will keep AI busy for the next ten years.",
      ),
    },
    sources: [wiki("Arab_Spring"), wiki("IBM_Watson"), wiki("Fukushima_nuclear_accident")],
  },
  {
    year: 2012,
    wing: "past",
    title: T("L'Éveil des neurones", "Neurons Awaken"),
    tagline: T(
      "Une machine apprend à voir, une particule se montre, des ciseaux réécrivent l'ADN.",
      "A machine learns to see, a particle appears, scissors rewrite DNA.",
    ),
    intro: T(
      "Entrez doucement : vous êtes à l'intérieur d'un cerveau artificiel. En 2012, un réseau de neurones nommé AlexNet écrase la compétition ImageNet, et le monde de l'IA bascule. La même année, le CERN trouve le boson de Higgs, Curiosity se pose sur Mars, et une chercheuse française co-invente l'outil CRISPR.",
      "Step in gently: you are inside an artificial brain. In 2012, a neural network named AlexNet crushes the ImageNet competition, and the AI world tips over. The same year, CERN finds the Higgs boson, Curiosity lands on Mars, and a French researcher co-invents the CRISPR tool.",
    ),
    palette: { bg: ["#0d0526", "#2b0f5c"], accent: "#b388ff", accent2: "#5ef1d1", ink: "#f4eeff" },
    scene: { kind: "constellation", density: 1.3 },
    exhibits: [
      {
        kind: "ai",
        date: "septembre 2012",
        title: T("AlexNet", "AlexNet"),
        text: T(
          "Krizhevsky, Sutskever et Hinton entraînent un réseau profond sur des cartes graphiques. Taux d'erreur : 15,3 % contre 26,2 % pour le suivant. L'ère du deep learning commence.",
          "Krizhevsky, Sutskever and Hinton train a deep network on graphics cards. Error rate: 15.3% versus 26.2% for the runner-up. The deep-learning era begins.",
        ),
      },
      {
        kind: "science",
        date: "4 juillet 2012",
        title: T("Le boson de Higgs", "The Higgs boson"),
        text: T(
          "Le CERN annonce la découverte de la particule prédite en 1964, qui explique la masse des autres. Quarante-huit ans d'attente.",
          "CERN announces the discovery of the particle predicted in 1964, which explains the mass of others. Forty-eight years of waiting.",
        ),
      },
      {
        kind: "health",
        date: "juin 2012",
        title: T("CRISPR-Cas9", "CRISPR-Cas9"),
        text: T(
          "Emmanuelle Charpentier et Jennifer Doudna montrent qu'un mécanisme bactérien peut couper l'ADN où l'on veut. Nobel de chimie 2020.",
          "Emmanuelle Charpentier and Jennifer Doudna show that a bacterial mechanism can cut DNA wherever we want. Nobel Prize in Chemistry 2020.",
        ),
      },
      {
        kind: "space",
        date: "6 août 2012",
        title: T("Curiosity sur Mars", "Curiosity on Mars"),
        text: T(
          "Une grue volante dépose un rover d'une tonne sur Mars : « sept minutes de terreur » réussies. La même année, le Raspberry Pi à 35 $ met un ordinateur entre toutes les mains.",
          "A flying crane lowers a one-tonne rover onto Mars: \"seven minutes of terror\", nailed. The same year, the $35 Raspberry Pi puts a computer in every hand.",
        ),
      },
    ],
    n2i: {
      edition: 6,
      theme: T(
        "Promotion et valorisation du patrimoine culturel français",
        "Promoting and showcasing French cultural heritage",
      ),
      original: "Promotion et valorisation du patrimoine culturel français",
      night: "6 déc. 16h33 → 7 déc. 8h11",
      stats: { participants: 2113, teams: 203, hubs: 30, challenges: 36 },
      partners: ["IBM", "Atos", "INRIA", "Capgemini", "Thales", "Femmes du numérique", "Asobo", "Zenika", "Logica"],
      winner: "Insomniie (Strasbourg)",
    },
    artifact: {
      type: "neurons",
      title: T("Allumez le réseau de neurones", "Light up the neural network"),
      hint: T(
        "Touchez les neurones d'entrée pour envoyer un signal à travers les couches.",
        "Touch the input neurons to send a signal through the layers.",
      ),
      done: T(
        "Le signal a traversé toutes les couches : « chat » reconnu ! C'est ainsi qu'AlexNet transforme des pixels en idées.",
        "The signal crossed every layer: \"cat\" recognised! That's how AlexNet turns pixels into ideas.",
      ),
    },
    sources: [wiki("AlexNet"), wiki("Higgs_boson"), wiki("CRISPR_gene_editing")],
  },
  {
    year: 2013,
    wing: "past",
    title: T("Les Yeux partout", "Eyes Everywhere"),
    tagline: T(
      "La surveillance de masse est révélée ; les mots deviennent des vecteurs.",
      "Mass surveillance is revealed; words become vectors.",
    ),
    intro: T(
      "Sentez-vous ces regards ? Des milliers de pixels vous observent. En juin 2013, Edward Snowden révèle l'ampleur de la surveillance numérique, et le monde comprend que ses données parlent. Ironie du sort : cette année-là, la CNIL lance elle-même un défi à la Nuit de l'Info.",
      "Can you feel those eyes? Thousands of pixels are watching you. In June 2013, Edward Snowden reveals the scale of digital surveillance, and the world realises its data talks. Twist of fate: that same year, the CNIL itself sets a challenge at the Night of Info.",
    ),
    palette: { bg: ["#020d07", "#08261a"], accent: "#39ff88", accent2: "#ffffff", ink: "#e9fff2" },
    scene: { kind: "rain", glyphs: "01{}<>/=;#@" },
    exhibits: [
      {
        kind: "society",
        date: "juin 2013",
        title: T("Les révélations Snowden", "The Snowden revelations"),
        text: T(
          "Des documents montrent la collecte massive de communications. Résultat durable : le chiffrement se généralise et la vie privée devient un sujet politique.",
          "Documents show mass collection of communications. Lasting result: encryption spreads and privacy becomes a political topic.",
        ),
      },
      {
        kind: "ai",
        date: "2013",
        title: T("word2vec", "word2vec"),
        text: T(
          "Chez Google, Tomas Mikolov transforme les mots en vecteurs : « roi − homme + femme ≈ reine ». Les machines commencent à manipuler le sens.",
          "At Google, Tomas Mikolov turns words into vectors: \"king − man + woman ≈ queen\". Machines start to handle meaning.",
        ),
      },
      {
        kind: "tech",
        date: "mars 2013",
        title: T("Docker", "Docker"),
        text: T(
          "Les conteneurs emballent un logiciel et tout ce dont il a besoin. Déployer devient (presque) aussi simple que d'envoyer un colis.",
          "Containers pack software with everything it needs. Deploying becomes (almost) as easy as sending a parcel.",
        ),
      },
      {
        kind: "space",
        date: "2013",
        title: T("Un météore et un lapin de jade", "A meteor and a jade rabbit"),
        text: T(
          "En février, un météore explose au-dessus de Tcheliabinsk. En décembre, la Chine pose le rover Yutu (« lapin de jade ») sur la Lune : premier atterrissage lunaire en douceur depuis 1976.",
          "In February, a meteor explodes over Chelyabinsk. In December, China lands the Yutu (\"jade rabbit\") rover on the Moon: the first soft lunar landing since 1976.",
        ),
      },
    ],
    n2i: {
      edition: 7,
      theme: T(
        "Y-Commerce : le commerce pour vous et par vous",
        "Y-Commerce: commerce for you and by you",
      ),
      original: "Y-Commerce, Le commerce pour vous et par vous (Your Commerce)",
      night: "5 déc. 16h36 → 6 déc. 8h04",
      stats: { participants: 2853, teams: 294, hubs: 32, schools: 79, challenges: 54 },
      partners: ["CNIL", "IBM", "CGI", "Atos", "INRIA", "Thales", "Cdiscount", "Femmes du numérique", "Zenika"],
      winner: "Centrale Rockers",
    },
    artifact: {
      type: "compare",
      title: T("Le web chiffré, avant / après", "The encrypted web, before / after"),
      beforeLabel: T("2013", "2013"),
      afterLabel: T("2026", "2026"),
      before: T(
        "Moins de la moitié des pages web sont chargées en HTTPS. Vos messages voyagent souvent « en clair ».",
        "Less than half of web pages load over HTTPS. Your messages often travel \"in the clear\".",
      ),
      after: T(
        "Plus de 90 % des pages ouvertes dans les grands navigateurs sont chiffrées, grâce notamment à des certificats gratuits (Let's Encrypt, 2015).",
        "Over 90% of pages opened in major browsers are encrypted, thanks in part to free certificates (Let's Encrypt, 2015).",
      ),
    },
    sources: [wiki("Global_surveillance_disclosures_(2013–present)"), wiki("Word2vec"), wiki("HTTPS")],
  },
  {
    year: 2014,
    wing: "past",
    title: T("La Nuit au service de l'Humanité", "The Night in Service of Humanity"),
    tagline: T(
      "Une sonde se pose sur une comète, une épidémie mobilise le monde, les machines apprennent à imaginer.",
      "A probe lands on a comet, an epidemic mobilises the world, machines learn to imagine.",
    ),
    intro: T(
      "Cette année-là, la Nuit de l'Info prend un virage : ses sujets seront désormais humanistes. Ce n'est pas un hasard. En Afrique de l'Ouest, Ebola frappe ; dans l'espace, une sonde européenne atteint une comète après dix ans de voyage ; et à Montréal, une idée née dans un bar permet aux machines de créer des images.",
      "That year, the Night of Info turns a corner: from now on its subjects will be humanist. It's no accident. In West Africa, Ebola strikes; in space, a European probe reaches a comet after a ten-year journey; and in Montreal, an idea born in a bar lets machines create images.",
    ),
    palette: { bg: ["#050814", "#141b3d"], accent: "#9fb4ff", accent2: "#ffcf70", ink: "#eef1ff" },
    scene: { kind: "starfield" },
    exhibits: [
      {
        kind: "space",
        date: "12 novembre 2014",
        title: T("Philae se pose sur une comète", "Philae lands on a comet"),
        text: T(
          "La mission Rosetta de l'ESA dépose Philae sur la comète 67P/Tchourioumov-Guérassimenko, à plus de 500 millions de km : une première historique.",
          "ESA's Rosetta mission lands Philae on comet 67P/Churyumov–Gerasimenko, over 500 million km away: a historic first.",
        ),
      },
      {
        kind: "health",
        date: "2014–2016",
        title: T("Ebola en Afrique de l'Ouest", "Ebola in West Africa"),
        text: T(
          "Plus de 28 000 cas et 11 000 morts. Soignants, cartographes bénévoles et chercheurs se mobilisent ; un vaccin efficace sera prouvé en 2015.",
          "Over 28,000 cases and 11,000 deaths. Health workers, volunteer mappers and researchers mobilise; an effective vaccine will be proven in 2015.",
        ),
      },
      {
        kind: "ai",
        date: "juin 2014",
        title: T("Les GAN", "GANs"),
        text: T(
          "Ian Goodfellow imagine deux réseaux qui s'affrontent : l'un crée, l'autre critique. Les machines commencent à inventer des visages qui n'existent pas.",
          "Ian Goodfellow imagines two networks competing: one creates, the other critiques. Machines start inventing faces that don't exist.",
        ),
      },
      {
        kind: "society",
        date: "octobre 2014",
        title: T("Malala, plus jeune prix Nobel", "Malala, youngest Nobel laureate"),
        text: T(
          "À 17 ans, Malala Yousafzai reçoit le prix Nobel de la paix pour le droit des filles à l'éducation.",
          "At 17, Malala Yousafzai receives the Nobel Peace Prize for girls' right to education.",
        ),
      },
    ],
    n2i: {
      edition: 8,
      theme: T("La Nuit au service de l'Humanité", "The Night in service of Humanity"),
      original: "La Nuit au service de l'Humanité",
      night: "4 déc. 16h36 → 5 déc. 8h04",
      stats: { participants: 2913, teams: 337, hubs: 43, schools: 90, challenges: 44, partners: 41 },
    },
    artifact: {
      type: "quiz",
      q: T(
        "Combien de temps la sonde Rosetta a-t-elle voyagé avant d'atteindre sa comète ?",
        "How long did the Rosetta probe travel before reaching its comet?",
      ),
      options: [T("10 mois", "10 months"), T("3 ans", "3 years"), T("Environ 10 ans", "About 10 years"), T("25 ans", "25 years")],
      answer: 2,
      explain: T(
        "Lancée en 2004, Rosetta arrive en 2014. Une décennie de patience : certaines réussites exigent de penser plus loin qu'une nuit.",
        "Launched in 2004, Rosetta arrives in 2014. A decade of patience: some achievements require thinking further than one night.",
      ),
    },
    sources: [wiki("Philae_(spacecraft)"), wiki("Western_African_Ebola_virus_epidemic"), wiki("Generative_adversarial_network")],
  },
  {
    year: 2015,
    wing: "past",
    title: T("L'Accord", "The Agreement"),
    tagline: T(
      "Le monde signe à Paris pour le climat ; l'IA dépasse l'œil humain sur ImageNet.",
      "The world signs in Paris for the climate; AI beats the human eye on ImageNet.",
    ),
    intro: T(
      "Le 12 décembre 2015, un marteau vert frappe une table au Bourget : 196 délégations adoptent l'Accord de Paris. Trois mois plus tôt, l'ONU fixait 17 objectifs pour 2030. Et dans les laboratoires, les réseaux de neurones atteignent le niveau humain en reconnaissance d'images. Une année d'engagements.",
      "On 12 December 2015, a green gavel strikes a table at Le Bourget: 196 delegations adopt the Paris Agreement. Three months earlier, the UN set 17 goals for 2030. And in the labs, neural networks reach human level at image recognition. A year of commitments.",
    ),
    palette: { bg: ["#04161f", "#0c3a4a"], accent: "#4fe3c1", accent2: "#a3ff8f", ink: "#ecfffb" },
    scene: { kind: "aurora" },
    exhibits: [
      {
        kind: "planet",
        date: "12 décembre 2015",
        title: T("L'Accord de Paris", "The Paris Agreement"),
        text: T(
          "Objectif : contenir le réchauffement « nettement en dessous de 2 °C » et poursuivre les efforts vers 1,5 °C. Pour la première fois, presque tous les pays s'engagent.",
          "Goal: keep warming \"well below 2°C\" and pursue efforts toward 1.5°C. For the first time, almost every country commits.",
        ),
      },
      {
        kind: "society",
        date: "septembre 2015",
        title: T("Les 17 Objectifs de développement durable", "The 17 Sustainable Development Goals"),
        text: T(
          "Pauvreté, faim, éducation, égalité, eau, océans… L'ONU se donne rendez-vous en 2030. L'Europe, elle, fait face à une grande crise de l'accueil des réfugiés.",
          "Poverty, hunger, education, equality, water, oceans… The UN sets a date for 2030. Europe, meanwhile, faces a major refugee-reception crisis.",
        ),
      },
      {
        kind: "ai",
        date: "2015",
        title: T("ResNet, TensorFlow, OpenAI", "ResNet, TensorFlow, OpenAI"),
        text: T(
          "Les réseaux résiduels (152 couches !) dépassent la performance humaine estimée sur ImageNet. Google ouvre TensorFlow, et OpenAI est fondée en décembre.",
          "Residual networks (152 layers!) beat estimated human performance on ImageNet. Google open-sources TensorFlow, and OpenAI is founded in December.",
        ),
      },
      {
        kind: "space",
        date: "14 juillet 2015",
        title: T("New Horizons rencontre Pluton", "New Horizons meets Pluto"),
        text: T(
          "Neuf ans après son départ (salle 2006 !), la sonde révèle un cœur de glace sur la planète naine. La rétrogradation n'a pas empêché l'émerveillement.",
          "Nine years after leaving (room 2006!), the probe reveals a heart of ice on the dwarf planet. The demotion didn't stop the wonder.",
        ),
      },
    ],
    n2i: {
      edition: 9,
      theme: T("Urgences et réseaux sociaux", "Emergencies and social networks"),
      original: "Urgences et Réseaux Sociaux",
      night: "3 déc. 16h40 → 4 déc. 8h01",
      stats: { participants: 2847, teams: 366, hubs: 45, schools: 100, challenges: 32, partners: 32 },
      partners: ["INRIA", "Microsoft France", "IBM France Lab", "CGI", "Atos", "Thales", "AFIA", "Zenika", "SFEIR"],
      winner: "Man Help (Toulouse)",
    },
    artifact: {
      type: "quiz",
      q: T(
        "Quelle limite l'Accord de Paris vise-t-il « en poursuivant les efforts » ?",
        "Which limit does the Paris Agreement aim for by \"pursuing efforts\"?",
      ),
      options: [T("+1,5 °C", "+1.5°C"), T("+3 °C", "+3°C"), T("+0,5 °C", "+0.5°C"), T("+4 °C", "+4°C")],
      answer: 0,
      explain: T(
        "+1,5 °C. Vous verrez dans la salle 2024 que ce seuil sera franchi sur une année… et dans l'aile du futur, ce qu'on en fera.",
        "+1.5°C. You'll see in room 2024 that this threshold is crossed over one year… and in the future wing, what we do about it.",
      ),
    },
    sources: [wiki("Paris_Agreement"), wiki("Sustainable_Development_Goals"), wiki("Residual_neural_network")],
  },
  {
    year: 2016,
    wing: "past",
    title: T("Le Coup 37", "Move 37"),
    tagline: T(
      "Une machine joue un coup qu'aucun humain n'aurait joué ; on entend l'univers vibrer.",
      "A machine plays a move no human would have played; we hear the universe ripple.",
    ),
    intro: T(
      "Le sol de cette salle est un goban géant. En mars 2016 à Séoul, AlphaGo bat Lee Sedol 4 à 1, et son 37ᵉ coup de la deuxième partie stupéfie les experts : il est créatif. Un mois plus tôt, on annonçait avoir « entendu » des ondes gravitationnelles, cent ans après Einstein. La Nuit de l'Info, elle, code pour les réfugiés, avec Médecins Sans Frontières.",
      "The floor of this room is a giant go board. In March 2016 in Seoul, AlphaGo beats Lee Sedol 4–1, and its 37th move in game two stuns the experts: it's creative. A month earlier, scientists announced they had \"heard\" gravitational waves, a hundred years after Einstein. The Night of Info codes for refugees, with Doctors Without Borders.",
    ),
    palette: { bg: ["#0e0c08", "#2c2414"], accent: "#f4d58d", accent2: "#ffffff", ink: "#fff9ea" },
    scene: { kind: "waves" },
    exhibits: [
      {
        kind: "ai",
        date: "mars 2016",
        title: T("AlphaGo contre Lee Sedol", "AlphaGo vs Lee Sedol"),
        text: T(
          "Le go compte plus de positions possibles que d'atomes dans l'univers observable. DeepMind combine réseaux de neurones et apprentissage par renforcement pour le maîtriser.",
          "Go has more possible positions than atoms in the observable universe. DeepMind combines neural networks and reinforcement learning to master it.",
        ),
      },
      {
        kind: "science",
        date: "11 février 2016",
        title: T("Les ondes gravitationnelles", "Gravitational waves"),
        text: T(
          "LIGO annonce la détection de la fusion de deux trous noirs, survenue il y a 1,3 milliard d'années. Une nouvelle façon d'écouter le cosmos.",
          "LIGO announces it detected the merger of two black holes that happened 1.3 billion years ago. A new way to listen to the cosmos.",
        ),
      },
      {
        kind: "society",
        date: "avril 2016",
        title: T("Le RGPD est adopté", "GDPR is adopted"),
        text: T(
          "L'Europe vote son règlement sur la protection des données, applicable en 2018. Une réponse directe à la salle 2013.",
          "Europe passes its data-protection regulation, effective 2018. A direct answer to room 2013.",
        ),
      },
      {
        kind: "society",
        date: "2016",
        title: T("Un monde en mouvement", "A world on the move"),
        text: T(
          "Des millions de personnes fuient les guerres, notamment en Syrie. Des développeurs créent des applis de traduction, de cartes et d'accès aux droits pour les accueillir.",
          "Millions flee wars, notably in Syria. Developers build translation, mapping and rights-access apps to welcome them.",
        ),
      },
    ],
    n2i: {
      edition: 10,
      theme: T("Venir en aide aux réfugiés", "Helping refugees"),
      original: "Venir en aide aux réfugiés",
      night: "1ᵉʳ déc. 16h40 → 2 déc. 8h00",
      stats: { participants: 3064, teams: 392, hubs: 44, schools: 100, challenges: 39, partners: 32 },
      partners: ["MSF", "Airbus Defence & Space", "INRIA", "Microsoft France", "IBM France Lab", "CGI", "Atos", "Outscale", "AFIA", "ALTEN"],
      winner: "Erreur 404",
    },
    artifact: {
      type: "go",
      title: T("Rejouez le coup 37", "Replay move 37"),
      hint: T(
        "Où AlphaGo a-t-il posé sa pierre ? Touchez l'intersection qui vous paraît la plus audacieuse.",
        "Where did AlphaGo play? Touch the intersection that looks the boldest to you.",
      ),
      done: T(
        "Un coup sur la 5ᵉ ligne : AlphaGo lui-même estimait à 1 sur 10 000 la probabilité qu'un humain le joue. Lee Sedol quitta la salle pour réfléchir quinze minutes.",
        "A move on the 5th line: AlphaGo itself estimated a 1-in-10,000 chance that a human would play it. Lee Sedol left the room to think for fifteen minutes.",
      ),
    },
    sources: [wiki("AlphaGo_versus_Lee_Sedol"), wiki("First_observation_of_gravitational_waves"), wiki("General_Data_Protection_Regulation")],
  },
];
