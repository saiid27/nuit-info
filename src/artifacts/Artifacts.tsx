import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, X, RotateCcw, Send, Radio, Map as MapIcon, Wifi, Satellite, Lightbulb, BookOpen, Smartphone, Navigation, Zap } from "lucide-react";
import type { Artifact, BespokeArtifact, ChatArtifact, CompareArtifact, FlipArtifact, QuizArtifact, L } from "../types";
import { T } from "../types";
import { useApp } from "../state";
import { UI } from "../i18n";
import { N2I_HISTORY } from "../data/rooms";
import { href } from "../router";
import { Anomaly } from "../anomalies";
import { emit } from "../events";

type DoneProps = { onDone: () => void };

function Done({ text }: { text?: L }) {
  const { t } = useApp();
  if (!text) return null;
  return (
    <motion.p className="artifact-done" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} role="status">
      <Check size={18} aria-hidden /> {t(text)}
    </motion.p>
  );
}

/* ---------------------------------------------------------------- quiz */
export function Quiz({ a, onDone }: { a: QuizArtifact } & DoneProps) {
  const { t } = useApp();
  const [pick, setPick] = useState<number | null>(null);
  const right = pick === a.answer;
  return (
    <div className="quiz">
      <p className="quiz-q">{t(a.q)}</p>
      <div className="quiz-options" role="group" aria-label={t(a.q)}>
        {a.options.map((o, i) => {
          const state = pick === null ? "" : i === a.answer ? "is-right" : i === pick ? "is-wrong" : "is-dim";
          return (
            <button
              key={i}
              className={`quiz-opt ${state}`}
              disabled={pick !== null}
              aria-pressed={pick === i}
              onClick={() => {
                setPick(i);
                if (i === a.answer) onDone();
                else emit({ type: "wrong" });
              }}
            >
              <span className="quiz-letter" aria-hidden>{String.fromCharCode(65 + i)}</span>
              {t(o)}
            </button>
          );
        })}
      </div>
      <AnimatePresence>
        {pick !== null && (
          <motion.div className={`quiz-explain ${right ? "ok" : "ko"}`} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} role="status">
            <strong>{right ? t(UI.correct) : t(UI.wrong)}</strong> {t(a.explain)}
            {!right && (
              <button className="link-btn" onClick={() => setPick(null)}>
                <RotateCcw size={14} aria-hidden /> {t(UI.tryAgain)}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------------------------------------------------------- flip cards */
export function Flip({ a, onDone }: { a: FlipArtifact } & DoneProps) {
  const { t } = useApp();
  const [open, setOpen] = useState<boolean[]>(() => a.cards.map(() => false));
  useEffect(() => {
    if (open.every(Boolean)) onDone();
  }, [open, onDone]);
  return (
    <div>
      <p className="artifact-hint">{t(UI.flipHint)}</p>
      <div className="flip-grid">
        {a.cards.map((c, i) => (
          <button
            key={i}
            className={`flip-card ${open[i] ? "is-open" : ""}`}
            aria-pressed={open[i]}
            onClick={() => setOpen((o) => o.map((v, j) => (j === i ? !v : v)))}
          >
            <span className="flip-inner">
              <span className="flip-face flip-front">{t(c.front)}</span>
              <span className="flip-face flip-back" aria-hidden={!open[i]}>{t(c.back)}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- before / after */
export function Compare({ a, onDone }: { a: CompareArtifact } & DoneProps) {
  const { t } = useApp();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (v >= 95) onDone();
  }, [v, onDone]);
  return (
    <div className="compare">
      <div className="compare-stage">
        <div className="compare-pane before" style={{ opacity: 1 - v / 100 }}>
          <span className="compare-tag">{t(a.beforeLabel)}</span>
          <p>{t(a.before)}</p>
        </div>
        <div className="compare-pane after" style={{ opacity: v / 100 }} aria-hidden={v < 50}>
          <span className="compare-tag">{t(a.afterLabel)}</span>
          <p>{t(a.after)}</p>
        </div>
      </div>
      <label className="range-label">
        <span>{t(a.beforeLabel)}</span>
        <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} aria-label={t(UI.dragHint)} />
        <span>{t(a.afterLabel)}</span>
      </label>
    </div>
  );
}

/* ---------------------------------------------------------------- chat */
export function Chat({ a, onDone }: { a: ChatArtifact } & DoneProps) {
  const { t, reduceMotion } = useApp();
  const [shown, setShown] = useState(1);
  const [typed, setTyped] = useState(0);
  const last = a.lines[shown - 1];
  const full = t(last.text);
  useEffect(() => {
    if (last.who !== "ai") return setTyped(full.length);
    if (reduceMotion) return setTyped(full.length);
    setTyped(0);
    const id = setInterval(() => setTyped((n) => (n >= full.length ? (clearInterval(id), n) : n + 2)), 22);
    return () => clearInterval(id);
  }, [shown, full, last.who, reduceMotion]);
  useEffect(() => {
    if (shown === a.lines.length && typed >= full.length) onDone();
  }, [shown, typed, full.length, a.lines.length, onDone]);
  const next = a.lines[shown];
  return (
    <div className="chat" aria-live="polite">
      <div className="chat-log">
        {a.lines.slice(0, shown).map((l, i) => (
          <div key={i} className={`chat-msg ${l.who}`}>
            {i === shown - 1 ? t(l.text).slice(0, typed) : t(l.text)}
            {i === shown - 1 && typed < full.length && <span className="caret" aria-hidden>▍</span>}
          </div>
        ))}
      </div>
      {next && typed >= full.length && (
        <button className="btn btn-accent chat-send" onClick={() => setShown((s) => Math.min(a.lines.length, s + (next.who === "user" ? 2 : 1)))}>
          {next.who === "user" ? (
            <>
              <span className="chat-preview">{t(next.text)}</span> <Send size={16} aria-hidden /> {t(UI.send)}
            </>
          ) : (
            t(UI.next)
          )}
        </button>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- 2007: slide to unlock */
function Unlock({ a, onDone }: { a: BespokeArtifact } & DoneProps) {
  const { t } = useApp();
  const [v, setV] = useState(0);
  const done = v >= 98;
  useEffect(() => {
    if (done) onDone();
  }, [done, onDone]);
  return (
    <div className="unlock">
      <div className={`phone ${done ? "is-on" : ""}`}>
        <div className="phone-screen">
          <div className="phone-status mono">
            {/* Anomaly: 5G did not exist in 2007. */}
            <Anomaly id="5g">5G</Anomaly>
            <span className="phone-batt" aria-hidden />
          </div>
          <div className="phone-time">9:41</div>
          <div className="phone-date">{t(T("mardi 9 janvier", "Tuesday, January 9", "الثلاثاء 9 يناير"))}</div>
          {done ? (
            <div className="phone-apps" aria-hidden>
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i} style={{ background: `hsl(${i * 30} 70% 55%)` }} />
              ))}
            </div>
          ) : (
            <label className="unlock-track">
              <span className="unlock-text">{t(a.hint!)}</span>
              <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} onPointerUp={() => !done && setV(0)} aria-label={t(a.title)} />
            </label>
          )}
        </div>
      </div>
      {done && <Done text={a.done} />}
    </div>
  );
}

/* ---------------------------------------------------------------- 2012: neurons */
function Neurons({ a, onDone }: { a: BespokeArtifact } & DoneProps) {
  const { t } = useApp();
  const layers = [4, 6, 6, 3];
  const [active, setActive] = useState<boolean[]>([false, false, false, false]);
  const level = active.filter(Boolean).length;
  // Each extra active input pushes the signal one layer deeper; the output layer only fires "cat".
  const fired = (l: number, i: number) => (l === 0 ? active[i] : level >= l + 1 && (l === 3 ? i === 1 : (i + l) % 2 === 0));
  const done = level === 4;
  useEffect(() => {
    if (done) onDone();
  }, [done, onDone]);
  const W = 560, H = 280;
  const pos = (l: number, i: number) => ({ x: 40 + l * ((W - 150) / (layers.length - 1)), y: ((i + 1) * H) / (layers[l] + 1) });
  const outputs = [T("chien", "dog", "كلب"), T("chat", "cat", "قطة"), T("voiture", "car", "سيارة")];
  return (
    <div className="neurons">
      <p className="artifact-hint">{t(a.hint!)}</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="neurons-svg" role="img" aria-label={t(a.title)}>
        {layers.slice(0, -1).map((n, l) =>
          Array.from({ length: n }, (_, i) =>
            Array.from({ length: layers[l + 1] }, (_, j) => {
              const p1 = pos(l, i), p2 = pos(l + 1, j);
              const on = fired(l, i) && fired(l + 1, j);
              return <line key={`${l}-${i}-${j}`} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} className={on ? "syn on" : "syn"} />;
            }),
          ),
        )}
        {layers.map((n, l) =>
          Array.from({ length: n }, (_, i) => {
            const p = pos(l, i);
            const on = l === 3 ? done && i === 1 : fired(l, i);
            return (
              <g key={`${l}-${i}`}>
                <circle cx={p.x} cy={p.y} r={l === 0 ? 14 : 10} className={on ? "neuron on" : "neuron"} />
                {l === 3 && (
                  <text x={p.x + 18} y={p.y + 5} className={on ? "neuron-label on" : "neuron-label"}>
                    {t(outputs[i])}
                  </text>
                )}
              </g>
            );
          }),
        )}
      </svg>
      <div className="neuron-inputs">
        {active.map((on, i) => (
          <button key={i} className={`chip ${on ? "is-on" : ""}`} aria-pressed={on} onClick={() => setActive((s) => s.map((v, j) => (j === i ? !v : v)))}>
            {t(T("Pixel", "Pixel", "بكسل"))} {i + 1}
          </button>
        ))}
      </div>
      {done && <Done text={a.done} />}
    </div>
  );
}

/* ---------------------------------------------------------------- 2016: go board */
function Go({ a, onDone }: { a: BespokeArtifact } & DoneProps) {
  const { t } = useApp();
  const N = 9;
  // A small stylised position; the target sits on the 5th line from the right edge (column 4 from right, i.e. x=4).
  const black = [[2, 2], [6, 2], [2, 6], [3, 3], [5, 6], [6, 5]];
  const white = [[6, 6], [2, 5], [3, 6], [5, 2], [7, 3], [6, 3]];
  const target = [4, 4];
  const [guess, setGuess] = useState<[number, number] | null>(null);
  const done = guess !== null;
  useEffect(() => {
    if (done) onDone();
  }, [done, onDone]);
  const occupied = (x: number, y: number) => [...black, ...white].some(([a, b]) => a === x && b === y);
  const cell = 34, pad = 24, size = pad * 2 + cell * (N - 1);
  return (
    <div className="go">
      <p className="artifact-hint">{t(a.hint!)}</p>
      <svg viewBox={`0 0 ${size} ${size}`} className="go-board" role="group" aria-label={t(a.title)}>
        <rect width={size} height={size} rx={10} className="go-wood" />
        {Array.from({ length: N }, (_, i) => (
          <g key={i}>
            <line x1={pad} y1={pad + i * cell} x2={pad + (N - 1) * cell} y2={pad + i * cell} className="go-line" />
            <line x1={pad + i * cell} y1={pad} x2={pad + i * cell} y2={pad + (N - 1) * cell} className="go-line" />
          </g>
        ))}
        {black.map(([x, y]) => <circle key={`b${x}${y}`} cx={pad + x * cell} cy={pad + y * cell} r={14} className="stone black" />)}
        {white.map(([x, y]) => <circle key={`w${x}${y}`} cx={pad + x * cell} cy={pad + y * cell} r={14} className="stone white" />)}
        {Array.from({ length: N * N }, (_, k) => {
          const x = k % N, y = Math.floor(k / N);
          if (occupied(x, y) || done) return null;
          return (
            <rect
              key={k}
              x={pad + x * cell - cell / 2}
              y={pad + y * cell - cell / 2}
              width={cell}
              height={cell}
              className="go-hit"
              tabIndex={0}
              role="button"
              aria-label={`${String.fromCharCode(65 + x)}${N - y}`}
              onClick={() => setGuess([x, y])}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setGuess([x, y])}
            />
          );
        })}
        {guess && !(guess[0] === target[0] && guess[1] === target[1]) && (
          <circle cx={pad + guess[0] * cell} cy={pad + guess[1] * cell} r={14} className="stone guess" />
        )}
        {done && (
          <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ transformOrigin: `${pad + target[0] * cell}px ${pad + target[1] * cell}px` }}>
            <circle cx={pad + target[0] * cell} cy={pad + target[1] * cell} r={14} className="stone black" />
            <circle cx={pad + target[0] * cell} cy={pad + target[1] * cell} r={20} className="go-ring" />
            <text x={pad + target[0] * cell} y={pad + target[1] * cell + 5} textAnchor="middle" className="go-37">37</text>
          </motion.g>
        )}
      </svg>
      {done && (
        <p className="artifact-note">
          {guess && guess[0] === target[0] && guess[1] === target[1]
            ? t(T("Vous pensez comme AlphaGo !", "You think like AlphaGo!", "أنت تفكر مثل ألفاغو!"))
            : t(T("Vous avez joué comme un humain. Voici le coup de la machine :", "You played like a human. Here is the machine's move:", "لقد لعبت كإنسان. هذه نقلة الآلة:"))}
        </p>
      )}
      {done && <Done text={a.done} />}
    </div>
  );
}

/* ---------------------------------------------------------------- 2019: black-hole focus */
function Focus({ a, onDone }: { a: BespokeArtifact } & DoneProps) {
  const { t } = useApp();
  const sites = [
    T("Hawaï (SMA)", "Hawaii (SMA)", "هاواي (SMA)"),
    T("Arizona", "Arizona", "أريزونا"),
    T("Mexique", "Mexico", "المكسيك"),
    T("Chili (ALMA)", "Chile (ALMA)", "تشيلي (ALMA)"),
    T("Chili (APEX)", "Chile (APEX)", "تشيلي (APEX)"),
    T("Espagne", "Spain", "إسبانيا"),
    T("Pôle Sud", "South Pole", "القطب الجنوبي"),
  ];
  const [n, setN] = useState(1);
  const total = 8;
  const done = n >= total;
  useEffect(() => {
    if (done) onDone();
  }, [done, onDone]);
  const blur = (1 - n / total) * 22;
  return (
    <div className="focus">
      <p className="artifact-hint">{t(a.hint!)}</p>
      <div className="focus-view" aria-hidden>
        <div className="bh" style={{ filter: `blur(${blur}px)` }}>
          <div className="bh-ring" />
          <div className="bh-core" />
        </div>
      </div>
      <div className="focus-bar">
        <span className="mono">
          {n}/{total} {t(T("observatoires", "observatories", "مراصد"))}
        </span>
        <button className="btn btn-accent" disabled={done} onClick={() => setN((v) => Math.min(total, v + 1))}>
          + {t(sites[Math.min(sites.length - 1, n - 1)])}
        </button>
      </div>
      <p className="artifact-note small">{t(T("Départ : le télescope JCMT, à Hawaï.", "Start: the JCMT telescope, Hawaii.", "البداية: تلسكوب JCMT في هاواي."))}</p>
      {done && <Done text={a.done} />}
    </div>
  );
}

/* ---------------------------------------------------------------- 2038: overflow */
function Bug2038({ a, onDone }: { a: BespokeArtifact } & DoneProps) {
  const { t } = useApp();
  const MAX = 2147483647;
  const [v, setV] = useState(MAX - 9);
  const [running, setRunning] = useState(false);
  const [patched, setPatched] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setV((x) => x + 1), 700);
    return () => clearInterval(id);
  }, [running]);
  const overflowed = !patched && v > MAX;
  useEffect(() => {
    if (overflowed) setRunning(false);
  }, [overflowed]);
  useEffect(() => {
    if (patched) onDone();
  }, [patched, onDone]);
  const shown = patched ? v : v > MAX ? v - 2 ** 32 : v;
  const date = new Date(shown * 1000);
  return (
    <div className="bug">
      <p className="artifact-hint">{t(a.hint!)}</p>
      <div className={`bug-clock ${overflowed ? "is-broken" : ""} ${patched ? "is-fixed" : ""}`} aria-live="polite">
        <div className="mono bug-int">{shown.toLocaleString("en-US")}</div>
        <div className="mono bug-date">{date.toISOString().replace("T", " ").slice(0, 19)} UTC</div>
        <div className="bug-bits">{patched ? "int64" : "int32"}</div>
      </div>
      <div className="row gap">
        <button className="btn" onClick={() => { setV(MAX - 9); setPatched(false); setRunning(true); }}>
          <RotateCcw size={16} aria-hidden /> {t(T("Compte à rebours", "Countdown", "العدّ التنازلي"))}
        </button>
        <button className="btn btn-accent" disabled={patched || !running} onClick={() => setPatched(true)}>
          <Zap size={16} aria-hidden /> {t(T("Appliquer le correctif 64 bits", "Apply the 64-bit patch", "طبّق تصحيح 64 بت"))}
        </button>
      </div>
      {overflowed && <p className="artifact-note warn">{t(T("Trop tard : le système se croit en décembre 1901 ! Recommencez.", "Too late: the system thinks it's December 1901! Try again.", "فات الأوان: يظن النظام أننا في ديسمبر 1901! أعد المحاولة."))}</p>}
      {patched && <Done text={a.done} />}
    </div>
  );
}

/* ---------------------------------------------------------------- 2029: storm */
function Storm({ a, onDone }: { a: BespokeArtifact } & DoneProps) {
  const { t } = useApp();
  const systems = useMemo(
    () => [
      { id: "gps", icon: Navigation, label: T("GPS", "GPS", "تحديد المواقع"), offline: false },
      { id: "sat", icon: Satellite, label: T("Internet satellite", "Satellite internet", "إنترنت فضائي"), offline: false },
      { id: "cloud", icon: Smartphone, label: T("Applis dans le cloud", "Cloud apps", "تطبيقات سحابية"), offline: false },
      { id: "radio", icon: Radio, label: T("Radioamateur", "Ham radio", "راديو الهواة"), offline: true },
      { id: "map", icon: MapIcon, label: T("Carte papier", "Paper map", "خريطة ورقية"), offline: true },
      { id: "mesh", icon: Wifi, label: T("Réseau maillé local", "Local mesh network", "شبكة محلية متشابكة"), offline: true },
      { id: "lib", icon: BookOpen, label: T("Bibliothèque hors ligne", "Offline library", "مكتبة دون اتصال"), offline: true },
      { id: "solar", icon: Lightbulb, label: T("Lampe solaire", "Solar lamp", "مصباح شمسي"), offline: true },
    ],
    [],
  );
  const [storm, setStorm] = useState(false);
  const [on, setOn] = useState<Record<string, boolean>>({});
  const restored = systems.filter((s) => s.offline && on[s.id]).length;
  const done = storm && restored === systems.filter((s) => s.offline).length;
  useEffect(() => {
    if (done) onDone();
  }, [done, onDone]);
  return (
    <div className={`storm ${storm ? "is-storm" : ""}`}>
      <p className="artifact-hint">{t(a.hint!)}</p>
      <button className="btn btn-accent" onClick={() => { setStorm((s) => !s); setOn({}); }}>
        <Zap size={16} aria-hidden /> {storm ? t(T("Fin de la tempête", "End the storm", "إنهاء العاصفة")) : t(T("Déclencher la tempête solaire", "Trigger the solar storm", "أطلق العاصفة الشمسية"))}
      </button>
      <ul className="storm-grid">
        {systems.map((s) => {
          const Icon = s.icon;
          const working = !storm || (s.offline && on[s.id]);
          const blocked = storm && !s.offline;
          return (
            <li key={s.id}>
              <button
                className={`storm-sys ${working ? "is-on" : "is-off"} ${blocked ? "is-dead" : ""}`}
                disabled={!storm}
                aria-pressed={working}
                onClick={() => setOn((o) => ({ ...o, [s.id]: !o[s.id] }))}
              >
                <Icon size={22} aria-hidden />
                <span>{t(s.label)}</span>
                {blocked && <X size={14} aria-label="offline" />}
              </button>
            </li>
          );
        })}
      </ul>
      {done && <Done text={a.done} />}
    </div>
  );
}

/* ---------------------------------------------------------------- 2020: participants chart */
function Counter({ a, onDone }: { a: BespokeArtifact } & DoneProps) {
  const { t, lang } = useApp();
  const [sel, setSel] = useState<number | null>(null);
  const [seen, setSeen] = useState<Set<number>>(new Set());
  const max = Math.max(...N2I_HISTORY.map((d) => d.participants));
  useEffect(() => {
    if (seen.has(2020) && seen.size >= 3) onDone();
  }, [seen, onDone]);
  const d = N2I_HISTORY.find((x) => x.year === sel);
  return (
    <div className="counter">
      <p className="artifact-hint">{t(a.hint!)}</p>
      <div className="bars" role="list">
        {N2I_HISTORY.map((x) => (
          <button
            key={x.year}
            role="listitem"
            className={`bar ${x.year === 2020 ? "is-2020" : ""} ${sel === x.year ? "is-sel" : ""}`}
            style={{ ["--h" as string]: `${(x.participants / max) * 100}%` }}
            aria-label={`${x.year}: ${x.participants.toLocaleString(lang)} ${t(UI.participants)}`}
            onClick={() => {
              setSel(x.year);
              setSeen((s) => new Set(s).add(x.year));
            }}
          >
            <span className="bar-fill" />
            <span className="bar-year">{String(x.year).slice(2)}</span>
          </button>
        ))}
      </div>
      <div className="counter-readout" aria-live="polite">
        {d ? (
          <>
            <span className="big-num">{d.participants.toLocaleString(lang)}</span> {t(UI.participants)} · {d.year}
          </>
        ) : (
          "—"
        )}
      </div>
      {seen.has(2020) && seen.size >= 3 && <Done text={a.done} />}
    </div>
  );
}

/* ---------------------------------------------------------------- 2026: dial */
function Dial({ a, onDone }: { a: BespokeArtifact } & DoneProps) {
  const { t } = useApp();
  const [y, setY] = useState(2026);
  const done = y === 2046;
  useEffect(() => {
    if (done) onDone();
  }, [done, onDone]);
  const angle = ((y - 2026) / 20) * 300 - 150;
  return (
    <div className="dial">
      <p className="artifact-hint">{t(a.hint!)}</p>
      <div className={`dial-face ${done ? "is-done" : ""}`} aria-hidden>
        {Array.from({ length: 21 }, (_, i) => (
          <span key={i} className="dial-tick" style={{ transform: `rotate(${(i / 20) * 300 - 150}deg)` }} />
        ))}
        <span className="dial-needle" style={{ transform: `rotate(${angle}deg)` }} />
        <span className="dial-year mono">{y}</span>
      </div>
      <input type="range" min={2026} max={2046} value={y} onChange={(e) => setY(+e.target.value)} aria-label={t(a.title)} className="dial-range" />
      {done && (
        <>
          <Done text={a.done} />
          <a className="btn btn-accent" href={href("room/2027")}>
            {t(UI.wingFuture)} →
          </a>
        </>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- 2043: memory pairs */
function Memory({ a, onDone }: { a: BespokeArtifact } & DoneProps) {
  const { t } = useApp();
  const pairs = useMemo(
    () => [
      { k: "iphone", a: T("iPhone", "iPhone", "آيفون"), b: "2007" },
      { k: "alex", a: T("AlexNet", "AlexNet", "أليكس نت"), b: "2012" },
      { k: "go", a: T("Coup 37", "Move 37", "النقلة 37"), b: "2016" },
      { k: "mrna", a: T("Vaccin ARNm", "mRNA vaccine", "لقاح mRNA"), b: "2020" },
      { k: "chat", a: T("ChatGPT", "ChatGPT", "ChatGPT"), b: "2022" },
      { k: "apo", a: T("Apophis", "Apophis", "أبوفيس"), b: "2029" },
    ],
    [],
  );
  const [deck] = useState(() =>
    pairs
      .flatMap((p) => [
        { id: p.k + "a", k: p.k, label: p.a as L | string },
        { id: p.k + "b", k: p.k, label: p.b as L | string },
      ])
      .map((c) => ({ c, s: Math.random() }))
      .sort((x, y) => x.s - y.s)
      .map((x) => x.c),
  );
  const [up, setUp] = useState<string[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const lock = useRef(false);
  const done = found.length === pairs.length;
  useEffect(() => {
    if (done) onDone();
  }, [done, onDone]);
  const flip = (id: string, k: string) => {
    if (lock.current || up.includes(id) || found.includes(k)) return;
    const next = [...up, id];
    setUp(next);
    if (next.length === 2) {
      lock.current = true;
      const [x, y] = next.map((n) => deck.find((d) => d.id === n)!.k);
      setTimeout(() => {
        if (x === y) setFound((f) => [...f, x]);
        setUp([]);
        lock.current = false;
      }, 700);
    }
  };
  return (
    <div>
      <p className="artifact-hint">{t(a.hint!)}</p>
      <div className="memory-grid">
        {deck.map((d) => {
          const visible = up.includes(d.id) || found.includes(d.k);
          const label = typeof d.label === "string" ? d.label : t(d.label);
          return (
            <button key={d.id} className={`mem-card ${visible ? "is-up" : ""} ${found.includes(d.k) ? "is-found" : ""}`} onClick={() => flip(d.id, d.k)} aria-label={visible ? label : "?"}>
              <span aria-hidden>{visible ? label : "✦"}</span>
            </button>
          );
        })}
      </div>
      {done && <Done text={a.done} />}
    </div>
  );
}

/* ---------------------------------------------------------------- dispatcher */
export function ArtifactView({ artifact, onDone }: { artifact: Artifact } & DoneProps) {
  switch (artifact.type) {
    case "quiz":
      return <Quiz a={artifact} onDone={onDone} />;
    case "flip":
      return <Flip a={artifact} onDone={onDone} />;
    case "compare":
      return <Compare a={artifact} onDone={onDone} />;
    case "chat":
      return <Chat a={artifact} onDone={onDone} />;
    case "unlock":
      return <Unlock a={artifact} onDone={onDone} />;
    case "neurons":
      return <Neurons a={artifact} onDone={onDone} />;
    case "go":
      return <Go a={artifact} onDone={onDone} />;
    case "focus":
      return <Focus a={artifact} onDone={onDone} />;
    case "bug2038":
      return <Bug2038 a={artifact} onDone={onDone} />;
    case "storm":
      return <Storm a={artifact} onDone={onDone} />;
    case "counter":
      return <Counter a={artifact} onDone={onDone} />;
    case "dial":
      return <Dial a={artifact} onDone={onDone} />;
    case "memory":
      return <Memory a={artifact} onDone={onDone} />;
  }
}

export const artifactTitle = (a: Artifact): L | undefined => ("title" in a ? a.title : undefined);
