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
  GridIcon,
  LayersIcon,
  PlayIcon,
  ShieldIcon,
} from "@/components/icons";
import { Signature } from "@/components/signature";
import {
  conceptTemplates,
  freeTemplates,
  studioTemplates,
  templates,
} from "@/data/templates";
import { getLocale } from "@/lib/locale-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "ar" ? "عني" : "About",
    description:
      locale === "ar"
        ? "AbdoLabs هي ممارسة عبدو المستقلة لتصميم المواقع وتطوير الواجهات الأمامية — تصميم وبناء مواقع تحريرية قائمة على الحركة بـ React وNext.js وTypeScript."
        : "AbdoLabs is the independent web design and front-end development practice of Abdo — designing and building editorial, motion-led websites with React, Next.js and TypeScript.",
  };
}

const copy = {
  en: {
    principles: [
      {
        index: "01",
        title: "Clarity before decoration.",
        copy: "A strong page begins with hierarchy, pacing and a clear idea. The visual layer should make the structure easier to feel, not harder to find.",
      },
      {
        index: "02",
        title: "Code is part of the design.",
        copy: "Semantic HTML, modern CSS and TypeScript are not an afterthought. The build is where responsiveness, accessibility and performance are decided.",
      },
      {
        index: "03",
        title: "Motion with a reason.",
        copy: "Interaction should explain the page: where to look, what changed and what comes next. If an animation has no job, it does not ship.",
      },
    ],
    steps: [
      {
        index: "01",
        label: "Design",
        title: "Shape the direction.",
        copy: "Art direction, layout, typography and a visual system built around the brand. The result is a clear design language, not a collection of screens.",
        icon: GridIcon,
      },
      {
        index: "02",
        label: "Build",
        title: "Write the front end.",
        copy: "React, Next.js and TypeScript with hand-written CSS. Responsive behaviour, accessibility and performance are built into the components.",
        icon: PlayIcon,
      },
      {
        index: "03",
        label: "Ship",
        title: "Launch and hand over.",
        copy: "Final QA, deployment and documentation. You get a site that is ready to run, easy to update and yours to keep.",
        icon: ShieldIcon,
      },
    ],
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Three.js",
      "Lenis",
      "Supabase",
      "Stripe",
      "Git",
      "GitHub",
      "Vercel",
      "Figma",
    ],
    hero: {
      crumb: "About",
      eyebrow: "Independent practice / 2026",
      title1: "I design and build websites that ",
      titleEm: "move.",
      sub: "AbdoLabs is my independent web design and front-end development practice. I work with studios, brands and individuals to turn a direction into a finished site — art direction, interface design and production code in one process.",
      meta: [
        "Web design",
        "Front-end development",
        "Motion & interaction",
        "End-to-end delivery",
      ],
    },
    manifesto: {
      title1: "Design is the plan. ",
      titleEm: "Code is the proof.",
      p1: "I work across design and development, so the idea does not get lost between a mockup and the browser. Layout, typography, motion and code are treated as one system from the start.",
      p2Strong:
        "My work sits between editorial design and front-end engineering:",
      p2: " expressive enough to be remembered, structured enough to load quickly, adapt to every screen and stay easy to maintain.",
      p3: "AbdoLabs is an independent practice, not a template shop. The showcase is a record of directions I have designed and built. Client work is made to measure, with a clear scope, a fixed quote and a handoff you own.",
    },
    stats: [
      { value: "19", label: "Directions" },
      { value: "14", label: "Live previews" },
      { value: "05", label: "Concepts" },
      { value: "09", label: "Categories" },
    ],
    principlesSection: {
      eyebrow: "The principles / 01",
      title1: "A small set of ",
      titleEm: "rules.",
      body: "An independent practice is only as strong as its standards. These are the three that shape every project.",
    },
    processSection: {
      eyebrow: "The process / 02",
      title1: "Design. Build. ",
      titleEm: "Ship.",
      body: "A clear process from the first direction to the final handoff. You always know what is being made and why.",
      link: "See selected work",
    },
    tools: {
      eyebrow: "Tools & languages / 03",
      title1: "The stack behind ",
      titleEm: "the work.",
      body: "A small, deliberate toolkit. These are the languages, frameworks and platforms I use to design, build and ship production websites.",
    },
    note: {
      before:
        "AbdoLabs is an independent design and development practice. The showcase includes fourteen signed live previews and five studio concepts. Seven live directions adapt documented design bases from HTML5 UP and Start Bootstrap; those credits are recorded on the licensing page. The AbdoLabs copy, artwork, theme layers and signatures are original to the studio. Every build is shown for reference only and is never offered for download or reuse. Read the ",
      link: "licensing and ownership notes",
      after:
        " before you publish. AbdoLabs is not affiliated with or endorsed by HTML5 UP or Start Bootstrap.",
    },
    signed: {
      copy: "Every build is designed and coded in-house. The previews are display-only; source files are not distributed.",
      link: "Read the ownership notes",
    },
    cta: {
      eyebrow: "The next project",
      title1: "Yours could be ",
      titleEm: "next.",
      button: "View selected work",
      note: "Replies by email, Telegram or Instagram.",
    },
  },
  ar: {
    principles: [
      {
        index: "01",
        title: "الوضوح قبل الزينة.",
        copy: "الصفحة القوية تبدأ بتسلسل وإيقاع وفكرة واضحة. الطبقة البصرية يجب أن تجعل بنية الصفحة أسهل في التتبّع، لا أصعب في الاكتشاف.",
      },
      {
        index: "02",
        title: "الكود جزء من التصميم.",
        copy: "HTML الدلالي وCSS الحديث وTypeScript ليست مجرد فكرة لاحقة. البناء هو حيث تُحدَّد الاستجابة وإمكانية الوصول والأداء.",
      },
      {
        index: "03",
        title: "حركة لها سبب.",
        copy: "التفاعل يجب أن يشرح الصفحة: أين تنظر، وما تغيّر، وما يأتي بعد ذلك. إن لم يكن للحركة وظيفة، فهي لا تُنشر.",
      },
    ],
    steps: [
      {
        index: "01",
        label: "التصميم",
        title: "شكّل الاتجاه.",
        copy: "إدارة فنية وتخطيط وطباعة ونظام بصري مبني حول العلامة. النتيجة لغة تصميم واضحة، لا مجموعة شاشات.",
        icon: GridIcon,
      },
      {
        index: "02",
        label: "البناء",
        title: "اكتب الواجهة.",
        copy: "React وNext.js وTypeScript مع CSS مكتوب يدويًا. الاستجابة وإمكانية الوصول والأداء مبنية داخل المكوّنات.",
        icon: PlayIcon,
      },
      {
        index: "03",
        label: "الإطلاق",
        title: "أطلق وسلّم.",
        copy: "فحص نهائي ونشر وتوثيق. تحصل على موقع جاهز للتشغيل، سهل التحديث، ويبقى ملكًا لك.",
        icon: ShieldIcon,
      },
    ],
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Three.js",
      "Lenis",
      "Supabase",
      "Stripe",
      "Git",
      "GitHub",
      "Vercel",
      "Figma",
    ],
    hero: {
      crumb: "عني",
      eyebrow: "ممارسة مستقلة / 2026",
      title1: "أصمم وأبني مواقع ",
      titleEm: "تنبض بالحركة.",
      sub: "AbdoLabs هي ممارستي المستقلة في تصميم المواقع وتطوير الواجهات الأمامية. أعمل مع الاستوديوهات والعلامات والأفراد لتحويل اتجاه إلى موقع مكتمل — إدارة فنية وتصميم واجهة وكود إنتاجي في عملية واحدة.",
      meta: [
        "تصميم مواقع",
        "تطوير واجهات",
        "حركة وتفاعل",
        "تسليم من البداية للنهاية",
      ],
    },
    manifesto: {
      title1: "التصميم هو الخطة. ",
      titleEm: "الكود هو الدليل.",
      p1: "أعمل بين التصميم والتطوير، حتى لا تضيع الفكرة بين النموذج والمتصفح. التخطيط والطباعة والحركة والكود تُعامَل كنظام واحد من البداية.",
      p2Strong: "عملي يقف بين التصميم التحريري وهندسة الواجهات:",
      p2: " معبّر بما يكفي ليُتذكّر، ومنظّم بما يكفي ليُحمّل بسرعة ويتكيّف مع كل شاشة ويبقى سهل الصيانة.",
      p3: "AbdoLabs ممارسة مستقلة، لا متجر قوالب. المعرض سجل لاتجاهات صممتها وبنيتها. أعمال العملاء تُصنع حسب الطلب، بنطاق واضح وعرض سعر ثابت وتسليم تملكه.",
    },
    stats: [
      { value: "19", label: "اتجاهًا" },
      { value: "14", label: "معاينة حية" },
      { value: "05", label: "مفاهيم" },
      { value: "09", label: "فئات" },
    ],
    principlesSection: {
      eyebrow: "المبادئ / 01",
      title1: "مجموعة صغيرة من ",
      titleEm: "القواعد.",
      body: "قوة الممارسة المستقلة تكمن في معاييرها. هذه المبادئ الثلاثة تشكّل كل مشروع.",
    },
    processSection: {
      eyebrow: "العملية / 02",
      title1: "تصميم. بناء. ",
      titleEm: "إطلاق.",
      body: "عملية واضحة من أول اتجاه إلى التسليم النهائي. تعرف دائمًا ما الذي يُصنع ولماذا.",
      link: "شاهد الأعمال المختارة",
    },
    tools: {
      eyebrow: "الأدوات واللغات / 03",
      title1: "التقنيات خلف ",
      titleEm: "العمل.",
      body: "مجموعة أدوات صغيرة ومدروسة. هذه هي اللغات والأطر والمنصات التي أستخدمها لتصميم وبناء وإطلاق مواقع إنتاجية.",
    },
    note: {
      before:
        "AbdoLabs ممارسة مستقلة للتصميم والتطوير. يضم المعرض أربع عشرة معاينة حية موقّعة وخمسة مفاهيم استوديو. سبعة اتجاهات حية مبنية على قواعد تصميم موثّقة من HTML5 UP وStart Bootstrap؛ وتُوثَّق إسناداتها في صفحة الترخيص. نصوص AbdoLabs والأعمال الفنية وطبقات القوالب والتواقيع أصلية للاستوديو. يُعرض كل بناء للمرجع فقط ولا يُقدَّم أبدًا للتنزيل أو إعادة الاستخدام. اقرأ ",
      link: "ملاحظات الترخيص والملكية",
      after:
        " قبل النشر. AbdoLabs غير تابعة لـ HTML5 UP أو Start Bootstrap ولا معتمدة منهما.",
    },
    signed: {
      copy: "كل بناء مصمم ومكتوب داخل الاستوديو. المعاينات للعرض فقط؛ ملفات المصدر لا تُوزَّع.",
      link: "اقرأ ملاحظات الملكية",
    },
    cta: {
      eyebrow: "المشروع القادم",
      title1: "مشروعك قد يكون ",
      titleEm: "التالي.",
      button: "شاهد الأعمال المختارة",
      note: "أرد عبر البريد أو تلغرام أو إنستغرام.",
    },
  },
} as const;

export default async function AboutPage() {
  const locale = await getLocale();
  const text = copy[locale];
  const statIcons = [LayersIcon, PlayIcon, CubeIcon, GridIcon];
  const stats = [
    {
      value: String(templates.length).padStart(2, "0"),
      label: text.stats[0].label,
    },
    {
      value: String(freeTemplates.length + studioTemplates.length).padStart(
        2,
        "0",
      ),
      label: text.stats[1].label,
    },
    {
      value: String(conceptTemplates.length).padStart(2, "0"),
      label: text.stats[2].label,
    },
    {
      value: text.stats[3].value,
      label: text.stats[3].label,
    },
  ];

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

      <section className="mh-section mh-band--lilac mh-band--manifesto">
        <div className="mh-shell">
          <div className="mh-manifesto">
            <h2 className="mh-manifesto-title" data-reveal>
              {text.manifesto.title1}
              <em>{text.manifesto.titleEm}</em>
            </h2>
            <div
              className="mh-manifesto-copy"
              data-reveal
              style={{ "--delay": "0.08s" } as CSSProperties}
            >
              <p>{text.manifesto.p1}</p>
              <p>
                <strong>{text.manifesto.p2Strong}</strong>
                {text.manifesto.p2}
              </p>
              <p>{text.manifesto.p3}</p>
            </div>
          </div>

          <div className="mh-stat-panel" data-reveal>
            <span className="mh-stat-panel-grid" aria-hidden="true" />
            <svg
              className="mh-stat-panel-art"
              viewBox="0 0 240 160"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="120" cy="80" r="54" stroke="currentColor" />
              <circle cx="120" cy="80" r="34" stroke="currentColor" />
              <circle cx="120" cy="80" r="12" fill="currentColor" />
              <path d="M120 6v148M46 80h148" stroke="currentColor" />
              <path
                d="M67 27l106 106M173 27L67 133"
                stroke="currentColor"
                opacity="0.5"
              />
              <circle cx="120" cy="26" r="3" fill="currentColor" />
              <circle cx="174" cy="80" r="3" fill="currentColor" />
              <circle cx="120" cy="134" r="3" fill="currentColor" />
              <circle cx="66" cy="80" r="3" fill="currentColor" />
            </svg>
            <div className="mh-stat-panel-items">
              {stats.map((stat, index) => {
                const StatIcon = statIcons[index] ?? GridIcon;
                return (
                  <div className="mh-stat-cell" key={stat.label}>
                    <span className="mh-stat-cell-icon" aria-hidden="true">
                      <StatIcon />
                    </span>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="mh-section mh-band--paper">
        <div className="mh-shell">
          <div className="mh-section-head" data-reveal>
            <div className="mh-section-head-main">
              <span className="mh-eyebrow">
                {text.principlesSection.eyebrow}
              </span>
              <h2 className="mh-section-title">
                {text.principlesSection.title1}
                <em>{text.principlesSection.titleEm}</em>
              </h2>
            </div>
            <div className="mh-section-aside">
              <p>{text.principlesSection.body}</p>
            </div>
          </div>

          <div className="mh-principles">
            {text.principles.map((principle, index) => (
              <article
                className="mh-principle"
                key={principle.index}
                data-reveal
                style={{ "--delay": `${index * 0.07}s` } as CSSProperties}
              >
                <span>{principle.index}</span>
                <h3>{principle.title}</h3>
                <p>{principle.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mh-section">
        <div className="mh-shell">
          <div className="mh-section-head" data-reveal>
            <div className="mh-section-head-main">
              <span className="mh-eyebrow">{text.processSection.eyebrow}</span>
              <h2 className="mh-section-title">
                {text.processSection.title1}
                <em>{text.processSection.titleEm}</em>
              </h2>
            </div>
            <div className="mh-section-aside">
              <p>{text.processSection.body}</p>
              <Link href="/templates">
                {text.processSection.link}
                <ArrowRight />
              </Link>
            </div>
          </div>

          <div className="mh-features">
            {text.steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article
                  className="mh-feature"
                  key={step.index}
                  data-reveal
                  style={{ "--delay": `${index * 0.07}s` } as CSSProperties}
                >
                  <div className="mh-feature-num">
                    <span>
                      {step.index} / {step.label}
                    </span>
                    <span className="mh-feature-icon">
                      <Icon />
                    </span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </article>
              );
            })}
          </div>

          <div style={{ marginTop: "clamp(38px, 5vw, 58px)" }} data-reveal>
            <span className="mh-eyebrow">{text.tools.eyebrow}</span>
            <h2 className="mh-section-title" style={{ marginTop: 10 }}>
              {text.tools.title1}
              <em>{text.tools.titleEm}</em>
            </h2>
            <p className="mh-page-sub" style={{ maxWidth: 720, marginTop: 14 }}>
              {text.tools.body}
            </p>
            <div className="mh-motion-list" style={{ marginTop: 22 }}>
              {text.stack.map((item) => (
                <span className="mh-chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <p className="mh-note" style={{ marginTop: 28 }}>
            {text.note.before}
            <Link href="/licenses">{text.note.link}</Link>
            {text.note.after}
          </p>

          <div className="mh-signed-strip">
            <Signature />
            <p>{text.signed.copy}</p>
            <Link className="mh-link-arrow" href="/licenses">
              {text.signed.link}
              <ArrowUpRight />
            </Link>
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
              <ArrowUpRight />
            </Link>
            <ContactButtons small />
            <span>{text.cta.note}</span>
          </div>
        </div>
      </section>
    </>
  );
}
