import { T, type Choice, type L, type Trait } from "../types";

/** One option: trait, then label FR/EN, then the guide's reply FR/EN. */
const o = (trait: Trait, lf: string, le: string, rf: string, re: string) => ({ trait, label: T(lf, le), reply: T(rf, re) });
const C = (q: L, ...options: ReturnType<typeof o>[]): Choice => ({ q, options });

export const PROLOGUES: Record<string, L> = {
  machines: T(
    "Une voix douce sort de votre téléphone : « Je m'appelle ADA. Je viens de 2046, et je vais vous raconter comment je suis née. Mais attention : à chaque époque, c'est vous qui déciderez de la suite. »",
    "A soft voice comes from your phone: \"My name is ADA. I come from 2046, and I'll tell you how I was born. But careful: at every era, you decide what happens next.\"",
  ),
  health: T(
    "Une blouse blanche, un badge « Urgences, Tunis, 2046 ». « Je suis Lina. Ma garde commence. Venez avec moi : vous allez voir quarante ans de médecine en une nuit, et vous m'aiderez à choisir. »",
    "A white coat, a badge: \"Emergency, Tunis, 2046\". \"I'm Lina. My shift is starting. Come with me: you'll see forty years of medicine in one night, and you'll help me choose.\"",
  ),
  planet: T(
    "Vous sentez l'odeur du sel. Nour retire son masque de plongée : « L'océan se souvient de tout. Je vais vous montrer ses souvenirs. Et vous me direz ce que vous auriez fait. »",
    "You smell salt. Nour takes off her diving mask: \"The ocean remembers everything. I'll show you its memories. And you'll tell me what you would have done.\"",
  ),
  voices: T(
    "Une rédaction du Caire, la nuit. Samir pose un café devant vous : « Ce soir, on vérifie quarante ans d'histoire. À chaque scoop, je vous demanderai : on publie, on enquête, ou on protège ? »",
    "A Cairo newsroom at night. Samir puts a coffee in front of you: \"Tonight we fact-check forty years of history. At each scoop I'll ask you: do we publish, investigate, or protect?\"",
  ),
  space: T(
    "Le compte à rebours s'arrête. La capitaine Yara vous tend un casque : « Mon carnet de bord commence quand j'avais six ans. Embarquez. Vous serez mon copilote… et mes décisions seront un peu les vôtres. »",
    "The countdown stops. Captain Yara hands you a helmet: \"My logbook starts when I was six. Climb aboard. You'll be my co-pilot… and my decisions will be partly yours.\"",
  ),
  code: T(
    "Un petit robot pixelisé saute sur votre écran : « Salut ! Je suis Pixel. On va hacker le temps, gentiment. À chaque bug de l'histoire, tu choisis le correctif. »",
    "A little pixel robot jumps onto your screen: \"Hi! I'm Pixel. We're going to hack time, nicely. At every bug in history, you pick the fix.\"",
  ),
  nights: T(
    "Hou hou. Une chouette se pose sur votre clavier, à 16h39 précises. « Je suis Noctua. J'ai assisté à toutes les Nuits. Raconte-moi la tienne pendant que je te raconte les miennes. »",
    "Hoo hoo. An owl lands on your keyboard at exactly 16:39. \"I'm Noctua. I've attended every Night. Tell me yours while I tell you mine.\"",
  ),
};

export const STORY_CHOICES: Record<string, Record<number, Choice>> = {
  machines: {
    2006: C(
      T("Hinton est seul contre tous. Que lui dites-vous ?", "Hinton stands alone against everyone. What do you tell him?"),
      o("curious", "« Montrez-moi comment ça marche. »", "\"Show me how it works.\"", "Il sourit et dessine trois couches de neurones sur une serviette. Votre curiosité est son meilleur allié.", "He smiles and draws three layers of neurons on a napkin. Your curiosity is his best ally."),
      o("build", "« Il vous faut plus de puissance de calcul. »", "\"You need more computing power.\"", "Vous avez raison avant tout le monde : six ans plus tard, ce seront des cartes graphiques.", "You're right before anyone else: six years later, it will be graphics cards."),
      o("care", "« Ne lâchez rien, mais pensez aux conséquences. »", "\"Don't give up, but think about the consequences.\"", "Il s'en souviendra. Des années plus tard, il sera l'un des premiers à alerter sur les risques de l'IA.", "He'll remember. Years later he will be one of the first to warn about AI risks."),
    ),
    2016: C(
      T("Le coup 37 vient d'être joué. Lee Sedol quitte la salle. Vous…", "Move 37 has just been played. Lee Sedol leaves the room. You…"),
      o("curious", "Étudiez le coup pendant des heures", "Study the move for hours", "C'est ce qu'ont fait les joueurs de go : ils ont appris de la machine et joué mieux qu'avant.", "That's what go players did: they learned from the machine and played better than before."),
      o("care", "Allez parler à Lee Sedol", "Go and talk to Lee Sedol", "Il gagnera la 4ᵉ partie avec son propre « coup divin », le 78. L'humain n'a pas dit son dernier mot.", "He'll win game 4 with his own \"divine move\", move 78. Humans haven't had their last word."),
      o("build", "Codez votre propre IA de go", "Code your own go AI", "Des projets ouverts comme Leela Zero naîtront ainsi, entraînés par des bénévoles du monde entier.", "Open projects like Leela Zero will be born that way, trained by volunteers worldwide."),
    ),
    2026: C(
      T("Un agent IA vous propose de coder tout votre projet de la Nuit. Vous…", "An AI agent offers to code your entire Night project. You…"),
      o("build", "Acceptez, mais relisez chaque ligne", "Accept, but review every line", "Le bon réflexe : l'agent va vite, vous restez responsable. C'est exactement l'esprit de 2038.", "The right reflex: the agent is fast, you stay responsible. That's exactly the spirit of 2038."),
      o("curious", "Demandez-lui d'expliquer chaque choix", "Ask it to explain each choice", "Vous apprenez plus en une nuit qu'en un semestre. L'IA devient un professeur, pas une béquille.", "You learn more in one night than in a semester. The AI becomes a teacher, not a crutch."),
      o("care", "Codez vous-même la partie accessibilité", "Hand-code the accessibility part yourself", "Vous testez avec un lecteur d'écran et trouvez trois bugs que l'agent n'avait pas vus.", "You test with a screen reader and find three bugs the agent had missed."),
    ),
    2038: C(
      T("Il reste 4 minutes avant 03:14:07. Un système hospitalier n'est pas corrigé. Vous…", "4 minutes left before 03:14:07. A hospital system isn't patched. You…"),
      o("build", "Écrivez le correctif à la main", "Write the patch by hand", "Ligne par ligne, avec un agent qui vérifie derrière vous. Patch déployé à 03:13:52.", "Line by line, with an agent checking behind you. Patch deployed at 03:13:52."),
      o("care", "Faites passer les machines en mode manuel", "Switch the machines to manual mode", "Les infirmières prennent le relais pendant une heure. Aucun patient n'est en danger.", "Nurses take over for an hour. No patient is at risk."),
      o("curious", "Cherchez pourquoi il a été oublié", "Find out why it was forgotten", "Il n'était sur aucun inventaire. Votre enquête lance le grand recensement des logiciels oubliés.", "It wasn't on any inventory. Your investigation starts the great census of forgotten software."),
    ),
    2045: C(
      T("On vous propose de fusionner toutes les IA en une seule super-intelligence. Vous votez…", "You're offered to merge all AIs into one superintelligence. You vote…"),
      o("care", "Non : trop de pouvoir en un seul point", "No: too much power in one place", "La majorité vote comme vous. La Pluralité est née de ce refus.", "The majority votes like you. The Plurality was born from that refusal."),
      o("curious", "Pas avant une expérience contrôlée", "Not before a controlled experiment", "L'expérience montre qu'un ensemble d'IA qui se contredisent fait moins d'erreurs. Fin du débat.", "The experiment shows a set of AIs that challenge each other makes fewer mistakes. Debate over."),
      o("build", "Construisez plutôt des ponts entre elles", "Build bridges between them instead", "Vous inventez des protocoles pour que les IA coopèrent sans fusionner. On les utilise encore.", "You invent protocols so AIs cooperate without merging. They're still in use."),
    ),
  },
  health: {
    2009: C(
      T("Une rumeur dit que le vaccin H1N1 est dangereux. Votre grand-mère infirmière vous demande quoi faire.", "A rumour says the H1N1 vaccine is dangerous. Your nurse grandmother asks what to do."),
      o("curious", "Lire les études avec elle", "Read the studies with her", "Vous trouvez les données ensemble. Elle les expliquera à tout l'hôpital.", "You find the data together. She'll explain it to the whole hospital."),
      o("care", "Écouter les patients inquiets", "Listen to worried patients", "On ne convainc personne en le méprisant. Elle passe la soirée à rassurer, un par un.", "You don't convince anyone by looking down on them. She spends the evening reassuring, one by one."),
      o("build", "Créer une affiche claire pour la salle d'attente", "Make a clear poster for the waiting room", "Trois dessins, cinq phrases. L'affiche restera au mur pendant dix ans.", "Three drawings, five sentences. The poster will stay on the wall for ten years."),
    ),
    2020: C(
      T("Mars 2020. Les hôpitaux saturent. Comment aidez-vous ?", "March 2020. Hospitals are overwhelmed. How do you help?"),
      o("build", "Imprimer des visières en 3D", "3D-print face shields", "Des milliers de makers ont fait pareil. Les soignants s'en souviennent.", "Thousands of makers did the same. Carers remember it."),
      o("care", "Faire les courses des voisins âgés", "Shop for elderly neighbours", "Le plus petit geste, et celui qui a peut-être sauvé le plus de vies.", "The smallest gesture, and maybe the one that saved the most lives."),
      o("curious", "Suivre la recherche sur les vaccins ARN", "Follow mRNA vaccine research", "Vous découvrez Katalin Karikó, trente ans de patience. Elle devient votre héroïne.", "You discover Katalin Karikó, thirty years of patience. She becomes your hero."),
    ),
    2028: C(
      T("Au Sahel, l'IA de poche hésite entre deux diagnostics. Lina vous regarde.", "In the Sahel, the pocket AI hesitates between two diagnoses. Lina looks at you."),
      o("care", "Demander au patient ce qu'il ressent", "Ask the patient how he feels", "Le détail qu'il ajoute tranche le diagnostic. Écouter reste le premier geste médical.", "The detail he adds settles the diagnosis. Listening is still the first medical act."),
      o("curious", "Faire un test sanguin rapide", "Run a quick blood test", "Résultat en 10 minutes. La machine propose, la preuve tranche.", "Result in 10 minutes. The machine proposes, the evidence decides."),
      o("build", "Signaler le cas pour améliorer le modèle", "Report the case to improve the model", "Grâce à des milliers de signalements comme le vôtre, le modèle ne doutera plus l'année suivante.", "Thanks to thousands of reports like yours, the model won't hesitate next year."),
    ),
    2037: C(
      T("Un nouvel antibiotique est découvert. Comment le protéger des résistances ?", "A new antibiotic is discovered. How do you protect it from resistance?"),
      o("care", "Le réserver aux cas graves", "Reserve it for serious cases", "C'est la règle adoptée partout. Il fonctionne encore en 2046.", "That's the rule adopted everywhere. It still works in 2046."),
      o("build", "Le rendre abordable dans tous les pays", "Make it affordable in every country", "Un brevet partagé permet de le produire à Dakar, Tunis et Dacca.", "A shared patent lets it be produced in Dakar, Tunis and Dhaka."),
      o("curious", "Chercher déjà le suivant", "Start looking for the next one", "Les bactéries s'adaptent toujours. Votre labo garde dix ans d'avance.", "Bacteria always adapt. Your lab stays ten years ahead."),
    ),
  },
  planet: {
    2009: C(
      T("Votre équipe de la Nuit doit choisir un projet Green IT.", "Your Night team must pick a Green IT project."),
      o("build", "Une plateforme de dons de vieux PC", "A platform to donate old PCs", "Votre code tourne encore, recopié par trois générations d'étudiants.", "Your code still runs, copied by three generations of students."),
      o("curious", "Mesurer l'énergie d'une page web", "Measure a web page's energy", "Personne ne le faisait en 2009. Vous étiez en avance de dix ans.", "Nobody did that in 2009. You were ten years ahead."),
      o("care", "Une appli pour réparer plutôt que jeter", "An app to repair rather than throw away", "Elle inspirera les repair cafés de 2027.", "It will inspire the repair cafés of 2027."),
    ),
    2018: C(
      T("Greta est assise seule devant le parlement. Vous passez devant. Vous…", "Greta sits alone outside parliament. You walk past. You…"),
      o("care", "Vous asseyez à côté d'elle", "Sit down beside her", "Le lendemain, vous êtes trois. Un an plus tard, des millions.", "The next day there are three of you. A year later, millions."),
      o("curious", "Lui demandez ses sources", "Ask her for her sources", "Elle vous tend le dernier rapport du GIEC. « Écoutez les scientifiques. »", "She hands you the latest IPCC report. \"Listen to the scientists.\""),
      o("build", "Rentrez coder un calculateur d'empreinte", "Go home and code a footprint calculator", "Votre outil sera utilisé dans les lycées de toute l'Europe.", "Your tool will be used in high schools across Europe."),
    ),
    2034: C(
      T("La fusion arrive. Un ministre propose d'arrêter les économies d'énergie. Vous répondez…", "Fusion is coming. A minister proposes ending energy saving. You answer…"),
      o("curious", "« Combien de centrales, et quand ? »", "\"How many plants, and when?\"", "Réponse honnête : pas avant des décennies. La sobriété reste indispensable.", "Honest answer: not for decades. Sufficiency is still essential."),
      o("care", "« Et les pays qui n'en auront pas ? »", "\"And the countries that won't have any?\"", "La question change le débat : on parle enfin de justice énergétique.", "The question changes the debate: we finally talk about energy justice."),
      o("build", "« Investissons dans les réseaux et le stockage »", "\"Let's invest in grids and storage\"", "Sans réseau, aucune énergie n'arrive. Votre proposition est adoptée.", "Without a grid, no energy arrives. Your proposal is adopted."),
    ),
    2040: C(
      T("Le jour même du premier pas sur Mars, l'Arctique perd sa glace. Que mettez-vous en une ?", "On the very day of the first step on Mars, the Arctic loses its ice. What goes on the front page?"),
      o("care", "L'Arctique", "The Arctic", "Le monde regarde Mars, vous lui rappelez la Terre. Le titre fait le tour du monde.", "The world looks at Mars, you remind it of Earth. The headline goes worldwide."),
      o("curious", "Les deux, côte à côte", "Both, side by side", "Deux photos : une planète rouge, une planète bleue. On n'en a qu'une pour vivre.", "Two photos: a red planet, a blue planet. We only have one to live on."),
      o("build", "Mars, avec ce qu'on y apprend pour la Terre", "Mars, with what it teaches us about Earth", "Recycler l'eau, l'air, tout : les technologies martiennes serviront aux villes sèches.", "Recycling water, air, everything: Martian tech will serve dry cities."),
    ),
  },
  voices: {
    2007: C(
      T("Vous filmez un accident avec votre nouveau téléphone. Vous…", "You film an accident with your new phone. You…"),
      o("care", "Rangez le téléphone et aidez", "Put the phone away and help", "Témoigner peut attendre. Aider, non.", "Bearing witness can wait. Helping can't."),
      o("curious", "Envoyez la vidéo à un journaliste", "Send the video to a journalist", "Il vérifie, floute les visages et publie. Le journalisme citoyen est né.", "He checks, blurs faces and publishes. Citizen journalism is born."),
      o("build", "Postez-la tout de suite", "Post it right away", "Elle devient virale… avec le visage d'une victime. Vous apprenez la leçon à vos dépens.", "It goes viral… showing a victim's face. You learn the lesson the hard way."),
    ),
    2013: C(
      T("Après Snowden, votre rédaction doit protéger ses sources. Priorité ?", "After Snowden, your newsroom must protect its sources. Priority?"),
      o("build", "Installer une messagerie chiffrée", "Set up encrypted messaging", "Les lanceurs d'alerte peuvent enfin vous écrire en sécurité.", "Whistleblowers can finally write to you safely."),
      o("care", "Former toute l'équipe", "Train the whole team", "Le maillon faible n'est pas la technique, c'est l'humain pressé.", "The weak link isn't the tech, it's the rushed human."),
      o("curious", "Enquêter sur qui collecte quoi", "Investigate who collects what", "Votre série d'articles change deux lois.", "Your article series changes two laws."),
    ),
    2023: C(
      T("Une photo choc arrive en rédaction. Elle est peut-être générée par IA.", "A shocking photo reaches the newsroom. It may be AI-generated."),
      o("curious", "Chercher l'image d'origine", "Search for the original image", "Recherche inversée : elle n'existait nulle part hier. Faux confirmé.", "Reverse search: it existed nowhere yesterday. Fake confirmed."),
      o("care", "Ne pas publier tant qu'on doute", "Don't publish while in doubt", "Un concurrent publie et s'excuse le lendemain. Vous, non.", "A rival publishes and apologises next day. You don't have to."),
      o("build", "Écrire un article sur comment repérer les faux", "Write a piece on spotting fakes", "C'est votre article le plus lu de l'année.", "It's your most-read article of the year."),
    ),
    2041: C(
      T("Mardi noir. La fausse vidéo de guerre tourne depuis 20 minutes. Vous…", "Black Tuesday. The fake war video has been spreading for 20 minutes. You…"),
      o("curious", "Vérifiez la chaîne de signatures", "Check the signature chain", "Aucune signature. Vous publiez la preuve en 12 minutes.", "No signature. You publish the proof in 12 minutes."),
      o("care", "Appelez la bibliothèque municipale", "Call the city library", "Les bibliothécaires ont déjà trois indices. Ensemble, vous démontez le faux.", "The librarians already have three clues. Together you debunk the fake."),
      o("build", "Lancez une page de suivi en direct", "Launch a live tracking page", "Des millions de lecteurs y trouvent du calme. La panique retombe.", "Millions of readers find calm there. The panic subsides."),
    ),
  },
  space: {
    2006: C(
      T("Six ans, Pluton n'est plus une planète, vous pleurez. Votre mère vous dit…", "Age six, Pluto is no longer a planet, you're crying. Your mother tells you…"),
      o("curious", "« Allons voir pourquoi au planétarium. »", "\"Let's find out why at the planetarium.\"", "Ce jour-là, vous apprenez que la science change d'avis. Et vous l'aimez pour ça.", "That day you learn science changes its mind. And you love it for that."),
      o("care", "« Pluton est toujours là, elle n'a pas changé. »", "\"Pluto is still there, it hasn't changed.\"", "Les mots changent, pas les mondes. Vous ne l'oublierez pas.", "Words change, worlds don't. You won't forget it."),
      o("build", "« Un jour, tu iras la voir de plus près. »", "\"One day you'll go and see it up close.\"", "Vous fabriquez une fusée en carton le soir même.", "You build a cardboard rocket that very evening."),
    ),
    2022: C(
      T("DART approche de l'astéroïde. On vous confie le dernier réglage.", "DART approaches the asteroid. You're given the final adjustment."),
      o("build", "Laissez la navigation autonome viser", "Let autonomous navigation aim", "À 11 millions de km, aucun humain ne pourrait réagir à temps. Impact parfait.", "At 11 million km, no human could react in time. Perfect impact."),
      o("curious", "Gardez une caméra pour filmer l'impact", "Keep a camera to film the impact", "Le petit cubesat italien LICIACube envoie les images du panache.", "The small Italian cubesat LICIACube sends back images of the plume."),
      o("care", "Vérifiez que rien ne menace la Terre après", "Check nothing threatens Earth afterwards", "Les calculs sont formels : aucun risque. Le test pouvait avoir lieu.", "The calculations are clear: no risk. The test could go ahead."),
    ),
    2031: C(
      T("L'ISS va plonger dans le Pacifique. On vous laisse sauver un seul objet.", "The ISS is about to plunge into the Pacific. You may save one object."),
      o("care", "Le carnet de dessins des enfants des astronautes", "The astronauts' children's drawing book", "Trente ans de dessins envoyés là-haut. Il est au musée de 2046.", "Thirty years of drawings sent up there. It's in the 2046 museum."),
      o("curious", "Les échantillons d'expériences", "The experiment samples", "Des bactéries qui ont vécu dix ans en orbite. Les biologistes vous remercient.", "Bacteria that lived ten years in orbit. Biologists thank you."),
      o("build", "Une pièce de la structure, pour la réutiliser", "A structural part, to reuse it", "Elle est intégrée à la station suivante. L'ISS continue, un peu.", "It's built into the next station. The ISS lives on, a little."),
    ),
    2039: C(
      T("Avant le départ pour Mars, vous enregistrez un message pour la Terre. Vous dites…", "Before leaving for Mars, you record a message for Earth. You say…"),
      o("care", "« Prenez soin d'elle pendant notre absence. »", "\"Take care of her while we're gone.\"", "Le message est diffusé dans toutes les écoles le jour de l'atterrissage.", "The message is played in every school on landing day."),
      o("curious", "« Nous revenons avec des réponses. »", "\"We'll come back with answers.\"", "Et peut-être avec des traces de vie. Vous ne le savez pas encore.", "And maybe with traces of life. You don't know it yet."),
      o("build", "« Le prochain équipage, ce sera vous. »", "\"The next crew will be you.\"", "Dix ans plus tard, une élève qui l'a entendu sera astronaute.", "Ten years later, a pupil who heard it will become an astronaut."),
    ),
  },
  code: {
    2008: C(
      T("Satoshi publie le livre blanc de Bitcoin. Pixel te demande : on fait quoi ?", "Satoshi publishes the Bitcoin white paper. Pixel asks: what do we do?"),
      o("curious", "Le lire en entier, ce soir", "Read all of it tonight", "Neuf pages. Tu comprends la blockchain avant tout le monde, et ses limites aussi.", "Nine pages. You understand blockchain before anyone else, and its limits too."),
      o("care", "Se demander combien d'énergie ça va consommer", "Wonder how much energy it will use", "Excellente question. Il faudra quinze ans pour qu'on la prenne au sérieux.", "Excellent question. It will take fifteen years for people to take it seriously."),
      o("build", "Coder un petit portefeuille", "Code a small wallet", "Ton premier projet open source. Trois étoiles sur la forge. C'est un début !", "Your first open-source project. Three stars on the forge. It's a start!"),
    ),
    2018: C(
      T("Ton appli collecte des données inutiles. Le RGPD arrive dans un mois.", "Your app collects useless data. GDPR arrives in a month."),
      o("build", "Supprimer tout ce qui ne sert pas", "Delete everything that's not needed", "Moins de données, moins de risques, et une base trois fois plus légère.", "Less data, less risk, and a database three times lighter."),
      o("care", "Demander leur avis aux utilisateurs", "Ask the users", "Ils te remercient de la question. La confiance, ça se construit.", "They thank you for asking. Trust is something you build."),
      o("curious", "Lire le règlement en entier", "Read the whole regulation", "99 articles. Tu deviens l'expert RGPD de toute l'équipe.", "99 articles. You become the whole team's GDPR expert."),
    ),
    2029: C(
      T("Grand Silence. Le serveur de ton club est tombé. Tu…", "Great Silence. Your club's server is down. You…"),
      o("build", "Montes un réseau maillé avec trois vieux routeurs", "Set up a mesh network with three old routers", "Le quartier communique de nouveau en 4 heures. Pixel est fier de toi.", "The neighbourhood communicates again in 4 hours. Pixel is proud of you."),
      o("care", "Vas aider la mairie avec ta radio", "Go help the town hall with your radio", "Tu relaies les messages des pompiers toute la nuit.", "You relay the firefighters' messages all night."),
      o("curious", "Notes tout ce qui a lâché, et pourquoi", "Note everything that failed, and why", "Ton rapport devient un guide de résilience utilisé dans 40 pays.", "Your report becomes a resilience guide used in 40 countries."),
    ),
    2038: C(
      T("Tu trouves un vieux programme en C de 1994, sans auteur. Tu…", "You find an old 1994 C program, no author. You…"),
      o("care", "Documentes-le pour les suivants", "Document it for whoever comes next", "Tes commentaires sauveront quelqu'un en 2060.", "Your comments will save someone in 2060."),
      o("build", "Le patches et ajoutes des tests", "Patch it and add tests", "Il tourne toujours, maintenant avec 64 bits et 200 tests.", "It still runs, now with 64 bits and 200 tests."),
      o("curious", "Cherches qui l'a écrit", "Find out who wrote it", "Une retraitée de 74 ans. Elle vient expliquer son code en visio. Moment magique.", "A 74-year-old retiree. She explains her code on a video call. Magic moment."),
    ),
  },
  nights: {
    2007: C(
      T("Première Nuit, 3 h du matin. Votre équipe s'endort. Vous…", "First Night, 3 a.m. Your team is falling asleep. You…"),
      o("care", "Faites une pause crêpes pour tout le monde", "Make a pancake break for everyone", "Tradition lancée. On fait encore des crêpes en 2046.", "Tradition launched. There are still pancakes in 2046."),
      o("build", "Codez la dernière fonctionnalité seul", "Code the last feature alone", "Elle marche à 7h58. Le soleil se lève, vous rendez à temps.", "It works at 7:58. The sun rises, you submit on time."),
      o("curious", "Allez voir ce que font les autres équipes", "Go see what other teams are doing", "Vous vous faites des amis pour vingt ans.", "You make friends for twenty years."),
    ),
    2016: C(
      T("Le sujet : aider les réfugiés. Par où commencer ?", "The subject: helping refugees. Where to start?"),
      o("care", "Parler à une association sur place", "Talk to an association on site", "Ils vous disent ce dont ils ont vraiment besoin : une traduction hors ligne.", "They tell you what they really need: offline translation."),
      o("build", "Une carte des services d'accueil", "A map of reception services", "Simple, rapide, utile. Le jury la note parmi les meilleures.", "Simple, fast, useful. The jury ranks it among the best."),
      o("curious", "Étudier les projets existants", "Study existing projects", "Vous évitez de réinventer la roue et contribuez à un projet libre.", "You avoid reinventing the wheel and contribute to a free project."),
    ),
    2026: C(
      T("20ᵉ Nuit. Le sujet du musée apparaît. Votre première idée ?", "20th Night. The museum subject appears. Your first idea?"),
      o("curious", "Une salle par année, avec des sources", "One room per year, with sources", "Hou hou… c'est exactement le musée dans lequel vous êtes.", "Hoo hoo… that's exactly the museum you're standing in."),
      o("build", "Des visites qui racontent une histoire", "Tours that tell a story", "Et vous voilà, en train d'en suivre une.", "And here you are, following one."),
      o("care", "Un musée lisible par tout le monde, en deux langues et accessible", "A museum everyone can read, in two languages and accessible", "Essayez le bouton EN / FR et les réglages d'accessibilité en haut : c'était votre idée.", "Try the FR / EN button and the accessibility settings at the top: that was your idea."),
    ),
    2038: C(
      T("La Nuit du Grand Patch se tient en janvier. Vous rejoignez…", "The Night of the Great Patch is held in January. You join…"),
      o("build", "L'équipe des pompes à eau", "The water-pump team", "Une ville entière garde l'eau courante grâce à vous.", "A whole city keeps running water thanks to you."),
      o("care", "La hotline pour les petites associations", "The hotline for small associations", "Personne n'y pensait. 3 000 associations sauvées.", "Nobody had thought of them. 3,000 associations saved."),
      o("curious", "L'équipe qui cartographie le vieux code", "The team mapping old code", "Votre carte devient le premier atlas du code mondial.", "Your map becomes the first atlas of the world's code."),
    ),
    2046: C(
      T("40ᵉ Nuit. On vous invite à lancer le top départ. Vous dites…", "40th Night. You're invited to give the starting signal. You say…"),
      o("curious", "« Posez des questions que personne n'a posées. »", "\"Ask questions no one has asked.\"", "Six mille têtes se penchent sur leurs claviers.", "Six thousand heads bend over their keyboards."),
      o("care", "« Codez pour quelqu'un que vous ne rencontrerez jamais. »", "\"Code for someone you'll never meet.\"", "La phrase est gravée au-dessus de la porte du hub lunaire.", "The sentence is engraved above the lunar hub's door."),
      o("build", "« Jusqu'au lever du soleil ! »", "\"Until sunrise!\"", "Le cri historique, depuis 2007. La salle explose.", "The historic cry, since 2007. The room erupts."),
    ),
  },
};
