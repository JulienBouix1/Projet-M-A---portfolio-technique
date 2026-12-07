"use client";

import Link from "next/link";

import { ArchitectureExplorer } from "@/components/ArchitectureExplorer";
import { CockpitMockup } from "@/components/CockpitMockup";
import DealPipeline from "@/components/DealPipeline";
import { EvalsBenchmark } from "@/components/EvalsBenchmark";
import FootballField from "@/components/FootballField";
import { Navigation } from "@/components/Navigation";
import { PitchShowcase } from "@/components/PitchShowcase";
import { POCStatus } from "@/components/POCStatus";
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

type CareerItem = {
  date: string;
  role: string;
  org: string;
  detail: string;
  current?: boolean;
};

function CareerStrip({ lang }: { lang: Lang }) {
  const isFR = lang === "fr";
  const items: CareerItem[] = isFR
    ? [
        {
          date: "Août 2026 - Présent",
          role: "Consultant Indépendant IA & Stratégie",
          org: "Mission confidentielle · Europe",
          detail:
            "Cadrage d'un système agentique M&A / CorpDev multi-modules pour un groupe européen de conseil et d'ingénierie.",
          current: true,
        },
        {
          date: "Janv. 2026 - Août 2026",
          role: "Fondateur · Programme R&D",
          org: "Epoch Associés (conclu août 2026)",
          detail:
            "Architecture de 12 étapes + 2 couches de contrôle pour l'exécution M&A, base 7M acquéreurs, RAG hybride et cockpit HITL.",
        },
        {
          date: "Mars 2022 - Janv. 2026",
          role: "M&A Associate · Global Tech Group",
          org: "Lincoln International",
          detail:
            "10+ mandats tech en 4 ans (>1 Md€ EV), 5 deals closés (Medadom 200M€, Sciforma 250M€, TopSolid 150M€, Tinyclues ~50M€, Pictime ~50M€).",
        },
        {
          date: "Juin 2021 - Mars 2022",
          role: "Analyste Growth Equity / PE",
          org: "Sagard",
          detail:
            "Analyse d'investissement et suivi d'exécution sur Laboratoire Destaing, Dilitrust et I-Tracing.",
        },
        {
          date: "Mars 2020 - Sept. 2020",
          role: "Analyste M&A Stagiaire · Santé",
          org: "BNP Paribas",
          detail:
            "Support d'exécution sur le mandat Inovie (1,5 Md€ EV).",
        },
      ]
    : [
        {
          date: "Aug. 2026 - Present",
          role: "Independent AI & Strategy Consultant",
          org: "Confidential Mandate · Europe",
          detail:
            "Scoping a confidential agentic M&A / CorpDev workflow system for a European engineering & consulting group.",
          current: true,
        },
        {
          date: "Jan. 2026 - Aug. 2026",
          role: "Founder · M&A AI R&D",
          org: "Epoch Associes (concluded Aug. 2026)",
          detail:
            "12-stage + 2-layer agentic M&A execution architecture, 7M-entity buyer DB, hybrid RAG and HITL control cockpit.",
        },
        {
          date: "Mar. 2022 - Jan. 2026",
          role: "M&A Associate · Global Technology Group",
          org: "Lincoln International",
          detail:
            "10+ tech mandates over 4 years (EUR 1bn+ EV), 5 closed deals (Medadom 200M, Sciforma 250M, TopSolid 150M, Tinyclues c.50M, Pictime c.50M).",
        },
        {
          date: "Jun. 2021 - Mar. 2022",
          role: "Growth Equity / PE Analyst",
          org: "Sagard",
          detail:
            "Investment evaluation and execution across Laboratoire Destaing, Dilitrust and I-Tracing.",
        },
        {
          date: "Mar. 2020 - Sep. 2020",
          role: "M&A Analyst Intern · Healthcare",
          org: "BNP Paribas",
          detail:
            "Execution support on the Inovie transaction (EUR 1.5bn EV).",
        },
      ];

  return (
    <div className={styles.careerBand}>
      <div className={styles.careerHeader}>
        <span>
          {isFR
            ? "Parcours · Exécution M&A, Private Equity & Systèmes Agentiques"
            : "Track Record · M&A Execution, Private Equity & Agentic AI"}
        </span>
        <div className={styles.careerLinks}>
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
        </div>
      </div>

      <div className={styles.careerGrid}>
        {items.map((item) => (
          <article
            key={item.date}
            className={`${styles.careerItem} ${item.current ? styles.careerItemCurrent : ""}`}
          >
            <span className={styles.careerDate}>{item.date}</span>
            <strong className={styles.careerRole}>{item.role}</strong>
            <span className={styles.careerOrg}>{item.org}</span>
            <p className={styles.careerDetail}>{item.detail}</p>
          </article>
        ))}
      </div>

      <div className={styles.educationBar}>
        <div>
          <strong>{isFR ? "Formation" : "Education"}</strong>
          {isFR
            ? "EDHEC Business School (2017-2021, MiM + MSc Corporate Finance) · Univ. Paris Nanterre (2015-2017, Double Licence Maths Appliquées & Économie)"
            : "EDHEC Business School (2017-2021, MiM + MSc Corporate Finance) · Univ. Paris Nanterre (2015-2017, Dual Degree Applied Math & Economics)"}
        </div>
      </div>
    </div>
  );
}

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
        eyebrow: "Méthode de déploiement IA",
        title: "Transformer un processus expert en système opérable.",
        lead: "La valeur opérationnelle vient de la décomposition : convertir un savoir tacite en contrats d'interface, garde-fous qualité et boucles de validation mesurables.",
        columns: [
          {
            label: "01",
            title: "Geste métier",
            items: [
              "Screener des cibles M&A",
              "Extraire FEC et liasses",
              "Retraiter un EBITDA",
              "Qualifier une liste acquéreurs",
              "Préparer un mémo IC",
            ],
          },
          {
            label: "02",
            title: "Contrat module",
            items: [
              "Schéma Pydantic typé",
              "Sources primaires assignées",
              "Livrable déterministe",
              "Statut live / test / spec",
              "Responsable humain identifié",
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
              "File HITL bloquante",
            ],
          },
          {
            label: "04",
            title: "Décision & mémoire",
            items: [
              "Approuver / éditer / rejeter",
              "Routage vers SKILL / MEMORY",
              "Audit trail coût & latence",
              "No Send Ever garanti",
              "Amélioration continue",
            ],
          },
        ],
        outcomes: [
          { label: "Ce que cela prouve", value: "décomposition end-to-end du métier" },
          { label: "Ce que cela évite", value: "démos IA fragiles sans évals" },
          { label: "Ce qui reste humain", value: "jugement, gouvernance, négociation" },
        ],
      }
    : {
        eyebrow: "AI deployment method",
        title: "Turning tacit expert workflows into operable systems.",
        lead: "Real operational leverage comes from decomposition: turning tacit domain judgment into typed module contracts, refusal gates, and auditable feedback loops.",
        columns: [
          {
            label: "01",
            title: "Domain action",
            items: [
              "Screen M&A / CorpDev targets",
              "Parse FEC & tax filings",
              "Restate EBITDA bridges",
              "Score strategic acquirers",
              "Draft IC memos & Q&A",
            ],
          },
          {
            label: "02",
            title: "Module contract",
            items: [
              "Typed Pydantic I/O schema",
              "Authoritative primary sources",
              "Deterministic workbook output",
              "Explicit live / test / spec status",
              "Named human owner",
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
              "Blocking HITL review queue",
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
          { label: "What stays human", value: "judgment, governance, negotiation" },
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

function LincolnDealsStrip({ lang }: { lang: Lang }) {
  const isFR = lang === "fr";
  const deals = [
    {
      name: "Medadom",
      ev: "EUR 200M",
      sector: isFR ? "HealthTech · Télémédecine" : "HealthTech · Telemedicine",
    },
    {
      name: "Sciforma",
      ev: "EUR 250M",
      sector: isFR ? "SaaS B2B · PPM Software" : "B2B SaaS · PPM Software",
    },
    {
      name: "TopSolid",
      ev: "EUR 150M",
      sector: isFR ? "Logiciel industriel CAD/CAM" : "Industrial CAD/CAM Software",
    },
    {
      name: "Tinyclues",
      ev: "c. EUR 50M",
      sector: isFR ? "AI Marketing SaaS" : "AI Marketing SaaS",
    },
    {
      name: "Pictime",
      ev: "c. EUR 50M",
      sector: isFR ? "Cloud & Services IT" : "Cloud & Managed IT",
    },
  ];

  return (
    <div className={styles.dealsStrip}>
      <div className={styles.dealsHead}>
        <span>
          {isFR
            ? "Exécution transactionnelle · Lincoln International (2022-2026)"
            : "Transaction execution · Lincoln International (2022-2026)"}
        </span>
        <strong>
          {isFR
            ? "10+ mandats Tech · >1 Md€ EV · 5 transactions closées"
            : "10+ Tech mandates · EUR 1bn+ EV · 5 closed transactions"}
        </strong>
      </div>
      <div className={styles.dealsGrid}>
        {deals.map((d) => (
          <article key={d.name} className={styles.dealCard}>
            <strong>{d.name}</strong>
            <span>{d.ev}</span>
            <p>{d.sector}</p>
          </article>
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
    note: string;
    primary: string;
    primaryHref: string;
    secondary: string;
  };
  facts: Array<{ label: string; value: string; detail: string }>;
  advisory?: SectionCopy & {
    cards: Array<{ tag: string; title: string; body: string }>;
  };
  compare: SectionCopy;
  evals: SectionCopy;
  system: SectionCopy;
  control: SectionCopy & {
    steps: Array<{ title: string; body: string }>;
  };
  execution?: SectionCopy & {
    caveatTitle: string;
    caveatBody: string;
  };
  contact: SectionCopy & {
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
        { id: "compare", label: "Compare" },
        { id: "evals", label: "Evals" },
        { id: "system", label: "System" },
        { id: "control", label: "HITL" },
        { id: "execution", label: "Valuation" },
        { id: "contact", label: "Contact" },
      ],
      hero: {
        eyebrow: "Julien Bouix · Tech M&A & Agentic Systems",
        title: "Four years of Tech M&A execution. One audited multi-agent deal system.",
        lead: "Former Tech M&A Associate at Lincoln International (10+ mandates, EUR 1bn+ EV, 5 closed deals). From Jan. to Aug. 2026, I led the Epoch Associes R&D program to test how far small-cap M&A execution can be structured into deterministic financial extraction, hybrid RAG and human-in-the-loop review gates. Since Aug. 2026, I advise a European engineering & consulting group on scoping a confidential agentic M&A/CorpDev workflow system.",
        note: "Designed for M&A, Private Equity and CorpDev leaders: every benchmark, guardrail and deliverable here reflects banker-grade standards where zero invented figures and strict mandate isolation are non-negotiable.",
        primary: "Inspect the system",
        primaryHref: "#compare",
        secondary: "Operator & Advisory view",
      },
      facts: [
        {
          label: "M&A Track Record",
          value: "EUR 1bn+ EV",
          detail: "10+ tech mandates at Lincoln International, 5 closed deals",
        },
        {
          label: "Current Mandate",
          value: "Aug. 2026+",
          detail: "Independent AI & Strategy Consultant (European engineering group)",
        },
        {
          label: "Epoch R&D Program",
          value: "Jan.-Aug. 2026",
          detail: "Concluded R&D build: 12 deal stages + 2 cross-cutting control layers",
        },
        {
          label: "Data & Evals",
          value: "7M · 0% err",
          detail: "7M buyer DB, $0.002/entity cascade, 0% hallucinated SIREN",
        },
      ],
      compare: {
        eyebrow: "01 · Execution discipline",
        title: "Naive LLM prompting fails M&A standards. Typed, cited pipelines do not.",
        lead: "Generic chat workflows break on financial figures, legal identifiers and cross-version dataroom documents. Compare three core transaction tasks side by side.",
      },
      evals: {
        eyebrow: "02 · Benchmarks & guardrails",
        title: "Measured unit economics, exact numeric recall, and four deliberate refusal gates.",
        lead: "Reliability in financial workflows is engineered at the schema and retrieval layers, not wished into a prompt. Below are the measured cascade numbers and end-of-program module statuses.",
      },
      system: {
        eyebrow: "03 · Architecture & deal pipeline",
        title: "Twelve infrastructure bricks mapped to concrete transaction risks.",
        lead: "Click any component to inspect its technical stack, M&A rationale, and connected stages across the 12-stage pre-mandate to post-IM architecture.",
      },
      control: {
        eyebrow: "04 · Human-in-the-loop control plane",
        title: "No Send Ever: every agent output stops in the banker review queue.",
        lead: "Agents prepare restatements, buyer shortlists and IM drafts; the banker arbitrates every item in the cockpit. Click any of the 4 queued mandates below to inspect its source citations.",
        steps: [
          { title: "Agent produces", body: "Structured restatement, comps range, buyer shortlist or draft" },
          { title: "Queue gate", body: "Artifact lands in Analyst HITL tab with reliability tags" },
          { title: "Banker decides", body: "Approve, edit or reject; external sending stays 100% manual" },
          { title: "Feedback compounds", body: "Overrides update MEMORY and SKILL rules for the next deal" },
        ],
      },
      execution: {
        eyebrow: "05 · Valuation, deliverables & deal rigor",
        title: "Three valuation branches, formulaic outputs, grounded in closed-deal standards.",
        lead: "Transaction comps anchor the range, adjusted trading comps cross-check it, and reverse LBO sets the financial-sponsor ceiling. The banker keeps full weighting judgment.",
        caveatTitle: "R&D discipline on Project Atlas",
        caveatBody:
          "Project Atlas is a synthetic French small-cap industrial case rendered via HTML -> Playwright PDF (pitch_atlas.pdf). R&D audits confirmed that blocking export whenever source coverage or buyer rationale falls below threshold is more valuable than polishing weak slides.",
      },
      contact: {
        eyebrow: "06 · Contact & technical artifacts",
        title: "Discuss M&A execution, Corporate Development or agentic AI workflows.",
        lead: "Available for senior M&A / Corporate Development discussions, advisory scopes, or technical deep dives into architecture decisions and evaluation benchmarks.",
        email: "Email (julien@jbouix.com)",
        linkedin: "LinkedIn Profile",
        github: "GitHub Repositories",
        pdf: "Executive Technical Brief (4-page PDF)",
        decisions: "Architecture Decisions Log (DEC-001..007)",
        entityStudy: "Entity Resolution Case Study",
        switchLabel: "Switch to Operator & Advisory view",
      },
    },
    fr: {
      nav: [
        { id: "compare", label: "Comparatif" },
        { id: "evals", label: "Evals" },
        { id: "system", label: "Système" },
        { id: "control", label: "HITL" },
        { id: "execution", label: "Valo & Deals" },
        { id: "contact", label: "Contact" },
      ],
      hero: {
        eyebrow: "Julien Bouix · M&A Tech & Systèmes Agentiques",
        title: "Quatre ans de M&A Tech. Un système multi-agents audité pour l'exécution.",
        lead: "Ancien M&A Associate (Global Technology Group) chez Lincoln International (10+ mandats, >1 Md€ EV, 5 transactions closées). De janvier à août 2026, j'ai piloté le programme R&D Epoch Associés pour structurer l'exécution M&A small-cap en extraction financière déterministe, RAG hybride et portes de contrôle HITL. Depuis août 2026, j'accompagne comme Consultant Indépendant IA & Stratégie un groupe européen de conseil et d'ingénierie sur le cadrage confidentiel d'un système agentique M&A / CorpDev.",
        note: "Pensé pour les équipes M&A, Private Equity et Corporate Development : chaque benchmark, garde-fou et livrable respecte l'exigence bancaire (zéro chiffre inventé, cloisonnement strict par mandat).",
        primary: "Explorer le système",
        primaryHref: "#compare",
        secondary: "Vue Opérateur & Conseil",
      },
      facts: [
        {
          label: "Track Record M&A",
          value: ">1 Md€ EV",
          detail: "10+ mandats tech chez Lincoln International, 5 deals closés",
        },
        {
          label: "Mission actuelle",
          value: "Août 2026+",
          detail: "Consultant Indépendant IA & Stratégie (groupe européen d'ingénierie)",
        },
        {
          label: "R&D Epoch Associés",
          value: "Janv.-Août 2026",
          detail: "Programme R&D conclu : 12 étapes métier + 2 couches de contrôle",
        },
        {
          label: "Data & Évals",
          value: "7M · 0 % err",
          detail: "Base 7M acquéreurs, cascade 0,002 $/entité, 0 % SIREN halluciné",
        },
      ],
      compare: {
        eyebrow: "01 · Exigence d'exécution",
        title: "Un prompt LLM naïf échoue au standard M&A. Un système typé et sourcé tient la charge.",
        lead: "Les workflows conversationnels cassent sur les chiffres comptables, les identifiants légaux et les versions de dataroom. Comparez trois cas réels d'exécution.",
      },
      evals: {
        eyebrow: "02 · Benchmarks & garde-fous",
        title: "Économie unitaire mesurée, rappel numérique exact et quatre blocages volontaires.",
        lead: "La fiabilité financière s'obtient par l'architecture (schémas, recherche hybride, décodage contraint), pas par la formulation d'un prompt. Voici les métriques mesurées et le bilan R&D à clôture.",
      },
      system: {
        eyebrow: "03 · Architecture & pipeline dossier",
        title: "Douze briques techniques adossées à des risques concrets de transaction.",
        lead: "Cliquez sur une brique pour ouvrir son détail technique, son rôle M&A et les modules reliés sur les 12 étapes du pré-mandat au post-IM.",
      },
      control: {
        eyebrow: "04 · Cockpit de contrôle HITL",
        title: "No Send Ever : chaque sortie d'agent s'arrête dans la file de revue banquier.",
        lead: "Les agents préparent retraitements, short-lists acquéreurs et brouillons d'IM ; le banquier arbitre chaque élément. Cliquez sur l'un des 4 dossiers ci-dessous pour inspecter ses sources.",
        steps: [
          { title: "L'agent prépare", body: "Retraitement structuré, fourchette de comps, short-list ou brouillon" },
          { title: "Entrée en file HITL", body: "L'artefact arrive dans l'onglet Analyste avec tags de fiabilité" },
          { title: "Le banquier tranche", body: "Approuver, modifier ou rejeter ; l'envoi reste 100 % manuel" },
          { title: "La mémoire capitalise", body: "Chaque arbitrage enrichit MEMORY et SKILL pour le dossier suivant" },
        ],
      },
      execution: {
        eyebrow: "05 · Valorisation, livrables & rigueur deal",
        title: "Trois méthodes de valorisation, sorties formulées et standard de deals closés.",
        lead: "Les comparables transactionnels ancrent la fourchette, les comparables boursiers ajustés la contrôlent et le reverse LBO borne le prix acquéreur PE. Le banquier garde l'arbitrage final.",
        caveatTitle: "Discipline R&D sur Projet Atlas",
        caveatBody:
          "Projet Atlas est un cas industriel small-cap synthétique rendu via HTML -> Playwright PDF (pitch_atlas.pdf). Les audits R&D ont confirmé qu'il vaut mieux bloquer l'export lorsque les sources ou la logique acquéreur sont insuffisantes plutôt que polir un document fragile.",
      },
      contact: {
        eyebrow: "06 · Contact & documentation technique",
        title: "Échanger sur le M&A, le Corporate Development ou les systèmes agentiques.",
        lead: "Disponible pour discuter d'opportunités M&A / CorpDev, de missions de cadrage IA ou parcourir en détail l'architecture et les évaluations.",
        email: "Email (julien@jbouix.com)",
        linkedin: "Profil LinkedIn",
        github: "Dépôts GitHub",
        pdf: "Brief Technique Exécutif (PDF 4 pages)",
        decisions: "Journal des décisions (DEC-001..007)",
        entityStudy: "Étude de cas Entity Resolution",
        switchLabel: "Basculer vers la vue Opérateur & Conseil",
      },
    },
  },
  operator: {
    en: {
      nav: [
        { id: "advisory", label: "Advisory" },
        { id: "compare", label: "Compare" },
        { id: "evals", label: "Evals" },
        { id: "system", label: "System" },
        { id: "control", label: "Control" },
        { id: "contact", label: "Contact" },
      ],
      hero: {
        eyebrow: "Julien Bouix · Independent AI & Strategy Consultant",
        title: "Turning tacit domain expertise into audited agentic workflows.",
        lead: "Combining 4+ years of M&A and Private Equity execution (Lincoln International, Sagard) with hands-on multi-agent system design. Since Aug. 2026, I advise a European engineering & consulting group on scoping a confidential multi-module agentic M&A / Corporate Development workflow system, building directly on the Epoch Associes R&D program concluded in Aug. 2026.",
        note: "Designed for Chief of Staff, Strategy & Ops and AI Deployment leaders: how to move from ad-hoc prompts to typed contracts, evaluation benchmarks, unit economics and human-in-the-loop governance.",
        primary: "See Advisory & Ops",
        primaryHref: "#advisory",
        secondary: "M&A Execution view",
      },
      facts: [
        {
          label: "Current Mandate",
          value: "Aug. 2026+",
          detail: "Scoping confidential agentic M&A/CorpDev system (European group)",
        },
        {
          label: "System Scope",
          value: "12 + 2 modules",
          detail: "Pydantic I/O contracts, hybrid RAG, Langfuse traces, HITL cockpit",
        },
        {
          label: "Unit Economics",
          value: "99.6% cut",
          detail: "$0.002 vs $0.50 per entity via Postgres + local Qwen 32B cascade",
        },
        {
          label: "Governance",
          value: "4 refusal gates",
          detail: "No Send Ever, citation lock, 3x circuit breaker, low-confidence halt",
        },
      ],
      advisory: {
        eyebrow: "01 · Independent AI & Strategy Advisory (Aug. 2026 - Present)",
        title: "Scoping a multi-module agentic M&A & CorpDev system for a European engineering & consulting group.",
        lead: "Confidential advisory engagement translating R&D lessons into an enterprise deployment blueprint: aligning M&A/CorpDev leadership, IT security, data engineering and evaluation gates before writing production code.",
        cards: [
          {
            tag: "Scope 01 · Workflow Architecture",
            title: "Multi-module CorpDev blueprint",
            body: "Decomposing target origination, financial extraction, synergy screening and IC memo drafting into discrete modules with clear inputs, outputs and sign-off owners.",
          },
          {
            tag: "Scope 02 · Make vs Buy & Stack",
            title: "Sovereign data & model routing",
            body: "Evaluating deterministic parsers, hybrid Qdrant/Postgres retrieval, local vs frontier LLM routing and strict mandate compartmentalization under European enterprise constraints.",
          },
          {
            tag: "Scope 03 · Evals & Governance",
            title: "Production evals before rollout",
            body: "Defining golden test sets, citation coverage thresholds, refusal mechanics and HITL adoption KPIs so teams measure accuracy and time saved from week one.",
          },
        ],
      },
      compare: {
        eyebrow: "02 · Prompt vs Production System",
        title: "Why enterprise AI deployments stall at demos, and how typed contracts fix them.",
        lead: "Inspect three real workflows comparing naive frontier prompting against Pydantic contracts, source coordinates, HITL gates and measured time compression.",
      },
      evals: {
        eyebrow: "03 · Production Evals & Unit Economics",
        title: "Cost cascades, retrieval precision and structural refusal gates.",
        lead: "High-volume agentic systems survive on architecture, not prompt tuning: deterministic tiers first, local 32B models second, frontier APIs only on <2% edge cases.",
      },
      system: {
        eyebrow: "04 · System Architecture & Orchestration",
        title: "Explicit Python pipelines for linear work, LangGraph only where multi-week state matters.",
        lead: "Every infrastructure brick maps to an operational failure mode. Click any component to inspect its technical specs and dependent stages.",
      },
      control: {
        eyebrow: "05 · HITL Control Plane & Operating Discipline",
        title: "The human review queue is the operating system, not an afterthought.",
        lead: "Capturing domain-expert overrides turns every correction into reusable system memory. Click across all 4 live queue items below to test the review surface.",
        steps: [
          { title: "Deterministic first", body: "Extract tables and IDs with code before invoking any LLM" },
          { title: "Review queue", body: "Route every draft with source lineage and reliability tags" },
          { title: "Human sign-off", body: "Approve, edit or block; zero autonomous external action" },
          { title: "Compounding evals", body: "Log overrides to harden rules, prompts and regression suites" },
        ],
      },
      contact: {
        eyebrow: "06 · Contact & Technical Artifacts",
        title: "Discuss Chief of Staff, Strategy & Ops or AI Deployment mandates.",
        lead: "Happy to walk through the scoping methodology, architecture trade-offs, evaluation harnesses and lessons from deploying agentic workflows on expert processes.",
        email: "Email (julien@jbouix.com)",
        linkedin: "LinkedIn Profile",
        github: "GitHub Repositories",
        pdf: "Executive Technical Brief (4-page PDF)",
        decisions: "Architecture Decisions Log (DEC-001..007)",
        entityStudy: "Entity Resolution Case Study",
        switchLabel: "Switch to M&A Execution view",
      },
    },
    fr: {
      nav: [
        { id: "advisory", label: "Conseil IA" },
        { id: "compare", label: "Comparatif" },
        { id: "evals", label: "Évals" },
        { id: "system", label: "Système" },
        { id: "control", label: "Contrôle" },
        { id: "contact", label: "Contact" },
      ],
      hero: {
        eyebrow: "Julien Bouix · Consultant Indépendant IA & Stratégie",
        title: "Transformer un savoir métier tacite en workflows agentiques audités.",
        lead: "4+ ans d'exécution M&A et Private Equity (Lincoln International, Sagard) alliés à l'architecture pratique de systèmes multi-agents. Depuis août 2026, j'accompagne un groupe européen de conseil et d'ingénierie sur le cadrage confidentiel d'un système agentique M&A / Corporate Development multi-modules, en capitalisant sur le programme R&D Epoch Associés conclu en août 2026.",
        note: "Pensé pour les rôles Chief of Staff, Strategy & Ops et AI Deployment : passer de prompts isolés à des contrats typés, des benchmarks d'évaluation, une économie unitaire maîtrisée et une gouvernance HITL.",
        primary: "Voir le conseil & ops",
        primaryHref: "#advisory",
        secondary: "Vue Exécution M&A",
      },
      facts: [
        {
          label: "Mission en cours",
          value: "Août 2026+",
          detail: "Cadrage système agentique M&A/CorpDev (groupe européen d'ingénierie)",
        },
        {
          label: "Périmètre système",
          value: "12 + 2 modules",
          detail: "Contrats Pydantic, RAG hybride, traces Langfuse, cockpit HITL",
        },
        {
          label: "Économie unitaire",
          value: "-99,6 % coût",
          detail: "0,002 $ vs 0,50 $/entité via cascade Postgres + Qwen 32B local",
        },
        {
          label: "Gouvernance",
          value: "4 blocages",
          detail: "No Send Ever, citation obligatoire, circuit breaker 3x, refus basse confiance",
        },
      ],
      advisory: {
        eyebrow: "01 · Conseil Indépendant IA & Stratégie (Août 2026 - Présent)",
        title: "Cadrage d'un système agentique M&A / CorpDev multi-modules pour un groupe européen de conseil et d'ingénierie.",
        lead: "Mission confidentielle traduisant les acquis R&D en feuille de route entreprise : aligner la direction M&A/CorpDev, la sécurité IT, l'ingénierie data et les jeux d'évaluation avant le passage en production.",
        cards: [
          {
            tag: "Volet 01 · Architecture Workflow",
            title: "Blueprint CorpDev multi-modules",
            body: "Découpage du screening de cibles, de l'extraction financière, de l'analyse de synergies et des mémos IC en modules indépendants avec responsables de validation.",
          },
          {
            tag: "Volet 02 · Make vs Buy & Stack",
            title: "Données souveraines et routage modèles",
            body: "Arbitrage entre parseurs déterministes, recherche hybride Qdrant/Postgres, inférence locale vs frontier et cloisonnement strict des dossiers sous contraintes groupe européen.",
          },
          {
            tag: "Volet 03 · Évals & Gouvernance",
            title: "Évaluations en production dès le jour 1",
            body: "Définition de jeux de référence, seuils de couverture de citations, règles de refus et KPIs d'adoption HITL pour piloter qualité et gains de temps.",
          },
        ],
      },
      compare: {
        eyebrow: "02 · Prompt vs Système en production",
        title: "Pourquoi les démos IA plafonnent, et comment les contrats typés débloquent l'usage.",
        lead: "Comparez trois cas réels entre prompt naïf et pipeline agentique audité : contrat Pydantic, citation exacte, porte HITL et gain de temps mesuré.",
      },
      evals: {
        eyebrow: "03 · Évaluations & économie unitaire",
        title: "Cascades de coûts, précision du retrieval et blocages structurels.",
        lead: "Un système agentique à fort volume tient par son architecture : déterministe d'abord, modèle 32B local ensuite, API frontier uniquement sur moins de 2 % de cas ambigus.",
      },
      system: {
        eyebrow: "04 · Architecture & orchestration",
        title: "Pipelines Python explicites pour les flux linéaires, LangGraph uniquement pour l'état multi-semaines.",
        lead: "Chaque brique technique répond à un risque opérationnel précis. Cliquez sur un composant pour inspecter ses spécifications et modules reliés.",
      },
      control: {
        eyebrow: "05 · Surface de contrôle HITL & discipline ops",
        title: "La file de validation humaine est le coeur du produit, pas une annexe.",
        lead: "Capter les corrections métier transforme chaque arbitrage en mémoire réutilisable. Cliquez sur les 4 dossiers de la file ci-dessous pour tester l'interface de revue.",
        steps: [
          { title: "Déterministe d'abord", body: "Extraire chiffres et identifiants par code avant tout LLM" },
          { title: "File de revue", body: "Soumettre chaque sortie avec provenance et niveau de fiabilité" },
          { title: "Arbitrage humain", body: "Approuver, éditer ou bloquer ; zéro envoi autonome" },
          { title: "Évals capitalisées", body: "Enregistrer les écarts pour durcir règles et tests de régression" },
        ],
      },
      contact: {
        eyebrow: "06 · Contact & documentation technique",
        title: "Échanger sur des rôles Chief of Staff, Strategy & Ops ou AI Deployment.",
        lead: "Disponible pour détailler la méthode de cadrage, les arbitrages d'architecture, les bancs d'évaluation et le déploiement d'agents en environnement exigeant.",
        email: "Email (julien@jbouix.com)",
        linkedin: "Profil LinkedIn",
        github: "Dépôts GitHub",
        pdf: "Brief Technique Exécutif (PDF 4 pages)",
        decisions: "Journal des décisions (DEC-001..007)",
        entityStudy: "Étude de cas Entity Resolution",
        switchLabel: "Basculer vers la vue Exécution M&A",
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
              <div className={styles.heroGrid}>
                <div>
                  <p className={styles.eyebrow}>{t.hero.eyebrow}</p>
                  <h1 className={styles.heroTitle}>{t.hero.title}</h1>
                  <p className={styles.heroLead}>{t.hero.lead}</p>
                  <p className={styles.heroNote}>{t.hero.note}</p>
                  <div className={styles.heroActions}>
                    <a href={t.hero.primaryHref}>{t.hero.primary}</a>
                    <a href="/portfolio/portfolio-technique-epoch.pdf" download>
                      {t.contact.pdf}
                    </a>
                    <Link href={isOperator ? "/" : "/operator"}>
                      {t.hero.secondary}
                    </Link>
                  </div>
                </div>
                <div className={styles.factPanel}>
                  {t.facts.map((fact) => (
                    <article key={fact.label}>
                      <span>{fact.label}</span>
                      <strong>{fact.value}</strong>
                      <p>{fact.detail}</p>
                    </article>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <CareerStrip lang={lang} />
            </Reveal>
          </div>
        </section>

        {isOperator && t.advisory && (
          <section className={`${styles.section} ${styles.band}`} id="advisory">
            <div className={styles.container}>
              <Reveal>
                <div className={styles.sectionHeader}>
                  <p className={styles.eyebrow}>{t.advisory.eyebrow}</p>
                  <h2 className={styles.sectionTitle}>{t.advisory.title}</h2>
                  <p className={styles.sectionLead}>{t.advisory.lead}</p>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <div className={styles.advisoryGrid}>
                  {t.advisory.cards.map((card) => (
                    <article key={card.title} className={styles.advisoryCard}>
                      <span className={styles.advisoryTag}>{card.tag}</span>
                      <h3>{card.title}</h3>
                      <p>{card.body}</p>
                    </article>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={140}>
                <ExecutionBlueprint lang={lang} />
              </Reveal>
            </div>
          </section>
        )}

        <section
          className={`${styles.section} ${!isOperator ? styles.band : ""}`}
          id="compare"
        >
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

        <section
          className={`${styles.section} ${isOperator ? styles.band : ""}`}
          id="evals"
        >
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
            <Reveal delay={140}>
              <div className={styles.statusWrap}>
                <POCStatus
                  stages={c.pipelineStages}
                  crossCutting={c.crossCuttingLayers}
                  lang={lang}
                />
              </div>
            </Reveal>
          </div>
        </section>

        <section
          className={`${styles.section} ${!isOperator ? styles.band : ""}`}
          id="system"
        >
          <div className={styles.container}>
            <Reveal>
              <div className={styles.sectionHeader}>
                <p className={styles.eyebrow}>{t.system.eyebrow}</p>
                <h2 className={styles.sectionTitle}>{t.system.title}</h2>
                <p className={styles.sectionLead}>{t.system.lead}</p>
              </div>
            </Reveal>
            <div className={styles.systemStack}>
              <Reveal delay={80}>
                <ArchitectureExplorer
                  nodes={c.infraNodes}
                  guardrails={c.guardrails}
                  modules={c.pipelineStages}
                  lang={lang}
                />
              </Reveal>
              <Reveal delay={120}>
                <DeliveryMap
                  stages={c.pipelineStages}
                  crossCutting={c.crossCuttingLayers}
                  lang={lang}
                />
              </Reveal>
              <Reveal delay={150}>
                <DealPipeline stages={c.pipelineStages} />
              </Reveal>
            </div>
          </div>
        </section>

        <section
          className={`${styles.section} ${isOperator ? styles.band : ""}`}
          id="control"
        >
          <div className={styles.container}>
            <Reveal>
              <div className={styles.sectionHeader}>
                <p className={styles.eyebrow}>{t.control.eyebrow}</p>
                <h2 className={styles.sectionTitle}>{t.control.title}</h2>
                <p className={styles.sectionLead}>{t.control.lead}</p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className={styles.processGrid}>
                {t.control.steps.map((step) => (
                  <article key={step.title}>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </article>
                ))}
              </div>
            </Reveal>
            <Reveal delay={140}>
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
                <Reveal delay={80}>
                  <FootballField />
                </Reveal>
                <Reveal delay={120}>
                  <div className={styles.proofGrid}>
                    <PitchShowcase />
                    <aside className={styles.caveatBox}>
                      <h3>{t.execution.caveatTitle}</h3>
                      <p>{t.execution.caveatBody}</p>
                    </aside>
                  </div>
                </Reveal>
                <Reveal delay={160}>
                  <LincolnDealsStrip lang={lang} />
                </Reveal>
              </div>
            </div>
          </section>
        )}

        <section className={styles.section} id="contact">
          <div className={styles.container}>
            <Reveal>
              <div className={styles.contactPanel}>
                <div>
                  <p className={styles.eyebrow}>{t.contact.eyebrow}</p>
                  <h2>{t.contact.title}</h2>
                  <p>{t.contact.lead}</p>
                </div>
                <div className={styles.contactLinks}>
                  <a href="mailto:julien@jbouix.com">{t.contact.email}</a>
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
                  <a href="/portfolio/portfolio-technique-epoch.pdf" download>
                    {t.contact.pdf}
                  </a>
                  <Link href="/decisions">{t.contact.decisions}</Link>
                  <Link href="/case-studies/entity-resolution">
                    {t.contact.entityStudy}
                  </Link>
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
          <span>Julien Bouix · Paris · 2026</span>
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
