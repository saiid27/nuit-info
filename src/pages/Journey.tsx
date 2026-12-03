import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, Pause, Play, DoorOpen, Mouse } from "lucide-react";
import { useApp } from "../state";
import { UI } from "../i18n";
import { go, href } from "../router";
import { ROOMS } from "../data/rooms";
import { emit, game } from "../events";
import { ERA_NAMES, eraOf, T } from "../types";
import type { TimeTunnel, RelicHit } from "../scenes/tunnel";
import { RELICS } from "../data/relics";
import { KindIcon } from "../components/bits";

const J = {
  title: T("Le Voyage", "The Journey", "الرحلة"),
  hint: T(
    "Faites défiler, glissez ou utilisez les flèches pour voyager d'une année à l'autre.",
    "Scroll, drag or use the arrow keys to travel from year to year.",
    "مرّر أو اسحب أو استخدم الأسهم للسفر من سنة إلى أخرى.",
  ),
  play: T("Voyage automatique", "Autopilot", "رحلة تلقائية"),
  pause: T("Pause", "Pause", "إيقاف مؤقت"),
  enter: T("Entrer dans", "Step into", "ادخل إلى"),
  slider: T("Année de destination", "Destination year", "سنة الوصول"),
  relics: T("Objets flottants de cette année", "Floating objects from this year", "أشياء طافية من هذه السنة"),
  open: T("Cliquez pour voir l'œuvre", "Click to see the exhibit", "انقر لرؤية المعروض"),
  loading: T("Ouverture du tunnel temporel…", "Opening the time tunnel…", "فتح النفق الزمني…"),
  noGl: T(
    "Votre navigateur ne peut pas afficher le tunnel 3D. Le plan du musée vous attend.",
    "Your browser can't display the 3D tunnel. The museum map is waiting for you.",
    "لا يستطيع متصفحك عرض النفق ثلاثي الأبعاد. خريطة المتحف بانتظارك.",
  ),
};

export function Journey({ startYear }: { startYear?: number }) {
  const { t, lang, reduceMotion, visited } = useApp();
  const canvas = useRef<HTMLCanvasElement>(null);
  const tunnel = useRef<TimeTunnel | null>(null);
  const [pos, setPos] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [auto, setAuto] = useState(false);
  const [moved, setMoved] = useState(false);
  const [hover, setHover] = useState<RelicHit | null>(null);
  const openRelic = (h: RelicHit) => go(`room/${h.year}?ex=${h.exhibit}`);
  const idx = Math.round(pos);
  const room = ROOMS[idx];
  const startIdx = Math.max(0, ROOMS.findIndex((r) => r.year === (startYear ?? 2006)));

  // Build the tunnel (three.js is loaded only here and in the flight layer).
  useEffect(() => {
    let disposed = false;
    import("../scenes/tunnel")
      .then(({ TimeTunnel }) => {
        if (disposed || !canvas.current) return;
        try {
          const tn = new TimeTunnel(canvas.current, { rooms: ROOMS, lang, reduceMotion, shift: lang === "ar" ? -0.14 : 0.14, onMove: (p) => setPos(p) });
          tunnel.current = tn;
          // arrive from a little before the start, as if landing
          tn.jumpTo(Math.max(0, startIdx - (reduceMotion ? 0 : 1.6)));
          tn.setTarget(startIdx);
          tn.start();
          setReady(true);
        } catch {
          setFailed(true);
        }
      })
      .catch(() => setFailed(true));
    const onResize = () => tunnel.current?.resize();
    window.addEventListener("resize", onResize);
    return () => {
      disposed = true;
      window.removeEventListener("resize", onResize);
      tunnel.current?.dispose();
      tunnel.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, reduceMotion]);

  useEffect(() => emit({ type: "page", page: "voyage" }), []);

  const nudge = (d: number) => {
    const tn = tunnel.current;
    if (!tn) return;
    setMoved(true);
    tn.setTarget(Math.round(tn.target) + d);
  };

  // Wheel, drag and swipe move freely, then settle on the nearest year.
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let settle: ReturnType<typeof setTimeout>;
    const snap = () => {
      clearTimeout(settle);
      settle = setTimeout(() => tunnel.current && tunnel.current.setTarget(Math.round(tunnel.current.target)), 180);
    };
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const tn = tunnel.current;
      if (!tn) return;
      setMoved(true);
      setAuto(false);
      tn.setTarget(tn.target + (e.deltaY + e.deltaX) * 0.0045);
      snap();
    };
    let drag: { x: number; y: number; t0: number; moved: boolean } | null = null;
    const ndc = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      return [((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1] as const;
    };
    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY, t0: tunnel.current?.target ?? 0, moved: false };
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag && tunnel.current) {
        const h = tunnel.current.pick(...ndc(e));
        setHover((o) => (o?.year === h?.year && o?.exhibit === h?.exhibit ? o : h));
        el.style.cursor = h ? "pointer" : "";
        return;
      }
      if (!drag || !tunnel.current) return;
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) drag.moved = true;
      if (!drag.moved) return;
      setMoved(true);
      setAuto(false);
      const dy = drag.y - e.clientY;
      const dx = (drag.x - e.clientX) * (lang === "ar" ? -1 : 1);
      tunnel.current.setTarget(drag.t0 + (Math.abs(dy) > Math.abs(dx) ? dy : dx) / 90);
    };
    const up = (e: PointerEvent) => {
      const tap = drag && !drag.moved;
      drag = null;
      snap();
      // a tap (no drag) on a relic opens its exhibit
      if (tap && tunnel.current) {
        const h = tunnel.current.pick(...ndc(e));
        if (h) openRelic(h);
      }
    };
    el.addEventListener("wheel", wheel, { passive: false });
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("wheel", wheel);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, [lang, ready]);

  // Keyboard: arrows step a year, PageUp/Down five, Home/End the ends, Space autopilot, Enter steps in.
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (game.active || (e.target as HTMLElement).closest("input, textarea, [role=dialog]")) return;
      const fwd = lang === "ar" ? "ArrowLeft" : "ArrowRight";
      const back = lang === "ar" ? "ArrowRight" : "ArrowLeft";
      const map: Record<string, number> = { [fwd]: 1, ArrowDown: 1, [back]: -1, ArrowUp: -1, PageDown: 5, PageUp: -5 };
      if (e.key in map) {
        e.preventDefault();
        setAuto(false);
        nudge(map[e.key]);
      } else if (e.key === "Home") tunnel.current?.setTarget(0);
      else if (e.key === "End") tunnel.current?.setTarget(ROOMS.length - 1);
      else if (e.key === " ") {
        e.preventDefault();
        setAuto((a) => !a);
      } else if (e.key === "Enter" && (e.target as HTMLElement).tagName !== "BUTTON" && (e.target as HTMLElement).tagName !== "A") go(`room/${ROOMS[Math.round(tunnel.current?.target ?? 0)].year}`);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [lang]);

  // Autopilot: one year every few seconds, time to read each gate.
  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => {
      const tn = tunnel.current;
      if (!tn) return;
      if (Math.round(tn.target) >= ROOMS.length - 1) setAuto(false);
      else tn.setTarget(Math.round(tn.target) + 1);
    }, reduceMotion ? 4500 : 3400);
    return () => clearInterval(id);
  }, [auto, reduceMotion]);

  const year = Math.round(2006 + pos);
  const p = room.palette;

  return (
    <div className="journey" style={{ ["--a" as string]: p.accent, ["--a2" as string]: p.accent2, ["--ink" as string]: p.ink }}>
      <canvas ref={canvas} className="journey-canvas" aria-hidden />
      <h1 className="sr-only">{t(J.title)}</h1>

      {!ready && !failed && <p className="journey-loading mono">{t(J.loading)}</p>}
      {failed && (
        <div className="journey-fail">
          <p>{t(J.noGl)}</p>
          <a className="btn btn-accent" href={href("map")}>
            {t(UI.navMap)}
          </a>
        </div>
      )}

      <div className="journey-hud" aria-live="polite">
        <p className="journey-year mono" aria-hidden>
          {year}
        </p>
        <AnimatePresence mode="wait">
          <motion.div key={room.year} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
            <p className="journey-badges">
              <span className="badge badge-era">{t(ERA_NAMES[eraOf(room.year)])}</span>
              <span className={`badge ${room.wing === "past" ? "badge-past" : "badge-future"}`}>{room.wing === "past" ? t(UI.pastBadge) : t(UI.futureBadge)}</span>
              {room.twist && <span className="badge badge-twist">{t(UI.twist)}</span>}
              {visited.includes(room.year) && <span className="badge">✓ {t(UI.visited)}</span>}
            </p>
            <h2 className="journey-title">
              <span className="sr-only">{room.year} · </span>
              {t(room.title)}
            </h2>
            <p className="journey-tagline">{t(room.tagline)}</p>
          </motion.div>
        </AnimatePresence>
        <a className="btn btn-accent journey-enter" href={href(`room/${room.year}`)}>
          <DoorOpen size={18} aria-hidden /> {t(J.enter)} {room.year}
        </a>
        <ul className="journey-relics" aria-label={t(J.relics)}>
          {room.exhibits.map((ex, k) => (
            <li key={`${room.year}-${k}`}>
              <button
                className={`relic-chip ${hover?.year === room.year && hover.exhibit === k ? "is-hot" : ""}`}
                onClick={() => openRelic({ year: room.year, exhibit: k })}
                onMouseEnter={() => setHover({ year: room.year, exhibit: k })}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover({ year: room.year, exhibit: k })}
                onBlur={() => setHover(null)}
              >
                <span aria-hidden>{RELICS[room.year]?.[k]}</span> {t(ex.title)}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {hover && (() => {
          const r = ROOMS.find((x) => x.year === hover.year);
          const ex = r?.exhibits[hover.exhibit];
          if (!r || !ex) return null;
          return (
            <motion.aside key={`${hover.year}-${hover.exhibit}`} className="relic-card" style={{ ["--a" as string]: r.palette.accent }} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status">
              <p className="relic-card-kind">
                <span className="relic-card-emoji" aria-hidden>
                  {RELICS[r.year]?.[hover.exhibit]}
                </span>
                <KindIcon kind={ex.kind} /> {t(UI.kinds[ex.kind])} · <span className="mono">{r.year}</span>
              </p>
              <h3>{t(ex.title)}</h3>
              <p>{t(ex.text)}</p>
              <p className="muted small">{t(J.open)}</p>
            </motion.aside>
          );
        })()}
      </AnimatePresence>

      {!moved && ready && (
        <p className="journey-hint">
          <Mouse size={16} aria-hidden /> {t(J.hint)}
        </p>
      )}

      <div className="journey-controls">
        <button className="icon-btn" onClick={() => (setAuto(false), nudge(-1))} aria-label={t(UI.prev)} disabled={idx === 0}>
          <ArrowLeft size={18} className="flip-rtl" />
        </button>
        <button className="btn" onClick={() => setAuto((a) => !a)} aria-pressed={auto}>
          {auto ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />} {auto ? t(J.pause) : t(J.play)}
        </button>
        <label className="journey-range">
          <span className="sr-only">{t(J.slider)}</span>
          <span className="mono small">2006</span>
          <input
            type="range"
            min={0}
            max={ROOMS.length - 1}
            step={1}
            value={idx}
            onChange={(e) => {
              setMoved(true);
              setAuto(false);
              tunnel.current?.setTarget(+e.target.value);
            }}
            aria-valuetext={`${room.year} · ${t(room.title)}`}
          />
          <span className="mono small">2046</span>
        </label>
        <button className="icon-btn" onClick={() => (setAuto(false), nudge(1))} aria-label={t(UI.next)} disabled={idx === ROOMS.length - 1}>
          <ArrowRight size={18} className="flip-rtl" />
        </button>
      </div>
    </div>
  );
}
