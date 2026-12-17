/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

/*
 * Plain anchors are intentional here: these links use target="_top" so they
 * break out of the portfolio preview iframe instead of navigating inside it.
 */
/* eslint-disable @next/next/no-html-link-for-pages */

interface DemoBarProps {
  label: string;
  text: string;
  workLabel: string;
  ctaLabel: string;
}

/**
 * Concept disclosure bar shown at the top of every standalone demo.
 * Links use target="_top" so they also work when the demo is embedded in
 * the portfolio preview frame.
 */
export function DemoBar({ label, text, workLabel, ctaLabel }: DemoBarProps) {
  return (
    <div className="dm-bar">
      <span className="dm-bar-label">
        <strong>{label}</strong>
        <span>{text}</span>
      </span>
      <span className="dm-bar-links">
        <a href="/work" target="_top">
          {workLabel}
        </a>
        <a href="/#contact" target="_top">
          {ctaLabel} ↗
        </a>
      </span>
    </div>
  );
}

interface DemoOutroProps {
  kicker: string;
  title1: string;
  titleEm: string;
  body: string;
  ctaLabel: string;
  workLabel: string;
  note: string;
  extraLink?: { href: string; label: string };
}

/**
 * Closing panel at the bottom of a demo. Kept inside the demo document so
 * the preview frame ends on a clear, honest call to action.
 */
export function DemoOutro({
  kicker,
  title1,
  titleEm,
  body,
  ctaLabel,
  workLabel,
  note,
  extraLink,
}: DemoOutroProps) {
  return (
    <section className="dm-outro">
      <div className="dm-wrap dm-outro-inner">
        <div className="dm-outro-main">
          <span className="dm-outro-kicker">{kicker}</span>
          <h2 className="dm-outro-title">
            {title1} <em>{titleEm}</em>
          </h2>
        </div>
        <div className="dm-outro-side">
          <p>{body}</p>
          <div className="dm-actions">
            <a className="dm-btn" href="/#contact" target="_top">
              {ctaLabel} ↗
            </a>
            <a
              className="dm-btn dm-btn--outline-light"
              href="/work"
              target="_top"
            >
              {workLabel}
            </a>
          </div>
          {extraLink ? (
            <a
              className="dm-outro-extra"
              href={extraLink.href}
              target="_top"
            >
              {extraLink.label} ↗
            </a>
          ) : null}
          <span className="dm-outro-note">{note}</span>
        </div>
      </div>
    </section>
  );
}
