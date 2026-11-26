/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthSetupNotice } from "@/components/auth-setup-notice";
import { ManageBillingButton } from "@/components/manage-billing-button";
import { SignOutButton } from "@/components/sign-out-button";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import {
  formatDate,
  getPlanName,
  getPlanStatus,
  getSubscription,
  isActiveSubscription,
} from "@/lib/billing";
import { getLocale } from "@/lib/locale-server";
import { arabicCount } from "@/lib/i18n";
import { getCurrentUser } from "@/lib/supabase/server";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "ar" ? "الحساب" : "Account",
    description:
      locale === "ar"
        ? "رفّك وخططتك واتجاهاتك المحفوظة في AbdoLabs."
        : "Your AbdoLabs shelf, plan and saved directions.",
    robots: { index: false, follow: false },
  };
}

const copy = {
  en: {
    crumb: "Account",
    eyebrow: "Your shelf / 01",
    title1: "Your ",
    titleEm: "shelf.",
    planLabel: "Plan / 01",
    planActive: "Active",
    planPreview: "Preview",
    activeBody:
      "Your membership is active. Use the billing portal to update payment details, download invoices or cancel.",
    previewBody:
      "Your account is on the free Preview plan. Browse and save directions, then choose a project tier when you are ready to build.",
    status: "Status",
    renews: "Renews",
    memberSince: "Member since",
    askMembership: "Review project tiers",
    comparePlans: "Compare plans",
    savedLabel: "Saved / 02",
    directions: (count: number) => `${count} directions`,
    savedTitle: "Your shortlist.",
    savedBody:
      "Keep the directions you want to revisit. Saved items stay attached to your account and sync across devices.",
    openShelf: "Open saved shelf",
    sessionLabel: "Session / 03",
    private: "Private",
    detailsTitle: "Account details.",
    email: "Email",
    userId: "User ID",
    plans: {
      Preview: "Preview",
      Studio: "Studio",
      "Studio Team": "Studio Team",
    },
    statuses: {
      Active: "Active",
      "No subscription": "No subscription",
      Inactive: "Inactive",
    },
  },
  ar: {
    crumb: "الحساب",
    eyebrow: "رفّك / 01",
    title1: "رفّك ",
    titleEm: "الخاص.",
    planLabel: "الخطة / 01",
    planActive: "نشطة",
    planPreview: "معاينة",
    activeBody:
      "عضويتك نشطة. استخدم بوابة الفواتير لتحديث بيانات الدفع أو تنزيل الفواتير أو الإلغاء.",
    previewBody:
      "حسابك على خطة المعاينة المجانية. تصفّح واحفظ الاتجاهات، ثم اختر فئة مشروع عندما تكون جاهزًا للبناء.",
    status: "الحالة",
    renews: "التجديد",
    memberSince: "عضو منذ",
    askMembership: "راجع فئات المشاريع",
    comparePlans: "قارن الخطط",
    savedLabel: "المحفوظات / 02",
    directions: (count: number) =>
      arabicCount(count, {
        one: "اتجاه واحد محفوظ",
        two: "اتجاهان محفوظان",
        few: "{n} اتجاهات محفوظة",
        many: "{n} اتجاهًا محفوظًا",
      }),
    savedTitle: "قائمتك المختصرة.",
    savedBody:
      "احتفظ بالاتجاهات التي تريد العودة إليها. تبقى العناصر المحفوظة مرتبطة بحسابك وتتزامن بين الأجهزة.",
    openShelf: "افتح المحفوظات",
    sessionLabel: "الجلسة / 03",
    private: "خاص",
    detailsTitle: "تفاصيل الحساب.",
    email: "البريد",
    userId: "معرّف المستخدم",
    plans: {
      Preview: "المعاينة",
      Studio: "الاستوديو",
      "Studio Team": "فريق الاستوديو",
    },
    statuses: {
      Active: "نشطة",
      "No subscription": "لا اشتراك",
      Inactive: "غير نشطة",
    },
  },
} as const;

function localizeStatus(
  status: string,
  statuses: Record<string, string>,
): string {
  return statuses[status] ?? status.replaceAll("_", " ");
}

export default async function AccountPage() {
  const [{ supabase, user }, locale] = await Promise.all([
    getCurrentUser(),
    getLocale(),
  ]);
  const text = copy[locale];

  if (!supabase) {
    return <AuthSetupNotice />;
  }

  if (!user) {
    redirect("/login?next=/account");
  }

  const [subscription, favoritesResult] = await Promise.all([
    getSubscription(supabase, user.id),
    supabase
      .from("favorites")
      .select("template_slug", { count: "exact", head: true })
      .eq("user_id", user.id),
  ]);

  const active = isActiveSubscription(subscription);
  const rawPlanName = getPlanName(subscription);
  const planName = text.plans[rawPlanName as keyof typeof text.plans];
  const planStatus = localizeStatus(getPlanStatus(subscription), text.statuses);
  const favoriteCount = favoritesResult.count ?? 0;
  const memberSince = formatDate(user.created_at, locale);

  return (
    <>
      <section className="mh-page-hero mh-account-hero">
        <div className="mh-shell">
          <div className="mh-breadcrumb">
            <Link href="/">AbdoLabs</Link>
            <span>/</span>
            <span>{text.crumb}</span>
          </div>

          <span className="mh-eyebrow">{text.eyebrow}</span>
          <div className="mh-account-head">
            <div>
              <h1 className="mh-page-title">
                {text.title1}
                <em>{text.titleEm}</em>
              </h1>
              <p className="mh-page-sub">{user.email}</p>
            </div>
            <span className={`mh-plan-pill ${active ? "is-active" : ""}`}>
              {planName} / {planStatus}
            </span>
          </div>
        </div>
      </section>

      <section
        className="mh-section"
        style={{ paddingTop: "clamp(28px, 4vw, 46px)" }}
      >
        <div className="mh-shell">
          <div className="mh-account-grid">
            <article className="mh-account-card" data-reveal>
              <div className="mh-account-card-head">
                <span>{text.planLabel}</span>
                <span>{active ? text.planActive : text.planPreview}</span>
              </div>
              <h2>{planName}</h2>
              <p>{active ? text.activeBody : text.previewBody}</p>
              <dl className="mh-account-facts">
                <div>
                  <dt>{text.status}</dt>
                  <dd>{planStatus}</dd>
                </div>
                <div>
                  <dt>{active ? text.renews : text.memberSince}</dt>
                  <dd>
                    {active
                      ? formatDate(subscription?.current_period_end, locale)
                      : memberSince}
                  </dd>
                </div>
              </dl>
              <div className="mh-account-actions">
                {active ? (
                  <ManageBillingButton />
                ) : (
                  <a
                    className="mh-button"
                    href="mailto:abdouosmani1dz@gmail.com?subject=Project%20tier%20enquiry"
                  >
                    {text.askMembership}
                    <ArrowUpRight />
                  </a>
                )}
                {!active ? (
                  <Link className="mh-button mh-button--ghost" href="/pricing">
                    {text.comparePlans}
                    <ArrowRight />
                  </Link>
                ) : null}
              </div>
            </article>

            <article
              className="mh-account-card"
              data-reveal
              style={{ "--delay": "0.07s" } as CSSProperties}
            >
              <div className="mh-account-card-head">
                <span>{text.savedLabel}</span>
                <span>{text.directions(favoriteCount)}</span>
              </div>
              <h2>{text.savedTitle}</h2>
              <p>{text.savedBody}</p>
              <div className="mh-account-big-number">
                {String(favoriteCount).padStart(2, "0")}
              </div>
              <div className="mh-account-actions">
                <Link className="mh-button mh-button--ghost" href="/favorites">
                  {text.openShelf}
                  <ArrowUpRight />
                </Link>
              </div>
            </article>

            <article
              className="mh-account-card"
              data-reveal
              style={{ "--delay": "0.14s" } as CSSProperties}
            >
              <div className="mh-account-card-head">
                <span>{text.sessionLabel}</span>
                <span>{text.private}</span>
              </div>
              <h2>{text.detailsTitle}</h2>
              <dl className="mh-account-facts">
                <div>
                  <dt>{text.email}</dt>
                  <dd>{user.email}</dd>
                </div>
                <div>
                  <dt>{text.memberSince}</dt>
                  <dd>{memberSince}</dd>
                </div>
                <div>
                  <dt>{text.userId}</dt>
                  <dd className="mh-account-id">{user.id}</dd>
                </div>
              </dl>
              <div className="mh-account-actions">
                <SignOutButton />
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
