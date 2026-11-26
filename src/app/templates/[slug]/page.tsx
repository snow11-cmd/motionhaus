/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactButtons } from "@/components/contact-buttons";
import { FavoriteButton } from "@/components/favorite-button";
import { ArrowUpRight, ExternalIcon } from "@/components/icons";
import { Signature } from "@/components/signature";
import { getNextTemplate, getTemplate } from "@/data/templates";
import { getTemplateCopy, getTemplateFormat } from "@/data/templates-ar";
import { getLocale } from "@/lib/locale-server";

interface TemplatePageProps {
  params: Promise<{ slug: string }>;
}

const useByCategory: Record<string, { en: string; ar: string }> = {
  Portfolio: {
    en: "Studios, makers, visual collections",
    ar: "استوديوهات، صنّاع، مجموعات بصرية",
  },
  Travel: {
    en: "Journals, hotels, place-led brands",
    ar: "مجلات، فنادق، علامات مرتبطة بالمكان",
  },
  Ecommerce: {
    en: "Small-batch shops, product launches",
    ar: "متاجر دفعات صغيرة، إطلاقات منتجات",
  },
  Agency: {
    en: "Studios, strategy, client work",
    ar: "استوديوهات، استراتيجية، أعمال عملاء",
  },
  Music: {
    en: "Labels, artists, release campaigns",
    ar: "علامات، فنانون، حملات إصدارات",
  },
  "3D": {
    en: "Product stories, spatial experiments",
    ar: "حكايات منتجات، تجارب مكانية",
  },
  Wellness: {
    en: "Rituals, care, quiet commerce",
    ar: "طقوس، عناية، تجارة هادئة",
  },
  SaaS: {
    en: "Product launches, demos, proof",
    ar: "إطلاقات منتجات، عروض، إثبات",
  },
  Fintech: {
    en: "Data products, platforms, access",
    ar: "منتجات بيانات، منصات، وصول",
  },
};

export const instant = false;

export async function generateMetadata({
  params,
}: TemplatePageProps): Promise<Metadata> {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const template = getTemplate(slug);

  if (!template) {
    notFound();
  }

  const text = getTemplateCopy(template, locale);

  return {
    title: template.title,
    description: text.description,
    openGraph: {
      title: `${template.title} — AbdoLabs`,
      description: text.tagline,
      images: [{ url: template.cover }],
    },
  };
}

const copy = {
  en: {
    crumb: "Selected work",
    statusFree: "Live build / preview only",
    statusStudio: "Studio build / preview only",
    statusConcept: "Studio concept / in development",
    shortFree: "Live build",
    shortStudio: "Studio build",
    shortConcept: "Concept",
    openPreview: "Open live preview",
    joinList: "Join the studio list",
    similar: "Start a similar project",
    format: "Format",
    status: "Status",
    release: "Release",
    category: "Category",
    liveEyebrow: (index: string) => `Live preview / ${index}`,
    liveTitle1: "Feel the ",
    liveTitleEm: "scroll.",
    liveBody:
      "This is the real build, loaded in a frame. Scroll inside it, hover the elements and test the motion at your own pace.",
    openFull: "Open full screen",
    scrollHint: "Scroll inside the frame to explore the build.",
    openTab: "Open in a new tab",
    conceptStrong: "Studio concept",
    conceptNotice:
      " This direction is still in development. The cover is a design study; the live build and source are not published yet.",
    directionEyebrow: "The direction",
    directionTitle: "A page with a point of view.",
    freeBody:
      "This is a display-only showcase. The page, its local assets and the build files are not distributed. Use the live preview to study the structure, then commission an original build shaped around your own brand.",
    conceptBody:
      "This concept is part of the AbdoLabs studio shelf: a direction being developed into a complete, signed build. Commission a project to open the direction for your brand.",
    structureEyebrow: "Structure",
    structureTitle: "Inside the build.",
    motionEyebrow: "Motion system",
    motionTitle: "The moving parts.",
    motionBody:
      "The interaction is not decoration; it is the structure of the page. These are the ingredients that give this direction its rhythm.",
    access: "Access",
    previewOnly: "Preview only",
    inDevelopment: "In development",
    license: "License",
    studioBuild: "Studio build",
    concept: "Concept",
    adapted: "Adapted from ",
    under: " under ",
    originalLayer:
      ". Copy, artwork and theme layer by AbdoLabs. Read the license notes.",
    readLicense: "Read the license notes",
    conceptNote:
      "This direction is an original AbdoLabs concept. The live build and source are not published yet.",
    studioNote:
      "This is a signed studio build shown for reference only. The source, build files and ZIPs are not distributed.",
    goodFor: "Good for",
    teams: "Teams",
    teamsValue: "Studios & independents",
    use: "Use",
    build: "Build",
    defaultUse: "Portfolio, launch, editorial",
    licenseAttribution: "License & attribution",
    signed:
      "Every direction is signed and shown as a protected preview. The source, build files and ZIPs are not distributed.",
    next: "Next direction",
  },
  ar: {
    crumb: "الأعمال المختارة",
    statusFree: "بناء حي / معاينة فقط",
    statusStudio: "مشروع استوديو / معاينة فقط",
    statusConcept: "مفهوم استوديو / قيد التطوير",
    shortFree: "بناء حي",
    shortStudio: "مشروع استوديو",
    shortConcept: "مفهوم",
    openPreview: "افتح المعاينة الحية",
    joinList: "انضم لقائمة الاستوديو",
    similar: "ابدأ مشروعًا مشابهًا",
    format: "الصيغة",
    status: "الحالة",
    release: "الإصدار",
    category: "الفئة",
    liveEyebrow: (index: string) => `معاينة حية / ${index}`,
    liveTitle1: "اشعر ",
    liveTitleEm: "بالتمرير.",
    liveBody:
      "هذا هو البناء الحقيقي، محمّل داخل إطار. مرّر بداخله، وحرّك المؤشر على العناصر لتختبر الحركة على إيقاعك.",
    openFull: "افتح بملء الشاشة",
    scrollHint: "مرّر داخل الإطار لاستكشاف البناء.",
    openTab: "افتح في تبويب جديد",
    conceptStrong: "مفهوم استوديو",
    conceptNotice:
      " ما زال هذا الاتجاه قيد التطوير. الغلاف دراسة تصميم؛ البناء الحي والمصدر غير منشورين بعد.",
    directionEyebrow: "الاتجاه",
    directionTitle: "صفحة لها وجهة نظر.",
    freeBody:
      "هذا العمل للعرض فقط. لا تُوزَّع الصفحة ولا أصولها المحلية ولا ملفات البناء. استخدم المعاينة الحية لدراسة البنية، ثم اطلب بناءً أصليًا مصممًا حول علامتك.",
    conceptBody:
      "هذا المفهوم جزء من رف استوديو AbdoLabs: اتجاه قيد التطوير ليصبح بناءً كاملًا وموقّعًا. اطلب مشروعًا لتطوير الاتجاه لعلامتك.",
    structureEyebrow: "البنية",
    structureTitle: "داخل البناء.",
    motionEyebrow: "نظام الحركة",
    motionTitle: "الأجزاء المتحركة.",
    motionBody:
      "التفاعل ليس زينة؛ إنه بنية الصفحة. هذه هي المكونات التي تمنح هذا الاتجاه إيقاعه.",
    access: "الوصول",
    previewOnly: "معاينة فقط",
    inDevelopment: "قيد التطوير",
    license: "الترخيص",
    studioBuild: "مشروع استوديو",
    concept: "مفهوم",
    adapted: "مُكيَّف من ",
    under: " تحت ",
    originalLayer:
      ". النصوص والأعمال الفنية وطبقة القالب من AbdoLabs. اقرأ ملاحظات الترخيص.",
    readLicense: "اقرأ ملاحظات الترخيص",
    conceptNote:
      "هذا الاتجاه مفهوم أصلي من AbdoLabs. البناء الحي والمصدر غير منشورين بعد.",
    studioNote:
      "هذا مشروع استوديو موقّع يُعرض للمرجع فقط. لا تُوزَّع ملفات المصدر وملفات البناء وZIP.",
    goodFor: "مناسب لـ",
    teams: "الفرق",
    teamsValue: "استوديوهات ومستقلون",
    use: "الاستخدام",
    build: "البناء",
    defaultUse: "معرض أعمال، إطلاق، تحريري",
    licenseAttribution: "الترخيص والإسناد",
    signed:
      "كل اتجاه موقّع ويُعرض كمعاينة محمية. لا تُوزَّع ملفات المصدر وملفات البناء وZIP.",
    next: "الاتجاه التالي",
  },
} as const;

export default async function TemplatePage({ params }: TemplatePageProps) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const template = getTemplate(slug);

  if (!template) {
    notFound();
  }

  const text = copy[locale];
  const templateText = getTemplateCopy(template, locale);
  const next = getNextTemplate(template.slug);
  const isConcept = template.status === "concept";
  const isStudio = template.status === "studio";
  const hasPreview = !isConcept;
  const statusLabel = isConcept
    ? text.statusConcept
    : isStudio
      ? text.statusStudio
      : text.statusFree;
  const statusShort = isConcept
    ? text.shortConcept
    : isStudio
      ? text.shortStudio
      : text.shortFree;
  const commissionHref = `mailto:abdouosmani1dz@gmail.com?subject=${encodeURIComponent(
    locale === "ar"
      ? `طلب بناء مثل ${template.title}`
      : `Commission a build like ${template.title}`,
  )}`;
  const category = getUiCategory(locale, template.category);

  return (
    <article className="mh-detail">
      <div className="mh-shell">
        <div className="mh-detail-hero">
          <div className="mh-breadcrumb">
            <Link href="/">AbdoLabs</Link>
            <span>/</span>
            <Link href="/templates">{text.crumb}</Link>
            <span>/</span>
            <span>{template.title}</span>
          </div>

          <div className="mh-detail-head">
            <div>
              <span className="mh-eyebrow">
                {template.index} / {category} / {template.year}
              </span>
              <h1 className="mh-detail-title">{template.title}</h1>
              <p className="mh-detail-tagline">{templateText.tagline}</p>
            </div>

            <div className="mh-detail-side">
              <span className="mh-detail-category">{statusLabel}</span>
              <p>{templateText.description}</p>

              <div className="mh-detail-actions">
                <FavoriteButton
                  slug={template.slug}
                  title={template.title}
                  className="mh-favorite--detail"
                />
                {template.preview ? (
                  <a
                    className="mh-button"
                    href={template.preview}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {text.openPreview}
                    <ExternalIcon />
                  </a>
                ) : (
                  <Link className="mh-button" href="/pricing">
                    {text.joinList}
                    <ArrowUpRight />
                  </Link>
                )}

                <a className="mh-button mh-button--ghost" href={commissionHref}>
                  {text.similar}
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>

          <dl className="mh-detail-meta">
            <div>
              <dt>{text.format}</dt>
              <dd>{getTemplateFormat(template.format, locale)}</dd>
            </div>
            <div>
              <dt>{text.status}</dt>
              <dd>{statusShort}</dd>
            </div>
            <div>
              <dt>{text.release}</dt>
              <dd>{template.year}</dd>
            </div>
            <div>
              <dt>{text.category}</dt>
              <dd>{category}</dd>
            </div>
          </dl>

          <div className="mh-detail-cover">
            <Image
              src={template.cover}
              alt={`${template.title} — ${category}`}
              fill
              sizes="100vw"
              priority
              unoptimized={template.cover.endsWith(".svg")}
            />
            <span className="mh-detail-signature">
              <Signature compact />
            </span>
          </div>
        </div>
      </div>

      {template.preview ? (
        <section className="mh-preview-section">
          <div className="mh-shell">
            <div className="mh-section-head" data-reveal>
              <div className="mh-section-head-main">
                <span className="mh-eyebrow">
                  {text.liveEyebrow(template.index)}
                </span>
                <h2 className="mh-section-title">
                  {text.liveTitle1}
                  <em>{text.liveTitleEm}</em>
                </h2>
              </div>
              <div className="mh-section-aside">
                <p>{text.liveBody}</p>
              </div>
            </div>

            <div className="mh-browser">
              <div className="mh-browser-bar">
                <div className="mh-browser-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="mh-browser-url">
                  abdolabs.local{template.preview.replace("/index.html", "/")}
                </span>
                <a
                  className="mh-browser-open"
                  href={template.preview}
                  target="_blank"
                  rel="noreferrer"
                >
                  {text.openFull}
                  <ExternalIcon />
                </a>
              </div>
              <div className="mh-browser-body">
                <iframe
                  className="mh-preview-frame"
                  src={template.preview}
                  title={`${template.title} — ${locale === "ar" ? "معاينة حية" : "live preview"}`}
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  allow="autoplay; fullscreen; picture-in-picture"
                />
              </div>
            </div>

            <div className="mh-preview-note">
              <span>{text.scrollHint}</span>
              <a href={template.preview} target="_blank" rel="noreferrer">
                {text.openTab}
                <ExternalIcon />
              </a>
            </div>
          </div>
        </section>
      ) : (
        <section className="mh-preview-section">
          <div className="mh-shell">
            <div className="mh-concept-note">
              <span>
                <strong>{text.conceptStrong}</strong>
                {text.conceptNotice}
              </span>
            </div>
          </div>
        </section>
      )}

      <div className="mh-shell">
        <div className="mh-detail-grid">
          <div className="mh-detail-main">
            <div className="mh-detail-block">
              <span className="mh-eyebrow">{text.directionEyebrow}</span>
              <h2>{text.directionTitle}</h2>
              <p>{templateText.description}</p>
              <p>{hasPreview ? text.freeBody : text.conceptBody}</p>
            </div>

            <div className="mh-detail-block">
              <span className="mh-eyebrow">{text.structureEyebrow}</span>
              <h2>{text.structureTitle}</h2>
              <ul className="mh-section-list">
                {templateText.sections.map((section, index) => (
                  <li key={section}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {section}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mh-detail-block">
              <span className="mh-eyebrow">{text.motionEyebrow}</span>
              <h2>{text.motionTitle}</h2>
              <p>{text.motionBody}</p>
              <div className="mh-motion-list">
                {templateText.motion.map((item) => (
                  <span className="mh-chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="mh-detail-aside">
            <div className="mh-panel">
              <div className="mh-panel-title">
                <span>{text.access}</span>
                <span>
                  {hasPreview ? text.previewOnly : text.inDevelopment}
                </span>
              </div>
              <div className="mh-source-row">
                <span>{text.format}</span>
                <span>{getTemplateFormat(template.format, locale)}</span>
              </div>
              <div className="mh-source-row">
                <span>{text.release}</span>
                <span>{template.year}</span>
              </div>
              <div className="mh-source-row">
                <span>{text.license}</span>
                <span>
                  {template.license
                    ? template.license.name
                    : isConcept
                      ? text.concept
                      : text.studioBuild}
                </span>
              </div>

              <ContactButtons subject={`Project enquiry — ${template.title}`} />

              {template.license ? (
                <p className="mh-source-note">
                  {text.adapted}
                  <a
                    href={template.license.baseUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {template.license.baseDesign} by {template.license.author}
                  </a>
                  {text.under}
                  <a
                    href={template.license.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {template.license.name}
                  </a>
                  {text.originalLayer}{" "}
                  <Link href="/licenses">{text.readLicense}</Link>.
                </p>
              ) : isConcept ? (
                <p className="mh-source-note">{text.conceptNote}</p>
              ) : (
                <p className="mh-source-note">{text.studioNote}</p>
              )}
            </div>

            <div className="mh-panel">
              <div className="mh-panel-title">
                <span>{text.goodFor}</span>
                <span>{category}</span>
              </div>
              <div className="mh-source-row">
                <span>{text.teams}</span>
                <span>{text.teamsValue}</span>
              </div>
              <div className="mh-source-row">
                <span>{text.use}</span>
                <span>
                  {useByCategory[template.category]?.[locale] ??
                    text.defaultUse}
                </span>
              </div>
              <div className="mh-source-row">
                <span>{text.build}</span>
                <span>{getTemplateFormat(template.format, locale)}</span>
              </div>
              {template.license ? (
                <Link className="mh-source-row" href="/licenses">
                  <span>{text.licenseAttribution}</span>
                  <ArrowUpRight />
                </Link>
              ) : null}
            </div>

            <div className="mh-panel mh-panel--signed">
              <Signature />
              <p className="mh-source-note">{text.signed}</p>
            </div>
          </aside>
        </div>
      </div>

      <section className="mh-section" style={{ paddingTop: 0 }}>
        <div className="mh-shell">
          <Link href={`/templates/${next.slug}`} className="mh-next">
            <div className="mh-next-image">
              <Image
                src={next.cover}
                alt=""
                fill
                sizes="100vw"
                unoptimized={next.cover.endsWith(".svg")}
              />
            </div>
            <div className="mh-next-content">
              <div>
                <span>
                  {text.next} / {next.index}
                </span>
                <strong>{next.title}</strong>
              </div>
              <ArrowUpRight />
            </div>
          </Link>
        </div>
      </section>
    </article>
  );
}

function getUiCategory(
  locale: "en" | "ar",
  category: keyof typeof useByCategory,
) {
  if (locale !== "ar") return category;
  const labels: Record<string, string> = {
    Portfolio: "أعمال",
    Travel: "سفر",
    Ecommerce: "تجارة إلكترونية",
    "3D": "ثلاثي الأبعاد",
    Agency: "وكالات",
    Wellness: "عافية",
    SaaS: "SaaS",
    Fintech: "تقنية مالية",
    Music: "موسيقى",
  };
  return labels[category] ?? category;
}
