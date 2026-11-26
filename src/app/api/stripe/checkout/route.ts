/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { NextResponse } from "next/server";
import { getSubscription } from "@/lib/billing";
import { getPlan } from "@/lib/plans";
import { getStripe } from "@/lib/stripe";
import { getCurrentUser } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      { error: "Stripe is not configured yet." },
      { status: 503 },
    );
  }

  const { supabase, user } = await getCurrentUser();
  if (!supabase || !user) {
    return NextResponse.json(
      { error: "Sign in to continue." },
      { status: 401 },
    );
  }

  const body = (await request.json().catch(() => null)) as {
    plan?: string;
  } | null;
  const plan = getPlan(body?.plan ?? "");
  if (!plan) {
    return NextResponse.json(
      {
        error: "This plan is not available yet. Add its Stripe price ID first.",
      },
      { status: 400 },
    );
  }

  const subscription = await getSubscription(supabase, user.id);
  let customerId = subscription?.stripe_customer_id ?? null;

  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email ?? undefined,
      metadata: { user_id: user.id },
    });
    customerId = customer.id;
  }

  const origin = new URL(request.url).origin;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? origin;

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: customerId,
    line_items: [{ price: plan.priceId, quantity: 1 }],
    success_url: `${siteUrl}/account?checkout=success`,
    cancel_url: `${siteUrl}/pricing?checkout=cancelled`,
    client_reference_id: user.id,
    metadata: {
      user_id: user.id,
      plan: plan.key,
    },
    subscription_data: {
      metadata: {
        user_id: user.id,
        plan: plan.key,
      },
    },
    allow_promotion_codes: true,
  });

  return NextResponse.json({ url: session.url });
}
