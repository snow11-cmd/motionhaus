/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import Link from "next/link";
import { getLocale } from "@/lib/locale-server";
import { ArrowRight } from "./icons";

const copy = {
  en: {
    eyebrow: "Auth setup / 00",
    title: "Connect Supabase to open accounts.",
    bodyStart: "The portfolio and previews work without auth. Add ",
    bodyMid: " and ",
    bodyEnd: " to .env.local, then run the SQL in supabase/schema.sql.",
    cta: "View selected work",
  },
  ar: {
    eyebrow: "إعداد المصادقة / 00",
    title: "اربط Supabase لفتح الحسابات.",
    bodyStart: "المعرض والمعاينات تعمل دون مصادقة. أضف ",
    bodyMid: " و",
    bodyEnd: " إلى .env.local، ثم نفّذ ملف SQL الموجود في supabase/schema.sql.",
    cta: "شاهد الأعمال المختارة",
  },
} as const;

export async function AuthSetupNotice() {
  const locale = await getLocale();
  const text = copy[locale];

  return (
    <section className="mh-section">
      <div className="mh-shell">
        <div className="mh-setup-notice" data-reveal>
          <span className="mh-eyebrow">{text.eyebrow}</span>
          <h2>{text.title}</h2>
          <p>
            {text.bodyStart}
            <code>NEXT_PUBLIC_SUPABASE_URL</code>
            {text.bodyMid}
            <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code>
            {text.bodyEnd}
          </p>
          <Link className="mh-button" href="/templates">
            {text.cta}
            <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
