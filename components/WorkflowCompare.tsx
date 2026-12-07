"use client";

import { startTransition, useState } from "react";

import type { Lang } from "@/store/lang-store";

import styles from "./WorkflowCompare.module.css";

type CompareCaseText = {
  kicker: string;
  title: string;
  timeGain: string;
  naivePrompt: string;
  naiveFailureTitle: string;
  naiveFailureBody: string;
  naiveRisks: string[];
  citationLabel: string;
  citationPath: string;
  hitlGate: string;
};

type CompareCase = {
  id: string;
  pydanticContract: string;
  en: CompareCaseText;
  fr: CompareCaseText;
};

const CASES: CompareCase[] = [
  {
    id: "ebitda",
    pydanticContract: `class EbitdaAdjustment(BaseModel):
    account_code: str          # FEC 622600
    amount_eur: Decimal        # +42_000.00 (Docling + openpyxl)
    reliability: Literal["certified", "declarative", "estimated"]
    source_ref: SourceCoord    # (file, page, cell) required
    devils_advocate_flag: Literal["pass", "material", "block"]`,
    en: {
      kicker: "Case 01 · Financial Datapack",
      title: "EBITDA Adjustment (FEC & Tax Filing)",
      timeGain: "4h -> 18 min",
      naivePrompt:
        "\"Upload liasse_2023.pdf and FEC.xlsx, compute adjusted EBITDA and suggest normalizations.\"",
      naiveFailureTitle: "Silent numeric drift (+EUR 115K overstated)",
      naiveFailureBody:
        "LLM misreads form 2052 line FR, double-counts a one-off subsidy, and fabricates a clean EUR 1.35M restated EBITDA with zero cell coordinate.",
      naiveRisks: [
        "Numeric hallucination propagates directly into valuation multiple and IM",
        "No distinction between audited accounting lines and management claims",
        "Buyer QoE due diligence destroys deal credibility on day one",
      ],
      citationLabel: "Certified accounting bridge (+EUR 42K add-back)",
      citationPath:
        "liasse_fiscale_2023.pdf · p.4 · form 2052 · line FR | FEC_2023.xlsx · cell G487 · account 6226 · tag=certified",
      hitlGate:
        "Banker reviews the restatement in the HITL cockpit alongside Devil's Advocate buyer challenge before unlocking the BP and Valuation modules.",
    },
    fr: {
      kicker: "Cas 01 · Datapack Financier",
      title: "Retraitement EBITDA (FEC & Liasse fiscale)",
      timeGain: "4h -> 18 min",
      naivePrompt:
        "\"Charge liasse_2023.pdf et FEC.xlsx, calcule l'EBITDA retraité et propose des normalisations.\"",
      naiveFailureTitle: "Dérive numérique silencieuse (+115 K€ surévalués)",
      naiveFailureBody:
        "Le LLM lit mal la ligne FR du formulaire 2052, compte deux fois une subvention exceptionnelle et sort un EBITDA retraité à 1,35 M€ sans aucune coordonnée source.",
      naiveRisks: [
        "L'erreur numérique se propage dans la valorisation et le mémorandum",
        "Aucune séparation entre chiffres audités et déclarations dirigeant",
        "La due diligence QoE acquéreur brise la crédibilité du mandat dès le jour 1",
      ],
      citationLabel: "Pont comptable certifié (réintégration +42 K€)",
      citationPath:
        "liasse_fiscale_2023.pdf · p.4 · formulaire 2052 · ligne FR | FEC_2023.xlsx · cellule G487 · compte 6226 · tag=certified",
      hitlGate:
        "Le banquier valide le retraitement dans le cockpit HITL face au challenge Devil's Advocate avant de débloquer le BP et la Valorisation.",
    },
  },
  {
    id: "buyers",
    pydanticContract: `class BuyerCandidate(BaseModel):
    siren: Annotated[str, StringConstraints(pattern=r"^\\d{9}$")]
    registry_verified: Literal[True]  # SIRENE + INPI RNE lock
    acquisitions_36m: int             # BODACC + Neo4j hop=2
    financial_headroom_eur: Decimal
    buyer_type: Literal["corporate", "pe_backed", "pe_fund", "consolidator"]`,
    en: {
      kicker: "Case 02 · Origination & Buyers",
      title: "Buyer Matching (7M Entities)",
      timeGain: "2 days -> 35 min",
      naivePrompt:
        "\"List 25 strategic French buyers for a EUR 4M heavy-lifting SME in Southwest France with SIREN numbers.\"",
      naiveFailureTitle: "Generic top-10 names & invented SIREN IDs",
      naiveFailureBody:
        "Returns obvious national groups everyone knows, misses mid-sized regional serial acquirers, and invents 4 plausible 9-digit SIREN identifiers that belong to unrelated companies.",
      naiveRisks: [
        "~1% hallucinated IDs corrupt downstream financial enrichment",
        "Misses active build-up consolidators hiding behind holding structures",
        "No proof of acquisition track record or balance-sheet capacity",
      ],
      citationLabel: "Registry-verified serial consolidator (0% invented SIREN)",
      citationPath:
        "SIRENE_stock · SIREN 389412770 | BODACC_2023_2025 (7 deals) | INPI_RNE_2024 · equity_ratio=0.41 · tag=certified",
      hitlGate:
        "Banker curates, adds or excludes candidates in the Buyers tab; every edit feeds negative/positive ranking weights. Outreach remains 100% manual (No Send Ever).",
    },
    fr: {
      kicker: "Cas 02 · Matching Acquéreurs",
      title: "Matching Acquéreurs (7M d'entités)",
      timeGain: "2 jours -> 35 min",
      naivePrompt:
        "\"Liste 25 acquéreurs stratégiques français pour une PME de levage à 4 M€ dans le Sud-Ouest avec leurs SIREN.\"",
      naiveFailureTitle: "Noms génériques et numéros SIREN inventés",
      naiveFailureBody:
        "Renvoie les groupes nationaux évidents, manque les consolidateurs régionaux actifs et invente 4 numéros SIREN à 9 chiffres rattachés à d'autres sociétés.",
      naiveRisks: [
        "~1 % d'identifiants hallucinés corrompent tout l'enrichissement aval",
        "Passe à côté des build-ups portés par des holdings financières",
        "Aucune preuve de capacité bilancielle ni d'historique d'acquisitions",
      ],
      citationLabel: "Consolidateur sériel vérifié sur registres (0 % SIREN inventé)",
      citationPath:
        "SIRENE_stock · SIREN 389412770 | BODACC_2023_2025 (7 deals) | INPI_RNE_2024 · equity_ratio=0.41 · tag=certified",
      hitlGate:
        "Le banquier arbitre, ajoute ou exclut dans l'onglet Acquéreurs ; chaque arbitrage affine le scoring futur. Approche 100 % manuelle (No Send Ever).",
    },
  },
  {
    id: "qa",
    pydanticContract: `class DataroomAnswer(BaseModel):
    deal_namespace: str        # strict deal_{id}_{type} isolation
    answer_text: str
    require_citation: Literal[True]
    citations: list[ChunkCitation]    # min_length=1 else "not available"
    confidence_score: float = Field(ge=0.78)
    auto_send_allowed: Literal[False] # hard invariant`,
    en: {
      kicker: "Case 03 · Due Diligence",
      title: "Dataroom Q&A Defense",
      timeGain: "3h -> 12 min",
      naivePrompt:
        "\"Answer these 15 buyer due diligence questions using our folder of deal PDFs and notes.\"",
      naiveFailureTitle: "Cross-version confusion & ungrounded assurances",
      naiveFailureBody:
        "Dense-only retrieval confuses EUR 1.24M with EUR 1.42M, cites a superseded Workshop 1 figure instead of the signed datapack, and answers 'zero churn' where no cohort table exists.",
      naiveRisks: [
        "Contradicts signed IM figures during live buyer due diligence",
        "Dense-only vector search misses exact numeric clauses",
        "Risk of leaking context from another mandate without namespace isolation",
      ],
      citationLabel: "Hybrid RAG (bge-m3 + BM25 + RRF + bge-reranker-v2-m3)",
      citationPath:
        "namespace=deal_demeter_datapack | demeter_datapack_v4.xlsx · Revenue_Mix · E24 | unsupported claims -> 'not available'",
      hitlGate:
        "Draft enters Analyst HITL queue with severity tags; unsupported buyer questions automatically halt as 'not available' for management confirmation.",
    },
    fr: {
      kicker: "Cas 03 · Due Diligence",
      title: "Q&A Dataroom Acquéreurs",
      timeGain: "3h -> 12 min",
      naivePrompt:
        "\"Réponds à ces 15 questions de due diligence acquéreur à partir de notre dossier PDF et notes.\"",
      naiveFailureTitle: "Confusion de versions et affirmations non étayées",
      naiveFailureBody:
        "La recherche dense seule confond 1,24 M€ et 1,42 M€, cite un chiffre obsolète du Workshop 1 au lieu du datapack validé, et affirme 'zéro churn' sans table de cohortes.",
      naiveRisks: [
        "Contredit les chiffres de l'IM en pleine due diligence acquéreur",
        "Les embeddings seuls échouent sur les chiffres et clauses exactes",
        "Risque de fuite inter-mandats sans cloisonnement strict par namespace",
      ],
      citationLabel: "RAG hybride (bge-m3 + BM25 + RRF + bge-reranker-v2-m3)",
      citationPath:
        "namespace=deal_demeter_datapack | demeter_datapack_v4.xlsx · Revenue_Mix · E24 | faits non prouvés -> 'non disponible'",
      hitlGate:
        "Le brouillon arrive en file HITL avec niveau de fiabilité ; toute question sans preuve documentaire bascule en 'non disponible' pour arbitrage dirigeant.",
    },
  },
];

export function WorkflowCompare({ lang }: { lang: Lang }) {
  const [activeId, setActiveId] = useState<string>("ebitda");
  const active = CASES.find((c) => c.id === activeId) ?? CASES[0];
  const copy = active[lang];

  const labels =
    lang === "fr"
      ? {
          naiveBadge: "Prompt LLM naïf",
          auditedBadge: "Système agentique audité",
          promptLabel: "Entrée typique",
          riskLabel: "Modes de défaillance",
          contractLabel: "Contrat I/O Pydantic",
          citationLabel: "Citation source exacte",
          hitlLabel: "Porte HITL & contrôle",
          timeLabel: "Gain de temps mesuré",
        }
      : {
          naiveBadge: "Naive LLM Prompt",
          auditedBadge: "Audited Agentic System",
          promptLabel: "Typical prompt",
          riskLabel: "Failure modes",
          contractLabel: "Typed Pydantic I/O contract",
          citationLabel: "Exact source citation",
          hitlLabel: "HITL review gate",
          timeLabel: "Measured time gain",
        };

  return (
    <div className={styles.shell}>
      <div className={styles.tabs} role="tablist" aria-label="Workflow comparison cases">
        {CASES.map((item) => {
          const t = item[lang];
          const isActive = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
              onClick={() => startTransition(() => setActiveId(item.id))}
            >
              <span className={styles.tabKicker}>{t.kicker}</span>
              <strong className={styles.tabTitle}>{t.title}</strong>
              <span className={styles.tabTime}>{t.timeGain}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.grid}>
        <article className={`${styles.panel} ${styles.panelNaive}`}>
          <div className={styles.panelHeader}>
            <span className={styles.badgeNaive}>{labels.naiveBadge}</span>
          </div>

          <div>
            <span className={styles.blockLabel}>{labels.promptLabel}</span>
            <div className={styles.promptBox}>{copy.naivePrompt}</div>
          </div>

          <div className={styles.failureBox}>
            <strong>{copy.naiveFailureTitle}</strong>
            <p>{copy.naiveFailureBody}</p>
          </div>

          <div>
            <span className={styles.blockLabel}>{labels.riskLabel}</span>
            <ul className={styles.riskList}>
              {copy.naiveRisks.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </article>

        <article className={`${styles.panel} ${styles.panelAudited}`}>
          <div className={styles.panelHeader}>
            <span className={styles.badgeAudited}>{labels.auditedBadge}</span>
            <span className={styles.timeBadge}>
              {labels.timeLabel}: {copy.timeGain}
            </span>
          </div>

          <div>
            <span className={styles.blockLabel}>{labels.contractLabel}</span>
            <pre className={styles.codeBlock}>
              <code>{active.pydanticContract}</code>
            </pre>
          </div>

          <div>
            <span className={styles.blockLabel}>{labels.citationLabel}</span>
            <div className={styles.citationBox}>
              <span className={styles.citationMeta}>{copy.citationLabel}</span>
              <code>{copy.citationPath}</code>
            </div>
          </div>

          <div>
            <span className={styles.blockLabel}>{labels.hitlLabel}</span>
            <div className={styles.hitlBox}>{copy.hitlGate}</div>
          </div>
        </article>
      </div>
    </div>
  );
}
