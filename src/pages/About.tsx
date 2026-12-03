import { Accessibility, Leaf, ShieldCheck, Sparkles, Gamepad2, Globe2, Users, BookOpenCheck } from "lucide-react";
import { useApp } from "../state";
import { UI } from "../i18n";
import { T, type L } from "../types";
import { Anomaly } from "../anomalies";

const METHOD: { title: L; text: L }[] = [
  {
    title: T("Deux ailes, deux règles", "Two wings, two rules", "جناحان، وقاعدتان"),
    text: T(
      "L'aile des Archives (2006–2026) ne contient que des faits vérifiables, avec des sources sous chaque salle. L'aile du futur (2027–2046) est une fiction plausible : chaque souvenir part d'un projet ou d'une feuille de route réelle (Artemis, ITER, le passage d'Apophis, le bug de 2038, l'astéroïde 2024 YR4…). Les rebondissements imprévisibles sont signalés « souvenir instable ».",
      "The Archive Wing (2006–2026) contains only verifiable facts, with sources under each room. The future wing (2027–2046) is plausible fiction: every memory starts from a real project or roadmap (Artemis, ITER, the Apophis flyby, the 2038 bug, asteroid 2024 YR4…). Unpredictable twists are labelled \"unstable memory\".",
      "جناح الأرشيف (2006–2026) لا يضم إلا وقائع يمكن التحقق منها، مع مصادر تحت كل قاعة. أما جناح المستقبل (2027–2046) فهو خيال ممكن الحدوث: كل ذكرى تنطلق من مشروع أو خارطة طريق حقيقية (أرتميس، إيتر، مرور أبوفيس، علّة 2038، الكويكب 2024 YR4…). والمنعطفات غير المتوقعة موسومة بـ«ذكرى غير مستقرة».",
    ),
  },
  {
    title: T("Une salle par année", "One room per year", "قاعة لكل عام"),
    text: T(
      "Chaque salle croise l'innovation technique ou l'IA marquante de l'année avec les grands événements du monde (pandémies, climat, sociétés, espace) et avec le « Coin de la Nuit » : le sujet national, les chiffres et les partenaires de la Nuit de l'Info cette année-là, tirés des archives officielles.",
      "Each room crosses the year's defining tech or AI breakthrough with major world events (pandemics, climate, societies, space) and with the \"Night's Corner\": that year's national subject, figures and partners of the Night of Info, taken from the official archives.",
      "تجمع كل قاعة بين أبرز ابتكار تقني أو إنجاز في الذكاء الاصطناعي لذلك العام والأحداث العالمية الكبرى (الجوائح، المناخ، المجتمعات، الفضاء) و«ركن الليلة»: الموضوع الوطني لليلة المعلوماتية وأرقامها وشركاؤها في ذلك العام، مأخوذة من الأرشيف الرسمي.",
    ),
  },
  {
    title: T("Onze histoires, quarante ans", "Eleven stories, forty years", "إحدى عشرة قصة، أربعون عامًا"),
    text: T(
      "Chaque visite est une histoire interactive qui traverse les deux ailes en suivant un aspect de la vie humaine : l'IA, la santé, la planète, la parole publique, l'espace, le code partagé, la Nuit de l'Info, le jeu, les villes, les femmes de science, l'Afrique et le monde arabe. Un guide venu de 2046 vous raconte sa vie ; à vous de décider aux moments clés.",
      "Each tour is an interactive story crossing both wings along one aspect of human life: AI, health, the planet, public speech, space, shared code, the Night of Info, games, cities, women in science, Africa and the Arab world. A guide from 2046 tells you their life; you decide at key moments.",
      "كل جولة قصة تفاعلية تعبر الجناحين متتبعةً جانبًا من حياة البشر: الذكاء الاصطناعي، الصحة، الكوكب، الكلام العام، الفضاء، الشيفرة المشتركة، ليلة المعلوماتية، الألعاب، المدن، النساء في العلوم، وأفريقيا والعالم العربي. يحكي لك مرشد من 2046 حياته، وأنت تقرر في اللحظات الحاسمة.",
    ),
  },
];

const VALUES: { icon: typeof Leaf; title: L; text: L }[] = [
  {
    icon: Accessibility,
    title: T("Accessible à toutes et tous", "Accessible to everyone", "متاح للجميع"),
    text: T(
      "Trois langues dont l'arabe (de droite à gauche), contraste élevé, taille du texte, animations réductibles, navigation au clavier, lecteurs d'écran.",
      "Three languages including Arabic (right-to-left), high contrast, text size, reducible animations, keyboard navigation, screen readers.",
      "ثلاث لغات منها العربية (من اليمين إلى اليسار)، تباين عالٍ، حجم النص، حركة قابلة للتخفيض، تنقّل بلوحة المفاتيح، وقارئات الشاشة.",
    ),
  },
  {
    icon: Leaf,
    title: T("Sobre (Green IT)", "Frugal (Green IT)", "مقتصد (معلوماتية خضراء)"),
    text: T(
      "Aucune image lourde : toutes les scènes sont dessinées en direct par le code. Les animations s'arrêtent quand l'onglet est caché ou si vous les réduisez.",
      "No heavy images: every scene is drawn live by code. Animations stop when the tab is hidden or if you reduce them.",
      "لا صور ثقيلة: كل المشاهد تُرسم مباشرة بالشيفرة. وتتوقف الحركة عند إخفاء التبويب أو عند تخفيضها.",
    ),
  },
  {
    icon: ShieldCheck,
    title: T("Respect de la vie privée", "Privacy-respecting", "احترام الخصوصية"),
    text: T(
      "Aucun traceur, aucun compte, aucun serveur : votre progression et votre promesse restent dans votre navigateur.",
      "No trackers, no account, no server: your progress and your pledge stay in your browser.",
      "لا متتبّعات ولا حسابات ولا خوادم: يبقى تقدّمك ووعدك في متصفحك.",
    ),
  },
  {
    icon: Sparkles,
    title: T("L'IA, sujet et outil", "AI, subject and tool", "الذكاء الاصطناعي، موضوعًا وأداة"),
    text: T(
      "Le fil rouge du musée est l'histoire de l'IA, de 2006 à 2045, racontée avec ses promesses et ses questions éthiques.",
      "The museum's common thread is the history of AI, from 2006 to 2045, told with its promises and its ethical questions.",
      "الخيط الناظم للمتحف هو تاريخ الذكاء الاصطناعي من 2006 إلى 2045، مرويًا بوعوده وأسئلته الأخلاقية.",
    ),
  },
  {
    icon: Gamepad2,
    title: T("Apprendre en jouant", "Learning through play", "التعلّم باللعب"),
    text: T(
      "Chaque salle cache un objet interactif : déverrouiller 2007, allumer un réseau de neurones, rejouer le coup 37, sauver l'horloge de 2038…",
      "Every room hides an interactive object: unlock 2007, light up a neural network, replay move 37, save the 2038 clock…",
      "كل قاعة تُخفي معروضًا تفاعليًا: افتح 2007، أضئ شبكة عصبية، أعد لعب النقلة 37، أنقذ ساعة 2038…",
    ),
  },
  {
    icon: Users,
    title: T("Inclusion", "Inclusion", "الشمول"),
    text: T(
      "Des figures et des événements de tous les continents, des femmes scientifiques et astronautes, et une place pour les langues rares.",
      "Figures and events from every continent, women scientists and astronauts, and room for rare languages.",
      "شخصيات وأحداث من كل القارات، وعالمات ورائدات فضاء، ومكان للغات النادرة.",
    ),
  },
];

const PARTNERS = [
  "W3C", "IBM", "CS Group", "Mozilla", "INRIA", "Microsoft", "Google", "CNIL", "MSF", "Capgemini", "CGI", "Atos", "Sopra Steria",
  "Thales", "Ubisoft", "Decathlon", "Outscale", "AFIA", "Femmes du numérique", "Wikimedia France", "MAIF", "AI4Good",
];

export function About() {
  const { t } = useApp();
  return (
    <div className="page about">
      <header className="page-head">
        <h1>{t(UI.aboutTitle)}</h1>
        <p className="lead">{t(UI.hallLead)}</p>
      </header>

      <section className="method">
        {METHOD.map((m, i) => (
          <article key={i} className="method-card">
            {/* Anomaly: step 03 is missing from the numbering. */}
            {i === 2 ? (
              <Anomaly id="missing03" className="method-n mono">
                04
              </Anomaly>
            ) : (
              <span className="method-n mono">0{i + 1}</span>
            )}
            <h2>{t(m.title)}</h2>
            <p>{t(m.text)}</p>
          </article>
        ))}
      </section>

      <section className="section">
        <h2 className="section-title">
          {t(T("Ce que le musée défend", "What the museum stands for", "ما يدافع عنه المتحف"))}
        </h2>
        <ul className="values">
          {VALUES.map((v, i) => {
            const I = v.icon;
            return (
              <li key={i} className="value">
                <I aria-hidden />
                <h3>{t(v.title)}</h3>
                <p>{t(v.text)}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="section">
        <h2 className="section-title">
          <Globe2 aria-hidden className="inline-icon" /> {t(T("Vingt ans de partenaires", "Twenty years of partners", "عشرون عامًا من الشركاء"))}
        </h2>
        <p className="muted">
          {t(
            T(
              "Le musée met en avant les combats que les partenaires de la Nuit ont portés au fil des éditions : standards ouverts (W3C, Mozilla), recherche (INRIA), protection des données (CNIL), humanitaire (MSF), IA (AFIA), jeu vidéo (Ubisoft), cloud souverain (Outscale), inclusion (Femmes du numérique), savoir libre (Wikimedia France)…",
              "The museum highlights the causes the Night's partners have championed over the editions: open standards (W3C, Mozilla), research (INRIA), data protection (CNIL), humanitarian work (MSF), AI (AFIA), video games (Ubisoft), sovereign cloud (Outscale), inclusion (Femmes du numérique), free knowledge (Wikimedia France)…",
              "يُبرز المتحف القضايا التي حملها شركاء الليلة عبر الدورات: المعايير المفتوحة (W3C، موزيلا)، البحث (INRIA)، حماية البيانات (CNIL)، العمل الإنساني (أطباء بلا حدود)، الذكاء الاصطناعي (AFIA)، ألعاب الفيديو (يوبيسوفت)، السحابة السيادية (Outscale)، الشمول (نساء الرقمي)، المعرفة الحرة (ويكيميديا فرنسا)…",
            ),
          )}
        </p>
        <ul className="chips">
          {PARTNERS.map((p) => (
            <li key={p} className="chip">
              {p}
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2 className="section-title">
          <BookOpenCheck aria-hidden className="inline-icon" /> {t(UI.sources)}
        </h2>
        <p className="muted">
          {t(
            T(
              "Sujets, dates, horaires, chiffres, partenaires et lauréats de chaque édition : archives officielles nuitdelinfo.com/archives (consultées le 3 décembre 2026). Événements historiques : liens sous chaque salle.",
              "Subjects, dates, times, figures, partners and winners of each edition: official archives at nuitdelinfo.com/archives (accessed 3 December 2026). Historical events: links under each room.",
              "مواضيع كل دورة وتواريخها وأوقاتها وأرقامها وشركاؤها والفائزون بها: الأرشيف الرسمي nuitdelinfo.com/archives (تمت مراجعته في 3 ديسمبر 2026). الأحداث التاريخية: روابط تحت كل قاعة.",
            ),
          )}
        </p>
      </section>
    </div>
  );
}
