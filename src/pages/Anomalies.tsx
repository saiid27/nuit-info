import { useState } from "react";
import { motion } from "motion/react";
import { FileWarning, Eye, MapPin } from "lucide-react";
import { useApp } from "../state";
import { ANOMALIES } from "../anomalies";
import { T } from "../types";

const D = {
  title: T("Dossier : bug dans la matrice", "Case file: bug in the matrix", "الملف: خلل في المصفوفة"),
  lead: T(
    "Depuis votre retour de 2046, la réalité du musée présente de petites failles : des souvenirs du futur s'infiltrent dans l'archive. Neuf anomalies discrètes s'y cachent. Quand vous en repérez une, cliquez dessus (ou appuyez sur Entrée) pour la consigner ici.",
    "Since you came back from 2046, the museum's reality has small cracks: memories of the future are seeping into the archive. Nine discreet anomalies hide here. When you spot one, click it (or press Enter) to file it here.",
    "منذ عودتك من 2046، يظهر في واقع المتحف شقوق صغيرة: ذكريات من المستقبل تتسرّب إلى الأرشيف. تسعة شذوذات خفية تختبئ هنا. عندما ترصد واحدًا، انقر عليه (أو اضغط Enter) لتسجيله هنا.",
  ),
  found: T("consignées", "filed", "مسجّلة"),
  unknown: T("Anomalie non identifiée", "Unidentified anomaly", "شذوذ غير محدد"),
  clue: T("Indice", "Clue", "دليل"),
  place: T("Révéler le lieu", "Reveal the place", "اكشف المكان"),
  done: T(
    "Les neuf failles sont refermées. Mais si la réalité a pu se fissurer une fois…",
    "All nine cracks are sealed. But if reality could crack once…",
    "أُغلقت الشقوق التسعة. لكن إن كان الواقع قد تشقق مرة…",
  ),
};

export function AnomaliesPage() {
  const { t, anomalies } = useApp();
  const [shown, setShown] = useState<string[]>([]);
  const n = anomalies.length;
  return (
    <div className="page dossier">
      <header className="page-head">
        <p className="eyebrow">
          <FileWarning size={16} aria-hidden /> MATRIX-46 · {n}/{ANOMALIES.length} {t(D.found)}
        </p>
        <h1 className="glitch-text" data-text={t(D.title)}>
          {t(D.title)}
        </h1>
        <p className="lead">{t(D.lead)}</p>
        <div className="dossier-bar" role="progressbar" aria-label={t(D.found)} aria-valuemin={0} aria-valuemax={ANOMALIES.length} aria-valuenow={n}>
          <motion.span animate={{ width: `${(n / ANOMALIES.length) * 100}%` }} />
        </div>
        {n === ANOMALIES.length && <p className="artifact-done">{t(D.done)}</p>}
      </header>
      <ol className="dossier-grid">
        {ANOMALIES.map((a, i) => {
          const found = anomalies.includes(a.id);
          return (
            <li key={a.id} className={`case ${found ? "is-found" : ""}`}>
              <span className="case-n mono">#{String(i + 1).padStart(2, "0")}</span>
              {found ? (
                <>
                  <h2>
                    <MapPin size={16} aria-hidden /> {t(a.where)}
                  </h2>
                  <p>{t(a.reveal)}</p>
                </>
              ) : (
                <>
                  <h2 className="redacted">{t(D.unknown)}</h2>
                  <p>
                    <strong>{t(D.clue)} :</strong> {t(a.clue)}
                  </p>
                  {shown.includes(a.id) ? (
                    <p className="case-place">
                      <MapPin size={14} aria-hidden /> {t(a.where)}
                    </p>
                  ) : (
                    <button className="link-btn small" onClick={() => setShown((s) => [...s, a.id])}>
                      <Eye size={14} aria-hidden /> {t(D.place)}
                    </button>
                  )}
                </>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
