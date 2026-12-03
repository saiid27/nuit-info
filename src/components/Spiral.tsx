import { useState } from "react";
import { useApp } from "../state";
import { href } from "../router";
import { ROOMS } from "../data/rooms";
import { T } from "../types";

/** The 41 rooms laid out on a spiral: 2006 at the heart, 2046 on the outer edge, the 2026 portal halfway. */
export function Spiral() {
  const { t, visited } = useApp();
  const [hover, setHover] = useState<number | null>(null);
  const C = 300;
  const pts = ROOMS.map((r, i) => {
    const a = i * 0.52 - Math.PI / 2;
    const rad = 26 + i * 6.4;
    return { r, x: C + Math.cos(a) * rad, y: C + Math.sin(a) * rad };
  });
  const path = pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const h = hover !== null ? ROOMS.find((r) => r.year === hover) : null;
  return (
    <figure className="spiral">
      <svg viewBox="0 0 600 600" role="group" aria-label={t(T("Spirale du temps", "Spiral of time", "دوّامة الزمن"))}>
        <defs>
          <linearGradient id="spg" x1="0" x2="1">
            <stop offset="0" stopColor="#ffd23f" />
            <stop offset="0.5" stopColor="#ffffff" />
            <stop offset="1" stopColor="#7ef9ff" />
          </linearGradient>
          <radialGradient id="sp-core">
            <stop offset="0" stopColor="rgba(255,210,63,.35)" />
            <stop offset="1" stopColor="rgba(255,210,63,0)" />
          </radialGradient>
        </defs>
        <circle cx={C} cy={C} r={290} fill="url(#sp-core)" opacity="0.25" />
        <path d={path} className="spiral-path" stroke="url(#spg)" />
        {pts.map(({ r, x, y }) => {
          const portal = r.year === 2026;
          const seen = visited.includes(r.year);
          const size = portal ? 15 : 7 + (r.year - 2006) * 0.12;
          return (
            <a
              key={r.year}
              href={href(`room/${r.year}`)}
              onMouseEnter={() => setHover(r.year)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(r.year)}
              onBlur={() => setHover(null)}
              aria-label={`${r.year} · ${t(r.title)}`}
              className={`spiral-dot ${r.wing} ${seen ? "is-visited" : ""} ${portal ? "is-portal" : ""} ${r.twist ? "is-twist" : ""}`}
            >
              {portal && <circle cx={x} cy={y} r={size + 9} className="spiral-portal-ring" />}
              <circle cx={x} cy={y} r={size} fill={seen ? r.palette.accent : "rgba(7,11,31,.9)"} stroke={r.palette.accent} strokeWidth={2.5} strokeDasharray={r.wing === "future" && !seen ? "3 3" : undefined} />
              {(r.year % 5 === 1 || portal || r.year === 2046) && (
                <text x={x} y={y - size - 6} textAnchor="middle" className="spiral-year">
                  {r.year}
                </text>
              )}
            </a>
          );
        })}
      </svg>
      <figcaption className="spiral-caption" aria-live="polite">
        {h ? (
          <>
            <span className="mono" style={{ color: h.palette.accent }}>
              {h.year}
            </span>{" "}
            <strong>{t(h.title)}</strong>
            <small>{t(h.tagline)}</small>
          </>
        ) : (
          <small className="muted">{t(T("Survolez ou tabulez sur la spirale, puis entrez dans une année.", "Hover or tab over the spiral, then step into a year.", "مرّر أو تنقّل على الدوّامة، ثم ادخل سنة."))}</small>
        )}
      </figcaption>
    </figure>
  );
}
