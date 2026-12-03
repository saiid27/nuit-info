import { useCallback, useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, Map as MapIcon, Moon, Shuffle, Archive, Telescope, ExternalLink, Gem } from "lucide-react";
import { useApp } from "../state";
import { UI } from "../i18n";
import { go, href } from "../router";
import { ROOMS, roomByYear } from "../data/rooms";
import { toursThrough } from "../data/tours";
import { TourIcon } from "../components/bits";
import { Chronoscope } from "../components/Chronoscope";
import { RELICS } from "../data/relics";
import { Anomaly } from "../anomalies";
import { emit, game } from "../events";
import { formatDate, formatNight } from "../i18n";
import { Scene } from "../scenes/Scene";
import { ArtifactView, artifactTitle } from "../artifacts/Artifacts";
import { KindIcon, fmt } from "../components/bits";
import { eraOf, ERA_NAMES, type Room } from "../types";

function N2ICorner({ r }: { r: Room }) {
  const { t, lang } = useApp();
  const n = r.n2i;
  if (!n) return null;
  const s = n.stats;
  const stats: [number | undefined, typeof UI.participants][] = s
    ? [
        [s.participants, UI.participants],
        [s.teams, UI.teams],
        [s.hubs, UI.hubs],
        [s.schools, UI.schools],
        [s.challenges, UI.challenges],
        [s.partners, UI.partnersN],
      ]
    : [];
  return (
    <section className="n2i" aria-labelledby="n2i-title">
      <div className="n2i-head">
        <span className="n2i-moon" aria-hidden>
          <Moon size={22} />
        </span>
        <div>
          <h2 id="n2i-title">{t(UI.n2iCorner)}</h2>
          <p className="mono muted">
            {n.edition > 0 ? `${n.edition}${lang === "fr" ? "ᵉ" : lang === "en" ? ordinal(n.edition) : ""} ${t(UI.n2iEdition)}` : "—"}
            {n.fictional && ` · ${t(UI.n2iFictional)}`}
          </p>
        </div>
      </div>
      <p className="n2i-label">{t(UI.n2iSubject)}</p>
      <blockquote className="n2i-theme">{lang === "en" ? `“${t(n.theme)}”` : `« ${t(n.theme)} »`}</blockquote>
      {n.original && lang !== "fr" && (
        <p className="n2i-original" lang="fr" dir="ltr">
          {n.original}
        </p>
      )}
      {n.night && (
        <p className="n2i-night">
          <span className="muted">{t(UI.n2iNight)} :</span> <span className="mono">{formatNight(n.night, lang)}</span>
        </p>
      )}
      {stats.length > 0 && (
        <dl className="n2i-stats">
          {stats
            .filter(([v]) => v !== undefined)
            .map(([v, l], i) => (
              <div key={i}>
                <dt>{t(l)}</dt>
                <dd className="mono">{fmt(v!, lang)}</dd>
              </div>
            ))}
        </dl>
      )}
      {n.partners && (
        <>
          <p className="n2i-label">{t(UI.n2iPartners)}</p>
          <ul className="chips">
            {n.partners.map((p) => (
              <li key={p} className="chip">
                {p}
              </li>
            ))}
            {/* Anomaly: a 2023 company slipped into the 2012 partner list. */}
            {r.year === 2012 && (
              <li className="chip">
                <Anomaly id="mistral">Mistral AI</Anomaly>
              </li>
            )}
          </ul>
        </>
      )}
      {n.winner && (
        <p className="n2i-winner">
          <span className="muted">{t(UI.n2iWinner)} :</span> <strong>{n.winner}</strong>
        </p>
      )}
      {r.wing === "past" && n.edition > 0 && (
        <a className="link small" href={`https://www.nuitdelinfo.com/archives/${r.year}`} target="_blank" rel="noreferrer">
          nuitdelinfo.com/archives/{r.year} <ExternalLink size={12} aria-hidden />
        </a>
      )}
    </section>
  );
}

const ordinal = (n: number) => (n % 10 === 1 && n % 100 !== 11 ? "st" : n % 10 === 2 && n % 100 !== 12 ? "nd" : n % 10 === 3 && n % 100 !== 13 ? "rd" : "th");

export function RoomPage({ year, focus }: { year: number; focus?: number }) {
  const { t, lang, reduceMotion, visit, visited, addCrystal } = useApp();
  const r = roomByYear(year);
  const [toast, setToast] = useState(false);
  const [solved, setSolved] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Changing room is a flight through every year in between.
  const prevYear = useRef(year);
  useEffect(() => {
    if (prevYear.current !== year) emit({ type: "travel", from: prevYear.current, to: year });
    prevYear.current = year;
  }, [year]);

  useEffect(() => {
    setSolved(false);
    if (!r) return;
    emit({ type: "roomEnter", year: r.year, first: !visited.includes(r.year), twist: !!r.twist });
    if (!visited.includes(r.year)) {
      visit(r.year);
      setToast(true);
      const id = setTimeout(() => setToast(false), 2600);
      return () => clearTimeout(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [year]);

  useEffect(() => {
    if (focus !== undefined) {
      // arriving from a floating relic: go straight to its exhibit and make it glow
      const id = setTimeout(() => {
        const el = document.getElementById(`ex-${focus}`);
        el?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        el?.classList.add("is-focus");
        (el?.querySelector("h3") as HTMLElement | null)?.focus({ preventScroll: true });
        setTimeout(() => el?.classList.remove("is-focus"), 2600);
      }, reduceMotion ? 50 : 900);
      return () => clearTimeout(id);
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    headingRef.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [year, focus]);

  // Exhibit frames lean toward the pointer, like a picture you tilt to catch the light.
  const tilt = (e: RPointerEvent<HTMLElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const b = el.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5;
    const y = (e.clientY - b.top) / b.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(0)}%`);
    el.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(0)}%`);
  };
  const untilt = (e: RPointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  const idx = ROOMS.findIndex((x) => x.year === year);
  const prev = ROOMS[idx - 1];
  const next = ROOMS[idx + 1];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (game.active || el.closest("input, textarea, [role=group], svg")) return;
      const fwd = lang === "ar" ? "ArrowLeft" : "ArrowRight";
      const back = lang === "ar" ? "ArrowRight" : "ArrowLeft";
      if (e.key === fwd && next) go(`room/${next.year}`);
      if (e.key === back && prev) go(`room/${prev.year}`);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, lang]);

  const solvedRef = useRef(false);
  useEffect(() => {
    solvedRef.current = false;
  }, [year]);
  const onDone = useCallback(() => {
    if (solvedRef.current) return;
    solvedRef.current = true;
    setSolved(true);
    addCrystal();
    emit({ type: "solved", year });
  }, [addCrystal, year]);

  if (!r) {
    return (
      <div className="page">
        <h1>{t(UI.notFound)}</h1>
        <a className="btn" href={href("map")}>
          {t(UI.backMap)}
        </a>
      </div>
    );
  }

  const p = r.palette;
  const vars = {
    ["--a" as string]: p.accent,
    ["--a2" as string]: p.accent2,
    ["--b1" as string]: p.bg[0],
    ["--b2" as string]: p.bg[1],
    ["--ink" as string]: p.ink,
  };
  const aTitle = artifactTitle(r.artifact);

  return (
    <article className={`room ${r.wing} ${r.twist ? "is-twist" : ""} era-${eraOf(r.year)}`} style={vars}>
      <Chronoscope year={r.year} />

      <AnimatePresence mode="wait">
        <motion.div key={r.year} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.45 }}>
          <header className="room-hero">
            <Scene kind={r.scene.kind} palette={p} glyphs={r.scene.glyphs} density={r.scene.density} still={reduceMotion} />
            {r.year === 2041 ? (
              // Anomaly: the room about fake truth lies about its own year.
              <Anomaly id="mirror" className="room-year-bg mono" label="2014">
                2014
              </Anomaly>
            ) : (
              <span className="room-year-bg mono" aria-hidden>
                {r.year}
              </span>
            )}
            <div className="room-hero-inner">
              <p className="room-kicker">
                <span className="mono">
                  {t(UI.room)} {idx + 1}/{ROOMS.length}
                </span>
                <span className={`badge ${r.wing === "past" ? "badge-past" : "badge-future"}`}>
                  {r.wing === "past" ? <Archive size={12} aria-hidden /> : <Telescope size={12} aria-hidden />}
                  {r.wing === "past" ? t(UI.pastBadge) : t(UI.futureBadge)}
                </span>
                <span className="badge badge-era">{t(ERA_NAMES[eraOf(r.year)])}</span>
                {r.twist && (
                  <span className="badge badge-twist" title={t(UI.twistHelp)}>
                    <Shuffle size={12} aria-hidden /> {t(UI.twist)}
                  </span>
                )}
              </p>
              <h1 ref={headingRef} tabIndex={-1} className="room-title">
                <span className="room-year mono">{r.year}</span>
                <span className="room-title-text" data-text={t(r.title)}>
                  {t(r.title)}
                </span>
              </h1>
              <p className="room-tagline">{t(r.tagline)}</p>
            </div>
          </header>

          <div className="room-body">
            <section className="curator">
              <h2 className="eyebrow">{t(UI.curator)}</h2>
              <p className="curator-text">{t(r.intro)}</p>
              {r.twist && <p className="twist-note">{t(UI.twistHelp)}</p>}
            </section>

            <section aria-labelledby="exhibits-title">
              <h2 id="exhibits-title" className="eyebrow">
                {t(UI.exhibits)}
              </h2>
              <ul className="exhibits">
                {r.exhibits.map((e, i) => (
                  <motion.li
                    key={i}
                    id={`ex-${i}`}
                    onPointerMove={tilt}
                    onPointerLeave={untilt}
                    className="exhibit"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.08 }}
                  >
                    <div className="exhibit-frame">
                      <p className="exhibit-kind">
                        <KindIcon kind={e.kind} /> {t(UI.kinds[e.kind])}
                        {e.date && <span className="mono exhibit-date">{formatDate(e.date, lang)}</span>}
                      </p>
                      <h3 tabIndex={-1}>
                        <span className="relic-inline" aria-hidden>
                          {RELICS[r.year]?.[i]}
                        </span>{" "}
                        {t(e.title)}
                      </h3>
                      <p>{t(e.text)}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </section>

            <div className="room-grid">
              <section className={`artifact ${solved ? "is-solved" : ""}`} aria-labelledby="artifact-title">
                <h2 id="artifact-title" className="eyebrow">
                  {t(UI.interactive)} {solved && <Gem size={14} aria-label="+1" className="gem" />}
                </h2>
                {aTitle && <h3 className="artifact-title">{t(aTitle)}</h3>}
                <ArtifactView key={r.year} artifact={r.artifact} onDone={onDone} />
              </section>
              <N2ICorner r={r} />
            </div>

            <section className="room-tours" aria-labelledby="room-tours-title">
              <h2 id="room-tours-title" className="eyebrow">
                {t({ fr: "Les histoires qui passent par cette salle", en: "Stories passing through this room", ar: "القصص التي تمرّ بهذه القاعة" })}
              </h2>
              <ul>
                {toursThrough(r.year).map((tour) => {
                  const i = tour.stops.findIndex((s) => s.year === r.year);
                  return (
                    <li key={tour.id}>
                      <a href={href(`tour/${tour.id}?step=${i}`)} className="tour-chip" style={{ ["--c" as string]: tour.color }}>
                        <span className="tour-chip-icon">
                          <TourIcon icon={tour.icon} />
                        </span>
                        <span>
                          <strong>{t(tour.title)}</strong>
                          <small>
                            {t(tour.guide.name)} · {i + 1}/{tour.stops.length}
                          </small>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>

            {r.sources && (
              <section className="sources">
                <h2 className="eyebrow">{t(UI.sources)}</h2>
                <ul>
                  {r.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noreferrer">
                        {s.label} <ExternalLink size={12} aria-hidden />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <nav className="corridor" aria-label={t(UI.navMap)}>
              {prev ? (
                <a href={href(`room/${prev.year}`)} className="corridor-link prev">
                  <ArrowLeft size={18} aria-hidden className="flip-rtl" />
                  <span>
                    <small>{t(UI.prevRoom)}</small>
                    <strong>
                      <span className="mono">{prev.year}</span> {t(prev.title)}
                    </strong>
                  </span>
                </a>
              ) : (
                <span />
              )}
              <a href={href("map")} className="corridor-map" aria-label={t(UI.backMap)}>
                <MapIcon size={18} aria-hidden />
              </a>
              {next ? (
                <a href={href(`room/${next.year}`)} className="corridor-link next">
                  <span>
                    <small>{t(UI.nextRoom)}</small>
                    <strong>
                      <span className="mono">{next.year}</span> {t(next.title)}
                    </strong>
                  </span>
                  <ArrowRight size={18} aria-hidden className="flip-rtl" />
                </a>
              ) : (
                <a href={href("tours")} className="corridor-link next">
                  <span>
                    <small>{t(UI.navTours)}</small>
                    <strong>{t(UI.toursTitle)}</strong>
                  </span>
                  <ArrowRight size={18} aria-hidden className="flip-rtl" />
                </a>
              )}
            </nav>
          </div>
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div className="toast" role="status" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
            <Gem size={16} aria-hidden /> {t(UI.fragmentSaved)} · <span className="mono">{r.year}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
