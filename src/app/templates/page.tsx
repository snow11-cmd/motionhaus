/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ContactButtons } from "@/components/contact-buttons";
import { Signature } from "@/components/signature";
import { TemplateExplorer } from "@/components/template-explorer";
import {
  categories,
  conceptTemplates,
  freeTemplates,
  studioTemplates,
  templates,
  type TemplateCategory,
} from "@/data/templates";
import { arabicCount } from "@/lib/i18n";
import { getLocale } from "@/lib/locale-server";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "ar" ? "الأعمال المختارة" : "Selected work",
    description:
      locale === "ar"
        ? "أعمال مختارة من AbdoLabs: 19 اتجاه موقع قائم على التمرير، وبناءات حية ودراسات واجهة مصممة ومطوّرة داخليًا. ملفات المصدر لا تُوزَّع."
        : "Selected work by AbdoLabs: 19 scroll-driven website directions, live builds and interface studies designed and developed in-house. Source files are not distributed.",
  };
}

interface TemplatesPageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
  }>;
}

const copy = {
  en: {
    crumb: "Selected work",
    eyebrow: (count: string) => `Selected work / ${count} projects`,
    title1: "A portfolio of moving ",
    titleEm: "websites.",
    sub: "A selection of live builds, interface studies and original concepts, designed and developed in-house. Open any direction to feel the motion, or commission a project shaped around your brand.",
    live: (count: number) => `${count} live previews`,
    concepts: (count: number) => `${count} concepts`,
    categories: (count: number) => `${count} categories`,
    note: "Every entry is designed and coded in-house. If a direction fits, commission a version made for your brand. The showcase previews stay display-only.",
  },
  ar: {
    crumb: "الأعمال المختارة",
    eyebrow: (count: string) => `أعمال مختارة / ${count} مشروعًا`,
    title1: "معرض لمواقع ",
    titleEm: "تنبض بالحركة.",
    sub: "مجموعة من البناءات الحية ودراسات الواجهة والمفاهيم الأصلية، مصممة ومطوّرة داخليًا. افتح أي اتجاه لتشعر بالحركة، أو اطلب مشروعًا مصممًا حول علامتك.",
    live: (count: number) =>
      arabicCount(count, {
        one: "معاينة حية واحدة",
        two: "معاينتان حيتان",
        few: "{n} معاينات حية",
        many: "{n} معاينة حية",
      }),
    concepts: (count: number) =>
      arabicCount(count, {
        one: "مفهوم واحد",
        two: "مفهومان",
        few: "{n} مفاهيم",
        many: "{n} مفهومًا",
      }),
    categories: (count: number) =>
      arabicCount(count, {
        one: "فئة واحدة",
        two: "فئتان",
        few: "{n} فئات",
        many: "{n} فئة",
      }),
    note: "كل مدخل مصمم ومكتوب داخل الاستوديو. إن ناسبك اتجاه، اطلب نسخة مصممة لعلامتك. تبقى معاينات المعرض للعرض فقط.",
  },
} as const;

export default async function TemplatesPage({
  searchParams,
}: TemplatesPageProps) {
  const params = await searchParams;
  const locale = await getLocale();
  const text = copy[locale];
  const requestedCategory = params.category;
  const initialCategory =
    requestedCategory &&
    categories.includes(requestedCategory as TemplateCategory)
      ? requestedCategory
      : "All";

  const liveCount = freeTemplates.length + studioTemplates.length;
  const conceptCount = conceptTemplates.length;

  return (
    <>
      <section className="mh-page-hero">
        <div className="mh-shell">
          <div className="mh-breadcrumb">
            <Link href="/">AbdoLabs</Link>
            <span>/</span>
            <span>{text.crumb}</span>
          </div>

          <span className="mh-eyebrow">
            {text.eyebrow(String(templates.length).padStart(2, "0"))}
          </span>
          <h1 className="mh-page-title">
            {text.title1}
            <em>{text.titleEm}</em>
          </h1>
          <p className="mh-page-sub">{text.sub}</p>

          <div className="mh-page-meta">
            <span>
              <span className="mh-dot is-live" />
              {text.live(liveCount)}
            </span>
            <span>{text.concepts(conceptCount)}</span>
            <span>{text.categories(categories.length)}</span>
          </div>
        </div>
      </section>

      <section className="mh-section" style={{ paddingTop: 0 }}>
        <div className="mh-shell">
          <div className="sh-catalog-panel">
            <TemplateExplorer
              key={`${locale}-${initialCategory}-${params.q ?? ""}`}
              initialQuery={params.q ?? ""}
              initialCategory={initialCategory}
            />
          </div>

          <div className="mh-signed-strip">
            <Signature />
            <p>{text.note}</p>
            <ContactButtons small />
          </div>
        </div>
      </section>
    </>
  );
}
