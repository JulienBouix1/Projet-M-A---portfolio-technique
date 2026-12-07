"use client";

import Link from "next/link";

import { Navigation } from "@/components/Navigation";
import { useLangStore } from "@/store/lang-store";

import styles from "./page.module.css";

export function EntityResolutionContent() {
  const lang = useLangStore((s) => s.lang);
  const isFR = lang === "fr";

  return (
    <div className={styles.page}>
      <Navigation />
      <main>
        <header className={styles.header}>
          <div className={styles.inner}>
            <Link href="/" className={styles.back}>
              {isFR ? "← Retour au portfolio" : "← Back to portfolio"}
            </Link>
            <div>
              <span className={styles.tag}>
                {isFR ? "Étude de cas · Ingénierie" : "Case study · Engineering"}
              </span>
            </div>
            <h1 className={styles.title}>
              {isFR
                ? "Résoudre 500 000 entités d'entreprises françaises par jour à coût marginal quasi nul."
                : "Resolving 500,000 French company entities per day at near-zero marginal API cost."}
            </h1>
            <p className={styles.lede}>
              {isFR
                ? "C'est le travail d'infrastructure qui rend le reste du système fiable. L'architecture repose sur une cascade à 3 niveaux : matching déterministe d'abord, inférence locale ensuite, modèle frontier uniquement en dernier recours."
                : "This is the infrastructure work that makes the rest of the system possible. The architecture is a 3-tier cascade: deterministic matching first, local inference second, frontier model only as a last resort."}
            </p>
            <dl className={styles.metaGrid}>
              <div>
                <dt>{isFR ? "Volume" : "Scale"}</dt>
                <dd>{isFR ? "~500K entités candidates / jour" : "~500K candidate entities / day"}</dd>
              </div>
              <div>
                <dt>{isFR ? "Coût (approche naïve)" : "Cost (naive)"}</dt>
                <dd>{isFR ? "~250 K$ / jour via API frontier" : "~$250K / day via frontier API"}</dd>
              </div>
              <div>
                <dt>{isFR ? "Coût (cascade 3 niveaux)" : "Cost (3-tier cascade)"}</dt>
                <dd>{isFR ? "~0,002 $ / résolution (99,6 % d'économie)" : "~$0.002 / resolution (99.6% cut)"}</dd>
              </div>
              <div>
                <dt>{isFR ? "Résolu au niveau 1" : "Resolved @ Tier 1"}</dt>
                <dd>~70% (0 EUR)</dd>
              </div>
              <div>
                <dt>{isFR ? "Escalade niveau 3" : "Escalation to Tier 3"}</dt>
                <dd>&lt;2%</dd>
              </div>
              <div>
                <dt>{isFR ? "SIREN hallucinés" : "Hallucinated SIREN"}</dt>
                <dd>{isFR ? "0 % (structurel)" : "0% (structural)"}</dd>
              </div>
            </dl>
          </div>
        </header>

        <section className={styles.section}>
          <div className={styles.inner}>
            <span className={styles.sectionTag}>{isFR ? "Le problème" : "The problem"}</span>
            <h2 className={styles.h2}>
              {isFR
                ? "Une même entreprise, quinze graphies, dix portails différents."
                : "Same company, fifteen different spellings, ten different portals."}
            </h2>
            <p>
              {isFR
                ? "Le sourcing M&A small-cap impose d'ingérer plus de 10 portails (BPI, Fusacq, CessionPME, Michel Simond et autres), chacun avec des intitulés libres. Une même société apparaît sous « Plomberie Dupont », « Plomberie Dupont SAS », « Ets Dupont Père & Fils » ou « Dupont - Plombier Lyon 69 ». Sans résolution fiable, les doublons polluent les scores et les enrichissements."
                : "Small-cap M&A sourcing ingests 10+ deal portals (BPI, Fusacq, CessionPME, Michel Simond and others), each using freeform descriptions. One company appears as \"Plomberie Dupont\", \"Plomberie Dupont SAS\", \"Ets Dupont Pere & Fils\", or \"Dupont - Plombier Lyon 69\". Left unresolved, duplicates pollute downstream scoring and enrichment."}
            </p>
            <p>
              {isFR
                ? "La résolution consiste à relier chaque libellé candidat à une fiche SIRENE canonique (registre national INSEE), complétée par INPI RNE et BODACC, avant toute escalade vers une revue humaine."
                : "Resolution maps every candidate string to a canonical SIRENE record (the French national business register), cross-checked against INPI RNE and BODACC before escalating unresolved edge cases to human review."}
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <span className={styles.sectionTag}>
              {isFR ? "L'approche naïve" : "The naive approach"}
            </span>
            <h2 className={styles.h2}>
              {isFR
                ? "Résolution tout-LLM : 250 K$/jour et des identifiants inventés."
                : "LLM-only resolution: $250K/day, and hallucinated IDs."}
            </h2>
            <p>
              {isFR
                ? "Demander directement à un modèle frontier de renvoyer un SIREN à partir d'un nom fonctionne sur un échantillon jouet mais casse en production sur trois axes :"
                : "Prompting a frontier model to return a SIREN from a company name works on a toy sample and fails at scale for three compounding reasons:"}
            </p>
            <ul className={styles.list}>
              <li>
                <strong>{isFR ? "Coût." : "Cost."}</strong>{" "}
                {isFR
                  ? "À environ 0,50 $ par résolution sur un modèle frontier, traiter 500K entités par jour dépasse six chiffres dès la première semaine."
                  : "At roughly $0.50 per resolution on a frontier API, 500K daily entities reaches six figures per day before week one ends."}
              </li>
              <li>
                <strong>{isFR ? "Latence." : "Latency."}</strong>{" "}
                {isFR
                  ? "Chaque appel prend 1 à 3 secondes : en série cela représente ~10 jours, et en parallèle les quotas API bloquent en quelques minutes."
                  : "Each call takes 1 to 3 seconds: serial runs take ~10 days and parallel runs hit rate limits within minutes."}
              </li>
              <li>
                <strong>{isFR ? "Fiabilité." : "Accuracy."}</strong>{" "}
                {isFR
                  ? "Les modèles frontier hallucinent des numéros SIREN inexistants. Même à 99 % de précision, 1 % d'erreur sur 500K fiches représente 5 000 dossiers corrompus par jour."
                  : "Frontier models hallucinate non-existent SIREN numbers. Even at 99% accuracy, 1% hallucination on 500K entities yields 5,000 poisoned records per day."}
              </li>
            </ul>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <span className={styles.sectionTag}>{isFR ? "Architecture" : "Architecture"}</span>
            <h2 className={styles.h2}>
              {isFR
                ? "Trois niveaux. Chacun ne se déclenche que si le précédent échoue."
                : "Three tiers. Each one fires only if the previous fails."}
            </h2>
            <div className={styles.tierGrid}>
              <article className={styles.tier}>
                <span className={styles.tierBadge}>{isFR ? "Niveau 1" : "Tier 1"}</span>
                <h3>{isFR ? "Matching flou déterministe" : "Deterministic fuzzy match"}</h3>
                <p className={styles.tierLine}>
                  {isFR ? "~70 % résolus · 0 EUR · <50 ms" : "~70% resolved · EUR 0 · <50ms"}
                </p>
                <ul>
                  <li>
                    {isFR
                      ? "Normalisation stricte des chaînes (formes juridiques, accents, espaces, ville et code postal)."
                      : "Normalize strings (legal forms, accents, whitespace, trailing city and postal hints)."}
                  </li>
                  <li>
                    {isFR
                      ? "Recherche indexée PostgreSQL sur 4M+ fiches SIRENE via "
                      : "Indexed PostgreSQL probe across 4M+ SIRENE records using "}
                    <code>pg_trgm</code>.
                  </li>
                  <li>
                    {isFR
                      ? "Validation immédiate si similarité >= 0,92 et concordance forme juridique ou code postal."
                      : "Accept when similarity >= 0.92 and legal-form or postal-code tie-breaker matches."}
                  </li>
                </ul>
              </article>

              <article className={styles.tier}>
                <span className={styles.tierBadge}>{isFR ? "Niveau 2" : "Tier 2"}</span>
                <h3>Local Qwen 2.5 32B-AWQ (vLLM)</h3>
                <p className={styles.tierLine}>
                  {isFR
                    ? "~28 % résolus · ~0 $ marginal · ~600 ms"
                    : "~28% resolved · ~$0 marginal · ~600ms"}
                </p>
                <ul>
                  <li>
                    {isFR
                      ? "Shortlist top-10 SIRENE par similarité trigramme et embedding sectoriel."
                      : "Top-10 candidate retrieval via pg_trgm + sector embedding similarity."}
                  </li>
                  <li>
                    {isFR
                      ? "Qwen 32B-AWQ (~18 Go VRAM sur RTX 4090) choisit parmi les 10 candidats ou renvoie "
                      : "Qwen 32B-AWQ (~18GB VRAM on RTX 4090) picks from the 10 candidates or returns "}
                    <code>none</code>.
                  </li>
                  <li>
                    {isFR
                      ? "Décodage JSON contraint vLLM : impossible de retourner un SIREN absent de la shortlist."
                      : "Constrained JSON via vLLM guided decoding: structurally impossible to invent a SIREN outside the shortlist."}
                  </li>
                </ul>
              </article>

              <article className={styles.tier}>
                <span className={styles.tierBadge}>{isFR ? "Niveau 3" : "Tier 3"}</span>
                <h3>{isFR ? "Modèle frontier via passerelle" : "Frontier model via gateway"}</h3>
                <p className={styles.tierLine}>
                  {isFR
                    ? "<2 % résolus · 0,50 $ / appel · ~2,5 s"
                    : "<2% resolved · $0.50 / call · ~2.5s"}
                </p>
                <ul>
                  <li>
                    {isFR
                      ? "Réservé aux cas ambigus où Qwen renvoie none ou une confiance sous le seuil calibré."
                      : "Reserved for ambiguous cases where Qwen returns none or low calibrated confidence."}
                  </li>
                  <li>
                    {isFR
                      ? "Contexte enrichi (LinkedIn, BODACC, extraits web via Kimi 2.5) validé contre SIRENE."
                      : "Expanded context (LinkedIn, BODACC, web snippets via Kimi 2.5) validated back against SIRENE."}
                  </li>
                  <li>
                    {isFR
                      ? "En cas d'échec, bascule en file HITL pour arbitrage humain."
                      : "Unresolved cases route directly to the HITL queue for human adjudication."}
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <span className={styles.sectionTag}>{isFR ? "Chiffres" : "Benchmarks"}</span>
            <h2 className={styles.h2}>
              {isFR
                ? "Ce que la cascade change concrètement."
                : "What the cascade actually buys us."}
            </h2>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>{isFR ? "Dimension" : "Dimension"}</th>
                    <th>{isFR ? "Tout-LLM" : "LLM-only"}</th>
                    <th>{isFR ? "Cascade 3 niveaux" : "3-Tier Cascade"}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{isFR ? "Coût par résolution" : "Cost per resolution"}</td>
                    <td>~$0.50</td>
                    <td>~$0.002 ({isFR ? "pondéré" : "blended"})</td>
                  </tr>
                  <tr>
                    <td>{isFR ? "Coût quotidien @ 500K" : "Daily cost @ 500K"}</td>
                    <td>~$250,000</td>
                    <td>~$1,000</td>
                  </tr>
                  <tr>
                    <td>{isFR ? "Latence P50" : "P50 latency"}</td>
                    <td>~1.8s</td>
                    <td>~45ms</td>
                  </tr>
                  <tr>
                    <td>{isFR ? "Latence P99" : "P99 latency"}</td>
                    <td>~4.0s</td>
                    <td>~4.2s ({isFR ? "si niveau 3 déclenché" : "when Tier 3 fires"})</td>
                  </tr>
                  <tr>
                    <td>{isFR ? "SIREN hallucinés" : "Hallucinated IDs"}</td>
                    <td>{isFR ? "~1 % des sorties" : "~1% of outputs"}</td>
                    <td>
                      {isFR
                        ? "0 % (décodage contraint + contrôle registre)"
                        : "0% (guided decoding + register check)"}
                    </td>
                  </tr>
                  <tr>
                    <td>{isFR ? "Plafond de débit" : "Throughput ceiling"}</td>
                    <td>{isFR ? "Quotas API" : "API rate limits"}</td>
                    <td>{isFR ? "Index Postgres + batch GPU" : "Postgres index + GPU batch"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              {isFR
                ? "Le chiffre le plus important n'est pas la réduction de coût de 99,6 %, mais le passage à zéro identifiant halluciné. Les niveaux 1 et 2 ne peuvent pas, par construction, renvoyer un SIREN inexistant, et le niveau 3 est systématiquement vérifié contre le registre SIRENE avant acceptation."
                : "The headline metric is not just the 99.6% cost reduction, it is driving hallucinated IDs to zero. Tiers 1 and 2 structurally cannot emit a non-existent SIREN, and Tier 3 output is validated against SIRENE before acceptance."}
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <span className={styles.sectionTag}>{isFR ? "Arbitrages" : "Trade-offs"}</span>
            <h2 className={styles.h2}>
              {isFR
                ? "Ce que nous assumons et pourquoi ce modèle se généralise."
                : "Accepted trade-offs and why this pattern generalizes."}
            </h2>
            <ul className={styles.list}>
              <li>
                <strong>
                  {isFR
                    ? "Pas de découverte d'entités absentes du registre."
                    : "No discovery of unregistered entities."}
                </strong>{" "}
                {isFR
                  ? "Une société créée la veille hors miroir SIRENE remonte en HITL. C'est le comportement attendu : une cible M&A a plusieurs années d'existence."
                  : "A company incorporated yesterday outside the SIRENE mirror routes to HITL. That is the right invariant for M&A targets."}
              </li>
              <li>
                <strong>
                  {isFR
                    ? "Dépendance à la qualité du rappel top-10."
                    : "Tier 2 depends on top-10 recall."}
                </strong>{" "}
                {isFR
                  ? "Les seuils trigramme privilégient le rappel plutôt que la précision au stade du pré-filtrage afin de ne pas manquer la bonne fiche."
                  : "Similarity thresholds are calibrated for recall over precision so the true record stays inside the shortlist."}
              </li>
              <li>
                <strong>
                  {isFR
                    ? "Pattern transverse à tout le système."
                    : "Generalizes across batch agent workloads."}
                </strong>{" "}
                {isFR
                  ? "Même logique partout : déterministe d'abord, local ensuite, frontier uniquement quand le raisonnement le justifie (classification documentaire, retraitements financiers, scoring acquéreurs)."
                  : "The exact same cascade applies to document classification (rules -> Qwen -> frontier), financial restatements (rules -> Qwen -> HITL), and buyer scoring (SQL -> Qwen -> reranker)."}
              </li>
            </ul>
          </div>
        </section>

        <footer className={styles.footer}>
          <div className={styles.inner}>
            <Link href="/" className={styles.back}>
              {isFR ? "← Retour au portfolio" : "← Back to portfolio"}
            </Link>
            <Link href="/decisions" className={styles.nextLink}>
              {isFR ? "Journal des décisions →" : "Architecture decisions log →"}
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
