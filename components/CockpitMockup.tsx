"use client";

import { useState } from "react";

import styles from "./CockpitMockup.module.css";

type Reliability = "certified" | "declarative" | "estimated" | "public_web";

type CitationLine = {
  figure: string;
  source: string;
  reliability: Reliability;
};

type QueueItem = {
  id: string;
  deal: string;
  module: string;
  type: { en: string; fr: string };
  timestamp: string;
  status: "pending" | "reviewing";
  previewTitle: { en: string; fr: string };
  previewLead: { en: string; fr: string };
  citations: { en: CitationLine[]; fr: CitationLine[] };
  routed: {
    approve: { en: string; fr: string };
    edit: { en: string; fr: string };
    reject: { en: string; fr: string };
  };
};

type CockpitMockupProps = {
  lang: "en" | "fr";
};

const reliabilityLabel: Record<"en" | "fr", Record<Reliability, string>> = {
  en: {
    certified: "Certified",
    declarative: "Declarative",
    estimated: "Estimated",
    public_web: "Public web",
  },
  fr: {
    certified: "Certifié",
    declarative: "Déclaratif",
    estimated: "Estimé",
    public_web: "Web public",
  },
};

const QUEUE_ITEMS: QueueItem[] = [
  {
    id: "1",
    deal: "Hephaestus",
    module: "Datapack",
    type: { en: "EBITDA restatement", fr: "Retraitement EBITDA" },
    timestamp: "2m",
    status: "reviewing",
    previewTitle: {
      en: "Project Hephaestus · Financial datapack · Restatement #3",
      fr: "Projet Héphaïstos · Datapack financier · Retraitement #3",
    },
    previewLead: {
      en: "Restated 2023 EBITDA: EUR 1.24M vs EUR 1.18M in audited accounts. Bridge driven by management fee add-back (+EUR 42K) and CVAE phase-out (+EUR 19K).",
      fr: "EBITDA retraité 2023 : 1,24 M€ contre 1,18 M€ en comptes audités. Écart expliqué par la réintégration des frais de management (+42 K€) et l'extinction de la CVAE (+19 K€).",
    },
    citations: {
      en: [
        {
          figure: "2023 EBITDA (audited accounts): EUR 1,182K",
          source: "liasse_fiscale_2023.pdf · p.4 · form 2052 · line FR",
          reliability: "certified",
        },
        {
          figure: "Management fee add-back: +EUR 42K",
          source: "FEC_2023.xlsx · cell G487 · account 6226",
          reliability: "certified",
        },
        {
          figure: "CVAE 2024 phase-out impact: +EUR 19K",
          source: "workshop_2026-04-10.pdf · section 3.2 (management)",
          reliability: "declarative",
        },
      ],
      fr: [
        {
          figure: "EBITDA 2023 (comptes audités) : 1 182 K€",
          source: "liasse_fiscale_2023.pdf · p.4 · formulaire 2052 · ligne FR",
          reliability: "certified",
        },
        {
          figure: "Réintégration frais de management : +42 K€",
          source: "FEC_2023.xlsx · cellule G487 · compte 6226",
          reliability: "certified",
        },
        {
          figure: "Extinction CVAE 2024 : +19 K€",
          source: "workshop_2026-04-10.pdf · section 3.2 (direction)",
          reliability: "declarative",
        },
      ],
    },
    routed: {
      approve: {
        en: "Approved -> written to MEMORY_datapack.md and unlocked for BP module",
        fr: "Approuvé -> écrit dans MEMORY_datapack.md et débloqué pour le module BP",
      },
      edit: {
        en: "Queued for banker override -> diff logged in audit trail",
        fr: "Ouvert en édition banquier -> écart journalisé dans l'audit trail",
      },
      reject: {
        en: "Rejected -> restatement removed and rule added to Devil's Advocate",
        fr: "Rejeté -> retraitement retiré et règle ajoutée au Devil's Advocate",
      },
    },
  },
  {
    id: "2",
    deal: "Apollo",
    module: "Valo",
    type: { en: "Transaction range", fr: "Fourchette transac." },
    timestamp: "14m",
    status: "pending",
    previewTitle: {
      en: "Project Apollo · Valuation engine · Cross-check alert",
      fr: "Projet Apollon · Moteur de valorisation · Alerte de contrôle",
    },
    previewLead: {
      en: "Transaction comps anchor at 7.2x EV/EBITDA (range 5.5x to 9.0x). Adjusted trading comps sit at 6.0x after 25% DLOM. Banker weighting required before deck export.",
      fr: "Les comparables transactionnels ancrent à 7,2x EV/EBITDA (5,5x à 9,0x). Les comparables boursiers ajustés ressortent à 6,0x après 25 % de DLOM. Arbitrage banquier requis avant export.",
    },
    citations: {
      en: [
        {
          figure: "11 French B2B SaaS / services comps: median 7.2x",
          source: "MAKB_CFNews_2026Q2.sql · query_id #8412 · N=11",
          reliability: "certified",
        },
        {
          figure: "Trading peers (6 listed): 8.0x raw -> 6.0x after 25% DLOM",
          source: "yfinance_snapshot_2026-06-14.xlsx · tab Trading_Comps · F18",
          reliability: "estimated",
        },
        {
          figure: "Reverse LBO ceiling (22% target IRR, 3.5x leverage): 6.4x",
          source: "apollo_lbo_v2.xlsx · tab Sensitivity · D14",
          reliability: "estimated",
        },
      ],
      fr: [
        {
          figure: "11 transactions B2B France : médiane 7,2x",
          source: "MAKB_CFNews_2026Q2.sql · query_id #8412 · N=11",
          reliability: "certified",
        },
        {
          figure: "Pairs cotés (6 sociétés) : 8,0x brut -> 6,0x après DLOM 25 %",
          source: "yfinance_snapshot_2026-06-14.xlsx · onglet Trading_Comps · F18",
          reliability: "estimated",
        },
        {
          figure: "Plafond LBO inversé (TRI cible 22 %, levier 3,5x) : 6,4x",
          source: "apollo_lbo_v2.xlsx · onglet Sensitivity · D14",
          reliability: "estimated",
        },
      ],
    },
    routed: {
      approve: {
        en: "Approved -> valuation range locked into synthesis workbook",
        fr: "Approuvé -> fourchette verrouillée dans le classeur de synthèse",
      },
      edit: {
        en: "Weights reopened -> recalculating football field formulas",
        fr: "Pondérations réouvertes -> recalcul des formules du football field",
      },
      reject: {
        en: "Rejected -> peer sample sent back to SQL + reranker stage",
        fr: "Rejeté -> échantillon renvoyé vers le filtrage SQL + reranker",
      },
    },
  },
  {
    id: "3",
    deal: "Athena",
    module: "Buyer match",
    type: { en: "24-buyer shortlist", fr: "Short-list 24 acquéreurs" },
    timestamp: "32m",
    status: "pending",
    previewTitle: {
      en: "Project Athena · Buyer matching · Tier-1 strategic shortlist",
      fr: "Projet Athéna · Matching acquéreurs · Short-list stratégique Tier 1",
    },
    previewLead: {
      en: "24 qualified acquirers ranked from 7M French legal entities (INSEE, INPI RNE, BODACC). 9 serial consolidators flagged via multi-hop director graph in Neo4j.",
      fr: "24 acquéreurs qualifiés classés depuis 7M d'entités françaises (INSEE, INPI RNE, BODACC). 9 consolidateurs sériels détectés via graphe dirigeants Neo4j.",
    },
    citations: {
      en: [
        {
          figure: "Foselev Group: 7 verified acquisitions (2023-2025)",
          source: "BODACC_annonces.parquet · SIREN 389412770 · Neo4j hop=2",
          reliability: "certified",
        },
        {
          figure: "Net financial headroom > EUR 25M (2024 consolidated accounts)",
          source: "INPI_RNE_2024.json · SIREN 389412770 · equity_ratio=0.41",
          reliability: "certified",
        },
        {
          figure: "Southwest France coverage gap confirmed via branch map",
          source: "public_branches_crawl.json · 112 sites · Occitanie weight 4%",
          reliability: "public_web",
        },
      ],
      fr: [
        {
          figure: "Groupe Foselev : 7 acquisitions vérifiées (2023-2025)",
          source: "BODACC_annonces.parquet · SIREN 389412770 · Neo4j hop=2",
          reliability: "certified",
        },
        {
          figure: "Capacité financière > 25 M€ (comptes consolidés 2024)",
          source: "INPI_RNE_2024.json · SIREN 389412770 · equity_ratio=0.41",
          reliability: "certified",
        },
        {
          figure: "Déficit d'implantation Sud-Ouest confirmé par carte d'agences",
          source: "public_branches_crawl.json · 112 sites · poids Occitanie 4 %",
          reliability: "public_web",
        },
      ],
    },
    routed: {
      approve: {
        en: "Approved -> buyer workbook exported (manual outreach only, No Send Ever)",
        fr: "Approuvé -> classeur acquéreurs exporté (approche manuelle uniquement, No Send Ever)",
      },
      edit: {
        en: "Ranking edited -> reranker weights updated for future mandates",
        fr: "Classement modifié -> poids du reranker mis à jour pour les futurs dossiers",
      },
      reject: {
        en: "Rejected -> exclusions logged to buyer negative-examples memory",
        fr: "Rejeté -> exclusions enregistrées dans la mémoire négative acquéreurs",
      },
    },
  },
  {
    id: "4",
    deal: "Demeter",
    module: "IM Writer",
    type: { en: "Draft Hidden Value", fr: "Brouillon Hidden Value" },
    timestamp: "1h",
    status: "pending",
    previewTitle: {
      en: "Project Demeter · IM Writer · Section 3 Hidden Value",
      fr: "Projet Déméter · Rédaction IM · Section 3 Valeur Cachée",
    },
    previewLead: {
      en: "Sell-side competitive mode active: valuation figures automatically stripped. Devil's Advocate flagged 1 unverified customer-churn figure before release.",
      fr: "Mode sell-side compétitif actif : toute mention de valorisation automatiquement retirée. Le Devil's Advocate a bloqué 1 taux de churn client non vérifié avant sortie.",
    },
    citations: {
      en: [
        {
          figure: "Recurring maintenance share: 64% of FY25 revenue",
          source: "demeter_datapack_v4.xlsx · tab Revenue_Mix · cell E24",
          reliability: "certified",
        },
        {
          figure: "Top-10 client retention: 94% over 36 months",
          source: "workshop_02_transcript.md · timestamp 41:18 (CFO)",
          reliability: "declarative",
        },
        {
          figure: "Blocked claim: 'Zero churn since 2021' -> replaced with 'not available'",
          source: "devils_advocate_check.json · severity=critical · gate=BLOCK",
          reliability: "estimated",
        },
      ],
      fr: [
        {
          figure: "Part de maintenance récurrente : 64 % du CA FY25",
          source: "demeter_datapack_v4.xlsx · onglet Revenue_Mix · cellule E24",
          reliability: "certified",
        },
        {
          figure: "Rétention top 10 clients : 94 % sur 36 mois",
          source: "workshop_02_transcript.md · horodatage 41:18 (DAF)",
          reliability: "declarative",
        },
        {
          figure: "Affirmation bloquée : 'Zéro churn depuis 2021' -> remplacé par 'non disponible'",
          source: "devils_advocate_check.json · severite=critique · gate=BLOCK",
          reliability: "estimated",
        },
      ],
    },
    routed: {
      approve: {
        en: "Approved -> section promoted to IM master draft (PDF preview only)",
        fr: "Approuvé -> section promue vers le brouillon principal de l'IM (aperçu PDF seul)",
      },
      edit: {
        en: "Edited -> tone and wording saved to SKILL_im_writer.md",
        fr: "Modifié -> style et formulations enregistrés dans SKILL_im_writer.md",
      },
      reject: {
        en: "Rejected -> revision counter 2/3, escalates to banker at 3/3",
        fr: "Rejeté -> compteur de révisions 2/3, escalade banquier à 3/3",
      },
    },
  },
];

export function CockpitMockup({ lang }: CockpitMockupProps) {
  const [selectedId, setSelectedId] = useState<string>("1");
  const [actionByItem, setActionByItem] = useState<
    Record<string, "approve" | "edit" | "reject">
  >({ "1": "approve" });

  const activeItem =
    QUEUE_ITEMS.find((item) => item.id === selectedId) ?? QUEUE_ITEMS[0];
  const currentAction = actionByItem[activeItem.id] ?? "approve";

  const t =
    lang === "fr"
      ? {
          tab: "Analyste · File HITL",
          urlbar: "cockpit.local / deals / analyst",
          headerCount: "4 éléments en attente (cliquez une ligne)",
          headerRule: "Rien ne part sans votre validation",
          columns: { deal: "Dossier", module: "Module", type: "Sortie", ago: "Âge" },
          reviewTag: "En revue",
          approve: "Approuver",
          edit: "Modifier",
          reject: "Rejeter",
        }
      : {
          tab: "Analyst · HITL Queue",
          urlbar: "cockpit.local / deals / analyst",
          headerCount: "4 items awaiting review (select a row)",
          headerRule: "Nothing ships without your sign-off",
          columns: { deal: "Deal", module: "Module", type: "Output", ago: "Age" },
          reviewTag: "In review",
          approve: "Approve",
          edit: "Edit",
          reject: "Reject",
        };

  const setItemAction = (action: "approve" | "edit" | "reject") => {
    setActionByItem((prev) => ({ ...prev, [activeItem.id]: action }));
  };

  return (
    <div className={styles.shell}>
      <div className={styles.chrome}>
        <div className={styles.dots}>
          <i />
          <i />
          <i />
        </div>
        <span className={styles.urlbar}>{t.urlbar}</span>
        <span className={styles.tabLabel}>{t.tab}</span>
      </div>

      <div className={styles.body}>
        <div className={styles.leftPane}>
          <div className={styles.header}>
            <strong>{t.headerCount}</strong>
            <span>{t.headerRule}</span>
          </div>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>{t.columns.deal}</th>
                <th>{t.columns.module}</th>
                <th>{t.columns.type}</th>
                <th>{t.columns.ago}</th>
              </tr>
            </thead>
            <tbody>
              {QUEUE_ITEMS.map((q) => {
                const isSelected = q.id === activeItem.id;
                return (
                  <tr
                    key={q.id}
                    className={isSelected ? styles.rowSelected : undefined}
                    onClick={() => setSelectedId(q.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(q.id);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isSelected}
                  >
                    <td className={styles.cellDeal}>{q.deal}</td>
                    <td>{q.module}</td>
                    <td className={styles.cellType}>{q.type[lang]}</td>
                    <td className={styles.cellAge}>
                      <span
                        className={`${styles.statusDot} ${
                          isSelected ? styles.statusReviewing : styles.statusPending
                        }`}
                      />
                      {q.timestamp}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className={styles.rightPane}>
          <div className={styles.preview}>
            <span className={styles.previewTag}>{t.reviewTag}</span>
            <h4 className={styles.previewTitle}>{activeItem.previewTitle[lang]}</h4>
            <p className={styles.previewLead}>{activeItem.previewLead[lang]}</p>

            <div className={styles.citations}>
              {activeItem.citations[lang].map((c, i) => (
                <div key={i} className={styles.citation}>
                  <div className={styles.citationHead}>
                    <span className={styles.citationFigure}>{c.figure}</span>
                    <span className={`${styles.pill} ${styles[`pill_${c.reliability}`]}`}>
                      {reliabilityLabel[lang][c.reliability]}
                    </span>
                  </div>
                  <code className={styles.citationSource}>{c.source}</code>
                </div>
              ))}
            </div>

            <div className={styles.actions}>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnApprove}`}
                onClick={() => setItemAction("approve")}
                aria-pressed={currentAction === "approve"}
              >
                ✓ {t.approve}
              </button>
              <button
                type="button"
                className={styles.btn}
                onClick={() => setItemAction("edit")}
                aria-pressed={currentAction === "edit"}
              >
                {t.edit}
              </button>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnReject}`}
                onClick={() => setItemAction("reject")}
                aria-pressed={currentAction === "reject"}
              >
                {t.reject}
              </button>
            </div>

            <div className={styles.routed}>{activeItem.routed[currentAction][lang]}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
