"use client";

import { startTransition, useState } from "react";

import { showcaseSlides } from "@/lib/site-content";
import { useLangStore } from "@/store/lang-store";
import type { Lang } from "@/store/lang-store";

import styles from "./PitchShowcase.module.css";

function CoverSlide({ lang }: { lang: Lang }) {
  return (
    <div className={styles.slideContent}>
      <div className={styles.coverLayout}>
        <span className={styles.micro}>
          {lang === "fr" ? "STRICTEMENT CONFIDENTIEL" : "STRICTLY CONFIDENTIAL"}
        </span>
        <h3 className={styles.coverTitle}>
          {lang === "fr" ? "PROJET ATLAS" : "PROJECT ATLAS"}
        </h3>
        <p className={styles.coverSub}>
          {lang === "fr"
            ? "Présentation confidentielle · Levage et services industriels (Sud-Ouest France)"
            : "Confidential Pitch · Heavy lifting & industrial services (Southwest France)"}
        </p>
        <div className={styles.coverFooter}>
          <span>
            {lang === "fr"
              ? "ARCHIVE R&D EPOCH · PARIS"
              : "EPOCH R&D ARCHIVE · PARIS"}
          </span>
          <span>01</span>
        </div>
      </div>
    </div>
  );
}

function CompsSlide({ lang }: { lang: Lang }) {
  const comps = [
    { target: "MARTIN LEVAGE", buyer: "Foselev", region: "Occitanie", year: "2025" },
    { target: "STL", buyer: "Foselev", region: "Pas-de-Calais", year: "2024" },
    { target: "Bour", buyer: "Noblet", region: "Île-de-France", year: "2024" },
    { target: "BETKA", buyer: "Foselev", region: "Savoie", year: "2023" },
    { target: "SISE", buyer: "Foselev", region: "Nord", year: "2023" },
    { target: "SE Levage", buyer: "Mediaco", region: "Haute-Savoie", year: "2020" },
  ];

  return (
    <div className={styles.slideContent}>
      <span className={styles.micro}>
        {lang === "fr"
          ? "Transactions comparables · Levage France, 2020-2025"
          : "Comparable transactions · French heavy lifting, 2020-2025"}
      </span>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{lang === "fr" ? "Cible" : "Target"}</th>
              <th>{lang === "fr" ? "Acquéreur" : "Acquirer"}</th>
              <th>{lang === "fr" ? "Région" : "Region"}</th>
              <th>{lang === "fr" ? "Année" : "Year"}</th>
            </tr>
          </thead>
          <tbody>
            {comps.map((row) => (
              <tr key={row.target}>
                <td className={styles.cellBold}>{row.target}</td>
                <td className={styles.cellGold}>{row.buyer}</td>
                <td>{row.region}</td>
                <td>{row.year}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.tableFootnote}>
        {lang === "fr"
          ? "Exemple synthétique issu de transactions publiques. Fourchette illustrative non opposable."
          : "Synthetic case grounded in public transactions. Illustrative benchmark range only."}
      </p>
    </div>
  );
}

function ValoSlide({ lang }: { lang: Lang }) {
  const ranges =
    lang === "fr"
      ? [
          {
            label: "Standalone",
            value: "2,7 M€",
            multiple: "4.0x EBITDA · 0.7x CA",
            note: "Sortie financière conservatrice",
          },
          {
            label: "Marché",
            value: "3,7 M€",
            multiple: "5.5x EBITDA · 0.9x CA",
            note: "Médiane des comps small-cap récentes",
            highlight: true,
          },
          {
            label: "Premium",
            value: "5,3 M€",
            multiple: "8.0x EBITDA · 1.3x CA",
            note: "Build-up stratégique, acquéreur régional",
          },
        ]
      : [
          {
            label: "Standalone",
            value: "EUR 2.7M",
            multiple: "4.0x EBITDA · 0.7x Rev",
            note: "Conservative financial exit",
          },
          {
            label: "Market",
            value: "EUR 3.7M",
            multiple: "5.5x EBITDA · 0.9x Rev",
            note: "Recent small-cap comps median",
            highlight: true,
          },
          {
            label: "Strategic",
            value: "EUR 5.3M",
            multiple: "8.0x EBITDA · 1.3x Rev",
            note: "Regional industrial build-up",
          },
        ];

  return (
    <div className={styles.slideContent}>
      <span className={styles.micro}>
        {lang === "fr"
          ? "Fourchette de valorisation · Cible CA ~4 M€ / EBITDA ~670 K€"
          : "Valuation range · Target Rev ~EUR 4M / EBITDA ~EUR 670K"}
      </span>
      <div className={styles.valoGrid}>
        {ranges.map((r) => (
          <div
            key={r.label}
            className={`${styles.valoCard} ${r.highlight ? styles.valoCardHighlight : ""}`}
          >
            <span className={styles.valoLabel}>{r.label}</span>
            <strong className={styles.valoValue}>{r.value}</strong>
            <span className={styles.valoMultiple}>{r.multiple}</span>
            <p>{r.note}</p>
          </div>
        ))}
      </div>
      <div className={styles.footballField}>
        <div className={styles.ffTrack}>
          <div className={styles.ffBar} style={{ left: "10%", width: "80%" }}>
            <span className={styles.ffMarker} style={{ left: "0%" }} />
            <span className={styles.ffMarker} style={{ left: "40%" }} />
            <span className={styles.ffMarker} style={{ left: "100%" }} />
          </div>
        </div>
        <div className={styles.ffLabels}>
          <span>{lang === "fr" ? "2,7 M€" : "EUR 2.7M"}</span>
          <span>{lang === "fr" ? "3,7 M€" : "EUR 3.7M"}</span>
          <span>{lang === "fr" ? "5,3 M€" : "EUR 5.3M"}</span>
        </div>
      </div>
    </div>
  );
}

function BuyersSlide({ lang }: { lang: Lang }) {
  const buyers =
    lang === "fr"
      ? [
          {
            name: "Foselev Group",
            type: "Consolidateur levage",
            rationale: "7 build-ups 2023-25 (STL, BETKA, SISE, MARTIN LEVAGE), maillage Sud-Ouest à compléter",
            prio: 3,
          },
          {
            name: "Mediaco Groupe",
            type: "#1 levage FR",
            rationale: "Ex-Altéad levage post-2019, agence Occitanie à renforcer sur le transport exceptionnel",
            prio: 3,
          },
          {
            name: "Capelle Transports",
            type: "#1 transport exceptionnel",
            rationale: "Ex-Altéad transport, recherche une capacité levage intégrée (synergie verticale directe)",
            prio: 2,
          },
          {
            name: "Daher Industrial Services",
            type: "Aéro & industrie (Toulouse)",
            rationale: "Post-acquisition AAA (2023, 270 M€), besoin de levage AOG pour sites Airbus Sud-Ouest",
            prio: 2,
          },
          {
            name: "Ponticelli Frères",
            type: "Levage + piping nucléaire",
            rationale: "Exposition Lacq / Golfech, bolt-on levage pour maintenance industrielle lourde",
            prio: 2,
          },
          {
            name: "Fayat Industries",
            type: "Groupe Gironde / BTP",
            rationale: "Siège Bordeaux, filiale ADC Fayat (ponts roulants), synergie géographique et flotte",
            prio: 1,
          },
        ]
      : [
          {
            name: "Foselev Group",
            type: "Lifting consolidator",
            rationale: "7 build-ups 2023-25 (STL, BETKA, SISE, MARTIN LEVAGE), Southwest coverage gap",
            prio: 3,
          },
          {
            name: "Mediaco Groupe",
            type: "#1 FR heavy lifting",
            rationale: "Post-2019 Altead lifting carve-out, scaling Occitanie heavy-haul footprint",
            prio: 3,
          },
          {
            name: "Capelle Transports",
            type: "#1 oversize transport",
            rationale: "Ex-Altead transport, seeking captive lifting capacity for turnkey industrial moves",
            prio: 2,
          },
          {
            name: "Daher Industrial Services",
            type: "Aero & industry (Toulouse)",
            rationale: "Post-AAA deal (2023, EUR 270M), AOG lifting needs across Airbus Southwest sites",
            prio: 2,
          },
          {
            name: "Ponticelli Frères",
            type: "Lifting & nuclear piping",
            rationale: "Lacq / Golfech exposure, bolt-on crane fleet for heavy industrial maintenance",
            prio: 2,
          },
          {
            name: "Fayat Industries",
            type: "Gironde industrial group",
            rationale: "Bordeaux HQ, ADC Fayat overhead cranes subsidiary, regional & fleet synergies",
            prio: 1,
          },
        ];

  return (
    <div className={styles.slideContent}>
      <span className={styles.micro}>
        {lang === "fr"
          ? "Short-list stratégique · Matching hyper-niche sur 7M d'entités indexées"
          : "Strategic shortlist · Hyper-niche matching across 7M indexed entities"}
      </span>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{lang === "fr" ? "Acquéreur" : "Buyer"}</th>
              <th>{lang === "fr" ? "Positionnement" : "Positioning"}</th>
              <th>{lang === "fr" ? "Logique industrielle" : "Rationale"}</th>
              <th>{lang === "fr" ? "Priorité" : "Priority"}</th>
            </tr>
          </thead>
          <tbody>
            {buyers.map((row) => (
              <tr key={row.name}>
                <td className={styles.cellBold}>{row.name}</td>
                <td>{row.type}</td>
                <td>{row.rationale}</td>
                <td className={styles.cellGold}>{"★".repeat(row.prio)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const slideComponents: Record<string, React.FC<{ lang: Lang }>> = {
  cover: CoverSlide,
  comps: CompsSlide,
  valo: ValoSlide,
  buyers: BuyersSlide,
};

export function PitchShowcase() {
  const lang = useLangStore((s) => s.lang);
  const [activeId, setActiveId] = useState("valo");
  const ActiveSlide = slideComponents[activeId] ?? ValoSlide;
  const tabCopy: Record<string, { label: string; title: string }> =
    lang === "fr"
      ? {
          cover: { label: "Page 01", title: "Couverture" },
          comps: { label: "Page 15", title: "Transactions comparables" },
          valo: { label: "Page 16", title: "Fourchette de valorisation" },
          buyers: { label: "Page 20", title: "Short-list acquéreurs" },
        }
      : Object.fromEntries(
          showcaseSlides.map((slide) => [
            slide.id,
            { label: slide.label, title: slide.title },
          ])
        );

  return (
    <div className={styles.shell}>
      <div className={styles.tabs}>
        {showcaseSlides.map((slide) => (
          <button
            key={slide.id}
            type="button"
            className={`${styles.tab} ${activeId === slide.id ? styles.tabActive : ""}`}
            onClick={() => startTransition(() => setActiveId(slide.id))}
          >
            <span>{tabCopy[slide.id].label}</span>
            <strong>{tabCopy[slide.id].title}</strong>
          </button>
        ))}
      </div>

      <div className={styles.preview}>
        <div className={styles.previewChrome}>
          <div className={styles.chromeDots}>
            <i />
            <i />
            <i />
          </div>
          <span>
            {lang === "fr"
              ? "pitch_atlas.pdf · 24 pages (HTML -> Playwright PDF)"
              : "pitch_atlas.pdf · 24 pages (HTML -> Playwright PDF)"}
          </span>
        </div>

        <ActiveSlide lang={lang} />

        <div className={styles.previewFooter}>
          <span className={styles.badge}>
            {lang === "fr" ? "Rendu HTML -> PDF audité" : "Audited HTML -> PDF render"}
          </span>
          <span className={styles.footerNote}>
            {lang === "fr"
              ? "Cas synthétique · Données de démonstration"
              : "Synthetic case · Demonstration dataset"}
          </span>
        </div>
      </div>
    </div>
  );
}
