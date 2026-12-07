"use client";

import Link from "next/link";
import { useCallback } from "react";

import styles from "./print.module.css";

const stages = [
  { num: "01", status: "live", title: "Sourcing", sub: "10+ portals, 3-tier ER, exit readiness score" },
  { num: "02", status: "live", title: "Agent Pitch", sub: "HTML -> PDF deck, 20 layouts, figure audit" },
  { num: "03", status: "live", title: "Mandate Signed", sub: "Code name switch, strict deal_id silo" },
  { num: "04", status: "test", title: "Workshop", sub: "Interview guides + staleness detection" },
  { num: "05", status: "test", title: "Datapack", sub: "Docling + FEC -> formulaic Excel" },
  { num: "06", status: "test", title: "Business Plan", sub: "5-year model, 4 agents, HITL wait gates" },
  { num: "07", status: "test", title: "Valuation Engine", sub: "400K comps, trading + reverse LBO" },
  { num: "08", status: "test", title: "Buyer Matching", sub: "7M entities, INSEE/INPI/BODACC, Neo4j" },
  { num: "09", status: "test", title: "IM Writer", sub: "Competitive vs bilateral, zero price leak" },
  { num: "10", status: "spec", title: "Post-IM Ops", sub: "Outreach tracking & offer comparisons" },
  { num: "11", status: "spec", title: "Q&A Agent", sub: "Hybrid RAG due diligence defense" },
  { num: "12", status: "spec", title: "Dataroom Redact", sub: "Tiered PII & confidentiality rings" },
] as const;

export default function PrintPage() {
  const handleExport = useCallback(() => window.print(), []);

  return (
    <div className={styles.deck}>
      <div className={styles.toolbar}>
        <Link href="/" className={styles.backLink}>
          ← Back to portfolio
        </Link>
        <div className={styles.toolbarActions}>
          <a
            href="/portfolio/portfolio-technique-epoch.pdf"
            download
            className={styles.backLink}
          >
            Download pre-built PDF
          </a>
          <button type="button" className={styles.exportBtn} onClick={handleExport}>
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* PAGE 1 */}
      <section className={styles.page}>
        <div>
          <header className={styles.topBar}>
            <div className={styles.brand}>
              <span className={styles.brandMark}>JB</span>
              <span className={styles.brandName}>Julien Bouix</span>
            </div>
            <span className={styles.sectionTag}>Executive Technical Brief · Dec. 2026</span>
          </header>

          <div className={styles.body}>
            <div>
              <span className={styles.kicker}>M&amp;A Execution · Strategy &amp; Ops · Agentic AI Systems</span>
              <h1 className={styles.h1}>Four years of Tech M&amp;A execution paired with audited multi-agent systems.</h1>
              <div className={styles.rule} />
              <p className={styles.lead}>
                Former Tech M&amp;A Associate at Lincoln International (10+ mandates over 4 years, EUR 1bn+ EV, 5 closed transactions).
                Between Jan. and Aug. 2026, I led the Epoch Associes R&amp;D program to test how far small-cap M&amp;A execution can be structured
                into deterministic financial pipelines, hybrid RAG and HITL controls. Since Aug. 2026, I operate as an Independent AI &amp; Strategy
                Consultant scoping a confidential agentic M&amp;A / Corporate Development workflow system for a European engineering &amp; consulting group.
              </p>
            </div>

            <div className={styles.kpiGrid}>
              <div className={styles.kpiCard}>
                <span className={styles.kpiLabel}>M&amp;A Track Record</span>
                <strong>EUR 1bn+ EV</strong>
                <p>10+ tech mandates at Lincoln International, 5 closed deals</p>
              </div>
              <div className={styles.kpiCard}>
                <span className={styles.kpiLabel}>Current Mandate</span>
                <strong>Aug. 2026+</strong>
                <p>Independent AI &amp; Strategy Consultant (European group)</p>
              </div>
              <div className={styles.kpiCard}>
                <span className={styles.kpiLabel}>Epoch R&amp;D Build</span>
                <strong>12 + 2</strong>
                <p>Sequential deal stages + 2 control layers (concluded Aug. 2026)</p>
              </div>
              <div className={styles.kpiCard}>
                <span className={styles.kpiLabel}>Data &amp; Evals</span>
                <strong>0% err</strong>
                <p>7M buyer DB, $0.002/entity cascade, 0% hallucinated SIREN</p>
              </div>
            </div>

            <div className={styles.panel}>
              <span className={styles.kicker}>Canonical Chronology &amp; Transaction Track Record</span>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Period</th>
                    <th>Role &amp; Organization</th>
                    <th>Scope, Mandates &amp; Verified Outcomes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.dateCell}>Aug. 2026 - Present</td>
                    <td className={styles.roleCell}>Independent AI &amp; Strategy Consultant</td>
                    <td>Scoping a confidential multi-module agentic M&amp;A / CorpDev workflow system for a European engineering &amp; consulting group.</td>
                  </tr>
                  <tr>
                    <td className={styles.dateCell}>Jan. 2026 - Aug. 2026</td>
                    <td className={styles.roleCell}>Founder, Epoch Associes (R&amp;D concluded Aug. 2026)</td>
                    <td>14-module M&amp;A execution architecture: 500K prospects, 7M French buyer DB from public registries, 400K comps engine, hybrid RAG and HITL cockpit.</td>
                  </tr>
                  <tr>
                    <td className={styles.dateCell}>Mar. 2022 - Jan. 2026</td>
                    <td className={styles.roleCell}>M&amp;A Associate, Global Tech · Lincoln International</td>
                    <td>10+ tech mandates over 4 years (EUR 1bn+ EV), 5 closed deals: Medadom (200M), Sciforma (250M), TopSolid (150M), Tinyclues (c.50M), Pictime (c.50M).</td>
                  </tr>
                  <tr>
                    <td className={styles.dateCell}>Jun. 2021 - Mar. 2022</td>
                    <td className={styles.roleCell}>Growth Equity / PE Analyst · Sagard</td>
                    <td>Investment evaluation and execution support across Laboratoire Destaing, Dilitrust and I-Tracing.</td>
                  </tr>
                  <tr>
                    <td className={styles.dateCell}>Mar. 2020 - Sep. 2020</td>
                    <td className={styles.roleCell}>M&amp;A Analyst Intern, Healthcare · BNP Paribas</td>
                    <td>Sell-side execution support and valuation workbooks on Inovie (EUR 1.5bn EV).</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className={styles.eduBar}>
              <strong>Education</strong>
              EDHEC Business School (2017-2021, MiM + MSc Corporate Finance) | Univ. Paris Nanterre (2015-2017, Dual Degree Applied Math &amp; Economics)
            </div>
          </div>
        </div>

        <footer className={styles.footer}>
          <span>Julien Bouix · julien@jbouix.com · Paris, France</span>
          <span>Page 1 / 4</span>
        </footer>
      </section>

      {/* PAGE 2 */}
      <section className={styles.page}>
        <div>
          <header className={styles.topBar}>
            <div className={styles.brand}>
              <span className={styles.brandMark}>JB</span>
              <span className={styles.brandName}>Julien Bouix</span>
            </div>
            <span className={styles.sectionTag}>02 · System Architecture &amp; Pipeline</span>
          </header>

          <div className={styles.body}>
            <div>
              <span className={styles.kicker}>Epoch Associes R&amp;D Architecture</span>
              <h2 className={styles.h2}>Twelve infrastructure bricks mapped to concrete M&amp;A failure modes.</h2>
              <div className={styles.rule} />
            </div>

            <div className={styles.panel}>
              <span className={styles.kicker}>12 Sequential Deal Stages + 2 Cross-Cutting Layers</span>
              <div className={styles.stageGrid}>
                {stages.map((st) => (
                  <div key={st.num} className={styles.stageBox}>
                    <div className={styles.stageTop}>
                      <span className={styles.stageNum}>{st.num}</span>
                      <span
                        className={`${styles.pill} ${
                          st.status === "live"
                            ? styles.pillLive
                            : st.status === "test"
                              ? styles.pillTest
                              : styles.pillSpec
                        }`}
                      >
                        {st.status === "live" ? "Live" : st.status === "test" ? "In Test" : "Spec"}
                      </span>
                    </div>
                    <span className={styles.stageTitle}>{st.title}</span>
                    <p className={styles.stageSub}>{st.sub}</p>
                  </div>
                ))}
              </div>
              <div className={styles.rails}>
                <div className={styles.rail}>
                  <strong>CRM Cockpit (FastAPI + HTMX)</strong>
                  <span className={`${styles.pill} ${styles.pillLive}`}>Live · Always-on</span>
                </div>
                <div className={styles.rail}>
                  <strong>Email Intelligence (LangGraph VP)</strong>
                  <span className={`${styles.pill} ${styles.pillTest}`}>In Test · No Send Ever</span>
                </div>
              </div>
            </div>

            <div className={styles.panel}>
              <span className={styles.kicker}>Key Architecture Decisions (DEC-001 to DEC-007 · Jan.-Jun. 2026)</span>
              <ul className={styles.bulletList}>
                <li><strong>DEC-001 (2026-01):</strong> Deterministic PDF/Excel extraction (Docling + openpyxl) over LLM figure generation.</li>
                <li><strong>DEC-002 (2026-01):</strong> Single OpenRouter LLM gateway; zero direct vendor SDK imports in business modules.</li>
                <li><strong>DEC-004 (2026-03):</strong> Sequential Python + Pydantic for linear pipelines; LangGraph strictly for multi-week Email VP state.</li>
                <li><strong>DEC-005 (2026-04):</strong> Direct INSEE SIRENE, INPI RNE and BODACC ingestion for a 7M-record buyer DB without Pappers.</li>
                <li><strong>DEC-007 (2026-06):</strong> Qdrant hybrid RAG (bge-m3 + BM25 + RRF + bge-reranker-v2-m3) with strict deal silos.</li>
              </ul>
            </div>
          </div>
        </div>

        <footer className={styles.footer}>
          <span>Julien Bouix · julien@jbouix.com · /portfolio/decisions</span>
          <span>Page 2 / 4</span>
        </footer>
      </section>

      {/* PAGE 3 */}
      <section className={styles.page}>
        <div>
          <header className={styles.topBar}>
            <div className={styles.brand}>
              <span className={styles.brandMark}>JB</span>
              <span className={styles.brandName}>Julien Bouix</span>
            </div>
            <span className={styles.sectionTag}>03 · Evals, Unit Economics &amp; Hybrid RAG</span>
          </header>

          <div className={styles.body}>
            <div>
              <span className={styles.kicker}>Measured Engineering Benchmarks</span>
              <h2 className={styles.h2}>99.6% unit-cost reduction, 0% hallucinated SIREN, exact numeric recall.</h2>
              <div className={styles.rule} />
            </div>

            <div className={styles.twoCol}>
              <div className={styles.panel}>
                <span className={styles.kicker}>3-Tier Entity Resolution Cascade</span>
                <h3 className={styles.h3}>$0.002 vs $0.50 per resolution</h3>
                <div className={styles.cascadeBar}>
                  <div className={styles.c1}>70% pg_trgm</div>
                  <div className={styles.c2}>28% Qwen 32B</div>
                  <div className={styles.c3}>2%</div>
                </div>
                <ul className={styles.bulletList}>
                  <li><strong>Tier 1 (70%):</strong> Postgres pg_trgm fuzzy lookup, EUR 0, &lt;50ms.</li>
                  <li><strong>Tier 2 (28%):</strong> Local Qwen 2.5 32B-AWQ on RTX 4090, vLLM guided JSON, ~$0 marginal.</li>
                  <li><strong>Tier 3 (&lt;2%):</strong> Frontier fallback validated against SIRENE before acceptance.</li>
                  <li><strong>Result:</strong> 0% hallucinated SIREN (vs ~1% / 5,000 poisoned rows/day with LLM-only).</li>
                </ul>
              </div>

              <div className={styles.panel}>
                <span className={styles.kicker}>Hybrid RAG Retrieval Stack</span>
                <h3 className={styles.h3}>Exact numbers + strict deal silos</h3>
                <ul className={styles.bulletList}>
                  <li><strong>Namespace Silos:</strong> Strict <code>deal_&#123;id&#125;_&#123;type&#125;</code> isolation in Qdrant.</li>
                  <li><strong>Hybrid Vectors:</strong> bge-m3 (1024d) dense + BM25 sparse fused with RRF.</li>
                  <li><strong>Reranker:</strong> bge-reranker-v2-m3 cross-encoder (~200-400ms latency).</li>
                  <li><strong>Schema Lock:</strong> require_citation=True on every figure or output halts.</li>
                </ul>
              </div>
            </div>

            <div className={styles.panel}>
              <span className={styles.kicker}>Naive LLM Prompt vs Audited Agentic System</span>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Workflow</th>
                    <th>Naive Prompt Failure</th>
                    <th>Audited System (Contract + Citation + HITL)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>EBITDA Adjustment</strong><br />4h -&gt; 18 min</td>
                    <td>Misreads form 2052, double-counts subsidies, zero cell coordinates.</td>
                    <td>Docling + openpyxl + Pydantic SourceCoord + Devil&apos;s Advocate + HITL review.</td>
                  </tr>
                  <tr>
                    <td><strong>Buyer Matching (7M)</strong><br />2d -&gt; 35 min</td>
                    <td>Generic national names, ~1% invented 9-digit SIRENs.</td>
                    <td>INSEE/INPI/BODACC + Neo4j director graph + guided JSON decoding (0% invented IDs).</td>
                  </tr>
                  <tr>
                    <td><strong>Dataroom Q&amp;A</strong><br />3h -&gt; 12 min</td>
                    <td>Dense-only confuses versions and fabricates unverified churn claims.</td>
                    <td>Qdrant hybrid RAG silo + citation lock + automatic &quot;not available&quot; refusal.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <footer className={styles.footer}>
          <span>Julien Bouix · julien@jbouix.com · /portfolio/case-studies/entity-resolution</span>
          <span>Page 3 / 4</span>
        </footer>
      </section>

      {/* PAGE 4 */}
      <section className={styles.page}>
        <div>
          <header className={styles.topBar}>
            <div className={styles.brand}>
              <span className={styles.brandMark}>JB</span>
              <span className={styles.brandName}>Julien Bouix</span>
            </div>
            <span className={styles.sectionTag}>04 · Governance, Valuation &amp; Advisory</span>
          </header>

          <div className={styles.body}>
            <div>
              <span className={styles.kicker}>Refusal Engineering &amp; Enterprise Deployment</span>
              <h2 className={styles.h2}>Four deliberate refusal gates, valuation triangulation and live advisory.</h2>
              <div className={styles.rule} />
            </div>

            <div className={`${styles.panel} ${styles.panelTint}`}>
              <span className={styles.kicker}>4 Deliberate Engineering Refusal Gates</span>
              <div className={styles.gatesGrid}>
                <div className={styles.gateCard}>
                  <h3 className={styles.h3}>01 · No Send Ever</h3>
                  <p>Hard invariant: no agent can transmit external communications. Banker signs off and sends manually.</p>
                </div>
                <div className={styles.gateCard}>
                  <h3 className={styles.h3}>02 · Missing-Citation Block</h3>
                  <p>Deliverable exports halt if any figure lacks a verified (file, page, cell, reliability) coordinate.</p>
                </div>
                <div className={styles.gateCard}>
                  <h3 className={styles.h3}>03 · 3-Revision Circuit Breaker</h3>
                  <p>Three failed adversarial revisions stop automated loops and escalate immediately to the banker.</p>
                </div>
                <div className={styles.gateCard}>
                  <h3 className={styles.h3}>04 · Low-Confidence Refusal</h3>
                  <p>Returns &quot;not available&quot; below calibrated confidence thresholds rather than interpolating figures.</p>
                </div>
              </div>
            </div>

            <div className={styles.panel}>
              <span className={styles.kicker}>Current Independent Advisory Mandate (Aug. 2026 - Present)</span>
              <h3 className={styles.h3}>Scoping a confidential agentic M&amp;A / CorpDev system for a European engineering &amp; consulting group</h3>
              <ul className={styles.bulletList}>
                <li><strong>Workflow Architecture:</strong> Target screening, financial extraction, synergy analysis and IC memo modules with named sign-off owners.</li>
                <li><strong>Make vs Buy &amp; Security:</strong> Sovereign data stack, deterministic parsers, model routing and strict per-deal compartmentalization.</li>
                <li><strong>Production Evals:</strong> Golden test sets, citation coverage thresholds and HITL adoption KPIs defined prior to rollout.</li>
              </ul>
            </div>

            <div className={styles.panel}>
              <span className={styles.kicker}>Contact &amp; Online Portfolio</span>
              <div className={styles.contactGrid}>
                <div className={styles.contactBox}>
                  <span>Direct Email</span>
                  <strong>julien@jbouix.com</strong>
                </div>
                <div className={styles.contactBox}>
                  <span>LinkedIn</span>
                  <strong>linkedin.com/in/julien-bouix</strong>
                </div>
                <div className={styles.contactBox}>
                  <span>GitHub</span>
                  <strong>github.com/JulienBouix1</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className={styles.footer}>
          <span>Julien Bouix · Independent AI &amp; Strategy Consultant · Ex-Lincoln International Tech M&amp;A</span>
          <span>Page 4 / 4</span>
        </footer>
      </section>
    </div>
  );
}
