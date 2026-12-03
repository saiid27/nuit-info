import { Component, lazy, Suspense, useEffect, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { useRoute, href } from "./router";
import { useApp } from "./state";
import { Layout } from "./components/Layout";
import { Hall } from "./pages/Hall";
const MapPage = lazy(() => import("./pages/MapPage").then((m) => ({ default: m.MapPage })));
import { RoomPage } from "./pages/RoomPage";
const ToursPage = lazy(() => import("./pages/Tours").then((m) => ({ default: m.ToursPage })));
const TourPlayer = lazy(() => import("./pages/Tours").then((m) => ({ default: m.TourPlayer })));
const Journey = lazy(() => import("./pages/Journey").then((m) => ({ default: m.Journey })));
const About = lazy(() => import("./pages/About").then((m) => ({ default: m.About })));
import { TOURS } from "./data/tours";
import { UI } from "./i18n";
const AnomaliesPage = lazy(() => import("./pages/Anomalies").then((m) => ({ default: m.AnomaliesPage })));
import { emit } from "./events";

export function App() {
  const { parts, query } = useRoute();
  const { t, reduceMotion } = useApp();
  const [page, arg] = parts;

  useEffect(() => {
    if (page !== "room") window.scrollTo(0, 0);
    if (page !== "room" && page !== "tour" && page !== "voyage") emit({ type: "page", page: page ?? "" });
  }, [page, arg]);

  let content;
  let current = page ?? "";
  if (!page) content = <Hall />;
  else if (page === "map") content = <MapPage />;
  else if (page === "room") {
    content = <RoomPage year={Number(arg)} focus={query.get("ex") !== null ? Number(query.get("ex")) : undefined} />;
    current = "map";
  } else if (page === "tours") content = <ToursPage />;
  else if (page === "tour") {
    const tour = TOURS.find((x) => x.id === arg);
    current = "tours";
    content = tour ? <TourPlayer key={tour.id} tour={tour} step={Number(query.get("step") ?? -1)} /> : <ToursPage />;
  } else if (page === "about") content = <About />;
  else if (page === "anomalies") content = <AnomaliesPage />;
  else if (page === "voyage") content = <Journey key={arg ?? ""} startYear={arg ? Number(arg) : undefined} />;
  else
    content = (
      <div className="page">
        <h1>{t(UI.notFound)}</h1>
        <a className="btn" href={href("")}>
          {t(UI.navHall)}
        </a>
      </div>
    );

  useEffect(() => {
    const title = page === "room" && arg ? `${arg} · ${t(UI.brand)}` : t(UI.brand);
    document.title = `${title} · 2006–2046`;
  }, [page, arg, t]);

  return (
    <MotionConfig reducedMotion={reduceMotion ? "always" : "never"}>
      <Layout current={current}>
        <TimeFault key={page ?? ""}>
          <Suspense fallback={<div className="page loading" aria-busy="true" />}>{content}</Suspense>
        </TimeFault>
      </Layout>
    </MotionConfig>
  );
}

/** If a page crashes, show a "temporal fault" instead of a blank screen. */
class TimeFault extends Component<{ children: ReactNode }, { err: boolean }> {
  state = { err: false };
  static getDerivedStateFromError() {
    return { err: true };
  }
  render() {
    if (!this.state.err) return this.props.children;
    return (
      <div className="page" role="alert">
        <h1 className="glitch-text" data-text="Faille temporelle · Temporal fault">
          Faille temporelle · Temporal fault · خلل زمني
        </h1>
        <p className="lead">Ce souvenir n'a pas pu se charger. · This memory could not load. · تعذّر تحميل هذه الذكرى.</p>
        <a className="btn btn-accent" href="#/" onClick={() => setTimeout(() => location.reload(), 0)}>
          ↺ 2026
        </a>
      </div>
    );
  }
}
