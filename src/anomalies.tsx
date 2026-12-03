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
    where: T("Salle 2007, objet interactif", "Room 2007, interactive object", "قاعة 2007، المعروض التفاعلي"),
    clue: T(
      "Un téléphone de 2007 capte un réseau qui n'existera que douze ans plus tard.",
      "A 2007 phone picks up a network that won't exist for another twelve years.",
      "هاتف من عام 2007 يلتقط شبكة لن توجد إلا بعد اثني عشر عامًا.",
    ),
    reveal: T(
      "La barre d'état du premier iPhone affiche « 5G ». La 5G n'a été déployée qu'en 2019. Votre mémoire du futur a contaminé l'écran.",
      "The first iPhone's status bar shows \"5G\". 5G was only rolled out in 2019. Your memory of the future contaminated the screen.",
      "يعرض شريط الحالة في أول آيفون «5G». لم تُنشر شبكة الجيل الخامس إلا عام 2019. لقد لوّثت ذاكرتك عن المستقبل الشاشة.",
    ),
  },
  {
    id: "mistral",
    where: T("Salle 2012, Coin de la Nuit", "Room 2012, Night's Corner", "قاعة 2012، ركن الليلة"),
    clue: T(
      "En 2012, l'un des partenaires de la Nuit n'avait pas encore été fondé. Il naîtra à Paris, onze ans plus tard.",
      "In 2012, one of the Night's partners hadn't been founded yet. It will be born in Paris, eleven years later.",
      "في عام 2012، كان أحد شركاء الليلة لم يُؤسَّس بعد. سيولد في باريس بعد أحد عشر عامًا.",
    ),
    reveal: T(
      "« Mistral AI » figure parmi les partenaires de 2012. L'entreprise a été fondée en 2023 (salle 2023). Un nom glissé d'une autre époque.",
      "\"Mistral AI\" appears among the 2012 partners. The company was founded in 2023 (room 2023). A name slipped in from another era.",
      "يظهر «Mistral AI» بين شركاء عام 2012. تأسست الشركة عام 2023 (قاعة 2023). اسم تسلّل من حقبة أخرى.",
    ),
  },
  {
    id: "2o2o",
    where: T("Hall, ruban du temps", "Hall, time ribbon", "البهو، شريط الزمن"),
    clue: T(
      "Dans le ruban du Hall, une année est écrite avec une lettre à la place d'un chiffre. Comparez les zéros.",
      "In the Hall's ribbon, one year is written with a letter instead of a digit. Compare the zeros.",
      "في شريط البهو، كُتبت إحدى السنوات بحرف بدل رقم. قارن الأصفار.",
    ),
    reveal: T(
      "La porte de 2020 affiche « 2O2O » : deux lettres O à la place des zéros. L'année du confinement est la seule qui n'est pas tout à fait réelle.",
      "The 2020 door reads \"2O2O\": two letter Os instead of zeros. The lockdown year is the only one that isn't quite real.",
      "يعرض باب 2020 «2O2O» بحرف O. سنة الحجر هي الوحيدة التي ليست حقيقية تمامًا.",
    ),
  },
  {
    id: "mirror",
    where: T("Salle 2041, grand chiffre en fond", "Room 2041, large background number", "قاعة 2041، الرقم الكبير في الخلفية"),
    clue: T(
      "Dans la salle où la vérité s'effondre, le décor ment sur sa propre date.",
      "In the room where truth collapses, the backdrop lies about its own date.",
      "في القاعة التي تنهار فيها الحقيقة، تكذب الخلفية بشأن تاريخها.",
    ),
    reveal: T(
      "Derrière le titre, l'année affichée est « 2014 » au lieu de 2041 : les chiffres ont été inversés, comme une fausse vidéo inverse le réel.",
      "Behind the title, the year shown is \"2014\" instead of 2041: the digits are swapped, just as a fake video flips reality.",
      "خلف العنوان، السنة المعروضة «2014» بدل 2041: الأرقام مقلوبة، كما يقلب الفيديو المزيّف الواقع.",
    ),
  },
  {
    id: "meter",
    where: T("Salle 2029, mémoire du futur", "Room 2029, memory meter", "قاعة 2029، مقياس الذاكرة"),
    clue: T(
      "Pendant la tempête solaire, quelque chose dans l'en-tête recule au lieu d'avancer.",
      "During the solar storm, something in the header goes backwards instead of forwards.",
      "أثناء العاصفة الشمسية، شيء في الترويسة يتراجع بدل أن يتقدم.",
    ),
    reveal: T(
      "Dans la salle du Grand Silence, la jauge « Mémoire du futur » perd des points. La tempête efface aussi vos souvenirs.",
      "In the Great Silence room, the \"Memory of the future\" meter loses points. The storm erases your memories too.",
      "في قاعة الصمت الكبير، يفقد مقياس «ذاكرة المستقبل» نقاطًا. العاصفة تمحو ذكرياتك أيضًا.",
    ),
  },
  {
    id: "missing03",
    where: T("Page « À propos », la méthode", "\"About\" page, the method", "صفحة «حول المتحف»، المنهج"),
    clue: T(
      "La méthode du musée saute une étape. Comptez.",
      "The museum's method skips a step. Count.",
      "منهج المتحف يقفز خطوة. عُدّ.",
    ),
    reveal: T(
      "Les cartes de méthode sont numérotées 01, 02… 04. Il manque la 03 : un souvenir effacé, celui qui expliquerait comment vous êtes revenu.",
      "The method cards are numbered 01, 02… 04. Number 03 is missing: an erased memory, the one that would explain how you came back.",
      "بطاقات المنهج مرقّمة 01، 02… 04. البطاقة 03 مفقودة: ذكرى ممحوّة، تلك التي كانت ستشرح كيف عدت.",
    ),
  },
  {
    id: "footer",
    where: T("Pied de page, dans l'aile du futur", "Footer, in the future wing", "تذييل الصفحة، في جناح المستقبل"),
    clue: T(
      "Dans l'aile du futur, le musée ne se souvient plus de l'année où il a été construit.",
      "In the future wing, the museum no longer remembers the year it was built.",
      "في جناح المستقبل، لم يعد المتحف يتذكر السنة التي بُني فيها.",
    ),
    reveal: T(
      "Dans les salles 2027 à 2046, le pied de page dit « Conçu pendant la Nuit de l'Info 2046 ». Le musée croit déjà être dans le futur.",
      "In rooms 2027 to 2046, the footer says \"Built during the Night of Info 2046\". The museum already believes it is in the future.",
      "في القاعات من 2027 إلى 2046، يقول التذييل «صُمّم خلال ليلة المعلوماتية 2046». يظن المتحف أنه في المستقبل بالفعل.",
    ),
  },
  {
    id: "2047",
    where: T("Visites, frise du lecteur", "Tours, player timeline", "الجولات، خط زمن المشغّل"),
    clue: T(
      "Sur la frise d'une visite, un point existe au-delà de la dernière salle du musée.",
      "On a tour's timeline, one dot exists beyond the museum's last room.",
      "على خط زمن إحدى الجولات، توجد نقطة بعد آخر قاعة في المتحف.",
    ),
    reveal: T(
      "Un point pâle se trouve après 2046, en 2047. Ce souvenir n'est pas encore écrit… c'est peut-être à vous de l'écrire.",
      "A faint dot sits after 2046, in 2047. This memory isn't written yet… maybe it's yours to write.",
      "نقطة باهتة بعد 2046، في 2047. هذه الذكرى لم تُكتب بعد… ربما عليك أنت أن تكتبها.",
    ),
  },
  {
    id: "falsememory",
    where: T("Dernière étape d'une visite-histoire", "Last stop of a story tour", "المحطة الأخيرة في جولة قصصية"),
    clue: T(
      "À la fin d'une histoire, votre guide se souvient de vous… un peu trop bien. Relisez votre carnet de route.",
      "At the end of a story, your guide remembers you… a little too well. Reread your logbook.",
      "في نهاية قصة ما، يتذكرك مرشدك… أكثر مما ينبغي. أعد قراءة دفتر رحلتك.",
    ),
    reveal: T(
      "À la dernière étape, le guide cite une phrase que vous « lui avez dite » des années plus tôt. Vérifiez le carnet : vous aviez choisi une autre réponse. C'est un faux souvenir, glissé par la matrice.",
      "At the last stop, the guide quotes something you \"told them\" years earlier. Check the logbook: you chose a different answer. It's a false memory planted by the matrix.",
      "في المحطة الأخيرة، يقتبس المرشد جملة «قلتَها له» قبل سنوات. راجع الدفتر: لقد اخترتَ جوابًا آخر. إنها ذكرى زائفة زرعتها المصفوفة.",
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
