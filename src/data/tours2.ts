import { T, type Choice, type L, type Tour, type Trait } from "../types";

const o = (trait: Trait, lf: string, le: string, rf: string, re: string) => ({ trait, label: T(lf, le), reply: T(rf, re) });
const C = (q: L, ...options: ReturnType<typeof o>[]): Choice => ({ q, options });

export const TOURS_2: Tour[] = [
  {
    id: "games",
    icon: "gamepad",
    color: "#ff7ab6",
    title: T("Jeux & Imaginaires", "Games & Imagination"),
    subtitle: T(
      "Comment le jeu vidéo est passé du salon à l'école, à la science et à la Lune.",
      "How video games went from the living room to school, science and the Moon.",
    ),
    guide: { name: T("Léa", "Léa"), role: T("game designer dans un studio de Bordeaux, 2046", "game designer at a Bordeaux studio, 2046") },
    prologue: T(
      "Une manette se met à vibrer dans vos mains. Sur l'écran : « Appuyez sur START pour traverser 40 ans. » Léa apparaît : « Dans ce jeu, chaque niveau est une année. Et c'est toi qui joues. »",
      "A controller starts vibrating in your hands. On screen: \"Press START to cross 40 years.\" Léa appears: \"In this game, every level is a year. And you're the player.\"",
    ),
    stops: [
      {
        year: 2006,
        text: T(
          "Niveau 1. Une console arrive avec une manette qu'on agite comme une raquette. Pour la première fois, des grands-parents jouent au bowling dans le salon.",
          "Level 1. A console arrives with a controller you swing like a racket. For the first time, grandparents bowl in the living room.",
        ),
        choice: C(
          T("Votre grand-père veut essayer. Vous…", "Your grandfather wants to try. You…"),
          o("care", "Lui expliquez doucement les boutons", "Gently explain the buttons", "Il gagne la partie suivante. Le jeu vient de rassembler trois générations.", "He wins the next game. The game has just brought three generations together."),
          o("curious", "Démontez la manette pour voir les capteurs", "Take the controller apart to see the sensors", "Un accéléromètre et une caméra infrarouge. Vous voulez devenir ingénieur·e.", "An accelerometer and an infrared camera. You want to become an engineer."),
          o("build", "Inventez un nouveau jeu avec", "Invent a new game with it", "Votre « bataille de casseroles » devient la règle de toutes les fêtes de famille.", "Your \"saucepan battle\" becomes the rule at every family party."),
        ),
      },
      {
        year: 2009,
        text: T(
          "Niveau 2. Un développeur suédois publie un jeu fait de cubes, sans but imposé. Des millions d'enfants construisent des cathédrales, des circuits, des villes entières.",
          "Level 2. A Swedish developer releases a game made of cubes, with no set goal. Millions of children build cathedrals, circuits, whole cities.",
        ),
        ask: {
          q: T("Quel jeu de cubes, né en 2009, servira plus tard dans les écoles ?", "Which cube game, born in 2009, will later be used in schools?"),
          options: [T("Minecraft", "Minecraft"), T("Tetris", "Tetris"), T("Pac-Man", "Pac-Man")],
          answer: 0,
        },
      },
      {
        year: 2012,
        text: T(
          "Niveau 3. Le studio bordelais Asobo est partenaire de la Nuit de l'Info. Quelques années plus tard, il recréera la Terre entière dans un simulateur de vol, à partir de données satellites.",
          "Level 3. Bordeaux studio Asobo is a Night of Info partner. A few years later it will recreate the entire Earth in a flight simulator, from satellite data.",
        ),
      },
      {
        year: 2016,
        text: T(
          "Niveau 4. La réalité augmentée envahit les rues : des millions de joueurs sortent marcher pour attraper des créatures virtuelles.",
          "Level 4. Augmented reality floods the streets: millions of players go out walking to catch virtual creatures.",
        ),
        choice: C(
          T("Une créature rare apparaît… au milieu d'un carrefour.", "A rare creature appears… in the middle of a crossroads."),
          o("care", "Vous attendez le feu vert", "You wait for the green light", "Sage. Un an plus tard, le sujet de la Nuit sera… la sécurité routière.", "Wise. A year later, the Night's subject will be… road safety."),
          o("build", "Vous écrivez au studio pour déplacer les créatures", "You write to the studio to move creatures", "Les studios apprennent à ne plus placer de lieux de jeu dangereux.", "Studios learn to stop placing dangerous game spots."),
          o("curious", "Vous étudiez comment la carte est générée", "You study how the map is generated", "Elle vient de données collaboratives. Vous découvrez OpenStreetMap.", "It comes from crowd-sourced data. You discover OpenStreetMap."),
        ),
      },
      {
        year: 2020,
        text: T(
          "Niveau 5. Confinement. Les amis se retrouvent dans des mondes virtuels ; un concert dans un jeu rassemble plus de 12 millions de spectateurs.",
          "Level 5. Lockdown. Friends meet in virtual worlds; a concert inside a game draws over 12 million viewers.",
        ),
        ask: {
          q: T("Pourquoi les jeux en ligne ont-ils autant compté en 2020 ?", "Why did online games matter so much in 2020?"),
          options: [T("Ils permettaient de se retrouver malgré le confinement", "They let people meet despite lockdown"), T("Ils étaient obligatoires", "They were mandatory"), T("Ils soignaient le virus", "They cured the virus")],
          answer: 0,
        },
      },
      {
        year: 2022,
        text: T(
          "Niveau 6. Les IA génèrent des images en quelques secondes. Les illustratrices et illustrateurs se demandent : qui est l'artiste ?",
          "Level 6. AIs generate images in seconds. Illustrators ask: who is the artist?",
        ),
        choice: C(
          T("Votre studio veut remplacer la dessinatrice par une IA.", "Your studio wants to replace the illustrator with an AI."),
          o("care", "Vous défendez la dessinatrice", "You stand up for the illustrator", "Elle reste, et devient directrice artistique. Son style est inimitable.", "She stays, and becomes art director. Her style is inimitable."),
          o("build", "Vous lui proposez d'utiliser l'IA comme brouillon", "You suggest she use AI for rough drafts", "Elle teste, garde ce qui l'aide, jette le reste. Elle décide.", "She tests it, keeps what helps, throws out the rest. She decides."),
          o("curious", "Vous demandez sur quelles images l'IA a appris", "You ask what images the AI learned from", "La question des droits d'auteur deviendra un grand débat juridique.", "The copyright question will become a major legal debate."),
        ),
      },
      {
        year: 2028,
        text: T(
          "Niveau 7. Les grands studios rendent tous leurs jeux jouables à une main, sans la vue ou sans l'ouïe. L'accessibilité devient un critère de note.",
          "Level 7. Major studios make all their games playable one-handed, without sight or without hearing. Accessibility becomes a review criterion.",
        ),
      },
      {
        year: 2036,
        text: T(
          "Niveau 8. Une partie en ligne réunit des joueurs de 30 pays, chacun parlant sa langue, traduite en direct. Les insultes, elles, ne sont pas traduites.",
          "Level 8. An online match brings together players from 30 countries, each speaking their own language, translated live. Insults, however, aren't translated.",
        ),
        choice: C(
          T("Votre équipe perd contre une équipe du Caire. Vous…", "Your team loses to a team from Cairo. You…"),
          o("care", "Les félicitez en arabe, sans traducteur", "Congratulate them in Arabic, without the translator", "« مبروك! » Ils répondent avec un cœur. Vous jouez ensemble depuis.", "\"مبروك!\" They reply with a heart. You've played together ever since."),
          o("curious", "Leur demandez leur stratégie", "Ask them their strategy", "Ils vous l'expliquent pendant une heure. Vous gagnez la revanche.", "They explain it for an hour. You win the rematch."),
          o("build", "Proposez un tournoi entre vos deux écoles", "Propose a tournament between your two schools", "Le tournoi devient annuel, entre 40 écoles.", "The tournament becomes annual, between 40 schools."),
        ),
      },
      {
        year: 2041,
        text: T(
          "Niveau 9. Après le Mardi noir, le jeu le plus joué dans les écoles est un jeu d'enquête : repérer les faux, remonter les sources. Gagner, c'est vérifier.",
          "Level 9. After Black Tuesday, the most-played game in schools is an investigation game: spot fakes, trace sources. Winning means verifying.",
        ),
      },
      {
        year: 2046,
        text: T(
          "Dernier niveau. Sur le hub lunaire de la Nuit de l'Info, quatre astronautes codent un jeu à faible gravité. Le boss final ? Le lever du soleil, dans quatorze jours. Game over… ou plutôt, game on.",
          "Final level. At the Night of Info's lunar hub, four astronauts code a low-gravity game. The final boss? Sunrise, in fourteen days. Game over… or rather, game on.",
        ),
      },
    ],
  },
  {
    id: "cities",
    icon: "city",
    color: "#34d399",
    title: T("Villes vivantes", "Living Cities"),
    subtitle: T(
      "Se déplacer, respirer, se rafraîchir : comment nos villes ont appris à prendre soin de nous.",
      "Moving, breathing, cooling down: how our cities learned to take care of us.",
    ),
    guide: { name: T("Inès", "Inès"), role: T("urbaniste à Casablanca, 2046", "urban planner in Casablanca, 2046") },
    prologue: T(
      "Un tram silencieux s'arrête devant vous. Inès vous fait signe : « Monte. Cette ligne traverse quarante ans de villes. À chaque arrêt, tu deviendras urbaniste pour une décision. »",
      "A silent tram stops in front of you. Inès waves: \"Hop on. This line crosses forty years of cities. At each stop, you'll be the planner for one decision.\"",
    ),
    stops: [
      {
        year: 2007,
        text: T(
          "Premier arrêt. Une carte et un GPS tiennent dans la poche. On ne se perd plus… mais on lève moins les yeux.",
          "First stop. A map and GPS fit in your pocket. Nobody gets lost any more… but people look up less.",
        ),
      },
      {
        year: 2010,
        text: T(
          "Un volcan cloue les avions au sol. Les trains se remplissent, les voyageurs partagent leurs voitures. Cette année-là, la Nuit de l'Info code justement… le covoiturage.",
          "A volcano grounds the planes. Trains fill up, travellers share cars. That year, the Night of Info happens to code… carpooling.",
        ),
        choice: C(
          T("Vous êtes bloqué·e à Paris, il faut rejoindre Marseille. Vous…", "You're stuck in Paris and need to reach Marseille. You…"),
          o("care", "Proposez votre voiture à trois inconnus", "Offer your car to three strangers", "Huit heures de route, trois nouveaux amis. L'un d'eux est votre futur associé.", "Eight hours on the road, three new friends. One of them becomes your business partner."),
          o("build", "Codez une appli de covoiturage d'urgence", "Code an emergency carpool app", "500 trajets partagés en une semaine. Votre code est réutilisé à la Nuit.", "500 shared trips in a week. Your code is reused at the Night."),
          o("curious", "Prenez le train et observez le réseau", "Take the train and study the network", "Vous comprenez que le rail est la colonne vertébrale d'une ville durable.", "You realise rail is the backbone of a sustainable city."),
        ),
      },
      {
        year: 2015,
        text: T(
          "À Paris, 196 délégations signent l'Accord. Les maires du monde promettent de faire leur part : les villes émettent plus de 70 % du CO₂.",
          "In Paris, 196 delegations sign the Agreement. Mayors worldwide pledge to do their part: cities emit over 70% of CO₂.",
        ),
      },
      {
        year: 2017,
        text: T(
          "La Nuit de l'Info s'attaque à la sécurité routière : « En route pour la fête ! ». Des étudiants inventent des applis pour rentrer sans danger.",
          "The Night of Info tackles road safety: \"On the road to the party!\". Students invent apps to get home safely.",
        ),
      },
      {
        year: 2020,
        text: T(
          "Confinement. Les rues se vident ; on entend les oiseaux. Plusieurs villes tracent en quelques nuits des pistes cyclables temporaires.",
          "Lockdown. Streets empty out; you hear birds. Several cities paint temporary bike lanes in a few nights.",
        ),
        choice: C(
          T("Le confinement s'achève. Faut-il garder les pistes cyclables provisoires ?", "Lockdown ends. Should the temporary bike lanes stay?"),
          o("build", "Oui, et les rendre permanentes", "Yes, and make them permanent", "C'est ce que feront plusieurs grandes villes. Le vélo y explose.", "That's what several big cities will do. Cycling booms there."),
          o("curious", "Compter d'abord qui les utilise", "First count who uses them", "Les capteurs montrent une hausse de 60 % des cyclistes. La preuve convainc.", "Sensors show a 60% rise in cyclists. The evidence convinces."),
          o("care", "Demander aux commerçants et aux habitants", "Ask shopkeepers and residents", "Ils veulent aussi des bancs et des arbres. Le projet s'enrichit.", "They also want benches and trees. The project gets better."),
        ),
      },
      {
        year: 2024,
        text: T(
          "Paris accueille les Jeux. Après un siècle d'interdiction, on nage de nouveau dans la Seine pour des épreuves olympiques, grâce à de gros travaux d'assainissement.",
          "Paris hosts the Games. After a century-long ban, people swim in the Seine again for Olympic events, thanks to major clean-up works.",
        ),
        ask: {
          q: T("Dans quel fleuve des épreuves olympiques de nage ont-elles eu lieu en 2024 ?", "In which river did Olympic swimming events take place in 2024?"),
          options: [T("La Seine", "The Seine"), T("Le Rhin", "The Rhine"), T("La Loire", "The Loire")],
          answer: 0,
        },
      },
      {
        year: 2029,
        text: T(
          "Grand Silence. Plus de GPS, plus de feux connectés. Les villes qui avaient gardé des cartes papier et des agents de circulation s'en sortent le mieux.",
          "Great Silence. No GPS, no connected traffic lights. Cities that kept paper maps and traffic officers cope best.",
        ),
        ask: {
          q: T("Quelle leçon les urbanistes tirent-ils du Grand Silence ?", "What lesson do planners draw from the Great Silence?"),
          options: [T("Une ville doit pouvoir fonctionner en mode dégradé", "A city must be able to run in degraded mode"), T("Il faut plus d'écrans", "We need more screens"), T("Il faut supprimer les cartes", "Maps should be abolished")],
          answer: 0,
        },
      },
      {
        year: 2035,
        text: T(
          "Les voitures neuves sont électriques, les rues plus calmes. Les navettes autonomes relient d'abord les villages aux gares, pas les centres-villes.",
          "New cars are electric, streets are calmer. Self-driving shuttles first link villages to stations, not city centres.",
        ),
        choice: C(
          T("Votre rue se libère des voitures. Qu'en faites-vous ?", "Your street is freed from cars. What do you do with it?"),
          o("care", "Une cour pour les enfants, à l'ombre", "A shaded playground for children", "Les parents disent que c'est la meilleure décision de la décennie.", "Parents say it's the best decision of the decade."),
          o("build", "Un jardin potager partagé", "A shared vegetable garden", "Tomates, menthe, voisins qui se parlent enfin.", "Tomatoes, mint, neighbours finally talking to each other."),
          o("curious", "Un lieu de mesure de l'air et du bruit", "A spot to measure air and noise", "Vos données convainquent la ville d'étendre le projet à 200 rues.", "Your data convinces the city to extend the project to 200 streets."),
        ),
      },
      {
        year: 2042,
        text: T(
          "Au Sahel, la Grande Muraille verte achevée fait revenir les jeunes dans les villages. La ville la plus durable est parfois celle qu'on n'est pas obligé de rejoindre.",
          "In the Sahel, the completed Great Green Wall brings young people back to villages. The most sustainable city is sometimes the one you don't have to move to.",
        ),
      },
      {
        year: 2044,
        text: T(
          "Les villes-éponges boivent la pluie et soufflent la fraîcheur. Ici, à Casablanca, on a planté un arbre pour chaque habitant.",
          "Sponge cities drink the rain and breathe out coolness. Here in Casablanca, we planted one tree per resident.",
        ),
        choice: C(
          T("Canicule de 2044. La mairie vous demande une priorité.", "2044 heatwave. The town hall asks you for a priority."),
          o("care", "Ouvrir écoles et bibliothèques la nuit, au frais", "Open schools and libraries at night, cool", "Personne âgée ne reste seule chez elle. Zéro décès dans votre quartier.", "No elderly person stays home alone. Zero deaths in your neighbourhood."),
          o("build", "Peindre tous les toits en blanc", "Paint every roof white", "La température au sol baisse de 4 °C en une semaine.", "Ground temperature drops 4°C in a week."),
          o("curious", "Cartographier les îlots de chaleur", "Map the heat islands", "Votre carte guide la plantation des 10 000 prochains arbres.", "Your map guides the planting of the next 10,000 trees."),
        ),
      },
      {
        year: 2046,
        text: T(
          "Terminus. Les villes de 2046 ne sont pas parfaites, mais elles écoutent. Et elles ont été dessinées par des gens comme toi, une décision après l'autre.",
          "Last stop. The cities of 2046 aren't perfect, but they listen. And they were drawn by people like you, one decision after another.",
        ),
      },
    ],
  },
  {
    id: "women",
    icon: "sparkle",
    color: "#c4b5fd",
    title: T("Celles qui ont ouvert la voie", "Those Who Led the Way"),
    subtitle: T(
      "Chercheuses, militantes, astronautes : quarante ans de femmes qui ont changé la science et le monde.",
      "Researchers, activists, astronauts: forty years of women who changed science and the world.",
    ),
    guide: { name: T("Professeure Amira", "Professor Amira"), role: T("astrophysicienne à Rabat, 2046", "astrophysicist in Rabat, 2046") },
    prologue: T(
      "Dans un amphithéâtre vide, une femme efface un tableau couvert d'équations. « Je suis Amira. Mes étudiantes me demandent souvent : qui étaient nos modèles ? Viens, je vais te les présenter. Et tu me diras ce que tu aurais fait à leur place. »",
      "In an empty lecture hall, a woman wipes a board covered in equations. \"I'm Amira. My students often ask me: who were our role models? Come, I'll introduce them. And you'll tell me what you'd have done in their place.\"",
    ),
    stops: [
      {
        year: 2009,
        text: T(
          "Fei-Fei Li, chercheuse arrivée de Chine aux États-Unis à 15 ans, lance ImageNet. On lui disait que les données n'intéressaient personne.",
          "Fei-Fei Li, a researcher who came from China to the US at 15, launches ImageNet. People told her nobody cared about data.",
        ),
        choice: C(
          T("Son financement est refusé. Que lui conseillez-vous ?", "Her funding is rejected. What do you advise her?"),
          o("build", "Recruter des milliers d'annotateurs en ligne", "Recruit thousands of online annotators", "C'est exactement ce qu'elle a fait. 14 millions d'images étiquetées.", "That's exactly what she did. 14 million labelled images."),
          o("curious", "Prouver l'idée sur un petit jeu de données", "Prove the idea on a small dataset", "Une bonne preuve de concept ouvre beaucoup de portes.", "A good proof of concept opens many doors."),
          o("care", "Trouver d'autres chercheurs qui y croient", "Find other researchers who believe in it", "Une communauté naît, et un concours annuel qui changera l'IA.", "A community is born, and a yearly competition that will change AI."),
        ),
      },
      {
        year: 2012,
        text: T(
          "La Française Emmanuelle Charpentier et l'Américaine Jennifer Doudna publient CRISPR-Cas9. Cette même année, l'association Femmes du numérique est partenaire de la Nuit de l'Info.",
          "France's Emmanuelle Charpentier and America's Jennifer Doudna publish CRISPR-Cas9. That same year, the association Femmes du numérique partners with the Night of Info.",
        ),
      },
      {
        year: 2014,
        text: T(
          "Malala Yousafzai, 17 ans, reçoit le prix Nobel de la paix. Son combat : que chaque fille puisse aller à l'école.",
          "Malala Yousafzai, 17, receives the Nobel Peace Prize. Her fight: that every girl can go to school.",
        ),
        ask: {
          q: T("Pour quel droit Malala s'est-elle battue ?", "What right did Malala fight for?"),
          options: [T("L'éducation des filles", "Girls' education"), T("Le droit de vote", "The right to vote"), T("Internet gratuit", "Free internet")],
          answer: 0,
        },
      },
      {
        year: 2019,
        text: T(
          "La première image d'un trou noir. Parmi les centaines de chercheurs, la jeune informaticienne Katie Bouman a co-développé des algorithmes d'imagerie. Sa photo, émerveillée, fait le tour du monde.",
          "The first image of a black hole. Among hundreds of researchers, young computer scientist Katie Bouman co-developed imaging algorithms. Her amazed photo goes around the world.",
        ),
      },
      {
        year: 2020,
        text: T(
          "Katalin Karikó a passé trente ans sur l'ARN messager, rétrogradée, sans financement. En 2020, ses travaux sauvent des millions de vies. Nobel en 2023.",
          "Katalin Karikó spent thirty years on mRNA, demoted, unfunded. In 2020 her work saves millions of lives. Nobel in 2023.",
        ),
        choice: C(
          T("À sa place, rétrogradée en 1995, qu'auriez-vous fait ?", "In her place, demoted in 1995, what would you have done?"),
          o("curious", "Continuer, parce que la question est passionnante", "Keep going, because the question is fascinating", "C'est sa réponse à elle. La curiosité tient plus longtemps que la gloire.", "That was her own answer. Curiosity lasts longer than fame."),
          o("build", "Chercher un partenaire pour avancer à deux", "Find a partner to move forward together", "Elle rencontre Drew Weissman à la photocopieuse. Le duo du siècle.", "She meets Drew Weissman at the photocopier. The duo of the century."),
          o("care", "Penser aux patients qui en auraient besoin un jour", "Think of the patients who'd need it one day", "Elle disait vouloir « aider les gens ». Ils étaient des milliards.", "She said she wanted to \"help people\". There were billions of them."),
        ),
      },
      {
        year: 2026,
        text: T(
          "Christina Koch fait le tour de la Lune avec Artemis II : aucune femme n'était jamais allée si loin de la Terre.",
          "Christina Koch loops around the Moon on Artemis II: no woman had ever travelled that far from Earth.",
        ),
        ask: {
          q: T("Quel record Christina Koch bat-elle en 2026 ?", "What record does Christina Koch set in 2026?"),
          options: [T("Première femme à voyager jusqu'à la Lune", "First woman to travel to the Moon"), T("Première femme pilote d'avion", "First woman aeroplane pilot"), T("Première femme dans l'espace", "First woman in space")],
          answer: 0,
        },
      },
      {
        year: 2027,
        text: T(
          "Artemis III : pour la première fois, une femme marche sur la Lune. Le monde entier regarde ses premiers pas.",
          "Artemis III: for the first time, a woman walks on the Moon. The whole world watches her first steps.",
        ),
        choice: C(
          T("Elle vous demande d'écrire sa première phrase. Vous proposez…", "She asks you to write her first sentence. You suggest…"),
          o("care", "« Pour toutes celles à qui l'on a dit non. »", "\"For every girl who was told no.\"", "La phrase est imprimée sur les cahiers de millions d'écolières.", "The sentence is printed on millions of schoolgirls' notebooks."),
          o("curious", "« Regardez cette glace : elle a quatre milliards d'années. »", "\"Look at this ice: it's four billion years old.\"", "Une phrase de scientifique. Elle éclate de rire et la garde.", "A scientist's sentence. She laughs and keeps it."),
          o("build", "« Nous sommes venues pour rester. »", "\"We came here to stay.\"", "Le nom du futur camp de base est trouvé.", "The future base camp has its name."),
        ),
      },
      {
        year: 2028,
        text: T(
          "Au Sahel, la majorité des agents de santé communautaires sont des femmes. Avec le médecin de poche, ce sont elles qui font reculer le paludisme.",
          "In the Sahel, most community health workers are women. With the pocket doctor, they are the ones pushing malaria back.",
        ),
      },
      {
        year: 2040,
        text: T(
          "Sur Mars, la capitaine Yara prononce les premiers mots en arabe, en français puis en anglais. Ce jour-là, à Rabat, j'ai donné mon premier cours d'astrophysique devant l'écran géant.",
          "On Mars, Captain Yara speaks the first words in Arabic, French and then English. That day in Rabat, I gave my first astrophysics lecture in front of the giant screen.",
        ),
        choice: C(
          T("Une élève vous dit : « Les sciences, ce n'est pas pour moi. » Vous répondez…", "A pupil tells you: \"Science isn't for me.\" You answer…"),
          o("care", "« Qui t'a dit ça ? Parlons-en. »", "\"Who told you that? Let's talk.\"", "Derrière la phrase, il y avait un professeur découragé. Elle s'inscrit en physique.", "Behind the sentence was a discouraging teacher. She signs up for physics."),
          o("curious", "« Pose-moi la question qui te trotte dans la tête. »", "\"Ask me the question that's on your mind.\"", "« Pourquoi Mars est rouge ? » Une heure plus tard, elle veut tout savoir.", "\"Why is Mars red?\" An hour later, she wants to know everything."),
          o("build", "« Viens construire une fusée au club samedi. »", "\"Come build a rocket at the club on Saturday.\"", "Sa fusée monte à 300 mètres. Elle ne dira plus jamais cette phrase.", "Her rocket climbs 300 metres. She'll never say that sentence again."),
        ),
      },
      {
        year: 2046,
        text: T(
          "40ᵉ Nuit de l'Info : pour la première fois, autant de participantes que de participants. Ce n'est pas une fin, c'est une normalité. Et c'est la plus belle des réussites.",
          "40th Night of Info: for the first time, as many women as men take part. It's not an end point, it's normality. And it's the finest achievement of all.",
        ),
      },
    ],
  },
  {
    id: "south",
    icon: "sun",
    color: "#fbbf24",
    title: T("Soleils du Sud", "Suns of the South"),
    subtitle: T(
      "De l'argent mobile au Kenya au hub de Nouakchott : l'Afrique et le monde arabe qui innovent.",
      "From mobile money in Kenya to the Nouakchott hub: Africa and the Arab world innovating.",
    ),
    guide: { name: T("Moussa", "Moussa"), role: T("ingénieur à Nouakchott, ancien de la Nuit de l'Info, 2046", "engineer in Nouakchott, Night of Info alumnus, 2046") },
    prologue: T(
      "Le vent du désert fait claquer une tente. À l'intérieur, des écrans et du thé à la menthe. Moussa vous sert un verre : « Chez nous, on dit que le premier verre est amer comme la vie. Écoute l'histoire, et choisis avec moi. »",
      "The desert wind snaps at a tent. Inside: screens and mint tea. Moussa pours you a glass: \"Here we say the first glass is bitter like life. Listen to the story, and choose with me.\"",
    ),
    stops: [
      {
        year: 2007,
        text: T(
          "Au Kenya, M-Pesa permet d'envoyer de l'argent par simple SMS, sans compte bancaire. Des millions de familles y gagnent l'accès à une banque… dans un téléphone basique.",
          "In Kenya, M-Pesa lets people send money by simple text message, with no bank account. Millions of families gain banking… on a basic phone.",
        ),
        choice: C(
          T("Votre tante veut envoyer de l'argent au village. Vous…", "Your aunt wants to send money to the village. You…"),
          o("care", "Lui apprenez à utiliser le service", "Teach her to use the service", "Elle devient la référence du quartier. Tout le monde vient la voir.", "She becomes the neighbourhood expert. Everyone comes to see her."),
          o("build", "Ouvrez un point de dépôt dans votre boutique", "Open a cash-in point in your shop", "Votre boutique devient le cœur économique du village.", "Your shop becomes the village's economic heart."),
          o("curious", "Cherchez comment ça marche sans internet", "Find out how it works without internet", "Par SMS et USSD : une technologie simple qui change tout. Leçon retenue.", "Over SMS and USSD: simple tech that changes everything. Lesson learned."),
        ),
      },
      {
        year: 2011,
        text: T(
          "De Tunis au Caire, une génération connectée réclame dignité et liberté. Les réseaux sociaux portent leur voix au monde entier. Les années suivantes seront difficiles, mais la parole a été prise.",
          "From Tunis to Cairo, a connected generation demands dignity and freedom. Social networks carry their voices worldwide. The years that follow will be hard, but they have spoken.",
        ),
      },
      {
        year: 2014,
        text: T(
          "Ebola frappe la Guinée, la Sierra Leone et le Liberia. Des soignants locaux, souvent oubliés des récits, sont en première ligne, et beaucoup y laissent la vie.",
          "Ebola hits Guinea, Sierra Leone and Liberia. Local carers, often left out of the stories, are on the front line, and many lose their lives.",
        ),
      },
      {
        year: 2016,
        text: T(
          "Au Maroc, la centrale solaire Noor Ouarzazate entre en service : des milliers de miroirs dans le désert, l'un des plus grands complexes solaires au monde.",
          "In Morocco, the Noor Ouarzazate solar plant comes online: thousands of mirrors in the desert, one of the world's largest solar complexes.",
        ),
        choice: C(
          T("Le soleil ne manque pas. Que faire de cette énergie ?", "There's plenty of sun. What should be done with this energy?"),
          o("care", "Électrifier d'abord les villages isolés", "Electrify remote villages first", "Une école de l'Atlas a la lumière le soir. Les élèves peuvent réviser.", "A school in the Atlas has light in the evening. Pupils can study."),
          o("build", "Construire une industrie solaire locale", "Build a local solar industry", "Des usines de panneaux ouvrent à Tanger et Tunis. Des milliers d'emplois.", "Panel factories open in Tangier and Tunis. Thousands of jobs."),
          o("curious", "Étudier le stockage pour la nuit", "Research storage for the night", "Les sels fondus gardent la chaleur la nuit. Noor produit même après le coucher du soleil.", "Molten salts keep the heat overnight. Noor produces even after sunset."),
        ),
      },
      {
        year: 2021,
        text: T(
          "La sonde émiratie Hope se met en orbite autour de Mars : la première mission interplanétaire du monde arabe, menée par une équipe très jeune et à forte présence féminine.",
          "The Emirati Hope probe enters orbit around Mars: the Arab world's first interplanetary mission, led by a very young team with many women.",
        ),
        ask: {
          q: T("Comment s'appelle la première sonde arabe envoyée vers Mars ?", "What is the name of the first Arab probe sent to Mars?"),
          options: [T("Hope (Al-Amal)", "Hope (Al-Amal)"), T("Noor", "Noor"), T("Siraj", "Siraj")],
          answer: 0,
        },
      },
      {
        year: 2023,
        text: T(
          "Une thérapie CRISPR est autorisée contre la drépanocytose, maladie qui touche surtout l'Afrique et le Moyen-Orient. Le défi suivant : qu'elle arrive jusqu'ici, à un prix juste.",
          "A CRISPR therapy is approved for sickle-cell disease, which mostly affects Africa and the Middle East. The next challenge: getting it here, at a fair price.",
        ),
      },
      {
        year: 2025,
        text: T(
          "La Nuit de l'Info : l'équipe Siraj (« lampe » en arabe), de l'Institut supérieur du numérique de Nouakchott, remporte le défi national. J'étais dans la salle. On a crié jusqu'au lever du soleil.",
          "The Night of Info: team Siraj (\"lamp\" in Arabic), from Nouakchott's Higher Institute of Digital Technology, wins the national challenge. I was in the room. We cheered until sunrise.",
        ),
        choice: C(
          T("Le lendemain de la victoire, que faites-vous de l'élan ?", "The day after the win, what do you do with the momentum?"),
          o("build", "Créer un club de code dans chaque lycée de la ville", "Start a code club in every high school in town", "Dix ans plus tard, Nouakchott accueille un des plus grands hubs de la Nuit.", "Ten years later, Nouakchott hosts one of the Night's biggest hubs."),
          o("care", "Partager le code et la méthode en arabe et en français", "Share the code and method in Arabic and French", "Des équipes de Dakar à Sousse s'en inspirent l'année suivante.", "Teams from Dakar to Sousse draw on it the next year."),
          o("curious", "Analyser ce qui a fait la différence", "Analyse what made the difference", "Réponse : tester avec de vrais utilisateurs dès 2 h du matin.", "Answer: testing with real users from 2 a.m."),
        ),
      },
      {
        year: 2028,
        text: T(
          "Le médecin de poche parle hassaniya, wolof et tamazight. Ce sont des ingénieurs et des soignants d'ici qui ont entraîné les modèles.",
          "The pocket doctor speaks Hassaniya, Wolof and Tamazight. Engineers and carers from here trained the models.",
        ),
      },
      {
        year: 2039,
        text: T(
          "Un astronaute émirien et une astronaute nigériane embarquent pour Mars. Dans les écoles du continent, on suit le décollage en direct.",
          "An Emirati astronaut and a Nigerian astronaut board for Mars. In schools across the continent, the launch is watched live.",
        ),
      },
      {
        year: 2042,
        text: T(
          "La Grande Muraille verte, de Dakar à Djibouti, atteint ses 100 millions d'hectares. Lancée en 2007, l'année de la première Nuit.",
          "The Great Green Wall, from Dakar to Djibouti, reaches 100 million hectares. Launched in 2007, the year of the first Night.",
        ),
        choice: C(
          T("Votre village reçoit 10 hectares à restaurer. Vous plantez…", "Your village gets 10 hectares to restore. You plant…"),
          o("curious", "Ce que les anciens plantaient avant la sécheresse", "What the elders planted before the drought", "Acacias, jujubiers, mil : la sagesse locale bat les modèles importés.", "Acacias, jujubes, millet: local wisdom beats imported models."),
          o("build", "Un verger de moringa et une coopérative", "A moringa orchard and a cooperative", "Les femmes du village gèrent la coopérative. Les revenus triplent.", "The village women run the cooperative. Income triples."),
          o("care", "D'abord de l'ombre pour l'école", "Shade for the school first", "Les enfants font classe dehors sous les arbres. Le meilleur investissement.", "Children hold class outside under the trees. The best investment."),
        ),
      },
      {
        year: 2046,
        text: T(
          "40ᵉ Nuit. Le hub de Nouakchott compte 600 participants. La lampe allumée en 2025 éclaire maintenant tout un pays. Bois ton troisième verre : il est doux comme la mort, disent les anciens… moi je dis, doux comme l'avenir.",
          "40th Night. The Nouakchott hub has 600 participants. The lamp lit in 2025 now lights a whole country. Drink your third glass: the elders say it's sweet as death… I say it's sweet as the future.",
        ),
      },
    ],
  },
];
