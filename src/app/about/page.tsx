/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ContactButtons } from "@/components/contact-buttons";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { getLocale } from "@/lib/locale-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: locale === "ar" ? "عني" : "About",
    description:
      locale === "ar"
        ? "عبدو عثماني مصمم ومطوّر مواقع مستقل من الجزائر. أصمّم وأبني مواقع سريعة وواضحة وثنائية اللغة للمقاهي والعيادات وعلامات الملابس والأعمال الصغيرة — من الفكرة إلى الإطلاق."
        : "Abdo Osmani is an independent web designer and front-end developer in Algiers, building fast, clear, bilingual websites for cafés, clinics, clothing labels and small businesses.",
  };
}

const copy = {
  en: {
    hero: {
      kicker: "About / Abdo Osmani",
      title1: "I design and build",
      titleEm: "websites myself.",
      sub: "No agency layer, no account manager, no handoff to a developer you never meet. You talk to me from the first message to launch day.",
    },
    story: {
      lead: "I'm Abdo Osmani, a web designer and front-end developer based in Algiers. I started AbdoLabs to do the whole job myself: understand the business, shape the content, design the pages and write the code.",
      p1: "I work in English and Arabic, keep my prices public, and care about the details most people feel but never mention — page speed on a phone, readable type, obvious buttons, and a contact form that actually reaches you.",
      h2a: "Why one person?",
      p2: "You don't need an agency, three freelancers and a project manager to get a good website. You need one person who understands what the business does, makes the design decisions and ships the code properly. That's the whole idea behind AbdoLabs.",
      h2b: "Who I build for",
      p3: "Cafés and restaurants. Clinics and hospitals. Clothing labels, salons, studios and independent businesses of every kind. Different industries need different things from a website — a menu, a booking, a lookbook, a reason to trust you — so I start with what your customer needs to do and build around that.",
      inlineLink: "See three full concept builds",
      noteLabel: "A note on the work on this site",
      note: "The three projects in my portfolio are self-initiated concept builds, clearly labelled as concepts. They are real, working pages I designed and coded from scratch to show how I think — not paid client work dressed up as something else. Client projects are added as they launch.",
    },
    aside: {
      name: "Abdo Osmani",
      role: "Designer & developer · Algiers, Algeria",
      note: "Working remotely with businesses in the Gulf, Europe and beyond.",
      facts: [
        { label: "Based", value: "Algiers, Algeria" },
        { label: "Working", value: "Remotely, worldwide" },
        { label: "Languages", value: "English · العربية" },
        { label: "Reply time", value: "Within 1 working day" },
      ],
    },
    principles: {
      kicker: "How I work",
      title1: "Principles,",
      titleEm: "not buzzwords.",
      lead: "Three rules that shape every project — whether it's a one-page café site or a 3D launch.",
      items: [
        {
          title: "Clarity before decoration.",
          body: "A strong page starts with hierarchy and a clear idea. The visual layer should make the structure easier to feel, not harder to find.",
        },
        {
          title: "Code is part of the design.",
          body: "Responsive behaviour, accessibility and speed are decided in the build. I write the front end myself, so nothing gets lost between a mockup and a real page.",
        },
        {
          title: "Motion with a reason.",
          body: "Interaction should show where to look and what comes next. If an animation has no job, it doesn't ship.",
        },
      ],
      toolsKicker: "Tools",
      toolsTitle: "Good tools, used quietly.",
      toolsBody:
        "The stack changes with the project. What stays the same is hand-written code, real content and a short list of dependencies.",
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
      ],
    },
    contact: {
      kicker: "Next step",
      title1: "Let's build something",
      titleEm: "people trust.",
      body: "Tell me about your business and what you need from a website. I read every message myself and reply within one working day with honest next steps.",
      subject: "Project enquiry — about page",
      note: "Prefer Instagram? DM me — I check it daily.",
      pricing: "See pricing",
    },
  },
  ar: {
    hero: {
      kicker: "عني / عبدو عثماني",
      title1: "أصمّم وأبني",
      titleEm: "المواقع بنفسي.",
      sub: "بلا طبقات وكالة، بلا مدير حسابات، وبلا تسليم لمطوّر لا تلتقي به أبدًا. تتحدث معي من أول رسالة حتى يوم الإطلاق.",
    },
    story: {
      lead: "أنا عبدو عثماني، مصمم ومطوّر واجهات أمامية من الجزائر. أطلقت AbdoLabs لأتولى العمل كله بنفسي: أفهم النشاط، وأرتّب المحتوى، وأصمّم الصفحات، وأكتب الكود.",
      p1: "أعمل بالعربية والإنجليزية، وأنشر أسعاري بوضوح، وأهتم بالتفاصيل التي يشعر بها الناس دون أن يذكروها — سرعة الصفحة على الهاتف، خط مقروء، أزرار واضحة، ونموذج تواصل يصلك فعلًا.",
      h2a: "لماذا شخص واحد؟",
      p2: "لست بحاجة إلى وكالة وثلاثة مستقلين ومدير مشروع لتحصل على موقع جيد. تحتاج شخصًا واحدًا يفهم ما يفعله العمل، ويتخذ قرارات التصميم، ويطلق الكود كما يجب. هذه هي الفكرة كلها وراء AbdoLabs.",
      h2b: "لمن أبني",
      p3: "المقاهي والمطاعم. العيادات والمستشفيات. علامات الملابس والصالونات والاستوديوهات والأعمال المستقلة من كل نوع. كل مجال يحتاج شيئًا مختلفًا من موقعه — منيو، حجز، لوك بوك، سبب للثقة — لذلك أبدأ بما يحتاجه عميلك فعله وأبني حوله.",
      inlineLink: "شاهد ثلاثة نماذج كاملة",
      noteLabel: "ملاحظة عن الأعمال المعروضة هنا",
      note: "المشاريع الثلاثة في أعمالي هي نماذج طوّرتها بنفسي، وموسومة بوضوح كنماذج. هي صفحات حقيقية تعمل، صمّمتها وكتبت كودها من الصفر لأريك طريقة تفكيري — وليست مشاريع عملاء مدفوعة تتنكّر في ثوب آخر. تُضاف مشاريع العملاء فور إطلاقها.",
    },
    aside: {
      name: "عبدو عثماني",
      role: "مصمم ومطوّر · الجزائر",
      note: "أعمل عن بُعد مع أعمال في الخليج وأوروبا وخارجها.",
      facts: [
        { label: "المقر", value: "الجزائر" },
        { label: "العمل", value: "عن بُعد، حول العالم" },
        { label: "اللغات", value: "العربية · English" },
        { label: "مدة الرد", value: "خلال يوم عمل واحد" },
      ],
    },
    principles: {
      kicker: "طريقة عملي",
      title1: "مبادئ،",
      titleEm: "لا شعارات.",
      lead: "ثلاث قواعد تشكّل كل مشروع — سواء كان موقع مقهى من صفحة واحدة أو إطلاقًا ثلاثي الأبعاد.",
      items: [
        {
          title: "الوضوح قبل الزينة.",
          body: "الصفحة القوية تبدأ بتسلسل بصري وفكرة واضحة. الطبقة البصرية يجب أن تجعل البنية أسهل في الإحساس، لا أصعب في الاكتشاف.",
        },
        {
          title: "الكود جزء من التصميم.",
          body: "التجاوب وإمكانية الوصول والسرعة تُحسم في البناء. أكتب الواجهة الأمامية بنفسي، فلا يضيع شيء بين الرسم والصفحة الحقيقية.",
        },
        {
          title: "حركة لها سبب.",
          body: "التفاعل يجب أن يُظهر أين تنظر وما يأتي بعده. إن لم تكن للحركة وظيفة، فلا تُطلق.",
        },
      ],
      toolsKicker: "الأدوات",
      toolsTitle: "أدوات جيدة، تُستخدم بهدوء.",
      toolsBody:
        "تتغيّر التقنيات حسب المشروع. ما يبقى ثابتًا هو الكود المكتوب يدويًا والمحتوى الحقيقي وقائمة قصيرة من الاعتماديات.",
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
      ],
    },
    contact: {
      kicker: "الخطوة التالية",
      title1: "لنبنِ شيئًا",
      titleEm: "يثق به الناس.",
      body: "أخبرني عن عملك وما تحتاجه من الموقع. أقرأ كل رسالة بنفسي وأرد خلال يوم عمل واحد بخطوات تالية صادقة.",
      subject: "استفسار عن مشروع — صفحة عني",
      note: "تفضّل إنستغرام؟ راسلني هناك — أتابعه يوميًا.",
      pricing: "شاهد الأسعار",
    },
  },
} as const;

export default async function AboutPage() {
  const locale = await getLocale();
  const t = copy[locale];

  return (
    <div className="al-page al-about-page">
      <section className="al-page-head">
        <div className="al-wrap">
          <span className="al-kicker">{t.hero.kicker}</span>
          <h1 className="al-page-title">
            {t.hero.title1} <em>{t.hero.titleEm}</em>
          </h1>
          <p className="al-page-sub">{t.hero.sub}</p>
        </div>
      </section>

      <section className="al-section" style={{ paddingTop: 0 }}>
        <div className="al-wrap">
          <div className="al-about-layout">
            <div className="al-prose">
              <p>{t.story.lead}</p>
              <p>{t.story.p1}</p>
              <h2>{t.story.h2a}</h2>
              <p>{t.story.p2}</p>
              <h2>{t.story.h2b}</h2>
              <p>{t.story.p3}</p>
              <p>
                <Link href="/work" className="al-text-link">
                  {t.story.inlineLink}
                  <ArrowRight />
                </Link>
              </p>
            </div>

            <aside className="al-aside-card">
              <span className="al-about-monogram" aria-hidden="true">
                AO
              </span>
              <strong className="al-about-name">{t.aside.name}</strong>
              <span className="al-about-role">{t.aside.role}</span>
              <p
                style={{
                  marginTop: 14,
                  color: "var(--al-ink-soft)",
                  fontSize: 14.5,
                  lineHeight: 1.62,
                }}
              >
                {t.aside.note}
              </p>
              <hr />
              <ul className="al-aside-list">
                {t.aside.facts.map((fact) => (
                  <li key={fact.label}>
                    <span>{fact.label}</span>
                    <strong>{fact.value}</strong>
                  </li>
                ))}
              </ul>
              <ContactButtons small subject={t.contact.subject} />
            </aside>
          </div>

          <div className="al-work-note" style={{ marginTop: 48 }}>
            <span>{t.story.noteLabel}</span>
            <p>{t.story.note}</p>
          </div>
        </div>
      </section>

      <section className="al-section al-about-tools">
        <div className="al-wrap">
          <div className="al-section-head al-section-head--split">
            <div>
              <span className="al-kicker">{t.principles.kicker}</span>
              <h2 className="al-h2">
                {t.principles.title1} <em>{t.principles.titleEm}</em>
              </h2>
            </div>
            <p className="al-lead">{t.principles.lead}</p>
          </div>

          <div className="al-principles">
            {t.principles.items.map((item, index) => (
              <article className="al-principle" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>

          <div
            className="al-section-head al-section-head--split"
            style={{ marginTop: "clamp(48px, 6vw, 88px)", marginBottom: 0 }}
          >
            <div>
              <span className="al-kicker">{t.principles.toolsKicker}</span>
              <h2 className="al-h2" style={{ fontSize: "clamp(32px, 3.6vw, 50px)" }}>
                {t.principles.toolsTitle}
              </h2>
              <div className="al-chips">
                {t.principles.stack.map((tool) => (
                  <span className="al-chip" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            <p className="al-lead">{t.principles.toolsBody}</p>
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
              <Link href="/pricing" className="al-contact-link">
                {t.contact.pricing}
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
