/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactButtons } from "@/components/contact-buttons";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { getLocale } from "@/lib/locale-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title:
      locale === "ar"
        ? "أتولييه نور — نموذج موقع علامة ملابس"
        : "Atelier Nord — fashion label website concept",
    description:
      locale === "ar"
        ? "نموذج موقع علامة ملابس من تصميم وتطوير عبدو عثماني: لوك بوك هادئ، تشكيلة، أقمشة ومسار استفسار واضح."
        : "A clothing label website concept by Abdo Osmani: a quiet editorial lookbook, collection and clear enquiry path — designed and coded from scratch.",
  };
}

const copy = {
  en: {
    barLabel: "Concept demo",
    barText:
      "Atelier Nord is a fictional clothing label. Designed, written and coded by Abdo Osmani.",
    barWork: "← All work",
    barCta: "Get a site like this",
    nav: ["Collection", "Atelier", "Enquire"],
    navCta: "Enquire",
    hero: {
      title1: "Quiet clothes for",
      titleEm: "long winters.",
      meta: [
        "Collection 01",
        "Autumn / Winter 2026",
        "Twelve pieces",
        "Natural fibres only",
      ],
      alt: "Neutral knitwear hanging on a wooden rail in soft daylight",
    },
    collection: {
      kicker: "Collection 01",
      title1: "The pieces.",
      titleEm: "Nothing extra.",
      note: "A concept collection: three looks, natural fabrics and small-batch production. Prices shown in AED.",
      looks: [
        {
          name: "01 — The Wool Coat",
          detail: "Double-faced merino · AED 1,290",
          image: "/work/atelier/coat.jpg",
          alt: "Model wearing a long camel wool coat",
          feature: true,
        },
        {
          name: "02 — Merino Knit Set",
          detail: "Undyed lambswool · AED 620",
          image: "/work/atelier/hero.jpg",
          alt: "Neutral knitted garments on a rack",
          feature: false,
        },
        {
          name: "03 — Winter Rail",
          detail: "Wool, linen, cotton · from AED 340",
          image: "/work/atelier/rail.jpg",
          alt: "Minimal clothing rail with earthy tones",
          feature: false,
        },
      ],
    },
    quote: {
      line1: "Fewer pieces.",
      lineEm: "Better cloth.",
      line2: "Longer wear.",
      cite: "Atelier Nord — collection note",
    },
    atelier: {
      kicker: "The atelier",
      title1: "Cut in small batches,",
      titleEm: "kept for years.",
      p1: "Every piece starts as a paper pattern and a fabric swatch, not a trend report. We work with two family-run mills in Portugal and Italy, cut in runs of thirty, and keep the shapes familiar on purpose.",
      p2: "The result is a wardrobe that asks for very little: a coat you reach for every winter, knits that soften with wear, and colours that already belong together.",
      points: [
        {
          title: "Natural fibres",
          body: "Merino, lambswool, linen and organic cotton. No synthetic blends hidden in the label.",
        },
        {
          title: "Small batches",
          body: "Thirty pieces per run. When a colour is gone, it is gone until next season.",
        },
        {
          title: "Made to be kept",
          body: "Free repairs for the first two years — because a coat should outlast a trend.",
        },
      ],
      alt: "Calm clothing store interior with natural light",
    },
    enquire: {
      kicker: "Enquiring",
      title1: "Request a piece",
      titleEm: "from the collection.",
      p1: "Pieces are made to order and sent from the studio in the UAE. Tell us the look you have in mind, your size and where you are writing from — we reply within one working day.",
      p2: "For sizing questions or made-to-measure requests, a short conversation is usually faster than a form.",
      panelTitle: "How an enquiry would work",
      steps: [
        {
          title: "Choose a look",
          body: "Reference the look number and colour from Collection 01.",
        },
        {
          title: "Share your size",
          body: "Standard size or three simple measurements — we advise on fit.",
        },
        {
          title: "Hear back within a day",
          body: "Availability, delivery time and payment details by email.",
        },
      ],
      panelNote:
        "This is a concept demo — no orders or payments are taken here.",
    },
    contact: {
      kicker: "Concept demo — Atelier Nord",
      title1: "A clothing label",
      titleEm: "deserves more than a grid.",
      body: "I design and build editorial websites for fashion labels, tailors and small-batch brands — lookbooks, collections and an enquiry path that feels like your studio. Tell me about your label and I'll reply with a clear plan.",
      subject: "Fashion website — I liked the Atelier Nord demo",
      note: "Concept demo by AbdoLabs — Atelier Nord is not a real brand.",
      back: "See all work",
    },
  },
  ar: {
    barLabel: "نموذج تصميم",
    barText:
      "أتولييه نور علامة ملابس افتراضية. صُمّم الموقع وكُتب وطُوّر من قِبل عبدو عثماني.",
    barWork: "← كل الأعمال",
    barCta: "أريد موقعًا مثل هذا",
    nav: ["التشكيلة", "الورشة", "الاستفسار"],
    navCta: "استفسر",
    hero: {
      title1: "ملابس هادئة",
      titleEm: "لشتاءٍ طويل.",
      meta: [
        "التشكيلة ٠١",
        "خريف / شتاء ٢٠٢٦",
        "اثنتا عشرة قطعة",
        "ألياف طبيعية فقط",
      ],
      alt: "ملابس صوفية محايدة معلّقة على حامل خشبي في ضوء ناعم",
    },
    collection: {
      kicker: "التشكيلة ٠١",
      title1: "القطع.",
      titleEm: "بلا زوائد.",
      note: "تشكيلة افتراضية: ثلاثة إطلالات، أقمشة طبيعية وإنتاج بكميات صغيرة. الأسعار بالدرهم.",
      looks: [
        {
          name: "٠١ — معطف الصوف",
          detail: "ميرينو بوجهين · ١٢٩٠ درهم",
          image: "/work/atelier/coat.jpg",
          alt: "عارضة ترتدي معطف صوف كاميل طويل",
          feature: true,
        },
        {
          name: "٠٢ — طقم تريكو ميرينو",
          detail: "صوف حمل غير مصبوغ · ٦٢٠ درهم",
          image: "/work/atelier/hero.jpg",
          alt: "ملابس تريكو محايدة على حامل",
          feature: false,
        },
        {
          name: "٠٣ — حامل الشتاء",
          detail: "صوف، كتان، قطن · من ٣٤٠ درهم",
          image: "/work/atelier/rail.jpg",
          alt: "حامل ملابس بسيط بألوان ترابية",
          feature: false,
        },
      ],
    },
    quote: {
      line1: "قطع أقل.",
      lineEm: "قماش أفضل.",
      line2: "عمر أطول.",
      cite: "أتولييه نور — ملاحظة التشكيلة",
    },
    atelier: {
      kicker: "الورشة",
      title1: "تُقص بكميات صغيرة،",
      titleEm: "وتبقى لسنوات.",
      p1: "كل قطعة تبدأ كباترون ورقي وعيّنة قماش، لا كتقرير اتجاهات. نعمل مع مصنعين عائليين في البرتغال وإيطاليا، ونقص بكميات من ثلاثين قطعة، ونبقي القصّات مألوفة عن قصد.",
      p2: "النتيجة خزانة تطلب القليل: معطف تعود إليه كل شتاء، وتريكو يلين مع الاستعمال، وألوان تنسجم معًا منذ البداية.",
      points: [
        {
          title: "ألياف طبيعية",
          body: "ميرينو، صوف حمل، كتان وقطن عضوي. بلا خلطات صناعية مخفية في البطاقة.",
        },
        {
          title: "كميات صغيرة",
          body: "ثلاثون قطعة لكل دفعة. حين ينفد اللون، يبقى منفدًا حتى الموسم القادم.",
        },
        {
          title: "مصنوعة لتبقى",
          body: "إصلاح مجاني لأول سنتين — لأن المعطف يجب أن يعيش أطول من الترند.",
        },
      ],
      alt: "داخل متجر ملابس هادئ بضوء طبيعي",
    },
    enquire: {
      kicker: "الاستفسار",
      title1: "اطلب قطعة",
      titleEm: "من التشكيلة.",
      p1: "تُصنع القطع حسب الطلب وتُرسل من الورشة في الإمارات. أخبرنا بالإطلالة التي تفكر فيها ومقاسك ومن أين تكتب — نرد خلال يوم عمل واحد.",
      p2: "لأسئلة المقاسات أو الطلب الخاص، محادثة قصيرة أسرع عادة من استمارة.",
      panelTitle: "كيف يعمل الاستفسار",
      steps: [
        {
          title: "اختر إطلالة",
          body: "اذكر رقم الإطلالة واللون من التشكيلة ٠١.",
        },
        {
          title: "شارك مقاسك",
          body: "مقاس قياسي أو ثلاثة قياسات بسيطة — وننصحك بالمقاس المناسب.",
        },
        {
          title: "رد خلال يوم",
          body: "التوفر ومدة التوصيل وطريقة الدفع عبر البريد.",
        },
      ],
      panelNote:
        "هذا نموذج تصميم — لا تُستقبل طلبات أو مدفوعات هنا.",
    },
    contact: {
      kicker: "نموذج تصميم — أتولييه نور",
      title1: "علامة الملابس",
      titleEm: "تستحق أكثر من شبكة صور.",
      body: "أصمّم وأبني مواقع تحريرية لعلامات الأزياء والخياطين والإنتاج محدود الكمية — لوك بوك وتشكيلات ومسار استفسار يشبه ورشتك. أخبرني عن علامتك وأرد بخطة واضحة.",
      subject: "موقع أزياء — أعجبني نموذج أتولييه نور",
      note: "نموذج من AbdoLabs — أتولييه نور ليست علامة حقيقية.",
      back: "شاهد كل الأعمال",
    },
  },
} as const;

export default async function AtelierNordDemo() {
  const locale = await getLocale();
  const t = copy[locale];
  const navHrefs = ["#collection", "#atelier", "#enquire"];

  return (
    <div className="al-page">
      <div className="dm-bar">
        <span className="dm-bar-label">
          <strong>{t.barLabel}</strong>
          <span>{t.barText}</span>
        </span>
        <span className="dm-bar-links">
          <Link href="/work">{t.barWork}</Link>
          <Link href="/#contact">{t.barCta} ↗</Link>
        </span>
      </div>

      <div className="dm dm-atelier">
        <div className="dm-wrap">
          <nav className="dm-nav" aria-label="Atelier Nord concept">
            <Link href="/work/atelier-nord" className="dm-logo">
              Atelier Nord
            </Link>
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

        <header className="dm-atelier-hero">
          <div className="dm-wrap">
            <div className="dm-atelier-head">
              <h1 className="dm-atelier-title">
                {t.hero.title1} <em>{t.hero.titleEm}</em>
              </h1>
              <div className="dm-atelier-meta">
                {t.hero.meta.map((item) => (
                  <div key={item}>{item}</div>
                ))}
              </div>
            </div>
            <div className="dm-media dm-atelier-hero-media">
              <Image
                src="/work/atelier/hero.jpg"
                alt={t.hero.alt}
                fill
                priority
                sizes="(max-width: 900px) 94vw, 1120px"
              />
            </div>
          </div>
        </header>

        <section className="dm-section dm-section--line" id="collection">
          <div className="dm-wrap">
            <div className="dm-sec-head">
              <div>
                <span className="dm-kicker">{t.collection.kicker}</span>
                <h2 className="dm-sec-title">
                  {t.collection.title1} <em>{t.collection.titleEm}</em>
                </h2>
              </div>
              <p className="dm-sec-note">{t.collection.note}</p>
            </div>
            <div className="dm-looks">
              {t.collection.looks.map((look) => (
                <figure
                  className={`dm-look ${look.feature ? "dm-look--feature" : ""}`}
                  key={look.name}
                >
                  <div className="dm-media">
                    <Image
                      src={look.image}
                      alt={look.alt}
                      fill
                      sizes={
                        look.feature
                          ? "(max-width: 900px) 94vw, 1080px"
                          : "(max-width: 700px) 94vw, 46vw"
                      }
                    />
                  </div>
                  <figcaption>
                    <strong>{look.name}</strong>
                    <span>{look.detail}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="dm-quote">
          <div className="dm-wrap">
            <blockquote>
              {t.quote.line1} <em>{t.quote.lineEm}</em>
              <br />
              {t.quote.line2}
            </blockquote>
            <cite>{t.quote.cite}</cite>
          </div>
        </section>

        <section className="dm-section" id="atelier">
          <div className="dm-wrap dm-two">
            <div className="dm-copy">
              <span className="dm-kicker">{t.atelier.kicker}</span>
              <h2 className="dm-sec-title">
                {t.atelier.title1} <em>{t.atelier.titleEm}</em>
              </h2>
              <p>{t.atelier.p1}</p>
              <p>{t.atelier.p2}</p>
              <ul className="dm-info-list">
                {t.atelier.points.map((point, index) => (
                  <li key={point.title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <strong>{point.title}</strong>
                      <p>{point.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="dm-media dm-media--portrait">
              <Image
                src="/work/atelier/store.jpg"
                alt={t.atelier.alt}
                fill
                sizes="(max-width: 900px) 94vw, 46vw"
              />
            </div>
          </div>
        </section>

        <section className="dm-section dm-section--line" id="enquire">
          <div className="dm-wrap dm-enquire">
            <div className="dm-copy">
              <span className="dm-kicker">{t.enquire.kicker}</span>
              <h2 className="dm-sec-title">
                {t.enquire.title1} <em>{t.enquire.titleEm}</em>
              </h2>
              <p>{t.enquire.p1}</p>
              <p>{t.enquire.p2}</p>
              <div className="dm-actions">
                <Link className="dm-btn" href="/#contact">
                  {t.barCta}
                  <ArrowUpRight />
                </Link>
                <Link className="dm-btn dm-btn--ghost" href="/work">
                  {t.contact.back}
                  <ArrowRight />
                </Link>
              </div>
            </div>
            <aside className="dm-panel">
              <h3>{t.enquire.panelTitle}</h3>
              <ul className="dm-info-list">
                {t.enquire.steps.map((step, index) => (
                  <li key={step.title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <strong>{step.title}</strong>
                      <p>{step.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="dm-panel-note">{t.enquire.panelNote}</p>
            </aside>
          </div>
        </section>
      </div>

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
                {t.contact.back}
                <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
