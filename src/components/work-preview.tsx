"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { ArrowUpRight } from "./icons";

const copy: Record<
  Locale,
  {
    desktop: string;
    mobile: string;
    reload: string;
    open: string;
    frameTitle: string;
    loading: string;
    live: string;
    hint: string;
    concept: string;
    viewLabel: string;
  }
> = {
  en: {
    desktop: "Desktop",
    mobile: "Mobile",
    reload: "Reload preview",
    open: "Open full screen",
    frameTitle: "Live preview",
    loading: "Loading the live demo…",
    live: "Live preview",
    hint: "Scroll inside the frame — this is the working demo, not a screenshot.",
    concept: "Concept",
    viewLabel: "Preview size",
  },
  ar: {
    desktop: "حاسوب",
    mobile: "جوال",
    reload: "إعادة تحميل المعاينة",
    open: "افتح بملء الشاشة",
    frameTitle: "معاينة حيّة",
    loading: "جارٍ تحميل النموذج الحي…",
    live: "معاينة حيّة",
    hint: "مرّر داخل الإطار — هذا النموذج يعمل فعليًا، وليس لقطة شاشة.",
    concept: "نموذج",
    viewLabel: "حجم المعاينة",
  },
};

interface WorkPreviewProps {
  slug: string;
  title: string;
  previewUrl: string;
  demoHref: string;
  locale: Locale;
  stage: string;
}

export function WorkPreview({
  slug,
  title,
  previewUrl,
  demoHref,
  locale,
  stage,
}: WorkPreviewProps) {
  const t = copy[locale];
  const [mode, setMode] = useState<"desktop" | "mobile">("desktop");
  const [reloadKey, setReloadKey] = useState(0);
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`wc-browser ${mode === "mobile" ? "is-mobile" : ""}`}
      style={{ "--wc-stage": stage } as React.CSSProperties}
    >
      <div className="wc-toolbar">
        <div className="wc-toolbar-left">
          <span className="wc-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="wc-url">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <rect x="5" y="11" width="14" height="9" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
            <span className="wc-url-host">{previewUrl}</span>
            <span className="wc-url-path">/</span>
          </span>
          <span className="wc-concept-tag">{t.concept}</span>
        </div>

        <div className="wc-toolbar-right">
          <div
            className="wc-device-toggle"
            role="group"
            aria-label={t.viewLabel}
          >
            <button
              type="button"
              className={mode === "desktop" ? "is-active" : undefined}
              aria-pressed={mode === "desktop"}
              onClick={() => setMode("desktop")}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="12" rx="2" />
                <path d="M8 20h8M12 16v4" />
              </svg>
              <span>{t.desktop}</span>
            </button>
            <button
              type="button"
              className={mode === "mobile" ? "is-active" : undefined}
              aria-pressed={mode === "mobile"}
              onClick={() => setMode("mobile")}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <rect x="7" y="3" width="10" height="18" rx="2.4" />
                <path d="M11 18h2" />
              </svg>
              <span>{t.mobile}</span>
            </button>
          </div>

          <button
            type="button"
            className="wc-icon-btn"
            onClick={() => {
              setLoaded(false);
              setReloadKey((key) => key + 1);
            }}
            aria-label={t.reload}
            title={t.reload}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 11a8 8 0 1 0-2.3 6.3" />
              <path d="M20 4v7h-7" />
            </svg>
          </button>

          <a
            className="wc-open-btn"
            href={demoHref}
            target="_blank"
            rel="noreferrer"
          >
            {t.open}
            <ArrowUpRight />
          </a>
        </div>
      </div>

      <div className="wc-stage">
        <div
          className={`wc-frame ${mode === "mobile" ? "wc-frame--mobile" : ""}`}
        >
          <div className="wc-frame-top" aria-hidden="true">
            <span className="wc-frame-camera" />
          </div>
          {!loaded ? (
            <div className="wc-loader" role="status">
              <span className="wc-loader-dot" aria-hidden="true" />
              {t.loading}
            </div>
          ) : null}
          <iframe
            key={reloadKey}
            className="wc-iframe"
            src={`${demoHref}?embed=1`}
            title={`${t.frameTitle} — ${title} (${slug})`}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-presentation"
            allow="fullscreen; autoplay; picture-in-picture"
            loading="eager"
            onLoad={() => setLoaded(true)}
          />
        </div>
      </div>

      <div className="wc-foot">
        <span className="wc-live">
          <i aria-hidden="true" />
          {t.live}
        </span>
        <span>{t.hint}</span>
      </div>
    </div>
  );
}
