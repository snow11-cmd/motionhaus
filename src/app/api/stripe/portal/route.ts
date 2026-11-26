/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { NextResponse } from "next/server";
import { getSubscription } from "@/lib/billing";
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

  const subscription = await getSubscription(supabase, user.id);
  if (!subscription?.stripe_customer_id) {
    return NextResponse.json(
      { error: "No billing profile yet. Start a subscription first." },
      { status: 400 },
    );
  }

  const origin = new URL(request.url).origin;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? origin;

  const session = await stripe.billingPortal.sessions.create({
    customer: subscription.stripe_customer_id,
    return_url: `${siteUrl}/account`,
  });

  return NextResponse.json({ url: session.url });
}
