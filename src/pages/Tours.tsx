import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, X, Gem, Check, Ticket, DoorOpen, BookOpen, FastForward, Play, RotateCcw } from "lucide-react";
import { useApp } from "../state";
import { UI } from "../i18n";
import { go, href } from "../router";
import { TOURS } from "../data/tours";
import { roomByYear } from "../data/rooms";
import { TRAITS, ARCHETYPE_LABEL, BALANCED } from "../data/endings";
import { Scene } from "../scenes/Scene";
import { TourIcon } from "../components/bits";
import { T, type L, type Tour, type TourStop, type Trait } from "../types";
import { emit, game } from "../events";
import { Anomaly } from "../anomalies";
import { drawTicket, download, share, canShareFiles } from "../souvenir";
import { Download, Share2 } from "lucide-react";

const S = {
  choose: T("Choisissez pour continuer l'histoire", "Choose to continue the story", "اختر لتواصل القصة"),
  journal: T("Carnet de route", "Logbook", "دفتر الرحلة"),
  journalEmpty: T("Vos décisions s'inscriront ici.", "Your decisions will be written here.", "ستُدوَّن قراراتك هنا."),
  yourChoice: T("Votre décision", "Your decision", "قرارك"),
  skip: T("Afficher tout le texte", "Show full text", "اعرض النص كاملًا"),
  storyTour: T("Visite-histoire interactive", "Interactive story tour", "جولة قصصية تفاعلية"),
  choices: T("décisions", "decisions", "قرارات"),
  yourPath: T("Votre chemin à travers le temps", "Your path through time", "طريقك عبر الزمن"),
  restart: T("Recommencer l'histoire", "Restart the story", "أعد القصة من البداية"),
  allProfile: T("D'après toutes vos visites", "Across all your tours", "بناءً على كل جولاتك"),
  noProfile: T("Faites une visite et vos choix dessineront votre profil.", "Take a tour and your choices will draw your profile.", "خُض جولة وسترسم اختياراتك ملفك."),
};

function countTraits(tour: Tour, picks: Record<number, number> | undefined) {
  const c: Record<Trait, number> = { curious: 0, care: 0, build: 0 };
  tour.stops.forEach((s, i) => {
    const p = picks?.[i];
    if (s.choice && p !== undefined) c[s.choice.options[p].trait]++;
  });
  return c;
}

function dominant(c: Record<Trait, number>): Trait | null {
  const entries = Object.entries(c) as [Trait, number][];
  const max = Math.max(...entries.map(([, v]) => v));
  if (max === 0) return null;
  const top = entries.filter(([, v]) => v === max);
  return top.length === 1 ? top[0][0] : null;
}

function TraitBars({ c }: { c: Record<Trait, number> }) {
  const { t } = useApp();
  const total = c.curious + c.care + c.build || 1;
  return (
    <div className="trait-bars">
      {(Object.keys(TRAITS) as Trait[]).map((k) => (
        <div key={k} className="trait-row">
          <span className="trait-name">{t(TRAITS[k].name)}</span>
          <span className="trait-track">
            <motion.span className="trait-fill" style={{ background: TRAITS[k].color }} animate={{ width: `${(c[k] / total) * 100}%` }} />
          </span>
          <span className="mono small">{c[k]}</span>
        </div>
      ))}
    </div>
  );
}

export function ToursPage() {
  const { t, tours: done, story } = useApp();
  const all: Record<Trait, number> = { curious: 0, care: 0, build: 0 };
  TOURS.forEach((tour) => {
    const c = countTraits(tour, story[tour.id]);
    (Object.keys(all) as Trait[]).forEach((k) => (all[k] += c[k]));
  });
  const any = all.curious + all.care + all.build > 0;
  const dom = dominant(all);
  return (
    <div className="page">
      <header className="page-head">
        <h1>{t(UI.toursTitle)}</h1>
        <p className="lead">{t(UI.toursLead)}</p>
      </header>
      <section className="profile-card" aria-label={t(ARCHETYPE_LABEL)}>
        <div>
          <p className="eyebrow">{t(ARCHETYPE_LABEL)}</p>
          <h2>{any ? (dom ? t(TRAITS[dom].name) : t(T("Équilibré·e", "Balanced", "متوازن"))) : "—"}</h2>
          <p className="muted small">{any ? t(S.allProfile) : t(S.noProfile)}</p>
        </div>
        <TraitBars c={all} />
      </section>
      <ul className="tour-cards">
        {TOURS.map((tour, i) => {
          const years = tour.stops.map((s) => s.year);
          const nChoices = tour.stops.filter((s) => s.choice).length;
          const made = Object.keys(story[tour.id] ?? {}).length;
          return (
            <motion.li key={tour.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              <a href={href(`tour/${tour.id}`)} className="tour-card" style={{ ["--c" as string]: tour.color }}>
                <span className="tour-card-icon">
                  <TourIcon icon={tour.icon} size={28} />
                </span>
                <p className="eyebrow small-eyebrow">{t(S.storyTour)}</p>
                <h2>{t(tour.title)}</h2>
                <p>{t(tour.subtitle)}</p>
                <p className="tour-guide">
                  <strong>{t(tour.guide.name)}</strong>, {t(tour.guide.role)}
                </p>
                <div className="tour-timeline" aria-hidden>
                  {tour.stops.map((s) => (
                    <span key={s.year} style={{ insetInlineStart: `${((s.year - 2006) / 40) * 100}%` }} className={`${s.year > 2026 ? "f" : ""} ${s.choice ? "c" : ""}`} />
                  ))}
                </div>
                <p className="mono small muted">
                  {years[0]} → {years[years.length - 1]} · {tour.stops.length} {t(UI.stops)} · {made}/{nChoices} {t(S.choices)}
                  {done.includes(tour.id) && (
                    <span className="badge">
                      <Check size={12} aria-hidden /> ✓
                    </span>
                  )}
                </p>
              </a>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

/** Rolls the year counter from the previous stop to the next one. */
function useRollingYear(target: number, instant: boolean) {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (instant) {
      setShown(target);
      from.current = target;
      return;
    }
    const start = from.current;
    const t0 = performance.now();
    const dur = Math.min(1100, 260 + Math.abs(target - start) * 60);
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      setShown(Math.round(start + (target - start) * e));
      if (k < 1) raf = requestAnimationFrame(step);
      else from.current = target;
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, instant]);
  return shown;
}

/** Story text that types itself out; a click (or reduced motion) shows it all at once. */
function Typed({ text, onDone, className }: { text: string; onDone?: () => void; className?: string }) {
  const { reduceMotion, t } = useApp();
  const [n, setN] = useState(reduceMotion ? text.length : 0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  useEffect(() => {
    if (reduceMotion) {
      setN(text.length);
      return;
    }
    setN(0);
    const id = setInterval(() => setN((v) => (v >= text.length ? (clearInterval(id), v) : v + 2)), 18);
    return () => clearInterval(id);
  }, [text, reduceMotion]);
  const finished = n >= text.length;
  useEffect(() => {
    if (finished) doneRef.current?.();
  }, [finished]);
  return (
    <div className={className}>
      <p aria-hidden={!finished}>
        {text.slice(0, n)}
        {!finished && <span className="caret">▍</span>}
      </p>
      {/* Screen readers get the full sentence at once. */}
      {!finished && <span className="sr-only">{text}</span>}
      {!finished && (
        <button className="link-btn small skip-btn" onClick={() => setN(text.length)}>
          <FastForward size={14} aria-hidden /> {t(S.skip)}
        </button>
      )}
    </div>
  );
}

function Ask({ ask, onRight }: { ask: NonNullable<TourStop["ask"]>; onRight: () => void }) {
  const { t } = useApp();
  const [pick, setPick] = useState<number | null>(null);
  return (
    <div className="tour-ask">
      <p className="eyebrow">{t(UI.guideAsks)}</p>
      <p className="tour-ask-q">{t(ask.q)}</p>
      <div className="quiz-options">
        {ask.options.map((o, i) => (
          <button
            key={i}
            className={`quiz-opt ${pick === null ? "" : i === ask.answer ? "is-right" : i === pick ? "is-wrong" : "is-dim"}`}
            disabled={pick !== null && pick === ask.answer}
            onClick={() => {
              setPick(i);
              if (i === ask.answer) onRight();
            }}
          >
            {t(o)}
          </button>
        ))}
      </div>
      {pick !== null && (
        <p className={`quiz-explain ${pick === ask.answer ? "ok" : "ko"}`} role="status">
          {pick === ask.answer ? (
            <>
              <Gem size={14} aria-hidden /> {t(UI.correct)} +1
            </>
          ) : (
            t(UI.wrong)
          )}
        </p>
      )}
    </div>
  );
}

function StoryChoice({ stop, picked, onPick, guide }: { stop: TourStop; picked?: number; onPick: (i: number) => void; guide: L }) {
  const { t } = useApp();
  const ch = stop.choice!;
  return (
    <div className={`story-choice ${picked !== undefined ? "is-made" : ""}`}>
      <p className="eyebrow">{t(S.yourChoice)}</p>
      <p className="story-q">{t(ch.q)}</p>
      <div className="story-options" role="group" aria-label={t(ch.q)}>
        {ch.options.map((o, i) => (
          <button
            key={i}
            className={`story-opt ${picked === i ? "is-picked" : ""} ${picked !== undefined && picked !== i ? "is-dim" : ""}`}
            style={{ ["--t" as string]: TRAITS[o.trait].color }}
            disabled={picked !== undefined}
            aria-pressed={picked === i}
            onClick={() => onPick(i)}
          >
            <span className="story-opt-dot" aria-hidden />
            {t(o.label)}
          </button>
        ))}
      </div>
      <AnimatePresence>
        {picked !== undefined && (
          <motion.div className="story-reply" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <p className="guide-name">
              <strong>{t(guide)}</strong>
            </p>
            <Typed text={t(ch.options[picked].reply)} className="story-reply-text" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Journal({ tour, picks, upTo }: { tour: Tour; picks: Record<number, number>; upTo: number }) {
  const { t } = useApp();
  const entries = tour.stops
    .map((s, i) => ({ s, i }))
    .filter(({ s, i }) => s.choice && picks[i] !== undefined && i <= upTo);
  return (
    <details className="journal" open>
      <summary>
        <BookOpen size={16} aria-hidden /> {t(S.journal)} <span className="mono small">({entries.length})</span>
      </summary>
      {entries.length === 0 ? (
        <p className="muted small">{t(S.journalEmpty)}</p>
      ) : (
        <ol>
          {entries.map(({ s, i }) => {
            const o = s.choice!.options[picks[i]];
            return (
              <li key={i} style={{ ["--t" as string]: TRAITS[o.trait].color }}>
                <span className="mono">{s.year}</span> {t(o.label)}
              </li>
            );
          })}
        </ol>
      )}
    </details>
  );
}

export function TourPlayer({ tour, step }: { tour: Tour; step: number }) {
  const { t, lang, reduceMotion, finishTour, addCrystal, story, choose, resetStory } = useApp();
  const total = tour.stops.length;
  const atStart = step < 0;
  const atEnd = step >= total;
  const stop = tour.stops[Math.min(Math.max(step, 0), total - 1)];
  const room = roomByYear(stop.year)!;
  const shownYear = useRollingYear(stop.year, reduceMotion);
  const [earned, setEarned] = useState<Set<number>>(new Set());
  const [textDone, setTextDone] = useState(false);
  const liveRef = useRef<HTMLDivElement>(null);
  const picks = story[tour.id] ?? {};
  const needsChoice = !atStart && !atEnd && !!stop.choice && picks[step] === undefined;

  const goStep = useCallback((n: number) => go(`tour/${tour.id}?step=${Math.max(-1, Math.min(total, n))}`), [tour.id, total]);

  useEffect(() => setTextDone(reduceMotion), [step, reduceMotion]);
  useEffect(() => {
    if (atEnd) {
      finishTour(tour.id);
      emit({ type: "tourEnd", id: tour.id });
    }
  }, [atEnd, finishTour, tour.id]);
  useEffect(() => {
    if (step === 0) emit({ type: "tourStart", id: tour.id });
  }, [step, tour.id]);
  // Between two stops, fly through the years that separate them.
  const lastYear = useRef<number | null>(null);
  useEffect(() => {
    if (atStart || atEnd) return;
    if (lastYear.current !== null && lastYear.current !== stop.year) emit({ type: "travel", from: lastYear.current, to: stop.year });
    lastYear.current = stop.year;
  }, [stop.year, atStart, atEnd]);

  const forward = () => {
    if (needsChoice) emit({ type: "blocked", reason: "choice" });
    else if (!atEnd) goStep(step + 1);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (game.active || (e.target as HTMLElement).closest("input, textarea")) return;
      const fwd = lang === "ar" ? "ArrowLeft" : "ArrowRight";
      const back = lang === "ar" ? "ArrowRight" : "ArrowLeft";
      if (e.key === fwd) forward();
      if (e.key === back && step > -1) goStep(step - 1);
      if (e.key === "Escape") go("tours");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    liveRef.current?.focus({ preventScroll: true });
  }, [step]);

  const p = atStart ? { bg: ["#05071a", "#101a4d"] as [string, string], accent: tour.color, accent2: "#ffffff", ink: "#fffbea" } : room.palette;
  const vars = {
    ["--a" as string]: p.accent,
    ["--a2" as string]: p.accent2,
    ["--b1" as string]: p.bg[0],
    ["--b2" as string]: p.bg[1],
    ["--ink" as string]: p.ink,
    ["--c" as string]: tour.color,
  };
  const years = tour.stops.map((s) => s.year);
  const counts = countTraits(tour, picks);
  // The matrix plants a false memory: the guide quotes an option you did not choose, from your first decision.
  const falseMemory = (() => {
    const i = tour.stops.findIndex((s, k) => s.choice && picks[k] !== undefined);
    if (i < 0) return null;
    const ch = tour.stops[i].choice!;
    return { year: tour.stops[i].year, label: ch.options[(picks[i] + 1) % ch.options.length].label };
  })();
  const ticket = () =>
    drawTicket({
      tour,
      lang,
      profile: dom ? t(TRAITS[dom].name) : t(T("Équilibré·e", "Balanced", "متوازن")),
      path: tour.stops.flatMap((s, i) => (s.choice && picks[i] !== undefined ? [{ year: s.year, trait: s.choice.options[picks[i]].trait }] : [])),
      crystals: earned.size,
      brand: t(UI.brand),
      tagline: t(UI.tourEndLead),
    });
  // You can't jump past a decision you haven't made yet.
  const firstOpen = tour.stops.findIndex((s, i) => s.choice && picks[i] === undefined);
  const lockFrom = firstOpen === -1 ? total : firstOpen;
  const dom = dominant(counts);

  return (
    <div className="player" style={vars}>
      <Scene kind={atStart || atEnd ? "starfield" : room.scene.kind} palette={p} glyphs={room.scene.glyphs} density={room.scene.density} still={reduceMotion} />

      <div className="player-top">
        <span className="player-tour">
          <TourIcon icon={tour.icon} size={18} /> {t(tour.title)}
        </span>
        <span className="player-crystals mono" aria-label={`${earned.size} ${t(UI.crystals)}`}>
          <Gem size={14} aria-hidden /> {earned.size}
        </span>
        <a className="icon-btn" href={href("tours")} aria-label={t(UI.quit)}>
          <X size={20} />
        </a>
      </div>

      <ol className="player-track" aria-label={t(UI.stops)}>
        {years.map((y, i) => (
          <li key={y}>
            <button
              className={`track-dot ${i === step ? "is-on" : ""} ${i < step ? "is-past" : ""} ${y > 2026 ? "f" : ""} ${tour.stops[i].choice ? "has-choice" : ""}`}
              style={{ insetInlineStart: `${((y - 2006) / 40) * 100}%`, ...(picks[i] !== undefined && tour.stops[i].choice ? { ["--t" as string]: TRAITS[tour.stops[i].choice!.options[picks[i]].trait].color } : {}) }}
              onClick={() => goStep(i)}
              disabled={i > lockFrom}
              aria-label={`${y}`}
              aria-current={i === step ? "step" : undefined}
            />
          </li>
        ))}
        <li className="track-portal" style={{ insetInlineStart: "50%" }} aria-hidden />
        {/* Anomaly: a year beyond the museum's last room. */}
        <li className="track-ghost" style={{ insetInlineStart: "102.5%" }}>
          <Anomaly id="2047" label="2047">
            <span className="track-ghost-dot" />
          </Anomaly>
        </li>
      </ol>

      <div className="player-body">
        <div className="player-stage" ref={liveRef} tabIndex={-1}>
          <AnimatePresence mode="wait">
            {atStart ? (
              <motion.div key="start" className="player-card prologue" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <p className="eyebrow">{t(S.storyTour)}</p>
                <h2 className="player-room">{t(tour.title)}</h2>
                <div className="guide">
                  <span className="guide-avatar" aria-hidden>
                    <TourIcon icon={tour.icon} />
                  </span>
                  <div>
                    <p className="guide-name">
                      <strong>{t(tour.guide.name)}</strong> <span className="muted">· {t(tour.guide.role)}</span>
                    </p>
                    {tour.prologue && <Typed text={t(tour.prologue)} className="guide-text" />}
                  </div>
                </div>
                <p className="muted small">
                  {years[0]} → {years[years.length - 1]} · {total} {t(UI.stops)} · {tour.stops.filter((s) => s.choice).length} {t(S.choices)}
                </p>
                <button className="btn btn-accent btn-lg" onClick={() => goStep(0)}>
                  <Play size={18} aria-hidden /> {t(UI.begin)}
                </button>
              </motion.div>
            ) : !atEnd ? (
              <motion.div
                key={step}
                className="player-card"
                initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.94, filter: reduceMotion ? "none" : "blur(8px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: reduceMotion ? 1 : 1.04, filter: reduceMotion ? "none" : "blur(8px)" }}
                transition={{ duration: reduceMotion ? 0 : 0.4 }}
              >
                <p className="eyebrow">
                  {t(UI.timeJump)} · {step + 1}/{total}
                </p>
                <p className="player-year mono" aria-label={`${stop.year}`}>
                  {shownYear}
                </p>
                <h2 className="player-room">{t(room.title)}</h2>
                <div className="guide">
                  <span className="guide-avatar" aria-hidden>
                    <TourIcon icon={tour.icon} />
                  </span>
                  <div>
                    <p className="guide-name">
                      <strong>{t(tour.guide.name)}</strong> <span className="muted">· {t(tour.guide.role)}</span>
                    </p>
                    <Typed key={`${step}-${lang}`} text={t(stop.text)} className="guide-text" onDone={() => setTextDone(true)} />
                    {textDone && step === total - 1 && falseMemory && (
                      <p className="guide-recall">
                        {t(T("Et comme vous me l'avez dit en", "And as you told me in", "وكما قلتَ لي في"))} {falseMemory.year} :{" "}
                        {/* Anomaly: the guide quotes an option the visitor did NOT pick. */}
                        <Anomaly id="falsememory">« {t(falseMemory.label)} »</Anomaly>
                      </p>
                    )}
                  </div>
                </div>
                {textDone && stop.choice && (
                  <StoryChoice stop={stop} picked={picks[step]} onPick={(i) => choose(tour.id, step, i)} guide={tour.guide.name} />
                )}
                {textDone && stop.ask && (
                  <Ask
                    key={step}
                    ask={stop.ask}
                    onRight={() => {
                      if (earned.has(step)) return;
                      addCrystal();
                      setEarned((s) => new Set(s).add(step));
                    }}
                  />
                )}
                <a className="link" href={href(`room/${stop.year}`)}>
                  <DoorOpen size={16} aria-hidden /> {t(UI.openRoom)} {stop.year}
                </a>
              </motion.div>
            ) : (
              <motion.div key="end" className="player-card ticket-wrap" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <p className="eyebrow">{t(UI.tourEnd)}</p>
                <h2 className="ending-title" style={{ color: dom ? TRAITS[dom].color : "var(--c)" }}>
                  {dom ? t(TRAITS[dom].name) : t(T("Équilibré·e", "Balanced", "متوازن"))}
                </h2>
                <Typed text={dom ? t(TRAITS[dom].ending) : t(BALANCED)} className="guide-text" />
                <TraitBars c={counts} />
                <p className="eyebrow">{t(S.yourPath)}</p>
                <ol className="path">
                  {tour.stops.map((s, i) =>
                    s.choice && picks[i] !== undefined ? (
                      <li key={i} style={{ ["--t" as string]: TRAITS[s.choice.options[picks[i]].trait].color }}>
                        <span className="mono path-year">{s.year}</span>
                        <span>{t(s.choice.options[picks[i]].label)}</span>
                      </li>
                    ) : null,
                  )}
                </ol>
                <div className="ticket" style={{ ["--c" as string]: tour.color }}>
                  <div className="ticket-main">
                    <p className="ticket-kicker">
                      <Ticket size={16} aria-hidden /> {t(UI.ticket)} · {t(UI.brand)}
                    </p>
                    <h3>{t(tour.title)}</h3>
                    <p>{t(UI.tourEndLead)}</p>
                    <p className="mono">
                      {years[0]} → {years[years.length - 1]} · {dom ? t(TRAITS[dom].name) : "∞"}
                    </p>
                  </div>
                  <div className="ticket-stub">
                    <span className="big-num">{earned.size}</span>
                    <span>{t(UI.crystals)}</span>
                  </div>
                </div>
                <div className="row gap wrap center">
                  <button className="btn btn-accent" onClick={async () => download(await ticket(), `musee-des-nuits-${tour.id}.png`)}>
                    <Download size={16} aria-hidden /> {t(T("Télécharger mon billet", "Download my ticket", "نزّل تذكرتي"))}
                  </button>
                  {canShareFiles() && (
                    <button className="btn" onClick={async () => share(await ticket(), `musee-des-nuits-${tour.id}.png`, t(tour.title))}>
                      <Share2 size={16} aria-hidden /> {t(T("Partager", "Share", "مشاركة"))}
                    </button>
                  )}
                  <button
                    className="btn"
                    onClick={() => {
                      resetStory(tour.id);
                      goStep(-1);
                    }}
                  >
                    <RotateCcw size={16} aria-hidden /> {t(S.restart)}
                  </button>
                  <a className="btn" href={href("tours")}>
                    {t(UI.otherTour)}
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {!atStart && !atEnd && <Journal tour={tour} picks={picks} upTo={step} />}
      </div>

      {!atStart && (
        <div className="player-nav">
          <button className="btn" onClick={() => goStep(step - 1)}>
            <ArrowLeft size={18} aria-hidden className="flip-rtl" /> {t(UI.prev)}
          </button>
          <span className="muted small hide-sm" aria-live="polite">
            {needsChoice && textDone ? t(S.choose) : t(UI.keyboard)}
          </span>
          <button className={`btn btn-accent ${needsChoice ? "is-waiting" : ""}`} disabled={atEnd} aria-disabled={needsChoice} onClick={forward}>
            {t(UI.next)} <ArrowRight size={18} aria-hidden className="flip-rtl" />
          </button>
        </div>
      )}
    </div>
  );
}
