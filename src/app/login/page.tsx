/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { LoginForm } from "@/components/login-form";
import { getLocale } from "@/lib/locale-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "ar" ? "تسجيل الدخول" : "Sign in",
    description:
      locale === "ar"
        ? "سجّل الدخول إلى AbdoLabs لحفظ الاتجاهات وإدارة وصولك."
        : "Sign in to AbdoLabs to save directions and manage your access.",
    robots: { index: false, follow: false },
  };
}

const copy = {
  en: {
    crumb: "Sign in",
    eyebrow: "Your shelf / 01",
    title1: "Keep the ",
    titleEm: "good ones.",
    sub: "Sign in to save directions, keep your favourites close and pick up where you left off. No password to remember — we send a secure link.",
    points: [
      "01 / Save directions",
      "02 / Manage access",
      "03 / Build with clarity",
    ],
    panelEyebrow: "Magic link",
    panelTitle: "Sign in to AbdoLabs.",
    panelBody:
      "Enter the email tied to your studio. We will send a one-time link that signs you in on this device.",
    fine: "By continuing you agree to the studio terms. Your saved directions stay private to your account.",
  },
  ar: {
    crumb: "تسجيل الدخول",
    eyebrow: "رفّك / 01",
    title1: "احتفظ ",
    titleEm: "بالأعمال الجيدة.",
    sub: "سجّل الدخول لحفظ الاتجاهات والاحتفاظ بمحفوظاتك ومتابعة عملك من حيث توقفت. لا كلمة مرور تتذكرها — نرسل رابطًا آمنًا.",
    points: ["01 / احفظ الاتجاهات", "02 / أدِر الوصول", "03 / ابنِ بوضوح"],
    panelEyebrow: "رابط الدخول",
    panelTitle: "سجّل الدخول إلى AbdoLabs.",
    panelBody:
      "أدخل البريد المرتبط باستوديوك. سنرسل رابطًا لمرة واحدة يسجّلك الدخول على هذا الجهاز.",
    fine: "بالمتابعة توافق على شروط الاستوديو. تبقى اتجاهاتك المحفوظة خاصة بحسابك.",
  },
} as const;

export default async function LoginPage() {
  const locale = await getLocale();
  const text = copy[locale];

  return (
    <section className="mh-auth-page">
      <div className="mh-shell mh-auth-shell">
        <div className="mh-auth-copy" data-reveal>
          <div className="mh-breadcrumb">
            <Link href="/">AbdoLabs</Link>
            <span>/</span>
            <span>{text.crumb}</span>
          </div>
          <span className="mh-eyebrow">{text.eyebrow}</span>
          <h1 className="mh-page-title">
            {text.title1}
            <em>{text.titleEm}</em>
          </h1>
          <p className="mh-page-sub">{text.sub}</p>
          <div className="mh-auth-points">
            {text.points.map((point) => (
              <span key={point}>{point}</span>
            ))}
          </div>
        </div>

        <div
          className="mh-auth-panel"
          data-reveal
          style={{ "--delay": "0.08s" } as CSSProperties}
        >
          <div className="mh-auth-panel-head">
            <span className="mh-eyebrow">{text.panelEyebrow}</span>
            <span>01 / 02</span>
          </div>
          <h2>{text.panelTitle}</h2>
          <p>{text.panelBody}</p>
          <LoginForm />
          <p className="mh-auth-fine">{text.fine}</p>
        </div>
      </div>
    </section>
  );
}
