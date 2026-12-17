"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "./icons";
import { useLocale } from "./locale-provider";

type IntroState = "hidden" | "open" | "leaving";

const copy = {
  en: {
    dialogLabel: "Welcome to AbdoLabs",
    brand: "Abdo Osmani",
    topMeta: "Independent studio · 2026",
    kicker: "Independent web designer & developer · Algiers, working worldwide",
    title1: "Websites that make people trust you",
    titleEm: "before they call.",
    body: "Fast, clear, bilingual websites for cafés, restaurants, clinics, clothing labels and small businesses — designed and coded from scratch.",
    facts: ["Six live concept builds", "From $400", "English & العربية"],
    button: "Enter the studio",
    hint: "or press Enter / Esc",
  },
  ar: {
    dialogLabel: "مرحبًا بك في AbdoLabs",
    brand: "عبدو عثماني",
    topMeta: "استوديو مستقل · ٢٠٢٦",
    kicker: "مصمم ومطوّر مواقع مستقل · الجزائر، أعمل حول العالم",
    title1: "مواقع تجعل الناس يثقون بك",
    titleEm: "قبل أن يتصلوا.",
    body: "مواقع سريعة وواضحة وثنائية اللغة للمقاهي والمطاعم والعيادات وعلامات الملابس والأعمال الصغيرة — مصممة ومكتوبة بالكود من الصفر.",
    facts: ["ستة نماذج حيّة", "تبدأ من 400$", "عربي & English"],
    button: "ادخل إلى الاستوديو",
    hint: "أو اضغط Enter / Esc",
  },
} as const;

const INTRO_KEY = "abdolabs-intro-seen-v2";
const AUTO_ADVANCE = 6400;
const EXIT_TIME = 800;

export function StudioIntro() {
  const pathname = usePathname();
  const locale = useLocale();
  const text = copy[locale];
  const [state, setState] = useState<IntroState>("hidden");
  const overlayRef = useRef<HTMLDivElement>(null);
  const enteredRef = useRef(false);
  const exitTimer = useRef<number | undefined>(undefined);
  const autoTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (pathname !== "/") return;

    let seen = false;
    try {
      seen = window.sessionStorage.getItem(INTRO_KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) return;

    // Deep links (for example /#contact) go straight to their section.
    if (window.location.hash) return;

    // Defer the state change so the effect itself stays free of sync setState.
    // Reduced-motion visitors still see the landing panel; it simply appears
    // without animation and waits for an explicit click instead of auto-closing.
    const timer = window.setTimeout(() => setState("open"), 0);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (state === "hidden") return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [state]);

  useEffect(() => {
    if (state !== "open") return;
    overlayRef.current?.focus({ preventScroll: true });
  }, [state]);

  useEffect(
    () => () => {
      if (exitTimer.current) window.clearTimeout(exitTimer.current);
      if (autoTimer.current) window.clearTimeout(autoTimer.current);
    },
    [],
  );

  const enter = useCallback(() => {
    if (state !== "open" || enteredRef.current) return;
    enteredRef.current = true;
    try {
      window.sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      // Storage can be blocked in strict privacy modes.
    }
    if (autoTimer.current) window.clearTimeout(autoTimer.current);
    setState("leaving");
    let reduce = false;
    try {
      reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      reduce = false;
    }
    exitTimer.current = window.setTimeout(
      () => setState("hidden"),
      reduce ? 0 : EXIT_TIME,
    );
  }, [state]);

  useEffect(() => {
    if (state !== "open") return;
    let reduce = false;
    try {
      reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      reduce = false;
    }
    if (reduce) return;
    autoTimer.current = window.setTimeout(enter, AUTO_ADVANCE);
    return () => {
      if (autoTimer.current) window.clearTimeout(autoTimer.current);
    };
  }, [state, enter]);

  useEffect(() => {
    if (state !== "open") return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter") {
        event.preventDefault();
        enter();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [state, enter]);

  if (state === "hidden") return null;

  return (
    <div
      ref={overlayRef}
      className={`si ${state === "leaving" ? "is-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={text.dialogLabel}
      aria-describedby="si-desc"
      tabIndex={-1}
    >
      <div className="si-inner">
        <div className="si-top">
          <span className="si-brand">
            {text.brand}
            <span>AbdoLabs</span>
          </span>
          <span className="si-top-meta">{text.topMeta}</span>
        </div>

        <div className="si-main">
          <span className="si-kicker">{text.kicker}</span>
          <h1 className="si-title">
            {text.title1} <em>{text.titleEm}</em>
          </h1>
          <p className="si-body" id="si-desc">
            {text.body}
          </p>
        </div>

        <div className="si-bottom">
          <ul className="si-facts">
            {text.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <div className="si-enter-wrap">
            <button type="button" className="si-enter" onClick={enter}>
              {text.button}
              <ArrowRight />
            </button>
            <span className="si-hint">{text.hint}</span>
          </div>
        </div>
      </div>

      <div className="si-progress" aria-hidden="true">
        <i />
      </div>
    </div>
  );
}
