"use client";

import Link from "next/link";

import { Navigation } from "@/components/Navigation";
import { useLangStore } from "@/store/lang-store";

import styles from "./page.module.css";

type DecisionStatus = "accepted" | "revisiting" | "superseded";

type DecisionText = {
  title: string;
  context: string;
  decision: string;
  consequences: string;
  rejected: string;
};

type Decision = {
  id: string;
  date: string;
  status: DecisionStatus;
  en: DecisionText;
  fr: DecisionText;
};

const decisions: Decision[] = [
  {
    id: "DEC-001",
    date: "2026-01",
    status: "accepted",
    en: {
      title: "Deterministic extraction over LLM extraction for financial data",
      context:
        "Liasses fiscales, grand livre, and FEC files carry the primary financial signal for every deal. A single wrong EBITDA propagates into the valuation, the IM, and every buyer conversation. The cost of a silent numeric error is unacceptable.",
      decision:
        "Never let an LLM generate financial figures. PDF parsing runs through Docling (IBM, MIT-licensed) for deterministic table extraction. Excel parsing runs through openpyxl. The LLM is only permitted to classify documents and flag anomalies.",
      consequences:
        "Higher upfront engineering effort to handle tax form schemas (2050-2053), table normalisation, and FEC structures. Extraction becomes reproducible and auditable down to page and cell coordinates.",
      rejected:
        "A single frontier prompt ingesting full PDFs and returning structured JSON. Rejected because numeric hallucination rates at this document length break banker-grade trust.",
    },
    fr: {
      title: "Extraction déterministe plutôt qu'extraction LLM pour les chiffres financiers",
      context:
        "Les liasses fiscales, grands livres et fichiers FEC portent le signal financier primaire de chaque mandat. Un seul EBITDA erroné se propage dans la valorisation, le mémorandum et chaque échange acquéreur.",
      decision:
        "Ne jamais laisser un LLM générer des chiffres financiers. L'extraction de tableaux PDF passe par Docling (IBM, licence MIT) et Excel par openpyxl. Le LLM ne fait que classer les documents et signaler les anomalies.",
      consequences:
        "Effort d'ingénierie initial plus élevé (schémas 2050-2053, normalisation des tableaux, FEC). En contrepartie, l'extraction est reproductible et auditable jusqu'à la page et la cellule source.",
      rejected:
        "Un prompt unique ingérant le PDF complet pour renvoyer du JSON structuré. Rejeté car le taux d'hallucination numérique sur des liasses longues est incompatible avec un dossier M&A.",
    },
  },
  {
    id: "DEC-002",
    date: "2026-01",
    status: "accepted",
    en: {
      title: "Single LLM gateway with zero direct SDK imports in business modules",
      context:
        "Frontier model leaderboards shift monthly. Hard-wiring a single vendor SDK turns every model upgrade into a multi-file refactor, while price/quality ratios vary sharply across reasoning, structured output, and web extraction.",
      decision:
        "All frontier calls route through one client at infra/llm_client.py. Business modules import that gateway exclusively. Model routing is config-driven (task type -> model name), making Claude/GPT/Gemini switches a YAML edit.",
      consequences:
        "Adds one thin indirection layer and requires explicit gateway support before exposing vendor-specific features such as prompt caching or custom structured outputs.",
      rejected:
        "Per-module vendor SDK imports. Rejected because a single migration during the first quarter already cost more than building the unified gateway.",
    },
    fr: {
      title: "Passerelle LLM unique sans import SDK direct dans les modules métier",
      context:
        "Le classement des modèles frontier évolue chaque mois. Verrouiller le code sur un seul SDK transforme chaque changement de modèle en refonte transverse, alors que les ratios coût/qualité varient selon la tâche.",
      decision:
        "Tous les appels frontier passent par un client unique (infra/llm_client.py). Les modules métier importent uniquement cette passerelle. Le routage par tâche (type de tâche -> modèle) se pilote par configuration YAML.",
      consequences:
        "Ajoute une fine couche d'indirection et impose d'exposer explicitement les fonctionnalités spécifiques fournisseur (prompt caching, sorties structurées) dans la passerelle.",
      rejected:
        "Imports SDK par module. Rejeté car le coût d'une seule migration au premier trimestre dépassait déjà le coût de l'abstraction.",
    },
  },
  {
    id: "DEC-003",
    date: "2026-02",
    status: "accepted",
    en: {
      title: "HTMX + Jinja over React for the internal HITL cockpit",
      context:
        "The cockpit is an internal control surface for a lean team covering five read-heavy tabs (Sourcing, Deals, Buyers, Analyst HITL, VP view) with server-side database state.",
      decision:
        "FastAPI + HTMX + Jinja2 templates with server-rendered HTML and partial swaps. Zero SPA build step and zero client state duplication.",
      consequences:
        "Shipped the first working HITL cockpit in three weeks instead of eight in a single container. Porting to React remains straightforward if an external multi-tenant user base is ever required.",
      rejected:
        "Next.js + React Query for the internal cockpit (retained instead for this public portfolio site where interactive client demos add value).",
    },
    fr: {
      title: "HTMX + Jinja plutôt que React pour le cockpit HITL interne",
      context:
        "Le cockpit est une surface de contrôle interne pour une équipe restreinte, structurée en cinq onglets fortement orientés lecture (Sourcing, Dossiers, Acquéreurs, Analyste HITL, Vue VP).",
      decision:
        "FastAPI + HTMX + templates Jinja2 en rendu serveur avec mises à jour partielles. Aucune étape de build SPA ni duplication d'état côté client.",
      consequences:
        "Premier cockpit opérationnel livré en trois semaines au lieu de huit dans un seul conteneur. Un portage React resterait propre en cas d'ouverture externe multi-utilisateurs.",
      rejected:
        "Next.js + React Query pour le cockpit interne (conservé en revanche pour ce portfolio public qui bénéficie de composants interactifs client).",
    },
  },
  {
    id: "DEC-004",
    date: "2026-03",
    status: "accepted",
    en: {
      title: "LangGraph only for stateful Email VP agent, sequential Python elsewhere",
      context:
        "Stateful agent graphs introduce checkpointing and debugging overhead. Most M&A workflows (sourcing -> enrichment -> scoring, or extraction -> restatement -> workbook) are deterministic DAGs or linear pipelines.",
      decision:
        "Use LangGraph exclusively where multi-week state persistence matters: the Email VP agent tracking buyer exchanges across weeks via PostgreSQL checkpointing (thread_id = deal_id). Keep every other module in explicit sequential Python with Pydantic contracts.",
      consequences:
        "Codebase remains readable, testable, and debuggable with standard Python tooling while preserving durable multi-week memory where needed.",
      rejected:
        "Wrapping every module in LangGraph, CrewAI, or AutoGen. Rejected because framework tax hurts debuggability on linear pipelines.",
    },
    fr: {
      title: "LangGraph uniquement pour l'agent Email VP stateful, Python séquentiel ailleurs",
      context:
        "Les graphes d'agents stateful introduisent une complexité réelle de checkpointing et de débogage. La majorité des flux M&A (sourcing -> enrichissement -> scoring, extraction -> retraitement) sont des pipelines linéaires.",
      decision:
        "Réserver LangGraph au seul cas où la mémoire multi-semaines est indispensable : l'agent Email VP avec checkpointing PostgreSQL (thread_id = deal_id). Tout le reste tourne en Python séquentiel explicite avec contrats Pydantic.",
      consequences:
        "Le code reste lisible, testable et débogable avec les outils Python standards, tout en garantissant une persistance fiable sur les échanges acquéreurs longs.",
      rejected:
        "Envelopper chaque module dans LangGraph, CrewAI ou AutoGen. Rejeté pour éviter une taxe framework inutile sur des chaînes linéaires.",
    },
  },
  {
    id: "DEC-005",
    date: "2026-04",
    status: "accepted",
    en: {
      title: "Build the 7M-record French buyer database directly from open public registries",
      context:
        "Commercial API wrappers like Pappers charge per call for structured French company data whose underlying signals (INSEE SIRENE, INPI RNE, BODACC) are published openly by public administrations.",
      decision:
        "Ingest directly from INSEE SIRENE stock files, INPI RNE (directors, beneficial owners, filings), BODACC (acquisitions, legal notices), and open procurement data, topped with our own 3-tier entity resolution cascade.",
      consequences:
        "Creates a proprietary, refreshable 7M-entity data asset with zero marginal query fee. Requires maintaining upstream ingestion parsers when public schemas evolve.",
      rejected:
        "Per-call commercial data APIs (such as Pappers). Rejected because query volume at 500K entities/day would exceed engineering build cost within months without owning any IP.",
    },
    fr: {
      title: "Construire la base de 7M d'acquéreurs directement depuis l'open data publique",
      context:
        "Les agrégateurs commerciaux comme Pappers facturent à l'appel des données entreprises françaises dont les sources primaires (INSEE SIRENE, INPI RNE, BODACC) sont publiées en open data.",
      decision:
        "Ingérer directement les stocks INSEE SIRENE, INPI RNE (dirigeants, bénéficiaires effectifs, comptes), BODACC (acquisitions, annonces légales) et marchés publics, puis appliquer notre cascade de résolution d'entités à 3 niveaux.",
      consequences:
        "Construit un actif data propriétaire de 7M d'entités à coût marginal de requête nul, en échange d'une maintenance régulière des parseurs lors des évolutions de schémas publics.",
      rejected:
        "API commerciales payantes à l'appel (type Pappers). Rejeté car le volume quotidien (500K entités/jour) dépassait le coût d'ingénierie en quelques mois sans créer d'actif interne.",
    },
  },
  {
    id: "DEC-006",
    date: "2026-05",
    status: "accepted",
    en: {
      title: "No Send Ever: hard architectural invariant, never configurable",
      context:
        "In M&A, an agent transmitting an unreviewed email to a buyer or target owner creates irreversible reputational and confidentiality damage.",
      decision:
        "No agent has credentials or code paths to send any external email or message. Every draft terminates in the HITL cockpit queue. The banker reviews, edits or rejects, and transmits manually.",
      consequences:
        "Throughput is bounded by banker review bandwidth, which is the right trade-off: preventing a single misfired buyer outreach outweighs any incremental speed gain.",
      rejected:
        "Auto-send with a 15-minute human cancellation window. Rejected because the failure mode is irreversible once delivered.",
    },
    fr: {
      title: "No Send Ever : invariant d'architecture non configurable",
      context:
        "En M&A, un email envoyé par erreur par un agent à un acquéreur ou un dirigeant entraîne un risque réputationnel et de confidentialité irréversible.",
      decision:
        "Aucun agent ne dispose de droits ou de chemin de code permettant d'envoyer une communication externe. Toute sortie s'arrête dans la file HITL du cockpit ; le banquier valide et envoie lui-même.",
      consequences:
        "Le débit reste borné par le temps de revue du banquier, ce qui constitue le bon arbitrage face au coût d'une erreur d'envoi.",
      rejected:
        "Envoi automatique avec fenêtre d'annulation humaine de 15 minutes. Rejeté car une fuite envoyée ne peut pas être annulée.",
    },
  },
  {
    id: "DEC-007",
    date: "2026-06",
    status: "accepted",
    en: {
      title: "Hybrid RAG (bge-m3 + BM25 + RRF + cross-encoder) over dense-only retrieval",
      context:
        "Pure dense embeddings under-recall exact numbers, legal names, and SIREN IDs. Financial queries like '2023 restated EBITDA for entity X' fail silently when semantic similarity mixes EUR 1.24M and EUR 1.42M.",
      decision:
        "Run Qdrant hybrid retrieval combining bge-m3 (1024d) dense vectors + BM25 sparse vectors fused via Reciprocal Rank Fusion, followed by bge-reranker-v2-m3 cross-encoder reranking inside strict per-deal namespaces (deal_{id}_{type}).",
      consequences:
        "Materially higher exact-figure recall and zero cross-mandate leakage, at a modest ~200-400ms retrieval latency budget and cross-encoder inference footprint.",
      rejected:
        "Single dense embedding search. Rejected after benchmark evaluation showed unacceptable numeric recall on M&A golden Q&A sets.",
    },
    fr: {
      title: "RAG hybride (bge-m3 + BM25 + RRF + cross-encoder) plutôt que dense seul",
      context:
        "Les embeddings denses seuls rappellent mal les chiffres exacts, les noms propres et les numéros SIREN. Sur des questions financières précises, la similarité sémantique confond facilement 1,24 M€ et 1,42 M€.",
      decision:
        "Déployer Qdrant en recherche hybride : vecteurs denses bge-m3 (1024d) + vecteurs creux BM25 fusionnés par Reciprocal Rank Fusion, puis re-ranking cross-encoder bge-reranker-v2-m3 dans des namespaces strictement isolés par dossier (deal_{id}_{type}).",
      consequences:
        "Rappel numérique nettement supérieur et cloisonnement juridique strict entre mandats, pour une latence maîtrisée d'environ 200-400 ms par requête.",
      rejected:
        "Recherche par embedding dense unique. Rejetée après mesure d'un rappel insuffisant sur le jeu d'évaluation financier M&A.",
    },
  },
];

const statusLabel: Record<"en" | "fr", Record<DecisionStatus, string>> = {
  en: {
    accepted: "Accepted",
    revisiting: "Revisiting",
    superseded: "Superseded",
  },
  fr: {
    accepted: "Acceptée",
    revisiting: "À revoir",
    superseded: "Remplacée",
  },
};

export function DecisionsContent() {
  const lang = useLangStore((s) => s.lang);

  const ui =
    lang === "fr"
      ? {
          back: "← Retour au portfolio",
          tag: "Journal des décisions d'architecture (janv. - juin 2026)",
          title: "Les décisions structurantes et les alternatives rejetées.",
          lede: "Ce journal documente les choix d'architecture qui gouvernent chaque module du programme R&D Epoch Associés (janvier à août 2026) : contexte, décision retenue, conséquences assumées et alternatives explicitement écartées.",
          labels: {
            context: "Contexte",
            decision: "Décision",
            consequences: "Conséquences",
            rejected: "Alternative rejetée",
          },
          next: "Étude de cas Entity Resolution →",
        }
      : {
          back: "← Back to portfolio",
          tag: "Architecture decisions log (Jan. - Jun. 2026)",
          title: "The load-bearing decisions, and the alternatives we rejected.",
          lede: "This log captures the architecture choices that shaped every module of the Epoch Associes R&D program (Jan. - Aug. 2026): context, decision, accepted consequences, and rejected alternatives.",
          labels: {
            context: "Context",
            decision: "Decision",
            consequences: "Consequences",
            rejected: "Rejected alternative",
          },
          next: "Entity resolution case study →",
        };

  return (
    <div className={styles.page}>
      <Navigation />
      <main>
        <header className={styles.header}>
          <div className={styles.inner}>
            <Link href="/" className={styles.back}>
              {ui.back}
            </Link>
            <div>
              <span className={styles.tag}>{ui.tag}</span>
            </div>
            <h1 className={styles.title}>{ui.title}</h1>
            <p className={styles.lede}>{ui.lede}</p>
          </div>
        </header>

        <section className={styles.body}>
          <div className={styles.inner}>
            {decisions.map((dec) => {
              const d = dec[lang];
              return (
                <article key={dec.id} className={styles.decision}>
                  <header className={styles.decisionHeader}>
                    <span className={styles.decisionId}>{dec.id}</span>
                    <span className={styles.decisionDate}>{dec.date}</span>
                    <span
                      className={`${styles.decisionStatus} ${styles[`status_${dec.status}`]}`}
                    >
                      {statusLabel[lang][dec.status]}
                    </span>
                  </header>
                  <h2 className={styles.decisionTitle}>{d.title}</h2>
                  <dl className={styles.decisionGrid}>
                    <div>
                      <dt>{ui.labels.context}</dt>
                      <dd>{d.context}</dd>
                    </div>
                    <div>
                      <dt>{ui.labels.decision}</dt>
                      <dd>{d.decision}</dd>
                    </div>
                    <div>
                      <dt>{ui.labels.consequences}</dt>
                      <dd>{d.consequences}</dd>
                    </div>
                    <div>
                      <dt>{ui.labels.rejected}</dt>
                      <dd>{d.rejected}</dd>
                    </div>
                  </dl>
                </article>
              );
            })}
          </div>
        </section>

        <footer className={styles.footer}>
          <div className={styles.inner}>
            <Link href="/" className={styles.back}>
              {ui.back}
            </Link>
            <Link href="/case-studies/entity-resolution" className={styles.nextLink}>
              {ui.next}
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
