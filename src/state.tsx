import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { L, Lang } from "./types";
import { ROOMS } from "./data/rooms";

/** Mascot chattiness: 0 silent, 1 discreet, 2 normal, 3 chatty. */
type Settings = { lang: Lang; reduceMotion: boolean; contrast: boolean; textScale: number; mascotLevel: number; clippy: boolean; mascotMin: boolean };
/** story[tourId][step] = index of the option picked at that step. */
type Progress = {
  visited: number[];
  crystals: number;
  tours: string[];
  pledge: string;
  story: Record<string, Record<number, number>>;
  anomalies: string[];
};

type Ctx = Settings &
  Progress & {
    set: (patch: Partial<Settings>) => void;
    t: (s: L) => string;
    visit: (year: number) => void;
    addCrystal: () => void;
    finishTour: (id: string) => void;
    savePledge: (s: string) => void;
    choose: (tour: string, step: number, option: number) => void;
    resetStory: (tour: string) => void;
    findAnomaly: (id: string) => boolean;
    memory: number;
  };

const KEY = "musee-des-nuits:v1";

function load(): Partial<Settings & Progress> {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

function initialLang(): Lang {
  const nav = (typeof navigator !== "undefined" && navigator.language) || "fr";
  if (nav.startsWith("ar")) return "ar";
  if (nav.startsWith("en")) return "en";
  return "fr";
}

const prefersReduced = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
};

const SettingsCtx = createContext<Ctx | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const saved = useMemo(load, []);
  const [settings, setSettings] = useState<Settings>({
    lang: saved.lang ?? initialLang(),
    reduceMotion: saved.reduceMotion ?? prefersReduced(),
    contrast: saved.contrast ?? false,
    textScale: saved.textScale ?? 1,
    mascotLevel: saved.mascotLevel ?? 2,
    clippy: saved.clippy ?? false,
    mascotMin: saved.mascotMin ?? false,
  });
  const [progress, setProgress] = useState<Progress>({
    visited: saved.visited ?? [],
    crystals: saved.crystals ?? 0,
    tours: saved.tours ?? [],
    pledge: saved.pledge ?? "",
    story: saved.story ?? {},
    anomalies: saved.anomalies ?? [],
  });

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...settings, ...progress }));
    } catch {
      /* storage unavailable: the museum still works, it just forgets */
    }
  }, [settings, progress]);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = settings.lang;
    html.dir = settings.lang === "ar" ? "rtl" : "ltr";
    html.dataset.contrast = settings.contrast ? "high" : "normal";
    html.dataset.motion = settings.reduceMotion ? "reduce" : "full";
    html.style.fontSize = `${settings.textScale * 100}%`;
  }, [settings]);

  const set = useCallback((patch: Partial<Settings>) => setSettings((s) => ({ ...s, ...patch })), []);
  const t = useCallback((s: L) => s[settings.lang], [settings.lang]);

  const visit = useCallback(
    (year: number) => setProgress((p) => (p.visited.includes(year) ? p : { ...p, visited: [...p.visited, year] })),
    [],
  );
  const addCrystal = useCallback(() => setProgress((p) => ({ ...p, crystals: p.crystals + 1 })), []);
  const finishTour = useCallback(
    (id: string) => setProgress((p) => (p.tours.includes(id) ? p : { ...p, tours: [...p.tours, id] })),
    [],
  );
  const savePledge = useCallback((pledge: string) => setProgress((p) => ({ ...p, pledge })), []);
  const choose = useCallback(
    (tour: string, step: number, option: number) =>
      setProgress((p) => ({ ...p, story: { ...p.story, [tour]: { ...p.story[tour], [step]: option } } })),
    [],
  );
  const resetStory = useCallback((tour: string) => setProgress((p) => ({ ...p, story: { ...p.story, [tour]: {} } })), []);
  const anomaliesRef = useRef(progress.anomalies);
  anomaliesRef.current = progress.anomalies;
  /** Returns true when the anomaly was not known yet. */
  const findAnomaly = useCallback((id: string) => {
    if (anomaliesRef.current.includes(id)) return false;
    anomaliesRef.current = [...anomaliesRef.current, id];
    setProgress((p) => (p.anomalies.includes(id) ? p : { ...p, anomalies: [...p.anomalies, id] }));
    return true;
  }, []);

  // Memory starts at 12 % (what you remember on arrival) and each room restores a share of the rest.
  const memory = Math.min(100, Math.round(12 + (88 * progress.visited.length) / ROOMS.length));

  const value: Ctx = { ...settings, ...progress, set, t, visit, addCrystal, finishTour, savePledge, choose, resetStory, findAnomaly, memory };
  return <SettingsCtx.Provider value={value}>{children}</SettingsCtx.Provider>;
}

export function useApp() {
  const ctx = useContext(SettingsCtx);
  if (!ctx) throw new Error("useApp outside SettingsProvider");
  return ctx;
}
