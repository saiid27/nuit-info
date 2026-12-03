import { T, type L, type Trait } from "../types";

export const TRAITS: Record<Trait, { name: L; ending: L; color: string }> = {
  curious: {
    color: "#7ef9ff",
    name: T("Explorateur·rice du temps", "Time Explorer", "مستكشف الزمن"),
    ending: T(
      "À chaque époque, vous avez posé la question de plus. C'est elle qui a fait avancer l'humanité : de l'ImageNet de 2009 aux traces de vie sur Mars. En 2046, on dit de vous que vous n'avez jamais cessé de demander « pourquoi ? ».",
      "At every era, you asked one more question. That's what moved humanity forward: from ImageNet in 2009 to signs of life on Mars. In 2046, they say you never stopped asking \"why?\".",
      "في كل حقبة، طرحتَ سؤالًا إضافيًا. وهذا ما دفع البشرية إلى الأمام: من إيميج نت عام 2009 إلى آثار الحياة على المريخ. في 2046، يقولون عنك إنك لم تتوقف قط عن السؤال «لماذا؟».",
    ),
  },
  care: {
    color: "#ff9ff3",
    name: T("Gardien·ne des vivants", "Guardian of the Living", "حارس الأحياء"),
    ending: T(
      "À chaque époque, vous avez d'abord pensé aux autres : les voisins âgés, les patients, ceux qu'on oublie. Les machines sont devenues puissantes, mais c'est votre attention qui les a rendues humaines. En 2046, votre nom est sur un banc, à l'ombre d'un arbre, devant une école.",
      "At every era, you thought of others first: elderly neighbours, patients, the forgotten. Machines became powerful, but your care is what made them humane. In 2046, your name is on a bench, in the shade of a tree, outside a school.",
      "في كل حقبة، فكّرت في الآخرين أولًا: الجيران المسنّين، والمرضى، والمنسيّين. صارت الآلات قوية، لكن عنايتك هي ما جعلها إنسانية. في 2046، اسمك منقوش على مقعد، في ظل شجرة، أمام مدرسة.",
    ),
  },
  build: {
    color: "#ffd23f",
    name: T("Bâtisseur·se de demain", "Builder of Tomorrow", "باني الغد"),
    ending: T(
      "À chaque époque, vous avez retroussé vos manches : un correctif, une appli, un jardin, un club de code. Le futur ne s'est pas produit tout seul ; il a été construit, commit après commit. En 2046, quelque chose que vous avez fabriqué fonctionne encore, quelque part.",
      "At every era, you rolled up your sleeves: a patch, an app, a garden, a code club. The future didn't just happen; it was built, commit after commit. In 2046, something you made is still running somewhere.",
      "في كل حقبة، شمّرتَ عن ساعديك: تصحيح، تطبيق، حديقة، نادٍ للبرمجة. المستقبل لم يحدث من تلقاء نفسه؛ بل بُني التزامًا برمجيًا بعد آخر. في 2046، لا يزال شيء صنعته يعمل في مكان ما.",
    ),
  },
};

export const ARCHETYPE_LABEL = T("Votre profil de voyageur·se", "Your traveller profile", "ملفك كمسافر عبر الزمن");
export const BALANCED = T(
  "Votre chemin est équilibré : vous avez été tour à tour curieux·se, attentif·ve et bâtisseur·se. C'est sans doute la combinaison la plus rare.",
  "Your path is balanced: you were curious, caring and a builder in turn. It's probably the rarest combination.",
  "طريقك متوازن: كنتَ فضوليًا ومعتنيًا وبانيًا بالتناوب. وربما تكون هذه أندر التركيبات.",
);
