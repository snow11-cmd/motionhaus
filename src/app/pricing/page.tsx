/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ContactButtons } from "@/components/contact-buttons";
import {
  ArrowRight,
  ArrowUpRight,
  CubeIcon,
  LayersIcon,
  OrbitIcon,
  RocketIcon,
  SparkIcon,
} from "@/components/icons";
import { getLocale } from "@/lib/locale-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "ar" ? "الأسعار" : "Pricing",
    description:
      locale === "ar"
        ? "خمس نقاط بداية ثابتة لتصميم المواقع من AbdoLabs: الإطلاق $400، الاستوديو $800، المدار $1,200، الحركة $2,880، والتوقيع $5,850. مواقع ثلاثية الأبعاد وحركة ودعم كامل للعربية."
        : "Five fixed starting points for custom websites by AbdoLabs: Launch $400, Studio $800, Orbit $1,200, Motion $2,880 and Signature $5,850. 3D, motion and bilingual builds.",
  };
}

const planIcons = {
  rocket: RocketIcon,
  layers: LayersIcon,
  orbit: OrbitIcon,
  cube: CubeIcon,
  signature: SparkIcon,
} as const;

const copy = {
  en: {
    hero: {
      crumb: "Pricing",
      eyebrow: "Services / 2026",
      title1: "Clear scope. ",
      titleEm: "Clear price.",
      sub: "Five ways to work together — from a focused one-page site to a full 3D production. Every tier is designed, built and signed by AbdoLabs, with the price agreed before work starts.",
      meta: [
        "Five fixed starting points",
        "USD / 50% deposit",
        "Remote, worldwide",
      ],
    },
    band: {
      eyebrow: "How it works / 2026",
      title1: "Pick a starting point. ",
      titleEm: "Shape the rest.",
      body: "The prices below cover the core design and build. If your project needs more pages, a custom 3D scene or multilingual content, tell me the scope and I will confirm the final figure in writing before we begin.",
    },
    groups: [
      {
        key: "essentials",
        className: "mh-plans--two",
        eyebrow: "01 / Website essentials",
        title: "Simple sites, done properly.",
        note: "For a clean presence that loads fast, reads well and needs no maintenance.",
        plans: [
          {
            name: "Launch",
            label: "01 / One page",
            price: "$400",
            cadence: "fixed project",
            timeline: "1–2 weeks",
            description:
              "A focused one-page website for a new studio, a personal practice or a single offer.",
            features: [
              "One-page design, up to 5 sections",
              "Responsive build for phone, tablet and desktop",
              "Light motion and scroll reveals",
              "Contact section and email link",
              "Basic SEO, Open Graph and analytics",
              "Deployment and one revision round",
            ],
            action: "Start with Launch",
            href: "mailto:abdouosmani1dz@gmail.com?subject=Launch%20project%20enquiry",
            icon: "rocket",
            featured: false,
            flag: "",
          },
          {
            name: "Studio",
            label: "02 / Multi-page",
            price: "$800",
            cadence: "fixed project",
            timeline: "2–3 weeks",
            description:
              "A slightly larger site for a small business that needs room for services, work and contact.",
            features: [
              "Up to 4 pages with a shared design system",
              "Custom layout and typography for your brand",
              "Scroll motion, hover states and page transitions",
              "Contact form and social links",
              "SEO metadata, sitemap and analytics",
              "Deployment and two revision rounds",
            ],
            action: "Start with Studio",
            href: "mailto:abdouosmani1dz@gmail.com?subject=Studio%20project%20enquiry",
            icon: "layers",
            featured: false,
            flag: "",
          },
        ],
      },
      {
        key: "three-d",
        className: "mh-plans--three",
        eyebrow: "02 / 3D websites",
        title: "Websites you can feel.",
        note: "Real-time 3D, scroll choreography and a performance budget — built to load, not just to impress.",
        plans: [
          {
            name: "Orbit",
            label: "03 / 3D landing",
            price: "$1,200",
            cadence: "fixed project",
            timeline: "3–4 weeks",
            description:
              "A single-page 3D experience with one signature scene and a clear path to enquiry.",
            features: [
              "One-page art direction with a 3D hero",
              "Custom Three.js scene or product sequence",
              "Scroll-driven camera and reveal choreography",
              "Responsive fallback for low-power devices",
              "Performance pass and motion accessibility",
              "Deployment and two revision rounds",
            ],
            action: "Start with Orbit",
            href: "mailto:abdouosmani1dz@gmail.com?subject=Orbit%203D%20project%20enquiry",
            icon: "orbit",
            featured: false,
            flag: "",
          },
          {
            name: "Motion",
            label: "04 / Full 3D site",
            price: "$2,880",
            cadence: "fixed project",
            timeline: "5–6 weeks",
            description:
              "The full studio treatment: a multi-page site with 3D, motion systems and editorial content.",
            features: [
              "Up to 5 pages with a shared motion language",
              "Bespoke 3D hero and scroll-linked sequences",
              "Page transitions, custom cursor and micro-interactions",
              "Editable content structure for copy and images",
              "Performance budget, analytics and QA pass",
              "Deployment, three revision rounds and 14 days of support",
            ],
            action: "Start with Motion",
            href: "mailto:abdouosmani1dz@gmail.com?subject=Motion%203D%20project%20enquiry",
            icon: "cube",
            featured: true,
            flag: "Start here",
          },
          {
            name: "Signature",
            label: "05 / Flagship",
            price: "$5,850",
            cadence: "fixed project",
            timeline: "6–8 weeks",
            description:
              "A flagship interactive production for a launch, a campaign or a brand that needs to stand apart.",
            features: [
              "Up to 8 pages with full art direction",
              "Advanced WebGL scene or interactive product story",
              "Sound design and motion direction (optional)",
              "Bilingual EN / AR with full RTL support",
              "CMS integration for ongoing publishing",
              "Launch support and 30 days of priority care",
            ],
            action: "Start with Signature",
            href: "mailto:abdouosmani1dz@gmail.com?subject=Signature%203D%20project%20enquiry",
            icon: "signature",
            featured: false,
            flag: "",
          },
        ],
      },
    ],
    timelineLabel: "Timeline",
    featuredExtra: "See selected work first",
    note: "All prices are starting points in USD. Projects begin with a 50% deposit and the balance is due before launch. Domains, hosting, paid fonts and third-party subscriptions are billed separately at cost. Scope, timeline and deliverables are confirmed in writing before any work starts.",
    faqs: [
      {
        question: "What do the prices include?",
        answer:
          "Every tier covers art direction, interface design, front-end development and deployment. The feature list on each card is the baseline; anything beyond it is quoted and agreed before work begins.",
      },
      {
        question: "How do payments work?",
        answer:
          "A 50% deposit secures the schedule. The remaining 50% is due before the site goes live. Payments are accepted by Stripe or bank transfer and are issued in USD; local taxes may apply.",
      },
      {
        question: "How long will my project take?",
        answer:
          "Launch takes 1–2 weeks, Studio 2–3, Orbit 3–4, Motion 5–6 and Signature 6–8. The timeline starts when the deposit clears and the content is ready; delays in feedback move the delivery date.",
      },
      {
        question: "Can I change the scope of a tier?",
        answer:
          "Yes. Add pages, a CMS, Arabic content or a larger 3D scene and you will receive a revised fixed quote before the extra work is scheduled. Nothing is added without your approval.",
      },
      {
        question: "What is not included?",
        answer:
          "Domains, hosting, paid fonts, stock photography, copywriting, translation and third-party subscriptions are not included unless listed. Ongoing maintenance is available as a small monthly retainer.",
      },
      {
        question: "Can I download or reuse a preview?",
        answer:
          "No. Every preview is a display-only showcase. Source files and ZIPs are not distributed, and previews are not licensed for reuse. If you want a similar feeling, commission an original build for your brand.",
      },
    ],
    faq: {
      eyebrow: "Questions / 06",
      title1: "Before you ",
      titleEm: "build.",
    },
    cta: {
      eyebrow: "Selected work / Start here",
      title1: "Look first. ",
      titleEm: "Then commission.",
      button: "View selected work",
      note: "Replies by email, Telegram or Instagram.",
    },
  },
  ar: {
    hero: {
      crumb: "الأسعار",
      eyebrow: "الخدمات / 2026",
      title1: "نطاق واضح. ",
      titleEm: "سعر واضح.",
      sub: "خمس طرق للعمل معًا — من موقع مركّز من صفحة واحدة إلى إنتاج ثلاثي الأبعاد كامل. كل فئة مصممة ومبنية وموقعة من AbdoLabs، والسعر يُتفق عليه قبل بدء العمل.",
      meta: ["خمس نقاط بداية ثابتة", "دولار / دفعة 50%", "عن بُعد، من أي مكان"],
    },
    band: {
      eyebrow: "كيف نعمل / 2026",
      title1: "اختر نقطة البداية. ",
      titleEm: "وشكّل الباقي.",
      body: "الأسعار أدناه تغطي التصميم والبناء الأساسي. إن كان مشروعك يحتاج صفحات أكثر أو مشهدًا ثلاثي الأبعاد مخصصًا أو محتوى متعدد اللغات، أخبرني بالنطاق وسأؤكد الرقم النهائي كتابيًا قبل البدء.",
    },
    groups: [
      {
        key: "essentials",
        className: "mh-plans--two",
        eyebrow: "01 / أساسيات الموقع",
        title: "مواقع بسيطة، تُنفَّذ باحتراف.",
        note: "لحضور نظيف يُحمَّل بسرعة، يُقرأ بوضوح، ولا يحتاج صيانة.",
        plans: [
          {
            name: "الإطلاق",
            label: "01 / صفحة واحدة",
            price: "$400",
            cadence: "مشروع بسعر ثابت",
            timeline: "1–2 أسبوع",
            description:
              "موقع مركّز من صفحة واحدة لاستوديو جديد أو ممارسة شخصية أو عرض واحد.",
            features: [
              "تصميم صفحة واحدة حتى 5 أقسام",
              "بناء متجاوب للهاتف والجهاز اللوحي والحاسوب",
              "حركة خفيفة وظهور عند التمرير",
              "قسم تواصل ورابط بريد",
              "SEO أساسي وOpen Graph وتحليلات",
              "نشر وجولة مراجعة واحدة",
            ],
            action: "ابدأ بالإطلاق",
            href: "mailto:abdouosmani1dz@gmail.com?subject=Launch%20project%20enquiry",
            icon: "rocket",
            featured: false,
            flag: "",
          },
          {
            name: "الاستوديو",
            label: "02 / متعدد الصفحات",
            price: "$800",
            cadence: "مشروع بسعر ثابت",
            timeline: "2–3 أسابيع",
            description:
              "موقع أكبر قليلًا لشركة صغيرة تحتاج مساحة للخدمات والأعمال والتواصل.",
            features: [
              "حتى 4 صفحات بنظام تصميم مشترك",
              "تخطيط وطباعة مخصصة لعلامتك",
              "حركة تمرير وحالات تفاعل وانتقالات صفحات",
              "نموذج تواصل وروابط اجتماعية",
              "بيانات SEO وخريطة موقع وتحليلات",
              "نشر وجولتا مراجعة",
            ],
            action: "ابدأ بالاستوديو",
            href: "mailto:abdouosmani1dz@gmail.com?subject=Studio%20project%20enquiry",
            icon: "layers",
            featured: false,
            flag: "",
          },
        ],
      },
      {
        key: "three-d",
        className: "mh-plans--three",
        eyebrow: "02 / مواقع ثلاثية الأبعاد",
        title: "مواقع تُحسّ، لا تُشاهد فقط.",
        note: "مشاهد Three.js حقيقية وحركة مرتبطة بالتمرير وميزانية أداء — مبنية لتُحمَّل، لا لتُبهر فقط.",
        plans: [
          {
            name: "المدار",
            label: "03 / هبوط ثلاثي الأبعاد",
            price: "$1,200",
            cadence: "مشروع بسعر ثابت",
            timeline: "3–4 أسابيع",
            description:
              "تجربة ثلاثية الأبعاد من صفحة واحدة بمشهد مميز ومسار واضح للتواصل.",
            features: [
              "إدارة فنية لصفحة واحدة مع واجهة ثلاثية الأبعاد",
              "مشهد Three.js مخصص أو تسلسل منتج",
              "كاميرا مرتبطة بالتمرير وظهور متتابع",
              "بديل متجاوب للأجهزة منخفضة القدرة",
              "تحسين الأداء وإتاحة الحركة",
              "نشر وجولتا مراجعة",
            ],
            action: "ابدأ بالمدار",
            href: "mailto:abdouosmani1dz@gmail.com?subject=Orbit%203D%20project%20enquiry",
            icon: "orbit",
            featured: false,
            flag: "",
          },
          {
            name: "الحركة",
            label: "04 / موقع ثلاثي الأبعاد كامل",
            price: "$2,880",
            cadence: "مشروع بسعر ثابت",
            timeline: "5–6 أسابيع",
            description:
              "المعالجة الكاملة: موقع متعدد الصفحات مع ثلاثي الأبعاد ونظام حركة ومحتوى تحريري.",
            features: [
              "حتى 5 صفحات بلغة حركة مشتركة",
              "واجهة ثلاثية الأبعاد مخصصة وتسلسلات مرتبطة بالتمرير",
              "انتقالات صفحات ومؤشر مخصص وتفاعلات دقيقة",
              "بنية محتوى قابلة للتحرير للنصوص والصور",
              "ميزانية أداء وتحليلات وفحص جودة",
              "نشر وثلاث جولات مراجعة و14 يومًا من الدعم",
            ],
            action: "ابدأ بالحركة",
            href: "mailto:abdouosmani1dz@gmail.com?subject=Motion%203D%20project%20enquiry",
            icon: "cube",
            featured: true,
            flag: "ابدأ هنا",
          },
          {
            name: "التوقيع",
            label: "05 / الإصدار الرائد",
            price: "$5,850",
            cadence: "مشروع بسعر ثابت",
            timeline: "6–8 أسابيع",
            description:
              "إنتاج تفاعلي رائد لإطلاق أو حملة أو علامة تحتاج أن تتميّز.",
            features: [
              "حتى 8 صفحات بإدارة فنية كاملة",
              "مشهد WebGL متقدم أو قصة منتج تفاعلية",
              "تصميم صوتي واتجاه حركة (اختياري)",
              "ثنائي اللغة EN / AR بدعم RTL كامل",
              "تكامل CMS للنشر المستمر",
              "دعم إطلاق و30 يومًا من الرعاية ذات الأولوية",
            ],
            action: "ابدأ بالتوقيع",
            href: "mailto:abdouosmani1dz@gmail.com?subject=Signature%203D%20project%20enquiry",
            icon: "signature",
            featured: false,
            flag: "",
          },
        ],
      },
    ],
    timelineLabel: "المدة",
    featuredExtra: "شاهد الأعمال المختارة أولًا",
    note: "جميع الأسعار نقاط بداية بالدولار الأمريكي. يبدأ المشروع بدفعة 50%، ويُستحق النصف المتبقي قبل الإطلاق. النطاقات والاستضافة والخطوط المدفوعة والاشتراكات الخارجية تُحتسب منفصلة بسعر التكلفة. يُثبَّت النطاق والجدول والتسليمات كتابيًا قبل أي عمل.",
    faqs: [
      {
        question: "ماذا تشمل الأسعار؟",
        answer:
          "كل فئة تشمل الإدارة الفنية وتصميم الواجهة وتطوير الواجهة الأمامية والنشر. قائمة المزايا في كل بطاقة هي الحد الأساسي؛ وأي إضافة تُسعَّر ويُتفق عليها قبل بدء العمل.",
      },
      {
        question: "كيف تعمل المدفوعات؟",
        answer:
          "دفعة 50% تحجز الجدول الزمني، ويُستحق النصف المتبقي قبل نشر الموقع. تُقبل المدفوعات عبر Stripe أو التحويل البنكي بالدولار الأمريكي، وقد تُطبَّق ضرائب محلية.",
      },
      {
        question: "كم يستغرق المشروع؟",
        answer:
          "الإطلاق 1–2 أسبوع، الاستوديو 2–3، المدار 3–4، الحركة 5–6، والتوقيع 6–8. يبدأ الجدول عند وصول الدفعة وجاهزية المحتوى؛ تأخّر الملاحظات يؤجّل التسليم.",
      },
      {
        question: "هل يمكنني تعديل نطاق الفئة؟",
        answer:
          "نعم. أضف صفحات أو CMS أو محتوى عربيًا أو مشهدًا أكبر، وستحصل على عرض سعر ثابت معدّل قبل جدولة العمل الإضافي. لا يُضاف شيء دون موافقتك.",
      },
      {
        question: "ما غير المشمول؟",
        answer:
          "النطاقات والاستضافة والخطوط المدفوعة والصور المخزّنة وكتابة المحتوى والترجمة والاشتراكات الخارجية غير مشمولة إلا إذا ذُكرت. الصيانة المستمرة متاحة برسم شهري صغير.",
      },
      {
        question: "هل يمكنني تنزيل معاينة أو إعادة استخدامها؟",
        answer:
          "لا. كل معاينة للعرض فقط. لا تُوزَّع ملفات المصدر ولا ملفات ZIP، والمعاينات غير مرخّصة لإعادة الاستخدام. إن أردت إحساسًا مشابهًا، اطلب بناءً أصليًا لعلامتك.",
      },
    ],
    faq: {
      eyebrow: "أسئلة / 06",
      title1: "قبل أن ",
      titleEm: "تبني.",
    },
    cta: {
      eyebrow: "أعمال مختارة / ابدأ هنا",
      title1: "انظر أولًا. ",
      titleEm: "ثم اطلب.",
      button: "شاهد الأعمال المختارة",
      note: "أرد عبر البريد أو تلغرام أو إنستغرام.",
    },
  },
} as const;

export default async function PricingPage() {
  const locale = await getLocale();
  const text = copy[locale];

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

      <section className="mh-section mh-band--paper">
        <div className="mh-shell">
          <div className="mh-commission-band">
            <div>
              <span className="mh-eyebrow">{text.band.eyebrow}</span>
              <h2>
                {text.band.title1}
                <em>{text.band.titleEm}</em>
              </h2>
              <p>{text.band.body}</p>
            </div>
            <ContactButtons small />
          </div>

          <div className="mh-price-groups">
            {text.groups.map((group) => (
              <section className="mh-price-group" key={group.key}>
                <div className="mh-price-group-head" data-reveal>
                  <div>
                    <span className="mh-eyebrow">{group.eyebrow}</span>
                    <h2>{group.title}</h2>
                  </div>
                  <p>{group.note}</p>
                </div>

                <div className={`mh-plans ${group.className}`}>
                  {group.plans.map((plan, index) => {
                    const PlanIcon = planIcons[plan.icon];
                    return (
                      <article
                        key={plan.name}
                        className={`mh-plan ${plan.featured ? "mh-plan--featured" : ""}`}
                        data-reveal
                        style={
                          { "--delay": `${index * 0.07}s` } as CSSProperties
                        }
                      >
                        <div className="mh-plan-top">
                          <span className="mh-plan-icon">
                            <PlanIcon />
                          </span>
                          <span className="mh-plan-label">{plan.label}</span>
                          {plan.featured ? (
                            <span className="mh-plan-flag">{plan.flag}</span>
                          ) : null}
                        </div>
                        <h2>{plan.name}</h2>
                        <div className="mh-plan-price">
                          <strong>{plan.price}</strong>
                          <span>{plan.cadence}</span>
                        </div>
                        <p>{plan.description}</p>
                        <div className="mh-plan-time">
                          <span>{text.timelineLabel}</span>
                          <strong>{plan.timeline}</strong>
                        </div>

                        <ul className="mh-plan-list">
                          {plan.features.map((feature) => (
                            <li key={feature}>{feature}</li>
                          ))}
                        </ul>

                        <div className="mh-plan-actions">
                          <a
                            className={`mh-button ${plan.featured ? "" : "mh-button--ghost"}`}
                            href={plan.href}
                          >
                            {plan.action}
                            <ArrowUpRight />
                          </a>
                          {plan.featured ? (
                            <Link
                              className="mh-button mh-button--ghost"
                              href="/templates"
                            >
                              {text.featuredExtra}
                            </Link>
                          ) : null}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          <p className="mh-note">{text.note}</p>

          <div className="mh-faq">
            <div className="mh-section-head" data-reveal>
              <div className="mh-section-head-main">
                <span className="mh-eyebrow">{text.faq.eyebrow}</span>
                <h2 className="mh-section-title">
                  {text.faq.title1}
                  <em>{text.faq.titleEm}</em>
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
        </div>
      </section>

      <section className="mh-cta">
        <div className="mh-cta-orbit" aria-hidden="true" />
        <div className="mh-cta-inner">
          <div className="mh-cta-copy" data-reveal>
            <span className="mh-eyebrow">{text.cta.eyebrow}</span>
            <h2 className="mh-cta-title">
              {text.cta.title1}
              <em>{text.cta.titleEm}</em>
            </h2>
          </div>
          <div
            className="mh-cta-actions"
            data-reveal
            style={{ "--delay": "0.1s" } as CSSProperties}
          >
            <Link className="mh-button" href="/templates">
              {text.cta.button}
              <ArrowRight />
            </Link>
            <ContactButtons small />
            <span>{text.cta.note}</span>
          </div>
        </div>
      </section>
    </>
  );
}
