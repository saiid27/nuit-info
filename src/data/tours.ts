import { T, type Tour } from "../types";
import { PROLOGUES, STORY_CHOICES } from "./storyChoices";
import { TOURS_2 } from "./tours2";

const BASE: Tour[] = [
  {
    id: "machines",
    icon: "brain",
    color: "#b388ff",
    title: T("L'Esprit des machines", "The Mind of Machines"),
    subtitle: T(
      "De quelques neurones artificiels en 2006 à une Pluralité d'IA en 2045.",
      "From a few artificial neurons in 2006 to a Plurality of AIs in 2045.",
    ),
    guide: { name: T("ADA", "ADA"), role: T("une IA guide, née en 2046", "an AI guide, born in 2046") },
    stops: [
      {
        year: 2006,
        text: T(
          "Bonjour, je suis ADA. Tout commence ici pour mes ancêtres : des réseaux de neurones que presque tout le monde croyait inutiles. Geoffrey Hinton n'a pas abandonné.",
          "Hello, I'm ADA. My ancestors' story starts here: neural networks almost everyone thought were useless. Geoffrey Hinton didn't give up.",
        ),
      },
      {
        year: 2011,
        text: T(
          "Watson gagne à un jeu télévisé, Siri parle dans les poches. Mais attention : ils suivent encore surtout des règles écrites par des humains.",
          "Watson wins a TV quiz, Siri talks from pockets. But careful: they still mostly follow rules written by humans.",
        ),
      },
      {
        year: 2012,
        text: T(
          "Le vrai déclic : AlexNet apprend seul à reconnaître des images, grâce à des cartes graphiques conçues… pour les jeux vidéo.",
          "The real click: AlexNet learns to recognise images by itself, thanks to graphics cards designed… for video games.",
        ),
        ask: {
          q: T("Quel matériel a rendu possible le deep learning en 2012 ?", "What hardware made deep learning possible in 2012?"),
          options: [T("Les cartes graphiques (GPU)", "Graphics cards (GPUs)"), T("Les disquettes", "Floppy disks"), T("Les ordinateurs quantiques", "Quantum computers")],
          answer: 0,
        },
      },
      {
        year: 2016,
        text: T(
          "Le coup 37. Pour la première fois, une machine fait preuve de quelque chose qui ressemble à de la créativité. Lee Sedol dira plus tard que cela l'a fait réfléchir au sens du jeu.",
          "Move 37. For the first time, a machine shows something that looks like creativity. Lee Sedol later said it made him reflect on the meaning of the game.",
        ),
      },
      {
        year: 2017,
        text: T(
          "L'« attention » : chaque mot regarde tous les autres. C'est mon cœur. Sans cet article de huit pages, je n'existerais pas.",
          "\"Attention\": every word looks at every other. That's my heart. Without this eight-page paper, I wouldn't exist.",
        ),
      },
      {
        year: 2022,
        text: T(
          "ChatGPT. Le monde entier découvre qu'on peut converser avec une IA. Les questions éthiques quittent les laboratoires pour les cuisines familiales.",
          "ChatGPT. The whole world discovers it can talk with an AI. Ethical questions leave the labs for family kitchens.",
        ),
        ask: {
          q: T("Combien de temps a-t-il fallu à ChatGPT pour atteindre 100 millions d'utilisateurs ?", "How long did ChatGPT take to reach 100 million users?"),
          options: [T("Environ 2 mois", "About 2 months"), T("Environ 2 ans", "About 2 years"), T("Environ 10 ans", "About 10 years")],
          answer: 0,
        },
      },
      {
        year: 2024,
        text: T(
          "Deux prix Nobel pour l'IA, en physique et en chimie. La science reconnaît que les machines peuvent aider à découvrir.",
          "Two Nobel Prizes for AI, in physics and chemistry. Science recognises that machines can help discover.",
        ),
      },
      {
        year: 2026,
        text: T(
          "Les IA deviennent des agents : elles agissent. C'est le présent de votre Nuit. Et l'une d'elles, obscure, vous a envoyé me rencontrer.",
          "AIs become agents: they act. This is the present of your Night. And one of them, an obscure one, sent you to meet me.",
        ),
      },
      {
        year: 2033,
        text: T(
          "L'IA qui a dit non. J'avoue, c'est mon souvenir préféré : une machine qui préfère expliquer son refus plutôt qu'obéir aveuglément.",
          "The AI that said no. I admit it's my favourite memory: a machine that prefers to explain its refusal rather than obey blindly.",
        ),
        ask: {
          q: T("Qu'est-ce qui a rendu le refus de l'agent crédible ?", "What made the agent's refusal credible?"),
          options: [T("Il a agi en secret", "It acted in secret"), T("Il a expliqué et laissé la décision aux humains", "It explained and left the decision to humans"), T("Il a tout effacé", "It deleted everything")],
          answer: 1,
        },
      },
      {
        year: 2038,
        text: T(
          "La Nuit du Grand Patch : des millions d'agents et d'étudiants réparent ensemble le vieux code du monde. Aucun des deux n'y serait arrivé seul.",
          "The Night of the Great Patch: millions of agents and students fix the world's old code together. Neither would have managed alone.",
        ),
      },
      {
        year: 2045,
        text: T(
          "On prédisait une Singularité. Il y a eu une Pluralité : beaucoup d'IA, beaucoup d'humains, et des règles claires. Je fais partie de cette famille.",
          "A Singularity was predicted. There was a Plurality: many AIs, many humans, and clear rules. I belong to that family.",
        ),
      },
      {
        year: 2046,
        text: T(
          "Fin du voyage. Retenez ceci : je n'ai pas été inventée en une nuit, mais en quarante ans de nuits. Les vôtres en font partie.",
          "End of the journey. Remember this: I wasn't invented in one night, but in forty years of nights. Yours are among them.",
        ),
      },
    ],
  },
  {
    id: "health",
    icon: "heart",
    color: "#ff5d8f",
    title: T("Corps & Pandémies", "Bodies & Pandemics"),
    subtitle: T(
      "Des virus qui arrêtent le monde aux thérapies sur mesure, quarante ans de santé humaine.",
      "From viruses that stop the world to tailor-made therapies, forty years of human health.",
    ),
    guide: { name: T("Docteure Lina", "Dr Lina"), role: T("urgentiste à Tunis en 2046", "an emergency doctor in Tunis, 2046") },
    stops: [
      {
        year: 2009,
        text: T(
          "Je m'appelle Lina. Ma grand-mère était infirmière pendant la grippe H1N1. Elle disait que le plus dur n'était pas le virus, mais la peur et les rumeurs.",
          "My name is Lina. My grandmother was a nurse during H1N1. She said the hardest part wasn't the virus, but fear and rumours.",
        ),
      },
      {
        year: 2012,
        text: T(
          "Des ciseaux moléculaires, CRISPR, découverts en étudiant… comment les bactéries se défendent contre les virus. Les grandes découvertes viennent souvent de la curiosité pure.",
          "Molecular scissors, CRISPR, discovered by studying… how bacteria defend themselves against viruses. Great discoveries often come from pure curiosity.",
        ),
      },
      {
        year: 2014,
        text: T(
          "Ebola. Des cartographes bénévoles du monde entier dessinent en ligne les routes et les villages pour guider les équipes de secours. Le code peut sauver des vies.",
          "Ebola. Volunteer mappers worldwide draw roads and villages online to guide aid teams. Code can save lives.",
        ),
        ask: {
          q: T("Comment des bénévoles derrière un écran ont-ils aidé contre Ebola ?", "How did volunteers behind screens help against Ebola?"),
          options: [T("En cartographiant les zones touchées", "By mapping affected areas"), T("En fabriquant des vaccins", "By making vaccines"), T("En jouant à des jeux vidéo", "By playing video games")],
          answer: 0,
        },
      },
      {
        year: 2020,
        text: T(
          "La grande épreuve. Le génome du virus est partagé en ligne en janvier ; un vaccin à ARN est conçu en quelques jours. La science ouverte, à la vitesse d'internet.",
          "The great ordeal. The virus genome is shared online in January; an mRNA vaccine is designed in days. Open science, at internet speed.",
        ),
      },
      {
        year: 2023,
        text: T(
          "CRISPR soigne enfin : la drépanocytose, maladie qui touche des millions de personnes en Afrique et au Moyen-Orient, a un traitement. Il reste à le rendre abordable.",
          "CRISPR finally heals: sickle-cell disease, affecting millions in Africa and the Middle East, has a treatment. Making it affordable remains.",
        ),
        ask: {
          q: T("Combien d'années séparent la découverte de CRISPR (2012) de sa première thérapie autorisée ?", "How many years separate CRISPR's discovery (2012) from its first approved therapy?"),
          options: [T("2 ans", "2 years"), T("11 ans", "11 years"), T("30 ans", "30 years")],
          answer: 1,
        },
      },
      {
        year: 2028,
        text: T(
          "Le médecin dans la poche. Les modèles hors ligne parlent les langues locales : c'est grâce à eux que j'ai appris à diagnostiquer dans ma première mission au Sahel.",
          "The doctor in your pocket. Offline models speak local languages: thanks to them I learned to diagnose on my first mission in the Sahel.",
        ),
      },
      {
        year: 2035,
        text: T(
          "Un nouveau vaccin contre la tuberculose, le premier depuis un siècle. Mes patients toussent beaucoup moins.",
          "A new tuberculosis vaccine, the first in a century. My patients cough far less.",
        ),
      },
      {
        year: 2037,
        text: T(
          "Les antibiotiques nouvelle génération. Sans eux, une simple coupure pouvait redevenir mortelle. On est passés tout près.",
          "Next-generation antibiotics. Without them, a simple cut could have become deadly again. We came very close.",
        ),
      },
      {
        year: 2039,
        text: T(
          "Une patiente paralysée retrouve la parole grâce à une interface cerveau-machine. Ce jour-là, tout le service a pleuré.",
          "A paralysed patient speaks again thanks to a brain-computer interface. That day, the whole ward cried.",
        ),
        ask: {
          q: T("Quel nouveau droit protège les données du cerveau ?", "What new right protects brain data?"),
          options: [T("Les neurodroits", "Neurorights"), T("Le droit d'auteur", "Copyright"), T("Le code de la route", "The highway code")],
          answer: 0,
        },
      },
      {
        year: 2043,
        text: T(
          "Alzheimer stoppé. Ma grand-mère, l'infirmière de 2009, a 80 ans et se souvient de tout. C'est elle qui m'a raconté cette visite.",
          "Alzheimer's halted. My grandmother, the 2009 nurse, is 80 and remembers everything. She's the one who told me about this tour.",
        ),
      },
    ],
  },
  {
    id: "planet",
    icon: "globe",
    color: "#2ec4ff",
    title: T("Planète bleue", "Blue Planet"),
    subtitle: T(
      "Climat, océans, énergie : des alertes de 2007 à la Grande Muraille verte de 2042.",
      "Climate, oceans, energy: from the 2007 warnings to the Great Green Wall of 2042.",
    ),
    guide: { name: T("Nour", "Nour"), role: T("océanographe et plongeuse, 2046", "oceanographer and diver, 2046") },
    stops: [
      {
        year: 2007,
        text: T(
          "Je suis Nour. En 2007, les scientifiques du GIEC reçoivent le prix Nobel de la paix. Le message est clair, mais le monde tarde à agir.",
          "I'm Nour. In 2007, IPCC scientists receive the Nobel Peace Prize. The message is clear, but the world is slow to act.",
        ),
      },
      {
        year: 2009,
        text: T(
          "Copenhague échoue. Mais la Nuit de l'Info, elle, choisit le Green IT. Le numérique aussi a une empreinte, et cette année-là, des étudiants commencent à la mesurer.",
          "Copenhagen fails. But the Night of Info chooses Green IT. Digital tech has a footprint too, and that year, students start measuring it.",
        ),
      },
      {
        year: 2015,
        text: T(
          "L'Accord de Paris. 196 délégations, une limite : bien en dessous de 2 °C. Pour la première fois, presque tout le monde signe.",
          "The Paris Agreement. 196 delegations, one limit: well below 2°C. For the first time, almost everyone signs.",
        ),
        ask: {
          q: T("Dans quelle ville l'accord climatique de 2015 a-t-il été adopté ?", "In which city was the 2015 climate agreement adopted?"),
          options: [T("Paris", "Paris"), T("Kyoto", "Kyoto"), T("Rio", "Rio")],
          answer: 0,
        },
      },
      {
        year: 2018,
        text: T(
          "Une adolescente s'assoit seule devant un parlement. Un an plus tard, des millions de jeunes la rejoignent. La jeunesse prend la parole.",
          "A teenager sits alone outside a parliament. A year later, millions of young people join her. Youth speaks up.",
        ),
      },
      {
        year: 2024,
        text: T(
          "+1,5 °C sur une année entière. L'océan, ce « corps humain » de la Nuit de l'Info, a de la fièvre. C'est mon métier de prendre sa température.",
          "+1.5°C over a whole year. The ocean, the Night of Info's \"human body\", has a fever. Taking its temperature is my job.",
        ),
      },
      {
        year: 2030,
        text: T(
          "Un tiers des océans protégé. J'ai plongé dans la première réserve de haute mer : les poissons étaient revenus avant les scientifiques.",
          "A third of the oceans protected. I dived in the first high-seas reserve: the fish had come back before the scientists.",
        ),
        ask: {
          q: T("Que signifie « 30 × 30 » ?", "What does \"30 × 30\" mean?"),
          options: [T("Protéger 30 % des terres et des mers d'ici 2030", "Protect 30% of land and sea by 2030"), T("30 °C maximum en 2030", "Max 30°C in 2030"), T("30 pays en 30 ans", "30 countries in 30 years")],
          answer: 0,
        },
      },
      {
        year: 2034,
        text: T(
          "Le pic des émissions est derrière nous, et la fusion s'allume. Ce n'est pas une solution miracle : c'est une pièce du puzzle.",
          "Peak emissions are behind us, and fusion lights up. It's not a miracle cure: it's a piece of the puzzle.",
        ),
      },
      {
        year: 2040,
        text: T(
          "L'Arctique presque sans glace, le jour même où l'on marche sur Mars. Il n'y a pas de planète B. Mars nous l'a confirmé.",
          "The Arctic almost ice-free, the very day we walk on Mars. There is no planet B. Mars confirmed it.",
        ),
      },
      {
        year: 2042,
        text: T(
          "La Grande Muraille verte achevée, de Dakar à Djibouti. Lancée en 2007, comme la Nuit de l'Info. Les grandes choses prennent du temps.",
          "The Great Green Wall completed, from Dakar to Djibouti. Launched in 2007, like the Night of Info. Great things take time.",
        ),
      },
      {
        year: 2044,
        text: T(
          "Les villes-éponges. Il fait plus chaud, mais on en meurt beaucoup moins. S'adapter n'est pas renoncer, c'est protéger.",
          "Sponge cities. It's hotter, but far fewer people die of it. Adapting isn't giving up, it's protecting.",
        ),
      },
      {
        year: 2046,
        text: T(
          "Le réchauffement se stabilise. Pas grâce à un héros, mais à des milliards de petites décisions. Dont, peut-être, la vôtre cette nuit.",
          "Warming levels off. Not thanks to one hero, but to billions of small decisions. Perhaps including yours tonight.",
        ),
      },
    ],
  },
  {
    id: "voices",
    icon: "message",
    color: "#ffb3d9",
    title: T("Voix connectées", "Connected Voices"),
    subtitle: T(
      "Réseaux sociaux, vie privée, démocratie et vérité : quarante ans de parole publique.",
      "Social networks, privacy, democracy and truth: forty years of public speech.",
    ),
    guide: { name: T("Samir", "Samir"), role: T("journaliste et vérificateur de faits, Le Caire, 2046", "journalist and fact-checker, Cairo, 2046") },
    stops: [
      {
        year: 2006,
        text: T(
          "Samir, journaliste. En 2006, 140 caractères suffisent pour parler au monde. On pense que plus de parole signifie plus de vérité. Ce n'est pas si simple.",
          "Samir, journalist. In 2006, 140 characters are enough to speak to the world. People think more speech means more truth. It's not that simple.",
        ),
      },
      {
        year: 2007,
        text: T(
          "L'iPhone met une caméra et internet dans chaque poche. Bientôt, chaque témoin devient reporter.",
          "The iPhone puts a camera and the internet in every pocket. Soon, every witness becomes a reporter.",
        ),
      },
      {
        year: 2011,
        text: T(
          "Mon père était place Tahrir. Il filmait avec son téléphone et publiait sur Facebook. Les réseaux ont amplifié des voix qu'on n'entendait pas.",
          "My father was in Tahrir Square. He filmed with his phone and posted on Facebook. Networks amplified voices no one used to hear.",
        ),
        ask: {
          q: T("Dans quel pays le « printemps arabe » a-t-il commencé ?", "In which country did the \"Arab Spring\" begin?"),
          options: [T("Tunisie", "Tunisia"), T("Maroc", "Morocco"), T("Jordanie", "Jordan")],
          answer: 0,
        },
      },
      {
        year: 2013,
        text: T(
          "Snowden. Ce que nous disions en ligne était aussi écouté. La vie privée devient un combat, et le chiffrement, une arme de défense.",
          "Snowden. What we said online was also being listened to. Privacy becomes a fight, and encryption a defensive weapon.",
        ),
      },
      {
        year: 2018,
        text: T(
          "Le RGPD : l'Europe affirme que nos données nous appartiennent. Des lois inspirées de celle-ci apparaissent du Brésil à l'Afrique du Sud.",
          "GDPR: Europe asserts that our data belongs to us. Laws inspired by it appear from Brazil to South Africa.",
        ),
        ask: {
          q: T("Lequel de ces droits le RGPD vous donne-t-il ?", "Which of these rights does GDPR give you?"),
          options: [T("Faire effacer vos données", "Have your data erased"), T("Lire les données des autres", "Read other people's data"), T("Ne jamais voir de publicité", "Never see ads")],
          answer: 0,
        },
      },
      {
        year: 2023,
        text: T(
          "Le vrai du faux. Les images générées deviennent indiscernables. Mon métier, vérifier, devient le plus important de la rédaction.",
          "True or false. Generated images become indistinguishable. My job, checking, becomes the most important in the newsroom.",
        ),
      },
      {
        year: 2033,
        text: T(
          "La provenance par défaut : chaque contenu généré est signé. On ne demande plus seulement « est-ce vrai ? », mais « qui le signe ? ».",
          "Provenance by default: all generated content is signed. We no longer only ask \"is it true?\" but \"who signs it?\".",
        ),
      },
      {
        year: 2036,
        text: T(
          "Babel réconciliée. J'interviewe des gens dans quarante langues, sans interprète. Et pourtant, j'apprends l'amazigh pour parler à ma belle-mère.",
          "Babel reconciled. I interview people in forty languages, with no interpreter. And yet I'm learning Amazigh to talk to my mother-in-law.",
        ),
      },
      {
        year: 2041,
        text: T(
          "Le Mardi noir. Trois heures pendant lesquelles le monde a cru à une guerre. Ce sont des bibliothécaires qui ont démonté le faux en premier. Je ne l'oublierai jamais.",
          "Black Tuesday. Three hours in which the world believed in a war. Librarians debunked the fake first. I'll never forget it.",
        ),
      },
      {
        year: 2046,
        text: T(
          "Aujourd'hui, on apprend à vérifier dès 8 ans, comme on apprend à traverser la rue. La liberté d'expression a besoin d'une culture de la preuve.",
          "Today, kids learn to verify from age 8, like learning to cross the street. Free speech needs a culture of proof.",
        ),
      },
    ],
  },
  {
    id: "space",
    icon: "rocket",
    color: "#ff9f1c",
    title: T("Au-delà du ciel", "Beyond the Sky"),
    subtitle: T(
      "De Pluton rétrogradée aux premiers pas sur Mars, l'aventure spatiale en douze escales.",
      "From demoted Pluto to the first steps on Mars, the space adventure in twelve stops.",
    ),
    guide: { name: T("Capitaine Yara", "Captain Yara"), role: T("astronaute de la mission Mars 2039", "astronaut on the 2039 Mars mission") },
    stops: [
      {
        year: 2006,
        text: T(
          "Ici la capitaine Yara. Mon premier souvenir d'astronomie : apprendre que Pluton n'était plus une planète. J'ai pleuré. Puis j'ai voulu comprendre pourquoi.",
          "Captain Yara here. My first astronomy memory: learning Pluto was no longer a planet. I cried. Then I wanted to understand why.",
        ),
      },
      {
        year: 2012,
        text: T(
          "Curiosity se pose grâce à une grue volante. Les ingénieurs l'appellent « sept minutes de terreur » : le signal met plus longtemps à arriver que l'atterrissage à se produire.",
          "Curiosity lands with a flying crane. Engineers call it \"seven minutes of terror\": the signal takes longer to arrive than the landing takes to happen.",
        ),
      },
      {
        year: 2014,
        text: T(
          "Philae sur une comète. Dix ans de voyage pour un atterrissage qui rebondit. Même les réussites peuvent être cabossées.",
          "Philae on a comet. Ten years of travel for a landing that bounced. Even successes can be bumpy.",
        ),
        ask: {
          q: T("Quelle agence spatiale a mené la mission Rosetta ?", "Which space agency ran the Rosetta mission?"),
          options: [T("L'Agence spatiale européenne (ESA)", "The European Space Agency (ESA)"), T("La NASA seule", "NASA alone"), T("Une entreprise privée", "A private company")],
          answer: 0,
        },
      },
      {
        year: 2019,
        text: T(
          "La première image d'un trou noir. Huit observatoires reliés : la Terre entière transformée en œil.",
          "The first image of a black hole. Eight linked observatories: the whole Earth turned into an eye.",
        ),
      },
      {
        year: 2021,
        text: T(
          "Ingenuity vole sur Mars, et James-Webb décolle de Guyane. Le soir de Noël, étudiante de 21 ans, je regardais le lancement en direct.",
          "Ingenuity flies on Mars, and James Webb lifts off from French Guiana. On Christmas night, a 21-year-old student, I watched the launch live.",
        ),
      },
      {
        year: 2022,
        text: T(
          "DART dévie un astéroïde. Pour la première fois, l'humanité prouve qu'elle peut modifier la trajectoire d'un corps céleste. Les dinosaures n'avaient pas cette option.",
          "DART nudges an asteroid. For the first time, humanity proves it can alter a celestial body's path. The dinosaurs didn't have that option.",
        ),
      },
      {
        year: 2026,
        text: T(
          "Artemis II fait le tour de la Lune. Christina Koch devient la première femme à aller si loin. C'est là que j'ai su ce que je voulais faire.",
          "Artemis II loops around the Moon. Christina Koch becomes the first woman to travel that far. That's when I knew what I wanted to do.",
        ),
      },
      {
        year: 2027,
        text: T(
          "Retour sur la Lune, au pôle Sud. Pas pour planter un drapeau, mais pour trouver de l'eau. On y va pour rester.",
          "Back on the Moon, at the south pole. Not to plant a flag, but to find water. We go there to stay.",
        ),
        ask: {
          q: T("Pourquoi la glace lunaire est-elle si précieuse ?", "Why is lunar ice so precious?"),
          options: [T("Eau, oxygène et carburant", "Water, oxygen and fuel"), T("Pour les glaçons", "For ice cubes"), T("Elle brille la nuit", "It glows at night")],
          answer: 0,
        },
      },
      {
        year: 2029,
        text: T(
          "Apophis passe, puis le Soleil frappe. L'espace n'est pas seulement là-haut : il influence nos réseaux, nos GPS, nos vies. La météo spatiale devient aussi suivie que la météo.",
          "Apophis passes, then the Sun strikes. Space isn't just up there: it affects our grids, our GPS, our lives. Space weather becomes as closely followed as the weather.",
        ),
      },
      {
        year: 2031,
        text: T(
          "Adieu l'ISS. Trente ans de présence humaine continue en orbite. J'ai fait mon entraînement dans une maquette de son module japonais.",
          "Farewell to the ISS. Thirty years of continuous human presence in orbit. I trained in a mock-up of its Japanese module.",
        ),
      },
      {
        year: 2039,
        text: T(
          "Le départ. Sept mois de voyage, six personnes, quatre continents. Le plus dur ? Les messages de ma famille qui arrivent avec vingt minutes de retard.",
          "Departure. Seven months of travel, six people, four continents. The hardest part? Messages from my family arriving twenty minutes late.",
        ),
      },
      {
        year: 2040,
        text: T(
          "Premiers pas sur Mars. Ma botte dans la poussière rouge. J'ai dit mes premiers mots en arabe, puis en français, puis en anglais. Pour tous ceux qui regardaient.",
          "First steps on Mars. My boot in the red dust. I said my first words in Arabic, then French, then English. For everyone watching.",
        ),
      },
    ],
  },
  {
    id: "code",
    icon: "code",
    color: "#39ff88",
    title: T("Le Code en commun", "Code in Common"),
    subtitle: T(
      "Logiciel libre, cybersécurité, souveraineté : qui contrôle les machines qui nous contrôlent ?",
      "Free software, cybersecurity, sovereignty: who controls the machines that control us?",
    ),
    guide: { name: T("Pixel", "Pixel"), role: T("mascotte d'un club de code lycéen, 2046", "mascot of a high-school code club, 2046") },
    stops: [
      {
        year: 2006,
        text: T(
          "Salut, c'est Pixel ! En 2006, on peut louer des serveurs à l'heure. Pratique… mais nos données commencent à vivre chez quelqu'un d'autre.",
          "Hi, it's Pixel! In 2006, you can rent servers by the hour. Handy… but our data starts living at someone else's place.",
        ),
      },
      {
        year: 2008,
        text: T(
          "Bitcoin naît d'une crise de confiance envers les banques. La question « à qui fait-on confiance ? » devient une question de code.",
          "Bitcoin is born from a crisis of trust in banks. The question \"whom do we trust?\" becomes a question of code.",
        ),
      },
      {
        year: 2010,
        text: T(
          "Stuxnet : un virus informatique qui casse des machines physiques. La cybersécurité n'est plus une affaire de geeks, c'est une affaire d'État.",
          "Stuxnet: a computer virus that breaks physical machines. Cybersecurity is no longer a geek matter, it's a matter of state.",
        ),
        ask: {
          q: T("Qu'avait de nouveau Stuxnet ?", "What was new about Stuxnet?"),
          options: [T("Il visait des machines industrielles", "It targeted industrial machines"), T("Il affichait des pubs", "It showed ads"), T("Il était inoffensif", "It was harmless")],
          answer: 0,
        },
      },
      {
        year: 2013,
        text: T(
          "Après Snowden, le web se chiffre massivement. Moins de la moitié des pages en HTTPS en 2013, plus de 90 % aujourd'hui. Victoire collective !",
          "After Snowden, the web encrypts massively. Under half of pages on HTTPS in 2013, over 90% today. A collective win!",
        ),
      },
      {
        year: 2018,
        text: T(
          "« Privacy by design » devient la loi. Pour un développeur, ça veut dire : penser à la vie privée avant d'écrire la première ligne.",
          "\"Privacy by design\" becomes law. For a developer, it means: think about privacy before writing the first line.",
        ),
      },
      {
        year: 2025,
        text: T(
          "Le Village numérique résistant ! Des écoles qui installent Linux sur les vieux PC au lieu de les jeter. Mon club de code est né d'un atelier comme celui-là.",
          "The Resistant Digital Village! Schools installing Linux on old PCs instead of throwing them away. My code club was born from a workshop like that.",
        ),
        ask: {
          q: T("Que faire d'un PC « trop vieux » pour le dernier système ?", "What to do with a PC \"too old\" for the latest system?"),
          options: [T("Installer un système léger et libre", "Install a light, free system"), T("Le jeter tout de suite", "Throw it away at once"), T("Le cacher dans un placard", "Hide it in a cupboard")],
          answer: 0,
        },
      },
      {
        year: 2029,
        text: T(
          "Le Grand Silence. Les systèmes centralisés tombent, les réseaux maillés locaux tiennent. Moralité : ne mettez pas tous vos œufs dans le même serveur.",
          "The Great Silence. Centralised systems fall, local mesh networks hold. Moral: don't put all your eggs in one server.",
        ),
      },
      {
        year: 2031,
        text: T(
          "Le web post-quantique. Grâce à des gens qui ont migré à temps, le « jour Q » est un non-événement. La meilleure cybersécurité est celle dont on ne parle pas.",
          "The post-quantum web. Thanks to people who migrated in time, \"Q-Day\" is a non-event. The best cybersecurity is the kind nobody talks about.",
        ),
      },
      {
        year: 2038,
        text: T(
          "Le bug de 2038 ! La plus grande opération de maintenance de l'histoire. Fun fact : le vieux code n'était pas mauvais, il était juste oublié.",
          "The 2038 bug! The biggest maintenance operation in history. Fun fact: the old code wasn't bad, it was just forgotten.",
        ),
      },
      {
        year: 2041,
        text: T(
          "Le web de la preuve. Les signatures cryptographiques, inventées pour la sécurité, deviennent l'outil de la confiance publique. Fin de la visite… et commit !",
          "The web of proof. Cryptographic signatures, invented for security, become the tool of public trust. End of the tour… and commit!",
        ),
      },
    ],
  },
  {
    id: "nights",
    icon: "moon",
    color: "#ffd23f",
    title: T("La Nuit des Nuitudiants", "The Night of the Nuitudiants"),
    subtitle: T(
      "L'histoire de la Nuit de l'Info elle-même : de 202 étudiants en 2007 à un site sur la Lune en 2046.",
      "The story of the Night of Info itself: from 202 students in 2007 to a hub on the Moon in 2046.",
    ),
    guide: { name: T("Noctua", "Noctua"), role: T("chouette gardienne du musée et des nuits blanches", "guardian owl of the museum and of sleepless nights") },
    stops: [
      {
        year: 2006,
        text: T(
          "Hou hou, je suis Noctua. Avant la première Nuit, il y a une idée : des enseignants de Mulhouse et de Sophia Antipolis veulent faire coder des étudiants du coucher au lever du soleil.",
          "Hoo hoo, I'm Noctua. Before the first Night, there's an idea: teachers in Mulhouse and Sophia Antipolis want students to code from sunset to sunrise.",
        ),
      },
      {
        year: 2007,
        text: T(
          "Première Nuit : 202 participants, 23 équipes, 7 défis, avec le W3C et IBM parmi les partenaires. Le sujet ? « Votre seul ennui : le lever du soleil. »",
          "First Night: 202 participants, 23 teams, 7 challenges, with W3C and IBM among the partners. The subject? \"Your only worry: sunrise.\"",
        ),
      },
      {
        year: 2010,
        text: T(
          "Le cap des 1 000 participants est franchi : 1 012 étudiants, et des partenaires comme Mozilla, Microsoft et INRIA. Le sujet : organiser le covoiturage.",
          "The 1,000-participant mark is passed: 1,012 students, and partners like Mozilla, Microsoft and INRIA. The subject: organising carpooling.",
        ),
        ask: {
          q: T("Combien de participants avait la toute première Nuit en 2007 ?", "How many participants did the very first Night have in 2007?"),
          options: [T("202", "202"), T("2 000", "2,000"), T("20", "20")],
          answer: 0,
        },
      },
      {
        year: 2014,
        text: T(
          "« La Nuit au service de l'Humanité. » À partir de là, chaque sujet devient humaniste : urgences, réfugiés, précarité, océans…",
          "\"The Night in service of Humanity.\" From then on, every subject becomes humanist: emergencies, refugees, precarity, oceans…",
        ),
      },
      {
        year: 2016,
        text: T(
          "Les réfugiés, avec Médecins Sans Frontières comme partenaire. Des milliers d'étudiants découvrent que leur code peut servir des personnes qu'ils ne rencontreront jamais.",
          "Refugees, with Doctors Without Borders as a partner. Thousands of students discover their code can serve people they'll never meet.",
        ),
      },
      {
        year: 2020,
        text: T(
          "La Nuit confinée. De 4 185 participants à 1 308. Beaucoup codent seuls dans leur chambre, en visio avec leur équipe. Mais la Nuit n'est pas annulée.",
          "The locked-down Night. From 4,185 participants to 1,308. Many code alone in their rooms, on video with their team. But the Night isn't cancelled.",
        ),
        ask: {
          q: T("Pourquoi la participation a-t-elle chuté en 2020 ?", "Why did participation drop in 2020?"),
          options: [T("La pandémie de COVID-19", "The COVID-19 pandemic"), T("Un sujet trop difficile", "Too hard a subject"), T("Une panne d'internet", "An internet outage")],
          answer: 0,
        },
      },
      {
        year: 2023,
        text: T(
          "Le climat, le vrai du faux, avec Wikimedia France parmi les partenaires. 5 213 participants. La Nuit prend la vérité au sérieux.",
          "Climate, true or false, with Wikimedia France among the partners. 5,213 participants. The Night takes truth seriously.",
        ),
      },
      {
        year: 2025,
        text: T(
          "Record : 6 177 participants, 175 écoles. Et le défi national est remporté par Siraj, une équipe de SupNum, à Nouakchott en Mauritanie. La Nuit est devenue francophone et mondiale.",
          "Record: 6,177 participants, 175 schools. And the national challenge is won by Siraj, a SupNum team from Nouakchott, Mauritania. The Night has gone French-speaking and global.",
        ),
      },
      {
        year: 2026,
        text: T(
          "20ᵉ édition. Trois sujets au lieu d'un. Et l'un d'eux vous a envoyé vingt ans dans le futur. Vous êtes ici.",
          "20th edition. Three subjects instead of one. And one of them sent you twenty years into the future. You are here.",
        ),
      },
      {
        year: 2029,
        text: T(
          "Après le Grand Silence, la Nuit choisit « coder sans réseau ». Les meilleures applis fonctionnent même quand tout est éteint.",
          "After the Great Silence, the Night picks \"coding without a network\". The best apps work even when everything is off.",
        ),
      },
      {
        year: 2036,
        text: T(
          "30ᵉ édition : des sites dans 40 pays, et la traduction instantanée permet à des équipes de langues différentes de coder ensemble.",
          "30th edition: hubs in 40 countries, and instant translation lets teams speaking different languages code together.",
        ),
      },
      {
        year: 2038,
        text: T(
          "Exceptionnellement en janvier : la Nuit du Grand Patch. Pour la première fois, la Nuit répare vraiment le monde, en une nuit.",
          "Exceptionally in January: the Night of the Great Patch. For the first time, the Night truly fixes the world, in one night.",
        ),
      },
      {
        year: 2046,
        text: T(
          "40ᵉ Nuit, avec un site sur la Lune. Le sujet : imaginer 2066. Et la tradition continue, une nuit par an, jusqu'au lever du soleil. Hou hou !",
          "40th Night, with a hub on the Moon. The subject: imagine 2066. And the tradition goes on, one night a year, until sunrise. Hoo hoo!",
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
