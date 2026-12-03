import { motion } from "motion/react";
import { Check, Shuffle } from "lucide-react";
import { useApp } from "../state";
import { UI } from "../i18n";
import { href } from "../router";
import { ROOMS } from "../data/rooms";
import type { Room } from "../types";

function Door({ r, i }: { r: Room; i: number }) {
  const { t, visited } = useApp();
  const seen = visited.includes(r.year);
  return (
    <motion.li initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.025 }}>
      <a
        href={href(`room/${r.year}`)}
        className={`door ${seen ? "is-visited" : ""} ${r.twist ? "is-twist" : ""} ${r.year === 2026 ? "is-portal" : ""}`}
        style={{ ["--a" as string]: r.palette.accent, ["--a2" as string]: r.palette.accent2, ["--b1" as string]: r.palette.bg[0], ["--b2" as string]: r.palette.bg[1], ["--ink" as string]: r.palette.ink }}
      >
        <span className="door-arch" aria-hidden />
        <span className="door-year mono">{r.year}</span>
        <span className="door-title">{t(r.title)}</span>
        <span className="door-tag">{t(r.tagline)}</span>
        <span className="door-badges">
          {seen && (
            <span className="badge">
              <Check size={12} aria-hidden /> {t(UI.visited)}
            </span>
          )}
          {r.twist && (
            <span className="badge badge-twist">
              <Shuffle size={12} aria-hidden /> {t(UI.twist)}
            </span>
          )}
        </span>
      </a>
    </motion.li>
  );
}

export function MapPage() {
  const { t, visited } = useApp();
  const past = ROOMS.filter((r) => r.wing === "past");
  const future = ROOMS.filter((r) => r.wing === "future");
  return (
    <div className="page">
      <header className="page-head">
        <h1>{t(UI.mapTitle)}</h1>
        <p className="lead">{t(UI.mapLead)}</p>
        <p className="mono muted">
          {visited.length}/{ROOMS.length} · {t(UI.visited)}
        </p>
      </header>
      <section className="wing-block">
        <h2 className="wing-head">
          <span className="mono">2006 → 2026</span> {t(UI.wingPast)}
        </h2>
        <p className="muted">{t(UI.wingPastSub)}</p>
        <ol className="doors">
          {past.map((r, i) => (
            <Door key={r.year} r={r} i={i} />
          ))}
        </ol>
      </section>
      <div className="portal-divider" aria-hidden>
        <span>{t(UI.portal)}</span>
      </div>
      <section className="wing-block future">
        <h2 className="wing-head">
          <span className="mono">2027 → 2046</span> {t(UI.wingFuture)}
        </h2>
        <p className="muted">{t(UI.wingFutureSub)}</p>
        <ol className="doors">
          {future.map((r, i) => (
            <Door key={r.year} r={r} i={i} />
          ))}
        </ol>
      </section>
    </div>
  );
}
