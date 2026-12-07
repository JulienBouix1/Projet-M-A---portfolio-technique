"use client";

import Link from "next/link";

import type { Lang } from "@/store/lang-store";

import styles from "./EvalsBenchmark.module.css";

export function EvalsBenchmark({ lang }: { lang: Lang }) {
  const isFR = lang === "fr";

  const gates = isFR
    ? [
        {
          num: "01",
          title: "No Send Ever",
          body: "Invariant d'architecture : aucun agent ne possède de chemin de code ni de droits pour envoyer un email externe. Le banquier reste l'unique émetteur.",
        },
        {
          num: "02",
          title: "Blocage si citation absente",
          body: "Tout export pitch, datapack ou Q&A échoue volontairement si un chiffre clé manque sa coordonnée (fichier, page, cellule, fiabilité).",
        },
        {
          num: "03",
          title: "Circuit breaker à 3 révisions",
          body: "Si une même section échoue trois fois la relecture critique, la génération s'arrête et escalade immédiatement vers le banquier.",
        },
        {
          num: "04",
          title: "Refus en basse confiance",
          body: "Sous le seuil calibré, le système retourne « non disponible » plutôt que d'interpoler un EBITDA, un churn ou un multiple de valorisation.",
        },
      ]
    : [
        {
          num: "01",
          title: "No Send Ever",
          body: "Hard architectural invariant: no agent has credentials or code paths to transmit external communication. The banker always sends.",
        },
        {
          num: "02",
          title: "Missing-Citation Block",
          body: "Pitch, datapack and Q&A exports deliberately halt if any key figure lacks a verified (file, page, cell, reliability) coordinate.",
        },
        {
          num: "03",
          title: "3-Revision Circuit Breaker",
          body: "If a single section fails adversarial review three times, execution stops automatically and escalates to human review.",
        },
        {
          num: "04",
          title: "Low-Confidence Refusal",
          body: "Below calibrated retrieval thresholds, modules output \"not available\" instead of interpolating financials or valuation multiples.",
        },
      ];

  return (
    <div className={styles.shell}>
      <div className={styles.topGrid}>
        <article className={styles.card}>
          <div className={styles.cardHead}>
            <span className={styles.kicker}>
              {isFR ? "Scorecard 01 · Entity Resolution" : "Scorecard 01 · Entity Resolution"}
            </span>
          </div>
          <h3 className={styles.cardTitle}>
            {isFR
              ? "Cascade 3 niveaux : 0,002 $ contre 0,50 $ et 0 % de SIREN hallucinés"
              : "3-tier cascade: $0.002 vs $0.50 and 0% hallucinated SIREN"}
          </h3>
          <p className={styles.cardLead}>
            {isFR
              ? "500 000 entités candidates résolues par jour contre SIRENE, INPI RNE et BODACC sans payer d'API agrégateur à l'appel."
              : "500,000 daily candidate entities resolved against SIRENE, INPI RNE and BODACC with zero per-call aggregator fees."}
          </p>

          <div className={styles.kpiRow}>
            <div className={styles.kpiBox}>
              <strong>$0.002</strong>
              <span>{isFR ? "vs $0.50 tout-LLM (-99,6 %)" : "vs $0.50 LLM-only (-99.6%)"}</span>
            </div>
            <div className={styles.kpiBox}>
              <strong>0%</strong>
              <span>{isFR ? "SIREN hallucinés" : "Hallucinated SIREN"}</span>
            </div>
            <div className={styles.kpiBox}>
              <strong>45 ms</strong>
              <span>{isFR ? "Latence P50 cascade" : "Cascade P50 latency"}</span>
            </div>
          </div>

          <div className={styles.cascadeBar} aria-label="Entity resolution tier split">
            <div className={styles.tier1}>70%</div>
            <div className={styles.tier2}>28%</div>
            <div className={styles.tier3}>2%</div>
          </div>

          <ul className={styles.tierLegend}>
            <li>
              <span>
                <strong>Tier 1 · pg_trgm</strong>{" "}
                {isFR ? "matching déterministe Postgres" : "deterministic Postgres index"}
              </span>
              <code>70% · 0 EUR · &lt;50ms</code>
            </li>
            <li>
              <span>
                <strong>Tier 2 · Qwen 2.5 32B</strong>{" "}
                {isFR ? "vLLM local RTX 4090 (décodage contraint)" : "local vLLM RTX 4090 (guided JSON)"}
              </span>
              <code>28% · ~$0 · ~600ms</code>
            </li>
            <li>
              <span>
                <strong>Tier 3 · Frontier</strong>{" "}
                {isFR ? "escalade ambiguë + contrôle SIRENE" : "ambiguous fallback + SIRENE check"}
              </span>
              <code>&lt;2% · $0.50 · ~2.5s</code>
            </li>
          </ul>

          <Link href="/case-studies/entity-resolution" className={styles.inlineLink}>
            {isFR
              ? "Lire l'étude de cas complète Entity Resolution ->"
              : "Read full Entity Resolution case study ->"}
          </Link>
        </article>

        <article className={styles.card}>
          <div className={styles.cardHead}>
            <span className={styles.kicker}>
              {isFR ? "Scorecard 02 · Hybrid RAG" : "Scorecard 02 · Hybrid RAG"}
            </span>
          </div>
          <h3 className={styles.cardTitle}>
            {isFR
              ? "RAG hybride Qdrant : rappel numérique exact et cloisonnement par mandat"
              : "Qdrant Hybrid RAG: exact numeric recall and strict mandate isolation"}
          </h3>
          <p className={styles.cardLead}>
            {isFR
              ? "Un embedding seul confond facilement « EBITDA 1,24 M€ » et « EBITDA 1,42 M€ ». Le pipeline hybride impose la précision lexicale et l'isolation juridique par dossier."
              : "Dense embeddings alone blur \"EUR 1.24M EBITDA\" and \"EUR 1.42M EBITDA\". The hybrid stack enforces exact lexical match and strict per-deal data silos."}
          </p>

          <div className={styles.kpiRow}>
            <div className={styles.kpiBox}>
              <strong>100%</strong>
              <span>{isFR ? "Isolation deal_{id}_{type}" : "deal_{id}_{type} silo"}</span>
            </div>
            <div className={styles.kpiBox}>
              <strong>200-400ms</strong>
              <span>{isFR ? "Budget latence retrieval" : "Retrieval latency"}</span>
            </div>
            <div className={styles.kpiBox}>
              <strong>Strict</strong>
              <span>require_citation=True</span>
            </div>
          </div>

          <div className={styles.ragSteps}>
            <div className={styles.ragStep}>
              <span className={styles.ragNum}>01</span>
              <div>
                <strong>bge-m3 (1024d) + BM25 sparse</strong>
                <p>
                  {isFR
                    ? "Double indexation sémantique et lexicale pour ne jamais rater un compte comptable, une date ou un montant exact."
                    : "Dual semantic and exact-token indexing so account codes, dates, and exact figures are never dropped."}
                </p>
              </div>
            </div>
            <div className={styles.ragStep}>
              <span className={styles.ragNum}>02</span>
              <div>
                <strong>Reciprocal Rank Fusion (RRF)</strong>
                <p>
                  {isFR
                    ? "Fusion déterministe des scores dense + BM25 sans calibration fragile des échelles."
                    : "Deterministic fusion of dense and BM25 rankings without brittle score normalization."}
                </p>
              </div>
            </div>
            <div className={styles.ragStep}>
              <span className={styles.ragNum}>03</span>
              <div>
                <strong>bge-reranker-v2-m3 cross-encoder</strong>
                <p>
                  {isFR
                    ? "Re-classement fin des passages candidats avant génération contrainte par schéma de citations."
                    : "Cross-encoder reranking of candidate chunks before schema-enforced cited generation."}
                </p>
              </div>
            </div>
          </div>

          <Link href="/decisions" className={styles.inlineLink}>
            {isFR
              ? "Voir les décisions d'architecture (DEC-001 à DEC-007) ->"
              : "Inspect architecture decisions log (DEC-001 to DEC-007) ->"}
          </Link>
        </article>
      </div>

      <div className={styles.gatesPanel}>
        <div>
          <span className={styles.kicker}>
            {isFR ? "Scorecard 03 · Ingénierie du refus" : "Scorecard 03 · Refusal Engineering"}
          </span>
          <h3 className={styles.cardTitle} style={{ marginTop: "6px" }}>
            {isFR
              ? "4 blocages volontaires d'ingénierie avant tout livrable client"
              : "4 deliberate engineering refusal gates before any external deliverable"}
          </h3>
        </div>
        <div className={styles.gatesGrid}>
          {gates.map((g) => (
            <article key={g.num} className={styles.gateCard}>
              <span className={styles.gateNum}>GATE {g.num}</span>
              <h4>{g.title}</h4>
              <p>{g.body}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
