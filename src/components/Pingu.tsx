import { useEffect, useRef, useState } from "react";
import { X, ArrowLeft, ArrowRight, ArrowUp, Fish } from "lucide-react";
import { useApp } from "../state";
import { emit, game } from "../events";
import { T } from "../types";

/**
 * "Le pingouin prend la page": the page's own HTML becomes the level.
 * Text blocks and cards are platforms, buttons are trampolines, chips are ice, headings can be head-butted.
 */
const bus = new EventTarget();
export const startPingu = () => bus.dispatchEvent(new Event("start"));

const SELECTOR = "h1, h2, h3, p, li, .btn, .chip, .exhibit, .door, .tour-card, .tour-chip, .ribbon-door, .quiz-opt, .story-opt, .stat, .wing, .how li, .artifact, .n2i, blockquote, .player-card, .method-card, .value";
const W = 34, H = 40, FISH = 6;

type Kind = "solid" | "bounce" | "ice" | "bump";
type Plat = { x: number; y: number; w: number; h: number; kind: Kind; el: Element };

const S = {
  title: T("Le pingouin prend la page", "The penguin takes over the page", "البطريق يستولي على الصفحة"),
  story: T(
    "Pingu, le pingouin de KPS, vivait sur une banquise. En 2040, elle a fondu (salle 2040). Il a sauté dans le portail de 2026… et il a atterri sur cette page ! Aidez-le à récupérer les 6 poissons-mémoire cachés sur les éléments de la page pour reconstruire sa banquise.",
    "Pingu, KPS's penguin, lived on an ice floe. In 2040 it melted (room 2040). He jumped into the 2026 portal… and landed on this page! Help him collect the 6 memory fish hidden on the page's elements to rebuild his floe.",
    "كان بينغو، بطريق KPS، يعيش على جليد طافٍ. في 2040 ذاب الجليد (قاعة 2040). فقفز في بوابة 2026… وهبط على هذه الصفحة! ساعده على جمع أسماك الذاكرة الست المخبأة على عناصر الصفحة ليعيد بناء جليده.",
  ),
  rules: T(
    "Paragraphes et cartes = plateformes · boutons = trampolines · étiquettes = glace glissante · titres = à cogner par en dessous.",
    "Paragraphs and cards = platforms · buttons = trampolines · tags = slippery ice · headings = bump them from below.",
    "الفقرات والبطاقات = منصات · الأزرار = ترامبولين · الوسوم = جليد زلق · العناوين = اضربها من الأسفل.",
  ),
  keys: T("← → marcher · Espace / ↑ sauter · Échap quitter", "← → walk · Space / ↑ jump · Esc quit", "← → مشي · المسافة / ↑ قفز · Esc خروج"),
  go: T("C'est parti, Pingu !", "Let's go, Pingu!", "هيا يا بينغو!"),
  win: T("Banquise reconstruite !", "Ice floe rebuilt!", "أُعيد بناء الجليد!"),
  winText: T(
    "Pingu a retrouvé ses 6 souvenirs. Sa banquise flotte de nouveau, quelque part en 2046.",
    "Pingu found his 6 memories. His floe floats again, somewhere in 2046.",
    "استعاد بينغو ذكرياته الست. يطفو جليده من جديد، في مكان ما عام 2046.",
  ),
  again: T("Rejouer", "Play again", "العب مجددًا"),
  quit: T("Quitter le jeu", "Quit the game", "اخرج من اللعبة"),
};

function PenguinSvg() {
  return (
    <svg viewBox="0 0 34 40" aria-hidden>
      <ellipse cx="17" cy="23" rx="14" ry="16" fill="#1b1d2e" />
      <ellipse cx="18.5" cy="26" rx="9" ry="12" fill="#fff" />
      <circle cx="21" cy="12" r="2.6" fill="#fff" />
      <circle cx="21.7" cy="12" r="1.3" fill="#111" />
      <path d="M27 14 L33 16 L27 18 Z" fill="#ff9f1c" />
      <path d="M6 20 q-5 6 -1 11" stroke="#1b1d2e" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M5 21 h22" stroke="#2ec4ff" strokeWidth="3.4" />
      <path d="M9 21 l-4 6" stroke="#2ec4ff" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="12" cy="39" rx="5" ry="1.8" fill="#ff9f1c" />
      <ellipse cx="23" cy="39" rx="5" ry="1.8" fill="#ff9f1c" />
    </svg>
  );
}

export function Pingu() {
  const { t, reduceMotion } = useApp();
  const [phase, setPhase] = useState<"off" | "intro" | "play" | "win">("off");
  const [score, setScore] = useState(0);
  const [fish, setFish] = useState<{ x: number; y: number; got: boolean }[]>([]);
  const peng = useRef<HTMLDivElement>(null);
  const keys = useRef({ left: false, right: false, jump: false });
  const st = useRef({ x: 40, y: 0, vx: 0, vy: 0, ground: null as Plat | null, face: 1 });
  const plats = useRef<Plat[]>([]);
  const fishRef = useRef(fish);
  fishRef.current = fish;

  useEffect(() => {
    const on = () => setPhase("intro");
    bus.addEventListener("start", on);
    return () => bus.removeEventListener("start", on);
  }, []);

  // Navigating away ends the game: the level was the old page.
  useEffect(() => {
    if (phase === "off") return;
    const on = () => stop();
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  });

  const stop = () => {
    game.active = false;
    setPhase("off");
    emit({ type: "pingu", state: "quit" });
  };

  const scan = () => {
    const list: Plat[] = [];
    document.querySelectorAll(SELECTOR).forEach((el) => {
      if (el.closest(".pingu-layer, .mascot, .topbar, .sheet, .palette")) return;
      const r = el.getBoundingClientRect();
      if (r.width < 28 || r.height < 6) return;
      const kind: Kind = el.matches(".btn") ? "bounce" : el.matches(".chip") ? "ice" : el.matches("h1, h2") ? "bump" : "solid";
      list.push({ x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height, kind, el });
    });
    plats.current = list;
  };

  const begin = () => {
    scan();
    // Fish sit on top of six different platforms spread down the page.
    const pool = plats.current.filter((p) => p.kind !== "bump" && p.w > 60).sort((a, b) => a.y - b.y);
    const picks: { x: number; y: number; got: boolean }[] = [];
    for (let i = 0; i < FISH && pool.length; i++) {
      const p = pool[Math.floor(((i + 0.5) / FISH) * pool.length)];
      picks.push({ x: p.x + Math.min(p.w - 30, 20 + ((i * 97) % Math.max(1, p.w - 50))), y: p.y - 26, got: false });
    }
    setFish(picks);
    setScore(0);
    st.current = { x: Math.max(20, innerWidth / 2 - W / 2), y: scrollY + 80, vx: 0, vy: 0, ground: null, face: 1 };
    game.active = true;
    setPhase("play");
    emit({ type: "pingu", state: "start" });
  };

  // Keyboard, captured before the page's own shortcuts.
  useEffect(() => {
    if (phase === "off") return;
    const down = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        stop();
        return;
      }
      if (phase !== "play") return;
      const k = e.key;
      if (k === "ArrowLeft" || k === "a" || k === "q") keys.current.left = true;
      else if (k === "ArrowRight" || k === "d") keys.current.right = true;
      else if (k === " " || k === "ArrowUp" || k === "w" || k === "z") keys.current.jump = true;
      else return;
      e.preventDefault();
      e.stopPropagation();
    };
    const up = (e: KeyboardEvent) => {
      const k = e.key;
      if (k === "ArrowLeft" || k === "a" || k === "q") keys.current.left = false;
      if (k === "ArrowRight" || k === "d") keys.current.right = false;
      if (k === " " || k === "ArrowUp" || k === "w" || k === "z") keys.current.jump = false;
    };
    window.addEventListener("keydown", down, true);
    window.addEventListener("keyup", up, true);
    return () => {
      window.removeEventListener("keydown", down, true);
      window.removeEventListener("keyup", up, true);
    };
  });

  // Physics loop.
  useEffect(() => {
    if (phase !== "play") return;
    let raf = 0;
    let last = performance.now();
    let rescan = 0;
    const loop = (now: number) => {
      const k = Math.min(2, (now - last) / 16.67);
      last = now;
      rescan += k;
      if (rescan > 25) {
        rescan = 0;
        scan();
      }
      const s = st.current;
      const ice = s.ground?.kind === "ice";
      const accel = ice ? 0.25 : 0.9;
      if (keys.current.left) (s.vx -= accel * k), (s.face = -1);
      if (keys.current.right) (s.vx += accel * k), (s.face = 1);
      s.vx *= Math.pow(ice ? 0.985 : s.ground ? 0.8 : 0.92, k);
      s.vx = Math.max(-7, Math.min(7, s.vx));
      if (keys.current.jump && s.ground) {
        s.vy = -13.5;
        s.ground = null;
      }
      s.vy = Math.min(16, s.vy + 0.65 * k);
      const prevY = s.y;
      s.x = Math.max(0, Math.min(document.documentElement.clientWidth - W, s.x + s.vx * k));
      s.y += s.vy * k;

      s.ground = null;
      for (const p of plats.current) {
        const overlap = s.x + W - 6 > p.x && s.x + 6 < p.x + p.w;
        if (!overlap) continue;
        // land on top
        if (s.vy >= 0 && prevY + H <= p.y + 1 && s.y + H >= p.y) {
          s.y = p.y - H;
          if (p.kind === "bounce") {
            s.vy = -19;
            pulse(p.el, "pingu-boing");
          } else {
            s.vy = 0;
            s.ground = p;
          }
          break;
        }
        // head-butt a heading from below
        if (p.kind === "bump" && s.vy < 0 && prevY >= p.y + p.h - 1 && s.y <= p.y + p.h) {
          s.y = p.y + p.h;
          s.vy = 2;
          pulse(p.el, "pingu-bonk");
        }
      }
      const floor = document.documentElement.scrollHeight - H;
      if (s.y >= floor) {
        s.y = floor;
        s.vy = 0;
        s.ground = { x: 0, y: floor + H, w: 1e5, h: 1, kind: "solid", el: document.body };
      }

      // fish
      const f = fishRef.current;
      let changed = false;
      const next = f.map((fi) => {
        if (!fi.got && s.x < fi.x + 26 && s.x + W > fi.x && s.y < fi.y + 22 && s.y + H > fi.y) {
          changed = true;
          return { ...fi, got: true };
        }
        return fi;
      });
      if (changed) {
        setFish(next);
        const n = next.filter((x) => x.got).length;
        setScore(n);
        if (n === next.length) {
          game.active = false;
          setPhase("win");
          emit({ type: "pingu", state: "win" });
        }
      }

      // camera follows Pingu vertically
      const top = s.y - scrollY;
      if (top < 110) scrollTo({ top: s.y - 110 });
      else if (top > innerHeight - 170) scrollTo({ top: s.y - innerHeight + 170 });

      if (peng.current) {
        peng.current.style.transform = `translate(${s.x}px, ${s.y}px) scaleX(${s.face})`;
        peng.current.classList.toggle("is-walking", Math.abs(s.vx) > 0.5 && !!s.ground);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const pulse = (el: Element, cls: string) => {
    if (reduceMotion) return;
    el.classList.remove(cls);
    void (el as HTMLElement).offsetWidth;
    el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), 450);
  };

  if (phase === "off") return null;

  const hold = (k: "left" | "right" | "jump", v: boolean) => () => (keys.current[k] = v);

  return (
    <div className="pingu-layer">
      {phase === "intro" && (
        <div className="pingu-modal" role="dialog" aria-modal="true" aria-labelledby="pingu-title">
          <div className="pingu-card">
            <div className="pingu-hero" aria-hidden>
              <PenguinSvg />
            </div>
            <h2 id="pingu-title">{t(S.title)}</h2>
            <p>{t(S.story)}</p>
            <p className="muted small">{t(S.rules)}</p>
            <p className="mono small">{t(S.keys)}</p>
            <div className="row gap wrap center">
              <button className="btn btn-accent" onClick={begin} autoFocus>
                {t(S.go)}
              </button>
              <button className="btn" onClick={stop}>
                {t(S.quit)}
              </button>
            </div>
          </div>
        </div>
      )}
      {phase === "win" && (
        <div className="pingu-modal" role="dialog" aria-modal="true" aria-labelledby="pingu-win">
          <div className="pingu-card">
            <div className="pingu-floe" aria-hidden>
              <PenguinSvg />
            </div>
            <h2 id="pingu-win">{t(S.win)}</h2>
            <p>{t(S.winText)}</p>
            <div className="row gap wrap center">
              <button className="btn btn-accent" onClick={begin} autoFocus>
                {t(S.again)}
              </button>
              <button className="btn" onClick={stop}>
                {t(S.quit)}
              </button>
            </div>
          </div>
        </div>
      )}
      {phase === "play" && (
        <>
          <div ref={peng} className="pingu" aria-hidden>
            <PenguinSvg />
          </div>
          {fish.map((f, i) =>
            f.got ? null : (
              <span key={i} className="pingu-fish" style={{ transform: `translate(${f.x}px, ${f.y}px)` }} aria-hidden>
                <Fish size={22} />
              </span>
            ),
          )}
          <div className="pingu-hud" role="status">
            <Fish size={16} aria-hidden /> <span className="mono">{score}/{fish.length}</span>
            <span className="muted small hide-sm">{t(S.keys)}</span>
            <button className="icon-btn sm" onClick={stop} aria-label={t(S.quit)}>
              <X size={16} />
            </button>
          </div>
          <div className="pingu-pad" aria-hidden>
            <button onPointerDown={hold("left", true)} onPointerUp={hold("left", false)} onPointerLeave={hold("left", false)} tabIndex={-1}>
              <ArrowLeft />
            </button>
            <button onPointerDown={hold("jump", true)} onPointerUp={hold("jump", false)} onPointerLeave={hold("jump", false)} tabIndex={-1}>
              <ArrowUp />
            </button>
            <button onPointerDown={hold("right", true)} onPointerUp={hold("right", false)} onPointerLeave={hold("right", false)} tabIndex={-1}>
              <ArrowRight />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
