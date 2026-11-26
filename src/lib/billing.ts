/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { SupabaseClient } from "@supabase/supabase-js";

export interface SubscriptionRow {
  user_id: string;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  status: string | null;
  price_id: string | null;
  current_period_end: string | null;
}

export async function getSubscription(
  supabase: SupabaseClient,
  userId: string,
): Promise<SubscriptionRow | null> {
  const { data, error } = await supabase
    .from("subscriptions")
    .select(
      "user_id, stripe_customer_id, stripe_subscription_id, status, price_id, current_period_end",
    )
    .eq("user_id", userId)
    .maybeSingle();

  if (error || !data) return null;
  return data as SubscriptionRow;
}

export function isActiveSubscription(subscription: SubscriptionRow | null) {
  return Boolean(
    subscription &&
    subscription.stripe_subscription_id &&
    ["active", "trialing"].includes(subscription.status ?? ""),
  );
}

export function getPlanName(subscription: SubscriptionRow | null) {
  if (!isActiveSubscription(subscription)) return "Preview";
  if (
    subscription?.price_id &&
    subscription.price_id === process.env.STRIPE_STUDIO_PRICE_ID
  ) {
    return "Studio Team";
  }
  return "Studio";
}

export function getPlanStatus(subscription: SubscriptionRow | null) {
  if (!subscription) return "No subscription";
  if (isActiveSubscription(subscription)) return "Active";
  return subscription.status
    ? subscription.status.replaceAll("_", " ")
    : "Inactive";
}

export function formatDate(
  value: string | null | undefined,
  locale: "en" | "ar" = "en",
) {
  if (!value) return "—";
  return new Intl.DateTimeFormat(locale === "ar" ? "ar" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}
