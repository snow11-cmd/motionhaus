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
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { getLocale } from "@/lib/locale-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "ar" ? "المدوّنة" : "Journal",
    description:
      locale === "ar"
        ? "ملاحظات عن التصميم والكود والحركة: مقالات قصيرة عن الإيقاع وبنية التمرير والقرارات التي تجعل الموقع ينبض بالحياة."
        : "Notes on design, code and motion: short essays on pacing, scroll structure and the decisions that make a website feel alive.",
  };
}

const copy = {
  en: {
    entries: [
      {
        id: "motion-is-a-material",
        index: "01",
        category: "Essay",
        title: "Motion is a material, not a garnish.",
        date: "12 October 2026",
        read: "6 min read",
        body: [
          "The easiest way to make a page feel expensive is to add movement. The hardest way is to make the movement mean something. Those are different skills, and the gap between them is where most websites live.",
          "A good scroll system is closer to architecture than decoration. It decides where the visitor stands, what they see next and how long they are allowed to look. A pinned scene, a change in speed, a title that arrives a beat late: these are structural decisions, not effects.",
          "When motion is treated as a material, the question changes from \u201cwhat should animate?\u201d to \u201cwhat should the page do?\u201d That is a better question. It usually produces less animation and a stronger experience.",
        ],
        quote: "The best motion is the kind you feel before you notice.",
      },
      {
        id: "the-first-three-seconds",
        index: "02",
        category: "Craft",
        title: "The first three seconds decide the scroll.",
        date: "02 October 2026",
        read: "4 min read",
        body: [
          "A visitor does not read a landing page from top to bottom. They decide, in a few seconds, whether the page deserves the next gesture. The opener has one job: make that gesture feel worthwhile.",
          "That does not mean the first screen has to be loud. It means it has to be clear about the kind of experience it is offering. A slow, cinematic image promises one kind of attention. A sharp typographic grid promises another. The mistake is promising both and delivering neither.",
          "I look for openers that establish a pace, not just a style. The image, the type and the first transition should agree on how the next thirty seconds will feel.",
        ],
        quote: "An opener is a promise. The scroll is where you keep it.",
      },
      {
        id: "preview-over-screenshots",
        index: "03",
        category: "Process note",
        title: "Why I show the real page, not a screenshot.",
        date: "21 September 2026",
        read: "3 min read",
        body: [
          "A screenshot is a closed door. It shows you a result and asks you to reverse-engineer the decisions behind it. That is useful for a moodboard and frustrating for a build.",
          "A live preview is an open door. You can see the section structure, the timing, the way the media is sized, the places where the layout breaks. You can study how the page behaves before you invest.",
          "My work is built around that idea. The preview is the real page, the signature marks the work as original, and every direction is an invitation to commission your own. Seeing it is not the same as owning it: when a direction fits, I rebuild it for your brand.",
        ],
        quote:
          "The point is not to copy the page. The point is to understand it, then build your own.",
      },
    ],
    hero: {
      crumb: "Journal",
      eyebrow: "Journal / Design & code",
      title1: "Short notes on ",
      titleEm: "design & code.",
      sub: "Essays on pacing, structure and the small decisions that make a website feel alive. Written by Abdo from inside the build.",
      meta: ["03 entries", "Essays & process notes", "Updated October 2026"],
    },
    more: {
      link: "View selected work",
      note: "Every preview is signed and protected.",
    },
    cta: {
      eyebrow: "The next project",
      title1: "Read less. ",
      titleEm: "Build more.",
      button: "View selected work",
      note: "Replies by email, Telegram or Instagram.",
    },
  },
  ar: {
    entries: [
      {
        id: "motion-is-a-material",
        index: "01",
        category: "مقال",
        title: "الحركة مادة، وليست زينة.",
        date: "12 أكتوبر 2026",
        read: "قراءة 6 دقائق",
        body: [
          "أسهل طريقة لجعل الصفحة تبدو فاخرة هي إضافة الحركة. وأصعب طريقة هي جعل الحركة تعني شيئًا. هاتان مهارتان مختلفتان، والفراغ بينهما هو حيث تعيش معظم المواقع.",
          "نظام التمرير الجيد أقرب إلى العمارة من الزينة. يحدد أين يقف الزائر، وما يراه بعد ذلك، وكم من الوقت يُسمح له بالنظر. مشهد مثبّت، تغيّر في السرعة، عنوان يصل بعد نبضة: هذه قرارات بنيوية، لا مؤثرات.",
          "عندما تُعامَل الحركة كمادة، يتغير السؤال من «ما الذي يجب أن يتحرك؟» إلى «ماذا يجب أن تفعل الصفحة؟». هذا سؤال أفضل. غالبًا ينتج حركة أقل وتجربة أقوى.",
        ],
        quote: "أفضل حركة هي التي تشعر بها قبل أن تلاحظها.",
      },
      {
        id: "the-first-three-seconds",
        index: "02",
        category: "حرفة",
        title: "الثواني الثلاث الأولى تحدد التمرير.",
        date: "02 أكتوبر 2026",
        read: "قراءة 4 دقائق",
        body: [
          "لا يقرأ الزائر صفحة الهبوط من الأعلى إلى الأسفل. يقرر في ثوانٍ قليلة ما إذا كانت الصفحة تستحق الإيماءة التالية. للمقدمة مهمة واحدة: أن تجعل تلك الإيماءة تستحق العناء.",
          "هذا لا يعني أن الشاشة الأولى يجب أن تكون صاخبة. يعني أنها يجب أن تكون واضحة بشأن نوع التجربة التي تقدمها. صورة سينمائية بطيئة تعد بنوع من الانتباه. وشبكة طباعية حادة تعد بنوع آخر. الخطأ هو الوعد بكليهما وعدم تقديم أي منهما.",
          "أبحث عن مقدمات تؤسس إيقاعًا، لا مجرد أسلوب. يجب أن تتفق الصورة والخط والانتقال الأول على كيف ستكون الثواني الثلاثين القادمة.",
        ],
        quote: "المقدمة وعد. والتمرير هو حيث تفي به.",
      },
      {
        id: "preview-over-screenshots",
        index: "03",
        category: "ملاحظة عملية",
        title: "لماذا أعرض الصفحة الحقيقية لا لقطة شاشة.",
        date: "21 سبتمبر 2026",
        read: "قراءة 3 دقائق",
        body: [
          "لقطة الشاشة باب مغلق. تعرض عليك نتيجة وتطلب منك تفكيك القرارات خلفها. هذا مفيد للوحة الإلهام ومحبط للبناء.",
          "المعاينة الحية باب مفتوح. يمكنك رؤية بنية الأقسام والتوقيت وطريقة تحجيم الوسائط والمواضع التي ينكسر فيها التخطيط. يمكنك دراسة كيف تتصرف الصفحة قبل أن تستثمر.",
          "عملي مبني حول هذه الفكرة. المعاينة هي الصفحة الحقيقية، والتوقيع يميز العمل كعمل أصلي، وكل اتجاه دعوة لطلب نسختك. رؤيتها ليست امتلاكها: عندما يناسبك اتجاه، أعيد بناءه لعلامتك.",
        ],
        quote: "الهدف ليس نسخ الصفحة. الهدف فهمها، ثم بناء نسختك.",
      },
    ],
    hero: {
      crumb: "المدوّنة",
      eyebrow: "المدوّنة / تصميم وكود",
      title1: "ملاحظات قصيرة عن ",
      titleEm: "التصميم والكود.",
      sub: "مقالات عن الإيقاع والبنية والقرارات الصغيرة التي تجعل الموقع ينبض بالحياة. كتبها عبدو من داخل البناء.",
      meta: ["3 مقالات", "مقالات وملاحظات عملية", "آخر تحديث: أكتوبر 2026"],
    },
    more: {
      link: "شاهد الأعمال المختارة",
      note: "كل معاينة موقّعة ومحمية.",
    },
    cta: {
      eyebrow: "المشروع القادم",
      title1: "اقرأ أقل. ",
      titleEm: "ابنِ أكثر.",
      button: "شاهد الأعمال المختارة",
      note: "أرد عبر البريد أو تلغرام أو إنستغرام.",
    },
  },
} as const;

export default async function JournalPage() {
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
          <div className="mh-journal-list">
            {text.entries.map((entry, index) => (
              <article
                className="mh-journal-entry"
                id={entry.id}
                key={entry.id}
                data-reveal
                style={{ "--delay": `${index * 0.06}s` } as CSSProperties}
              >
                <div className="mh-journal-entry-head">
                  <span className="mh-journal-index">
                    {entry.index} / {entry.category}
                  </span>
                  <h2>{entry.title}</h2>
                  <div className="mh-journal-entry-meta">
                    <span>{entry.date}</span>
                    <span>{entry.read}</span>
                  </div>
                </div>

                <div className="mh-journal-entry-body">
                  {entry.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <blockquote>{entry.quote}</blockquote>
                </div>
              </article>
            ))}
          </div>

          <div className="mh-explorer-more" style={{ marginTop: 40 }}>
            <Link className="mh-link-arrow" href="/templates">
              {text.more.link}
              <ArrowRight />
            </Link>
            <span>{text.more.note}</span>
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
