"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import Link from "next/link";
import { useMemo, useState } from "react";
import { categories, templates, type TemplateCategory } from "@/data/templates";
import { getTemplateCopy } from "@/data/templates-ar";
import { getUi } from "@/lib/i18n";
import { ArrowRight, CloseIcon, SearchIcon } from "./icons";
import { useLocale } from "./locale-provider";
import { TemplateCard } from "./template-card";

type SortMode = "featured" | "az" | "newest";

interface TemplateExplorerProps {
  initialQuery?: string;
  initialCategory?: string;
  limit?: number;
  compact?: boolean;
}

export function TemplateExplorer({
  initialQuery = "",
  initialCategory = "All",
  limit,
  compact = false,
}: TemplateExplorerProps) {
  const locale = useLocale();
  const copy = getUi(locale);
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<string>(initialCategory);
  const [sort, setSort] = useState<SortMode>("featured");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    const result = templates.filter((template) => {
      if (category !== "All" && template.category !== category) return false;
      if (!normalized) return true;
      const text = getTemplateCopy(template, locale);
      return [
        template.title,
        template.category,
        copy.categories[template.category] ?? "",
        text.tagline,
        text.description,
        template.format,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalized);
    });

    return result.sort((a, b) => {
      if (sort === "az") return a.title.localeCompare(b.title, locale);
      if (sort === "newest") return b.index.localeCompare(a.index);
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return a.index.localeCompare(b.index);
    });
  }, [category, copy.categories, locale, query, sort]);

  const visible = limit ? filtered.slice(0, limit) : filtered;
  const hasFilters = Boolean(query.trim()) || category !== "All";

  const reset = () => {
    setQuery("");
    setCategory("All");
    setSort("featured");
  };

  return (
    <div className={`mh-explorer ${compact ? "mh-explorer--compact" : ""}`}>
      <div className="mh-explorer-toolbar">
        <label className="mh-search-field">
          <SearchIcon />
          <span className="sr-only">{copy.explorer.searchLabel}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={copy.explorer.placeholder}
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={copy.explorer.clearSearch}
            >
              <CloseIcon />
            </button>
          ) : null}
        </label>

        <div
          className="mh-filter-pills"
          role="group"
          aria-label={copy.explorer.filterLabel}
        >
          <button
            type="button"
            className={category === "All" ? "is-active" : undefined}
            onClick={() => setCategory("All")}
            aria-pressed={category === "All"}
          >
            {copy.explorer.all} <span>{templates.length}</span>
          </button>
          {categories.map((item: TemplateCategory) => {
            const count = templates.filter(
              (template) => template.category === item,
            ).length;
            if (!count) return null;
            return (
              <button
                key={item}
                type="button"
                className={category === item ? "is-active" : undefined}
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
              >
                {copy.categories[item] ?? item} <span>{count}</span>
              </button>
            );
          })}
        </div>

        <div className="mh-explorer-controls">
          <label className="mh-sort">
            <span className="sr-only">{copy.explorer.sortLabel}</span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortMode)}
            >
              <option value="featured">{copy.explorer.featured}</option>
              <option value="az">{copy.explorer.az}</option>
              <option value="newest">{copy.explorer.newest}</option>
            </select>
          </label>
        </div>
      </div>

      <div className="mh-explorer-meta" aria-live="polite">
        <span>
          {String(visible.length).padStart(2, "0")} {copy.explorer.showing}{" "}
          {String(filtered.length).padStart(2, "0")} {copy.explorer.directions}
        </span>
        {hasFilters ? (
          <button type="button" onClick={reset}>
            {copy.explorer.reset}
          </button>
        ) : (
          <span className="mh-explorer-hint">{copy.explorer.hint}</span>
        )}
      </div>

      {visible.length > 0 ? (
        <div className="mh-grid">
          {visible.map((template, index) => (
            <TemplateCard
              key={template.slug}
              template={template}
              index={index}
            />
          ))}
        </div>
      ) : (
        <div className="mh-empty">
          <span className="mh-eyebrow">{copy.explorer.noMatch}</span>
          <h3>{copy.explorer.emptyTitle}</h3>
          <p>{copy.explorer.emptyBody}</p>
          <button type="button" className="mh-button" onClick={reset}>
            {copy.explorer.clearFilters}
            <ArrowRight />
          </button>
        </div>
      )}

      {limit && filtered.length > limit ? (
        <div className="mh-explorer-more">
          <Link className="mh-link-arrow" href="/templates">
            {copy.explorer.openAll}
            <ArrowRight />
          </Link>
          <span>
            {filtered.length - limit} {copy.explorer.more}
          </span>
        </div>
      ) : null}
    </div>
  );
}
