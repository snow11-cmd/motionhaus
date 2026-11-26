"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { HeartIcon } from "./icons";
import { useFavorites } from "./favorites-provider";
import { useLocale } from "./locale-provider";

interface FavoriteButtonProps {
  slug: string;
  title: string;
  className?: string;
}

const copy = {
  en: {
    remove: (title: string) => `Remove ${title} from favorites`,
    save: (title: string) => `Save ${title} to favorites`,
  },
  ar: {
    remove: (title: string) => `أزل ${title} من المحفوظات`,
    save: (title: string) => `احفظ ${title} في المحفوظات`,
  },
} as const;

export function FavoriteButton({
  slug,
  title,
  className = "",
}: FavoriteButtonProps) {
  const locale = useLocale();
  const text = copy[locale];
  const { favorites, loading, toggleFavorite } = useFavorites();
  const active = favorites.has(slug);

  return (
    <button
      type="button"
      className={`mh-favorite ${active ? "is-active" : ""} ${className}`.trim()}
      aria-label={active ? text.remove(title) : text.save(title)}
      aria-pressed={active}
      disabled={loading}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        void toggleFavorite(slug);
      }}
    >
      <HeartIcon filled={active} />
    </button>
  );
}
