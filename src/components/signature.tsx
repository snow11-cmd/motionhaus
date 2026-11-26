"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { useLocale } from "./locale-provider";

interface SignatureProps {
  compact?: boolean;
  className?: string;
}

const copy = {
  en: {
    label: "AbdoLabs original work, established 2026",
    meta: "Original work / Est. 2026",
  },
  ar: {
    label: "عمل أصلي من AbdoLabs، تأسس عام 2026",
    meta: "عمل أصلي / تأسس 2026",
  },
} as const;

export function Signature({ compact = false, className }: SignatureProps) {
  const locale = useLocale();
  const text = copy[locale];

  return (
    <span
      className={`mh-signature${compact ? " is-compact" : ""}${className ? ` ${className}` : ""}`}
      role="img"
      aria-label={text.label}
    >
      <span className="mh-signature-name">AbdoLabs</span>
      <span className="mh-signature-rule" aria-hidden="true" />
      <span className="mh-signature-meta">{text.meta}</span>
    </span>
  );
}
