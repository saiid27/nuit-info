import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, DoorOpen, Route as RouteIcon, Compass } from "lucide-react";
import { useApp } from "../state";
import { go } from "../router";
import { ROOMS } from "../data/rooms";
import { TOURS } from "../data/tours";
import { UI } from "../i18n";
import { T, type L } from "../types";

const bus = new EventTarget();
export const openPalette = () => bus.dispatchEvent(new Event("open"));

const P = {
  ph: T("Une année, un mot, une visite… (ex. 2016, Mars, ChatGPT)", "A year, a word, a tour… (e.g. 2016, Mars, ChatGPT)", "سنة، كلمة، جولة… (مثل 2016، المريخ، ChatGPT)"),
  none: T("Aucun souvenir ne correspond.", "No memory matches.", "لا توجد ذكرى مطابقة."),
  dossier: T("Dossier des anomalies", "Anomaly case file", "ملف الشذوذات"),
  title: T("Aller à…", "Go to…", "انتقل إلى…"),
};

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const all = (l: L) => `${l.fr} ${l.en} ${l.ar}`;

type Item = { id: string; kind: "page" | "room" | "tour"; label: string; sub: string; path: string; hay: string };

export function CommandPalette() {
  const { t } = useApp();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const on = () => {
      opener.current = document.activeElement as HTMLElement;
      setOpen(true);
    };
    bus.addEventListener("open", on);
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        on();
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      bus.removeEventListener("open", on);
      window.removeEventListener("keydown", key);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQ("");
      setSel(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    } else opener.current?.focus?.();
  }, [open]);

  const items = useMemo<Item[]>(
    () => [
      { id: "p-hall", kind: "page", label: t(UI.navHall), sub: t(UI.brandSub), path: "", hay: all(UI.navHall) },
      { id: "p-map", kind: "page", label: t(UI.navMap), sub: t(UI.mapLead), path: "map", hay: all(UI.navMap) },
      { id: "p-tours", kind: "page", label: t(UI.navTours), sub: t(UI.toursTitle), path: "tours", hay: all(UI.navTours) + all(UI.toursTitle) },
      { id: "p-about", kind: "page", label: t(UI.navAbout), sub: t(UI.aboutTitle), path: "about", hay: all(UI.navAbout) },
      { id: "p-dossier", kind: "page", label: t(P.dossier), sub: "bug · matrice · anomalie", path: "anomalies", hay: all(P.dossier) + " bug matrice matrix anomaly" },
      ...ROOMS.map((r) => ({
        id: `r-${r.year}`,
        kind: "room" as const,
        label: `${r.year} · ${t(r.title)}`,
        sub: t(r.tagline),
        path: `room/${r.year}`,
        hay: `${r.year} ${all(r.title)} ${all(r.tagline)} ${r.exhibits.map((e) => all(e.title)).join(" ")} ${r.n2i ? all(r.n2i.theme) : ""}`,
      })),
      ...TOURS.map((x) => ({ id: `t-${x.id}`, kind: "tour" as const, label: t(x.title), sub: `${t(x.guide.name)} · ${t(x.subtitle)}`, path: `tour/${x.id}`, hay: `${all(x.title)} ${all(x.subtitle)} ${all(x.guide.name)}` })),
    ],
    [t],
  );

  const results = useMemo(() => {
    const n = norm(q.trim());
    if (!n) return items.filter((i) => i.kind !== "room").concat(items.filter((i) => i.kind === "room").slice(0, 6));
    return items.filter((i) => n.split(/\s+/).every((w) => norm(i.hay).includes(w))).slice(0, 30);
  }, [q, items]);

  const pick = (i: Item) => {
    setOpen(false);
    go(i.path);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="palette-backdrop" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            className="palette"
            role="dialog"
            aria-modal="true"
            aria-label={t(P.title)}
            onClick={(e) => e.stopPropagation()}
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
              if (e.key === "ArrowDown") (e.preventDefault(), setSel((s) => Math.min(results.length - 1, s + 1)));
              if (e.key === "ArrowUp") (e.preventDefault(), setSel((s) => Math.max(0, s - 1)));
              if (e.key === "Enter" && results[sel]) pick(results[sel]);
            }}
          >
            <div className="palette-input">
              <Search size={18} aria-hidden />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setSel(0);
                }}
                placeholder={t(P.ph)}
                aria-label={t(P.title)}
                aria-controls="palette-list"
                aria-activedescendant={results[sel] ? `pal-${results[sel].id}` : undefined}
                dir="auto"
              />
              <kbd>Esc</kbd>
            </div>
            <ul id="palette-list" role="listbox" className="palette-list">
              {results.length === 0 && <li className="muted palette-empty">{t(P.none)}</li>}
              {results.map((r, i) => (
                <li key={r.id} id={`pal-${r.id}`} role="option" aria-selected={i === sel} className={i === sel ? "is-sel" : ""} onMouseEnter={() => setSel(i)} onClick={() => pick(r)}>
                  {r.kind === "room" ? <DoorOpen size={16} aria-hidden /> : r.kind === "tour" ? <RouteIcon size={16} aria-hidden /> : <Compass size={16} aria-hidden />}
                  <span>
                    <strong>{r.label}</strong>
                    <small>{r.sub}</small>
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
