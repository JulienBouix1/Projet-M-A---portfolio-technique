"use client";

import type { CrossCuttingLayer, PipelineStage } from "@/lib/site-content";
import styles from "./POCStatus.module.css";

type POCStatusProps = {
  stages: PipelineStage[];
  crossCutting: CrossCuttingLayer[];
  lang: "en" | "fr";
};

export function POCStatus({ stages, crossCutting, lang }: POCStatusProps) {
  const all = [...stages, ...crossCutting];
  const live = all.filter((x) => x.status === "live").length;
  const testing = all.filter((x) => x.status === "testing").length;
  const spec = all.filter((x) => x.status === "spec").length;
  const total = all.length;

  const t =
    lang === "fr"
      ? {
          tag: "Bilan R&D Epoch Associés · Conclu août 2026",
          live: "Live",
          testing: "En test",
          spec: "Spec",
          total: "modules cartographiés",
          honest:
            "Audit strict au terme du programme R&D (janv. - août 2026) : chaque module conserve son statut réel (live, en test ou spec), sans sur-vendre les étapes post-IM.",
        }
      : {
          tag: "Epoch Associes R&D Audit · Concluded Aug. 2026",
          live: "Live",
          testing: "In test",
          spec: "Spec",
          total: "mapped modules",
          honest:
            "Strict end-of-program audit (Jan. - Aug. 2026): every module keeps its verified status (live, in test, or spec) without over-claiming post-IM automation.",
        };

  return (
    <div className={styles.shell}>
      <div className={styles.head}>
        <span className={styles.tag}>{t.tag}</span>
        <span className={styles.total}>
          <strong>{total}</strong> {t.total}
        </span>
      </div>
      <div className={styles.grid}>
        <div className={`${styles.cell} ${styles.cellLive}`}>
          <span className={styles.cellNum}>{live}</span>
          <span className={styles.cellLabel}>{t.live}</span>
        </div>
        <div className={`${styles.cell} ${styles.cellTesting}`}>
          <span className={styles.cellNum}>{testing}</span>
          <span className={styles.cellLabel}>{t.testing}</span>
        </div>
        <div className={`${styles.cell} ${styles.cellSpec}`}>
          <span className={styles.cellNum}>{spec}</span>
          <span className={styles.cellLabel}>{t.spec}</span>
        </div>
      </div>
      <p className={styles.honest}>{t.honest}</p>
    </div>
  );
}
