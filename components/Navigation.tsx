"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import type { NavSection } from "@/lib/site-content";
import { useLangStore } from "@/store/lang-store";
import { useUIStore } from "@/store/ui-store";

import styles from "./Navigation.module.css";

type NavigationProps = {
  sections?: NavSection[];
};

export function Navigation({ sections = [] }: NavigationProps) {
  const activeSection = useUIStore((s) => s.activeSection);
  const { lang, setLang, toggleLang } = useLangStore();
  const pathname = usePathname();
  const isOperator = pathname.endsWith("/operator");
  const isDecisions = pathname.includes("/decisions");
  const isEntityResolution = pathname.includes("/entity-resolution");
  const isHome = !isOperator && !isDecisions && !isEntityResolution;
  const [scrolled, setScrolled] = useState(false);
  const shellRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get("lang");
    if (qLang === "fr" || qLang === "en") {
      setLang(qLang);
    }
  }, [setLang]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleToggleLang = () => {
    const next = lang === "en" ? "fr" : "en";
    toggleLang();
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", next);
      window.history.replaceState({}, "", url.toString());
    }
  };

  return (
    <header
      ref={shellRef}
      className={`${styles.shell} ${scrolled ? styles.scrolled : ""}`}
    >
      <div className={styles.inner}>
        {sections.length > 0 ? (
          <a className={styles.brand} href="#top">
            <span className={styles.brandMark}>EA</span>
            <span className={styles.brandName}>Epoch Associés</span>
          </a>
        ) : (
          <Link className={styles.brand} href="/">
            <span className={styles.brandMark}>EA</span>
            <span className={styles.brandName}>Epoch Associés</span>
          </Link>
        )}

        <nav className={styles.nav} aria-label="Main navigation">
          {sections.length > 0 ? (
            sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={activeSection === s.id ? styles.active : undefined}
              >
                {s.label}
              </a>
            ))
          ) : (
            <>
              <Link href="/" className={isHome ? styles.active : undefined}>
                {lang === "fr" ? "Portfolio" : "Portfolio"}
              </Link>
              <Link
                href="/decisions"
                className={isDecisions ? styles.active : undefined}
              >
                {lang === "fr" ? "Décisions" : "Decisions"}
              </Link>
              <Link
                href="/case-studies/entity-resolution"
                className={isEntityResolution ? styles.active : undefined}
              >
                {lang === "fr" ? "Entity Resolution" : "Entity Resolution"}
              </Link>
            </>
          )}
        </nav>

        <div className={styles.controls}>
          <div
            className={styles.audienceGroup}
            role="group"
            aria-label={lang === "fr" ? "Audience" : "Audience"}
          >
            <Link
              href="/"
              className={`${styles.audienceBtn} ${isHome ? styles.audienceActive : ""}`}
              aria-current={isHome ? "page" : undefined}
            >
              M&amp;A
            </Link>
            <Link
              href="/operator"
              className={`${styles.audienceBtn} ${isOperator ? styles.audienceActive : ""}`}
              aria-current={isOperator ? "page" : undefined}
            >
              {lang === "fr" ? "Opérateur" : "Operator"}
            </Link>
          </div>
          <button
            className={styles.langToggle}
            type="button"
            onClick={handleToggleLang}
            aria-label={`Switch to ${lang === "fr" ? "English" : "French"}`}
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>
        </div>
      </div>
    </header>
  );
}
