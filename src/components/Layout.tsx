import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Settings2, X, Moon } from "lucide-react";
import { useApp } from "../state";
import { LANGS, UI } from "../i18n";
import { href } from "../router";

export function MemoryMeter() {
  const { t, memory } = useApp();
  return (
    <div className="memory" title={t(UI.memoryHelp)}>
      <span className="memory-label">{t(UI.memory)}</span>
      <span className="memory-track" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={memory} aria-label={t(UI.memory)}>
        <motion.span className="memory-fill" animate={{ width: `${memory}%` }} transition={{ type: "spring", stiffness: 80, damping: 20 }} />
      </span>
      <span className="memory-pct mono">{memory}%</span>
    </div>
  );
}

function SettingsPanel({ onClose }: { onClose: () => void }) {
  const app = useApp();
  const { t } = app;
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>("button, input")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [onClose]);
  return (
    <motion.div className="sheet-backdrop" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div
        ref={ref}
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -20, opacity: 0 }}
      >
        <div className="sheet-head">
          <h2 id="settings-title">{t(UI.settings)}</h2>
          <button className="icon-btn" onClick={onClose} aria-label={t(UI.close)}>
            <X size={20} />
          </button>
        </div>

        <fieldset className="setting">
          <legend>{t(UI.language)}</legend>
          <div className="seg">
            {LANGS.map((l) => (
              <button key={l.id} className={app.lang === l.id ? "is-on" : ""} aria-pressed={app.lang === l.id} onClick={() => app.set({ lang: l.id })} lang={l.id}>
                {l.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="setting">
          <legend>{t(UI.motion)}</legend>
          <div className="seg">
            <button className={!app.reduceMotion ? "is-on" : ""} aria-pressed={!app.reduceMotion} onClick={() => app.set({ reduceMotion: false })}>
              {t(UI.motionOn)}
            </button>
            <button className={app.reduceMotion ? "is-on" : ""} aria-pressed={app.reduceMotion} onClick={() => app.set({ reduceMotion: true })}>
              {t(UI.motionOff)}
            </button>
          </div>
        </fieldset>

        <fieldset className="setting">
          <legend>{t(UI.contrast)}</legend>
          <div className="seg">
            <button className={!app.contrast ? "is-on" : ""} aria-pressed={!app.contrast} onClick={() => app.set({ contrast: false })}>
              {t(UI.off)}
            </button>
            <button className={app.contrast ? "is-on" : ""} aria-pressed={app.contrast} onClick={() => app.set({ contrast: true })}>
              {t(UI.on)}
            </button>
          </div>
        </fieldset>

        <fieldset className="setting">
          <legend>{t(UI.textSize)}</legend>
          <div className="seg">
            {[1, 1.15, 1.3].map((s) => (
              <button key={s} className={app.textScale === s ? "is-on" : ""} aria-pressed={app.textScale === s} onClick={() => app.set({ textScale: s })} style={{ fontSize: `${s}em` }}>
                A
              </button>
            ))}
          </div>
        </fieldset>
      </motion.div>
    </motion.div>
  );
}

export function Layout({ current, children }: { current: string; children: ReactNode }) {
  const { t, lang, set } = useApp();
  const [open, setOpen] = useState(false);
  const nav = [
    { id: "", label: UI.navHall },
    { id: "map", label: UI.navMap },
    { id: "tours", label: UI.navTours },
    { id: "about", label: UI.navAbout },
  ];
  return (
    <>
      <a className="skip" href="#main">
        {t(UI.skip)}
      </a>
      <header className="topbar">
        <a className="brand" href={href("")} aria-label={t(UI.brand)}>
          <span className="brand-mark" aria-hidden>
            <Moon size={18} />
          </span>
          <span className="brand-text">
            <span className="brand-name">{t(UI.brand)}</span>
            <span className="brand-sub">{t(UI.brandSub)}</span>
          </span>
        </a>
        <nav className="nav" aria-label="Navigation">
          {nav.map((n) => (
            <a key={n.id} href={href(n.id)} className={current === n.id ? "is-on" : ""} aria-current={current === n.id ? "page" : undefined}>
              {t(n.label)}
            </a>
          ))}
        </nav>
        <div className="topbar-right">
          <MemoryMeter />
          <div className="lang-quick" role="group" aria-label={t(UI.language)}>
            {LANGS.map((l) => (
              <button key={l.id} className={lang === l.id ? "is-on" : ""} aria-pressed={lang === l.id} onClick={() => set({ lang: l.id })} title={l.label} lang={l.id}>
                {l.short}
              </button>
            ))}
          </div>
          <button className="icon-btn" onClick={() => setOpen(true)} aria-label={t(UI.settings)} aria-haspopup="dialog">
            <Settings2 size={20} />
          </button>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="footer">
        <p>
          <strong>{t(UI.brand)}</strong> · {t(UI.brandSub)}
        </p>
        <p className="muted">
          {t({
            fr: "Conçu pendant la Nuit de l'Info 2026, du coucher au lever du soleil. Données de la Nuit : nuitdelinfo.com/archives.",
            en: "Built during the Night of Info 2026, from sunset to sunrise. Night data: nuitdelinfo.com/archives.",
            ar: "صُمّم خلال ليلة المعلوماتية 2026، من الغروب إلى الشروق. بيانات الليلة: nuitdelinfo.com/archives.",
          })}
        </p>
      </footer>
      <AnimatePresence>{open && <SettingsPanel onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}
