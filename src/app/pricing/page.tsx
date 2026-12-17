/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ContactButtons } from "@/components/contact-buttons";
import {
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
} from "@/components/icons";
import { mailto } from "@/lib/contact";
import { getLocale } from "@/lib/locale-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "ar" ? "الأسعار" : "Pricing",
    description:
      locale === "ar"
        ? "أسعار واضحة لتصميم وتطوير المواقع من عبدو عثماني: الإطلاق 400$، الاستوديو 800$، المدار 1,200$، الحركة 2,880$، والتوقيع 5,850$. عرض ثابت مكتوب قبل البدء."
        : "Clear website pricing from Abdo Osmani: Launch $400, Studio $800, Orbit $1,200, Motion $2,880 and Signature $5,850. Fixed quote in writing before work starts.",
  };
}

const copy = {
  en: {
    hero: {
      kicker: "Pricing / 2026",
      title1: "Clear scope.",
      titleEm: "Clear price.",
      sub: "Pick a starting point. Every price below is agreed in writing before any work begins — and if your project needs something different, I quote it clearly instead of surprising you later.",
    },
    intro:
      "Most small businesses start with Launch at $400. Dubai clients can think of it as roughly AED 1,470. Payments are in USD, split 50% to book and 50% before launch.",
    timelineLabel: "Timeline",
    actionPrefix: "Start with",
    groups: [
      {
        key: "websites",
        eyebrow: "01 / Website essentials",
        title: "Simple sites, done properly.",
        note: "For a clean presence that loads fast, reads well and needs no maintenance.",
        grid: "al-plan-grid--two",
        plans: [
          {
            name: "Launch",
            label: "01 / One page",
            price: "$400",
            aed: "≈ AED 1,470",
            timeline: "1–2 weeks",
            description:
              "A focused one-page website for a new studio, a personal practice, a café or a single offer.",
            features: [
              "One-page design, up to 5 sections",
              "Responsive build for phone, tablet and desktop",
              "Light motion and scroll reveals",
              "Contact section and email link",
              "Basic SEO, Open Graph and analytics",
              "Deployment and one revision round",
            ],
            action: "Start with Launch",
            subject: "Launch project enquiry",
            featured: true,
            flag: "Start here",
          },
          {
            name: "Studio",
            label: "02 / Multi-page",
            price: "$800",
            aed: "≈ AED 2,940",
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
            subject: "Studio project enquiry",
            featured: false,
            flag: "",
          },
        ],
      },
      {
        key: "three-d",
        eyebrow: "02 / 3D & motion",
        title: "Websites you can feel.",
        note: "Real-time 3D, scroll choreography and a performance budget — built to load, not just to impress.",
        grid: "al-plan-grid--three",
        plans: [
          {
            name: "Orbit",
            label: "03 / 3D landing",
            price: "$1,200",
            aed: "≈ AED 4,410",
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
            subject: "Orbit 3D project enquiry",
            featured: false,
            flag: "",
          },
          {
            name: "Motion",
            label: "04 / Full 3D site",
            price: "$2,880",
            aed: "≈ AED 10,580",
            timeline: "5–6 weeks",
            description:
              "A multi-page site with 3D, a shared motion system and editorial content.",
            features: [
              "Up to 5 pages with a shared motion language",
              "Bespoke 3D hero and scroll-linked sequences",
              "Page transitions, custom cursor and micro-interactions",
              "Editable content structure for copy and images",
              "Performance budget, analytics and QA pass",
              "Deployment, three revision rounds and 14 days of support",
            ],
            action: "Start with Motion",
            subject: "Motion 3D project enquiry",
            featured: false,
            flag: "",
          },
          {
            name: "Signature",
            label: "05 / Flagship",
            price: "$5,850",
            aed: "≈ AED 21,480",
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
            subject: "Signature 3D project enquiry",
            featured: false,
            flag: "",
          },
        ],
      },
    ],
    note: "Prices are starting points in USD. Projects begin with a 50% deposit and the balance is due before launch. Domains, hosting, paid fonts, stock photography, copywriting and third-party subscriptions are billed separately at cost. Scope, timeline and deliverables are confirmed in writing before any work starts.",
    faq: {
      kicker: "Questions",
      title1: "Before you",
      titleEm: "commit.",
      items: [
        {
          q: "What do the prices include?",
          a: "Every tier covers design, front-end development and deployment. The feature list on each card is the baseline; anything beyond it is quoted and agreed before work begins.",
        },
        {
          q: "How do payments work?",
          a: "A 50% deposit secures your slot and the remaining 50% is due before the site goes live. Payments are accepted by Stripe or bank transfer, in USD. Local taxes may apply.",
        },
        {
          q: "How long will my project take?",
          a: "Launch takes 1–2 weeks, Studio 2–3, Orbit 3–4, Motion 5–6 and Signature 6–8. The timeline starts when the deposit clears and your content is ready; delays in feedback move the delivery date.",
        },
        {
          q: "Can I change the scope?",
          a: "Yes. Extra pages, a CMS, Arabic content or a larger 3D scene are quoted as a revised fixed price before the extra work is scheduled. Nothing is added without your approval.",
        },
        {
          q: "What is not included?",
          a: "Domains, hosting, paid fonts, stock photography, copywriting, translation and third-party subscriptions are not included unless listed. Ongoing maintenance is available as a small monthly retainer.",
        },
        {
          q: "Can my site be in Arabic and English?",
          a: "Yes. Arabic content is added to your quote and designed with proper right-to-left layout and Arabic typography. Bilingual EN / AR is already part of the Signature tier.",
        },
      ],
    },
    contact: {
      kicker: "Next step",
      title1: "Tell me what",
      titleEm: "you're building.",
      body: "Send your business name, what you need from the website and your rough timeline. I read every message myself and reply within one working day with a clear next step and a fixed price.",
      note: "Prefer to look first? The work page has three full concept builds.",
      subject: "Project enquiry — pricing",
      work: "See the work first",
    },
  },
  ar: {
    hero: {
      kicker: "الأسعار / 2026",
      title1: "نطاق واضح.",
      titleEm: "سعر واضح.",
      sub: "اختر نقطة البداية. كل سعر أدناه يُتفق عليه كتابيًا قبل بدء أي عمل — وإن كان مشروعك يحتاج شيئًا مختلفًا، أرسل لك عرضًا واضحًا بدل المفاجآت لاحقًا.",
    },
    intro:
      "معظم الأعمال الصغيرة تبدأ بفئة الإطلاق بـ 400$. لعملاء دبي، هذا يعادل حوالي 1,470 درهمًا. الدفع بالدولار الأمريكي، 50% لحجز الموعد و50% قبل الإطلاق.",
    timelineLabel: "المدة",
    actionPrefix: "ابدأ بـ",
    groups: [
      {
        key: "websites",
        eyebrow: "٠١ / أساسيات الموقع",
        title: "مواقع بسيطة، تُنفَّذ باحتراف.",
        note: "لحضور نظيف يُحمَّل بسرعة، يُقرأ بوضوح، ولا يحتاج صيانة.",
        grid: "al-plan-grid--two",
        plans: [
          {
            name: "الإطلاق",
            label: "٠١ / صفحة واحدة",
            price: "$400",
            aed: "≈ 1,470 درهم",
            timeline: "1–2 أسبوع",
            description:
              "موقع مركّز من صفحة واحدة لاستوديو جديد، ممارسة شخصية، مقهى أو عرض واحد واضح.",
            features: [
              "تصميم صفحة واحدة حتى 5 أقسام",
              "بناء متجاوب للهاتف والجهاز اللوحي والحاسوب",
              "حركة خفيفة وظهور عند التمرير",
              "قسم تواصل ورابط بريد",
              "SEO أساسي وOpen Graph وتحليلات",
              "نشر وجولة مراجعة واحدة",
            ],
            action: "ابدأ بالإطلاق",
            subject: "Launch project enquiry",
            featured: true,
            flag: "ابدأ هنا",
          },
          {
            name: "الاستوديو",
            label: "٠٢ / متعدد الصفحات",
            price: "$800",
            aed: "≈ 2,940 درهم",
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
            subject: "Studio project enquiry",
            featured: false,
            flag: "",
          },
        ],
      },
      {
        key: "three-d",
        eyebrow: "٠٢ / ثلاثي الأبعاد وحركة",
        title: "مواقع تُحسّ، لا تُشاهد فقط.",
        note: "مشاهد Three.js حقيقية وحركة مرتبطة بالتمرير وميزانية أداء — مبنية لتُحمَّل، لا لتُبهر فقط.",
        grid: "al-plan-grid--three",
        plans: [
          {
            name: "المدار",
            label: "٠٣ / هبوط ثلاثي الأبعاد",
            price: "$1,200",
            aed: "≈ 4,410 درهم",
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
            subject: "Orbit 3D project enquiry",
            featured: false,
            flag: "",
          },
          {
            name: "الحركة",
            label: "٠٤ / موقع ثلاثي الأبعاد كامل",
            price: "$2,880",
            aed: "≈ 10,580 درهم",
            timeline: "5–6 أسابيع",
            description:
              "موقع متعدد الصفحات مع ثلاثي الأبعاد ونظام حركة مشترك ومحتوى تحريري.",
            features: [
              "حتى 5 صفحات بلغة حركة مشتركة",
              "واجهة ثلاثية الأبعاد مخصصة وتسلسلات مرتبطة بالتمرير",
              "انتقالات صفحات ومؤشر مخصص وتفاعلات دقيقة",
              "بنية محتوى قابلة للتحرير للنصوص والصور",
              "ميزانية أداء وتحليلات وفحص جودة",
              "نشر وثلاث جولات مراجعة و14 يومًا من الدعم",
            ],
            action: "ابدأ بالحركة",
            subject: "Motion 3D project enquiry",
            featured: false,
            flag: "",
          },
          {
            name: "التوقيع",
            label: "٠٥ / الإصدار الرائد",
            price: "$5,850",
            aed: "≈ 21,480 درهم",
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
            subject: "Signature 3D project enquiry",
            featured: false,
            flag: "",
          },
        ],
      },
    ],
    note: "الأسعار نقاط بداية بالدولار الأمريكي. يبدأ المشروع بدفعة 50%، ويُستحق النصف المتبقي قبل الإطلاق. النطاقات والاستضافة والخطوط المدفوعة والصور وكتابة المحتوى والترجمة والاشتراكات الخارجية تُحتسب منفصلة بسعر التكلفة. يُثبَّت النطاق والجدول والتسليمات كتابيًا قبل أي عمل.",
    faq: {
      kicker: "أسئلة",
      title1: "قبل أن",
      titleEm: "تلتزم.",
      items: [
        {
          q: "ماذا تشمل الأسعار؟",
          a: "كل فئة تشمل التصميم وتطوير الواجهة الأمامية والنشر. قائمة المزايا في كل بطاقة هي الحد الأساسي؛ وأي إضافة تُسعَّر ويُتفق عليها قبل بدء العمل.",
        },
        {
          q: "كيف تعمل المدفوعات؟",
          a: "دفعة 50% تحجز موعدك، ويُستحق النصف المتبقي قبل نشر الموقع. تُقبل المدفوعات عبر Stripe أو التحويل البنكي بالدولار الأمريكي، وقد تُطبَّق ضرائب محلية.",
        },
        {
          q: "كم يستغرق المشروع؟",
          a: "الإطلاق 1–2 أسبوع، الاستوديو 2–3، المدار 3–4، الحركة 5–6، والتوقيع 6–8. يبدأ الجدول عند وصول الدفعة وجاهزية المحتوى؛ تأخّر الملاحظات يؤجّل التسليم.",
        },
        {
          q: "هل يمكنني تعديل النطاق؟",
          a: "نعم. الصفحات الإضافية أو CMS أو المحتوى العربي أو مشهد أكبر تُسعَّر كعرض ثابت معدّل قبل جدولة العمل الإضافي. لا يُضاف شيء دون موافقتك.",
        },
        {
          q: "ما غير المشمول؟",
          a: "النطاقات والاستضافة والخطوط المدفوعة والصور المخزّنة وكتابة المحتوى والترجمة والاشتراكات الخارجية غير مشمولة إلا إذا ذُكرت. الصيانة المستمرة متاحة برسم شهري صغير.",
        },
        {
          q: "هل يمكن أن يكون الموقع بالعربية والإنجليزية؟",
          a: "نعم. يُضاف المحتوى العربي إلى عرض السعر ويُصمَّم باتجاه صحيح من اليمين لليسار وطباعة عربية مريحة. ثنائية اللغة EN / AR مشمولة أصلًا في فئة التوقيع.",
        },
      ],
    },
    contact: {
      kicker: "الخطوة التالية",
      title1: "أخبرني بما",
      titleEm: "تبنيه.",
      body: "أرسل اسم عملك، وما تحتاجه من الموقع، والجدول الزمني التقريبي. أقرأ كل رسالة بنفسي وأرد خلال يوم عمل واحد بخطوة تالية واضحة وسعر ثابت.",
      note: "تفضّل أن ترى أولًا؟ صفحة الأعمال فيها ثلاثة نماذج كاملة.",
      subject: "استفسار عن مشروع — الأسعار",
      work: "شاهد الأعمال أولًا",
    },
  },
} as const;

export default async function PricingPage() {
  const locale = await getLocale();
  const t = copy[locale];

  return (
    <div className="al-page al-pricing-page">
      <section className="al-page-head">
        <div className="al-wrap">
          <span className="al-kicker">{t.hero.kicker}</span>
          <h1 className="al-page-title">
            {t.hero.title1} <em>{t.hero.titleEm}</em>
          </h1>
          <p className="al-page-sub">{t.hero.sub}</p>
        </div>
      </section>

      <div className="al-wrap">
        <div className="al-pricing-intro">
          <p>{t.intro}</p>
          <ContactButtons small />
        </div>
      </div>

      <section className="al-section al-pricing-body">
        <div className="al-wrap">
          <div className="al-plan-groups">
            {t.groups.map((group) => (
              <section key={group.key}>
                <div className="al-plan-group-head">
                  <div>
                    <span className="al-kicker" style={{ marginBottom: 10 }}>
                      {group.eyebrow}
                    </span>
                    <h2>{group.title}</h2>
                  </div>
                  <p>{group.note}</p>
                </div>

                <div className={`al-plan-grid ${group.grid}`}>
                  {group.plans.map((plan) => (
                    <article
                      key={plan.name}
                      className={`al-price-card ${plan.featured ? "is-featured" : ""}`}
                    >
                      {plan.featured ? (
                        <span className="al-price-flag">{plan.flag}</span>
                      ) : null}
                      <span className="al-price-label">{plan.label}</span>
                      <h3>{plan.name}</h3>
                      <div className="al-price-figure">
                        <strong>{plan.price}</strong>
                        <span>{plan.aed}</span>
                      </div>
                      <p className="al-price-desc">{plan.description}</p>
                      <div className="al-plan-time">
                        <span>{t.timelineLabel}</span>
                        <strong>{plan.timeline}</strong>
                      </div>
                      <ul className="al-price-list">
                        {plan.features.map((feature) => (
                          <li key={feature}>
                            <CheckIcon />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <div className="al-plan-actions">
                        <a
                          className={`al-btn ${plan.featured ? "al-btn--cream" : "al-btn--ink"}`}
                          href={mailto(`${plan.subject} — ${plan.name}`)}
                        >
                          {plan.action}
                          <ArrowUpRight />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <p className="al-pricing-note">{t.note}</p>
        </div>
      </section>

      <section className="al-section al-pricing-faq">
        <div className="al-wrap al-faq-grid">
          <div className="al-faq-head">
            <span className="al-kicker">{t.faq.kicker}</span>
            <h2 className="al-h2">
              {t.faq.title1} <em>{t.faq.titleEm}</em>
            </h2>
          </div>
          <div className="al-faq-list">
            {t.faq.items.map((item, index) => (
              <details className="al-faq-item" key={item.q}>
                <summary>
                  <span className="al-faq-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{item.q}</h3>
                  <span className="al-faq-plus" aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="al-contact">
        <div className="al-wrap">
          <div className="al-contact-inner">
            <div className="al-contact-main">
              <span className="al-kicker al-kicker--light">
                {t.contact.kicker}
              </span>
              <h2 className="al-contact-title">
                {t.contact.title1} <em>{t.contact.titleEm}</em>
              </h2>
            </div>
            <div className="al-contact-side">
              <p>{t.contact.body}</p>
              <ContactButtons subject={t.contact.subject} />
              <span className="al-contact-note">{t.contact.note}</span>
              <Link href="/work" className="al-contact-link">
                {t.contact.work}
                <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
