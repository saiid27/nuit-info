import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, X, Gem, Check, Ticket, DoorOpen } from "lucide-react";
import { useApp } from "../state";
import { UI } from "../i18n";
import { go, href } from "../router";
import { TOURS } from "../data/tours";
import { roomByYear } from "../data/rooms";
import { Scene } from "../scenes/Scene";
import { TourIcon } from "../components/bits";
import type { Tour, TourStop } from "../types";

export function ToursPage() {
  const { t, tours: done } = useApp();
  return (
    <div className="page">
      <header className="page-head">
        <h1>{t(UI.toursTitle)}</h1>
        <p className="lead">{t(UI.toursLead)}</p>
      </header>
      <ul className="tour-cards">
        {TOURS.map((tour, i) => {
          const years = tour.stops.map((s) => s.year);
          return (
            <motion.li key={tour.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <a href={href(`tour/${tour.id}`)} className="tour-card" style={{ ["--c" as string]: tour.color }}>
                <span className="tour-card-icon">
                  <TourIcon icon={tour.icon} size={28} />
                </span>
                <h2>{t(tour.title)}</h2>
                <p>{t(tour.subtitle)}</p>
                <p className="tour-guide">
                  <strong>{t(tour.guide.name)}</strong>, {t(tour.guide.role)}
                </p>
                <div className="tour-timeline" aria-hidden>
                  {years.map((y) => (
                    <span key={y} style={{ insetInlineStart: `${((y - 2006) / 40) * 100}%` }} className={y > 2026 ? "f" : ""} />
                  ))}
                </div>
                <p className="mono small muted">
                  {years[0]} → {years[years.length - 1]} · {tour.stops.length} {t(UI.stops)}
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

export function TourPlayer({ tour, step }: { tour: Tour; step: number }) {
  const { t, lang, reduceMotion, finishTour, addCrystal } = useApp();
  const total = tour.stops.length;
  const atEnd = step >= total;
  const stop = tour.stops[Math.min(step, total - 1)];
  const room = roomByYear(stop.year)!;
  const shownYear = useRollingYear(stop.year, reduceMotion);
  const [earned, setEarned] = useState<Set<number>>(new Set());
  const liveRef = useRef<HTMLDivElement>(null);

  const goStep = useCallback((n: number) => go(`tour/${tour.id}?step=${Math.max(0, Math.min(total, n))}`), [tour.id, total]);

  useEffect(() => {
    if (atEnd) finishTour(tour.id);
  }, [atEnd, finishTour, tour.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea")) return;
      const fwd = lang === "ar" ? "ArrowLeft" : "ArrowRight";
      const back = lang === "ar" ? "ArrowRight" : "ArrowLeft";
      if (e.key === fwd && !atEnd) goStep(step + 1);
      if (e.key === back && step > 0) goStep(step - 1);
      if (e.key === "Escape") go("tours");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, atEnd, goStep, lang]);

  useEffect(() => {
    liveRef.current?.focus({ preventScroll: true });
  }, [step]);

  const p = room.palette;
  const vars = {
    ["--a" as string]: p.accent,
    ["--a2" as string]: p.accent2,
    ["--b1" as string]: p.bg[0],
    ["--b2" as string]: p.bg[1],
    ["--ink" as string]: p.ink,
    ["--c" as string]: tour.color,
  };
  const years = tour.stops.map((s) => s.year);

  return (
    <div className="player" style={vars}>
      <Scene kind={atEnd ? "starfield" : room.scene.kind} palette={p} glyphs={room.scene.glyphs} density={room.scene.density} still={reduceMotion} />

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
              className={`track-dot ${i === step ? "is-on" : ""} ${i < step ? "is-past" : ""} ${y > 2026 ? "f" : ""}`}
              style={{ insetInlineStart: `${((y - 2006) / 40) * 100}%` }}
              onClick={() => goStep(i)}
              aria-label={`${y}`}
              aria-current={i === step ? "step" : undefined}
            />
          </li>
        ))}
        <li className="track-portal" style={{ insetInlineStart: "50%" }} aria-hidden />
      </ol>

      <div className="player-stage" ref={liveRef} tabIndex={-1} aria-live="polite">
        <AnimatePresence mode="wait">
          {!atEnd ? (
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
                  <p className="guide-text">{t(stop.text)}</p>
                </div>
              </div>
              {stop.ask && <Ask key={step} ask={stop.ask} onRight={() => {
                    if (earned.has(step)) return;
                    addCrystal();
                    setEarned((s) => new Set(s).add(step));
                  }} />}
              <a className="link" href={href(`room/${stop.year}`)}>
                <DoorOpen size={16} aria-hidden /> {t(UI.openRoom)} {stop.year}
              </a>
            </motion.div>
          ) : (
            <motion.div key="end" className="player-card ticket-wrap" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <p className="eyebrow">{t(UI.tourEnd)}</p>
              <div className="ticket" style={{ ["--c" as string]: tour.color }}>
                <div className="ticket-main">
                  <p className="ticket-kicker">
                    <Ticket size={16} aria-hidden /> {t(UI.ticket)} · {t(UI.brand)}
                  </p>
                  <h2>{t(tour.title)}</h2>
                  <p>{t(UI.tourEndLead)}</p>
                  <p className="mono">
                    {years[0]} → {years[years.length - 1]} · {total} {t(UI.stops)}
                  </p>
                </div>
                <div className="ticket-stub">
                  <span className="big-num">{earned.size}</span>
                  <span>{t(UI.crystals)}</span>
                </div>
              </div>
              <div className="row gap wrap center">
                <button className="btn" onClick={() => goStep(0)}>
                  {t(UI.replay)}
                </button>
                <a className="btn btn-accent" href={href("tours")}>
                  {t(UI.otherTour)}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="player-nav">
        <button className="btn" disabled={step === 0} onClick={() => goStep(step - 1)}>
          <ArrowLeft size={18} aria-hidden className="flip-rtl" /> {t(UI.prev)}
        </button>
        <span className="muted small hide-sm">{t(UI.keyboard)}</span>
        <button className="btn btn-accent" disabled={atEnd} onClick={() => goStep(step + 1)}>
          {t(UI.next)} <ArrowRight size={18} aria-hidden className="flip-rtl" />
        </button>
      </div>
    </div>
  );
}
