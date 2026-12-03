import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { useRoute, href } from "./router";
import { useApp } from "./state";
import { Layout } from "./components/Layout";
import { Hall } from "./pages/Hall";
import { MapPage } from "./pages/MapPage";
import { RoomPage } from "./pages/RoomPage";
import { ToursPage, TourPlayer } from "./pages/Tours";
import { About } from "./pages/About";
import { TOURS } from "./data/tours";
import { UI } from "./i18n";
import { AnomaliesPage } from "./pages/Anomalies";
import { emit } from "./events";

export function App() {
  const { parts, query } = useRoute();
  const { t, reduceMotion } = useApp();
  const [page, arg] = parts;

  useEffect(() => {
    if (page !== "room") window.scrollTo(0, 0);
    if (page !== "room" && page !== "tour") emit({ type: "page", page: page ?? "" });
  }, [page, arg]);

  let content;
  let current = page ?? "";
  if (!page) content = <Hall />;
  else if (page === "map") content = <MapPage />;
  else if (page === "room") {
    content = <RoomPage year={Number(arg)} />;
    current = "map";
  } else if (page === "tours") content = <ToursPage />;
  else if (page === "tour") {
    const tour = TOURS.find((x) => x.id === arg);
    current = "tours";
    content = tour ? <TourPlayer key={tour.id} tour={tour} step={Number(query.get("step") ?? -1)} /> : <ToursPage />;
  } else if (page === "about") content = <About />;
  else if (page === "anomalies") content = <AnomaliesPage />;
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
      <Layout current={current}>{content}</Layout>
    </MotionConfig>
  );
}
