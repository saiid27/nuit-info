import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Footprints, Route, Hand, Sparkles } from "lucide-react";
import { useApp } from "../state";
import { UI } from "../i18n";
import { href } from "../router";
import { ROOMS } from "../data/rooms";
import { TOURS } from "../data/tours";
import { Scene } from "../scenes/Scene";
import { TourIcon } from "../components/bits";
import { Spiral } from "../components/Spiral";
import { Intro, useNightClock } from "../components/Intro";
import { AnimatePresence } from "motion/react";
import { Sunrise } from "lucide-react";
import { Anomaly } from "../anomalies";
import { Shuffle } from "lucide-react";
import { T } from "../types";
import type { Palette } from "../types";

const HALL_PALETTE: Palette = { bg: ["#05071a", "#101a4d"], accent: "#ffd23f", accent2: "#7ef9ff", ink: "#fffbea" };

function TypedPrompt() {
  const { t, reduceMotion } = useApp();
  const text = t(UI.promptText);
  const [n, setN] = useState(reduceMotion ? text.length : 0);
  useEffect(() => {
    if (reduceMotion) return setN(text.length);
    setN(0);
    const id = setInterval(() => setN((v) => (v >= text.length ? (clearInterval(id), v) : v + 1)), 45);
    return () => clearInterval(id);
  }, [text, reduceMotion]);
  return (
    <figure className="prompt">
      <figcaption>{t(UI.promptLabel)}</figcaption>
      <code dir="auto">
        {text.slice(0, n)}
        <span className="caret" aria-hidden>
          ▍
        </span>
      </code>
    </figure>
  );
}

function TimeRibbon() {
  const { t, visited } = useApp();
  return (
    <nav className="ribbon" aria-label={t(UI.navMap)}>
      <ol>
        {ROOMS.map((r) => (
          <li key={r.year} className={r.year === 2026 ? "is-portal" : ""}>
            <a
              href={href(`room/${r.year}`)}
              style={{ ["--a" as string]: r.palette.accent, ["--b1" as string]: r.palette.bg[0], ["--b2" as string]: r.palette.bg[1] }}
              className={`ribbon-door ${visited.includes(r.year) ? "is-visited" : ""} ${r.wing}`}
              title={`${r.year} · ${t(r.title)}`}
            >
              {r.year === 2020 ? (
                // Anomaly: the letter O replaces the zeros of the lockdown year.
                <span className="mono" onClick={(e) => e.preventDefault()}>
                  <Anomaly id="2o2o" label="2O2O">2O2O</Anomaly>
                </span>
              ) : (
                <span className="mono">{r.year}</span>
              )}
              <span className="ribbon-title">{t(r.title)}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

const INTRO_KEY = "musee-des-nuits:intro";
const seenIntro = () => {
  try {
    return sessionStorage.getItem(INTRO_KEY) === "1";
  } catch {
    return true;
  }
};

export function Hall() {
  const { t, reduceMotion, pledge, savePledge } = useApp();
  const [intro, setIntro] = useState(() => !seenIntro() && !reduceMotion);
  const endIntro = () => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* private mode: the intro may replay, that's fine */
    }
    setIntro(false);
  };
  const night = useNightClock();
  const [draft, setDraft] = useState(pledge);
  const [saved, setSaved] = useState(false);

  return (
    <div className="hall">
      <AnimatePresence>{intro && <Intro onDone={endIntro} />}</AnimatePresence>
      <section className="hero" style={{ background: `linear-gradient(180deg, ${HALL_PALETTE.bg[0]}, ${HALL_PALETTE.bg[1]})` }}>
        <Scene kind="starfield" palette={HALL_PALETTE} density={1.3} still={reduceMotion} />
        <div className="hero-moon" aria-hidden />
        <div className="hero-inner">
          <motion.p className="kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {t(UI.hallKicker)}
          </motion.p>
          {night && (
            <p className="night-clock" role="timer" aria-live="off">
              <Sunrise size={16} aria-hidden />
              {t(T("Nuit en cours · lever du soleil dans", "Night in progress · sunrise in", "الليلة جارية · شروق الشمس بعد"))}{" "}
              <strong className="mono">
                {night.h} h {String(night.m).padStart(2, "0")}
              </strong>
              <span className="night-bar" aria-hidden>
                <span style={{ width: `${night.progress * 100}%` }} />
              </span>
            </p>
          )}
          <motion.h1 className="hero-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            {t(UI.hallTitle)}
          </motion.h1>
          <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            {t(UI.hallLead)}
          </motion.p>
          <TypedPrompt />
          <div className="row gap wrap">
            <a className="btn btn-accent btn-lg" href={href("room/2006")}>
              {t(UI.enter)} <ArrowRight size={18} aria-hidden className="flip-rtl" />
            </a>
            <a className="btn btn-ghost btn-lg" href={href("tours")}>
              {t(UI.startTour)}
            </a>
            <a className="btn btn-ghost btn-lg" href={href(`room/${ROOMS[Math.floor(Math.random() * ROOMS.length)].year}`)}>
              <Shuffle size={18} aria-hidden /> {t(T("Surprenez-moi", "Surprise me", "فاجئني"))}
            </a>
          </div>
        </div>
      </section>

      <section className="section spiral-section">
        <div className="spiral-intro">
          <p className="eyebrow">{t(T("Plan vivant", "Living map", "خريطة حيّة"))}</p>
          <h2 className="section-title">{t(T("La spirale du temps", "The spiral of time", "دوّامة الزمن"))}</h2>
          <p className="lead">
            {t(
              T(
                "Le musée s'enroule autour de 2006, la veille de la première Nuit. Chaque point est une salle ; plus on s'éloigne du centre, plus on avance dans le temps. Le portail doré de 2026 sépare l'archive des souvenirs du futur, en pointillés.",
                "The museum coils around 2006, the eve of the first Night. Each dot is a room; the further from the centre, the further in time. The golden 2026 portal separates the archive from the dotted future memories.",
                "يلتفّ المتحف حول 2006، عشية الليلة الأولى. كل نقطة قاعة؛ وكلما ابتعدت عن المركز تقدّمت في الزمن. تفصل بوابة 2026 الذهبية الأرشيف عن ذكريات المستقبل المنقّطة.",
              ),
            )}
          </p>
          <p className="muted small">{t(T("Astuce : Ctrl+K pour chercher une année ou un mot.", "Tip: Ctrl+K to search a year or a word.", "نصيحة: Ctrl+K للبحث عن سنة أو كلمة."))}</p>
        </div>
        <Spiral />
      </section>

      <section className="section">
        <TimeRibbon />
      </section>

      <section className="section wings">
        <a className="wing wing-past" href={href("room/2006")}>
          <span className="wing-years mono">2006 → 2026</span>
          <h2>{t(UI.wingPast)}</h2>
          <p>{t(UI.wingPastSub)}</p>
        </a>
        <a className="wing wing-portal" href={href("room/2026")} aria-label={t(UI.portal)}>
          <span className="portal-ring" aria-hidden />
          <span className="portal-label">{t(UI.portal)}</span>
        </a>
        <a className="wing wing-future" href={href("room/2027")}>
          <span className="wing-years mono">2027 → 2046</span>
          <h2>{t(UI.wingFuture)}</h2>
          <p>{t(UI.wingFutureSub)}</p>
        </a>
      </section>

      <section className="section">
        <h2 className="section-title">{t(UI.howTo)}</h2>
        <ol className="how">
          <li>
            <Footprints aria-hidden />
            <span>{t(UI.how1)}</span>
          </li>
          <li>
            <Route aria-hidden />
            <span>{t(UI.how2)}</span>
          </li>
          <li>
            <Hand aria-hidden />
            <span>{t(UI.how3)}</span>
          </li>
        </ol>
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">{t(UI.toursTitle)}</h2>
          <a className="link" href={href("tours")}>
            {t(UI.navTours)} →
          </a>
        </div>
        <div className="tour-strip">
          {TOURS.map((tour) => (
            <a key={tour.id} href={href(`tour/${tour.id}`)} className="tour-chip" style={{ ["--c" as string]: tour.color }}>
              <span className="tour-chip-icon">
                <TourIcon icon={tour.icon} />
              </span>
              <span>
                <strong>{t(tour.title)}</strong>
                <small>
                  {t(tour.guide.name)} · {tour.stops.length} {t(UI.stops)}
                </small>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="section stats" aria-label={t(UI.stats)}>
        {[
          [ROOMS.length, UI.statRooms],
          [TOURS.length, UI.statTours],
          [20, UI.statNights],
          [3, UI.statLangs],
        ].map(([n, l], i) => (
          <div key={i} className="stat">
            <span className="big-num">{n as number}</span>
            <span>{t(l as typeof UI.statRooms)}</span>
          </div>
        ))}
      </section>

      <section className="section build">
        <Sparkles aria-hidden className="build-icon" />
        <h2 className="section-title">{t(UI.buildTitle)}</h2>
        <p className="lead">{t(UI.buildLead)}</p>
        <form
          className="pledge"
          onSubmit={(e) => {
            e.preventDefault();
            savePledge(draft.trim());
            setSaved(true);
          }}
        >
          <label className="sr-only" htmlFor="pledge">
            {t(UI.pledgePh)}
          </label>
          <input id="pledge" value={draft} maxLength={140} placeholder={t(UI.pledgePh)} onChange={(e) => { setDraft(e.target.value); setSaved(false); }} dir="auto" />
          <button className="btn btn-accent" disabled={!draft.trim()}>
            {t(UI.pledgeBtn)}
          </button>
        </form>
        {saved && (
          <p className="artifact-done" role="status">
            {t(UI.pledgeSaved)}
          </p>
        )}
      </section>
    </div>
  );
}
