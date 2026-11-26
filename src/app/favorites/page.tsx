/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthSetupNotice } from "@/components/auth-setup-notice";
import { TemplateCard } from "@/components/template-card";
import { ArrowRight } from "@/components/icons";
import { getTemplate } from "@/data/templates";
import { arabicCount } from "@/lib/i18n";
import { getLocale } from "@/lib/locale-server";
import { getCurrentUser } from "@/lib/supabase/server";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "ar" ? "الاتجاهات المحفوظة" : "Saved directions",
    description:
      locale === "ar"
        ? "اتجاهات AbdoLabs المحفوظة في حسابك."
        : "The AbdoLabs directions saved to your account.",
    robots: { index: false, follow: false },
  };
}

const copy = {
  en: {
    crumb: "Saved",
    accountCrumb: "Account",
    eyebrow: "Saved shelf / 02",
    title1: "Keep the ",
    titleEm: "good ones.",
    saved: (count: number) =>
      `${count} direction${count === 1 ? "" : "s"} saved to your account.`,
    empty:
      "Nothing saved yet. Open a direction and use the heart to keep it here.",
    emptyEyebrow: "No saves / 00",
    emptyTitle: "Your shelf is open.",
    emptyBody:
      "Browse selected work and save the directions that feel close to the next thing you want to build.",
    cta: "View selected work",
  },
  ar: {
    crumb: "المحفوظات",
    accountCrumb: "الحساب",
    eyebrow: "الرف المحفوظ / 02",
    title1: "احتفظ ",
    titleEm: "بالأعمال الجيدة.",
    saved: (count: number) =>
      arabicCount(count, {
        one: "اتجاه واحد محفوظ في حسابك.",
        two: "اتجاهان محفوظان في حسابك.",
        few: "{n} اتجاهات محفوظة في حسابك.",
        many: "{n} اتجاهًا محفوظًا في حسابك.",
      }),
    empty: "لا شيء محفوظ بعد. افتح اتجاهًا واستخدم القلب للاحتفاظ به هنا.",
    emptyEyebrow: "لا محفوظات / 00",
    emptyTitle: "رفّك مفتوح.",
    emptyBody:
      "تصفّح الأعمال المختارة واحفظ الاتجاهات القريبة من الشيء التالي الذي تريد بناءه.",
    cta: "شاهد الأعمال المختارة",
  },
} as const;

export default async function FavoritesPage() {
  const [{ supabase, user }, locale] = await Promise.all([
    getCurrentUser(),
    getLocale(),
  ]);
  const text = copy[locale];

  if (!supabase) {
    return <AuthSetupNotice />;
  }

  if (!user) {
    redirect("/login?next=/favorites");
  }

  const { data } = await supabase
    .from("favorites")
    .select("template_slug")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const saved = (data ?? [])
    .map((row: { template_slug: string }) => getTemplate(row.template_slug))
    .filter((template): template is NonNullable<typeof template> =>
      Boolean(template),
    );

  return (
    <>
      <section className="mh-page-hero mh-account-hero">
        <div className="mh-shell">
          <div className="mh-breadcrumb">
            <Link href="/">AbdoLabs</Link>
            <span>/</span>
            <Link href="/account">{text.accountCrumb}</Link>
            <span>/</span>
            <span>{text.crumb}</span>
          </div>

          <span className="mh-eyebrow">{text.eyebrow}</span>
          <h1 className="mh-page-title">
            {text.title1}
            <em>{text.titleEm}</em>
          </h1>
          <p className="mh-page-sub">
            {saved.length ? text.saved(saved.length) : text.empty}
          </p>
        </div>
      </section>

      <section
        className="mh-section"
        style={{ paddingTop: "clamp(24px, 4vw, 42px)" }}
      >
        <div className="mh-shell">
          {saved.length ? (
            <div className="mh-grid">
              {saved.map((template, index) => (
                <TemplateCard
                  key={template.slug}
                  template={template}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="mh-empty">
              <span className="mh-eyebrow">{text.emptyEyebrow}</span>
              <h3>{text.emptyTitle}</h3>
              <p>{text.emptyBody}</p>
              <Link className="mh-button" href="/templates">
                {text.cta}
                <ArrowRight />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
