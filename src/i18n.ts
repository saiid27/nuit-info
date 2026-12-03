import type { L, Lang } from "./types";
import { T } from "./types";

export const LANGS: { id: Lang; label: string; short: string }[] = [
  { id: "fr", label: "Français", short: "FR" },
  { id: "en", label: "English", short: "EN" },
  { id: "ar", label: "العربية", short: "ع" },
];

export const tr = (s: L, lang: Lang) => s[lang];

const MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MONTHS_AR = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];

/** Exhibit dates are written in French ("12 décembre 2015", "avril–août 2007"); translate month names. */
export function formatDate(s: string, lang: Lang) {
  if (lang === "fr") return s;
  const names = lang === "en" ? MONTHS_EN : MONTHS_AR;
  let out = s.replace(/1ᵉʳ/g, "1").replace(/ & /g, lang === "en" ? " & " : " و");
  MONTHS.forEach((m, i) => (out = out.replace(new RegExp(m, "g"), names[i])));
  if (lang === "en") out = out.replace(/(\d{1,2}) ([A-Z][a-z]+) (\d{4})/g, "$2 $1, $3");
  return out;
}

/** Night times are stored as published by the Night ("6 déc. 16h37 → 7 déc. 8h00"); render them per language. */
export function formatNight(s: string, lang: Lang) {
  if (lang === "fr") return s;
  const month = lang === "en" ? "Dec" : "ديسمبر";
  return s
    .replace(/1ᵉʳ/g, "1")
    .replace(/(\d{1,2}) déc\./g, lang === "en" ? `${month} $1` : `$1 ${month}`)
    .replace(/(\d{1,2})h(\d{2})/g, "$1:$2")
    .replace("→", lang === "ar" ? "←" : "→");
}

export const UI = {
  brand: T("Le Musée des Nuits", "The Museum of Nights", "متحف الليالي"),
  brandSub: T(
    "Musée des réussites de l'Humanité · 2006–2046",
    "Museum of Humanity's Achievements · 2006–2046",
    "متحف إنجازات البشرية · 2006–2046",
  ),
  skip: T("Aller au contenu", "Skip to content", "انتقل إلى المحتوى"),
  navHall: T("Hall", "Hall", "البهو"),
  navVoyage: T("Le Voyage", "The Journey", "الرحلة"),
  navMap: T("Plan du musée", "Museum map", "خريطة المتحف"),
  navTours: T("Visites", "Tours", "الجولات"),
  navAbout: T("À propos", "About", "حول المتحف"),
  settings: T("Paramètres", "Settings", "الإعدادات"),
  language: T("Langue", "Language", "اللغة"),
  motion: T("Animations", "Animations", "الحركة"),
  motionOn: T("Activées", "On", "مفعّلة"),
  motionOff: T("Réduites", "Reduced", "مخفّضة"),
  contrast: T("Contraste élevé", "High contrast", "تباين عالٍ"),
  textSize: T("Taille du texte", "Text size", "حجم النص"),
  close: T("Fermer", "Close", "إغلاق"),
  on: T("Oui", "On", "نعم"),
  off: T("Non", "Off", "لا"),

  memory: T("Mémoire du futur", "Memory of the future", "ذاكرة المستقبل"),
  memoryHelp: T(
    "Vos souvenirs du futur s'effacent. Chaque salle visitée en sauve un fragment.",
    "Your memories of the future are fading. Every room you visit saves a fragment.",
    "ذكرياتك عن المستقبل تتلاشى. كل قاعة تزورها تنقذ جزءًا منها.",
  ),
  fragmentSaved: T("Fragment sauvé", "Fragment saved", "تم إنقاذ جزء"),

  // Hall
  hallKicker: T("Nuit du 3 au 4 décembre 2026 · 20ᵉ édition", "Night of 3–4 December 2026 · 20th edition", "ليلة 3–4 ديسمبر 2026 · الدورة العشرون"),
  hallTitle: T("Vous revenez de 2046.", "You just came back from 2046.", "لقد عدتَ للتوّ من عام 2046."),
  hallLead: T(
    "Un prompt tapé au hasard dans une IA obscure vous a projeté vingt ans dans le futur. Là-bas, l'Humanité a trouvé un moyen de vivre intelligemment. Vous êtes revenu avec une seule mission : bâtir ce musée avant que vos souvenirs ne s'effacent.",
    "A random prompt typed into an obscure AI threw you twenty years into the future. Out there, humanity had found a way to live wisely. You came back with one mission: build this museum before your memories fade.",
    "أمرٌ كُتب عشوائيًا في ذكاء اصطناعي غامض قذف بك عشرين عامًا نحو المستقبل. هناك، وجدت البشرية طريقة لتعيش بحكمة. عدتَ بمهمة واحدة: أن تبني هذا المتحف قبل أن تتلاشى ذكرياتك.",
  ),
  promptLabel: T("Le prompt qui a tout déclenché", "The prompt that started it all", "الأمر الذي أطلق كل شيء"),
  promptText: T(
    "> montre-moi ce que l'humanité aura réussi en 2046",
    "> show me what humanity will have achieved by 2046",
    "> أرِني ما ستكون البشرية قد حققته في 2046",
  ),
  enter: T("Entrer dans le musée", "Enter the museum", "ادخل المتحف"),
  startTour: T("Choisir une visite guidée", "Pick a guided tour", "اختر جولة مرشدة"),
  wingPast: T("Aile des Archives", "Archive Wing", "جناح الأرشيف"),
  wingPastSub: T(
    "2006 → 2026 · vingt et une salles, vingt et une années réelles, de la veille de la première Nuit à la vingtième.",
    "2006 → 2026 · twenty-one rooms, twenty-one real years, from the eve of the first Night to the twentieth.",
    "2006 ← 2026 · إحدى وعشرون قاعة لواحد وعشرين عامًا حقيقيًا، من عشية الليلة الأولى إلى الليلة العشرين.",
  ),
  wingFuture: T("Aile des Souvenirs du Futur", "Wing of Future Memories", "جناح ذكريات المستقبل"),
  wingFutureSub: T(
    "2027 → 2046 · vingt salles reconstituées de mémoire. Plausibles… avec quelques surprises.",
    "2027 → 2046 · twenty rooms rebuilt from memory. Plausible… with a few surprises.",
    "2027 ← 2046 · عشرون قاعة أُعيد بناؤها من الذاكرة. ممكنة الحدوث… مع بعض المفاجآت.",
  ),
  howTo: T("Comment visiter", "How to visit", "كيف تزور المتحف"),
  how1: T("Flânez de salle en salle, une par année.", "Wander room to room, one per year.", "تجوّل من قاعة إلى أخرى، قاعة لكل عام."),
  how2: T("Suivez une visite thématique à travers 40 ans.", "Follow a themed tour across 40 years.", "اتبع جولة موضوعية عبر 40 عامًا."),
  how3: T("Touchez les objets : chaque salle cache une expérience.", "Touch the objects: every room hides an experience.", "المس المعروضات: كل قاعة تُخفي تجربة."),
  stats: T("Le musée en chiffres", "The museum in numbers", "المتحف بالأرقام"),
  statRooms: T("salles", "rooms", "قاعة"),
  statTours: T("visites guidées", "guided tours", "جولات مرشدة"),
  statNights: T("Nuits de l'Info", "Nights of Info", "ليلة للمعلوماتية"),
  statLangs: T("langues", "languages", "لغات"),

  // Map
  mapTitle: T("Plan du musée", "Museum map", "خريطة المتحف"),
  mapLead: T(
    "Quarante et une portes, une par année. Les salles visitées s'illuminent ; le portail de 2026 relie les deux ailes.",
    "Forty-one doors, one per year. Visited rooms light up; the 2026 portal joins the two wings.",
    "واحد وأربعون بابًا، باب لكل عام. القاعات التي زرتها تُضيء؛ وبوابة 2026 تربط الجناحين.",
  ),
  visited: T("visitée", "visited", "تمت زيارتها"),
  portal: T("Portail 2026", "2026 Portal", "بوابة 2026"),

  // Room
  room: T("Salle", "Room", "قاعة"),
  prevRoom: T("Salle précédente", "Previous room", "القاعة السابقة"),
  nextRoom: T("Salle suivante", "Next room", "القاعة التالية"),
  backMap: T("Retour au plan", "Back to map", "العودة إلى الخريطة"),
  curator: T("Le mot du conservateur", "Curator's note", "كلمة أمين المتحف"),
  exhibits: T("Les œuvres", "The exhibits", "المعروضات"),
  interactive: T("Objet interactif", "Interactive object", "معروض تفاعلي"),
  n2iCorner: T("Coin de la Nuit", "Night's Corner", "ركن الليلة"),
  n2iEdition: T("édition", "edition", "الدورة"),
  n2iSubject: T("Sujet national", "National subject", "الموضوع الوطني"),
  n2iNight: T("Du coucher au lever du soleil", "Sunset to sunrise", "من الغروب إلى الشروق"),
  n2iPartners: T("Partenaires et lanceurs de défis", "Partners and challenge sponsors", "الشركاء وأصحاب التحديات"),
  n2iWinner: T("Lauréat du défi national", "National challenge winner", "الفائز بالتحدي الوطني"),
  n2iFictional: T("Édition future, souvenir reconstitué", "Future edition, reconstructed memory", "دورة مستقبلية، ذكرى مُعاد بناؤها"),
  participants: T("participants", "participants", "مشارك"),
  teams: T("équipes", "teams", "فريق"),
  hubs: T("sites", "hubs", "موقع"),
  schools: T("écoles", "schools", "مدرسة"),
  challenges: T("défis", "challenges", "تحدٍّ"),
  partnersN: T("partenaires", "partners", "شريك"),
  sources: T("Sources", "Sources", "المصادر"),
  twist: T("Souvenir instable", "Unstable memory", "ذكرى غير مستقرة"),
  twistHelp: T(
    "Ce souvenir ne colle à aucune prévision. Et pourtant, vous l'avez vu.",
    "This memory fits no forecast. And yet, you saw it.",
    "هذه الذكرى لا تطابق أي توقّع. ومع ذلك، رأيتها بعينيك.",
  ),
  futureBadge: T("Souvenir du futur, hypothèse plausible", "Future memory, plausible hypothesis", "ذكرى من المستقبل، فرضية ممكنة"),
  pastBadge: T("Archive, faits vérifiables", "Archive, verifiable facts", "أرشيف، وقائع يمكن التحقق منها"),
  kinds: {
    ai: T("Intelligence artificielle", "Artificial intelligence", "الذكاء الاصطناعي"),
    tech: T("Technologie", "Technology", "التقنية"),
    science: T("Science", "Science", "العلوم"),
    space: T("Espace", "Space", "الفضاء"),
    health: T("Santé", "Health", "الصحة"),
    planet: T("Planète", "Planet", "الكوكب"),
    society: T("Monde & société", "World & society", "العالم والمجتمع"),
    culture: T("Culture", "Culture", "الثقافة"),
  },

  // Artifacts
  check: T("Valider", "Check", "تحقّق"),
  correct: T("Exact !", "Correct!", "صحيح!"),
  wrong: T("Pas tout à fait…", "Not quite…", "ليس تمامًا…"),
  tryAgain: T("Réessayer", "Try again", "حاول مجددًا"),
  replay: T("Rejouer", "Replay", "أعد التشغيل"),
  flipHint: T("Retournez les cartes", "Flip the cards", "اقلب البطاقات"),
  dragHint: T("Faites glisser le curseur", "Drag the slider", "اسحب المؤشر"),
  send: T("Envoyer", "Send", "إرسال"),

  // Tours
  toursTitle: T("Visites guidées à travers 40 ans", "Guided tours across 40 years", "جولات مرشدة عبر 40 عامًا"),
  toursLead: T(
    "Chaque visite est une histoire interactive qui traverse le temps de 2006 à 2046. Votre guide vous raconte sa vie et, aux moments clés, c'est vous qui décidez. Vos choix dessinent votre profil : Explorateur·rice, Gardien·ne ou Bâtisseur·se, et changent la fin de l'histoire.",
    "Every tour is an interactive story crossing time from 2006 to 2046. Your guide tells you their life and, at key moments, you decide. Your choices draw your profile (Explorer, Guardian or Builder) and change the ending.",
    "كل جولة قصة تفاعلية تعبر الزمن من 2006 إلى 2046. يحكي لك مرشدك حياته، وفي اللحظات الحاسمة أنت من يقرر. ترسم اختياراتك ملفك: مستكشف أو حارس أو بانٍ، وتغيّر نهاية القصة.",
  ),
  stops: T("étapes", "stops", "محطة"),
  begin: T("Commencer la visite", "Start the tour", "ابدأ الجولة"),
  next: T("Suivant", "Next", "التالي"),
  prev: T("Précédent", "Previous", "السابق"),
  quit: T("Quitter la visite", "Leave tour", "مغادرة الجولة"),
  openRoom: T("Entrer dans la salle", "Enter the room", "ادخل القاعة"),
  crystals: T("cristaux de mémoire", "memory crystals", "بلّورات الذاكرة"),
  guideAsks: T("Votre guide vous demande", "Your guide asks", "مرشدك يسألك"),
  tourEnd: T("Fin de la visite", "End of the tour", "نهاية الجولة"),
  tourEndLead: T(
    "Vous avez traversé quarante ans. Ce souvenir ne s'effacera plus.",
    "You crossed forty years. This memory will not fade again.",
    "لقد عبرتَ أربعين عامًا. هذه الذكرى لن تتلاشى بعد الآن.",
  ),
  ticket: T("Billet souvenir", "Souvenir ticket", "تذكرة تذكارية"),
  otherTour: T("Une autre visite", "Another tour", "جولة أخرى"),
  timeJump: T("Saut temporel", "Time jump", "قفزة زمنية"),
  keyboard: T("Astuce : flèches ← → pour avancer", "Tip: ← → arrow keys to move", "تلميح: استخدم الأسهم ← → للتنقل"),

  // Finale
  buildTitle: T("Et maintenant, à vous de construire 2046", "Now it's your turn to build 2046", "والآن، حان دورك لبناء 2046"),
  buildLead: T(
    "Le futur que vous avez aperçu n'est écrit nulle part. Il dépend de ce que des Nuitudiants, comme vous, coderont cette nuit et toutes les suivantes.",
    "The future you glimpsed is written nowhere. It depends on what Nuitudiants like you code tonight and every night after.",
    "المستقبل الذي لمحته ليس مكتوبًا في أي مكان. إنه يعتمد على ما سيبرمجه طلاب الليلة مثلك، هذه الليلة وكل ليلة بعدها.",
  ),
  pledgePh: T("Ma promesse pour 2046…", "My pledge for 2046…", "وعدي لعام 2046…"),
  pledgeBtn: T("Graver dans la mémoire", "Engrave in memory", "انقش في الذاكرة"),
  pledgeSaved: T("Gravé. Revenez en 2046 pour vérifier.", "Engraved. Come back in 2046 to check.", "تم النقش. عد في 2046 لتتحقق."),

  // About
  aboutTitle: T("À propos du musée", "About the museum", "حول المتحف"),
  notFound: T("Cette salle n'existe pas… encore.", "This room doesn't exist… yet.", "هذه القاعة غير موجودة… بعد."),
};
