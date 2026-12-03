import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../state";
import { Scene } from "../scenes/Scene";
import { T } from "../types";

/** The time jump, replayed once per session on arrival: a terminal, a crash, a warp, a landing. */
const LINES = [
  T("> connexion à une IA obscure… ok", "> connecting to an obscure AI… ok", "> الاتصال بذكاء اصطناعي غامض… تم"),
  T("> montre-moi ce que l'humanité aura réussi en 2046", "> show me what humanity will have achieved by 2046", "> أرِني ما ستكون البشرية قد حققته في 2046"),
  T("ERREUR : TEMPORAL_OVERFLOW (int32)", "ERROR: TEMPORAL_OVERFLOW (int32)", "خطأ: TEMPORAL_OVERFLOW (int32)"),
];
const PAL = { bg: ["#000000", "#05071a"] as [string, string], accent: "#7ef9ff", accent2: "#ffd23f", ink: "#ffffff" };

export function Intro({ onDone }: { onDone: () => void }) {
  const { t } = useApp();
  const [phase, setPhase] = useState<"type" | "warp" | "land">("type");
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);
  const [year, setYear] = useState(2026);

  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && onDone();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onDone]);

  useEffect(() => {
    if (phase !== "type") return;
    const text = t(LINES[line]);
    if (chars < text.length) {
      const id = setTimeout(() => setChars((c) => c + 1), line === 2 ? 14 : 32);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      if (line < LINES.length - 1) {
        setLine((l) => l + 1);
        setChars(0);
      } else setPhase("warp");
    }, 450);
    return () => clearTimeout(id);
  }, [phase, line, chars, t]);

  useEffect(() => {
    if (phase !== "warp") return;
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / 1800);
      setYear(Math.round(2026 + 20 * k * k));
      if (k < 1) raf = requestAnimationFrame(step);
      else setTimeout(() => setPhase("land"), 350);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  useEffect(() => {
    if (phase !== "land") return;
    const id = setTimeout(onDone, 2200);
    return () => clearTimeout(id);
  }, [phase, onDone]);

  return (
    <motion.div className={`intro is-${phase}`} initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.6 } }} role="dialog" aria-modal="true" aria-label="Intro">
      {phase === "warp" && <Scene kind="starfield" palette={PAL} density={4} />}
      <AnimatePresence mode="wait">
        {phase === "type" && (
          <motion.div key="term" className="intro-term" exit={{ opacity: 0, scale: 1.1, filter: "blur(6px)" }}>
            {LINES.slice(0, line + 1).map((l, i) => (
              <p key={i} className={i === 2 ? "intro-err" : ""}>
                {i === line ? t(l).slice(0, chars) : t(l)}
                {i === line && <span className="caret">▍</span>}
              </p>
            ))}
          </motion.div>
        )}
        {phase === "warp" && (
          <motion.p key="year" className="intro-year mono" initial={{ scale: 0.6 }} animate={{ scale: 1.15 }} transition={{ duration: 1.8 }}>
            {year}
          </motion.p>
        )}
        {phase === "land" && (
          <motion.div key="land" className="intro-land" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <p className="mono">2046 → 2026</p>
            <p className="intro-land-text">
              {t(T("…vous êtes revenu. Vos souvenirs s'effacent déjà.", "…you're back. Your memories are already fading.", "…لقد عدت. ذكرياتك بدأت تتلاشى بالفعل."))}
            </p>
            <p className="mono intro-mem">{t(T("Mémoire du futur : 12 %", "Memory of the future: 12%", "ذاكرة المستقبل: 12%"))}</p>
          </motion.div>
        )}
      </AnimatePresence>
      <button className="intro-skip" onClick={onDone}>
        {t(T("Passer l'intro", "Skip intro", "تخطَّ المقدمة"))} · Esc
      </button>
    </motion.div>
  );
}

/** Tonight's sunrise countdown: the 20th Night runs from 3 Dec 16:39 to 4 Dec 08:01, Paris time (UTC+1). */
export function useNightClock() {
  const START = Date.UTC(2026, 11, 3, 15, 39);
  const END = Date.UTC(2026, 11, 4, 7, 1);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);
  if (now < START || now > END) return null;
  const left = Math.max(0, END - now);
  return { h: Math.floor(left / 3600000), m: Math.floor((left % 3600000) / 60000), progress: (now - START) / (END - START) };
}
