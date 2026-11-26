"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { useLocale } from "./locale-provider";

type IntroState = "hidden" | "open" | "leaving";

const copy = {
  en: {
    dialogLabel: "Welcome to AbdoLabs",
    word: "ABDOLABS",
    kicker: "Finding your direction",
  },
  ar: {
    dialogLabel: "مرحبًا بك في AbdoLabs",
    word: "عبدو لابز",
    kicker: "نبحث عن اتجاهك",
  },
} as const;

const INTRO_KEY = "abdolabs-intro-seen";
const LOAD_TIME = 2600;
const HOLD_TIME = 520;
const EXIT_TIME = 1150;

export function StudioIntro() {
  const pathname = usePathname();
  const locale = useLocale();
  const text = copy[locale];
  const [state, setState] = useState<IntroState>("hidden");
  const [progress, setProgress] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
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
    if (state !== "open") return;
    try {
      window.sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      // Storage may be unavailable in strict privacy modes.
    }
    if (autoTimer.current) window.clearTimeout(autoTimer.current);
    setState("leaving");
    exitTimer.current = window.setTimeout(() => setState("hidden"), EXIT_TIME);
  }, [state]);

  // The counter eases out across the same window the wordmark fills, so the
  // number, the bar and the letters all resolve on the reference's slow beat.
  useEffect(() => {
    if (state !== "open") return;

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / LOAD_TIME);
      const eased = 1 - Math.pow(1 - t, 2.2);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        frame = window.requestAnimationFrame(tick);
      } else {
        autoTimer.current = window.setTimeout(enter, HOLD_TIME);
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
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
      className={`mh-loader ${state === "leaving" ? "is-leaving" : ""}`}
      style={{ "--p": `${progress}%` } as CSSProperties}
      role="dialog"
      aria-modal="true"
      aria-label={text.dialogLabel}
      aria-describedby="mh-loader-status"
      tabIndex={-1}
      onClick={enter}
    >
      <div className="mh-loader-grid" aria-hidden="true" />
      <div className="mh-loader-glow" aria-hidden="true" />
      <div className="mh-loader-tiles" aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => (
          <i
            className={`mh-loader-tile mh-loader-tile--${index + 1}`}
            key={index}
          />
        ))}
      </div>

      <div className="mh-loader-center">
        <h1 className="mh-loader-word" aria-label={text.word}>
          <span className="mh-loader-word-base" aria-hidden="true">
            {text.word}
          </span>
          <span className="mh-loader-word-fill" aria-hidden="true">
            {text.word}
          </span>
        </h1>
        <p className="mh-loader-kicker">{text.kicker}</p>
        <div className="mh-loader-meter">
          <span className="mh-loader-track" aria-hidden="true">
            <i />
          </span>
          <span className="mh-loader-pct" id="mh-loader-status">
            {progress}%
          </span>
        </div>
      </div>
    </div>
  );
}
