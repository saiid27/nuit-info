import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Settings2, X, Moon, Search } from "lucide-react";
import { useApp } from "../state";
import { LANGS, UI } from "../i18n";
import { href, useRoute } from "../router";
import { Anomaly } from "../anomalies";
import { Mascot } from "./Mascot";
import { Pingu, startPingu } from "./Pingu";
import { CommandPalette, openPalette } from "./CommandPalette";
import { emit } from "../events";
import { FlightLayer } from "./FlightLayer";

export function MemoryMeter() {
  const { t, memory: real } = useApp();
  const { parts } = useRoute();
  // Anomaly: during the solar storm of 2029, the memory meter loses ground.
  const storm = parts[0] === "room" && parts[1] === "2029";
  const memory = storm ? Math.max(3, real - 9) : real;
  const meter = (
    <div className="memory" title={t(UI.memoryHelp)}>
      <span className="memory-label">{t(UI.memory)}</span>
      <span className="memory-track" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={memory} aria-label={t(UI.memory)}>
        <motion.span className="memory-fill" animate={{ width: `${memory}%` }} transition={{ type: "spring", stiffness: 80, damping: 20 }} />
      </span>
      <span className="memory-pct mono">{memory}%</span>
    </div>
  );
  return storm ? (
    <Anomaly id="meter" label={t(UI.memory)}>
      {meter}
    </Anomaly>
  ) : (
    meter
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
  const { parts } = useRoute();
  const roomYear = parts[0] === "room" ? Number(parts[1]) : undefined;
  const futureRoom = roomYear !== undefined && roomYear > 2026;
  // The header wraps differently at every width: publish its real height for sticky/fullscreen layouts.
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--header-h", `${Math.ceil(el.getBoundingClientRect().height)}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const on = () => emit({ type: "network", online: true });
    const off = () => emit({ type: "network", online: false });
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);
  const [open, setOpen] = useState(false);
  const nav = [
    { id: "", label: UI.navHall },
    { id: "voyage", label: UI.navVoyage },
    { id: "map", label: UI.navMap },
    { id: "tours", label: UI.navTours },
    { id: "about", label: UI.navAbout },
  ];
  return (
    <>
      <a className="skip" href="#main">
        {t(UI.skip)}
      </a>
      <header className="topbar" ref={headerRef}>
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
          <button className="icon-btn search-btn" onClick={openPalette} aria-label={t({ fr: "Aller à… (Ctrl+K)", en: "Go to… (Ctrl+K)", ar: "انتقل إلى… (Ctrl+K)" })} title="Ctrl+K">
            <Search size={18} />
          </button>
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
      <footer className={`footer ${current === "voyage" ? "is-hidden" : ""}`}>
        <p>
          <strong>{t(UI.brand)}</strong> · {t(UI.brandSub)}
        </p>
        <p className="muted">
          {t({ fr: "Conçu pendant la Nuit de l'Info ", en: "Built during the Night of Info ", ar: "صُمّم خلال ليلة المعلوماتية " })}
          {/* Anomaly: in the future wing the museum forgets when it was built. */}
          {futureRoom ? <Anomaly id="footer">2046</Anomaly> : "2026"}
          {t({
            fr: ", du coucher au lever du soleil. Données de la Nuit : nuitdelinfo.com/archives.",
            en: ", from sunset to sunrise. Night data: nuitdelinfo.com/archives.",
            ar: "، من الغروب إلى الشروق. بيانات الليلة: nuitdelinfo.com/archives.",
          })}
        </p>
        <p className="footer-links">
          <button className="link-btn" onClick={startPingu}>
            <span aria-hidden>🐧</span> {t({ fr: "Libérer le pingouin", en: "Release the penguin", ar: "أطلق البطريق" })}
          </button>
          <a className="link footer-glitch" href={href("anomalies")}>
            ⌁ {t({ fr: "Signaler une anomalie dans la réalité", en: "Report an anomaly in reality", ar: "أبلغ عن شذوذ في الواقع" })}
          </a>
          <button className="link-btn" onClick={openPalette}>
            <kbd>Ctrl</kbd>+<kbd>K</kbd> {t({ fr: "aller n'importe où", en: "go anywhere", ar: "انتقل إلى أي مكان" })}
          </button>
        </p>
      </footer>
      <Mascot year={roomYear} onTour={parts[0] === "tour" || parts[0] === "voyage"} />
      <Pingu />
      <CommandPalette />
      <FlightLayer />
      <AnimatePresence>{open && <SettingsPanel onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}
