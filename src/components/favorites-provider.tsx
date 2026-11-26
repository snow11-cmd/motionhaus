"use client";
/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { useAuth } from "./auth-provider";

interface FavoritesContextValue {
  favorites: Set<string>;
  loading: boolean;
  configured: boolean;
  toggleFavorite: (slug: string) => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextValue>({
  favorites: new Set(),
  loading: false,
  configured: false,
  toggleFavorite: async () => {},
});

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { user, configured } = useAuth();
  const supabase = useMemo(() => getSupabaseBrowserClient(), []);
  const router = useRouter();
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [favoritesUserId, setFavoritesUserId] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase || !user) return;

    let active = true;

    supabase
      .from("favorites")
      .select("template_slug")
      .eq("user_id", user.id)
      .then(({ data, error }) => {
        if (!active) return;
        setFavorites(
          error || !data
            ? new Set()
            : new Set(
                data.map((row: { template_slug: string }) => row.template_slug),
              ),
        );
        setFavoritesUserId(user.id);
      });

    return () => {
      active = false;
    };
  }, [supabase, user]);

  const visibleFavorites = useMemo(
    () => (user && favoritesUserId === user.id ? favorites : new Set<string>()),
    [favorites, favoritesUserId, user],
  );
  const loading = Boolean(user) && favoritesUserId !== user?.id;

  const toggleFavorite = useCallback(
    async (slug: string) => {
      if (!supabase || !user) {
        const next =
          typeof window === "undefined"
            ? "/account"
            : `${window.location.pathname}${window.location.search}`;
        router.push(`/login?next=${encodeURIComponent(next)}`);
        return;
      }

      const isFavorite = visibleFavorites.has(slug);

      setFavorites((current) => {
        const next = new Set(current);
        if (isFavorite) next.delete(slug);
        else next.add(slug);
        return next;
      });

      const result = isFavorite
        ? await supabase
            .from("favorites")
            .delete()
            .eq("user_id", user.id)
            .eq("template_slug", slug)
        : await supabase.from("favorites").insert({
            user_id: user.id,
            template_slug: slug,
          });

      if (result.error) {
        setFavorites((current) => {
          const next = new Set(current);
          if (isFavorite) next.add(slug);
          else next.delete(slug);
          return next;
        });
      }
    },
    [router, supabase, user, visibleFavorites],
  );

  const value = useMemo(
    () => ({
      favorites: visibleFavorites,
      loading,
      configured,
      toggleFavorite,
    }),
    [configured, loading, toggleFavorite, visibleFavorites],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
