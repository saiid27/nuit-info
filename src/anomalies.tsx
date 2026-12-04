import type { ReactNode } from "react";
import { T, type L } from "./types";
import { useApp } from "./state";
import { emit } from "./events";

/**
 * "Bug dans la matrice": memories of the future are leaking into the archive.
 * Each anomaly is a discreet element hidden in the museum. Clicking it files it in the dossier.
 */
export type AnomalyDef = { id: string; where: L; clue: L; reveal: L };

export const ANOMALIES: AnomalyDef[] = [
  {
    id: "5g",
    where: T("Salle 2007, objet interactif", "Room 2007, interactive object"),
    clue: T(
      "Un téléphone de 2007 capte un réseau qui n'existera que douze ans plus tard.",
      "A 2007 phone picks up a network that won't exist for another twelve years.",
    ),
    reveal: T(
      "La barre d'état du premier iPhone affiche « 5G ». La 5G n'a été déployée qu'en 2019. Votre mémoire du futur a contaminé l'écran.",
      "The first iPhone's status bar shows \"5G\". 5G was only rolled out in 2019. Your memory of the future contaminated the screen.",
    ),
  },
  {
    id: "mistral",
    where: T("Salle 2012, Coin de la Nuit", "Room 2012, Night's Corner"),
    clue: T(
      "En 2012, l'un des partenaires de la Nuit n'avait pas encore été fondé. Il naîtra à Paris, onze ans plus tard.",
      "In 2012, one of the Night's partners hadn't been founded yet. It will be born in Paris, eleven years later.",
    ),
    reveal: T(
      "« Mistral AI » figure parmi les partenaires de 2012. L'entreprise a été fondée en 2023 (salle 2023). Un nom glissé d'une autre époque.",
      "\"Mistral AI\" appears among the 2012 partners. The company was founded in 2023 (room 2023). A name slipped in from another era.",
    ),
  },
  {
    id: "2o2o",
    where: T("Hall, ruban du temps", "Hall, time ribbon"),
    clue: T(
      "Dans le ruban du Hall, une année est écrite avec une lettre à la place d'un chiffre. Comparez les zéros.",
      "In the Hall's ribbon, one year is written with a letter instead of a digit. Compare the zeros.",
    ),
    reveal: T(
      "La porte de 2020 affiche « 2O2O » : deux lettres O à la place des zéros. L'année du confinement est la seule qui n'est pas tout à fait réelle.",
      "The 2020 door reads \"2O2O\": two letter Os instead of zeros. The lockdown year is the only one that isn't quite real.",
    ),
  },
  {
    id: "mirror",
    where: T("Salle 2041, grand chiffre en fond", "Room 2041, large background number"),
    clue: T(
      "Dans la salle où la vérité s'effondre, le décor ment sur sa propre date.",
      "In the room where truth collapses, the backdrop lies about its own date.",
    ),
    reveal: T(
      "Derrière le titre, l'année affichée est « 2014 » au lieu de 2041 : les chiffres ont été inversés, comme une fausse vidéo inverse le réel.",
      "Behind the title, the year shown is \"2014\" instead of 2041: the digits are swapped, just as a fake video flips reality.",
    ),
  },
  {
    id: "meter",
    where: T("Salle 2029, mémoire du futur", "Room 2029, memory meter"),
    clue: T(
      "Pendant la tempête solaire, quelque chose dans l'en-tête recule au lieu d'avancer.",
      "During the solar storm, something in the header goes backwards instead of forwards.",
    ),
    reveal: T(
      "Dans la salle du Grand Silence, la jauge « Mémoire du futur » perd des points. La tempête efface aussi vos souvenirs.",
      "In the Great Silence room, the \"Memory of the future\" meter loses points. The storm erases your memories too.",
    ),
  },
  {
    id: "missing03",
    where: T("Page « À propos », la méthode", "\"About\" page, the method"),
    clue: T(
      "La méthode du musée saute une étape. Comptez.",
      "The museum's method skips a step. Count.",
    ),
    reveal: T(
      "Les cartes de méthode sont numérotées 01, 02… 04. Il manque la 03 : un souvenir effacé, celui qui expliquerait comment vous êtes revenu.",
      "The method cards are numbered 01, 02… 04. Number 03 is missing: an erased memory, the one that would explain how you came back.",
    ),
  },
  {
    id: "footer",
    where: T("Pied de page, dans l'aile du futur", "Footer, in the future wing"),
    clue: T(
      "Dans l'aile du futur, le musée ne se souvient plus de l'année où il a été construit.",
      "In the future wing, the museum no longer remembers the year it was built.",
    ),
    reveal: T(
      "Dans les salles 2027 à 2046, le pied de page dit « Conçu pendant la Nuit de l'Info 2046 ». Le musée croit déjà être dans le futur.",
      "In rooms 2027 to 2046, the footer says \"Built during the Night of Info 2046\". The museum already believes it is in the future.",
    ),
  },
  {
    id: "2047",
    where: T("Visites, frise du lecteur", "Tours, player timeline"),
    clue: T(
      "Sur la frise d'une visite, un point existe au-delà de la dernière salle du musée.",
      "On a tour's timeline, one dot exists beyond the museum's last room.",
    ),
    reveal: T(
      "Un point pâle se trouve après 2046, en 2047. Ce souvenir n'est pas encore écrit… c'est peut-être à vous de l'écrire.",
      "A faint dot sits after 2046, in 2047. This memory isn't written yet… maybe it's yours to write.",
    ),
  },
  {
    id: "falsememory",
    where: T("Dernière étape d'une visite-histoire", "Last stop of a story tour"),
    clue: T(
      "À la fin d'une histoire, votre guide se souvient de vous… un peu trop bien. Relisez votre carnet de route.",
      "At the end of a story, your guide remembers you… a little too well. Reread your logbook.",
    ),
    reveal: T(
      "À la dernière étape, le guide cite une phrase que vous « lui avez dite » des années plus tôt. Vérifiez le carnet : vous aviez choisi une autre réponse. C'est un faux souvenir, glissé par la matrice.",
      "At the last stop, the guide quotes something you \"told them\" years earlier. Check the logbook: you chose a different answer. It's a false memory planted by the matrix.",
    ),
  },
];

/** Wraps a discreet element: clicking or pressing Enter on it files the anomaly. */
export function Anomaly({ id, children, className = "", label }: { id: string; children: ReactNode; className?: string; label?: string }) {
  const { findAnomaly, anomalies } = useApp();
  const found = anomalies.includes(id);
  const hit = () => {
    if (findAnomaly(id)) emit({ type: "anomaly", n: anomalies.length + 1, total: ANOMALIES.length });
  };
  return (
    <span
      className={`anomaly ${found ? "is-found" : ""} ${className}`}
      onClick={hit}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), hit())}
      tabIndex={0}
      role="button"
      aria-label={label}
    >
      {children}
    </span>
  );
}
