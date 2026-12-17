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
import { ArrowDown, ArrowRight, ArrowUpRight } from "@/components/icons";
import { SilaDrape } from "@/components/sila-drape";
import { getLocale } from "@/lib/locale-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title:
      locale === "ar"
        ? "صلة — نموذج موقع علامة ملابس ثلاثية الأبعاد"
        : "Sila — 3D clothing label website concept",
    description:
      locale === "ar"
        ? "نموذج موقع علامة ملابس من تصميم وتطوير عبدو عثماني: غرفة قياس ثلاثية الأبعاد لتيشيرت وبنطلون تفاعليين، تشكيلة تحريرية، حكاية قماش ومسار استفسار — بالعربية والإنجليزية."
        : "A 3D clothing label website concept by Abdo Osmani: an interactive WebGL fit room with a turnable T-shirt and trousers, an editorial collection, fabric notes and a calm made-to-order enquiry path.",
  };
}

const drapeColors = {
  en: [
    { name: "Porcelain", hex: "#edeae3" },
    { name: "Cobalt", hex: "#0b20a8" },
    { name: "Ink", hex: "#14161b" },
    { name: "Sage", hex: "#78836f" },
  ],
  ar: [
    { name: "عاجي", hex: "#edeae3" },
    { name: "كوبالت", hex: "#0b20a8" },
    { name: "حبري", hex: "#14161b" },
    { name: "زيتوني", hex: "#78836f" },
  ],
};

const copy = {
  en: {
    barLabel: "Concept demo",
    barText:
      "Sila is a fictional clothing label. Designed, written and coded by Abdo Osmani.",
    barWork: "← All work",
    barCta: "Get a site like this",
    nav: ["Collection", "Fit room", "Cloth", "Enquire"],
    navCta: "Start an enquiry",
    hero: {
      kicker: "Interactive 3D · Fit room · Concept",
      title1: "Cloth that moves",
      titleEm: "before you do.",
      sub: "Sila is a concept clothing label built around one idea: let people inspect the garment online. Turn a real-time T-shirt and relaxed trousers in the fit room, switch colourways, then walk through a small, deliberate collection.",
      primary: "Open the 3D fit room",
      secondary: "Explore the collection",
      meta: [
        "Turnable tee & trousers",
        "Colourways & size charts",
        "Made to order, small batch",
      ],
    },
    fitband: {
      kicker: "The fit room · Live 3D",
      title1: "Turn the tee.",
      titleEm: "Inspect the trouser.",
      body: "Two everyday pieces built as real garments in 3D: drag to rotate, flip front to back, zoom on seams, switch colourways and read flat measurements and size charts before you enquire.",
      cta: "Open the fit room",
    },
    drape: {
      canvasAlt:
        "Interactive 3D study of a draped silk cloth rendered in the browser. Drag to turn it and choose a colourway.",
      fallbackAlt: "Close-up of cream silk folds in soft studio light",
      fallbackNote:
        "3D preview unavailable in this browser — showing a fabric still.",
      loading: "Draping the cloth…",
      liveLabel: "Live 3D",
      dragHint: "Drag to turn",
      pause: "Pause",
      play: "Play",
      paletteLabel: "Colourways",
      colorLabel: "Colour",
    },
    strip: [
      "Turnable tee & trousers in 3D",
      "Five tee colourways",
      "Made to order",
      "Small-batch atelier",
    ],
    collection: {
      kicker: "The collection",
      title1: "Four pieces,",
      titleEm: "one way of moving.",
      note: "Concept collection · prices in AED · pieces, fabrics and prices are fictional",
      looks: [
        {
          num: "01",
          name: "Bone knit dress",
          fabric: "Merino blend · hand-finished hem",
          price: "AED 1,480",
          image: "/work/sila/look-01.jpg",
          imagePosition: "center 28%",
          alt: "Model in a beige knit dress against a warm neutral backdrop",
        },
        {
          num: "02",
          name: "Ash tailored coat",
          fabric: "Wool crepe · horn buttons",
          price: "AED 2,650",
          image: "/work/sila/look-02.jpg",
          imagePosition: "center 32%",
          alt: "Back view of a beige tailored coat on a model",
        },
        {
          num: "03",
          name: "Ripple evening gown",
          fabric: "Silk satin · bias cut",
          price: "AED 3,400",
          image: "/work/sila/look-03.jpg",
          imagePosition: "center 25%",
          alt: "Model in a flowing pale gown on a runway",
        },
        {
          num: "04",
          name: "Ember sequin shell",
          fabric: "Sequin mesh · silk lining",
          price: "AED 1,950",
          image: "/work/sila/look-04.jpg",
          imagePosition: "center 30%",
          alt: "Editorial portrait of a model in a shimmering sequin top",
        },
      ],
    },
    cloth: {
      kicker: "Cloth & making",
      title1: "We start with",
      titleEm: "the fall of the fabric.",
      p1: "Every Sila piece begins as a length of cloth pinned on a stand. We choose fabrics for how they move — silk that catches low light, wool that holds a shoulder, knit that softens after a few wears.",
      p2: "Production stays small: runs of forty, cut and finished by one atelier, repaired for as long as you wear them. The 3D study in the hero is a sketch of that idea — a hand-built cloth surface, not a product photo. The fit room takes the same approach to actual garments: a tee and a trouser you can turn, flip and measure.",
      alt: "White silk rippling in soft light",
      notes: [
        {
          num: "01",
          title: "Mulberry silk & wool crepe",
          body: "Natural fibres chosen for drape and longevity, never for a single season.",
        },
        {
          num: "02",
          title: "Runs of forty",
          body: "Small batches cut in one atelier, with offcuts kept for repairs and linings.",
        },
        {
          num: "03",
          title: "Made to order in ten days",
          body: "Each piece is cut after you enquire, then finished and pressed by hand.",
        },
      ],
    },
    enquire: {
      kicker: "Made-to-order enquiries",
      title1: "Interested in",
      titleEm: "a piece?",
      p1: "Tell us which piece you have in mind, your usual size and where you are based. We reply within two working days with availability, measurements and delivery timing.",
      p2: "Nothing is charged online — this is a conversation first, and each piece is made to order.",
      panelTitle: "How an order works",
      steps: [
        {
          title: "Send an enquiry",
          body: "Piece, size and your city — a line or two is enough to start.",
        },
        {
          title: "Fabric & fit",
          body: "We confirm measurements, fabric and the ten-day making window in writing.",
        },
        {
          title: "Finished by hand",
          body: "Your piece is cut, sewn and pressed, then wrapped and shipped.",
        },
      ],
      panelNote: "Concept label — no orders, payments or stock are real.",
    },
    contact: {
      kicker: "Concept demo — Sila",
      title1: "A clothing label with a",
      titleEm: "signature online.",
      body: "I design and build editorial fashion sites and interactive 3D moments for independent labels — lookbook, material story and a clear made-to-order enquiry path. Tell me about your label.",
      note: "Concept demo by AbdoLabs — Sila is not a real brand.",
      back: "See all work",
    },
  },
  ar: {
    barLabel: "نموذج تصميم",
    barText:
      "صلة علامة ملابس افتراضية. صُمّم الموقع وكُتب وطُوّر من قِبل عبدو عثماني.",
    barWork: "← كل الأعمال",
    barCta: "أريد موقعًا مثل هذا",
    nav: ["التشكيلة", "غرفة القياس", "القماش", "استفسار"],
    navCta: "ابدأ استفسارًا",
    hero: {
      kicker: "ثلاثي الأبعاد تفاعلي · غرفة القياس · نموذج",
      title1: "قماشٌ يتحرّك",
      titleEm: "قبلك.",
      sub: "صلة علامة ملابس افتراضية تقوم على فكرة واحدة: دع الناس يفحصون القطعة عبر الإنترنت. أدر تيشيرتًا وبنطلونًا مريحًا في غرفة القياس، بدّل الألوان، ثم تجوّل في تشكيلة صغيرة ومدروسة.",
      primary: "افتح غرفة القياس ثلاثية الأبعاد",
      secondary: "اكتشف التشكيلة",
      meta: [
        "تيشيرت وبنطلون قابلان للتدوير",
        "ألوان ودليل مقاسات",
        "حسب الطلب، بكميات صغيرة",
      ],
    },
    fitband: {
      kicker: "غرفة القياس · ثلاثي الأبعاد حيّ",
      title1: "أدر التيشيرت.",
      titleEm: "وافحص البنطلون.",
      body: "قطعتان يوميتان مبنيّتان كمجسّمين حقيقيين: اسحب للتدوير، اقلب القطعة من الأمام إلى الخلف، قرّب على الخياطة، بدّل اللون واقرأ المقاسات المسطّحة ودليل القياس قبل الاستفسار.",
      cta: "افتح غرفة القياس",
    },
    drape: {
      canvasAlt:
        "دراسة ثلاثية الأبعاد تفاعلية لقماش حريري منسدل تُرسم في المتصفح. اسحب لتدويره واختر لونًا.",
      fallbackAlt: "لقطة قريبة لطيات حرير كريمي في ضوء استوديو ناعم",
      fallbackNote:
        "معاينة الأبعاد الثلاثة غير متاحة في هذا المتصفح — نعرض صورة القماش.",
      loading: "نُسدل القماش…",
      liveLabel: "ثلاثي الأبعاد حيّ",
      dragHint: "اسحب للتدوير",
      pause: "إيقاف",
      play: "تشغيل",
      paletteLabel: "درجات اللون",
      colorLabel: "اللون",
    },
    strip: [
      "تيشيرت وبنطلون قابلان للتدوير",
      "خمس درجات للتيشيرت",
      "حسب الطلب",
      "ورشة بكميات صغيرة",
    ],
    collection: {
      kicker: "التشكيلة",
      title1: "أربع قطع،",
      titleEm: "وطريقة واحدة في الحركة.",
      note: "تشكيلة نموذج · الأسعار بالدرهم · القطع والأقمشة والأسعار افتراضية",
      looks: [
        {
          num: "٠١",
          name: "فستان تريكو عاجي",
          fabric: "مزيج ميرينو · حاشية بلمسة يدوية",
          price: "١٬٤٨٠ درهم",
          image: "/work/sila/look-01.jpg",
          imagePosition: "center 28%",
          alt: "عارضة بفستان تريكو بيج على خلفية محايدة دافئة",
        },
        {
          num: "٠٢",
          name: "معطف آش الخياطة",
          fabric: "كريب صوف · أزرار قرنية",
          price: "٢٬٦٥٠ درهم",
          image: "/work/sila/look-02.jpg",
          imagePosition: "center 32%",
          alt: "منظر خلفي لمعطف بيج مفصل على عارضة",
        },
        {
          num: "٠٣",
          name: "فستان رِيبل المسائي",
          fabric: "ساتان حرير · قَصّة مائلة",
          price: "٣٬٤٠٠ درهم",
          image: "/work/sila/look-03.jpg",
          imagePosition: "center 25%",
          alt: "عارضة بفستان فاتح انسيابي على منصة عرض",
        },
        {
          num: "٠٤",
          name: "قطعة إمبر بالترتر",
          fabric: "شبك ترتر · بطانة حرير",
          price: "١٬٩٥٠ درهم",
          image: "/work/sila/look-04.jpg",
          imagePosition: "center 30%",
          alt: "صورة تحريرية لعارضة بقطعة لامعة بالترتر",
        },
      ],
    },
    cloth: {
      kicker: "القماش والصناعة",
      title1: "نبدأ من",
      titleEm: "انسدال القماش.",
      p1: "كل قطعة في صلة تبدأ كقطعة قماش مثبّتة على حامل. نختار الأقمشة حسب حركتها — حرير يلتقط الضوء الخافت، صوف يحافظ على الكتف، وتريكو يلين بعد ارتداءات قليلة.",
      p2: "الإنتاج يبقى صغيرًا: دفعات من أربعين قطعة، تُقص وتُنهى في ورشة واحدة، وتُصلَّح ما دمت ترتديها. دراسة الأبعاد في الأعلى رسم لتلك الفكرة — سطح قماش مبني يدويًا، لا صورة منتج. وغرفة القياس تتبع النهج نفسه مع قطع حقيقية: تيشيرت وبنطلون يمكنك تدويرهما وقلبهما وقياسهما.",
      alt: "حرير أبيض يتموّج في ضوء ناعم",
      notes: [
        {
          num: "٠١",
          title: "حرير التوت وكريب الصوف",
          body: "ألياف طبيعية مختارة لانسدالها وعمرها الطويل، لا لموسم واحد.",
        },
        {
          num: "٠٢",
          title: "دفعات من أربعين",
          body: "كميات صغيرة تُقص في ورشة واحدة، مع حفظ القصاصات للإصلاحات والبطانات.",
        },
        {
          num: "٠٣",
          title: "حسب الطلب خلال عشرة أيام",
          body: "تُقص كل قطعة بعد استفسارك، ثم تُنهى وتُكوى يدويًا.",
        },
      ],
    },
    enquire: {
      kicker: "استفسارات حسب الطلب",
      title1: "مهتم",
      titleEm: "بقطعة؟",
      p1: "أخبرنا بالقطعة التي تفكر فيها ومقاسك المعتاد ومدينتك. نرد خلال يومَي عمل بالتوفر والمقاسات ومدة التوصيل.",
      p2: "لا يُخصم أي مبلغ عبر الإنترنت — الحوار أولًا، وكل قطعة تُصنع حسب الطلب.",
      panelTitle: "كيف يسير الطلب",
      steps: [
        {
          title: "أرسل استفسارًا",
          body: "القطعة والمقاس والمدينة — سطر أو سطران يكفيان للبدء.",
        },
        {
          title: "القماش والمقاس",
          body: "نؤكد المقاسات والقماش ومدة العشرة أيام كتابيًا.",
        },
        {
          title: "لمسة يدوية أخيرة",
          body: "تُقص قطعتك وتُخاط وتُكوى، ثم تُغلَّف وتُشحن.",
        },
      ],
      panelNote: "علامة افتراضية — لا توجد طلبات أو مدفوعات أو مخزون حقيقي.",
    },
    contact: {
      kicker: "نموذج تصميم — صلة",
      title1: "علامة ملابس تستحق",
      titleEm: "توقيعًا على الإنترنت.",
      body: "أصمّم وأبني مواقع أزياء تحريرية ولحظات ثلاثية الأبعاد تفاعلية للعلامات المستقلة — لوك بوك، حكاية قماش، ومسار استفسار واضح للقطع حسب الطلب. أخبرني عن علامتك.",
      note: "نموذج من AbdoLabs — صلة ليست علامة حقيقية.",
      back: "شاهد كل الأعمال",
    },
  },
} as const;

export default async function SilaDemo() {
  const locale = await getLocale();
  const t = copy[locale];
  const navHrefs = [
    "#collection",
    "/demo/sila/fit",
    "#cloth",
    "#enquire",
  ];

  return (
    <div className="al-page">
      <DemoBar
        label={t.barLabel}
        text={t.barText}
        workLabel={t.barWork}
        ctaLabel={t.barCta}
      />

      <div className="dm dm-sila">
        <div className="dm-wrap">
          <nav className="dm-nav sil-nav" aria-label="Sila concept">
            <a href="#top" className="dm-logo sil-logo">
              Sila<span aria-hidden="true">.</span>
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

        <header className="sil-hero">
          <div className="dm-wrap sil-hero-grid">
            <div className="sil-hero-copy">
              <span className="dm-kicker">{t.hero.kicker}</span>
              <h1 className="sil-title">
                {t.hero.title1}
                <br />
                <em>{t.hero.titleEm}</em>
              </h1>
              <p className="sil-sub">{t.hero.sub}</p>
              <div className="dm-actions">
                <a className="dm-btn" href="/demo/sila/fit">
                  {t.hero.primary}
                  <ArrowUpRight />
                </a>
                <a className="dm-btn dm-btn--ghost" href="#collection">
                  {t.hero.secondary}
                  <ArrowDown />
                </a>
              </div>
              <ul className="sil-hero-meta">
                {t.hero.meta.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="sil-stage-wrap">
              <SilaDrape colors={drapeColors[locale]} labels={t.drape} />
            </div>
          </div>
        </header>

        <div className="dm-strip sil-strip">
          <div className="dm-strip-inner">
            {t.strip.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        <section className="sil-fitband" id="fit">
          <div className="dm-wrap sil-fitband-grid">
            <div>
              <span className="dm-kicker">{t.fitband.kicker}</span>
              <h2 className="sil-sec-title">
                {t.fitband.title1} <em>{t.fitband.titleEm}</em>
              </h2>
            </div>
            <div className="sil-fitband-side">
              <p>{t.fitband.body}</p>
              <a className="dm-btn" href="/demo/sila/fit">
                {t.fitband.cta}
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>

        <section className="sil-collection" id="collection">
          <div className="dm-wrap">
            <div className="sil-collection-head">
              <div>
                <span className="dm-kicker">{t.collection.kicker}</span>
                <h2 className="sil-sec-title">
                  {t.collection.title1} <em>{t.collection.titleEm}</em>
                </h2>
              </div>
              <p className="sil-sec-note">{t.collection.note}</p>
            </div>

            <div className="sil-looks">
              {t.collection.looks.map((look) => (
                <figure className="sil-look" key={look.num}>
                  <div className="sil-look-media">
                    <Image
                      src={look.image}
                      alt={look.alt}
                      fill
                      sizes="(max-width: 560px) 92vw, (max-width: 900px) 46vw, 24vw"
                      style={{ objectPosition: look.imagePosition }}
                    />
                  </div>
                  <div className="sil-look-top">
                    <span>{look.num}</span>
                    <span>{look.price}</span>
                  </div>
                  <h3>{look.name}</h3>
                  <p>{look.fabric}</p>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="sil-cloth" id="cloth">
          <div className="dm-wrap sil-cloth-grid">
            <div className="sil-cloth-media">
              <Image
                src="/work/sila/silk.jpg"
                alt={t.cloth.alt}
                fill
                sizes="(max-width: 900px) 92vw, 46vw"
              />
            </div>
            <div className="sil-cloth-copy">
              <span className="dm-kicker">{t.cloth.kicker}</span>
              <h2 className="sil-sec-title">
                {t.cloth.title1} <em>{t.cloth.titleEm}</em>
              </h2>
              <p>{t.cloth.p1}</p>
              <p>{t.cloth.p2}</p>
              <ol className="sil-fabric-notes">
                {t.cloth.notes.map((note) => (
                  <li key={note.num}>
                    <span>{note.num}</span>
                    <div>
                      <strong>{note.title}</strong>
                      <small>{note.body}</small>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="sil-enquire" id="enquire">
          <div className="dm-wrap sil-enquire-grid">
            <div className="sil-enquire-copy">
              <span className="dm-kicker">{t.enquire.kicker}</span>
              <h2 className="sil-sec-title">
                {t.enquire.title1} <em>{t.enquire.titleEm}</em>
              </h2>
              <p>{t.enquire.p1}</p>
              <p>{t.enquire.p2}</p>
              <div className="sil-enquire-actions">
                <a className="dm-btn" href="/#contact" target="_top">
                  {t.barCta}
                  <ArrowUpRight />
                </a>
                <a className="dm-btn dm-btn--ghost" href="/work" target="_top">
                  {t.contact.back}
                  <ArrowRight />
                </a>
              </div>
            </div>
            <aside className="sil-panel">
              <h3>{t.enquire.panelTitle}</h3>
              <ol className="sil-panel-steps">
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
              <p className="sil-small-note">{t.enquire.panelNote}</p>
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
