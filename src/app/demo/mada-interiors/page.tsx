/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

/* eslint-disable @next/next/no-html-link-for-pages -- internal links use target="_top" to leave the preview iframe. */

import type { Metadata } from "next";
import Image from "next/image";
import { DemoBar, DemoOutro } from "@/components/demo-chrome";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { getLocale } from "@/lib/locale-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title:
      locale === "ar"
        ? "مدى للتصميم الداخلي — نموذج موقع استوديو"
        : "Mada Interiors — interior design studio concept",
    description:
      locale === "ar"
        ? "نموذج موقع استوديو تصميم داخلي من تصميم وتطوير عبدو عثماني: مشاريع هادئة، فلسفة مواد، ومنهج عمل واضح — بالعربية والإنجليزية."
        : "An interior design studio website concept by Abdo Osmani: calm editorial spaces, a material-led philosophy and a clear process — designed and coded in English and Arabic.",
  };
}

const copy = {
  en: {
    barLabel: "Concept demo",
    barText:
      "Mada Interiors is a fictional studio. Designed, written and coded by Abdo Osmani.",
    barWork: "← All work",
    barCta: "Get a site like this",
    nav: ["Spaces", "Studio", "Enquire"],
    navCta: "Start a conversation",
    logoSub: "Interiors",
    hero: {
      kicker: "Interior design studio · Dubai",
      title1: "Rooms that",
      titleEm: "hold their quiet.",
      sub: "A concept studio for warm, restrained interiors: plaster that catches the afternoon, oak that ages well, and rooms planned around the way people actually live.",
      primary: "View spaces",
      secondary: "Our approach",
      meta: ["Residential & hospitality", "Dubai · working across the Gulf"],
      tag: "Palm House · Jumeirah",
      alt: "Warm living room with an arched doorway, deep green sofa and limewashed walls",
    },
    strip: [
      "Warm minimalism",
      "Natural materials",
      "Residential & hospitality",
      "Based in Dubai",
    ],
    projects: {
      kicker: "Selected spaces",
      title1: "Three rooms,",
      titleEm: "three kinds of calm.",
      note: "Fictional projects created for this concept. Locations, names and details are illustrative.",
      items: [
        {
          num: "01",
          name: "Palm House",
          place: "Jumeirah, Dubai",
          year: "2026",
          desc: "A family villa stripped back to plaster, oak and linen. The old formal salon became a long, low room for everyday evenings — one arch, one deep sofa, nothing asking for attention.",
          materials: ["Lime plaster", "European oak", "Washed linen"],
          image: "/work/mada/hero.jpg",
          alt: "Living room with curved plaster arch and deep green sofa",
        },
        {
          num: "02",
          name: "Courtyard Apartment",
          place: "Al Barsha, Dubai",
          year: "2025",
          desc: "A compact apartment reorganised around daylight. A pale corridor now borrows light from every room it passes, and a single walnut bench does the work of three pieces of furniture.",
          materials: ["Tadelakt", "Walnut", "Bouclé"],
          image: "/work/mada/hall.jpg",
          alt: "Soft beige hallway with a plaster arch opening into a bright room",
        },
        {
          num: "03",
          name: "Majlis Study",
          place: "Al Khawaneej, Dubai",
          year: "2025",
          desc: "A reading room shaped by one sculptural wall. Recessed niches hold books and objects while a low stool and clay-toned plaster keep the space grounded and unhurried.",
          materials: ["Clay plaster", "Travertine", "Jute"],
          image: "/work/mada/wall.jpg",
          alt: "Sculptural clay-plaster wall with recessed shelves and a low wooden stool",
        },
      ],
    },
    studio: {
      kicker: "The studio",
      title1: "We design around",
      titleEm: "how a room is lived in.",
      p1: "Mada is a concept studio built on a simple belief: a good room does not announce itself. It gets the light right, gives everything a place, and chooses five materials that will look better in ten years than they do today.",
      p2: "We work from the inside out — first the routine of the people who will use the space, then the plan, then the finish. The result should feel calm on a busy Tuesday, not only in a photograph.",
      materialsLabel: "Material library",
      materials: [
        "Lime & clay plaster",
        "European oak",
        "Travertine & stone",
        "Linen, wool & jute",
      ],
      alt: "Minimalist living corner with oak cabinet, armchair and soft daylight",
    },
    process: {
      kicker: "How we work",
      title1: "A calm process,",
      titleEm: "three clear steps.",
      steps: [
        {
          num: "01",
          title: "Listen & walk the space",
          body: "We start with how you use your home or venue — light, storage, gatherings, quiet corners — before drawing a single line.",
        },
        {
          num: "02",
          title: "Draw the quiet",
          body: "One considered direction: plans, two or three material boards and a clear scope for furniture, lighting and finishes.",
        },
        {
          num: "03",
          title: "Build & style",
          body: "We stay close to the contractors and makers, then style the finished rooms so the space feels lived in from day one.",
        },
      ],
    },
    enquire: {
      kicker: "Start a project",
      title1: "Tell us about",
      titleEm: "a room.",
      p1: "Share the space, the city and what feels wrong today. We reply within two working days with first thoughts, availability and a clear fee structure.",
      p2: "We take on a small number of residential and hospitality projects at a time so every detail gets proper attention.",
      panelTitle: "What happens next",
      steps: [
        {
          title: "A short call",
          body: "Twenty minutes to understand the space, the timeline and how you want it to feel.",
        },
        {
          title: "A written proposal",
          body: "Scope, stages, deliverables and fees — clear enough to decide without another meeting.",
        },
        {
          title: "Concept & materials",
          body: "We begin with the layout and a physical material palette before any orders are placed.",
        },
      ],
      panelNote: "Concept studio — no real enquiries or bookings are received here.",
    },
    contact: {
      kicker: "Concept demo — Mada Interiors",
      title1: "Run a studio?",
      titleEm: "Your work deserves this frame.",
      body: "I design and build calm, editorial portfolio sites for interior designers, architects and makers — project index, materials story and an enquiry path that feels like your studio. Tell me about yours.",
      note: "Concept demo by AbdoLabs — Mada Interiors is not a real studio.",
      back: "See all work",
    },
  },
  ar: {
    barLabel: "نموذج تصميم",
    barText:
      "مدى للتصميم الداخلي استوديو افتراضي. صُمّم الموقع وكُتب وطُوّر من قِبل عبدو عثماني.",
    barWork: "← كل الأعمال",
    barCta: "أريد موقعًا مثل هذا",
    nav: ["المساحات", "الاستوديو", "استفسار"],
    navCta: "ابدأ حوارًا",
    logoSub: "للتصميم الداخلي",
    hero: {
      kicker: "استوديو تصميم داخلي · دبي",
      title1: "غرفٌ تحتفظ",
      titleEm: "بهدوئها.",
      sub: "استوديو افتراضي لتصميم داخلي دافئ ومتحفّظ: جص يلتقط ضوء العصر، بلوط يزداد جمالًا مع الوقت، ومساحات مخططة حول طريقة عيش الناس فعلًا.",
      primary: "شاهد المساحات",
      secondary: "منهجنا",
      meta: ["سكني وضيافة", "دبي · نعمل في أنحاء الخليج"],
      tag: "بيت النخلة · جميرا",
      alt: "غرفة معيشة دافئة بمدخل مقوّس وأريكة خضراء داكنة وجدران جصية",
    },
    strip: [
      "بساطة دافئة",
      "مواد طبيعية",
      "سكني وضيافة",
      "من دبي",
    ],
    projects: {
      kicker: "مساحات مختارة",
      title1: "ثلاث غرف،",
      titleEm: "وثلاثة أنواع من الهدوء.",
      note: "مشاريع افتراضية أُنشئت لهذا النموذج. المواقع والأسماء والتفاصيل للتوضيح فقط.",
      items: [
        {
          num: "٠١",
          name: "بيت النخلة",
          place: "جميرا، دبي",
          year: "٢٠٢٦",
          desc: "فيلا عائلية جُرّدت حتى الجص والبلوط والكتان. تحوّلت الصالونات الرسمية القديمة إلى غرفة طويلة منخفضة لأمسيات كل يوم — قوس واحد، أريكة عميقة، ولا شيء يطلب الانتباه.",
          materials: ["جص جيري", "بلوط أوروبي", "كتان مغسول"],
          image: "/work/mada/hero.jpg",
          alt: "غرفة معيشة بقوس جصي منحنٍ وأريكة خضراء داكنة",
        },
        {
          num: "٠٢",
          name: "شقة الفناء",
          place: "البرشاء، دبي",
          year: "٢٠٢٥",
          desc: "شقة صغيرة أُعيد ترتيبها حول ضوء النهار. ممر فاتح يستعير الضوء من كل غرفة يمرّ بها، ومقعد واحد من خشب الجوز يقوم بعمل ثلاث قطع أثاث.",
          materials: ["تادلاكت", "جوز", "بوكليه"],
          image: "/work/mada/hall.jpg",
          alt: "ممر فاتح بقوس جصي يفتح على غرفة مضيئة",
        },
        {
          num: "٠٣",
          name: "مجلس القراءة",
          place: "الخوانيج، دبي",
          year: "٢٠٢٥",
          desc: "غرفة قراءة يشكّلها جدار نحتي واحد. تحتضن التجاويف الكتب والأشياء، بينما يبقي المقعد المنخفض والجص الطيني المكان راسخًا وغير مستعجل.",
          materials: ["جص طيني", "ترافرتين", "خيش"],
          image: "/work/mada/wall.jpg",
          alt: "جدار جصي نحتي بتجاويف مضاءة ومقعد خشبي منخفض",
        },
      ],
    },
    studio: {
      kicker: "الاستوديو",
      title1: "نصمّم حول",
      titleEm: "طريقة عيش الغرفة.",
      p1: "مدى استوديو افتراضي يقوم على فكرة بسيطة: الغرفة الجيدة لا تعلن عن نفسها. تضبط الضوء، وتعطي كل شيء مكانه، وتختار خمس مواد ستبدو بعد عشر سنوات أجمل مما تبدو اليوم.",
      p2: "نعمل من الداخل إلى الخارج — أولًا روتين من سيستخدم المكان، ثم المخطط، ثم التشطيب. النتيجة يجب أن تبدو هادئة في يوم ثلاثاء مزدحم، لا في الصور فقط.",
      materialsLabel: "مكتبة المواد",
      materials: [
        "جص جيري وطيني",
        "بلوط أوروبي",
        "ترافرتين وحجر",
        "كتان وصوف وخيش",
      ],
      alt: "زاوية معيشة بسيطة بخزانة بلوط وكرسي بضوء نهار ناعم",
    },
    process: {
      kicker: "كيف نعمل",
      title1: "عملية هادئة،",
      titleEm: "وثلاث خطوات واضحة.",
      steps: [
        {
          num: "٠١",
          title: "نستمع ونتجول في المكان",
          body: "نبدأ بطريقة استخدامك للبيت أو المكان — الضوء، التخزين، اللقاءات، الزوايا الهادئة — قبل رسم أي خط.",
        },
        {
          num: "٠٢",
          title: "نرسم الهدوء",
          body: "اتجاه واحد مدروس: مخططات، ولوحتا مواد أو ثلاث، ونطاق واضح للأثاث والإضاءة والتشطيبات.",
        },
        {
          num: "٠٣",
          title: "ننفّذ ونؤثّث",
          body: "نبقى قريبين من المقاولين والحرفيين، ثم نؤثّث الغرف النهائية لتبدو مسكونة منذ اليوم الأول.",
        },
      ],
    },
    enquire: {
      kicker: "ابدأ مشروعًا",
      title1: "حدّثنا عن",
      titleEm: "غرفة.",
      p1: "شاركنا المساحة والمدينة وما لا يبدو صحيحًا اليوم. نرد خلال يومَي عمل بأولى الأفكار والتوفر وهيكل أتعاب واضح.",
      p2: "نعمل على عدد محدود من مشاريع السكن والضيافة في الوقت نفسه ليحصل كل تفصيل على العناية اللائقة.",
      panelTitle: "ماذا يحدث بعد ذلك؟",
      steps: [
        {
          title: "مكالمة قصيرة",
          body: "عشرون دقيقة لفهم المساحة والجدول الزمني والإحساس المطلوب.",
        },
        {
          title: "عرض مكتوب",
          body: "النطاق والمراحل والمخرجات والأتعاب — واضح بما يكفي للقرار دون اجتماع آخر.",
        },
        {
          title: "التصور والمواد",
          body: "نبدأ بالمخطط ولوحة مواد ملموسة قبل أي طلب شراء.",
        },
      ],
      panelNote: "استوديو افتراضي — لا تصل هنا استفسارات أو حجوزات حقيقية.",
    },
    contact: {
      kicker: "نموذج تصميم — مدى للتصميم الداخلي",
      title1: "تدير استوديو؟",
      titleEm: "أعمالك تستحق هذا الإطار.",
      body: "أصمّم وأبني مواقع بورتفوليو هادئة وتحريرية لمصممي الداخلية والمعماريين وأصحاب الحرف — فهرس مشاريع، حكاية مواد، ومسار استفسار يشبه استوديوك. أخبرني عن استوديوك.",
      note: "نموذج من AbdoLabs — مدى للتصميم الداخلي ليس استوديو حقيقيًا.",
      back: "شاهد كل الأعمال",
    },
  },
} as const;

export default async function MadaInteriorsDemo() {
  const locale = await getLocale();
  const t = copy[locale];
  const navHrefs = ["#spaces", "#studio", "#enquire"];

  return (
    <div className="al-page">
      <DemoBar
        label={t.barLabel}
        text={t.barText}
        workLabel={t.barWork}
        ctaLabel={t.barCta}
      />

      <div className="dm dm-mada">
        <div className="dm-wrap">
          <nav className="dm-nav md-nav" aria-label="Mada Interiors concept">
            <a href="#top" className="md-logo">
              Mada
              <span>{t.logoSub}</span>
            </a>
            <div className="dm-nav-links">
              {t.nav.map((label, index) => (
                <a key={label} href={navHrefs[index]}>
                  {label}
                </a>
              ))}
            </div>
            <a className="dm-nav-cta" href="#enquire">
              {t.navCta}
            </a>
          </nav>
        </div>

        <header className="md-hero">
          <div className="dm-wrap md-hero-grid">
            <div className="md-hero-copy">
              <span className="dm-kicker">{t.hero.kicker}</span>
              <h1 className="md-title">
                {t.hero.title1}
                <br />
                <em>{t.hero.titleEm}</em>
              </h1>
              <p className="md-sub">{t.hero.sub}</p>
              <div className="dm-actions">
                <a className="dm-btn" href="#spaces">
                  {t.hero.primary}
                  <ArrowRight />
                </a>
                <a className="dm-btn dm-btn--ghost" href="#studio">
                  {t.hero.secondary}
                  <ArrowUpRight />
                </a>
              </div>
              <ul className="md-hero-meta">
                {t.hero.meta.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <figure className="md-hero-figure">
              <div className="md-hero-media">
                <Image
                  src="/work/mada/hero.jpg"
                  alt={t.hero.alt}
                  fill
                  priority
                  sizes="(max-width: 900px) 92vw, 46vw"
                />
              </div>
              <figcaption>{t.hero.tag}</figcaption>
            </figure>
          </div>
        </header>

        <div className="md-marquee">
          <div className="dm-wrap md-marquee-inner">
            {t.strip.map((item, index) => (
              <span key={item}>
                {index > 0 ? <i aria-hidden="true">✦</i> : null}
                {item}
              </span>
            ))}
          </div>
        </div>

        <section className="dm-section md-projects" id="spaces">
          <div className="dm-wrap">
            <div className="dm-sec-head">
              <div>
                <span className="dm-kicker">{t.projects.kicker}</span>
                <h2 className="md-sec-title">
                  {t.projects.title1} <em>{t.projects.titleEm}</em>
                </h2>
              </div>
              <p className="dm-sec-note">{t.projects.note}</p>
            </div>

            <div className="md-project-list">
              {t.projects.items.map((project) => (
                <article className="md-project" key={project.num}>
                  <div className="md-project-media">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 900px) 92vw, 56vw"
                    />
                  </div>
                  <div className="md-project-body">
                    <div className="md-project-top">
                      <span>{project.num}</span>
                      <span>{project.place}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3>{project.name}</h3>
                    <p>{project.desc}</p>
                    <ul className="md-materials">
                      {project.materials.map((material) => (
                        <li key={material}>{material}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="md-studio" id="studio">
          <div className="dm-wrap md-studio-grid">
            <div className="md-studio-media">
              <Image
                src="/work/mada/living.jpg"
                alt={t.studio.alt}
                fill
                sizes="(max-width: 900px) 92vw, 44vw"
              />
            </div>
            <div className="md-studio-copy">
              <span className="dm-kicker">{t.studio.kicker}</span>
              <h2 className="md-sec-title">
                {t.studio.title1} <em>{t.studio.titleEm}</em>
              </h2>
              <p>{t.studio.p1}</p>
              <p>{t.studio.p2}</p>
              <div className="md-library">
                <span>{t.studio.materialsLabel}</span>
                <ul>
                  {t.studio.materials.map((material) => (
                    <li key={material}>{material}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="dm-section md-process">
          <div className="dm-wrap">
            <div className="md-process-head">
              <span className="dm-kicker">{t.process.kicker}</span>
              <h2 className="md-sec-title">
                {t.process.title1} <em>{t.process.titleEm}</em>
              </h2>
            </div>
            <ol className="md-steps">
              {t.process.steps.map((step) => (
                <li key={step.num}>
                  <span className="md-step-num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="dm-section md-enquire" id="enquire">
          <div className="dm-wrap md-enquire-grid">
            <div className="md-enquire-copy">
              <span className="dm-kicker">{t.enquire.kicker}</span>
              <h2 className="md-sec-title">
                {t.enquire.title1} <em>{t.enquire.titleEm}</em>
              </h2>
              <p>{t.enquire.p1}</p>
              <p>{t.enquire.p2}</p>
              <div className="md-enquire-actions">
                <a className="dm-btn" href="/#contact" target="_top">
                  {t.barCta}
                  <ArrowUpRight />
                </a>
                <a className="dm-btn dm-btn--ghost" href="/work" target="_top">
                  {t.contact.back}
                </a>
              </div>
            </div>
            <aside className="md-panel">
              <h3>{t.enquire.panelTitle}</h3>
              <ol className="md-panel-steps">
                {t.enquire.steps.map((step, index) => (
                  <li key={step.title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <strong>{step.title}</strong>
                      <p>{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="dm-panel-note">{t.enquire.panelNote}</p>
            </aside>
          </div>
        </section>
      </div>

      <DemoOutro
        kicker={t.contact.kicker}
        title1={t.contact.title1}
        titleEm={t.contact.titleEm}
        body={t.contact.body}
        ctaLabel={t.barCta}
        workLabel={t.contact.back}
        note={t.contact.note}
      />
    </div>
  );
}
