"use client";

import Link from "next/link";

import { ArchitectureExplorer } from "@/components/ArchitectureExplorer";
import { CockpitMockup } from "@/components/CockpitMockup";
import DealPipeline from "@/components/DealPipeline";
import { EvalsBenchmark } from "@/components/EvalsBenchmark";
import FootballField from "@/components/FootballField";
import { Navigation } from "@/components/Navigation";
import { PitchShowcase } from "@/components/PitchShowcase";
import { Reveal } from "@/components/Reveal";
import { SectionObserver } from "@/components/SectionObserver";
import { WorkflowCompare } from "@/components/WorkflowCompare";
import { getContent } from "@/lib/content";
import type { CrossCuttingLayer, PipelineStage } from "@/lib/site-content";
import type { Audience } from "@/store/audience-store";
import { useLangStore } from "@/store/lang-store";
import type { Lang } from "@/store/lang-store";

import styles from "../app/page.module.css";

type PageContentProps = {
  audience?: Audience;
};

type SectionCopy = {
  eyebrow: string;
  title: string;
  lead: string;
};

function DeliveryMap({
  stages,
  crossCutting,
  lang,
}: {
  stages: PipelineStage[];
  crossCutting: CrossCuttingLayer[];
  lang: Lang;
}) {
  const statusLabels =
    lang === "fr"
      ? { live: "Live", testing: "En test", spec: "Spec" }
      : { live: "Live", testing: "In test", spec: "Spec" };
  const shortTitles: Record<string, string> =
    lang === "fr"
      ? {
          sourcing: "Sourcing",
          pitch: "Pitch",
          mandate: "Mandat",
          workshop: "Workshop",
          datapack: "Datapack",
          bp: "BP",
          valo: "Valo",
          buyer: "Acquéreurs",
          im: "IM",
          "post-im": "Post-IM",
          "qa-agent": "Q&A",
          anonymization: "Dataroom",
        }
      : {
          sourcing: "Sourcing",
          pitch: "Pitch",
          mandate: "Mandate",
          workshop: "Workshop",
          datapack: "Datapack",
          bp: "BP",
          valo: "Valuation",
          buyer: "Buyers",
          im: "IM",
          "post-im": "Post-IM",
          "qa-agent": "Q&A",
          anonymization: "Dataroom",
        };

  return (
    <div className={styles.deliveryMap}>
      <div className={styles.deliveryHead}>
        <div>
          <span>
            {lang === "fr" ? "Cartographie d'exécution" : "Delivery map"}
          </span>
          <strong>
            {lang === "fr"
              ? "12 étapes séquentielles + 2 couches transversales"
              : "12 sequential stages + 2 cross-cutting layers"}
          </strong>
        </div>
        <div className={styles.deliveryLegend}>
          {(["live", "testing", "spec"] as const).map((status) => (
            <span key={status}>
              <i className={styles[`statusDot_${status}`]} />
              {statusLabels[status]}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.deliveryPhases}>
        <span>{lang === "fr" ? "Pré-mandat" : "Pre-mandate"}</span>
        <span>{lang === "fr" ? "Production dossier" : "Deal production"}</span>
        <span>{lang === "fr" ? "Post-mémorandum" : "Post-IM"}</span>
      </div>

      <ol className={styles.deliveryTrack}>
        {stages.map((stage) => (
          <li
            key={stage.id}
            className={`${styles.deliveryStage} ${styles[`deliveryStage_${stage.status}`]}`}
          >
            <span>{stage.number}</span>
            <strong>{shortTitles[stage.id] ?? stage.title}</strong>
          </li>
        ))}
      </ol>

      <div className={styles.deliveryRails}>
        <span className={styles.deliveryRailsLabel}>
          {lang === "fr" ? "Couches transversales" : "Cross-cutting layers"}
        </span>
        {crossCutting.map((layer) => (
          <div
            key={layer.id}
            className={`${styles.deliveryRail} ${styles[`deliveryRail_${layer.status}`]}`}
          >
            <strong>{layer.title}</strong>
            <span>{statusLabels[layer.status]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExecutionBlueprint({ lang }: { lang: Lang }) {
  const isFR = lang === "fr";
  const t = isFR
    ? {
        eyebrow: "Méthode de décomposition",
        title: "Convertir un savoir M&A tacite en contrats exécutables.",
        lead: "Chaque geste métier d'un mandat small-cap est isolé en module typé, sourcé et bloqué par une porte humaine avant toute diffusion.",
        columns: [
          {
            label: "01",
            title: "Geste métier",
            items: [
              "Screener des cibles PME",
              "Extraire FEC et liasses",
              "Retraiter un EBITDA",
              "Qualifier une liste acquéreurs",
              "Rédiger pitch, IM et Q&A",
            ],
          },
          {
            label: "02",
            title: "Contrat module",
            items: [
              "Schéma Pydantic strict",
              "Sources primaires assignées",
              "Livrable Excel / PDF déterministe",
              "Statut live / test / spec",
              "Cloisonnement deal_id strict",
            ],
          },
          {
            label: "03",
            title: "Garde-fou qualité",
            items: [
              "require_citation=True",
              "Tag de fiabilité obligatoire",
              "Détection de contradictions",
              "Challenge Devil's Advocate",
              "Circuit breaker 3 révisions",
            ],
          },
          {
            label: "04",
            title: "Arbitrage & mémoire",
            items: [
              "Approuver / éditer / rejeter",
              "Routage vers SKILL / MEMORY",
              "Audit trail coût & latence",
              "Invariant No Send Ever",
              "Capitalisation inter-mandats",
            ],
          },
        ],
        outcomes: [
          { label: "Ce que cela prouve", value: "décomposition end-to-end du métier" },
          { label: "Ce que cela évite", value: "démos IA fragiles sans évals" },
          { label: "Ce qui reste humain", value: "jugement, valorisation, négociation" },
        ],
      }
    : {
        eyebrow: "Decomposition method",
        title: "Turning tacit M&A craft into typed, auditable module contracts.",
        lead: "Every step of a small-cap sell-side mandate is decomposed into an isolated module with strict I/O schemas, source coordinates, and a blocking human review gate.",
        columns: [
          {
            label: "01",
            title: "Domain action",
            items: [
              "Screen small-cap targets",
              "Parse FEC & tax filings",
              "Restate EBITDA bridges",
              "Score strategic acquirers",
              "Draft pitch, IM & Q&A",
            ],
          },
          {
            label: "02",
            title: "Module contract",
            items: [
              "Strict Pydantic I/O schema",
              "Authoritative primary sources",
              "Deterministic Excel / PDF output",
              "Explicit live / test / spec status",
              "Strict deal_id silo isolation",
            ],
          },
          {
            label: "03",
            title: "Quality gate",
            items: [
              "require_citation=True",
              "Mandatory reliability tag",
              "Cross-source contradiction check",
              "Adversarial Devil's Advocate",
              "3-revision circuit breaker",
            ],
          },
          {
            label: "04",
            title: "Decision & memory",
            items: [
              "Approve / edit / reject",
              "Route signal to SKILL / MEMORY",
              "Cost & latency observability",
              "No Send Ever invariant",
              "Compounding accuracy",
            ],
          },
        ],
        outcomes: [
          { label: "What it proves", value: "end-to-end workflow decomposition" },
          { label: "What it avoids", value: "fragile AI demos without evals" },
          { label: "What stays human", value: "judgment, valuation, negotiation" },
        ],
      };

  return (
    <div className={styles.blueprintPanel}>
      <div className={styles.blueprintHeader}>
        <p className={styles.eyebrow}>{t.eyebrow}</p>
        <h3>{t.title}</h3>
        <p>{t.lead}</p>
      </div>
      <div className={styles.blueprintFlow}>
        {t.columns.map((column) => (
          <article key={column.title} className={styles.blueprintColumn}>
            <span>{column.label}</span>
            <h4>{column.title}</h4>
            <ul>
              {column.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className={styles.blueprintOutcomes}>
        {t.outcomes.map((item) => (
          <div key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

type CopyBundle = {
  nav: Array<{ id: string; label: string }>;
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primary: string;
    primaryHref: string;
    secondary: string;
    pdfLabel: string;
  };
  kpis: Array<{ value: string; label: string; detail: string }>;
  system: SectionCopy;
  compare: SectionCopy;
  evals: SectionCopy;
  control: SectionCopy & {
    steps: Array<{ title: string; body: string }>;
  };
  execution?: SectionCopy & {
    caveatTitle: string;
    caveatBody: string;
  };
  method?: SectionCopy;
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    email: string;
    linkedin: string;
    github: string;
    pdf: string;
    decisions: string;
    entityStudy: string;
    switchLabel: string;
  };
};

const copy: Record<Audience, Record<Lang, CopyBundle>> = {
  banker: {
    en: {
      nav: [
        { id: "system", label: "Architecture" },
        { id: "compare", label: "Workflows" },
        { id: "evals", label: "Evals" },
        { id: "control", label: "HITL Cockpit" },
        { id: "execution", label: "Valuation" },
        { id: "contact", label: "Docs" },
      ],
      hero: {
        eyebrow: "Epoch Associés · Technical Showcase · Built by Julien Bouix",
        title: "An audited multi-agent operating system for small-cap M&A.",
        lead: "Deterministic financial extraction, a 7M-entity French buyer graph, hybrid RAG over deal datarooms, and a blocking banker review cockpit across all 12 stages of a sell-side mandate.",
        primary: "Explore the architecture",
        primaryHref: "#system",
        secondary: "Operator & Systems view",
        pdfLabel: "4-page Technical Brief (PDF)",
      },
      kpis: [
        { value: "12 + 2", label: "Deal Pipeline", detail: "Sequential stages + 2 control layers" },
        { value: "7M", label: "Buyer Graph", detail: "INSEE SIRENE · INPI RNE · BODACC" },
        { value: "$0.002", label: "ER Cost", detail: "vs $0.50 LLM-only (-99.6%)" },
        { value: "0%", label: "SIREN Errors", detail: "4 structural refusal gates" },
      ],
      system: {
        eyebrow: "01 · System Architecture & Pipeline",
        title: "Twelve infrastructure bricks mapped to real M&A failure modes.",
        lead: "Click any layer or brick to inspect its stack, transaction rationale, and connected stages from pre-mandate sourcing through post-IM Q&A.",
      },
      compare: {
        eyebrow: "02 · Naive Prompt vs Audited Pipeline",
        title: "Why chat prompts fail M&A standards, and how typed pipelines hold up.",
        lead: "Compare three core transaction tasks side by side: deterministic parsing, Pydantic schemas, exact source coordinates, and blocking banker validation.",
      },
      evals: {
        eyebrow: "03 · Evals, Unit Economics & Refusal Gates",
        title: "Measured cost cascades, exact numeric recall, and four deliberate halts.",
        lead: "Reliability in financial workflows is engineered at the schema and retrieval layers: deterministic matching first, local 32B second, frontier APIs only on <2% edge cases.",
      },
      control: {
        eyebrow: "04 · Human-in-the-Loop Control Plane",
        title: "No Send Ever: every agent output stops in the banker review queue.",
        lead: "Agents prepare restatements, buyer shortlists, and IM drafts; the banker arbitrates every item. Click any of the 4 queued mandates below to inspect source citations.",
        steps: [
          { title: "Agent produces", body: "Structured restatement, comps range, buyer shortlist or draft" },
          { title: "Queue gate", body: "Artifact lands in Analyst HITL tab with reliability tags" },
          { title: "Banker decides", body: "Approve, edit or reject; external sending stays 100% manual" },
          { title: "Feedback compounds", body: "Overrides update MEMORY and SKILL rules for the next deal" },
        ],
      },
      execution: {
        eyebrow: "05 · Valuation & Deliverables",
        title: "Three valuation branches, formulaic Excel outputs, and HTML-to-PDF pitch decks.",
        lead: "Transaction comps (400K deals) anchor the range, adjusted trading comps cross-check it, and reverse LBO sets the financial-sponsor ceiling. The banker controls all weights.",
        caveatTitle: "Project Atlas · Synthetic Benchmark Case",
        caveatBody:
          "Project Atlas is a synthetic French small-cap industrial case rendered via HTML -> Playwright PDF (pitch_atlas.pdf). Every figure carries a source coordinate; whenever coverage drops below threshold, export halts deliberately.",
      },
      contact: {
        eyebrow: "06 · Technical Artifacts & Contact",
        title: "Inspect the decisions log, entity resolution study, or full 4-page brief.",
        lead: "Built by Julien Bouix (Jan.-Aug. 2026). Happy to walk through the architecture, code structure, evaluation benchmarks, or trade-offs live.",
        email: "julien@jbouix.com",
        linkedin: "LinkedIn",
        github: "GitHub",
        pdf: "4-page Technical Brief (PDF)",
        decisions: "Architecture Decisions (DEC-001..007)",
        entityStudy: "Entity Resolution Case Study",
        switchLabel: "Operator & Systems view",
      },
    },
    fr: {
      nav: [
        { id: "system", label: "Architecture" },
        { id: "compare", label: "Workflows" },
        { id: "evals", label: "Évals" },
        { id: "control", label: "Cockpit HITL" },
        { id: "execution", label: "Valorisation" },
        { id: "contact", label: "Docs" },
      ],
      hero: {
        eyebrow: "Epoch Associés · Vitrine Technique · Conçu par Julien Bouix",
        title: "Un système multi-agents audité pour l'exécution M&A small-cap.",
        lead: "Extraction financière déterministe, graphe de 7M d'acquéreurs français, RAG hybride sur datarooms et cockpit de contrôle banquier sur les 12 étapes d'un mandat sell-side.",
        primary: "Explorer l'architecture",
        primaryHref: "#system",
        secondary: "Vue Opérateur & Systèmes",
        pdfLabel: "Brief Technique 4 pages (PDF)",
      },
      kpis: [
        { value: "12 + 2", label: "Pipeline M&A", detail: "Étapes séquentielles + 2 couches contrôle" },
        { value: "7M", label: "Graphe Acquéreurs", detail: "INSEE SIRENE · INPI RNE · BODACC" },
        { value: "0,002 $", label: "Coût ER", detail: "vs 0,50 $ tout-LLM (-99,6 %)" },
        { value: "0 %", label: "SIREN faux", detail: "4 portes de refus structurelles" },
      ],
      system: {
        eyebrow: "01 · Architecture & Pipeline Dossier",
        title: "Douze briques techniques adossées à des risques réels de transaction.",
        lead: "Cliquez sur une brique pour inspecter sa stack, sa justification M&A et les étapes reliées du sourcing pré-mandat jusqu'au Q&A post-IM.",
      },
      compare: {
        eyebrow: "02 · Prompt Naïf vs Pipeline Audité",
        title: "Pourquoi un prompt échoue au standard M&A, et comment un système typé tient la charge.",
        lead: "Comparez trois tâches clés d'exécution : extraction déterministe, contrats Pydantic, coordonnées sources exactes et validation banquier bloquante.",
      },
      evals: {
        eyebrow: "03 · Évals, Économie Unitaire & Refus",
        title: "Cascade de coûts mesurée, rappel numérique exact et quatre arrêts volontaires.",
        lead: "La fiabilité financière s'obtient au niveau du schéma et du retrieval : déterministe d'abord, 32B local ensuite, API frontier uniquement sur moins de 2 % de cas ambigus.",
      },
      control: {
        eyebrow: "04 · Cockpit de Contrôle HITL",
        title: "No Send Ever : chaque sortie d'agent s'arrête dans la file de revue banquier.",
        lead: "Les agents préparent retraitements, short-lists acquéreurs et brouillons d'IM ; le banquier arbitre chaque élément. Cliquez sur les 4 dossiers ci-dessous pour inspecter les citations.",
        steps: [
          { title: "L'agent prépare", body: "Retraitement structuré, fourchette de comps, short-list ou brouillon" },
          { title: "Entrée en file HITL", body: "L'artefact arrive dans l'onglet Analyste avec tags de fiabilité" },
          { title: "Le banquier tranche", body: "Approuver, modifier ou rejeter ; l'envoi reste 100 % manuel" },
          { title: "La mémoire capitalise", body: "Chaque arbitrage enrichit MEMORY et SKILL pour le dossier suivant" },
        ],
      },
      execution: {
        eyebrow: "05 · Valorisation & Livrables",
        title: "Trois branches de valorisation, Excel 100 % formules et decks HTML-vers-PDF.",
        lead: "Les comparables transactionnels (400K deals) ancrent la fourchette, les comparables boursiers ajustés la contrôlent et le reverse LBO borne le prix PE. Le banquier garde les pondérations.",
        caveatTitle: "Projet Atlas · Cas Industriel Synthétique",
        caveatBody:
          "Projet Atlas est un cas small-cap synthétique rendu via HTML -> Playwright PDF (pitch_atlas.pdf). Chaque chiffre porte sa coordonnée source ; sous le seuil calibré, l'export s'arrête volontairement.",
      },
      contact: {
        eyebrow: "06 · Documentation Technique & Contact",
        title: "Consulter le journal des décisions, l'étude Entity Resolution ou le brief 4 pages.",
        lead: "Conçu par Julien Bouix (janv.-août 2026). Disponible pour parcourir en détail l'architecture, le code, les évaluations et les arbitrages techniques.",
        email: "julien@jbouix.com",
        linkedin: "LinkedIn",
        github: "GitHub",
        pdf: "Brief Technique 4 pages (PDF)",
        decisions: "Journal des décisions (DEC-001..007)",
        entityStudy: "Étude de cas Entity Resolution",
        switchLabel: "Vue Opérateur & Systèmes",
      },
    },
  },
  operator: {
    en: {
      nav: [
        { id: "system", label: "Architecture" },
        { id: "compare", label: "Workflows" },
        { id: "evals", label: "Evals" },
        { id: "control", label: "Control Plane" },
        { id: "method", label: "Method" },
        { id: "contact", label: "Docs" },
      ],
      hero: {
        eyebrow: "Epoch Associés · Operator & Systems View · Built by Julien Bouix",
        title: "Twelve agentic modules, typed contracts, and zero unreviewed sends.",
        lead: "How Epoch Associés decomposes complex knowledge work into deterministic extractors, hybrid RAG, local-first cost cascades, and a human-in-the-loop control plane.",
        primary: "Explore the architecture",
        primaryHref: "#system",
        secondary: "M&A Execution view",
        pdfLabel: "4-page Technical Brief (PDF)",
      },
      kpis: [
        { value: "12 + 2", label: "Modular OS", detail: "Pydantic I/O contracts + Langfuse traces" },
        { value: "99.6%", label: "Cost Cut", detail: "$0.002 vs $0.50 via 3-tier cascade" },
        { value: "200ms", label: "Hybrid RAG", detail: "bge-m3 + BM25 + RRF + reranker" },
        { value: "4", label: "Refusal Gates", detail: "No Send Ever · citation lock · 3x breaker" },
      ],
      system: {
        eyebrow: "01 · System Architecture & Orchestration",
        title: "Plain Python pipelines for linear work, LangGraph only where multi-week state matters.",
        lead: "Click any component in the 3-layer blueprint below to inspect its technical stack, failure mode, and connected stages across the 12-module pipeline.",
      },
      compare: {
        eyebrow: "02 · Prompt vs Production System",
        title: "Why enterprise AI demos stall, and how typed contracts make them operable.",
        lead: "Inspect three real Epoch workflows comparing naive frontier prompting against Pydantic contracts, exact source coordinates, HITL gates, and measured time compression.",
      },
      evals: {
        eyebrow: "03 · Evals, Unit Economics & Refusal Gates",
        title: "Cost cascades, retrieval precision, and structural refusal gates.",
        lead: "High-volume agentic systems survive on architecture, not prompt tuning: deterministic tiers first (70%), local 32B second (28%), frontier APIs only on <2% edge cases.",
      },
      control: {
        eyebrow: "04 · HITL Control Plane",
        title: "The human review queue is the operating system, not an afterthought.",
        lead: "Capturing domain-expert overrides turns every correction into reusable system memory. Click across all 4 live queue items below to test the review surface.",
        steps: [
          { title: "Deterministic first", body: "Extract tables and IDs with code before invoking any LLM" },
          { title: "Review queue", body: "Route every draft with source lineage and reliability tags" },
          { title: "Human sign-off", body: "Approve, edit or block; zero autonomous external action" },
          { title: "Compounding evals", body: "Log overrides to harden rules, prompts and regression suites" },
        ],
      },
      method: {
        eyebrow: "05 · Operating Method",
        title: "A repeatable blueprint for deploying agents on expert workflows.",
        lead: "The same four-step pattern built for Epoch Associés applies to any high-stakes knowledge-work process where accuracy and auditability are non-negotiable.",
      },
      contact: {
        eyebrow: "06 · Technical Artifacts & Contact",
        title: "Inspect the decisions log, entity resolution study, or full 4-page brief.",
        lead: "Built by Julien Bouix (Jan.-Aug. 2026). Happy to walk through the architecture, orchestration trade-offs, evaluation harnesses, and HITL design.",
        email: "julien@jbouix.com",
        linkedin: "LinkedIn",
        github: "GitHub",
        pdf: "4-page Technical Brief (PDF)",
        decisions: "Architecture Decisions (DEC-001..007)",
        entityStudy: "Entity Resolution Case Study",
        switchLabel: "M&A Execution view",
      },
    },
    fr: {
      nav: [
        { id: "system", label: "Architecture" },
        { id: "compare", label: "Workflows" },
        { id: "evals", label: "Évals" },
        { id: "control", label: "Contrôle HITL" },
        { id: "method", label: "Méthode" },
        { id: "contact", label: "Docs" },
      ],
      hero: {
        eyebrow: "Epoch Associés · Vue Opérateur & Systèmes · Conçu par Julien Bouix",
        title: "Douze modules agentiques, contrats typés et zéro envoi non validé.",
        lead: "Comment Epoch Associés décompose un métier expert en extracteurs déterministes, RAG hybride, cascades de coûts local-first et surface de contrôle humaine.",
        primary: "Explorer l'architecture",
        primaryHref: "#system",
        secondary: "Vue Exécution M&A",
        pdfLabel: "Brief Technique 4 pages (PDF)",
      },
      kpis: [
        { value: "12 + 2", label: "OS Modulaire", detail: "Contrats Pydantic + traces Langfuse" },
        { value: "-99,6 %", label: "Coût Unitaire", detail: "0,002 $ vs 0,50 $ via cascade 3 niveaux" },
        { value: "200ms", label: "RAG Hybride", detail: "bge-m3 + BM25 + RRF + reranker" },
        { value: "4", label: "Portes de Refus", detail: "No Send Ever · citation · breaker 3x" },
      ],
      system: {
        eyebrow: "01 · Architecture & Orchestration",
        title: "Pipelines Python explicites pour les flux linéaires, LangGraph uniquement pour l'état multi-semaines.",
        lead: "Cliquez sur un composant du schéma 3 couches ci-dessous pour inspecter sa stack, son mode de défaillance et ses modules reliés.",
      },
      compare: {
        eyebrow: "02 · Prompt vs Système en Production",
        title: "Pourquoi les démos IA plafonnent, et comment les contrats typés débloquent l'usage.",
        lead: "Inspectez trois workflows réels d'Epoch comparant prompt naïf et pipeline audité : contrat Pydantic, citation exacte, porte HITL et gain de temps mesuré.",
      },
      evals: {
        eyebrow: "03 · Évals, Économie Unitaire & Refus",
        title: "Cascades de coûts, précision du retrieval et blocages structurels.",
        lead: "Un système agentique à fort volume tient par son architecture : déterministe d'abord (70 %), 32B local ensuite (28 %), API frontier sur moins de 2 % de cas ambigus.",
      },
      control: {
        eyebrow: "04 · Surface de Contrôle HITL",
        title: "La file de validation humaine est le coeur du produit, pas une annexe.",
        lead: "Capter les corrections métier transforme chaque arbitrage en mémoire réutilisable. Cliquez sur les 4 dossiers ci-dessous pour tester l'interface de revue.",
        steps: [
          { title: "Déterministe d'abord", body: "Extraire chiffres et identifiants par code avant tout LLM" },
          { title: "File de revue", body: "Soumettre chaque sortie avec provenance et niveau de fiabilité" },
          { title: "Arbitrage humain", body: "Approuver, éditer ou bloquer ; zéro envoi autonome" },
          { title: "Évals capitalisées", body: "Enregistrer les écarts pour durcir règles et tests de régression" },
        ],
      },
      method: {
        eyebrow: "05 · Méthode Opérationnelle",
        title: "Une méthode réplicable pour déployer des agents sur des workflows experts.",
        lead: "Le schéma en quatre temps conçu pour Epoch Associés s'applique à tout processus à fort enjeu où l'exactitude et la traçabilité priment.",
      },
      contact: {
        eyebrow: "06 · Documentation Technique & Contact",
        title: "Consulter le journal des décisions, l'étude Entity Resolution ou le brief 4 pages.",
        lead: "Conçu par Julien Bouix (janv.-août 2026). Disponible pour parcourir en détail l'architecture, les arbitrages d'orchestration, les évals et le cockpit HITL.",
        email: "julien@jbouix.com",
        linkedin: "LinkedIn",
        github: "GitHub",
        pdf: "Brief Technique 4 pages (PDF)",
        decisions: "Journal des décisions (DEC-001..007)",
        entityStudy: "Étude de cas Entity Resolution",
        switchLabel: "Vue Exécution M&A",
      },
    },
  },
};

export function PageContent({ audience = "banker" }: PageContentProps) {
  const lang = useLangStore((s) => s.lang);
  const c = getContent(lang);
  const t = copy[audience][lang];
  const isOperator = audience === "operator";

  return (
    <div className={styles.page}>
      <Navigation sections={t.nav} />
      <SectionObserver ids={t.nav.map((s) => s.id)} />

      <main>
        <section className={`${styles.section} ${styles.hero}`} id="top">
          <div className={styles.container}>
            <Reveal>
              <div className={styles.heroWrap}>
                <p className={styles.eyebrow}>{t.hero.eyebrow}</p>
                <h1 className={styles.heroTitle}>{t.hero.title}</h1>
                <p className={styles.heroLead}>{t.hero.lead}</p>
                <div className={styles.heroActions}>
                  <a href={t.hero.primaryHref}>{t.hero.primary}</a>
                  <a href="/portfolio/portfolio-technique-epoch.pdf" download>
                    {t.hero.pdfLabel}
                  </a>
                  <Link href={isOperator ? "/" : "/operator"}>
                    {t.hero.secondary}
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className={styles.kpiRibbon}>
                {t.kpis.map((kpi) => (
                  <article key={kpi.label} className={styles.kpiCell}>
                    <span className={styles.kpiLabel}>{kpi.label}</span>
                    <strong className={styles.kpiValue}>{kpi.value}</strong>
                    <p className={styles.kpiDetail}>{kpi.detail}</p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className={`${styles.section} ${styles.band}`} id="system">
          <div className={styles.container}>
            <Reveal>
              <div className={styles.sectionHeader}>
                <p className={styles.eyebrow}>{t.system.eyebrow}</p>
                <h2 className={styles.sectionTitle}>{t.system.title}</h2>
                <p className={styles.sectionLead}>{t.system.lead}</p>
              </div>
            </Reveal>
            <div className={styles.systemStack}>
              <Reveal delay={70}>
                <ArchitectureExplorer
                  nodes={c.infraNodes}
                  guardrails={c.guardrails}
                  modules={c.pipelineStages}
                  lang={lang}
                />
              </Reveal>
              <Reveal delay={110}>
                <DeliveryMap
                  stages={c.pipelineStages}
                  crossCutting={c.crossCuttingLayers}
                  lang={lang}
                />
              </Reveal>
              <Reveal delay={140}>
                <DealPipeline stages={c.pipelineStages} />
              </Reveal>
            </div>
          </div>
        </section>

        <section className={styles.section} id="compare">
          <div className={styles.container}>
            <Reveal>
              <div className={styles.sectionHeader}>
                <p className={styles.eyebrow}>{t.compare.eyebrow}</p>
                <h2 className={styles.sectionTitle}>{t.compare.title}</h2>
                <p className={styles.sectionLead}>{t.compare.lead}</p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <WorkflowCompare lang={lang} />
            </Reveal>
          </div>
        </section>

        <section className={`${styles.section} ${styles.band}`} id="evals">
          <div className={styles.container}>
            <Reveal>
              <div className={styles.sectionHeader}>
                <p className={styles.eyebrow}>{t.evals.eyebrow}</p>
                <h2 className={styles.sectionTitle}>{t.evals.title}</h2>
                <p className={styles.sectionLead}>{t.evals.lead}</p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <EvalsBenchmark lang={lang} />
            </Reveal>
          </div>
        </section>

        <section className={styles.section} id="control">
          <div className={styles.container}>
            <Reveal>
              <div className={styles.sectionHeader}>
                <p className={styles.eyebrow}>{t.control.eyebrow}</p>
                <h2 className={styles.sectionTitle}>{t.control.title}</h2>
                <p className={styles.sectionLead}>{t.control.lead}</p>
              </div>
            </Reveal>
            <Reveal delay={70}>
              <div className={styles.processGrid}>
                {t.control.steps.map((step) => (
                  <article key={step.title}>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </article>
                ))}
              </div>
            </Reveal>
            <Reveal delay={120}>
              <CockpitMockup lang={lang} />
            </Reveal>
          </div>
        </section>

        {!isOperator && t.execution && (
          <section className={`${styles.section} ${styles.band}`} id="execution">
            <div className={styles.container}>
              <Reveal>
                <div className={styles.sectionHeader}>
                  <p className={styles.eyebrow}>{t.execution.eyebrow}</p>
                  <h2 className={styles.sectionTitle}>{t.execution.title}</h2>
                  <p className={styles.sectionLead}>{t.execution.lead}</p>
                </div>
              </Reveal>
              <div className={styles.executionStack}>
                <Reveal delay={70}>
                  <FootballField />
                </Reveal>
                <Reveal delay={110}>
                  <div className={styles.proofGrid}>
                    <PitchShowcase />
                    <aside className={styles.caveatBox}>
                      <h3>{t.execution.caveatTitle}</h3>
                      <p>{t.execution.caveatBody}</p>
                    </aside>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        )}

        {isOperator && t.method && (
          <section className={`${styles.section} ${styles.band}`} id="method">
            <div className={styles.container}>
              <Reveal>
                <div className={styles.sectionHeader}>
                  <p className={styles.eyebrow}>{t.method.eyebrow}</p>
                  <h2 className={styles.sectionTitle}>{t.method.title}</h2>
                  <p className={styles.sectionLead}>{t.method.lead}</p>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <ExecutionBlueprint lang={lang} />
              </Reveal>
            </div>
          </section>
        )}

        <section className={styles.section} id="contact">
          <div className={styles.container}>
            <Reveal>
              <div className={styles.contactDark}>
                <div className={styles.contactDarkCopy}>
                  <p className={styles.contactDarkEyebrow}>{t.contact.eyebrow}</p>
                  <h2>{t.contact.title}</h2>
                  <p>{t.contact.lead}</p>
                </div>
                <div className={styles.contactDarkLinks}>
                  <a href="mailto:julien@jbouix.com" className={styles.contactPrimary}>
                    {t.contact.email}
                  </a>
                  <a href="/portfolio/portfolio-technique-epoch.pdf" download>
                    {t.contact.pdf}
                  </a>
                  <Link href="/decisions">{t.contact.decisions}</Link>
                  <Link href="/case-studies/entity-resolution">
                    {t.contact.entityStudy}
                  </Link>
                  <a
                    href="https://www.linkedin.com/in/julien-bouix/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.contact.linkedin}
                  </a>
                  <a
                    href="https://github.com/JulienBouix1"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.contact.github}
                  </a>
                  <Link href={isOperator ? "/" : "/operator"}>
                    {t.contact.switchLabel}
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className={styles.siteFooter}>
        <div className={styles.footerInner}>
          <span>Epoch Associés · Built by Julien Bouix · 2026</span>
          <div className={styles.footerLinks}>
            <a href="mailto:julien@jbouix.com">julien@jbouix.com</a>
            <a
              href="https://www.linkedin.com/in/julien-bouix/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/JulienBouix1"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <Link href="/decisions">
              {lang === "fr" ? "Décisions" : "Decisions"}
            </Link>
            <Link href="/case-studies/entity-resolution">
              Entity Resolution
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
