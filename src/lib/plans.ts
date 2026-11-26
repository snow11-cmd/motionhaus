/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import "server-only";

export type PlanKey = "pro" | "studio";

interface PlanDefinition {
  key: PlanKey;
  name: string;
  priceEnv: "STRIPE_PRO_PRICE_ID" | "STRIPE_STUDIO_PRICE_ID";
}

const planDefinitions: Record<PlanKey, PlanDefinition> = {
  pro: {
    key: "pro",
    name: "Studio",
    priceEnv: "STRIPE_PRO_PRICE_ID",
  },
  studio: {
    key: "studio",
    name: "Studio Team",
    priceEnv: "STRIPE_STUDIO_PRICE_ID",
  },
};

export function getPlan(key: string) {
  if (key !== "pro" && key !== "studio") return null;
  const definition = planDefinitions[key];
  const priceId = process.env[definition.priceEnv];
  if (!priceId) return null;
  return { ...definition, priceId };
}

export function getPlanNameByPriceId(priceId: string | null | undefined) {
  if (!priceId) return "Studio";
  if (priceId === process.env.STRIPE_STUDIO_PRICE_ID) return "Studio Team";
  return "Studio";
}
