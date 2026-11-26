/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { Signature } from "@/components/signature";
import { templates } from "@/data/templates";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "ar" ? "الترخيص والملكية" : "Licensing & ownership",
    description:
      locale === "ar"
        ? "كيف يُنسَب معرض AbdoLabs ويُحمى: قواعد تصميم CC BY 3.0 وMIT، أعمال فنية وتواقيع أصلية، معاينات للعرض فقط وشروط التكليف."
        : "How the AbdoLabs showcase is credited and protected: CC BY 3.0 and MIT design bases, original artwork and signatures, display-only previews and commission terms.",
  };
}

const licensedBuilds = templates.flatMap((template) =>
  template.license ? [{ ...template, license: template.license }] : [],
);

const copy = {
  en: {
    principles: [
      {
        index: "01",
        title: "CC BY 3.0",
        copy: "Six showcase builds adapt HTML5 UP design bases. The upstream license requires credit for the design base. The AbdoLabs copy, artwork, motion and signature are a separate original layer and are not licensed for reuse.",
      },
      {
        index: "02",
        title: "MIT",
        copy: "Mercer adapts the Start Bootstrap Shop Homepage. The MIT license covers that design base and its notice. The AbdoLabs layer remains original work and is not distributed as a template.",
      },
      {
        index: "03",
        title: "Original layer",
        copy: "The AbdoLabs copy, theme CSS, SVG artwork and signature are original to this studio. They are shown for reference only. Do not copy, resell or redeploy them, and do not imply that AbdoLabs endorses your project or use the AbdoLabs name as your own.",
      },
    ],
    published: [
      ["Live preview", "Interactive showcase"],
      ["Credit line", "Design base and license"],
      ["Signature", "AbdoLabs ownership mark"],
      ["Build notes", "Private / not distributed"],
    ],
    faqs: [
      {
        question: "Can I download a template?",
        answer:
          "No. Every entry is a display-only showcase. The page files, assets, build files and ZIPs are not distributed. The previews are signed and protected so the work cannot be copied, resold or reused as a template.",
      },
      {
        question: "Can I use a showcase build for a client?",
        answer:
          "No. The preview is for reference only. The credited design base is recorded, but the AbdoLabs layer is original and not licensed for reuse. Commission an original build for the client instead; it is designed for that brand and handed over with a clear project license.",
      },
      {
        question: "Do the studio concepts have a license?",
        answer:
          "Not yet. Nocturne, Serein, Kite, Atlas and Halo are original AbdoLabs design studies. Their covers are published for reference; the live builds and source are not distributed.",
      },
      {
        question: "What about the artwork and fonts?",
        answer:
          "All SVG artwork in the showcases was created for AbdoLabs. The fonts are self-hosted and licensed under the SIL Open Font License 1.1. They are used inside the live preview but are not distributed as a package.",
      },
    ],
    hero: {
      crumb: "Licensing",
      eyebrow: "Licensing / Ownership / 2026",
      title1: "Clear bases. ",
      titleEm: "Signed work.",
      sub: "The portfolio is a showcase. Nothing is available for download or reuse as a template. The underlying design bases and their credits are recorded here; every AbdoLabs layer is original, signed and protected.",
      meta: ["CC BY 3.0", "MIT", "Display only"],
    },
    short: {
      eyebrow: "The short version / 01",
      title1: "Three layers. ",
      titleEm: "One record.",
      body: "Each build combines a credited design base, an AbdoLabs theme layer and self-hosted fonts. The credit record stays visible on the page; the source package does not leave the studio.",
      note: "The upstream license is credited here and on each detail page. Nothing on this page replaces the actual license; it explains the design base and the ownership boundary around the AbdoLabs layer.",
    },
    builds: {
      eyebrow: "Build by build / 02",
      title1: "Know the ",
      titleEm: "base.",
      body: "Every credited build lists its design base and license on the detail page. The preview stays open to study; the source does not leave the studio.",
      base: "Design base:",
      license: "License:",
      adapted:
        " Adapted by AbdoLabs with new copy, artwork, palette, typography and responsive layout.",
      open: "Open direction",
    },
    practice: {
      eyebrow: "In practice / 03",
      title1: "Credit the base. ",
      titleEm: "Keep the signature.",
      body: "The credited design base is recorded in the page and in this record. The AbdoLabs layer—copy, artwork, motion and signature—is original and is not licensed for reuse. These examples show how the credit is recorded.",
      attributionEyebrow: "Attribution examples",
      attributionTitle: "Short, specific, visible.",
      attributionBody:
        "The credit sits where a visitor can find it: the footer, a credits page or the colophon. It names the design base, the license and the adaptation.",
      example: "Example",
      commercialEyebrow: "Commercial work",
      commercialTitle: "Commission the client site. Own the result.",
      commercialBody:
        "The showcase builds are not sold or licensed as templates. For a client, commission an original build: it is designed for that brand, credited correctly and handed over with a project license.",
      membershipBody:
        "Commissioned projects are built from scratch for your brand and handed over with a clear project license. They do not include source downloads or a license to reuse the AbdoLabs showcase builds.",
      viewWork: "View selected work",
      startProject: "Start a project",
      publishedTitle: "What is published",
      publishedCount: "19 directions",
      commission: "Commission a build",
      signedNote:
        "Every showcase is signed. If a credit line is unclear or you want to commission a direction, write to ",
    },
    questions: {
      eyebrow: "Questions / 04",
      title1: "Before you ",
      titleEm: "commission.",
    },
  },
  ar: {
    principles: [
      {
        index: "01",
        title: "CC BY 3.0",
        copy: "ستة من بناءات المعرض مبنية على قواعد تصميم من HTML5 UP. يطلب الترخيص الأصلي الإسناد لقاعدة التصميم. نصوص AbdoLabs والأعمال الفنية والحركة والتوقيع طبقة أصلية منفصلة وغير مرخّصة لإعادة الاستخدام.",
      },
      {
        index: "02",
        title: "MIT",
        copy: "Mercer مبني على Shop Homepage من Start Bootstrap. يغطي ترخيص MIT قاعدة التصميم تلك وإشعارها. تبقى طبقة AbdoLabs عملًا أصليًا ولا تُوزَّع كقالب.",
      },
      {
        index: "03",
        title: "الطبقة الأصلية",
        copy: "نصوص AbdoLabs وCSS القالب وأعمال SVG والتوقيع أصلية لهذا الاستوديو. تُعرض للمرجع فقط. لا تنسخها أو تبعها أو تُعيد نشرها، ولا تُوحِ بأن AbdoLabs تؤيد مشروعك، ولا تستخدم اسم AbdoLabs كاسمك.",
      },
    ],
    published: [
      ["المعاينة الحية", "معرض تفاعلي"],
      ["سطر الإسناد", "قاعدة التصميم والترخيص"],
      ["التوقيع", "علامة ملكية AbdoLabs"],
      ["ملاحظات البناء", "خاصة / لا تُوزَّع"],
    ],
    faqs: [
      {
        question: "هل يمكنني تنزيل قالب؟",
        answer:
          "لا. كل مدخل للعرض فقط. لا تُوزَّع ملفات الصفحة والأصول وملفات البناء وZIP. المعاينات موقّعة ومحمية حتى لا يمكن نسخ العمل أو إعادة بيعه أو استخدامه كقالب.",
      },
      {
        question: "هل يمكنني استخدام بناء معرض لعميل؟",
        answer:
          "لا. المعاينة للمرجع فقط. قاعدة التصميم الموثّقة مسجّلة، لكن طبقة AbdoLabs أصلية وغير مرخّصة لإعادة الاستخدام. اطلب بناءً أصليًا للعميل بدلًا من ذلك؛ يُصمم لتلك العلامة ويُسلَّم بترخيص مشروع واضح.",
      },
      {
        question: "هل لمفاهيم الاستوديو ترخيص؟",
        answer:
          "ليس بعد. Nocturne وSerein وKite وAtlas وHalo دراسات تصميم أصلية من AbdoLabs. أغلفتها منشورة للمرجع؛ البناءات الحية والمصدر لا تُوزَّع.",
      },
      {
        question: "ماذا عن الأعمال الفنية والخطوط؟",
        answer:
          "كل أعمال SVG في المعارض أُنشئت لـ AbdoLabs. الخطوط مستضافة ذاتيًا ومرخّصة تحت SIL Open Font License 1.1. تُستخدم داخل المعاينة الحية لكنها لا تُوزَّع كحزمة.",
      },
    ],
    hero: {
      crumb: "الترخيص",
      eyebrow: "الترخيص / الملكية / 2026",
      title1: "قواعد واضحة. ",
      titleEm: "عمل موقّع.",
      sub: "هذا المعرض للاستعراض فقط. لا شيء متاح للتنزيل أو إعادة الاستخدام كقالب. تُسجَّل هنا قواعد التصميم الموثّقة وإسناداتها؛ وكل طبقة من AbdoLabs أصلية وموقّعة ومحمية.",
      meta: ["CC BY 3.0", "MIT", "للعرض فقط"],
    },
    short: {
      eyebrow: "النسخة المختصرة / 01",
      title1: "ثلاث طبقات. ",
      titleEm: "سجل واحد.",
      body: "يجمع كل بناء بين قاعدة تصميم موثّقة وطبقة قالب من AbdoLabs وخطوط مستضافة ذاتيًا. يبقى سجل الإسناد ظاهرًا على الصفحة؛ وحزمة المصدر لا تغادر الاستوديو.",
      note: "يُسند الترخيص الأصلي هنا وعلى كل صفحة تفاصيل. لا شيء في هذه الصفحة يحل محل الترخيص الفعلي؛ إنها تشرح قاعدة التصميم وحدود الملكية حول طبقة AbdoLabs.",
    },
    builds: {
      eyebrow: "بناءً تلو الآخر / 02",
      title1: "اعرف ",
      titleEm: "القاعدة.",
      body: "كل بناء موثّق يذكر قاعدة تصميمه وترخيصه في صفحة التفاصيل. تبقى المعاينة مفتوحة للدراسة؛ والمصدر لا يغادر الاستوديو.",
      base: "قاعدة التصميم:",
      license: "الترخيص:",
      adapted:
        " كيّفها AbdoLabs بنصوص وأعمال فنية ولوحة ألوان وطباعة وتخطيط متجاوب جديد.",
      open: "افتح الاتجاه",
    },
    practice: {
      eyebrow: "عمليًا / 03",
      title1: "أسند القاعدة. ",
      titleEm: "احتفظ بالتوقيع.",
      body: "تُسند قاعدة التصميم الموثّقة في الصفحة وفي هذا السجل. طبقة AbdoLabs — النصوص والأعمال الفنية والحركة والتوقيع — أصلية وغير مرخّصة لإعادة الاستخدام. توضح هذه الأمثلة كيفية تسجيل الإسناد.",
      attributionEyebrow: "أمثلة الإسناد",
      attributionTitle: "قصير، محدد، ظاهر.",
      attributionBody:
        "يظهر الإسناد حيث يستطيع الزائر إيجاده: التذييل أو صفحة الحقوق أو صفحة البيانات. يذكر قاعدة التصميم والترخيص والتكييف.",
      example: "مثال",
      commercialEyebrow: "العمل التجاري",
      commercialTitle: "اطلب موقع العميل. امتلك النتيجة.",
      commercialBody:
        "بناءات المعرض لا تُباع ولا تُرخَّص كقوالب. للعميل، اطلب بناءً أصليًا: يُصمم لتلك العلامة ويُسند بشكل صحيح ويُسلَّم بترخيص مشروع.",
      membershipBody:
        "المشاريع المخصّصة تُبنى من الصفر لعلامتك وتُسلَّم بترخيص مشروع واضح. لا تشمل تنزيلات المصدر أو ترخيصًا لإعادة استخدام بناءات معرض AbdoLabs.",
      viewWork: "شاهد الأعمال المختارة",
      startProject: "ابدأ مشروعًا",
      publishedTitle: "ما يُنشر",
      publishedCount: "19 اتجاهًا",
      commission: "اطلب بناءً أصليًا",
      signedNote:
        "كل معرض موقّع. إن كان سطر الإسناد غير واضح أو أردت طلب اتجاه، اكتب إلى ",
    },
    questions: {
      eyebrow: "أسئلة / 04",
      title1: "قبل أن ",
      titleEm: "تطلب.",
    },
  },
} as const;

export default async function LicensesPage() {
  const locale = await getLocale();
  const text = copy[locale];
  const uiCopy = getUi(locale);

  return (
    <>
      <section className="mh-page-hero">
        <div className="mh-shell">
          <div className="mh-breadcrumb">
            <Link href="/">AbdoLabs</Link>
            <span>/</span>
            <span>{text.hero.crumb}</span>
          </div>

          <span className="mh-eyebrow">{text.hero.eyebrow}</span>
          <h1 className="mh-page-title">
            {text.hero.title1}
            <em>{text.hero.titleEm}</em>
          </h1>
          <p className="mh-page-sub">{text.hero.sub}</p>
          <div className="mh-page-meta">
            {text.hero.meta.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="mh-section">
        <div className="mh-shell">
          <div className="mh-section-head" data-reveal>
            <div className="mh-section-head-main">
              <span className="mh-eyebrow">{text.short.eyebrow}</span>
              <h2 className="mh-section-title">
                {text.short.title1}
                <em>{text.short.titleEm}</em>
              </h2>
            </div>
            <div className="mh-section-aside">
              <p>{text.short.body}</p>
            </div>
          </div>

          <div className="mh-principles">
            {text.principles.map((principle) => (
              <article className="mh-principle" key={principle.index}>
                <span>{principle.index}</span>
                <h3>{principle.title}</h3>
                <p>{principle.copy}</p>
              </article>
            ))}
          </div>

          <p className="mh-note">{text.short.note}</p>
        </div>
      </section>

      <section className="mh-section" style={{ paddingTop: 0 }}>
        <div className="mh-shell">
          <div className="mh-section-head" data-reveal>
            <div className="mh-section-head-main">
              <span className="mh-eyebrow">{text.builds.eyebrow}</span>
              <h2 className="mh-section-title">
                {text.builds.title1}
                <em>{text.builds.titleEm}</em>
              </h2>
            </div>
            <div className="mh-section-aside">
              <p>{text.builds.body}</p>
            </div>
          </div>

          <div className="mh-faq">
            {licensedBuilds.map((template) => (
              <div className="mh-faq-item" key={template.slug}>
                <div>
                  <span className="mh-eyebrow">
                    {template.index} /{" "}
                    {uiCopy.categories[template.category] ?? template.category}
                  </span>
                  <h3>
                    <Link href={`/templates/${template.slug}`}>
                      {template.title}
                    </Link>
                  </h3>
                </div>
                <div>
                  <p>
                    {text.builds.base}{" "}
                    <a
                      href={template.license.baseUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {template.license.baseDesign} by {template.license.author}
                    </a>
                    . {text.builds.license}{" "}
                    <a
                      href={template.license.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {template.license.name}
                    </a>
                    .{text.builds.adapted}
                  </p>
                  <Link
                    className="mh-link-arrow"
                    href={`/templates/${template.slug}`}
                    style={{ marginTop: 14 }}
                  >
                    {text.builds.open}
                    <ArrowUpRight />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mh-section" style={{ paddingTop: 0 }}>
        <div className="mh-shell">
          <div className="mh-section-head" data-reveal>
            <div className="mh-section-head-main">
              <span className="mh-eyebrow">{text.practice.eyebrow}</span>
              <h2 className="mh-section-title">
                {text.practice.title1}
                <em>{text.practice.titleEm}</em>
              </h2>
            </div>
            <div className="mh-section-aside">
              <p>{text.practice.body}</p>
            </div>
          </div>

          <div className="mh-detail-grid">
            <div className="mh-detail-main">
              <div className="mh-detail-block">
                <span className="mh-eyebrow">
                  {text.practice.attributionEyebrow}
                </span>
                <h2>{text.practice.attributionTitle}</h2>
                <p>{text.practice.attributionBody}</p>
                <div className="mh-code-block">
                  <div className="mh-code-block-head">
                    <span>HTML5 UP / CC BY 3.0</span>
                    <span>{text.practice.example}</span>
                  </div>
                  <pre>{`Design base: Story by HTML5 UP (CC BY 3.0).
Adapted by AbdoLabs. Changes: copy, artwork, palette and layout.`}</pre>
                </div>
                <div className="mh-code-block" style={{ marginTop: 14 }}>
                  <div className="mh-code-block-head">
                    <span>Start Bootstrap / MIT</span>
                    <span>{text.practice.example}</span>
                  </div>
                  <pre>{`Design base: Shop Homepage by Start Bootstrap (MIT).
Adapted by AbdoLabs. Copyright (c) 2013-2023 Start Bootstrap LLC.`}</pre>
                </div>
              </div>

              <div className="mh-detail-block">
                <span className="mh-eyebrow">
                  {text.practice.commercialEyebrow}
                </span>
                <h2>{text.practice.commercialTitle}</h2>
                <p>{text.practice.commercialBody}</p>
                <p>{text.practice.membershipBody}</p>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 10,
                    marginTop: 22,
                  }}
                >
                  <Link className="mh-button" href="/templates">
                    {text.practice.viewWork}
                    <ArrowRight />
                  </Link>
                  <a
                    className="mh-button mh-button--ghost"
                    href="mailto:abdouosmani1dz@gmail.com?subject=Commission%20an%20AbdoLabs%20build"
                  >
                    {text.practice.startProject}
                    <ArrowUpRight />
                  </a>
                </div>
              </div>
            </div>

            <aside className="mh-detail-aside">
              <div className="mh-panel">
                <div className="mh-panel-title">
                  <span>{text.practice.publishedTitle}</span>
                  <span>{text.practice.publishedCount}</span>
                </div>
                {text.published.map(([item, value]) => (
                  <div className="mh-source-row" key={item}>
                    <span>{item}</span>
                    <span>{value}</span>
                  </div>
                ))}
                <a
                  className="mh-button"
                  href="mailto:abdouosmani1dz@gmail.com?subject=Commission%20an%20AbdoLabs%20build"
                >
                  {text.practice.commission}
                  <ArrowUpRight />
                </a>
              </div>

              <div className="mh-panel mh-panel--signed">
                <Signature />
                <p className="mh-source-note">
                  {text.practice.signedNote}
                  <a href="mailto:abdouosmani1dz@gmail.com">
                    abdouosmani1dz@gmail.com
                  </a>
                  .
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="mh-section" style={{ paddingTop: 0 }}>
        <div className="mh-shell">
          <div className="mh-section-head" data-reveal>
            <div className="mh-section-head-main">
              <span className="mh-eyebrow">{text.questions.eyebrow}</span>
              <h2 className="mh-section-title">
                {text.questions.title1}
                <em>{text.questions.titleEm}</em>
              </h2>
            </div>
          </div>

          {text.faqs.map((faq) => (
            <div className="mh-faq-item" key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
