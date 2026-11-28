/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_EMAIL_LENGTH = 254;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

function isRateLimited(key: string) {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    if (buckets.size > 5000) {
      for (const [entry, value] of buckets) {
        if (value.resetAt <= now) buckets.delete(entry);
      }
    }
    return false;
  }

  bucket.count += 1;
  return bucket.count > RATE_LIMIT;
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    email?: string;
    locale?: string;
    company?: string;
  } | null;

  // Honeypot: real users never fill the hidden field.
  if (body?.company) {
    return NextResponse.json({ ok: true });
  }

  const email = (body?.email ?? "").trim().toLowerCase();
  if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Enter a valid email address." },
      { status: 400 },
    );
  }

  const locale = body?.locale === "ar" ? "ar" : "en";
  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  const ip = forwarded.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many attempts. Try again later." },
      { status: 429 },
    );
  }

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { error } = await supabase
      .from("newsletter_subscribers")
      .upsert(
        { email, locale, source: "footer" },
        { onConflict: "email", ignoreDuplicates: true },
      );

    if (error) {
      console.error("newsletter insert failed", error.message);
      return NextResponse.json(
        { error: "Could not save the subscription." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  }

  // Optional fallback: forward to Formspree, Zapier, Make, Buttondown, etc.
  const webhook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (webhook) {
    const response = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ email, locale, source: "abdolabs-footer" }),
    }).catch(() => null);

    if (!response?.ok) {
      return NextResponse.json(
        { error: "Could not save the subscription." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  }

  return NextResponse.json(
    { error: "The newsletter is not connected yet." },
    { status: 503 },
  );
}
