import type { L, Lang } from "./types";
import { T } from "./types";

export const LANGS: { id: Lang; label: string; short: string }[] = [
  { id: "fr", label: "Français", short: "FR" },
  { id: "en", label: "English", short: "EN" },
];

export const tr = (s: L, lang: Lang) => s[lang];

const MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Exhibit dates are written in French ("12 décembre 2015", "avril–août 2007"); translate month names. */
export function formatDate(s: string, lang: Lang) {
  if (lang === "fr") return s;
  let out = s.replace(/1ᵉʳ/g, "1");
  MONTHS.forEach((m, i) => (out = out.replace(new RegExp(m, "g"), MONTHS_EN[i])));
  out = out.replace(/(\d{1,2}) ([A-Z][a-z]+) (\d{4})/g, "$2 $1, $3");
  return out;
}

/** Night times are stored as published by the Night ("6 déc. 16h37 → 7 déc. 8h00"); render them per language. */
export function formatNight(s: string, lang: Lang) {
  if (lang === "fr") return s;
  const month = "Dec";
  return s
    .replace(/1ᵉʳ/g, "1")
    .replace(/(\d{1,2}) déc\./g, `${month} $1`)
    .replace(/(\d{1,2})h(\d{2})/g, "$1:$2");
}

export const UI = {
  brand: T("Le Musée des Nuits", "The Museum of Nights"),
  brandSub: T(
    "Musée des réussites de l'Humanité · 2006–2046",
    "Museum of Humanity's Achievements · 2006–2046",
  ),
  skip: T("Aller au contenu", "Skip to content"),
  navHall: T("Hall", "Hall"),
  navVoyage: T("Le Voyage", "The Journey"),
  navMap: T("Plan du musée", "Museum map"),
  navTours: T("Visites", "Tours"),
  navAbout: T("À propos", "About"),
  settings: T("Paramètres", "Settings"),
  language: T("Langue", "Language"),
  motion: T("Animations", "Animations"),
  motionOn: T("Activées", "On"),
  motionOff: T("Réduites", "Reduced"),
  contrast: T("Contraste élevé", "High contrast"),
  textSize: T("Taille du texte", "Text size"),
  close: T("Fermer", "Close"),
  on: T("Oui", "On"),
  off: T("Non", "Off"),

  memory: T("Mémoire du futur", "Memory of the future"),
  memoryHelp: T(
    "Vos souvenirs du futur s'effacent. Chaque salle visitée en sauve un fragment.",
    "Your memories of the future are fading. Every room you visit saves a fragment.",
  ),
  fragmentSaved: T("Fragment sauvé", "Fragment saved"),

  // Hall
  hallKicker: T("Nuit du 3 au 4 décembre 2026 · 20ᵉ édition", "Night of 3–4 December 2026 · 20th edition"),
  hallTitle: T("Vous revenez de 2046.", "You just came back from 2046."),
  hallLead: T(
    "Un prompt tapé au hasard dans une IA obscure vous a projeté vingt ans dans le futur. Là-bas, l'Humanité a trouvé un moyen de vivre intelligemment. Vous êtes revenu avec une seule mission : bâtir ce musée avant que vos souvenirs ne s'effacent.",
    "A random prompt typed into an obscure AI threw you twenty years into the future. Out there, humanity had found a way to live wisely. You came back with one mission: build this museum before your memories fade.",
  ),
  promptLabel: T("Le prompt qui a tout déclenché", "The prompt that started it all"),
  promptText: T(
    "> montre-moi ce que l'humanité aura réussi en 2046",
    "> show me what humanity will have achieved by 2046",
  ),
  enter: T("Entrer dans le musée", "Enter the museum"),
  startTour: T("Choisir une visite guidée", "Pick a guided tour"),
  wingPast: T("Aile des Archives", "Archive Wing"),
  wingPastSub: T(
    "2006 → 2026 · vingt et une salles, vingt et une années réelles, de la veille de la première Nuit à la vingtième.",
    "2006 → 2026 · twenty-one rooms, twenty-one real years, from the eve of the first Night to the twentieth.",
  ),
  wingFuture: T("Aile des Souvenirs du Futur", "Wing of Future Memories"),
  wingFutureSub: T(
    "2027 → 2046 · vingt salles reconstituées de mémoire. Plausibles… avec quelques surprises.",
    "2027 → 2046 · twenty rooms rebuilt from memory. Plausible… with a few surprises.",
  ),
  howTo: T("Comment visiter", "How to visit"),
  how1: T("Flânez de salle en salle, une par année.", "Wander room to room, one per year."),
  how2: T("Suivez une visite thématique à travers 40 ans.", "Follow a themed tour across 40 years."),
  how3: T("Touchez les objets : chaque salle cache une expérience.", "Touch the objects: every room hides an experience."),
  stats: T("Le musée en chiffres", "The museum in numbers"),
  statRooms: T("salles", "rooms"),
  statTours: T("visites guidées", "guided tours"),
  statNights: T("Nuits de l'Info", "Nights of Info"),
  statLangs: T("langues", "languages"),

  // Map
  mapTitle: T("Plan du musée", "Museum map"),
  mapLead: T(
    "Quarante et une portes, une par année. Les salles visitées s'illuminent ; le portail de 2026 relie les deux ailes.",
    "Forty-one doors, one per year. Visited rooms light up; the 2026 portal joins the two wings.",
  ),
  visited: T("visitée", "visited"),
  portal: T("Portail 2026", "2026 Portal"),

  // Room
  room: T("Salle", "Room"),
  prevRoom: T("Salle précédente", "Previous room"),
  nextRoom: T("Salle suivante", "Next room"),
  backMap: T("Retour au plan", "Back to map"),
  curator: T("Le mot du conservateur", "Curator's note"),
  exhibits: T("Les œuvres", "The exhibits"),
  interactive: T("Objet interactif", "Interactive object"),
  n2iCorner: T("Coin de la Nuit", "Night's Corner"),
  n2iEdition: T("édition", "edition"),
  n2iSubject: T("Sujet national", "National subject"),
  n2iNight: T("Du coucher au lever du soleil", "Sunset to sunrise"),
  n2iPartners: T("Partenaires et lanceurs de défis", "Partners and challenge sponsors"),
  n2iWinner: T("Lauréat du défi national", "National challenge winner"),
  n2iFictional: T("Édition future, souvenir reconstitué", "Future edition, reconstructed memory"),
  participants: T("participants", "participants"),
  teams: T("équipes", "teams"),
  hubs: T("sites", "hubs"),
  schools: T("écoles", "schools"),
  challenges: T("défis", "challenges"),
  partnersN: T("partenaires", "partners"),
  sources: T("Sources", "Sources"),
  twist: T("Souvenir instable", "Unstable memory"),
  twistHelp: T(
    "Ce souvenir ne colle à aucune prévision. Et pourtant, vous l'avez vu.",
    "This memory fits no forecast. And yet, you saw it.",
  ),
  futureBadge: T("Souvenir du futur, hypothèse plausible", "Future memory, plausible hypothesis"),
  pastBadge: T("Archive, faits vérifiables", "Archive, verifiable facts"),
  kinds: {
    ai: T("Intelligence artificielle", "Artificial intelligence"),
    tech: T("Technologie", "Technology"),
    science: T("Science", "Science"),
    space: T("Espace", "Space"),
    health: T("Santé", "Health"),
    planet: T("Planète", "Planet"),
    society: T("Monde & société", "World & society"),
    culture: T("Culture", "Culture"),
  },

  // Artifacts
  check: T("Valider", "Check"),
  correct: T("Exact !", "Correct!"),
  wrong: T("Pas tout à fait…", "Not quite…"),
  tryAgain: T("Réessayer", "Try again"),
  replay: T("Rejouer", "Replay"),
  flipHint: T("Retournez les cartes", "Flip the cards"),
  dragHint: T("Faites glisser le curseur", "Drag the slider"),
  send: T("Envoyer", "Send"),

  // Tours
  toursTitle: T("Visites guidées à travers 40 ans", "Guided tours across 40 years"),
  toursLead: T(
    "Chaque visite est une histoire interactive qui traverse le temps de 2006 à 2046. Votre guide vous raconte sa vie et, aux moments clés, c'est vous qui décidez. Vos choix dessinent votre profil : Explorateur·rice, Gardien·ne ou Bâtisseur·se, et changent la fin de l'histoire.",
    "Every tour is an interactive story crossing time from 2006 to 2046. Your guide tells you their life and, at key moments, you decide. Your choices draw your profile (Explorer, Guardian or Builder) and change the ending.",
  ),
  stops: T("étapes", "stops"),
  begin: T("Commencer la visite", "Start the tour"),
  next: T("Suivant", "Next"),
  prev: T("Précédent", "Previous"),
  quit: T("Quitter la visite", "Leave tour"),
  openRoom: T("Entrer dans la salle", "Enter the room"),
  crystals: T("cristaux de mémoire", "memory crystals"),
  guideAsks: T("Votre guide vous demande", "Your guide asks"),
  tourEnd: T("Fin de la visite", "End of the tour"),
  tourEndLead: T(
    "Vous avez traversé quarante ans. Ce souvenir ne s'effacera plus.",
    "You crossed forty years. This memory will not fade again.",
  ),
  ticket: T("Billet souvenir", "Souvenir ticket"),
  otherTour: T("Une autre visite", "Another tour"),
  timeJump: T("Saut temporel", "Time jump"),
  keyboard: T("Astuce : flèches ← → pour avancer", "Tip: ← → arrow keys to move"),

  // Finale
  buildTitle: T("Et maintenant, à vous de construire 2046", "Now it's your turn to build 2046"),
  buildLead: T(
    "Le futur que vous avez aperçu n'est écrit nulle part. Il dépend de ce que des Nuitudiants, comme vous, coderont cette nuit et toutes les suivantes.",
    "The future you glimpsed is written nowhere. It depends on what Nuitudiants like you code tonight and every night after.",
  ),
  pledgePh: T("Ma promesse pour 2046…", "My pledge for 2046…"),
  pledgeBtn: T("Graver dans la mémoire", "Engrave in memory"),
  pledgeSaved: T("Gravé. Revenez en 2046 pour vérifier.", "Engraved. Come back in 2046 to check."),

  // About
  aboutTitle: T("À propos du musée", "About the museum"),
  notFound: T("Cette salle n'existe pas… encore.", "This room doesn't exist… yet."),
};
