"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Template } from "@/data/templates";
import { getTemplateCopy, getTemplateFormat } from "@/data/templates-ar";
import { getUi } from "@/lib/i18n";
import { FavoriteButton } from "./favorite-button";
import { ArrowUpRight } from "./icons";
import { useLocale } from "./locale-provider";
import { Signature } from "./signature";

interface TemplateCardProps {
  template: Template;
  index?: number;
  priority?: boolean;
}

export function TemplateCard({
  template,
  index = 0,
  priority = false,
}: TemplateCardProps) {
  const locale = useLocale();
  const copy = getUi(locale);
  const text = getTemplateCopy(template, locale);
  const revealStyle = {
    "--delay": `${(index % 4) * 0.06}s`,
    "--accent": template.accent,
  } as CSSProperties;
  const badge =
    template.status === "free"
      ? { className: "is-free", label: copy.card.openLicense }
      : template.status === "studio"
        ? { className: "is-studio", label: copy.card.studio }
        : { className: "is-concept", label: copy.card.concept };
  const accessLabel =
    template.status === "concept"
      ? copy.card.inDevelopment
      : copy.card.previewOnly;
  const category = copy.categories[template.category] ?? template.category;

  return (
    <article className="mh-card" data-reveal style={revealStyle}>
      <div className="mh-card-frame">
        <div className="mh-card-chrome">
          <span className="mh-card-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="mh-card-path">
            {template.title.toLowerCase()} / {copy.card.direction}
          </span>
          <FavoriteButton
            slug={template.slug}
            title={template.title}
            className="mh-favorite--card"
          />
        </div>

        <Link href={`/templates/${template.slug}`} className="mh-card-link">
          <div className="mh-card-media">
            <Image
              src={template.cover}
              alt={`${template.title} — ${category} ${copy.card.direction}`}
              fill
              sizes="(max-width: 900px) 100vw, 33vw"
              className="mh-card-image"
              priority={priority}
              unoptimized={template.cover.endsWith(".svg")}
            />
            <span className="mh-card-scrim" aria-hidden="true" />
            <span className={`mh-badge ${badge.className}`}>{badge.label}</span>
            <span className="mh-card-open">
              <span>{copy.card.open}</span>
              <ArrowUpRight />
            </span>
          </div>

          <div className="mh-card-body">
            <div className="mh-card-copy">
              <h3>
                {template.title} <span>({category})</span>
              </h3>
              <p>{getTemplateFormat(template.format, locale)}</p>
            </div>
            <span className="mh-card-access">
              {accessLabel}
              <ArrowUpRight />
            </span>
          </div>

          <div className="mh-card-foot">
            <Signature compact />
            <span>{text.tagline}</span>
          </div>
        </Link>
      </div>
    </article>
  );
}
