"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { templates } from "@/data/templates";
import { getTemplateCopy } from "@/data/templates-ar";
import { getUi } from "@/lib/i18n";
import { CloseIcon, SearchIcon } from "./icons";
import { useLocale } from "./locale-provider";

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const router = useRouter();
  const locale = useLocale();
  const copy = getUi(locale);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const matches = (template: (typeof templates)[number]) => {
      const text = getTemplateCopy(template, locale);
      return [
        template.title,
        template.category,
        text.tagline,
        text.description,
        template.format,
        template.status,
        copy.categories[template.category] ?? "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalized);
    };

    if (!normalized) return templates.slice(0, 5);
    return templates.filter(matches).slice(0, 7);
  }, [copy.categories, locale, query]);

  if (!open) return null;

  const openFirst = () => {
    if (!results[0]) return;
    onClose();
    router.push(`/templates/${results[0].slug}`);
  };

  return (
    <div
      className="mh-search-overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="mh-search-panel"
        role="dialog"
        aria-modal="true"
        aria-label={copy.search.title}
      >
        <div className="mh-search-head">
          <SearchIcon className="mh-search-icon" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") openFirst();
            }}
            placeholder={copy.search.placeholder}
            aria-label={copy.search.inputLabel}
          />
          <button
            type="button"
            className="mh-icon-button"
            onClick={onClose}
            aria-label={copy.search.close}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="mh-search-body">
          <div className="mh-search-label">
            <span>{query ? copy.search.results : copy.search.start}</span>
            <span>{results.length.toString().padStart(2, "0")}</span>
          </div>

          {results.length > 0 ? (
            <ul className="mh-search-results">
              {results.map((template) => (
                <li key={template.slug}>
                  <Link
                    href={`/templates/${template.slug}`}
                    onClick={onClose}
                    className="mh-search-result"
                  >
                    <span className="mh-search-result-index">
                      {template.index}
                    </span>
                    <span className="mh-search-result-main">
                      <strong>{template.title}</strong>
                      <span>{getTemplateCopy(template, locale).tagline}</span>
                    </span>
                    <span className="mh-search-result-meta">
                      {copy.categories[template.category] ?? template.category}
                      <span
                        className={`mh-dot ${
                          template.status === "free"
                            ? "is-live"
                            : template.status === "studio"
                              ? "is-studio"
                              : ""
                        }`}
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mh-search-empty">
              <p>
                {copy.search.empty} “{query}”.
              </p>
              <button type="button" onClick={() => setQuery("")}>
                {copy.search.clear}
              </button>
            </div>
          )}
        </div>

        <div className="mh-search-foot">
          <span>{copy.search.enter}</span>
          <span>
            <kbd>Esc</kbd> {copy.search.escape}
          </span>
        </div>
      </div>
    </div>
  );
}
