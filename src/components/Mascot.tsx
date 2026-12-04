import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Minus, VolumeX, Shuffle, DoorOpen, Keyboard, Search, Route as RouteIcon, FileSearch } from "lucide-react";
import { useApp } from "../state";
import { listen, type AppEvent } from "../events";
import { go } from "../router";
import { ROOMS } from "../data/rooms";
import { toursThrough } from "../data/tours";
import { ANOMALIES } from "../anomalies";
import { T, type L } from "../types";
import { startPingu } from "./Pingu";
import { openPalette } from "./CommandPalette";

/** Priority: 1 = genuinely needed help, 2 = context, 3 = chatter. Shown when priority <= level. */
type Msg = { text: L; p: 1 | 2 | 3; actions?: Action[] };
type Action = "nextRoom" | "surprise" | "tourHere" | "hint" | "dossier" | "keys" | "palette" | "pingu";

const N = {
  name: T("Noctua", "Noctua", "نوكتوا"),
  role: T("chouette gardienne du musée", "the museum's guardian owl", "البومة حارسة المتحف"),
  ask: T("Que puis-je faire pour vous ?", "How can I help?", "كيف يمكنني مساعدتك؟"),
  level: T("Discrète ↔ bavarde", "Discreet ↔ chatty", "متحفّظة ↔ ثرثارة"),
  levels: [T("Silencieuse", "Silent", "صامتة"), T("Discrète", "Discreet", "متحفّظة"), T("Normale", "Normal", "عادية"), T("Bavarde", "Chatty", "ثرثارة")],
  clippy: T("Mode « mascotte d'antan » (insistante)", "\"Old-school mascot\" mode (pushy)", "وضع «تميمة الزمن القديم» (ملحّة)"),
  hush: T("Chut, tais-toi", "Hush", "اصمتي"),
  minimize: T("Réduire", "Minimise", "تصغير"),
  open: T("Ouvrir Noctua", "Open Noctua", "افتح نوكتوا"),
  hushed: T("D'accord, je me tais. Cliquez sur moi si besoin.", "Okay, I'll be quiet. Click me if you need me.", "حسنًا، سأصمت. انقر عليّ إن احتجت."),
  a: {
    nextRoom: T("Prochaine salle non visitée", "Next unvisited room", "القاعة التالية غير المزورة"),
    surprise: T("Surprenez-moi", "Surprise me", "فاجئني"),
    tourHere: T("Une histoire qui passe ici", "A story passing through here", "قصة تمرّ من هنا"),
    hint: T("Un indice d'anomalie", "An anomaly clue", "دليل على شذوذ"),
    dossier: T("Ouvrir le dossier", "Open the case file", "افتح الملف"),
    keys: T("Raccourcis clavier", "Keyboard shortcuts", "اختصارات لوحة المفاتيح"),
    palette: T("Aller à… (Ctrl+K)", "Go to… (Ctrl+K)", "انتقل إلى… (Ctrl+K)"),
    pingu: T("Libérer le pingouin", "Release the penguin", "أطلق البطريق"),
  } as Record<Action, L>,
  keys: T(
    "← → : salle ou étape précédente/suivante · Ctrl+K : aller à… · Échap : fermer · Tab : parcourir les objets.",
    "← → : previous/next room or stop · Ctrl+K: go to… · Esc: close · Tab: move between objects.",
    "← → : القاعة أو المحطة السابقة/التالية · Ctrl+K: انتقل إلى… · Esc: إغلاق · Tab: التنقل بين العناصر.",
  ),
  allVisited: T("Vous avez visité les 41 salles ! Essayez une visite-histoire.", "You've visited all 41 rooms! Try a story tour.", "لقد زرت القاعات الـ41 كلها! جرّب جولة قصصية."),
  allFound: T("Toutes les anomalies sont consignées. La matrice est réparée… pour l'instant.", "Every anomaly is filed. The matrix is fixed… for now.", "سُجّلت كل الشذوذات. أُصلحت المصفوفة… حاليًا."),
};

const CLIPPY_NAGS: L[] = [
  T("Il semble que vous visitiez un musée. Voulez-vous de l'aide ?", "It looks like you're visiting a museum. Would you like help?", "يبدو أنك تزور متحفًا. هل تريد مساعدة؟"),
  T("Hou hou ! Saviez-vous que je peux aussi me taire ? Non ? Tant mieux !", "Hoo hoo! Did you know I can also be quiet? No? Good!", "هو هو! هل تعلم أنني أستطيع الصمت أيضًا؟ لا؟ أحسن!"),
  T("Vous n'avez pas cliqué depuis 20 secondes. Tout va bien ? TOUT VA BIEN ?", "You haven't clicked in 20 seconds. All good? ALL GOOD?", "لم تنقر منذ 20 ثانية. هل كل شيء بخير؟ هل كل شيء بخير؟"),
  T("Astuce n°47 : les chouettes ne dorment jamais pendant la Nuit de l'Info.", "Tip #47: owls never sleep during the Night of Info.", "نصيحة رقم 47: البوم لا ينام أبدًا خلال ليلة المعلوماتية."),
];

function messageFor(e: AppEvent): Msg | null {
  switch (e.type) {
    case "page":
      if (e.page === "") return { p: 2, text: T("Bienvenue au musée ! Astuce : Ctrl+K vous emmène n'importe où dans le temps.", "Welcome to the museum! Tip: Ctrl+K takes you anywhere in time.", "مرحبًا بك في المتحف! نصيحة: Ctrl+K يأخذك إلى أي مكان في الزمن."), actions: ["palette", "surprise"] };
      if (e.page === "map") return { p: 2, text: T("Les portes entourées sont celles que vous avez visitées. Je vous emmène à la suivante ?", "Outlined doors are the ones you've visited. Shall I take you to the next one?", "الأبواب المحاطة هي التي زرتها. هل آخذك إلى التالي؟"), actions: ["nextRoom"] };
      if (e.page === "tours") return { p: 2, text: T("Chaque visite est une histoire : vos choix changent la fin. « Soleils du Sud » est un bon début.", "Each tour is a story: your choices change the ending. \"Suns of the South\" is a good start.", "كل جولة قصة: اختياراتك تغيّر النهاية. «شموس الجنوب» بداية جيدة.") };
      if (e.page === "voyage") return { p: 2, text: T("Bienvenue dans le tunnel du temps ! Défilez pour voyager, Espace pour le pilote automatique, Entrée pour entrer dans une salle.", "Welcome to the time tunnel! Scroll to travel, Space for autopilot, Enter to step into a room.", "مرحبًا بك في نفق الزمن! مرّر للسفر، والمسافة للقيادة التلقائية، وEnter لدخول قاعة.") };
      if (e.page === "anomalies") return { p: 2, text: T("Le dossier ! Chaque indice correspond à un détail discret quelque part dans le musée.", "The case file! Each clue points to a discreet detail somewhere in the museum.", "الملف! كل دليل يشير إلى تفصيل خفي في مكان ما من المتحف.") };
      return null;
    case "roomEnter":
      if (e.twist) return { p: e.first ? 2 : 3, text: T("Hmm… ce souvenir est instable. Ouvrez l'œil, certains détails ne collent pas.", "Hmm… this memory is unstable. Keep your eyes open, some details don't add up.", "هممم… هذه الذكرى غير مستقرة. افتح عينيك، بعض التفاصيل لا تتطابق."), actions: ["hint"] };
      if (e.first) return { p: 2, text: T("Nouvelle salle ! L'objet interactif plus bas cache un cristal de mémoire.", "New room! The interactive object below hides a memory crystal.", "قاعة جديدة! المعروض التفاعلي في الأسفل يخفي بلّورة ذاكرة."), actions: ["tourHere"] };
      return { p: 3, text: T("Déjà venu ici… Les flèches ← → vous font changer d'année.", "Been here before… The ← → arrows change the year.", "لقد جئت إلى هنا من قبل… السهمان ← → يغيّران السنة."), actions: ["nextRoom"] };
    case "solved":
      return { p: 2, text: T("Bravo ! Cristal gagné. On continue ?", "Well done! Crystal earned. Shall we go on?", "أحسنت! ربحت بلّورة. هل نكمل؟"), actions: ["nextRoom"] };
    case "wrong":
      return { p: 1, text: T("Pas grave ! La réponse se cache souvent dans les œuvres juste au-dessus. Vous pouvez réessayer.", "No worries! The answer is often hidden in the exhibits just above. You can try again.", "لا بأس! غالبًا ما يختبئ الجواب في المعروضات أعلاه مباشرة. يمكنك المحاولة مجددًا.") };
    case "blocked":
      return { p: 1, text: T("Le bouton « Suivant » attend votre décision : choisissez une des options encadrées en pointillés.", "The \"Next\" button is waiting for your decision: pick one of the options in the dashed box.", "زر «التالي» ينتظر قرارك: اختر أحد الخيارات في الإطار المنقّط.") };
    case "tourStart":
      return { p: 2, text: T("Je me fais discrète : votre guide prend le relais. Vos décisions s'inscrivent dans le carnet de route.", "I'll keep quiet: your guide takes over. Your decisions go in the logbook.", "سأتنحّى: مرشدك يتولى الأمر. تُدوَّن قراراتك في دفتر الرحلة.") };
    case "tourEnd":
      return { p: 2, text: T("Quel voyage ! Votre profil global s'affiche sur la page Visites.", "What a journey! Your overall profile is on the Tours page.", "يا لها من رحلة! يظهر ملفك العام في صفحة الجولات.") };
    case "anomaly":
      return {
        p: 1,
        text:
          e.n >= e.total
            ? N.allFound
            : T(`Anomalie ${e.n}/${e.total} consignée ! Quelque chose cloche dans la réalité…`, `Anomaly ${e.n}/${e.total} filed! Something is wrong with reality…`, `تم تسجيل الشذوذ ${e.n}/${e.total}! هناك خلل ما في الواقع…`),
        actions: ["dossier"],
      };
    case "travel":
      return null;
    case "network":
      return e.online
        ? { p: 2, text: T("Le réseau est revenu. Fin du Grand Silence !", "The network is back. The Great Silence is over!", "عادت الشبكة. انتهى الصمت الكبير!") }
        : { p: 1, text: T("Plus de réseau ? Comme en 2029 ! Pas de panique : le musée fonctionne hors ligne.", "No network? Just like 2029! Don't panic: the museum works offline.", "لا شبكة؟ تمامًا كما في 2029! لا داعي للذعر: المتحف يعمل دون اتصال."), actions: ["nextRoom"] };
    case "pingu":
      if (e.state === "start") return { p: 1, text: T("← → pour marcher, Espace ou ↑ pour sauter, Échap pour arrêter. Les boutons font rebondir !", "← → to walk, Space or ↑ to jump, Esc to stop. Buttons are bouncy!", "← → للمشي، المسافة أو ↑ للقفز، Esc للتوقف. الأزرار تقفز!") };
      if (e.state === "win") return { p: 1, text: T("La banquise de Pingu est reconstruite ! Il vous remercie avec un poisson.", "Pingu's ice floe is rebuilt! He thanks you with a fish.", "أُعيد بناء جليد بينغو! يشكرك بسمكة.") };
      return null;
  }
}

function OwlSvg({ talking }: { talking: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className={`owl ${talking ? "is-talking" : ""}`} aria-hidden>
      <path d="M14 18 L20 8 L26 16 Z M50 18 L44 8 L38 16 Z" fill="#5b4b8a" />
      <ellipse cx="32" cy="38" rx="20" ry="22" fill="#6b5aa6" />
      <ellipse cx="32" cy="44" rx="12" ry="13" fill="#e9dcff" />
      <path d="M26 44 q6 4 12 0 M26 49 q6 4 12 0" stroke="#b9a6e6" strokeWidth="1.5" fill="none" />
      <circle cx="23" cy="28" r="9" fill="#fff" />
      <circle cx="41" cy="28" r="9" fill="#fff" />
      <g className="owl-pupils">
        <circle cx="24" cy="29" r="4.2" fill="#14112a" />
        <circle cx="40" cy="29" r="4.2" fill="#14112a" />
        <circle cx="25.4" cy="27.6" r="1.3" fill="#fff" />
        <circle cx="41.4" cy="27.6" r="1.3" fill="#fff" />
      </g>
      <g className="owl-lids">
        <rect x="13" y="18" width="20" height="0" fill="#6b5aa6" />
        <rect x="31" y="18" width="20" height="0" fill="#6b5aa6" />
      </g>
      <path d="M29 34 L32 39 L35 34 Z" fill="#ffd23f" className="owl-beak" />
      <path d="M44 50 a7 7 0 1 0 6 -9 a5.5 5.5 0 1 1 -6 9 Z" fill="#ffd23f" />
    </svg>
  );
}

export function Mascot({ year, onTour = false }: { year?: number; onTour?: boolean }) {
  const app = useApp();
  const { t, mascotLevel, clippy, mascotMin, set, visited, anomalies, reduceMotion } = app;
  const [msg, setMsg] = useState<Msg | null>(null);
  const [panel, setPanel] = useState(false);
  const [info, setInfo] = useState<L | null>(null);
  const idle = useRef(0);
  const nag = useRef(0);
  const yearRef = useRef(year);
  yearRef.current = year;
  const levelRef = useRef({ mascotLevel, clippy, mascotMin });
  levelRef.current = { mascotLevel, clippy, mascotMin };

  const say = useCallback((m: Msg) => {
    const { mascotLevel, clippy, mascotMin } = levelRef.current;
    // On phones and short screens the bubble would cover the page: only needed help pops up by itself.
    const compact = window.innerWidth < 700 || window.innerHeight < 600;
    const level = clippy ? 3 : compact ? Math.min(mascotLevel, 1) : mascotLevel;
    if (mascotMin || m.p > level) return;
    setInfo(null);
    setMsg(m);
  }, []);

  useEffect(
    () =>
      listen((e) => {
        // A new place makes the previous remark stale.
        if (e.type === "page" || e.type === "roomEnter" || e.type === "tourStart") {
          setMsg(null);
          setInfo(null);
        }
        const m = messageFor(e);
        if (m) say(m);
      }),
    [say],
  );

  // Messages fade on their own unless the mascot is in pushy mode.
  useEffect(() => {
    if (!msg || clippy) return;
    const id = setTimeout(() => setMsg(null), msg.p === 1 ? 12000 : 8000);
    return () => clearTimeout(id);
  }, [msg, clippy]);

  // Inactivity: after 60 s without input, a gentle nudge (chatty level only). Pushy mode nags every 20 s.
  useEffect(() => {
    const reset = () => (idle.current = Date.now());
    reset();
    const evs = ["pointerdown", "keydown", "scroll", "pointermove"];
    evs.forEach((e) => window.addEventListener(e, reset, { passive: true }));
    const id = setInterval(() => {
      const { clippy } = levelRef.current;
      const quiet = Date.now() - idle.current;
      if (clippy && Date.now() - nag.current > 20000) {
        nag.current = Date.now();
        say({ p: 3, text: CLIPPY_NAGS[Math.floor(Math.random() * CLIPPY_NAGS.length)], actions: ["surprise"] });
      } else if (!clippy && quiet > 60000) {
        reset();
        say({ p: 3, text: T("Vous êtes toujours là ? Je peux vous emmener dans une salle au hasard.", "Still there? I can take you to a random room.", "هل ما زلت هنا؟ يمكنني أخذك إلى قاعة عشوائية."), actions: ["surprise", "nextRoom"] });
      }
    }, 5000);
    return () => {
      evs.forEach((e) => window.removeEventListener(e, reset));
      clearInterval(id);
    };
  }, [say]);

  const run = (a: Action) => {
    setMsg(null);
    if (a === "nextRoom") {
      const next = ROOMS.find((r) => !visited.includes(r.year) && (yearRef.current === undefined || r.year > yearRef.current)) ?? ROOMS.find((r) => !visited.includes(r.year));
      if (next) go(`room/${next.year}`);
      else setInfo(N.allVisited);
    } else if (a === "surprise") {
      go(`room/${ROOMS[Math.floor(Math.random() * ROOMS.length)].year}`);
    } else if (a === "tourHere") {
      const y = yearRef.current;
      const tours = y ? toursThrough(y) : [];
      if (tours.length) {
        const tour = tours[Math.floor(Math.random() * tours.length)];
        go(`tour/${tour.id}?step=${tour.stops.findIndex((s) => s.year === y)}`);
      } else go("tours");
    } else if (a === "hint") {
      const left = ANOMALIES.filter((x) => !anomalies.includes(x.id));
      setInfo(left.length ? left[Math.floor(Math.random() * left.length)].clue : N.allFound);
    } else if (a === "dossier") go("anomalies");
    else if (a === "keys") setInfo(N.keys);
    else if (a === "palette") openPalette();
    else if (a === "pingu") {
      setPanel(false);
      startPingu();
    }
  };

  if (mascotMin) {
    return (
      <button className="mascot-tab" onClick={() => set({ mascotMin: false })} aria-label={t(N.open)}>
        <OwlSvg talking={false} />
      </button>
    );
  }

  const bubbleText = info ?? msg?.text;
  const actions: Action[] = info ? [] : msg?.actions ?? [];

  return (
    <aside className={`mascot ${clippy ? "is-clippy" : ""} ${reduceMotion ? "" : "can-move"} ${onTour ? "on-tour" : ""} ${bubbleText ? "has-msg" : ""}`} aria-label={t(N.name)}>
      <AnimatePresence>
        {(bubbleText || panel) && (
          <motion.div className="mascot-bubble" initial={{ opacity: 0, y: 10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10 }}>
            <div className="mascot-head">
              <strong>{t(N.name)}</strong> <span className="muted small">· {t(N.role)}</span>
              <button className="icon-btn sm" onClick={() => { setMsg(null); setInfo(null); setPanel(false); }} aria-label="×">
                <X size={14} />
              </button>
            </div>
            <div aria-live="polite" aria-atomic="true">
              {bubbleText && <p className="mascot-text">{t(bubbleText)}</p>}
            </div>
            {actions.length > 0 && (
              <div className="mascot-actions">
                {actions.map((a) => (
                  <button key={a} className="chip" onClick={() => run(a)}>
                    {t(N.a[a])}
                  </button>
                ))}
              </div>
            )}
            {panel && (
              <div className="mascot-panel">
                {!bubbleText && <p className="mascot-text">{t(N.ask)}</p>}
                <div className="mascot-grid">
                  <button onClick={() => run("nextRoom")}><DoorOpen size={16} aria-hidden /> {t(N.a.nextRoom)}</button>
                  <button onClick={() => run("surprise")}><Shuffle size={16} aria-hidden /> {t(N.a.surprise)}</button>
                  {year && <button onClick={() => run("tourHere")}><RouteIcon size={16} aria-hidden /> {t(N.a.tourHere)}</button>}
                  <button onClick={() => run("palette")}><Search size={16} aria-hidden /> {t(N.a.palette)}</button>
                  <button onClick={() => run("hint")}><FileSearch size={16} aria-hidden /> {t(N.a.hint)}</button>
                  <button onClick={() => run("keys")}><Keyboard size={16} aria-hidden /> {t(N.a.keys)}</button>
                  <button onClick={() => run("pingu")}><span aria-hidden>🐧</span> {t(N.a.pingu)}</button>
                </div>
                <label className="mascot-level">
                  <span>
                    {t(N.level)} : <strong>{t(N.levels[mascotLevel])}</strong>
                  </span>
                  <input type="range" min={0} max={3} step={1} value={mascotLevel} onChange={(e) => set({ mascotLevel: +e.target.value })} aria-valuetext={t(N.levels[mascotLevel])} />
                </label>
                <label className="mascot-check">
                  <input type="checkbox" checked={clippy} onChange={(e) => set({ clippy: e.target.checked })} /> {t(N.clippy)}
                </label>
                <div className="row gap wrap">
                  <button className="btn sm-btn" onClick={() => { set({ mascotLevel: 0, clippy: false }); setPanel(false); setMsg(null); setInfo(N.hushed); }}>
                    <VolumeX size={14} aria-hidden /> {t(N.hush)}
                  </button>
                  <button className="btn sm-btn" onClick={() => { set({ mascotMin: true }); setPanel(false); }}>
                    <Minus size={14} aria-hidden /> {t(N.minimize)}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      <button className="mascot-btn" onClick={() => { setPanel((p) => !p); }} aria-expanded={panel} aria-label={`${t(N.name)} · ${t(N.ask)}`}>
        <OwlSvg talking={!!bubbleText} />
      </button>
    </aside>
  );
}
