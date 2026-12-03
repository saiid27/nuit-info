import { useApp } from "../state";
import { href } from "../router";
import { ROOMS } from "../data/rooms";
import { T } from "../types";

/** A slim, always-visible timeline in every room: one tick per year, click to jump. */
export function Chronoscope({ year }: { year: number }) {
  const { t, visited } = useApp();
  return (
    <nav className="chrono" aria-label={t(T("Chronoscope : sauter vers une année", "Chronoscope: jump to a year", "المنظار الزمني: انتقل إلى سنة"))}>
      <span className="chrono-edge mono">2006</span>
      <ol>
        {ROOMS.map((r) => (
          <li key={r.year} className={`${r.year === year ? "is-here" : ""} ${visited.includes(r.year) ? "is-visited" : ""} ${r.wing} ${r.year === 2026 ? "is-portal" : ""}`} style={{ ["--a" as string]: r.palette.accent }}>
            <a href={href(`room/${r.year}`)} aria-current={r.year === year ? "page" : undefined} title={`${r.year} · ${t(r.title)}`} aria-label={`${r.year} · ${t(r.title)}`}>
              {r.year === year && <span className="chrono-label mono">{r.year}</span>}
            </a>
          </li>
        ))}
      </ol>
      <span className="chrono-edge mono">2046</span>
    </nav>
  );
}
