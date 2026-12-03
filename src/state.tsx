import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { L, Lang } from "./types";
import { ROOMS } from "./data/rooms";

type Settings = { lang: Lang; reduceMotion: boolean; contrast: boolean; textScale: number };
type Progress = { visited: number[]; crystals: number; tours: string[]; pledge: string };

type Ctx = Settings &
  Progress & {
    set: (patch: Partial<Settings>) => void;
    t: (s: L) => string;
    visit: (year: number) => void;
    addCrystal: () => void;
    finishTour: (id: string) => void;
    savePledge: (s: string) => void;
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
  });
  const [progress, setProgress] = useState<Progress>({
    visited: saved.visited ?? [],
    crystals: saved.crystals ?? 0,
    tours: saved.tours ?? [],
    pledge: saved.pledge ?? "",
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

  // Memory starts at 12 % (what you remember on arrival) and each room restores a share of the rest.
  const memory = Math.min(100, Math.round(12 + (88 * progress.visited.length) / ROOMS.length));

  const value: Ctx = { ...settings, ...progress, set, t, visit, addCrystal, finishTour, savePledge, memory };
  return <SettingsCtx.Provider value={value}>{children}</SettingsCtx.Provider>;
}

export function useApp() {
  const ctx = useContext(SettingsCtx);
  if (!ctx) throw new Error("useApp outside SettingsProvider");
  return ctx;
}
